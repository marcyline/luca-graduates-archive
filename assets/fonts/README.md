# Fonts

All fonts are bundled locally; the site makes no third-party font requests at runtime.

| Family | Use | Source | License |
| --- | --- | --- | --- |
| Instrument Serif (400 normal + italic) | display Latin headings | [Fontsource](https://fontsource.org/fonts/instrument-serif) / Google Fonts | SIL Open Font License 1.1 |
| Manrope (400, 600) | Latin UI and body text | [Fontsource](https://fontsource.org/fonts/manrope) / Google Fonts | SIL Open Font License 1.1 |
| DM Mono (400) | metadata labels | [Fontsource](https://fontsource.org/fonts/dm-mono) / Google Fonts | SIL Open Font License 1.1 |
| Noto Serif SC (400, 700 subset) | Chinese display text | [Google Fonts](https://fonts.google.com/noto/specimen/Noto+Serif+SC) | SIL Open Font License 1.1 |
| Noto Sans SC (400, 600, 700 subset) | Chinese body/UI text | [Google Fonts](https://fonts.google.com/noto/specimen/Noto+Sans+SC) | SIL Open Font License 1.1 |

Noto CJK files under `cjk/` are character subsets generated with the Google Fonts `text=` API for the Chinese text actually present in this site. Their `@font-face` rules live in `css/cjk-fonts.css`. If you add new Chinese characters and want the exact same typography on every device, rebuild those subsets.

License text: <https://openfontlicense.org/open-font-license-official-text/>.
