"""Render the Master Mind regulation PDF into WebP pages for the flipbook.

Requires: pypdfium2, Pillow.

Usage (from project root):
    python tools/render_document.py
    python tools/render_document.py --scale 2.2 --width 1310
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

from PIL import Image
import pypdfium2 as pdfium

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "assets" / "docs" / "master-mind-call-2026-internal-regulation.pdf"
OUT = ROOT / "assets" / "docs"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--width", type=int, default=1310, help="width of rendered pages in pixels")
    parser.add_argument("--quality", type=int, default=86)
    args = parser.parse_args()

    pdf = pdfium.PdfDocument(PDF)
    for i in range(len(pdf)):
        page = pdf[i]
        w_pt, _ = page.get_size()
        scale = args.width / w_pt
        bitmap = page.render(scale=scale)
        img = bitmap.to_pil().convert("RGB")
        page_path = OUT / f"page-{i + 1:02d}.webp"
        img.save(page_path, "WEBP", quality=args.quality, method=6)

        thumb = img.copy()
        thumb.thumbnail((240, 360), Image.LANCZOS)
        thumb.save(OUT / f"page-{i + 1:02d}-thumb.webp", "WEBP", quality=80, method=6)
        print(f"page {i + 1}/{len(pdf)}: {img.width}x{img.height} -> {page_path.name} ({page_path.stat().st_size // 1024} KB)")
        page.close()
    pdf.close()


if __name__ == "__main__":
    main()
