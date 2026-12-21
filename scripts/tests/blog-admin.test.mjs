// Unit tests for src/lib/blogAdmin.ts (pure helpers). Node 22.18+ runs the
// TypeScript file directly (type stripping). Run: npm run test:blog
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify, slugProblem, checkImageUrl, validatePost, classifySaveError, statusOf, textFromHtml } from '../../src/lib/blogAdmin.ts';

const valid = { title: 'Planning an ERP rollout', slug: 'planning-an-erp-rollout', excerpt: 'A short summary.', content: '<p>Body</p>', category: 'Technology', image: '' };

test('slugify: lowercase, hyphens, accents and symbols removed', () => {
  assert.equal(slugify('Planning an ERP Rollout: 2027 Guide!'), 'planning-an-erp-rollout-2027-guide');
  assert.equal(slugify('  Café & Résumé  '), 'cafe-and-resume');
  assert.equal(slugify('---'), '');
  assert.equal(slugify('a'.repeat(150)).length, 100);
});

test('slugProblem: accepts clean slugs, rejects spaces, capitals, double hyphens and empty', () => {
  assert.equal(slugProblem('good-slug-2'), null);
  for (const bad of ['', 'Has Caps', 'has space', 'double--hyphen', '-lead', 'trail-', 'under_score', 'a'.repeat(101)]) assert.ok(slugProblem(bad), bad);
});

test('statusOf: only true is published', () => {
  assert.equal(statusOf(true), 'published');
  assert.equal(statusOf(false), 'draft');
  assert.equal(statusOf(null), 'draft');
});

test('checkImageUrl: https and site paths ok; http, stock libraries and junk rejected; odd extension warned', () => {
  assert.equal(checkImageUrl('').kind, 'empty');
  assert.equal(checkImageUrl('https://cdn.example.com/a.jpg').kind, 'ok');
  assert.equal(checkImageUrl('/images/a.webp').kind, 'ok');
  assert.equal(checkImageUrl('http://cdn.example.com/a.jpg').kind, 'error');
  assert.equal(checkImageUrl('https://images.unsplash.com/photo-1?w=800').kind, 'error');
  assert.equal(checkImageUrl('https://images.pexels.com/photos/1/a.jpeg').kind, 'error');
  assert.equal(checkImageUrl('not a url').kind, 'error');
  assert.equal(checkImageUrl('javascript:alert(1)').kind, 'error');
  assert.equal(checkImageUrl('//evil.example.com/a.jpg').kind, 'error');
  assert.equal(checkImageUrl('https://example.com/page').kind, 'warning');
});

test('validatePost: valid post passes; each missing field reported', () => {
  assert.deepEqual(validatePost(valid), {});
  const errs = validatePost({ title: '', slug: 'Bad Slug', excerpt: '', content: '<p> </p>', category: '', image: 'http://x.com/a.jpg' });
  for (const k of ['title', 'slug', 'excerpt', 'content', 'category', 'image']) assert.ok(errs[k], k);
  assert.deepEqual(validatePost({ ...valid, content: '<img src="/images/a.jpg" alt="Chart">' }), {});
});

test('textFromHtml strips tags and entities', () => {
  assert.equal(textFromHtml('<h2>A&amp;B</h2><p>x&nbsp;y</p><script>bad()</script>'), 'A&B x y');
});

test('classifySaveError: maps Supabase errors to clear kinds, never says saved', () => {
  const cases = [
    [{ code: '23505', message: 'duplicate key value violates unique constraint "blog_posts_slug_key"' }, 'duplicate-slug', false],
    [{ code: '42501', message: 'new row violates row-level security policy for table "blog_posts"' }, 'permission', false],
    [{ code: 'no-rows' }, 'permission', false],
    [{ code: 'PGRST301', message: 'JWT expired' }, 'session', true],
    [{ code: '23502', message: 'null value in column "title"' }, 'validation', false],
    [{ code: '', message: 'TypeError: Failed to fetch' }, 'network', true],
    [new Error('Missing Supabase environment variables'), 'unavailable', false],
    [{ code: 'XX000', message: 'boom' }, 'database', true],
  ];
  for (const [err, kind, retryable] of cases) {
    const r = classifySaveError(err, 'saved');
    assert.equal(r.kind, kind, JSON.stringify(err));
    assert.equal(r.retryable, retryable, kind);
    assert.match(r.message, /was not saved/);
    assert.doesNotMatch(r.message, /local storage/i);
  }
});
