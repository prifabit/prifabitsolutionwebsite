/*
 * Build-time renderer for the homepage (used by scripts/prerender.mjs, never
 * shipped to the browser). It renders the same component tree as the browser
 * app, with a StaticRouter in place of the BrowserRouter, and collects the
 * Helmet head tags so the prerendered page has the correct title, description,
 * canonical URL and structured data.
 */
import { StrictMode } from 'react';
// React Router 7 exports StaticRouter from the package root; the v6
// 'react-router-dom/server' entry no longer exists (V3.2.4).
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { AppContent } from './App';

export function createApp(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const app = (
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <AppContent />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>
  );
  return { app, helmetContext };
}

/**
 * Public site facts for the agent files written after the prerender
 * (scripts/agent-files.mjs: llms.txt, index.md and the MCP server's data).
 * Everything here is already published on the site. This file is never
 * hot-reloaded, so the Fast Refresh export rule does not apply.
 */
/* eslint-disable react-refresh/only-export-components */
export { COMPANY_NAME, SITE_URL, CONTACT, OFFICES, SOCIAL } from './lib/site';
export { PILLARS } from './data/pillars';
export { SERVICES } from './data/services';
export { PRODUCTS } from './data/products';
export { CASE_STUDIES, ATTRIBUTION_LABELS } from './data/caseStudies';
