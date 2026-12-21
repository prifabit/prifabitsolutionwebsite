import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { normaliseCurrentUrl } from './lib/safePath';
import { registerWebMcpTools } from './lib/webmcp';
// IBM Plex Sans is self-hosted (OFL licence) instead of loaded from Google Fonts:
// no render-blocking third-party stylesheet, and visitor IP addresses are not
// sent to a third party just to render text. Latin subset, the four weights used.
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans/latin-700.css';
import './index.css';

// Collapse repeated slashes and cap the path length before the router runs
// (defence in depth and clean URLs; see lib/safePath.ts).
normaliseCurrentUrl();

// WebMCP tools for in-browser AI agents (src/lib/webmcp.ts), registered on
// page load before React renders; a no-op in browsers without WebMCP.
registerWebMcpTools();

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The homepage HTML is rendered at build time (scripts/prerender.mjs) so its
// content paints before the JavaScript has loaded; React then hydrates it.
// Every other route is served the empty shell (app.html) and rendered in the
// browser as before. If a host serves the homepage file for another URL,
// discard the markup and render normally.
if (container.hasChildNodes() && window.location.pathname === '/') {
  hydrateRoot(container, app);
} else {
  container.textContent = '';
  createRoot(container).render(app);
}

