// スポットの住所・営業時間を、画面や検索結果で読みやすい形に整える。
// DBの値は変えず、表示するときだけ整える。

// Googleの場所情報から取り込んだ住所は「日本、〒684-0025 鳥取県境港市本町３３」の形になっている。
// 先頭の「日本、」と郵便番号を外して「鳥取県境港市本町３３」にする。
export function displayAddress(address: string | null | undefined): string {
  if (!address) return "";
  return address
    .trim()
    .replace(/^日本[、,]\s*/, "")
    .replace(/^〒?\s*\d{3}-?\d{4}\s*/, "")
    .trim();
}

// 住所に含まれる郵便番号（123-4567）を取り出す。無ければ null。
export function postalCodeOf(address: string | null | undefined): string | null {
  if (!address) return null;
  const m = address.match(/〒\s*(\d{3})-?(\d{4})/);
  return m ? `${m[1]}-${m[2]}` : null;
}

const DAY_HEAD = /(?=[月火水木金土日]曜日\s*[:：])/;

// 「11時00分～16時30分」→「11:00～16:30」
function compactTime(text: string): string {
  return text.replace(/(\d{1,2})時(\d{2})分/g, "$1:$2");
}

// Googleから取り込んだ営業時間は「月曜日: 定休日 火曜日: 11時00分～16時30分 …」と1行に詰まっている。
// その形のときだけ曜日ごとの行に分ける。手入力の自由な書き方はそのまま1行で返す。
export function businessHoursLines(hours: string | null | undefined): string[] {
  if (!hours) return [];
  const text = hours.replace(/\s+/g, " ").trim();
  const parts = text.split(DAY_HEAD).map((p) => p.trim()).filter(Boolean);
  if (parts.length < 2) return [compactTime(text)];
  return parts.map((p) => compactTime(p.replace(/^([月火水木金土日])曜日\s*[:：]\s*/, "$1：")));
}

// 説明文（meta description）用に、営業時間を短い1行にする。
export function businessHoursOneLine(hours: string | null | undefined): string {
  return businessHoursLines(hours).join(" ");
}
