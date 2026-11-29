# FFVIII Guide V2 QA

## 表格缩略图比例复测

Chromium 与 WebKit 逐个对比 320 px 下缩略图的显示比例与原图尺寸，覆盖角色与 GF 表、卡片和怪物来源、海滩 AP 行、精制和材料清单、资料库卡面。验证图片解码失败后表格仍保留名称。新增 7 张 WebP 在两种浏览器直接加载及解码均成功。

检查并调整了 390 px 浅深色表格中的来源说明与卡名位置，同时检查了 1440 px 桌面表格。私用工作区保存最终截图。构建、6 项 Vitest 与 44 项 Playwright 用例通过。

## Balamb 牌手位置复测

在「第一轮刷卡」核对了镇口加油站实景、车站外的卡片女王实景及各自用途。Chromium 和 WebKit 验证两处图片、到 All 规则章节的链接以及返回路径。检查 390 px 手机版和 1440 px 桌面版的截图后统一图片显示高度，复跑 42 项 Playwright 测试。构建和 6 项 Vitest 测试通过。实图截图留在私用工作区。

## 弹药精制与手机触屏复测

2026-11-29，构建、6 项 Vitest 和 42 项 Playwright 用例通过，Chromium 和 WebKit 各 21 项。新用例以 390×844 的触屏模式记录 Ifrit 最后一场 AP，确认学会 Ammo-RF，分两批精制 20 发弹药并刷新核对库存。另核对放大图到原片的链接。

两种浏览器直接加载并解码新增 6 个原站 JPEG。目视检查海滩、第一轮刷卡和狮子心的浅深截图。修正了 390 px 放大窗口里关闭按钮换行及标题尾字单独换行的问题，复跑双浏览器测试。截图和精制确认画面保存在私用工作区。

受保护 Vercel 页面的访问控制另行检查，登录后的 Preview 页面和实体 iPhone 仍待验收。

## 精制与狮子心实机图复测

2026-11-29，`npm run build` 和 6 项 Vitest 测试通过。Chromium 和 WebKit 各通过 20 项 Playwright 测试。两种浏览器各覆盖七种视口和浅深两套主题，验证了 I Mag-RF 与 Lion Heart 菜单的放大效果。两个引擎直接请求 LP Archive 时，新增的 10 张 JPEG 均返回 HTTP 200，并解码为 640×480。

检查了两种浏览器的 390 px 海滩、第一轮刷卡与狮子心截图。首轮全页截图中的固定导航盖住镇入口说明，调整全页截图中的导航位置后复跑双浏览器套件。最终 12 张章节截图保存在私用工作区。实体 iOS 及通过 Vercel 登录后的页面仍待验收。

额外使用 CI 的图片夹具时，WebKit 曾在延迟加载切换时中断解码。放大用例改为等待图片具备实际宽度，Chromium 和 WebKit 的夹具用例复测均通过。

## 牌手和改造路线补图

2026-11-29，构建、6 项 Vitest 和 40 项 Chromium／WebKit 用例通过。Chromium 从 Steam 图源直接加载并解码 4 张 PNG，尺寸均为 960×540。两浏览器均验证了 Garden 门卫图片可放大并可打开来源。检查了 390 px 的第一轮刷卡和狮子心截图，新增图按实际操作顺序展示。含游戏图片的截图留在私用工作区。



## 私用 Preview 实图复测

2026-11-29，构建和 6 项 Vitest 测试通过，Chromium 与 WebKit 共 40 项 Playwright 测试通过。每种浏览器覆盖 7 种尺寸和两套主题。检查了手机卡面、海滩、狮子心材料与点击放大。初次移动端截图中卡名重复导致图鉴两列错位，调整来源栏后重新截图检查，两列控件已对齐。图片失败用实际的解码错误触发，验证名称、来源、正文和进度仍可使用。

原站逐个请求核对了 66 个 WebP 文件。另用 Chromium 直接请求并解码 Abyss Worm 卡面、Balamb 海滩与 Pulse Ammo 的来源图，未拦截这些验证请求。真实图片测试使用临时缓存，CI 默认使用响应夹具。含第三方图片的手机截图留在私用工作区，见 [实图覆盖](WALKTHROUGH-ASSETS.md)。



## 数量清单与逐批精制复测

2026-11-29，生产构建通过，Vitest 6 项通过，Playwright 38 项通过（Chromium 19、WebKit 19）。七种屏幕宽度均检查浅色和深色。验证了 AP 20／22 的只数与场数、撤销和刷新、旧版存档兼容、离线保存、9 张卡不能精制、有水晶时抵扣缺口，以及游戏内精制后跨页同步的库存。

首轮两个浏览器均通过新数量流程。原有离线导入用例查询了全页状态提示，新增 AP 状态使选择器变得不唯一，已限定到设置对话框并复跑完整套件。查看了最终的手机浅深截图和 WebKit 数量清单。实体 iOS、站内实机图片及登录后的 Vercel 验收仍待确认。

