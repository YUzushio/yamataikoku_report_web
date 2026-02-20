import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './', // github.io対応
  plugins: [react()],
  build: {
  },
  server: {
    port: 5173, // 開発サーバーのポート（未指定時もデフォルトは 5173）。Docker で npm run dev を 80 で使う場合は port: 80 に変更
    open: '/',
    hmr: true,
    watch: {
      usePolling: true,
    },
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      'Pragma': 'no-cache',
      'Expires': '0',
    },
  },
}); 