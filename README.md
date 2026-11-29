# FFVIII 最强开局助手 V2

面向 Steam 2013 和 2019 Remastered 的中文 Disc 1 攻略。支持纯画质社区 MOD；平衡 MOD 需要另行核对。阅读页面保留 18 章路线与策略，进度、卡片、GF 技能和 Lion Heart 材料记录在本地浏览器中。

## 开发

需要 Node.js 24 和 npm。

```sh
npm ci
npm run dev
npm test
npm run build
npx playwright install --with-deps chromium webkit
npm run test:e2e
```

使用 `npm run preview` 检查生产构建和离线功能。开发服务器为避免旧缓存干扰而跳过 service worker 注册。Chromium 可通过 `FF8_CHROMIUM_PATH` 指定兼容的系统浏览器。

- `src/content/chapters/` 包含按稳定 ID 组织的 MDX 正文。
- `src/data/` 包含任务、配方、融合值与图片来源。
- `docs/ASSET-AND-DATA-STATUS.md` 记录资料与图片核验状态。
- `docs/QA.md` 记录测试和发布状态。

旧版浏览器数据从 `ff8guide-v1` 和 `ff8-theme` 迁移至 `ff8guide-v2`，保留原键。设置中可导出 V2 JSON 并在另一浏览器导入。Preview 与生产域名的存储隔离。

## 发布

- 从 `develop` 开功能或修复分支，并将 PR 的目标设为 `develop`。在功能分支的 Vercel Preview 检查深链接、主题、离线与相关操作，等 GitHub QA 通过后合并。
- 合并到 `develop` 后，Vercel 自动更新该分支受登录保护的 Preview。平时使用这个分支的固定地址，浏览器进度留在同一个域名。[develop 私用 Preview](https://ff8-opening-guide-git-develop-pm-3d47.vercel.app)
- `main` 是 Vercel Production Branch。需要发布时，另开 `develop` 到 `main` 的 PR，并单独确认生产发布。[现有正式站](https://ff8-opening-guide-pm-3d47.vercel.app)

进度按域名保存在浏览器。换到 `develop` Preview 时，可在旧 Preview 的设置中导出 JSON，再到新地址导入。
