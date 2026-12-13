"""提供済みの起動原画を、背景透過の8層・パレット付き連長データに変換する。"""
import argparse
from base64 import b64encode
from hashlib import sha256
import json
from pathlib import Path
import struct
import textwrap
import zlib

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "ui/images/brand/loading-center.png"
OUTPUT = ROOT / "ui/startup-wordmark-data.js"
SOURCE_HASH = "1d06ed155a03a4e07db7bb1179a0c277f1f19efae77e887c7808e573be1fa222"
RGBA_HASH = "df5cddb31bd59e09f826a6d0abcec8c4361f112e3def097cd0ebf625794fcb4f"
BACKGROUND = (11, 28, 63, 255)
# 右端と下端を含まない、採用案07の原画座標。
BOXES = {
    "cat": (28, 267, 913, 857),
    "K": (932, 487, 1154, 780),
    "B": (1173, 487, 1372, 780),
    "C": (1403, 487, 1626, 780),
    "S": (1646, 487, 1857, 780),
    "sub": (936, 793, 1582, 868),
    "cpp": (1591, 793, 1652, 868),
    "rust": (1654, 793, 1730, 868),
}


def generate():
    if sha256(SOURCE.read_bytes()).hexdigest() != SOURCE_HASH:
        raise ValueError("起動原画の SHA-256 が異なります。")
    with Image.open(SOURCE) as image:
        original = image.convert("RGBA")
    if original.size != (1920, 1200) or sha256(original.tobytes()).hexdigest() != RGBA_HASH:
        raise ValueError("原画の寸法または色が異なります。")
    check = Image.new("RGBA", original.size, BACKGROUND)
    colors = {(0, 0, 0, 0): 0}
    runs = bytearray()
    layers = []
    for name, box in BOXES.items():
        crop = original.crop(box)
        check.paste(crop, box)
        start, previous, length = len(runs), None, 0
        for pixel in struct.iter_unpack("4B", crop.tobytes()):
            value = 0 if pixel == BACKGROUND else colors.setdefault(pixel, len(colors))
            if value != previous or length == 65535:
                if length:
                    runs.extend(struct.pack("<HH", length, previous))
                previous, length = value, 0
            length += 1
        runs.extend(struct.pack("<HH", length, previous))
        layers.append([name, *box[:2], *crop.size, (len(runs) - start) // 4])
    if check.tobytes() != original.tobytes():
        raise ValueError("層の外側に原画の画素が残っています。")
    # 同種のバイトを連続させ、ブラウザ標準の Deflate で読み戻せる形にする。
    palette = bytes(component for color in colors for component in color)
    raw = palette + b"".join(runs[i::4] for i in range(4))
    packed = b64encode(zlib.compress(raw, 9)).decode("ascii")
    info = {"colors": len(colors), "layers": layers, "rgbaSha256": RGBA_HASH}
    header = json.dumps(info, ensure_ascii=False, separators=(",", ":"))
    return ("// scripts/prepare-startup-wordmark.py から生成。手修正しない。\n"
            f"export const artwork={header};\n"
            f"export const encoded=`\n{textwrap.fill(packed, 120)}\n`;\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="収録データを変更せず、再生成した内容と比較する")
    args = parser.parse_args()
    data = generate()
    if args.check:
        if OUTPUT.read_text(encoding="utf-8") != data:
            raise SystemExit("起動ロゴの生成データが異なります。原画と zlib の版を確認してください。")
    else:
        OUTPUT.write_text(data, encoding="utf-8", newline="\n")
    print(f"{OUTPUT.name}: {len(data.encode('utf-8'))} bytes / RGBA SHA-256 {RGBA_HASH}")
