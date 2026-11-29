import Image from "next/image";
import Link from "next/link";
import { MASAO_INSTAGRAM_URL } from "@/lib/social";

const footerLinks = [
  { label: "スポット一覧", href: "/spots" },
  { label: "ドッグラン", href: "/spots?category=dogrun" },
  { label: "動物病院", href: "/spots?category=vet" },
  { label: "ペットホテル", href: "/spots?category=hotel" },
  { label: "ペットOK飲食店", href: "/spots?category=restaurant" },
  { label: "ペット用品店・サロン", href: "/spots?category=shop" },
  { label: "保護犬情報", href: "/spots?category=adoption" },
  { label: "山陰産ドッグフード", href: "/dog-food" },
  { label: "わんこグッズ比較", href: "/wanko-goods" },
  { label: "トピックス", href: "/#topics" },
  { label: "このサイトについて", href: "/about" },
  { label: "お問い合わせ", href: "/contact" },
  { label: "スペシャルサンクス", href: "/thanks" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#EDE8E0" }}>
      <div className="max-w-5xl mx-auto py-12 px-6 flex flex-col gap-8">

        {/* 1段目：縦並び・センター */}
        <div className="flex flex-col items-center text-center gap-3">
          <Link href="/">
            <Image src="/icons/inutosanin.svg" alt="イヌとサンイン" width={240} height={80} />
          </Link>
          <p className="text-sm text-foreground/75 font-normal">愛犬と楽しむサンインのすべて</p>
          <p className="text-sm text-foreground/75">山陰（鳥取・島根）の犬オーナーのためのポータルサイト</p>
          <a
            href={MASAO_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-foreground/70 hover:text-accent transition-colors"
          >
            📸 案内役の黒パグ・マサオのInstagram
          </a>
        </div>

        {/* 2段目：リンク集 */}
        <div className="border-t border-foreground/10 pt-8">
          <nav className="flex flex-wrap gap-4">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-foreground/70 hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* 3段目：投稿ボタン */}
        <div className="border-t border-foreground/10 pt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/confirm-spots"
            className="inline-flex items-center justify-center gap-1.5 border-2 border-accent text-[#8C4415] hover:bg-accent hover:text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-all"
          >
            🐾 犬同伴OK情報を報告する
          </Link>
          <Link
            href="/suggest-spot"
            className="inline-flex items-center justify-center gap-1.5 bg-accent text-white hover:bg-accent/90 text-sm font-semibold px-6 py-2.5 rounded-full transition-all"
          >
            ＋ スポットを投稿する
          </Link>
        </div>

        {/* 4段目：コピーライト */}
        <div className="border-t border-foreground/10 pt-6 text-xs text-foreground/70 text-center">
          © 2025 イヌとサンイン
        </div>

        {/* 管理リンク（目立たせない） */}
        <div className="text-center">
          <Link href="/admin/spots" className="text-[10px] text-foreground/70 hover:text-foreground transition-colors">
            管理
          </Link>
        </div>

      </div>
    </footer>
  );
}
