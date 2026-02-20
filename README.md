# 邪馬台国論争インタラクティブWebアプリ

React + Vite + TypeScript で構成された邪馬台国論争のインタラクティブダッシュボードです。

## GitHub Pages で表示する

1. このリポジトリを GitHub にプッシュする。
2. **Settings** → **Pages** → **Build and deployment** で **Source** を **GitHub Actions** に設定する。
3. `main` ブランチにプッシュする（または Actions タブから「Deploy to GitHub Pages」ワークフローを手動実行する）。

デプロイ後、次の URL で表示されます。

- **プロジェクトサイト**: `https://<あなたのユーザー名>.github.io/<リポジトリ名>/`

デフォルトブランチが `master` の場合は、`.github/workflows/deploy-pages.yml` の `branches: [main]` を `branches: [master]` に変更してください。

## 開発

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
```

ローカルで GitHub Pages と同じベースパスでプレビューする場合:

```bash
BASE_PATH=/リポジトリ名/ npm run build
npx serve dist -p 4173
```
