#!/usr/bin/env python3
"""오늘도 버거집 PWA 아이콘 생성기.

레트로 케첩 레드 배경 + 귀여운 버거 일러스트를 그려
icons/ 아래에 PNG 아이콘들을 만든다. 4배 슈퍼샘플링 후 LANCZOS 다운스케일.
실행: python3 tools/make_icons.py  (레포 루트 기준)
"""
import math
import os
from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "icons")
S = 4          # 슈퍼샘플 배율
BASE = 1024    # 논리 크기

KETCHUP = (217, 58, 43, 255)
KETCHUP_D = (169, 38, 26, 255)
CREAM = (255, 253, 247, 255)
INK = (42, 36, 32, 255)
BUN = (231, 169, 85, 255)
BUN_D = (222, 156, 75, 255)
BUN_SHADE = (201, 136, 56, 255)
PATTY = (107, 58, 34, 255)
PATTY_HI = (138, 82, 50, 255)
CHEESE = (245, 184, 46, 255)
LETTUCE = (109, 176, 74, 255)
TOMATO = (226, 72, 58, 255)
SEED = (255, 243, 216, 255)


def px(v):
    return int(round(v * S))


def layer(size=BASE):
    return Image.new("RGBA", (px(size), px(size)), (0, 0, 0, 0))


def rounded(d, box, r, fill, outline=None, width=16):
    d.rounded_rectangle([px(box[0]), px(box[1]), px(box[2]), px(box[3])],
                        radius=px(r), fill=fill, outline=outline, width=px(width))


def ellipse(d, box, fill, outline=None, width=16):
    d.ellipse([px(box[0]), px(box[1]), px(box[2]), px(box[3])],
              fill=fill, outline=outline, width=px(width))


def polygon(d, pts, fill, outline=None, width=16):
    d.polygon([(px(x), px(y)) for x, y in pts], fill=fill, outline=outline, width=px(width))


def draw_burger(img, cx=512, cy=520, scale=1.0):
    """버거 일러스트를 지정 위치/배율로 그린다. cy는 버거 중심."""
    d = ImageDraw.Draw(img)

    def X(v):
        return cx + (v - 512) * scale

    def Y(v):
        return cy + (v - 512) * scale

    def bx(b):
        return [X(b[0]), Y(b[1]), X(b[2]), Y(b[3])]

    ow = 16 * scale

    # 접시
    ellipse(d, bx([150, 700, 874, 812]), CREAM, INK, ow)
    ellipse(d, bx([196, 716, 828, 790]), (240, 233, 220, 255))

    # 윗빵(돔)
    ellipse(d, bx([268, 276, 756, 610]), BUN, INK, ow)
    d.arc([px(X(292)), px(Y(300)), px(X(732)), px(Y(586))],
          30, 150, fill=BUN_SHADE, width=px(20 * scale))

    # 참깨
    seeds = [(392, 380, 22), (472, 336, 20), (562, 332, 22), (640, 378, 20),
             (356, 446, 18), (516, 402, 20), (672, 448, 18), (446, 462, 17)]
    for sx, sy, sw in seeds:
        d.ellipse([px(X(sx - sw)), px(Y(sy - sw * 0.62)),
                   px(X(sx + sw)), px(Y(sy + sw * 0.62))], fill=SEED)

    # 패티
    rounded(d, bx([228, 606, 796, 694]), 42 * scale, PATTY, INK, ow)
    rounded(d, bx([268, 626, 756, 644]), 9 * scale, PATTY_HI)

    # 치즈(흘러내리는 조각)
    cheese = [(236, 596), (788, 596), (788, 648),
              (752, 648), (734, 706), (712, 648),
              (566, 648), (550, 694), (530, 648),
              (372, 648), (352, 700), (330, 648),
              (236, 648)]
    polygon(d, cheese, CHEESE, INK, ow)

    # 양상추(물결)
    pts_top, pts_bot = [], []
    n = 24
    for i in range(n + 1):
        t = i / n
        x = 246 + t * (778 - 246)
        wave = math.sin(t * math.pi * 5.2) * 15
        pts_top.append((x, 556 + wave))
        pts_bot.append((x, 604 + wave * 0.5))
    polygon(d, pts_top + pts_bot[::-1], LETTUCE, INK, ow)

    # 아랫빵
    rounded(d, bx([264, 700, 760, 788]), 44 * scale, BUN_D, INK, ow)
    d.arc([px(X(300)), px(Y(712)), px(X(724)), px(Y(806))],
          200, 340, fill=(194, 132, 58, 255), width=px(13 * scale))


def make_icon(size, maskable=False):
    img = layer(BASE)
    d = ImageDraw.Draw(img)
    # 배경
    d.rounded_rectangle([0, 0, px(BASE), px(BASE)], radius=px(200), fill=KETCHUP)
    # 레트로 테두리
    d.rounded_rectangle([px(34), px(34), px(BASE - 34), px(BASE - 34)],
                        radius=px(172), outline=CREAM, width=px(16))
    if maskable:
        draw_burger(img, cx=512, cy=512, scale=0.78)
    else:
        draw_burger(img, cx=512, cy=506, scale=0.98)
    return img.resize((size, size), Image.LANCZOS)


def main():
    os.makedirs(OUT, exist_ok=True)
    jobs = [
        ("icon-192.png", 192, False),
        ("icon-512.png", 512, False),
        ("icon-maskable-512.png", 512, True),
        ("apple-touch-icon.png", 180, False),
        ("favicon-32.png", 32, False),
    ]
    for name, size, maskable in jobs:
        icon = make_icon(size, maskable)
        if name == "apple-touch-icon.png":
            # iOS는 투명 모서리를 검게 칠하므로 배경을 꽉 채운다
            flat = Image.new("RGB", (size, size), KETCHUP)
            flat.paste(icon, (0, 0), icon)
            flat.save(os.path.join(OUT, name), optimize=True)
        else:
            icon.save(os.path.join(OUT, name), optimize=True)
        print("wrote", os.path.join("icons", name), size)

    preview = make_icon(512, False)
    preview.save(os.path.join(OUT, "..", "..", "downloads", "burger-sim", "icon-preview.png")
                 if os.path.isdir(os.path.join(OUT, "..", "..", "downloads"))
                 else os.path.join("/tmp", "icon-preview.png"))


if __name__ == "__main__":
    main()
