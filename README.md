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

现有生产站点为 https://ff8-opening-guide-pm-3d47.vercel.app 。请在该域名对应的 Vercel 项目核对仓库和默认分支，先部署功能分支到 Preview。确认深链接、两套主题、两个浏览器、同源恢复、离线功能及素材许可后再安排生产发布。
