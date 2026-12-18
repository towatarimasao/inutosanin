import Header from "@/app/_components/Header";
import Footer from "@/app/_components/Footer";

// 以前はサイト共通のヘッダー・フッターがなく、トップや他のページへ戻る道がなかった。
export default function ConfirmSpotsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
