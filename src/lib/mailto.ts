import { CONTACT } from './site';

/** Build a pre-filled mailto link to the main enquiries inbox (fallback when a form cannot submit). */
export function buildMailto(subject: string, body: string) {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
