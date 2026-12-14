import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { getInstagramReels } from './server/reelsSync.mjs';

function instagramReelsApiPlugin() {
  const attachMiddleware = (middlewares) => {
    middlewares.use('/api/reels', async (req, res, next) => {
      if (req.method !== 'GET') return next();
      try {
        const url = new URL(req.url || '/', 'http://localhost');
        const feedUrl = url.searchParams.get('feedUrl') || '';
        const forceRefresh = url.searchParams.get('refresh') === '1';
        const data = await getInstagramReels({ feedUrl, forceRefresh });
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');
        res.end(JSON.stringify(data));
      } catch (error) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Failed to sync reels', details: String(error) }));
      }
    });
  };

  return {
    name: 'instagram-reels-api',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), instagramReelsApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          ogl: ['ogl'],
          r3f: ['three', '@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
});
