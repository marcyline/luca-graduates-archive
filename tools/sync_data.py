"""Sync generated data JS from the JSON files in data/.

Usage (from project root):
    python tools/sync_data.py

Reads:  data/archive.json, data/pdf-translations.json
Writes: js/archive-data.js, js/pdf-translations.js
"""
from pathlib import Path
import json

root = Path(__file__).resolve().parent.parent


def sync(json_name, js_name, var_name):
    data = json.loads((root / "data" / json_name).read_text(encoding="utf-8"))
    out = root / "js" / js_name
    out.write_text(
        "/* Generated from data/%s — do not edit by hand. */\n" % json_name
        + "window.%s = " % var_name
        + json.dumps(data, ensure_ascii=False)
        + ";\n",
        encoding="utf-8",
    )
    print("Synced %s from %s (%d bytes)" % (js_name, json_name, out.stat().st_size))


sync("archive.json", "archive-data.js", "ARCHIVE")
sync("pdf-translations.json", "pdf-translations.js", "PDF_TRANSLATIONS")
