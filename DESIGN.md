# V2 完整 UI/UX 设计规范
## 产品定位
ChatGPT 图文回答 + 现代游戏 Wiki；攻略阅读优先，进度其次。Mobile First，iPhone/iPad/Mac/PC；简体中文保留英文术语；浅色、深色、系统；LocalStorage；Vercel。避免后台仪表盘、霓虹边框、复杂背景。
## Design tokens
| Token | Light | Dark |
|---|---|---|
| Background | #F7F8FA | #111318 |
| Card | #FFFFFF | #1B1E25 |
| Text | #20252D | #F1F3F5 |
| Secondary | #68717D | #A0A8B5 |
| Border | #E5E7EB | #303640 |
| Accent | #087F8C | #62C9CC |
| Success | #16845B | #4AC694 |
字号 mobile/desktop: H1 28/36, H2 22/26, H3 18/20, body 16/16, checklist 15–16/16, table 14/15, caption 12/13 px。正文行高1.75，标题字重650–700。字体 -apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC",sans-serif。
## 信息架构
首页（总览、当前任务、路线）、攻略（独立章节）、进度（清单/GF/卡片/武器）、资料库（GF/卡片/魔法/怪物/武器/版本）。手机底部导航；桌面左侧栏，正文760–850px，宽屏右侧目录。
## 首页
顶部品牌、主题/设置；Balamb Garden 16:9 hero；标题“从零开始，打造最强开局”，Steam/高清MOD/Disc1；进度卡（百分比、当前章节、继续按钮）；2×2目标（初始等级、HP3000+、300 Tornado、5 GF）；可点击路线，完成/进行中/未开始。
## 章节模板
面包屑、章节编号、标题、预计时间、核心标记、场景图/图组、解释、阶段目标、详细操作、NPC/敌人图文行、流程图、参考表、独立任务清单（进度条）、提示、前后章。禁止将正文仅改成任务列表。
海滩例：双图（地图+鱼）；40 AP Card/80 AP Card Mod 两个目标；Fastitocalon-F 每只3 AP；纵向流程遇敌→削弱HP→Card→AP/卡片无EXP；5项独立清单；失败重试提示。
## 卡片页
双列卡片图鉴，每张卡图片、英文名、目标、理论精制产量、进度、±计数器；详情弹窗展示等级、来源NPC截图、精制路线和用途。Abyss Worm 1→Windmill 1→Tornado 20 为示例；具体数值验证。
## GF页
GF图+名称、属性、核心能力、已学技能进度；每项技能独立勾选，右侧AP，下一推荐技能；前置条件、推荐角色、获取时间及配方。
## 魔法页
选择魔法、属性、数量0–100，显示基础加成与对比横条；数值必须核实，说明不含GF百分比与基础属性。支持HP/Str/Mag/Vit/Spr/Spd/Eva/Hit/Luck逐步扩展。
## Lion Heart
武器图，三分支材料导图（Elnoyle→Energy Crystal→Pulse Ammo；Grendel→Dragon Fang；Minotaur→Adamantine）合流至武器；材料输入、进度条、是否集齐、费用。移动端纵向或可读SVG。
## 移动端强制规范
所有任务独占一行，说明文字不得成为棋盘或图片grid子项。检查标签闭合。CSS:
```css
*{box-sizing:border-box}
.task-list{display:flex;flex-direction:column;width:100%}
.task-item{display:flex;align-items:center;gap:12px;width:100%;min-height:48px;padding:12px 0}
.task-item input[type=checkbox]{width:22px;height:22px;flex:0 0 22px;margin:0}
.task-text{flex:1;min-width:0;line-height:1.65;overflow-wrap:anywhere}
.guide-content{width:100%;min-width:0}
.guide-content img{display:block;max-width:100%;height:auto}
```
断点320–374紧凑单列，375–480标准手机，481–767大手机，768–1023平板双栏，1024–1439桌面侧栏，1440+三栏。表格窄屏转卡片或独立滚动容器，页面不得溢出。控件触摸区域至少44px，底部safe area。主题所有组件覆盖，保存设置，跟随系统变化。