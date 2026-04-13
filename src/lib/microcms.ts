import { createClient } from 'microcms-js-sdk';
import type { MicroCMSImage, MicroCMSListContent } from 'microcms-js-sdk';

// microCMSクライアント（ビルド時に使用）
export const client = createClient({
  serviceDomain: import.meta.env.MICROCMS_SERVICE_DOMAIN,
  apiKey: import.meta.env.MICROCMS_API_KEY,
});

// 型定義（既存Next.jsデモと同一）
export type Category = {
  name: string;
} & MicroCMSListContent;

export type Blog = {
  title: string;
  content: string;
  eyecatch?: MicroCMSImage;
  category?: Category;
} & MicroCMSListContent;

// ブログ一覧取得
export async function getBlogs() {
  return await client.getList<Blog>({ endpoint: 'blogs' });
}

// ブログ詳細取得（draftKey指定でプレビュー対応）
export async function getBlogDetail(
  contentId: string,
  options?: { draftKey?: string }
) {
  return await client.get<Blog>({
    endpoint: 'blogs',
    contentId,
    queries: options?.draftKey ? { draftKey: options.draftKey } : undefined,
  });
}
