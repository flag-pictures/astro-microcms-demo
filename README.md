# Astro + microCMS Demo

ベンダー向けデモサイト。Astro + microCMS + Vercel の構成で、ブログの一覧・詳細・プレビュー機能を実装しています。

---

## セットアップ

```bash
# 1. 依存関係インストール
npm install

# 2. 環境変数を設定（.env.example をコピーして値を入力）
cp .env.example .env
```

`.env` に microCMS の接続情報を入力してください：

```
MICROCMS_SERVICE_DOMAIN=your-service-domain
MICROCMS_API_KEY=your-api-key
PUBLIC_MICROCMS_SERVICE_DOMAIN=your-service-domain
PUBLIC_MICROCMS_API_KEY=your-api-key
```

```bash
# 3. 開発サーバー起動
npm run dev
# → http://localhost:4321 で確認
```

---

## ビルド（SSG）

```bash
# 静的HTMLを生成
npm run build

# dist/ に純粋なHTMLファイルが出力される
ls dist/
ls dist/blog/    # 各記事の index.html が存在

# ビルド結果をローカルで確認
npm run preview
```

**ポイント:** `dist/` の中身は純粋な静的ファイル（HTML/CSS/JS）です。Node.js なしで任意の Web サーバーから配信できます。

---

## Vercel デプロイ手順

```
1. GitHub にリポジトリを push
2. Vercel (https://vercel.com) でプロジェクトをインポート
3. 環境変数を設定:
   - MICROCMS_SERVICE_DOMAIN
   - MICROCMS_API_KEY
   - PUBLIC_MICROCMS_SERVICE_DOMAIN
   - PUBLIC_MICROCMS_API_KEY
4.「Deploy」をクリック → 自動でビルド・デプロイ
5. 以降、main ブランチに push するたびに自動デプロイ
```

### Webhook 設定（記事公開で自動再ビルド）

```
1. Vercel: Settings > Git > Deploy Hooks で Webhook URL を生成
2. microCMS: API設定 > Webhook に上記 URL を登録
3. 以降、microCMS で記事を公開 → 自動でサイトに反映（1〜3分）
```

---

## プレビュー機能

microCMS 管理画面から下書き記事をプレビューできます。

### microCMS 側の設定

```
API設定 > 画面プレビュー > 遷移先URL:
https://{デプロイURL}/preview?contentId={CONTENT_ID}&draftKey={DRAFT_KEY}

※ ローカル開発時:
http://localhost:4321/preview?contentId={CONTENT_ID}&draftKey={DRAFT_KEY}
```

設定後、microCMS 管理画面の「プレビュー」ボタンを押すと、下書き記事がブラウザに表示されます。

---

## ファイル構成

```
src/
├── lib/microcms.ts         # microCMS クライアント＋型定義
├── layouts/Layout.astro    # 共通 HTML レイアウト（<slot /> で子を差し込む）
├── styles/global.css       # Tailwind CSS
└── pages/
    ├── index.astro         # ブログ一覧（トップページ）
    ├── blog/[id].astro     # ブログ詳細（動的ルート）
    └── preview.astro       # プレビューページ
```

---

## Next.js 版との対応表

| 概念 | Next.js (demo/) | Astro (demo-astro/) |
|---|---|---|
| 環境変数 | `process.env.XXX` | `import.meta.env.XXX` |
| レイアウト | `app/layout.tsx` (React) | `layouts/Layout.astro` (`<slot />`) |
| 一覧ページ | `app/page.tsx` | `pages/index.astro` |
| 動的ルート生成 | `generateStaticParams` | `getStaticPaths` |
| リンク | `<Link>` (next/link) | `<a>` (標準 HTML) |
| 画像 | `<Image>` (next/image) | `<img>` (標準 HTML) |
| HTML 挿入 | `dangerouslySetInnerHTML` | `set:html` ディレクティブ |
| プレビュー | Draft Mode (標準機能) | preview.astro (クライアントサイド) |
| ビルド出力 | `.next/` (Node.js 必要) | `dist/` (純粋な静的 HTML) |
| デプロイ先 | Vercel | Vercel (同じ) |
