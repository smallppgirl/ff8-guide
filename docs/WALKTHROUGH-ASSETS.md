# FFVIII 实图覆盖

根据用户的私用需求，受登录保护的 Preview 直接加载核实过的原站图。源文件保留在来源站，GitHub 提交只包含图片网址、来源和描述。测试下载放在临时目录。站内实图需要联网，断网或图源失效时显示名称与来源，攻略和计数仍可使用。

## 已接入

[src/data/illustrations.json](../src/data/illustrations.json) 注册了 109 个使用条目，对应 95 个不同的 HTTPS 图片文件。71 个 WebP、2 个 PNG 和 22 个 JPEG 已核对格式。每个条目记录替代文字、尺寸、版权提示、来源页与关联章节。明确写着 Remastered 的画面标明了版本。图片附有来源，场景、菜单、卡面、GF 和武器支持点击放大。

| 位置 | 页面内实际显示 | 原站出处 |
| --- | --- | --- |
| 学校与炎洞 | Garden 外景、学习电脑、二楼领卡学生、Bite Bug、Glacial Eye、炎洞入口和 Ifrit | [学校](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/01-Balamb-Garden.html) · [炎洞](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/02-Fire-Cavern.html) |
| 海滩 | 世界地图上的沙地、Fastitocalon-F 实战与变卡、6 AP 和 Fish Fin 结算、GF Learn 中的 Card Mod、I Mag-RF 将 3 个 Fish Fin 精制成 60 Water | [海滩](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/01-Balamb-Garden.html) · [菜单实录](https://lparchive.org/Final-Fantasy-VIII/Update%2006/) |
| Triple Triad | 20 张实际卡面、Garden 门卫与宿舍走廊的挑战对话、Balamb 镇入口加油站、跑步男孩、食堂对手、卡片女王、实际对局、Card Mod 和 Tornado 融合 | [卡片图鉴](https://jegged.com/Games/Final-Fantasy-VIII/Triple-Triad/Full-Card-List.html) · [宿舍走廊](https://lparchive.org/Final-Fantasy-VIII/Update%2006/) · [镇入口](https://lparchive.org/Final-Fantasy-VIII/Update%2014/) |
| Dollet | 登陆、桥、电波塔、Biggs／Wedge、Elvoret、X-ATM092 | [Dollet 考试](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/04-Dollet-Mission-SeeD-Exam.html) |
| 毕业与训练中心 | Zell 妈妈、Cid 对局、训练中心、Granaldo、拿到 Magical Lamp 的游戏提示、Diablos、T-Rexaur | [毕业后路线](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/05-Balamb-Garden.html) |
| 狮子心 | Elnoyle 与 Minotaur 卡面和精制界面、Ifrit 学习菜单、中文 Ammo-RF 菜单、Grendel 出现位置与 Dragon Fang 战利品、无名王之墓、Brothers 和 Lion Heart 改造界面 | [Ifrit 与 Grendel](https://gamewith.jp/ff8/article/show/251746) · [Ammo-RF 中文实录](https://www.bilibili.com/video/BV12MXMBeEf5/?t=18620) · [改造实录](https://lparchive.org/Final-Fantasy-VIII/Update%2099/) |
| 资料库 | 20 张卡面、6 只 GF 的图、11 个怪物或战斗外观、武器图 | [FFVIII 资料来源](https://jegged.com/Games/Final-Fantasy-VIII/) |

## 道具图如何对应

道具实机缩略图保留原始宽高比。点击可放大，看到道具名称、数量和来源。新增画面包括获得 Windmill、Wizard Stone、Chef’s Knife、Inferno Fang 和对 Wendigo 使用 Mug 取得 Steel Pipe。 [Windmill](https://lparchive.org/Final-Fantasy-VIII/Update%20108/) · [Wizard Stone](https://lparchive.org/Final-Fantasy-VIII/Update%2040/) · [Chef’s Knife](https://lparchive.org/Final-Fantasy-VIII/Update%2057/) · [Inferno Fang](https://lparchive.org/Final-Fantasy-VIII/Update%2073/) · [Steel Pipe](https://lparchive.org/Final-Fantasy-VIII/Update%20100/)

已有的 Fish Fin、Dragon Fang 和 Magical Lamp 获得截图，以及 Energy Crystal、Adamantine 的精制画面，已接入对应道具。Pulse Ammo 缩略图使用 Lion Heart 改造画面，画面左侧显示 12 发的需求。 [Fish Fin](https://lparchive.org/Final-Fantasy-VIII/Update%2006/) · [Dragon Fang](https://lparchive.org/Final-Fantasy-VIII/Update%2023/) · [Magical Lamp](https://jegged.com/Games/Final-Fantasy-VIII/Walkthrough/Disc-1/05-Balamb-Garden.html) · [狮子心材料](https://lparchive.org/Final-Fantasy-VIII/Update%2099/)

North Wind 使用英文实机的 Card Mod 菜单，画面选中 Snow Lion 并显示 1 张可精制成 1 个 North Wind。 [Fuzzfinger Gaming 开局攻略](https://fuzzfinger.com/ff8-overpowered-early-guide/)

Dynamo Stone、Red Fang、Cockatrice Pinion 和 Mesmerize Blade 还缺可读的道具专属画面，链接标明「同类道具图标」。Gil 作为货币用名称显示，部分魔法也以名称和数量展示。

## 表格与清单缩略图

炎洞和电波塔装备表显示角色与 GF，海滩计划显示 GF，Triple Triad 表显示实际卡面和对应的怪物。快速／极限对照也展示 Seifer、X-ATM092 和 Elnoyle。怪物 AP 列表、卡片收集、物品和精制流程使用同一种比例规则。图片按原尺寸约束最大宽高，卡面保留竖长方形，链接指向来源，图片读取失败时继续显示名称和数值。 [角色立绘](https://jegged.com/Games/Final-Fantasy-VIII/Characters/) · [Fastitocalon-F](https://jegged.com/Games/Final-Fantasy-VIII/Bestiary/Fastitocalon-F.html) · [Bomb](https://jegged.com/Games/Final-Fantasy-VIII/Bestiary/Bomb.html)

## 本轮继续补图

Cool Ghost 的英文实录补了 10 张 640×480 的 JPEG。三章把实图放在对应的攻略步骤旁，并用中文标出菜单提示、投入产出与材料列表的读法。镇口用加油站招牌定位，狮子心直接展示选中 Lion Heart 时的改造菜单。Garden 门卫与 Galbadia Garden 世界地图继续使用 Alex 的西语 Remastered 实录。 [Cool Ghost 的 FFVIII 实录](https://lparchive.org/Final-Fantasy-VIII/) · [Alex 的 FFVIII Remastered 实录](https://steamcommunity.com/sharedfiles/filedetails/?id=3298384589)

GameWith 的 Ifrit 实机图显示 Ammo-RF 的 30 AP 需求，Grendel 截图标出树林左缘。灰流晴的中文实录在约 5:10:20 展示弹药精制，投入 2 个能量结晶体，产出 20 发波动弹。攻略显示原站预览帧的游戏菜单，图片来源指向实际操作段落。 [GameWith 狮子心攻略](https://gamewith.jp/ff8/article/show/251746) · [灰流晴的精制操作](https://www.bilibili.com/video/BV12MXMBeEf5/?t=18620)

第一轮刷卡并排展示镇口加油站与车站外的卡片女王，两处各有实机定位图和用途说明。镇口女孩的对局画面仍待补图，也可以按 Garden 宿舍走廊的挑战截图找到 Blitz 牌手。 [天幻网全卡片攻略](https://www.ffsky.com/article/bc0_a3545.aspx) · [繁中开局攻略](https://eternalwindfinalfantasy.blogspot.com/2008/11/ff8_17.html) · [宿舍牌手实录](https://lparchive.org/Final-Fantasy-VIII/Update%2006/)
