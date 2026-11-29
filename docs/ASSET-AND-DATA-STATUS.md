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

## 2026-11-28 图文路线复查

已读取[原聊天《整理FF8开局攻略》](https://chatgpt.com/share/6b0af247-90e0-83ec-8544-37bbccca1593)中的实战指南。学校与炎洞、海滩、电波塔和狮子心采用该回答的阅读顺序：场景定位、实际操作、用途说明、就地记录进度。其余章节保留正文，清理了无素材的图片占位。

- 教室电脑和海滩鱼的图来自 [Jegged · Balamb Garden](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/01-Balamb-Garden.html)，另核对了 [Ifrit](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/02-Fire-Cavern.html)、[Elvoret](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/04-Dollet-Mission-SeeD-Exam.html#Elvoret)、[Lionheart](https://jegged.com/Games/Final-Fantasy-VIII/Weapons/Gunblades-Squall.html#Lionheart) 的图源。网页在相关步骤旁链接原站。Jegged 标注版权保留，且 [Square Enix 西方素材使用政策](https://square-enix-games.com/en_US/documents/materialusagepolicy)明确排除 FFVIII 所属系列。站内未转载或嵌入这些图。
- 对照[天幻网](https://www.ffsky.com/article/bc0_a3532.aspx)、[Buel](https://jegged.com/Games/Final-Fantasy-VIII/Bestiary/Buel.html)与 [Fastitocalon-F](https://jegged.com/Games/Final-Fantasy-VIII/Bestiary/Fastitocalon-F.html)，将 40 AP 路线拆成 Ifrit 20 + Buel 2×1 + 海滩鱼 6×3。Shiva 的 Vit-J 为 50 AP，已修正资料库的初始技能误标。[Shiva 技能表](https://jegged.com/Games/Final-Fantasy-VIII/Guardian-Forces/Shiva.html)
- 对照 [Lionheart 路线](https://jegged.com/Games/Final-Fantasy-VIII/Tips-and-Tricks/Best-Weapons.html)及 [Grendel 掉落表](https://jegged.com/Games/Final-Fantasy-VIII/Bestiary/Grendel.html)，核对材料数量、精制批次、改造不要求持有杂志，以及龙牙需战后掉落。
- 其他章节的游戏数据和可在站内展示的图片仍需核验。

## 2026-11-29 数量清单与精制

- 按 [天幻网开局路线](https://www.ffsky.com/article/bc0_a3532.aspx) 和 Jegged 怪物表核对 [Buel](https://jegged.com/Games/Final-Fantasy-VIII/Bestiary/Buel.html)、[Fastitocalon-F](https://jegged.com/Games/Final-Fantasy-VIII/Bestiary/Fastitocalon-F.html)、[Grat](https://jegged.com/Games/Final-Fantasy-VIII/Bestiary/Grat.html)、[T-Rexaur](https://jegged.com/Games/Final-Fantasy-VIII/Bestiary/T-Rexaur.html) 的单只 AP。双鱼按 2 × 3 AP 显示，场数按该编成单独估算。
- 对照 [道具精制表](https://jegged.com/Games/Final-Fantasy-VIII/Items/Miscellaneous.html) 核对 Fish Fin、Windmill、North Wind、Dynamo Stone、Mesmerize Blade 等中间产物。Red Fang 的来源修正为 1 张 Hexadragon；Wizard Stone 产出写明具体魔法，Thundaga 路线每个 5 发。
- 对照 [狮子心](https://jegged.com/Games/Final-Fantasy-VIII/Tips-and-Tricks/Best-Weapons.html) 核对 Elnoyle → Energy Crystal → Pulse Ammo 的 10:1 和 1:10。对照 [Grendel 掉落表](https://jegged.com/Games/Final-Fantasy-VIII/Bestiary/Grendel.html) 补充 Lv 1–19 龙牙与 Dragon Fin 二选一，清单按实得龙牙计数。
- 现阶段站内图包括新绘的海滩定位示意和 Lucide 符号。Lucide 符号用于道具和卡片的缩略位置，代表分类与含义，不计入实机素材覆盖率。已有图源、尚待素材和核对方式见[素材覆盖表](WALKTHROUGH-ASSETS.md)。

## 私用 Preview 实图

根据用户确认的私用场景，将实际卡面、场景、GF、武器和游戏道具菜单图改为浏览器直接从 Jegged 加载。参见最新的[实图覆盖](WALKTHROUGH-ASSETS.md)。上述较早章节保留此前版本的核验历史。GitHub 资产目录没有新增第三方图片文件。

补图阶段逐张核实了 Steam 社区攻略的 Garden 门卫挑战、Balamb 车站、Galbadia Garden 世界地图、武器改造菜单。位置和菜单用途标在章内，资料来源见[实图覆盖](WALKTHROUGH-ASSETS.md)。

对照 Cool Ghost 的游戏实录确认双鱼战后的 6 AP、Card Mod 的 80 AP、鱼鳍精制比例，以及 Elnoyle 和 Minotaur 的精制产物。Balamb 店的 Lion Heart 菜单同时列出三种材料与 2,000 Gil，图片现附在对应步骤旁。 [海滩实录](https://lparchive.org/Final-Fantasy-VIII/Update%2006/) · [改造实录](https://lparchive.org/Final-Fantasy-VIII/Update%2099/)

对照 GameWith 的 GF 学习菜单核实 Ifrit Lv 10 后可学 Ammo-RF，技能需要 30 AP。灰流晴的中文实录演示投入 2 个 Energy Crystal 换 20 发 Pulse Ammo。Grendel 结算按实得数填写。低等级标准掉落为 1 个龙牙，20–29 级也可能掉 2 个。 [GameWith](https://gamewith.jp/ff8/article/show/251746) · [灰流晴的实录](https://www.bilibili.com/video/BV12MXMBeEf5/?t=18620) · [Jegged 掉落表](https://jegged.com/Games/Final-Fantasy-VIII/Bestiary/Grendel.html)
