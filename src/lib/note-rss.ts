// note.com（イヌとサンイン）のRSSから記事一覧を取得する。
// トップページの「新着トピックス」と /topics ページで共通で使う。

export const NOTE_URL = "https://note.com/inutosanin";
const NOTE_RSS_URL = `${NOTE_URL}/rss`;

export type NoteArticle = {
  title: string;
  link: string;
  pubDate: string;
  thumbnail: string;
  excerpt: string;
};

// HTMLタグを除去してプレーンテキストを取得
function stripHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

// limit 件まで取得。取得に失敗したときは空配列を返す（ページ全体は落とさない）
export async function fetchNoteArticles(limit: number): Promise<NoteArticle[]> {
  try {
    const res = await fetch(NOTE_RSS_URL, {
      // 10分ごとに取り直す（毎回取りに行くと表示が遅くなるため）
      next: { revalidate: 600 },
    });

    if (!res.ok) return [];

    const xml = await res.text();
    const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];

    return itemMatches.slice(0, limit).map((item) => {
      const title = item.match(/<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>/)?.[1]
        ?? item.match(/<title>([\s\S]*?)<\/title>/)?.[1]
        ?? "";
      const link = item.match(/<link>([\s\S]*?)<\/link>/)?.[1]
        ?? item.match(/<guid[^>]*>([\s\S]*?)<\/guid>/)?.[1]
        ?? "";
      const pubDate = item.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] ?? "";
      const thumbnail = item.match(/<media:thumbnail[^>]*>([\s\S]*?)<\/media:thumbnail>/)?.[1]
        ?? item.match(/<media:thumbnail\s+url="([^"]+)"/)?.[1]
        ?? "";
      // CDATA内のHTMLから本文冒頭を抽出（末尾の「続きをみる」リンクは除外）
      const rawDesc = item.match(/<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>/)?.[1] ?? "";
      const excerpt = stripHtml(rawDesc.replace(/<a\s[^>]*>続きをみる<\/a>/g, ""));

      return {
        title: title.trim(),
        link: link.trim(),
        pubDate: pubDate.trim(),
        thumbnail: thumbnail.trim(),
        excerpt,
      };
    });
  } catch (e) {
    console.error("[RSS] fetch error:", e);
    return [];
  }
}

// 「2026.12.18」形式の日付（日本時間）
export function formatPubDate(pubDate: string) {
  if (!pubDate) return "";
  const d = new Date(pubDate);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).replace(/\//g, ".");
}
