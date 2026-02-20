import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, existsSync } from 'fs';
import { join } from 'path';

export default defineConfig({
  // GitHub Pages のプロジェクトサイトでは BASE_PATH を /リポジトリ名/ に設定（CI で設定）。未設定時はルート
  base: process.env.BASE_PATH || '/',
  plugins: [
    react(),
    // GitHub Pages 用: 404 でも index を返して SPA のクライアントルーティングを有効にする
    {
      name: 'copy-404',
      closeBundle() {
        const out = join(process.cwd(), 'dist');
        const index = join(out, 'index.html');
        if (existsSync(index)) {
          copyFileSync(index, join(out, '404.html'));
        }
      },
    },
  ],
  build: {
  },
  server: {
    port: 5173, // 開発サーバーのポート（未指定時もデフォルトは 5173）。Docker で npm run dev を 80 で使う場合は port: 80 に変更
    open: false, // Docker 等で xdg-open が無い環境では ENOENT になるため無効化。ブラウザは手動で http://localhost:5173/ を開く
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