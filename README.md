# LUCAgraduates · Five Years

**LUCA School of Arts 纯艺术硕士（Master Fine Arts, Campus Brussels / Sint-Lukas）2022–2026 毕业创作 · 个人研究档案**

一份从三张手机截图出发、逐条回到官方页面核对的观看索引。不是学院年鉴，也不是 LUCA 官方站点。

**2026-12 更新（v2）**：手机优先阅读；英文原文保持不动，标题、材料、作品自述与 PDF 每页旁边新增中文翻译框；正文字号整体调大，各部分的标题字号调小。

**2026-12 新增（v3）**：新增 [`admissions.html`](admissions.html)「2027–2028 考生报考指南」——面向想申请 LUCA Fine Arts 的考生，逐条整理申请轮次、学历/英语、线上申请、作品评估与面试、学费与 Master Mind、学校、教室工坊与学生宿舍。页面包含 8 个章节、19 个编号条目、18 组「原文 / 中文翻译」，并用「重点 / 时间 / 地点 / 规则 / 项目明细」字段标注。

**线上地址（GitHub Pages）**：<https://marcyline.github.io/luca-graduates-archive/>

![首页：Five years of Fine Arts](preview/01-home.png)

---

## 先看这里

**直接双击 [`index.html`](index.html) 就能看全站**（已实测 `file://` 打开；无需安装、无需联网、无需登录）。

也可以在当前目录启动一个静态服务器：

```bash
python -m http.server 8080
# 浏览器打开 http://127.0.0.1:8080/
```

### 手机查看

- 站点是手机优先的响应式页面：手机浏览器打开同一地址即可，不需要另装 App。已在 390×844 手机视口逐页实测无横向溢出。
- **线上地址**：已部署到 GitHub Pages，直接打开 <https://marcyline.github.io/luca-graduates-archive/> 即可。GitHub Pages 提供 HTTPS，manifest 和「添加到主屏幕」也能工作。
- **本机预览地址**：`http://127.0.0.1:8765/` 只在运行网站的那台电脑上有效；手机上的 `127.0.0.1` 指的是手机自己，不能用来访问电脑。手机请打开上面的线上地址。
- **添加到主屏幕**：通过 http(s) 访问时会加载 `manifest.webmanifest` 与主屏幕图标（iOS 的 `apple-touch-icon` 也配好了），可从手机主屏幕以独立窗口打开。`file://` 直接打开时不加载 manifest。
- 手机上的主要操作：右上角「菜单」展开全站导航；作品库里筛选/搜索，点作品看原文与下方中文翻译框；作品详情顶部图片 + 可滚动正文；申请资料页点底部「中文译文」打开翻译抽屉。
- 没有 Service Worker 离线缓存：打开网页需要联网（或使用 `file://` 本地文件）；字体、图片、脚本全部本地打包，不依赖外部 CDN。

> 作品库、艺术家名录与 PDF 翻页阅读器需要 JavaScript；请保持浏览器启用 JS。
> 七个页面都加上了 `<meta name="robots" content="noindex, nofollow">`。这只能降低被搜索引擎收录的概率，**不是访问控制**——部署到公网后，任何拿到链接的人都能看。真正做到「只给朋友看」，需要额外加 Cloudflare Access、共享口令或类似的访问层。

---

## 现在有什么

| 页面 | 内容 |
| --- | --- |
| [`index.html`](index.html) | 首页：五年的档案摘要、三张截图对应的三件作品、五年索引入口、申请手册入口 |
| [`works.html`](works.html) | 作品库：**42 件作品条目**，按届别筛选、搜索、加载更多；卡片在英文标题下给中文译名；点开作品可看**并排的英文原文与中文翻译框**（手机端上下排列） |
| [`artists.html`](artists.html) | 艺术家名录：**58 条记录**，A–Z 按首字母分组，可按届别筛选；2025/2026 直接进入对应作品，2024 仅名录 |
| [`timeline.html`](timeline.html) | 五年索引：2022–2026 逐届说明状态、日期、名单、作品缩略图与官方来源；代表作品标题下也配中文译名 |
| [`apply.html`](apply.html) | 申请资料与 **PDF 翻页阅读器**：Master Mind Call 2026 内部规定（5 页，英文原文），每页带对应的中文翻译框；另有关键数字、申请路径、材料清单、官方入口 |
| [`admissions.html`](admissions.html) | **2027–2028 考生报考指南**：申请时间线、Master Assessment 与面试、学历 / 英语 / 线上申请、学费与 Master Mind 细则、国际生签证与 APS、LUCA 与 Fine Arts 项目、校区教室工坊与学生宿舍；逐条给出原文、中文翻译和重点字段 |
| [`about.html`](about.html) | 关于本档案：缘起、六条编辑原则、全部来源、已知空白与下一步 |

