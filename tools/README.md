# tools

这两个脚本**不是浏览网站所必需的**；站点本身只有静态 HTML / CSS / JS 与资源文件。

## `sync_data.py`

把两个数据文件同步为网页实际加载的 JS：

- `data/archive.json` → `js/archive-data.js`
- `data/pdf-translations.json` → `js/pdf-translations.js`

改完 JSON 后请运行：

```bash
python tools/sync_data.py
```

只需要 Python 3 标准库。

## `render_document.py`

把 `assets/docs/master-mind-call-2026-internal-regulation.pdf` 渲染为翻页器使用的页面图：

- `assets/docs/page-01.webp` … `page-05.webp`（宽 1310 px）
- `assets/docs/page-01-thumb.webp` … `page-05-thumb.webp`（底部缩略图）

依赖：Python 3、`pypdfium2`、`Pillow`。

```bash
pip install "pypdfium2>=4" Pillow
python tools/render_document.py
# 可选参数：--width 1310 --quality 86
```

如果以后替换了 PDF 但页数不是 5 页，需要同时修改 `js/flipbook.js` 里的 `PAGE_COUNT` / `PAGE_ALTS`，以及 `apply.html` 里阅读器的缩略图按钮和状态文字。

如果改了 PDF 原文，也请同步更新 `data/pdf-translations.json` 里对应页的中文译文。

## 字体

中文字体为按站点实际用字生成的 Noto Serif SC / Noto Sans SC 子集（当前 8 个 woff2 文件，来自按字符分块的 Google Fonts `text=` 请求）。v2 新增了作品译文与 PDF 译文，因此子集覆盖约 1,350 个非 ASCII 字符。如果以后大幅新增中文文案后想保证字形完整，可以重新从 Google Fonts 生成子集；当前文件缺失字形时会回退到系统中文宋体/黑体，不影响浏览。
