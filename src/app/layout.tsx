import type { Metadata } from "next";
import { Zen_Kaku_Gothic_New, Figtree } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { DEFAULT_OG_IMAGE } from "@/lib/og";

const zenKaku = Zen_Kaku_Gothic_New({
  // 見出し用。500はサイト内で未使用（font-semibold=600は700で描画される）ため外した。
  // 1ウェイトごとに@font-face約120件がレンダリングをブロックするCSSに入るため、使うものだけに絞る。
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-zen",
  display: "swap",
  // 日本語フォントは unicode-range で百数十ファイルに分割されるため、
  // preload すると全分割ファイル（約200本・約3MB）が<head>で先読みされ、
  // モバイルでCSS・LCP画像の読み込みを大きく遅らせていた（2026-10-26 PageSpeedで確認）。
  // preloadを止めると、ページで実際に使う文字の分割ファイルだけが読み込まれる。
  preload: false,
});

// 本文はWebフォント（Noto Sans JP）をやめ、端末標準の日本語フォントを使う（globals.css の --font-system）。
// Noto Sans JPは約1.3MBのフォントと約360件の@font-faceで、表示開始を遅らせていた（2026-10-26）。

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const BASE_URL = "https://www.inutosanin.jp";

export const metadata: Metadata = {
  title: {
    default: "イヌとサンイン | 山陰の犬オーナーのためのポータルサイト",
    template: "%s | イヌとサンイン",
  },
  description:
    "鳥取・島根の犬オーナーのための情報サイト。ドッグラン・動物病院・ペットホテル・ペットOK飲食店・保護犬情報を一か所に。",
  keywords: ["山陰", "犬", "ドッグラン", "動物病院", "ペットホテル", "鳥取", "島根", "保護犬"],
  metadataBase: new URL(BASE_URL),
  openGraph: {
    type: "website",
    url: BASE_URL,
    siteName: "イヌとサンイン",
    title: "イヌとサンイン | 山陰の犬オーナーのためのポータルサイト",
    description:
      "鳥取・島根の犬オーナーのための情報サイト。ドッグラン・動物病院・ペットホテル・ペットOK飲食店・保護犬情報を一か所に。",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "イヌとサンイン",
      },
    ],
    locale: "ja_JP",
  },
  verification: {
    google: "1KWlAnQkrgavNJ4UXpHhJZJHk4e_aaJ9dzXRUjOMNfg",
  },
  twitter: {
    card: "summary_large_image",
    title: "イヌとサンイン | 山陰の犬オーナーのためのポータルサイト",
    description:
      "鳥取・島根の犬オーナーのための情報サイト。ドッグラン・動物病院・ペットホテル・ペットOK飲食店・保護犬情報を一か所に。",
    images: [DEFAULT_OG_IMAGE],
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "イヌとサンイン",
    url: BASE_URL,
    description: "山陰の犬オーナーのためのポータルサイト",
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "イヌとサンイン",
    url: BASE_URL,
    logo: `${BASE_URL}/icons/inutosanin.svg`,
    parentOrganization: {
      "@type": "Organization",
      "@id": "https://greatbrain475.com/#organization",
      name: "株式会社グレートブレーン",
      url: "https://greatbrain475.com/",
    },
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${zenKaku.variable} ${figtree.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF6F1] text-foreground font-body">
        {children}
        <Analytics />
        <GoogleAnalytics gaId="G-ZXNTDKL625" />
      </body>
    </html>
  );
}