### 三个从截图里找回来的作品

基础资料的三张手机截图都刚好停在两位艺术家的交界处（照片属于上一位，文字已开始下一位）。回到官方页面核对后，真正的对应关系是：

1. **Georgia Brady-Tompt — _Advancement_ (2026)**（截图 01 的「散热器」装置）
2. **Anna Alieva — _Pole_ (2025)**（截图 02 的条纹杆）
3. **Khorshyd Khajouei Gouki — _How Long Will The Length Be Elongating?_**（2025–2026，截图 03 的旧电视、办公椅与碎玻璃）

截图原图没有被直接放上站（里面有状态栏、邮箱、电话等个人信息），站内使用的是官方毕业页的图片与原文；邮箱、电话一律未转载。

---

## PDF 翻页阅读器

入口在首页的「Master Mind Call 2026」封面 / 按钮，或直接打开：

```
apply.html#master-mind-call-2026
```

点开封面后会出现全屏阅读器：

- **翻页**：左右箭头按钮、键盘 `←` / `→`、底部 5 个页面缩略图；桌面端有 3D 翻页动画；手机可左右滑动（100% 缩放时）
- **中文翻译框**：桌面端（宽度 ≥ 1280px）默认在书页右侧常开；较窄窗口和手机上，点底部「中文译文」打开一个覆盖下半屏的翻译抽屉，再点「收起中文译文」或 × 关闭。翻页时译文会跟着当前页切换。
- **放大**：右上角 `−` / `+`，或双击书页在 100% / 180% 之间切换；放大后可滚动阅读小字
- **关闭**：`关闭 ×`、`Esc`、点击弹窗外深色区域
- **下载**：阅读器右上角或页面内侧都有原始 PDF 下载
- **深链接**：`apply.html#master-mind-call-2026` 可直接打开阅读器
- 页面本身另有关键数字、申请路径、材料清单的中文摘要；摘要里注明了 PDF 页码，**原文仍是最终依据**

每页的中文译文存放在 [`data/pdf-translations.json`](data/pdf-translations.json)（由英文 PDF 原文整理，非官方译文，仅供理解；有歧义时以原文为准），`tools/sync_data.py` 会把它同步为 `js/pdf-translations.js`。

原始文件保存在 [`assets/docs/master-mind-call-2026-internal-regulation.pdf`](assets/docs/master-mind-call-2026-internal-regulation.pdf)（5 页，233,367 字节）。网站显示的是由它渲染出来的 5 张 WebP 页面图（1310×1853，另有缩略图），所以不依赖浏览器 PDF 插件，也不依赖外部 PDF.js。

