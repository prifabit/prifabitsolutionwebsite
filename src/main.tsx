import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
// IBM Plex Sans is self-hosted (OFL licence) instead of loaded from Google Fonts:
// no render-blocking third-party stylesheet, and visitor IP addresses are not
// sent to a third party just to render text. Latin subset, the four weights used.
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans/latin-700.css';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
