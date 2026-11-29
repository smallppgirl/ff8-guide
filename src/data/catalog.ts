export const cards = [
  { id: 'abyss-worm', name: 'Abyss Worm', target: [5, 15], group: 1, yield: 20, item: 'Windmill', ability: 'T Mag-RF', result: 'Tornado', source: 'Balamb 镇入口女孩 / Garden 门卫' },
  { id: 'snow-lion', name: 'Snow Lion', target: [5, 10], group: 1, yield: 20, item: 'North Wind', ability: 'I Mag-RF', result: 'Blizzaga', source: 'Balamb 镇入口女孩 / Garden 门卫' },
  { id: 'blitz', name: 'Blitz', target: [5, 10], group: 1, yield: 20, item: 'Dynamo Stone', ability: 'T Mag-RF', result: 'Thundaga', source: 'Balamb 镇入口女孩 / Garden 门卫' },
  { id: 'mesmerize', name: 'Mesmerize', target: [5, 15], group: 1, yield: 20, item: 'Mesmerize Blade', ability: 'L Mag-RF', result: 'Regen', source: 'Garden 食堂 Trepie' },
  { id: 'elnoyle', name: 'Elnoyle', target: [20, 20], group: 10, yield: 10, item: 'Energy Crystal', ability: 'Ammo-RF', result: 'Pulse Ammo', source: 'Garden 食堂 Trepie' },
  { id: 'hexadragon', name: 'Hexadragon', target: [0, 0], group: 1, yield: 20, item: 'Red Fang', ability: 'F Mag-RF', result: 'Firaga', source: '等级 4 手牌' },
  { id: 'imp', name: 'Imp', target: [0, 10], group: 1, yield: 5, item: 'Wizard Stone', ability: 'T Mag-RF', result: 'Thundaga', source: '等级 4 手牌' },
  { id: 'cockatrice', name: 'Cockatrice', target: [0, 5], group: 1, yield: 20, item: 'Cockatrice Pinion', ability: 'ST Mag-RF', result: 'Break', source: '等级 1 手牌' },
  { id: 'tonberry', name: 'Tonberry', target: [0, 4], group: 1, yield: 30, item: "Chef’s Knife", ability: 'L Mag-RF', result: 'Death', source: '等级 3 手牌' },
  { id: 'elastoid', name: 'Elastoid', target: [0, 6], group: 1, yield: 1, item: 'Steel Pipe', ability: 'Card Mod', result: 'Steel Pipe', source: '等级 5 手牌' },
  { id: 'ruby-dragon', name: 'Ruby Dragon', target: [0, 10], group: 10, yield: 1, item: 'Inferno Fang', ability: 'Card Mod', result: 'Inferno Fang', source: '等级 5 手牌' },
  { id: 'minotaur', name: 'Minotaur', target: [1, 1], group: 1, yield: 10, item: 'Adamantine', ability: 'Card Mod', result: 'Adamantine', source: '无名王之墓 · Brothers' },
]

type Skill = Readonly<[name: string, ap: number, prerequisite?: string]>
type GF = { id: string; name: string; element: string; source: string; skills: readonly Skill[] }

export const gfs: GF[] = [
  { id: 'quezacotl', name: 'Quezacotl', element: '雷', source: '教室电脑 · Squall 或 Quistis', skills: [['Card', 40], ['Card Mod', 80, 'Card'], ['T Mag-RF', 30], ['HP-J', 50], ['Vit-J', 50], ['Mag+20%', 60]] },
  { id: 'shiva', name: 'Shiva', element: '冰', source: '教室电脑 · 炎洞推荐给 Squall', skills: [['I Mag-RF', 30], ['Str-J', 50], ['Vit-J', 50], ['Vit+20%', 60], ['Spr+20%', 60], ['Elem-Def-J', 100]] },
  { id: 'ifrit', name: 'Ifrit', element: '火', source: '炎洞 · 交给物理主攻角色', skills: [['F Mag-RF', 30], ['HP-J', 50], ['Str+20%', 60], ['Str+40%', 120, 'Str+20%'], ['Ammo-RF', 30, 'Ifrit Lv10']] },
  { id: 'siren', name: 'Siren', element: '状态', source: 'Dollet 电波塔 · 从 Elvoret 抽取', skills: [['L Mag-RF', 30], ['Tool-RF', 30], ['ST Med-RF', 30], ['Mag+20%', 60], ['Move-Find', 40], ['ST-Def-Jx2', 130, 'ST-Def-J']] },
  { id: 'diablos', name: 'Diablos', element: '重力', source: 'Magical Lamp · 探索路线', skills: [['Time Mag-RF', 30], ['ST Mag-RF', 30], ['Enc-Half', 30], ['Enc-None', 100, 'Enc-Half'], ['Mug', 200], ['HP-J', 0]] },
  { id: 'brothers', name: 'Brothers', element: '地', source: '无名王之墓 · Disc 1', skills: [['HP-J', 0], ['Str-J', 0], ['HP+20%', 60], ['HP+40%', 120, 'HP+20%']] },
]

