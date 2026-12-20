import { defineConfig } from 'vite';

// host: true makes the app reachable from other devices on the same network (e.g. your phone).
export default defineConfig({
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api/chesscom': {
        target: 'https://api.chess.com',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api\/chesscom/, '/pub'),
      },
    },
  },
  preview: { port: 4173, host: true },
});