> 这份文件是 **2026–2027 学年** 的内部规定，相关截止日期（2026-04-01、2026-04-27 等）**均已过去**。页面已用醒目提示标注「已归档」，最新招生信息请以 [LUCA 官方申请页](https://www.luca-arts.be/en/apply) 为准。

---

## 档案口径与数据状态（快照：2026-12-25）

**收录范围**：LUCA School of Arts · Master Fine Arts · Campus Brussels / Sint-Lukas · 毕业届别 2022–2026。  
**不收**其他专业（Photography、Graphic Storytelling、Media & Information Design 等）或本科作品；**年份一律按毕业届别**，作品标题里的 `(2025)`、`(2026)`、`(dec-24)` 是创作年份，不一定等于届别。

| 届别 | 状态 | 名单人数 | 作品条目 | 官方配图 | 说明 |
| --- | --- | ---: | ---: | ---: | --- |
| 2026 | 已编目 | 16 | 16 | 16 | 官方 Fine Arts 毕业页完整收录 |
| 2025 | 已编目 | 26 | 26 | 23 | 官方页列出 26 位；3 位无配图、1 位未给出作品标题，均按原样保留 |
| 2024 | 仅名录 | 16 | 0 | 0 | 官方页面只有名字与一段 lorem ipsum 占位文字；页面标题未注明 Master，层次归属待核对 |
| 2023 | 待补录 | 0 | 0 | 0 | 官方毕业展页可访问，但未找到 Fine Arts 硕士线上目录 |
| 2022 | 待补录 | 0 | 0 | 0 | 原 Fine Arts 目录链接已指向「页面不存在」 |
| **合计** | | **58** | **42** | **39** | 42 位有作品记录 + 16 位仅名录；无重名 |

**2025 届的具体缺口**：Geremech Pottie、Laurenz Julian Greuter、Yasmina Moma Follo 三位官方页面没有作品配图；Sebastiaan Maes 的条目没有标题/自述（仅有图与社交链接）。

**姓名拼写**：同一官方页 2026 届名单写的是 “Angelus Schnabbl”，作品标题与个人网站写的是 “Schnabl”。本站按作品标题与艺术家网站采用 **Angelus Schnabl**。

**未补写的内容**：2023、2022 没有姓名/作品；2024 没有作品。档案里不会用其他专业或其他年份的内容来「填满」空白。

### 官方来源

- [LUCAgraduates 26 · Master Fine Arts Brussels](https://www.luca-arts.be/nl/lucagraduates-26-master-fine-arts-brussels)
- [LUCAgraduates 25 · Master Fine Arts Brussels](https://www.luca-arts.be/en/lucagraduates-25-master-fine-arts-brussels)
- [#LUCAGraduates24 · Vrije Kunsten Brussel](https://www.luca-arts.be/nl/lucagraduates24-vrije-kunsten-brussel)
- 毕业展页面：2026 / 2025 / 2024 / 2023 / 2022（链接都在 [`about.html`](about.html) 的来源列表中）
- Master Mind Call 2026 — Internal regulation（本地 PDF，来源同基础资料）
- [LUCA 申请入口](https://www.luca-arts.be/en/apply)、[Fine Arts 硕士项目](https://www.luca-arts.be/en/master-fine-arts-campus-brussels-sint-lukas)、[硕士评估](https://www.luca-arts.be/en/master-assessment-fine-arts-brussels)

---

## 以后怎么添作品

这个站点是**静态网站**：没有数据库、没有后台，也不需要登录。新资料直接加在数据文件里，然后重新上传/部署即可。

### 当前的手动流程

1. 准备好作品图，放到 `assets/works/`，建议同时有：
   - `*-large.webp`：长边约 1600–2200 px，用于详情页；
   - `*-thumb.webp`：宽约 760 px，用于列表。
   也可以先用普通 JPG/PNG，只要 `image.large` / `image.thumb` 路径指对。
2. 打开 [`data/archive.json`](data/archive.json)，在 `works` 里按现有条目的字段结构添加一条作品（v2 起新增了中文翻译字段）：

   ```json
   {
     "id": "artist-name-2027",
     "year": 2027,
     "artist": "Artist Name",
     "artistSlug": "artist-name",
     "title": "Work title (2027)",
     "titleZh": "作品中文译名",
     "statement": ["First paragraph.", "Second paragraph."],
     "statementZh": ["第一段中文译文。", "第二段中文译文。"],
     "materials": "Oil on canvas, 120 x 150 cm",
     "materialsZh": "布面油画，120 × 150 厘米",
     "image": {
       "large": "assets/works/artist-name-2027-large.webp",
       "thumb": "assets/works/artist-name-2027-thumb.webp",
       "width": 1400,
       "height": 1100
     },
     "links": [{ "type": "website", "label": "example.com", "url": "https://example.com" }],
     "officialUrl": "https://www.luca-arts.be/…"
   }
   ```

   只有名单、还没有作品的艺术家，可以加到 `rosterOnly`（字段参考现有 2024 条目）。中文译文可以暂时留空，作品详情会显示「此条目暂无中文翻译」；建议 `statementZh` 的段落数与 `statement` 一致，英文原诗的分行也能逐行对应。
3. 运行：

   ```bash
   python tools/sync_data.py
   ```

   它会把 `data/archive.json` 同步成 `js/archive-data.js`，并把 `data/pdf-translations.json` 同步成 `js/pdf-translations.js`（**实际被网页加载的是这两个 JS 文件**，不要只改 JSON 忘了同步）。
4. 当前版本里还有几处**写死的统计数字与文案**（首页的 42 / 39 / 58、关于页、作品库与艺术家页的页头文字、`works.html` 搜索区与 `artists.html` 的筛选标签）。新增条目后，请顺手在这些 HTML 里一并更新。下一版会把它们改成自动计算。

> 这一版是「初始搭建」：先把内容和阅读体验做出来，录入工具与页面自动计数留作下一步。

---

## 文件结构

```
luca-graduates-archive/
├─ index.html                 首页
├─ works.html                 作品库（筛选、搜索、详情 dialog）
├─ artists.html               艺术家 A–Z 名录
├─ timeline.html              五年索引（由数据生成并保存为静态 HTML）
├─ apply.html                 申请资料 + 翻页阅读器
├─ admissions.html            2027–2028 考生报考指南（原文 / 翻译 / 重点）
├─ about.html                 关于 / 原则 / 来源
├─ data/
│  ├─ archive.json            结构化的作品数据（42 works + 16 rosterOnly，含中文字段）
│  └─ pdf-translations.json    PDF 5 页的逐页中文译文（HTML 片段）
├─ manifest.webmanifest        手机 PWA 清单（http/https 下由小脚本注入）
├─ css/
│  ├─ style.css               全站样式（手写，无框架）
│  ├─ admissions.css          仅由报考指南加载的 guide-* 样式
│  └─ cjk-fonts.css           按站点用字生成的 Noto 中文子集 @font-face
├─ js/
│  ├─ app.js                  导航 / 移动菜单 / 滚动入场
│  ├─ works.js                作品筛选、搜索、详情、深链接
│  ├─ artists.js              艺术家 A–Z、届别筛选
│  ├─ flipbook.js             PDF 页面翻页器 + 当前页中文翻译框（3D 翻页、缩放、滑动、键盘）
│  ├─ archive-data.js         由 data/archive.json 生成
│  └─ pdf-translations.js     由 data/pdf-translations.json 生成
├─ assets/
│  ├─ works/                  39 张作品图 × (large WebP + thumb WebP)
│  ├─ docs/                   原 PDF + 5 张页面 WebP + 5 张缩略图
│  ├─ fonts/                  Instrument Serif / Manrope / DM Mono + cjk/ 中文子集
│  ├─ icons/                  PWA/主屏幕图标（192、512、apple-touch-icon）
│  └─ favicon.svg
├─ preview/                   20 张桌面/手机预览截图
├─ tools/
│  ├─ sync_data.py            把两个 JSON 数据同步为 js/archive-data.js 与 js/pdf-translations.js
│  ├─ render_document.py      可选：从 PDF 重新渲染页面 WebP（需要 pypdfium2、Pillow）
│  └─ README.md               工具说明
├─ README.md                  本文件
└─ .nojekyll                  方便直接放到 GitHub Pages（不忽略以下划线开头的文件）
```

没有 `node_modules`、没有构建步骤、没有外部 CDN 请求。

---

## 设计说明

- **视觉**：暖纸色 `#f1ece2` + 墨黑 + 电光蓝 `#2340ff`，橙色只用在文档/提示的小处；标题用 Instrument Serif，中文标题用 Noto Serif SC，正文用 Manrope + Noto Sans SC，小标签用 DM Mono。
- **v2 阅读字号**：默认根字号提高到 18px，正文/自述/材料/表单说明普遍调大；首页主标题、各部分大标题、页面标题约收小 15–25%；移动端触控目标（筛选 chips、关闭按钮）加大。
- **中文翻译框**：作品卡片在英文标题下显示中文译名；打开作品后，桌面端原文（左）与中文翻译框（右）并排，手机端上下排列；翻译框有淡蓝底、左侧蓝线和「仅供参考 · 原文为准」。PDF 阅读器在桌面右侧常驻中文译文，手机上以底部抽屉呈现。
- **以三张截图开篇**，紧接 2026/2025/2024/2023/2022 的索引；每一届都如实显示「已编目 / 仅名录 / 待补录」。
- **作品库**是瀑布流三栏（≤1080px 两栏，手机一栏），按需「加载更多」；图片取自官方 `full_width` 版本后再压缩成 WebP。
- **作品详情**用原生 `<dialog>`：`works.html?work=<id>` 可直接深链接；`←` / `→` 切换上/下一件，`Esc` 关闭；关闭时地址栏自动清理 `work` 参数。
- **PDF 阅读器**的页面是真正的 raster 图（不是 iframe 嵌入），所以手机、Safari、离线 file:// 都能翻；翻页用 Web Animations 的 3D `rotateY`，并尊重 `prefers-reduced-motion`。
- **考生报考指南**：`admissions.html` 是独立页面（只额外加载 `css/admissions.css`），不引入框架。8 个章节、19 个编号条目：每条的英文原文在左、中文翻译在右（手机改为上下），再用「重点 / 时间 / 地点 / 规则 / 项目明细」标注。顶部有 8 个目录芯片，页面不引用额外图片。**2027–28 已公布规则**与**上一轮 2026–27 奖学金参考**用蓝色 / 虚线卡片分开；页首、页尾与 05.4 都强调奖学金 2027 call 尚未发布。
- **手机形式**：390px 宽度下所有页面都无横向溢出；`manifest.webmanifest` + 主屏幕图标让手机浏览器可以把站点添加到主屏幕；`file://` 直接打开时不加载 manifest，不产生额外请求。
- **无障碍**：skip link、语义化标题与导航、focus-visible、`aria-pressed`、`aria-live`、dialog 的键盘关闭、alt 文本；所有图片在 HTML 里都写了有意义的 alt（装饰性 fan 图除外）。报考指南保留原文 `lang="en"` / 译文 `lang="zh-CN"`，表格有 scope，宽表格在手机端只在自己的容器里横向滚动，不撑开页面。
- 全站无登录、无 Cookie、无分析/追踪、无外部请求（所有字体、图片、脚本均为本地文件）。

---

## 隐私、版权与免责声明

- 本站是**非官方、非商业的个人研究档案**，与 LUCA School of Arts 没有隶属关系。
- 作品标题、自述、材料与图像来自 LUCA 官方毕业页面；原文保留（英语、荷兰语、法语等），不做改写，并另附由本档案整理的中文译文（非官方，仅供参考，原文为准）。**版权归各艺术家、LUCA School of Arts 或原权利人所有**，本站仅作个人学习、研究与浏览。
- 邮箱、电话等个人联系方式**未上站**；只保留了官方页面已公开的艺术家网站与 Instagram 链接。
- 若权利人或当事人希望更正署名或下架条目，请由档案维护者处理；站内不提供公开联系方式，可以在站点所在的 GitHub 仓库联系维护者。
- 当前版本部署在 GitHub Pages（公开仓库）。`noindex` 只能降低被搜索引擎收录的概率，**不是访问控制**——任何拿到链接的人都能看，请阅读上一节的隐私提醒。

---

## 已验证

v2 更新后，在 Microsoft Edge 159（headless，CDP）对桌面 1440×1000 与手机 390×844 重新实测通过 **74 项检查**：

- 首页：中文主标题/三件作品译文/CTA 译文存在；正文计算字号 18px；主标题比 v1 小；无横向溢出；图片全部加载；
- 作品库：初始 12 条、2025 筛选 26 条、重置、12 张卡片均带中文译名、卡片不再显示未翻译的英文材料；
- 作品详情：打开即显示原文与译文双栏（手机单栏）；英文原文保留，中文标题/材料/自述正确显示；`←`/`→` 下一件后译文同步；缺失标题的作品优雅显示「暂无中文翻译」；文字游戏（wordplay）保留说明；无横向溢出；
- 原六个页面桌面端无横向溢出，手机端六页均无横向溢出；手机页头工具按钮可见、一级菜单/筛选 / 滚动区域正常；
- PDF 阅读器：桌面默认打开右侧中文译文、翻页后译文随之更新（第 1→2→3 页），可收起/展开；手机默认收起中文译文，可通过底部按钮打开底部抽屉、关闭后翻页；无横向溢出；
- 所有页面通过 `http://` 与 `file://` 直接打开；`manifest.webmanifest` 只在 http/https 注入，`file://` 无额外请求；
- 无 JS 异常、无控制台 error、无 ≥400 的资源响应。

> 上一版（v1）的 139 项检查覆盖了作品搜索/筛选/加载更多、艺术家筛选、翻页缩放/键盘/Esc、hash 清理等；v2 重点回归了受排版、翻译框与手机适配影响的项目，并补充了翻译与中文逐页切换测试。

### v3 报考指南回归

新增报考指南后，在 Microsoft Edge 159（headless，CDP）重新跑 **58 项检查，全部通过**：

- 报考指南：8 章节、19 个编号条目、18 组原文/中文翻译；所有「重点 / 时间 / 地点 / 规则 / 项目明细」标签存在；2027–28 三轮截止、面试日期、€50、€11,889.40 / €12,219.40、B2 英语考试表、APS、Art Upkot 房型与价格等关键数字正确渲染；顶部目录 8 个锚点都存在，点击可滚到对应章节；
- 版式：桌面 1440、平板 1280 / 1024 / 768 与手机 390 均无页面级横向溢出；原文/译文桌面两列、手机单列；两张宽表只在 `overflow-x:auto` 的容器里滚动（手机容器 314px，表 660 / 714px）；
- 全站：七个页面的导航与页脚都含「报考指南」；导航 active 状态正确；手机菜单能打开并显示新链接；
- 回归：作品库初始 12 张卡片、详情 dialog 与中文翻译框、PDF 阅读器桌面默认打开中文译文都仍然正常；没有 JS 异常、控制台 error 或 ≥400 的响应；
- `file://` 直接打开报考指南仍可用（此时不注入 manifest）。

---

## 预览

| 桌面 | 手机 |
| --- | --- |
| ![首页](preview/01-home.png) | ![手机首页](preview/11-mobile-home.png) |
| ![作品库：英文标题 + 中文译名](preview/02-works.png) | ![手机作品库](preview/12-mobile-works.png) |
| ![作品详情：原文与中文翻译框并排](preview/03-work-detail.png) | ![手机作品详情：原文在上](preview/13-mobile-work-detail.png) |
| ![五年索引](preview/05-timeline.png) | ![手机作品详情：往下是中文翻译框](preview/15-mobile-work-detail-zh.png) |
| ![申请资料](preview/06-apply.png) | ![手机 PDF 阅读器](preview/14-mobile-flipbook.png) |
| ![PDF 阅读器：右侧中文译文常开](preview/07-flipbook.png) | ![手机 PDF 阅读器：打开中文译文抽屉](preview/16-mobile-flipbook-zh.png) |
| ![翻页中](preview/08-flipbook-turning.png) | ![手机艺术家名录](preview/17-mobile-artists.png) |
| ![第 2 页连同中文译文](preview/09-flipbook-page2.png) | ![手机申请资料页](preview/18-mobile-apply.png) |
| ![艺术家名录](preview/04-artists.png) | |
| ![关于](preview/10-about.png) | |
| ![2027–2028 考生报考指南](preview/19-admissions.png) | ![手机上的 2027–2028 报考指南](preview/20-admissions-mobile.png) |

---

*Archive snapshot: 2026-12-25 · Built as a quiet static site. 五年前的作品还在，档案还在长。*
