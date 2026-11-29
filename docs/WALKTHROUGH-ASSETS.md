# FFVIII 实图覆盖

根据用户的私用需求，受登录保护的 Preview 直接加载核实过的原站图。源文件保留在来源站，GitHub 提交只包含图片网址、来源和描述。测试下载放在临时目录。站内实图需要联网，断网或图源失效时显示名称与来源，攻略和计数仍可使用。

## 已接入

[src/data/illustrations.json](../src/data/illustrations.json) 注册了 85 个使用条目，对应 66 个不同的 HTTPS 图片文件。逐个请求确认 HTTP 200、WebP 类型和文件格式。每个条目记录替代文字、尺寸（图源有提供时）、版权提示、来源页与关联章节。原站没有逐图标注版本；只在明确写着 Remastered 的画面上采用该版本标题。页面统一提供出处，场景、卡面、GF 和武器支持点击放大。

| 位置 | 页面内实际显示 | 原站出处 |
| --- | --- | --- |
| 学校与炎洞 | Garden 外景、学习电脑、二楼领卡学生、Bite Bug、Glacial Eye、炎洞入口和 Ifrit | [学校](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/01-Balamb-Garden.html) · [炎洞](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/02-Fire-Cavern.html) |
| 海滩 | 世界地图上的沙地、Fastitocalon-F 实战、Fish Fin 所用的杂项道具图标 | [海滩](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/01-Balamb-Garden.html) · [Fish Fin](https://jegged.com/Games/Final-Fantasy-VIII/Items/Miscellaneous.html#Fish-Fin) |
| Triple Triad | 图鉴全部 20 张实际卡面，清单缩略图，跑步男孩、食堂对手、卡片女王和实际对局 | [卡片图鉴](https://jegged.com/Games/Final-Fantasy-VIII/Triple-Triad/Full-Card-List.html) · [回到学校](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/03-Balamb-Garden.html) |
| Dollet | 登陆、桥、电波塔、Biggs／Wedge、Elvoret、X-ATM092 | [Dollet 考试](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/04-Dollet-Mission-SeeD-Exam.html) |
| 毕业与训练中心 | Zell 妈妈、Cid 对局、训练中心、Granaldo、拿到 Magical Lamp 的游戏提示、Diablos、T-Rexaur | [毕业后路线](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/05-Balamb-Garden.html) |
| 狮子心 | Elnoyle 与 Minotaur 卡面、Grendel、无名王之墓、Brothers 和 Lionheart 武器，素材缩略图 | [无名王之墓](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/11-Tomb-of-the-Unknown-King.html) · [狮子心](https://jegged.com/Games/Final-Fantasy-VIII/Tips-and-Tricks/Best-Weapons.html) |
| 资料库 | 20 张卡面、6 只 GF 的图、11 个怪物或战斗外观、武器图 | [FFVIII 资料来源](https://jegged.com/Games/Final-Fantasy-VIII/) |

## 道具图如何对应

Fish Fin、Windmill、Energy Crystal 等来源页共用游戏里的杂项图标。Pulse Ammo 是弹药图标，Adamantine 是 GF 道具图标。清单和精制节点显示原站实际使用的图，并在图标来源中标注「同类道具图标」。Magical Lamp 有获得道具时的游戏截图。Gil 作为货币用名称显示；部分魔法只有名称和数量。

目前仍缺可核实的单独配图，包括 Balamb 镇入口女孩、Garden 门卫和部分精制菜单。如果后来找到更精确的实机画面，在 [图片数据](../src/data/illustrations.json) 更新相应条目即可。
