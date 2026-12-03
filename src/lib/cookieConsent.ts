/*
 * Cookie consent manager: reads, validates, stores and broadcasts the
 * visitor's cookie choices. UI components and the analytics loader both use
 * it; neither talks to localStorage directly.
 *
 * Stored record (localStorage, key COOKIE_CONSENT.storageKey):
 *   { version, decision, choices: { analytics, marketing }, timestamp }
 * No identifiers, IP addresses or other personal data are stored, and
 * nothing is sent to a server. Closing the banner or the preferences dialog
 * without choosing stores nothing, so it is never treated as consent.
 */
import { useSyncExternalStore } from 'react';
import { ACTIVE_OPTIONAL, COOKIE_CONSENT, CONSENT_REQUIRED, type OptionalCategory } from '../config/cookieConsent';

export type ConsentChoices = Record<OptionalCategory, boolean>;
export type ConsentDecision = 'accept_all' | 'reject_optional' | 'custom';

export interface ConsentRecord {
  version: number;
  decision: ConsentDecision;
  choices: ConsentChoices;
  /** ISO 8601 time the choice was made. */
  timestamp: string;
}

export interface ConsentState {
  /** The stored, valid record, or null when the visitor has not chosen (or the choice expired). */
  record: ConsentRecord | null;
  /** Effective permissions. Everything optional is false without a valid record. */
  choices: ConsentChoices;
  /** True when the banner should ask for a decision. */
  needsDecision: boolean;
}

const NONE: ConsentChoices = { analytics: false, marketing: false };
const SERVER_STATE: ConsentState = { record: null, choices: NONE, needsDecision: false };
const DECISIONS: ConsentDecision[] = ['accept_all', 'reject_optional', 'custom'];

const isBrowser = () => typeof window !== 'undefined';

/** Only active categories can ever be granted. */
function sanitiseChoices(input: Partial<ConsentChoices>): ConsentChoices {
  return {
    analytics: ACTIVE_OPTIONAL.includes('analytics') && input.analytics === true,
    marketing: ACTIVE_OPTIONAL.includes('marketing') && input.marketing === true,
  };
}

/** Parse and validate a stored value. Returns null for missing, malformed, outdated or expired records. */
export function parseConsent(raw: string | null, now = Date.now()): ConsentRecord | null {
  if (!raw) return null;
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!value || typeof value !== 'object') return null;
  const v = value as Partial<ConsentRecord>;
  if (v.version !== COOKIE_CONSENT.version) return null;
  if (!v.decision || !DECISIONS.includes(v.decision)) return null;
  if (!v.choices || typeof v.choices !== 'object') return null;
  if (typeof v.choices.analytics !== 'boolean' || typeof v.choices.marketing !== 'boolean') return null;
  const time = typeof v.timestamp === 'string' ? Date.parse(v.timestamp) : NaN;
  if (Number.isNaN(time) || time > now + 60_000) return null;
  if (now - time > COOKIE_CONSENT.maxAgeDays * 86_400_000) return null;
  return { version: v.version, decision: v.decision, choices: sanitiseChoices(v.choices), timestamp: v.timestamp as string };
}

function readStorage(): ConsentRecord | null {
  if (!isBrowser()) return null;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(COOKIE_CONSENT.storageKey);
  } catch {
    return null; // storage blocked: behave as "no decision" (nothing optional runs)
  }
  const record = parseConsent(raw);
  if (raw && !record) {
    // Invalid, outdated or expired: remove it so the visitor is asked again.
    try {
      window.localStorage.removeItem(COOKIE_CONSENT.storageKey);
    } catch {
      /* ignore */
    }
  }
  return record;
}

function toState(record: ConsentRecord | null): ConsentState {
  return { record, choices: record ? record.choices : NONE, needsDecision: CONSENT_REQUIRED && !record };
}

let state: ConsentState | null = null;
const listeners = new Set<(s: ConsentState) => void>();

export function getConsent(): ConsentState {
  if (!isBrowser()) return SERVER_STATE;
  if (!state) state = toState(readStorage());
  return state;
}

function setState(next: ConsentState) {
  state = next;
  listeners.forEach((l) => l(next));
}

export function subscribeConsent(listener: (s: ConsentState) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Store a decision. Returns the saved record (also kept in memory if storage is unavailable). */
export function saveConsent(decision: ConsentDecision, choices: Partial<ConsentChoices>): ConsentRecord {
  const record: ConsentRecord = { version: COOKIE_CONSENT.version, decision, choices: sanitiseChoices(choices), timestamp: new Date().toISOString() };
  try {
    window.localStorage.setItem(COOKIE_CONSENT.storageKey, JSON.stringify(record));
  } catch {
    /* storage blocked: the choice applies to this page view only */
  }
  setState(toState(record));
  return record;
}

export const acceptAll = () => saveConsent('accept_all', { analytics: true, marketing: true });
export const rejectOptional = () => saveConsent('reject_optional', NONE);
export const hasConsent = (category: OptionalCategory) => getConsent().choices[category];

// Keep tabs in step: a choice made in another tab applies here too.
if (isBrowser()) {
  window.addEventListener('storage', (e) => {
    if (e.key === COOKIE_CONSENT.storageKey) setState(toState(readStorage()));
  });
}

/** React hook. Renders as "no decision needed" on the server and during hydration. */
export function useConsent(): ConsentState {
  return useSyncExternalStore(subscribeConsent, getConsent, () => SERVER_STATE);
}

// Opening the preferences dialog from anywhere (banner, footer, Cookie Policy page).
const openers = new Set<() => void>();
export function onOpenCookiePreferences(listener: () => void): () => void {
  openers.add(listener);
  return () => openers.delete(listener);
}
export function openCookiePreferences() {
  openers.forEach((l) => l());
}
