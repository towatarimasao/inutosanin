#!/usr/bin/env python3
"""絵本ハブページ用の画像を、きなこさん納品のファイル名から英数字のファイル名に置き換える。

使い方：Driveの「きなこ×クロコCEO 連携」からダウンロードした画像11点を
public/ehon/ にそのまま入れてから、リポジトリ直下で
    python3 scripts/ehon-import-images.py
を実行する。macOSの濁点の分解（NFD）にも対応。
集合・温泉（露天風呂）版は使わない（足湯に差し替え済み）。
"""
import os
import sys
import unicodedata

DIR = os.path.join(os.path.dirname(__file__), "..", "public", "ehon")

MAPPING = {
    "ハブ_集合マスターv6.webp": "cast-master-v6.webp",
    "ハブ_集合_旅歩き.webp": "group-walk.webp",
    "ハブ_集合_御守りゲット.webp": "group-omamori.webp",
    "ハブ_集合_クイズ.webp": "group-quiz.webp",
    "ハブ_集合_ごはん.webp": "group-gohan.webp",
    "ハブ_集合_足湯.webp": "group-ashiyu.webp",
    "ハブ_キャラ_オモチ.webp": "chara-omochi.webp",
    "ハブ_キャラ_ワサビ.webp": "chara-wasabi.webp",
    "ハブ_キャラ_ユズ.webp": "chara-yuzu.webp",
    "ハブ_キャラ_オカキ.webp": "chara-okaki.webp",
    "ハブ_キャラ_アンズ.webp": "chara-anzu.webp",
}

def main() -> int:
    files = {unicodedata.normalize("NFC", f): f for f in os.listdir(DIR)}
    missing = []
    for src, dst in MAPPING.items():
        if os.path.exists(os.path.join(DIR, dst)):
            print(f"済み  {dst}")
            continue
        real = files.get(unicodedata.normalize("NFC", src))
        if real is None:
            missing.append(src)
            continue
        os.rename(os.path.join(DIR, real), os.path.join(DIR, dst))
        print(f"変更  {src} → {dst}")
    for f in files:
        if "温泉" in f:
            print(f"注意  {f} は使わないファイルです（足湯に差し替え済み）")
    if missing:
        print("見つからない：" + "、".join(missing))
        return 1
    return 0

if __name__ == "__main__":
    sys.exit(main())