export const materials = [
  { id: 'adamantine', name: 'Adamantine', target: 1, source: 'Minotaur → Card Mod → Adamantine ×10' },
  { id: 'dragon-fang', name: 'Dragon Fang', target: 4, source: 'Galbadia Garden 附近的低等级 Grendel 掉落' },
  { id: 'pulse-ammo', name: 'Pulse Ammo', target: 12, source: '20 Elnoyle → 2 Energy Crystal → 20 Pulse Ammo' },
  { id: 'gil', name: 'Gil', target: 2000, source: '武器店改造费' },
]
export const attributes = ['HP', 'Str', 'Mag', 'Vit', 'Spr', 'Spd', 'Eva', 'Hit', 'Luck'] as const
export type Attribute = typeof attributes[number]
export const magic: Record<string, Partial<Record<Attribute, number>>> = {
  Cure: { HP: 200, Str: 4, Spr: 15 }, Cura: { HP: 500, Spr: 28 }, Curaga: { HP: 2200, Str: 20, Spr: 65, Vit: 65 },
  Regen: { HP: 2600, Str: 18, Mag: 18, Vit: 70 }, 'Full-Life': { HP: 4800, Str: 20, Vit: 80, Spr: 85 },
  Fire: { HP: 100, Str: 10, Mag: 10 }, Blizzard: { HP: 100, Str: 10, Mag: 10 }, Thunder: { HP: 100, Str: 10, Mag: 10 },
  Water: { HP: 300, Str: 20, Mag: 18, Vit: 14 }, Firaga: { HP: 1400, Str: 30 }, Blizzaga: { HP: 1400, Str: 30 }, Thundaga: { HP: 1400, Str: 30 },
  Tornado: { HP: 3000, Str: 48, Mag: 42, Eva: 24 }, Meteor: { HP: 4600, Str: 75, Mag: 52 },
  Ultima: { HP: 6000, Str: 100, Mag: 100, Vit: 82, Spr: 95, Spd: 60, Eva: 60, Hit: 60, Luck: 60 },
  Triple: { Str: 70, Mag: 70, Spd: 70, Eva: 40, Hit: 150, Luck: 30 }, Double: { Hit: 40 }, Haste: { Spd: 50 },
  Protect: { Vit: 40 }, Shell: { Spr: 40 }, Meltdown: { Vit: 80 }, Death: { Luck: 38 }, Aura: { Luck: 40 },
}
export const positiveCount = (value: unknown) => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
export const cardYield = (count: number, recipe: typeof cards[number]) => Math.floor(count / recipe.group) * recipe.yield

export const collectibleCards = [
  { id: 'ifrit', name: 'Ifrit', target: [1, 1], source: '炎之洞窟 · 击败 Ifrit' },
  { id: 'minimog', name: 'MiniMog', target: [1, 1], source: 'Balamb Garden 大厅 · 跑步男孩' },
  { id: 'quistis', name: 'Quistis', target: [1, 1], source: 'Balamb Garden 食堂 · 后排 Trepie' },
  { id: 'elvoret', name: 'Elvoret', target: [0, 0], source: '草地 · Bite Bug 使用 Card 时小概率获得' },
  { id: 'krysta', name: 'Krysta', target: [0, 0], source: '炎洞 · Bomb 或 Buel 使用 Card 时小概率获得' },
  { id: 'zell', name: 'Zell', target: [1, 1], source: 'Balamb 镇 Zell 家 · 与母亲对局' },
  { id: 'seifer', name: 'Seifer', target: [1, 1], source: 'Balamb Garden · Cid 校长' },
  { id: 'diablos', name: 'Diablos', target: [1, 1], source: '使用 Magical Lamp 后击败 Diablos' },
]

export const collectionCards: (typeof cards[number] | typeof collectibleCards[number])[] = [...cards, ...collectibleCards]

export const collectionGoals = {
  starter: [
    { id: 'fire', name: 'Fire', target: 100, source: '队伍合计 · 校外草地从 Bite Bug 抽取' },
    { id: 'cure', name: 'Cure', target: 150, source: '队伍合计 · 校外草地从 Glacial Eye 抽取' },
    { id: 'blizzard', name: 'Blizzard', target: 100, source: '队伍合计 · 校外草地从 Glacial Eye 抽取' },
  ],
  tower: [
    { id: 'esuna', name: 'Esuna', target: 100, source: '可选 · 负责 Draw 的角色从 Biggs 抽取' },
    { id: 'double', name: 'Double', target: 100, source: '可选 · 从 Elvoret 抽取，优先拿到 Siren' },
  ],
  diablos: [
    { id: 'magical-lamp', name: 'Magical Lamp', target: 1, source: '接受 Timber 任务后，离校前再与 Cid 交谈' },
    { id: 'protect', name: 'Protect', target: 100, source: '可选 · 训练中心剧情战，从 Granaldo 抽取' },
    { id: 'shell', name: 'Shell', target: 100, source: '可选 · 训练中心剧情战，从 Granaldo 抽取' },
    { id: 'blind', name: 'Blind', target: 100, source: '可选 · 训练中心剧情战，从 Granaldo 抽取' },
    { id: 'demi', name: 'Demi', target: 200, source: '可选队伍目标 · Diablos，两个角色各 100' },
  ],
}
