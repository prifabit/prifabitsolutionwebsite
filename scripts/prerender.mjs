#!/usr/bin/env node
/*
 * Prerender the homepage after `vite build` (V3.2, homepage mobile LCP).
 *
 * 1. Copies the built SPA shell dist/index.html to dist/app.html. Hosting
 *    rewrites every non-file URL except "/" to app.html (netlify.toml,
 *    public/_redirects, public/.htaccess; the preview server in vite.config.ts).
 * 2. Renders "/" with the SSR bundle (dist-ssr/entry-server.js), waits for the
 *    lazily loaded Home page, and writes the HTML and Helmet head tags into
 *    dist/index.html. The browser hydrates it (src/main.tsx).
 * No new dependency: react-dom/server is part of react-dom.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { Writable } from 'node:stream';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { renderToPipeableStream } from 'react-dom/server';

const DIST = resolve('dist');
const { createApp } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);

function renderToString(app) {
  return new Promise((done, fail) => {
    let html = '';
    const sink = new Writable({
      write(chunk, _enc, cb) {
        html += chunk.toString();
        cb();
      },
      final(cb) {
        done(html);
        cb();
      },
    });
    const stream = renderToPipeableStream(app, {
      onAllReady() {
        stream.pipe(sink);
      },
      onShellError: fail,
      onError: fail,
    });
  });
}

const shell = readFileSync(`${DIST}/index.html`, 'utf8');
if (!shell.includes('<div id="root"></div>')) throw new Error('dist/index.html has no empty #root; was it already prerendered?');
writeFileSync(`${DIST}/app.html`, shell);

const { app, helmetContext } = createApp('/');
const body = await renderToString(app);
const h = helmetContext.helmet;
if (!h) throw new Error('Helmet produced no head tags');
const head = [h.title, h.meta, h.link, h.script].map((t) => t.toString()).join('\n    ');

// Replace the shell's static title and description with the page's own tags.
let page = shell.replace(/<title>[\s\S]*?<\/title>\s*/, '').replace(/<!-- data-rh[^>]*-->\s*/, '').replace(/<meta name="description"[^>]*data-rh="true"[^>]*\/?>\s*/, '');
// Preload the two weights used above the fold (body 400, headings 600) so they
// download alongside the stylesheet instead of after it.
const fonts = readdirSync(`${DIST}/assets`).filter((f) => /^ibm-plex-sans-latin-(400|600)-normal-.*\.woff2$/.test(f));
const preloads = fonts.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`).join('\n    ');
if (/name="theme-color"/.test(head)) page = page.replace(/<meta name="theme-color"[^>]*\/?>\s*/, '');
page = page.replace('</head>', `    ${preloads}\n    ${head}\n  </head>`).replace('<div id="root"></div>', `<div id="root">${body}</div>`);

if ((page.match(/<title[\s>]/g) || []).length !== 1) throw new Error('Prerendered page must have exactly one <title>');
if ((page.match(/name="description"/g) || []).length !== 1) throw new Error('Prerendered page must have exactly one description');
if (!/<h1[\s>]/.test(body)) throw new Error('Prerendered homepage has no <h1>');
writeFileSync(`${DIST}/index.html`, page);
console.log(`Prerendered / (${Math.round(page.length / 1024)} KB HTML); SPA shell written to dist/app.html`);
