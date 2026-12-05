import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { processContactSubmission } from './server/contactHandler.js';

function attachContactMiddleware(middlewares) {
  middlewares.use('/api/contact', async (req, res, next) => {
    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
      return;
    }

    let rawBody = '';
    req.on('data', (chunk) => {
      rawBody += chunk;
      if (rawBody.length > 64 * 1024) {
        req.destroy();
      }
    });

    req.on('end', async () => {
      try {
        const parsed = JSON.parse(rawBody || '{}');
        const { status, payload } = await processContactSubmission(parsed);
        res.statusCode = status;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(payload));
      } catch {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ ok: false, error: 'Invalid JSON payload.' }));
      }
    });
  });
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-contact-api',
      configureServer(server) {
        attachContactMiddleware(server.middlewares);
      },
      configurePreviewServer(server) {
        attachContactMiddleware(server.middlewares);
      },
    },
  ],
});
