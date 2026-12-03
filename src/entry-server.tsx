/*
 * Build-time renderer for the homepage (used by scripts/prerender.mjs, never
 * shipped to the browser). It renders the same component tree as the browser
 * app, with a StaticRouter in place of the BrowserRouter, and collects the
 * Helmet head tags so the prerendered page has the correct title, description,
 * canonical URL and structured data.
 */
import { StrictMode } from 'react';
import { StaticRouter } from 'react-router-dom/server';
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