- 海滩 AP 和 Water 流程：[Chromium 浅色](screenshots/quantities/chromium-light-beach.png) · [WebKit 深色](screenshots/quantities/webkit-dark-beach.png)
- 第一轮刷卡：[浅色](screenshots/quantities/chromium-light-first-cards.png) · [深色](screenshots/quantities/chromium-dark-first-cards.png)
- 狮子心材料和弹药：[WebKit 浅色](screenshots/quantities/webkit-light-lion-heart.png) · [Chromium 深色](screenshots/quantities/chromium-dark-lion-heart.png)


## 图文改版复测

2026-11-28，生产构建通过，Vitest 3 项通过，Playwright 36 项通过（Chromium 18、WebKit 18）。两种浏览器均跑完七种屏幕尺寸和浅深两种主题。新用例验证 17 个就地勾选在各自章节各出现一次、进度条即时更新、刷新后保留。仍未做实体 iOS 或 Vercel Preview 验收。

首轮截图显示提示卡的粗体正文被单独换行，个别窄屏表格拆断英文词。调整后重建并复跑双浏览器套件，检查了更新的图文版截图。

- 学校与炎洞：[浅色](screenshots/walkthrough/light-fire-cavern.png) · [深色](screenshots/walkthrough/dark-fire-cavern.png)
- 海滩：[浅色](screenshots/walkthrough/light-beach.png) · [深色](screenshots/walkthrough/dark-beach.png) · WebKit [浅色](screenshots/walkthrough/webkit-light-beach.png) / [深色](screenshots/walkthrough/webkit-dark-beach.png)
- 电波塔：[浅色](screenshots/walkthrough/light-radio-tower.png) · [深色](screenshots/walkthrough/dark-radio-tower.png)
- 狮子心：[浅色](screenshots/walkthrough/light-lion-heart.png) · [深色](screenshots/walkthrough/dark-lion-heart.png)

## Initial V2 baseline


Environment checked on 2026-11-28 with Node.js 24 and system Chromium 156.0.8078.79.

| Check | Result |
| --- | --- |
| `npm run build` | Passed. TypeScript, Vite and the versioned offline cache manifest built successfully. |
| `npm test` | 3 passed. Legacy migration and JSON validation, Elnoyle refinement batches. |
| `FF8_CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e -- --project=chromium` | 17 passed. Navigation and back, keyboard checkboxes, resume, explicit and live system themes, legacy migration, card and GF tracking, Lion Heart materials, junction stock cap, JSON and reset, offline reload, and 14 visual checks. |
| WebKit Playwright smoke | Browser launch blocked. Both official download hosts returned proxy HTTP 403, so the WebKit executable was unavailable. No WebKit application assertions ran. |
| Vercel Preview | Unverified. API connection denied by the environment proxy. |
| Production | Existing project and domain preserved. No production deployment made. |

## Visual review

Chromium generated 90 screenshots in light and dark at 320×568, 375×812, 390×844, 430×932, 768×1024, 1024×768, and 1440×900. At 390×844 the run captured all 18 chapters, home, progress, and card catalog in both themes. Checks covered page-width overflow, 22 px checkbox width, vertical alignment, and failed requested images. Inspected chapter and overview contact sheets in both themes and desktop beach examples. The first pass showed tall, repetitive image placeholders and text crowded by collapsed paragraphs. The revision reduced placeholder height, separated prose and tables, improved mixed Chinese/English spacing, and passed the full rerun. The first offline reload also exposed a cache lookup mismatch involving Vite's `Vary: Origin` response. The rerun passed with canonical URL matching for the public precache.

- Home at 390 px — [light](screenshots/390-light-home.png) / [dark](screenshots/390-dark-home.png)
- Beach at 390 px — [light](screenshots/390-light-beach.png) / [dark](screenshots/390-dark-beach.png)
- Beach at 1440 px — [light](screenshots/1440-light-beach.png) / [dark](screenshots/1440-dark-beach.png)
- Chapters 1–9 — [light](screenshots/390-light-chapters-1-9.jpg) / [dark](screenshots/390-dark-chapters-1-9.jpg)
- Chapters 10–18 — [light](screenshots/390-light-chapters-10-18.jpg) / [dark](screenshots/390-dark-chapters-10-18.jpg)
- Home, progress and catalog — [light](screenshots/390-light-overview.jpg) / [dark](screenshots/390-dark-overview.jpg)

## Open verification

- Complete source verification and licensed online FFVIII imagery. See [asset and data status](ASSET-AND-DATA-STATUS.md).
- Run the full WebKit suite and review its screenshots. The QA workflow installs both engines and uploads screenshots and failure traces.
- Verify interactive touch behavior on physical iOS hardware and service-worker update across two published builds. Local Chromium verified offline reload and progress retention.
- Confirm the intended Vercel project and test the deployment marked Preview before considering production promotion.
