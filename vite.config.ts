import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * `vite preview` serves dist/index.html for unknown URLs. Since V3.2 that file
 * is the prerendered homepage, so other routes must get the empty SPA shell
 * (dist/app.html) instead, exactly as the hosting rewrites do (netlify.toml,
 * public/_redirects, public/.htaccess).
 */
function previewShellFallback(): Plugin {
  return {
    name: 'prifab-preview-shell-fallback',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ?? '/';
        const path = url.split('?')[0];
        const isPage = req.method === 'GET' && path !== '/' && path !== '/index.html' && !/\.[a-z0-9]+$/i.test(path);
        const accept = req.headers.accept ?? '*/*';
        if (isPage && (accept.includes('text/html') || accept.includes('*/*'))) req.url = '/app.html';
        next();
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), previewShellFallback()],
  // Build-time homepage render (src/entry-server.tsx): bundle the CommonJS
  // Helmet package so Node can load the SSR output as an ES module.
  ssr: { noExternal: ['react-helmet-async'] },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
