# FFVIII 实图覆盖

根据用户的私用需求，受登录保护的 Preview 直接加载核实过的原站图。源文件保留在来源站，GitHub 提交只包含图片网址、来源和描述。测试下载放在临时目录。站内实图需要联网，断网或图源失效时显示名称与来源，攻略和计数仍可使用。

## 已接入

[src/data/illustrations.json](../src/data/illustrations.json) 注册了 89 个使用条目，对应 70 个不同的 HTTPS 图片文件。最初的 66 个 WebP 及新补的 4 个 PNG 已逐个核对 HTTP 状态和格式。每个条目记录替代文字、尺寸（图源有提供时）、版权提示、来源页与关联章节。原站没有逐图标注版本；只在明确写着 Remastered 的画面上采用该版本标题。页面统一提供出处，场景、卡面、GF 和武器支持点击放大。

| 位置 | 页面内实际显示 | 原站出处 |
| --- | --- | --- |
| 学校与炎洞 | Garden 外景、学习电脑、二楼领卡学生、Bite Bug、Glacial Eye、炎洞入口和 Ifrit | [学校](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/01-Balamb-Garden.html) · [炎洞](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/02-Fire-Cavern.html) |
| 海滩 | 世界地图上的沙地、Fastitocalon-F 实战、Fish Fin 所用的杂项道具图标 | [海滩](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/01-Balamb-Garden.html) · [Fish Fin](https://jegged.com/Games/Final-Fantasy-VIII/Items/Miscellaneous.html#Fish-Fin) |
| Triple Triad | 图鉴全部 20 张实际卡面，清单缩略图，Garden 门卫的挑战对话、Balamb 车站大厅、跑步男孩、食堂对手、卡片女王和实际对局 | [卡片图鉴](https://jegged.com/Games/Final-Fantasy-VIII/Triple-Triad/Full-Card-List.html) · [回到学校](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/03-Balamb-Garden.html) |
| Dollet | 登陆、桥、电波塔、Biggs／Wedge、Elvoret、X-ATM092 | [Dollet 考试](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/04-Dollet-Mission-SeeD-Exam.html) |
| 毕业与训练中心 | Zell 妈妈、Cid 对局、训练中心、Granaldo、拿到 Magical Lamp 的游戏提示、Diablos、T-Rexaur | [毕业后路线](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/05-Balamb-Garden.html) |
| 狮子心 | Elnoyle 与 Minotaur 卡面、Galbadia Garden 世界地图、Grendel、无名王之墓、Brothers、Balamb 改造菜单和 Lionheart 武器，素材缩略图 | [无名王之墓](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/11-Tomb-of-the-Unknown-King.html) · [狮子心](https://jegged.com/Games/Final-Fantasy-VIII/Tips-and-Tricks/Best-Weapons.html) |
| 资料库 | 20 张卡面、6 只 GF 的图、11 个怪物或战斗外观、武器图 | [FFVIII 资料来源](https://jegged.com/Games/Final-Fantasy-VIII/) |

## 道具图如何对应

Fish Fin、Windmill、Energy Crystal 等来源页共用游戏里的杂项图标。Pulse Ammo 是弹药图标，Adamantine 是 GF 道具图标。清单和精制节点显示原站实际使用的图，并在图标来源中标注「同类道具图标」。Magical Lamp 有获得道具时的游戏截图。Gil 作为货币用名称显示；部分魔法只有名称和数量。

## 本轮继续补图

Alex 的 Steam 实机攻略提供 Garden 门卫的挑战对话、Balamb 车站大厅、Galbadia Garden 世界地图和 Balamb 武器改造菜单。四张本体为 960×540 的 PNG，游戏内文字是西语，章节用中文指出应看哪一块。改造菜单是另一项武器改造示例，狮子心的用料和武器实图继续在同章展示。[Alex 的 FFVIII Remastered 实录](https://steamcommunity.com/sharedfiles/filedetails/?id=3298384589)

镇入口女孩的单独画面及 I Mag-RF、Card Mod、Ammo-RF 的实际选择界面尚未找到可核实图源。第一轮刷卡用车站图帮助辨别走过头的位置，人物位置继续按原攻略写为镇入口的加油点。 [天幻网开局攻略](https://www.ffsky.com/article/bc0_a3532.aspx)
