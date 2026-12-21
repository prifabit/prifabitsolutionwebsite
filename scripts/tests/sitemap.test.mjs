// Sitemap generator: published articles from a mocked Supabase REST endpoint.
// Run: npm run test:blog
import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { execFile } from 'node:child_process';
import { readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const run = promisify(execFile);
// fileURLToPath gives a native path on every platform (E:\... on Windows, not /E:/...).
const script = fileURLToPath(new URL('../generate-sitemap.mjs', import.meta.url));

function server(handler) {
  return new Promise((resolve, reject) => {
    const s = http.createServer(handler);
    s.once('error', reject);
    s.listen(0, '127.0.0.1', () => resolve(s));
  });
}
/** Runs fn with a mock server and always closes it, even if fn throws. */
async function withServer(handler, fn) {
  const s = await server(handler);
  try {
    return await fn(s.address().port);
  } finally {
    s.closeAllConnections?.();
    await new Promise((resolve) => s.close(() => resolve()));
  }
}
async function generate(env) {
  const out = join(mkdtempSync(join(tmpdir(), 'sitemap-')), 'sitemap.xml');
  // Inherit the environment (Windows needs SystemRoot etc.) but force the Supabase
  // settings, so a developer's own values never leak into the test. Time-limited.
  const { stdout, stderr } = await run(process.execPath, [script], { timeout: 30000, env: { ...process.env, NODE_ENV: 'production', SITEMAP_OUT: out, VITE_SUPABASE_URL: '', VITE_SUPABASE_ANON_KEY: '', ...env } });
  return { xml: readFileSync(out, 'utf8'), log: stdout + stderr };
}

test('lists published articles, skips seeded examples and invalid slugs, uses anon key and published filter', async () => {
  let seen = null;
  const handler = (req, res) => {
    seen = { url: req.url, apikey: req.headers.apikey };
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify([
      { slug: 'planning-an-erp-rollout', author: 'PriFab IT Solutions', created_at: '2026-12-01T10:00:00Z', updated_at: '2026-12-05T09:00:00Z' },
      { slug: 'digital-transformation-guide-2024', author: 'Sarah Johnson', created_at: '2024-01-01T00:00:00Z', updated_at: null },
      { slug: 'Bad Slug', author: 'PriFab IT Solutions', created_at: '2026-12-02T00:00:00Z', updated_at: null },
    ]));
  };
  const { xml, log } = await withServer(handler, (port) => generate({ VITE_SUPABASE_URL: `http://127.0.0.1:${port}`, VITE_SUPABASE_ANON_KEY: 'test-anon-key' }));
  assert.match(seen.url, /published=eq\.true/);
  assert.equal(seen.apikey, 'test-anon-key');
  assert.match(xml, /<loc>https:\/\/prifabit\.com\/blog\/planning-an-erp-rollout<\/loc>\s*<lastmod>2026-12-05<\/lastmod>/);
  assert.doesNotMatch(xml, /digital-transformation-guide-2024|Bad Slug/);
  assert.match(xml, /<loc>https:\/\/prifabit\.com\/blog<\/loc>/);
  assert.match(log, /1 blog articles/);
});

test('Supabase error: sitemap still written with static pages, no articles', async () => {
  const fail = (_req, res) => {
    res.statusCode = 500;
    res.end('{}');
  };
  const { xml, log } = await withServer(fail, (port) => generate({ VITE_SUPABASE_URL: `http://127.0.0.1:${port}`, VITE_SUPABASE_ANON_KEY: 'k' }));
  assert.match(xml, /<loc>https:\/\/prifabit\.com\/services<\/loc>/);
  assert.doesNotMatch(xml, /\/blog\/[a-z]/);
  assert.match(log, /could not read published articles/);
});

test('no Supabase settings: no request, no articles', async () => {
  const { xml, log } = await generate({});
  assert.doesNotMatch(xml, /\/blog\/[a-z]/);
  assert.match(log, /no Supabase settings/);
});
