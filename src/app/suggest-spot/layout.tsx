import type { Metadata } from "next";
import Header from "@/app/_components/Header";
import Footer from "@/app/_components/Footer";

// 投稿フォーム本体は "use client" のためここで題名を付ける。
// 以前はサイト共通のヘッダー・フッターがなく、トップや他のページへ戻る道がなかった。
export const metadata: Metadata = {
  title: "スポットを投稿する",
  description:
    "山陰（鳥取・島根）で愛犬と行ける犬同伴OKのスポットを教えてください。確認のうえ、イヌとサンインへの掲載を検討します。",
};

export default function SuggestSpotLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
