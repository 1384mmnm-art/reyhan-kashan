#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
تبدیل خودکار عکس‌های واقعی محصولات به WebP کم‌حجم با نام‌گذاری images/<id>.webp
برای سایت ریحان کاشان (نسخه ۱۰)

روش استفاده:
  1) یک پوشه بسازید و عکس واقعی هر بطری را داخل آن بگذارید.
     نام هر عکس باید دقیقاً شناسه محصول باشد (لیست در product-ids.txt):
        golab-ala.jpg   bidmeshk.png   nana.jpeg   ...
  2) این اسکریپت را کنار همان پوشه اجرا کنید:
        python3 convert-to-webp.py  my-photos
  3) خروجی در پوشه images/ ساخته می‌شود (golab-ala.webp و ...).
  4) پوشه images/ را در مخزن گیت‌هاب کنار index.html آپلود کنید.
  5) در فایل HTML مقدار USE_LOCAL_PRODUCT_IMAGES را true کنید.

نیازمندی:  pip install Pillow
"""
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    sys.exit("ابتدا نصب کنید:  pip install Pillow")

MAX_SIZE = 600      # حداکثر ضلع تصویر (پیکسل) — برای وب کافی و سبک است
QUALITY = 80        # کیفیت WebP (۰ تا ۱۰۰)
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".bmp", ".tif", ".tiff"}


def convert(src_dir: Path, out_dir: Path) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    files = [p for p in sorted(src_dir.iterdir()) if p.suffix.lower() in EXTS]
    if not files:
        sys.exit(f"هیچ عکسی در {src_dir} پیدا نشد.")
    total_in = total_out = 0
    for p in files:
        im = Image.open(p).convert("RGB")
        im.thumbnail((MAX_SIZE, MAX_SIZE), Image.LANCZOS)
        dest = out_dir / (p.stem + ".webp")
        im.save(dest, "WEBP", quality=QUALITY, method=6)
        in_sz, out_sz = p.stat().st_size, dest.stat().st_size
        total_in += in_sz
        total_out += out_sz
        print(f"  {p.name:32s} -> {dest.name:28s} "
              f"{in_sz/1024:7.1f}KB -> {out_sz/1024:6.1f}KB")
    print(f"\nجمع: {len(files)} عکس | "
          f"{total_in/1024:.0f}KB -> {total_out/1024:.0f}KB "
          f"({round((1-total_out/total_in)*100)}٪ سبک‌تر)")
    print(f"خروجی: {out_dir.resolve()}")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit("استفاده:  python3 convert-to-webp.py  <پوشه-عکس‌ها>  [پوشه-خروجی]")
    src = Path(sys.argv[1])
    if not src.is_dir():
        sys.exit(f"پوشه ورودی پیدا نشد: {src}")
    out = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("images")
    convert(src, out)