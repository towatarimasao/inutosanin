import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../_components/Header";
import Footer from "../_components/Footer";

// 絵本『オモチたちの全国市区町村めぐり』のハブページ
// 構成・文章・画像：きなこ（Drive「きなこ×クロコCEO 連携」の構成案 2026-12-05）
// 実装：クロコCEO（2026-12-10）
// 画像は public/ehon/ に置く（英数字のファイル名。対応表は scripts/ehon-import-images.py）

const TITLE = "絵本『オモチたちの全国市区町村めぐり』";
const DESCRIPTION =
  "5人の犬のなかまが日本の市区町村をひとつずつ旅して、ごはん・温泉・歴史・神社をめぐる絵本シリーズ。キャラクター紹介、旅のルール、旅の候補地、御守り図鑑をまとめたページです。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/ehon" },
  // 水面下で準備中（2026-12-10 トワさん指示）：検索に出さない・サイト内からもリンクしない。
  // 正式公開するときは、この robots を消し、sitemap.ts に /ehon を戻し、トップやメニューからリンクする。
  robots: { index: false, follow: false },
  openGraph: {
    title: `${TITLE} | イヌとサンイン`,
    description: DESCRIPTION,
    url: "/ehon",
    images: [{ url: "/ehon/cast-master-v6.webp", alt: "オモチたち5人の集合絵" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | イヌとサンイン`,
    description: DESCRIPTION,
    images: ["/ehon/cast-master-v6.webp"],
  },
};

type Character = {
  name: string;
  breed: string;
  role: string;
  profile: React.ReactNode;
  en: string;
  image: string;
};

const characters: Character[] = [
  {
    name: "オモチ",
    breed: "パグ",
    role: "主人公",
    profile: (
      <>
        <ruby>食<rt>く</rt></ruby>いしんぼうの<ruby>主人公<rt>しゅじんこう</rt></ruby>。おいしいものには<ruby>目<rt>め</rt></ruby>がない。
      </>
    ),
    en: "Pug. Our hero, and always hungry.",
    image: "/ehon/chara-omochi.webp",
  },
  {
    name: "ワサビ",
    breed: "柴犬",
    role: "参謀",
    profile: (
      <>
        <ruby>旅<rt>たび</rt></ruby>の<ruby>作戦係<rt>さくせんがかり</rt></ruby>。<ruby>片目<rt>かため</rt></ruby>のルーペがトレードマーク。
      </>
    ),
    en: "Shiba Inu. The planner, with a monocle on a chain.",
    image: "/ehon/chara-wasabi.webp",
  },
  {
    name: "ユズ",
    breed: "チワワ",
    role: "ヒロイン",
    profile: (
      <>
        みんなのヒロイン。
      </>
    ),
    en: "Chihuahua. The heroine of the team.",
    image: "/ehon/chara-yuzu.webp",
  },
  {
    name: "オカキ",
    breed: "セントバーナード",
    role: "ご隠居",
    profile: (
      <>
        <ruby>旅<rt>たび</rt></ruby>のご<ruby>隠居<rt>いんきょ</rt></ruby>。<ruby>三度笠<rt>さんどがさ</rt></ruby>がトレードマーク。
      </>
    ),
    en: "St. Bernard. The wise elder in a traditional straw hat.",
    image: "/ehon/chara-okaki.webp",
  },
  {
    name: "アンズ",
    breed: "ダックスフンド",
    role: "語り部",
    profile: (
      <>
        <ruby>物語<rt>ものがたり</rt></ruby>の<ruby>語<rt>かた</rt></ruby>り<ruby>部<rt>べ</rt></ruby>。<ruby>忍者<rt>にんじゃ</rt></ruby>みたいな<ruby>頭巾<rt>ずきん</rt></ruby>とリボンが<ruby>目印<rt>めじるし</rt></ruby>。
      </>
    ),
    en: "Dachshund. The storyteller, in a ninja-style hood.",
    image: "/ehon/chara-anzu.webp",
  },
];

// 旅の候補地（構成案の12候補）。第1話は米子市（2026-12-10 決定）
const towns = [
  { name: "米子市", pref: "鳥取県", episode: 1 },
  { name: "白川村", pref: "岐阜県" },
  { name: "高山市", pref: "岐阜県" },
  { name: "富士河口湖町", pref: "山梨県" },
  { name: "別府市", pref: "大分県" },
  { name: "豊岡市", pref: "兵庫県" },
  { name: "倶知安町", pref: "北海道" },
  { name: "白馬村", pref: "長野県" },
  { name: "尾道市", pref: "広島県" },
  { name: "直島町", pref: "香川県" },
  { name: "草津町", pref: "群馬県" },
  { name: "松江市", pref: "島根県" },
] as const;

const steps = [
  {
    no: 1,
    title: (
      <>
        <ruby>町<rt>まち</rt></ruby>に<ruby>着<rt>つ</rt></ruby>く
      </>
    ),
    text: (
      <>
        ごはん・<ruby>温泉<rt>おんせん</rt></ruby>・<ruby>歴史<rt>れきし</rt></ruby>をめぐって、<ruby>町<rt>まち</rt></ruby>のいいところを<ruby>見<rt>み</rt></ruby>つけよう。
      </>
    ),
    en: "Arrive in town and explore its food, hot springs and history.",
    image: "/ehon/group-walk.webp",
    alt: "5人がならんで旅歩きをしている絵",
  },
  {
    no: 2,
    title: (
      <>
        クイズに<ruby>挑<rt>いど</rt></ruby>む
      </>
    ),
    text: (
      <>
        いじわるな<ruby>相手<rt>あいて</rt></ruby>が<ruby>出<rt>だ</rt></ruby>すクイズは3<ruby>問<rt>もん</rt></ruby>＋<ruby>大詰<rt>おおづ</rt></ruby>めの1<ruby>問<rt>もん</rt></ruby>。こたえのヒントは<ruby>旅<rt>たび</rt></ruby>のなかにかくれているよ。
      </>
    ),
    en: "Take on the rival's quiz: three questions plus a final one. The clues are hidden in the journey.",
    image: "/ehon/group-quiz.webp",
    alt: "5人がクイズに挑んでいる絵",
  },
  {
    no: 3,
    title: (
      <>
        <ruby>御守<rt>おまも</rt></ruby>りゲット
      </>
    ),
    text: (
      <>
        <ruby>正解<rt>せいかい</rt></ruby>すると、その<ruby>町<rt>まち</rt></ruby>の「1<ruby>番<rt>ばん</rt></ruby>の<ruby>神社<rt>じんじゃ</rt></ruby>」の<ruby>御守<rt>おまも</rt></ruby>りがもらえる。<ruby>御守<rt>おまも</rt></ruby>り<ruby>図鑑<rt>ずかん</rt></ruby>がひとつふえるよ。
      </>
    ),
    en: "Answer correctly to earn a charm from the town's top shrine, and add it to your collection.",
    image: "/ehon/group-omamori.webp",
    alt: "5人が御守りを手に入れて喜んでいる絵",
  },
];

export default function EhonHubPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* 1. ヒーロー */}
        <section className="max-w-5xl mx-auto w-full px-6 pt-8 pb-14">
          <p className="text-sm font-medium text-[#E24B4A] mb-3 tracking-wider">えほんシリーズ</p>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#2C2C2A] leading-snug mb-2">
            オモチたちと、<ruby>日本<rt>にっぽん</rt></ruby>のまちをめぐる<ruby>旅<rt>たび</rt></ruby>へ。
          </h1>
          <p className="font-en text-base text-[#6B6A64] mb-8">
            Travel Japan, town by town, with Omochi &amp; friends.
          </p>
          <div className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden bg-white shadow-sm mb-8">
            <Image
              src="/ehon/cast-master-v6.webp"
              alt="オモチ・ワサビ・ユズ・オカキ・アンズの5人の集合絵"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-contain"
            />
          </div>
          <div className="max-w-2xl text-[#2C2C2A] leading-relaxed space-y-3">
            <p>
              1<ruby>話<rt>わ</rt></ruby>で1つの<ruby>市区町村<rt>しくちょうそん</rt></ruby>。<ruby>旅<rt>たび</rt></ruby>のとちゅうで<ruby>出<rt>で</rt></ruby>されるクイズにこたえて、その<ruby>町<rt>まち</rt></ruby>の「1<ruby>番<rt>ばん</rt></ruby>の<ruby>神社<rt>じんじゃ</rt></ruby>」の<ruby>御守<rt>おまも</rt></ruby>りを<ruby>集<rt>あつ</rt></ruby>めます。
            </p>
            <p>
              <ruby>旅<rt>たび</rt></ruby>のきまりは「ひとり1<ruby>万円<rt>まんえん</rt></ruby>で1<ruby>泊<rt>ぱく</rt></ruby>2<ruby>日<rt>か</rt></ruby>」。<ruby>宿<rt>やど</rt></ruby>・ごはん・<ruby>観光<rt>かんこう</rt></ruby>・<ruby>温泉<rt>おんせん</rt></ruby>を、この<ruby>予算<rt>よさん</rt></ruby>のなかでやりくりします。
            </p>
            <p className="font-en text-sm text-[#6B6A64]">
              One episode, one town. Answer the quiz and collect a charm from the town&apos;s top shrine — all on a
              budget of $80 per person for a two-day, one-night trip.
            </p>
          </div>
        </section>

        {/* 2. 5人の紹介 */}
        <section className="bg-white/60 py-14" aria-labelledby="characters">
          <div className="max-w-5xl mx-auto w-full px-6">
            <h2 id="characters" className="font-heading text-2xl font-bold text-[#2C2C2A] mb-1">
              5<ruby>人<rt>にん</rt></ruby>のなかま
            </h2>
            <p className="font-en text-sm text-[#6B6A64] mb-8">Meet the five travelers</p>
            <ul className="grid gap-6">
              {characters.map((c) => (
                <li key={c.name} className="bg-[#FAF6F1] rounded-2xl overflow-hidden shadow-sm flex flex-col">
                  <div className="relative w-full aspect-[5/2] bg-white">
                    <Image
                      src={c.image}
                      alt={`${c.name}（${c.breed}）の5つのポーズ`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 1024px"
                      className="object-contain"
                    />
                  </div>
                  <div className="p-5 flex-1">
                    <p className="text-xs font-medium text-[#E24B4A] mb-1">
                      {c.breed}・{c.role}
                    </p>
                    <h3 className="font-heading text-xl font-bold text-[#2C2C2A] mb-2">{c.name}</h3>
                    <p className="text-[#2C2C2A] leading-relaxed text-sm mb-2">{c.profile}</p>
                    <p className="font-en text-xs text-[#6B6A64]">{c.en}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. 旅のルール */}
        <section className="max-w-5xl mx-auto w-full px-6 py-14" aria-labelledby="how-to-read">
          <h2 id="how-to-read" className="font-heading text-2xl font-bold text-[#2C2C2A] mb-1">
            どう<ruby>読<rt>よ</rt></ruby>むの？ <ruby>旅<rt>たび</rt></ruby>のルール
          </h2>
          <p className="font-en text-sm text-[#6B6A64] mb-8">How each story works</p>
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.no} className="bg-white rounded-2xl overflow-hidden shadow-sm flex flex-col">
                <div className="relative w-full aspect-[3/2] bg-white">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 340px"
                    className="object-contain"
                  />
                </div>
                <div className="p-5">
                  <p className="font-en text-sm font-bold text-[#E24B4A] mb-1">STEP {s.no}</p>
                  <h3 className="font-heading text-lg font-bold text-[#2C2C2A] mb-2">{s.title}</h3>
                  <p className="text-sm text-[#2C2C2A] leading-relaxed mb-2">{s.text}</p>
                  <p className="font-en text-xs text-[#6B6A64]">{s.en}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* 予算のきまり（大人向けの補足） */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 items-center">
            <div className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden bg-white shadow-sm">
              <Image
                src="/ehon/group-gohan.webp"
                alt="5人がごはんを食べている絵"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-contain"
              />
            </div>
            <div className="text-[#2C2C2A] leading-relaxed">
              <h3 className="font-heading text-lg font-bold mb-3">おとなの方へ：予算のきまり</h3>
              <p className="text-sm mb-3">
                各話の旅は「1人1万円・1泊2日」の範囲で組み立てます。宿代・3食・観光・温泉までを含めた内訳を、各話ページでご紹介する予定です。
              </p>
              <p className="font-en text-xs text-[#6B6A64]">
                Every trip is planned within $80 per person for two days and one night, including lodging, three
                meals, sightseeing and a hot spring.
              </p>
            </div>
          </div>
        </section>

        {/* 4. 旅の候補地 */}
        <section className="bg-white/60 py-14" aria-labelledby="towns">
          <div className="max-w-5xl mx-auto w-full px-6">
            <h2 id="towns" className="font-heading text-2xl font-bold text-[#2C2C2A] mb-1">
              <ruby>旅<rt>たび</rt></ruby>する<ruby>町<rt>まち</rt></ruby>
            </h2>
            <p className="font-en text-sm text-[#6B6A64] mb-3">Where we&apos;re headed</p>
            <p className="text-sm text-[#2C2C2A] leading-relaxed mb-8">
              第1話は鳥取県米子市。ほかの町は候補で、お話ができた町から順番にページを公開していきます。
            </p>
            <ul className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
              {towns.map((t) => {
                const isFirst = "episode" in t;
                return (
                  <li
                    key={t.name}
                    className={`rounded-xl px-4 py-3 border ${
                      isFirst ? "bg-[#E24B4A]/10 border-[#E24B4A]/40" : "bg-[#FAF6F1] border-foreground/10"
                    }`}
                  >
                    <p className="text-xs text-[#6B6A64]">{t.pref}</p>
                    <p className="font-heading font-bold text-[#2C2C2A]">{t.name}</p>
                    <p className={`text-xs mt-1 ${isFirst ? "text-[#E24B4A] font-bold" : "text-[#6B6A64]"}`}>
                      {isFirst ? "第1話（準備中）" : "候補"}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 5. 御守り図鑑 */}
        <section className="max-w-5xl mx-auto w-full px-6 py-14" aria-labelledby="omamori">
          <h2 id="omamori" className="font-heading text-2xl font-bold text-[#2C2C2A] mb-1">
            <ruby>御守<rt>おまも</rt></ruby>り<ruby>図鑑<rt>ずかん</rt></ruby>
          </h2>
          <p className="font-en text-sm text-[#6B6A64] mb-3">Charm collection</p>
          <p className="text-sm text-[#2C2C2A] leading-relaxed mb-8">
            お<ruby>話<rt>はなし</rt></ruby>がふえるたびに、ここに<ruby>御守<rt>おまも</rt></ruby>りがならんでいきます。
          </p>
          <ul className="grid gap-3 grid-cols-5 max-w-xl">
            {Array.from({ length: 10 }).map((_, i) => (
              <li
                key={i}
                className="aspect-[3/4] rounded-xl border-2 border-dashed border-foreground/15 flex flex-col items-center justify-center text-[#6B6A64]"
              >
                <span className="font-en text-lg font-bold">{i + 1}</span>
                <span className="text-xs">{i === 0 ? "米子市" : "？"}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 6. ショップ・つながり */}
        <section className="bg-white/60 py-14" aria-labelledby="shop">
          <div className="max-w-5xl mx-auto w-full px-6">
            <h2 id="shop" className="font-heading text-2xl font-bold text-[#2C2C2A] mb-1">ショップ・つながり</h2>
            <p className="font-en text-sm text-[#6B6A64] mb-8">Shop &amp; links</p>
            <div className="grid gap-6 md:grid-cols-2 items-start">
              <ul className="space-y-3">
                <li className="bg-[#FAF6F1] rounded-xl px-5 py-4 flex items-center justify-between gap-4">
                  <span className="font-bold text-[#2C2C2A]">絵本の直売</span>
                  <span className="text-sm text-[#6B6A64]">準備中</span>
                </li>
                <li className="bg-[#FAF6F1] rounded-xl px-5 py-4 flex items-center justify-between gap-4">
                  <span className="font-bold text-[#2C2C2A]">LINEスタンプ（まさお）</span>
                  <span className="text-sm text-[#6B6A64]">準備中</span>
                </li>
                <li className="bg-[#FAF6F1] rounded-xl px-5 py-4 flex items-center justify-between gap-4">
                  <span className="font-bold text-[#2C2C2A]">RYUKO JAPAN（犬用アパレル）</span>
                  <span className="text-sm text-[#6B6A64]">準備中</span>
                </li>
                <li>
                  <Link
                    href="/"
                    className="block bg-[#E24B4A] text-white rounded-xl px-5 py-4 font-bold hover:opacity-90 transition-opacity"
                  >
                    イヌとサンイン トップへ →
                  </Link>
                </li>
              </ul>
              <div className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden bg-white shadow-sm">
                <Image
                  src="/ehon/group-ashiyu.webp"
                  alt="5人が足湯でひと休みしている絵"
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
