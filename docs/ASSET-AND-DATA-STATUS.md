# 图片和游戏数据核验

## 在线图片

按需求使用在线 FFVIII 图片。检索对象包括天幻网原攻略与 FFVIII 子站、A9VG、游民星空、Square Enix、Steam、Wikimedia Commons 和 Final Fantasy Wiki。本次执行中这些站点均在 HTTPS 代理连接阶段返回 403，图片条款和素材内容无法核对。仓库中尚无可用的已授权游戏图片。页面显示缺图提示，站点图标、版式和流程示意图为项目绘制。

在 `src/data/illustrations.json` 中按页面上的图题记录素材。每项需要：

| 字段 | 内容 |
| --- | --- |
| `path` | 站内优化后的图片路径，文件位于 `public/images/` |
| `source` | 原图所在页面 |
| `credit` | 作者或提供者 |
| `license` | 已核验的授权条件 |
| `version` | Steam 2013 或 2019 Remastered |

图题也用作替代文本。页面支持点击放大和加载失败提示。优先补齐 Balamb Garden 首页、海滩位置、Fastitocalon-F、电波塔 Elvoret 和 Lion Heart，再按 ASSETS.md 扩充。禁止直接把许可不明确的同人站图或游戏素材提交至公开仓库。

## 游戏数据

| 项目 | 当前来源和处理 |
| --- | --- |
| 十八章与术语 | GUIDE_CONTENT.md 和旧版路线。正文中的待查项继续标明。 |
| 进度迁移 | 逐项映射自 legacy/index.html，包括 41 项任务、GF 清单、五类卡片及两种路线。 |
| Elnoyle | 一次精制需要至少 10 张，计算采用整批。 |
| X-ATM092 | 首次遭遇安排逃跑，首次逃跑 AP 暂不计入路线。 |
| Regen HP | 3000+ 仅是培养目标，角色基础属性和库存会影响实际结果。 |
| 配方、AP、融合 | 原攻略与候选独立来源均无法访问。目录数据用于预览，尚需独立逐项核实。 |

原攻略入口见 [天幻网](https://www.ffsky.com/article/bc0_a3532.aspx)。
