// ページを10分間キャッシュして配信する（毎回サーバーで組み立てると表示が遅くなるため）
export const revalidate = 600;

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/_components/Header";
import Footer from "@/app/_components/Footer";
import { fetchNoteArticles, formatPubDate, NOTE_URL } from "@/lib/note-rss";

const BASE_URL = "https://www.inutosanin.jp";

export const metadata: Metadata = {
  title: "トピックス｜山陰の犬との暮らし・おでかけ情報",
  description:
    "山陰（鳥取・島根）で犬と暮らす人に向けた、季節のおでかけ・お世話のコツ・地域ニュースなどの記事一覧です。案内役の黒パグ・マサオと一緒にお届けします。",
  alternates: { canonical: `${BASE_URL}/topics` },
};

// 以前は別のデータベース（topics）から一覧を出していたが、記事が入っておらず
// 「トピックスはまだありません」と表示されていた。トップページと同じく note の記事を一覧にする。
export default async function TopicsPage() {
  const articles = await fetchNoteArticles(30);

  return (
    <>
      <Header />

      <main className="flex flex-col flex-1 bg-[#FAF6F1]">
        <section className="bg-[#EDE8E0] px-6 py-10">
          <div className="max-w-5xl mx-auto">
            <p className="text-xs font-en font-semibold text-accent tracking-widest mb-2">TOPICS</p>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">トピックス</h1>
            <p className="text-sm text-subtext mt-2">
              山陰で犬と暮らす毎日に役立つ記事を、noteで発信しています。
            </p>
          </div>
        </section>

        <section className="px-6 py-12">
          <div className="max-w-5xl mx-auto">
            {articles.length === 0 ? (
              <p className="text-subtext text-center py-20">
                記事を読み込めませんでした。時間をおいて再度お試しください。
              </p>
            ) : (
              <ul className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <li key={article.link}>
                    <a
                      href={article.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-accent/15 hover:shadow-lg transition-all duration-200"
                    >
                      <div className="relative aspect-video overflow-hidden bg-[#E2EEE8]">
                        {article.thumbnail ? (
                          <Image
                            src={article.thumbnail}
                            alt={article.title}
                            fill
                            sizes="(max-width: 1024px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center text-accent/30 text-5xl">
                            🐾
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col gap-2 p-4 flex-1">
                        <span className="font-en text-xs font-semibold text-accent">
                          {formatPubDate(article.pubDate)}
                        </span>
                        <p className="font-bold text-sm sm:text-base text-foreground line-clamp-2 leading-snug">
                          {article.title}
                        </p>
                        {article.excerpt && (
                          <p className="text-xs sm:text-sm text-subtext line-clamp-3 leading-relaxed">
                            {article.excerpt}
                          </p>
                        )}
                        <span className="mt-auto pt-2 text-xs sm:text-sm font-semibold text-accent group-hover:underline">
                          noteで読む →
                        </span>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-12 flex flex-col items-center gap-4">
              <a
                href={NOTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border-2 border-accent text-accent hover:bg-accent hover:text-white font-semibold px-8 py-3 rounded-full transition-all"
              >
                noteでもっと見る
              </a>
              <Link href="/" className="text-sm text-subtext hover:text-foreground transition-colors">
                ← トップページに戻る
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
