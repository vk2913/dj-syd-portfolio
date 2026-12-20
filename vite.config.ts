import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { getInstagramReels } from './server/reelsSync.mjs';

function instagramReelsApiPlugin() {
  const attachMiddleware = (middlewares: { use: (path: string, handler: (req: any, res: any, next: () => void) => void) => void }) => {
    middlewares.use('/api/reels', async (req, res, next) => {
      if (req.method !== 'GET') return next();
      try {
        const url = new URL(req.url || '/', 'http://localhost');
        const forceRefresh = url.searchParams.get('refresh') === '1';
        const data = await getInstagramReels({ forceRefresh });
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.end(JSON.stringify(data));
      } catch {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ error: 'Unable to load reels feed.' }));
      }
    });
  };

  return {
    name: 'instagram-reels-api',
    configureServer(server: { middlewares: any }) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server: { middlewares: any }) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), instagramReelsApiPlugin()],
  build: {
    modulePreload: {
      resolveDependencies: (_filename: string, deps: string[]) =>
        deps.filter((dep) => !dep.includes('r3f-') && !dep.includes('ModelViewer-')),
    },
    rollupOptions: {
      output: {
        manualChunks: {
          r3f: ['three', '@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
});
