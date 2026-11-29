import { test, expect, type Page } from '@playwright/test'
import chapters from '../src/data/chapters.json' with { type: 'json' }
import illustrations from '../src/data/illustrations.json' with { type: 'json' }
import { createHash } from 'node:crypto'
import { join } from 'node:path'

const imageSources = new Map(Object.values(illustrations).map(image => [image.path, image]))
const imageRoute = (url: URL) => imageSources.has(url.href)
const imageCache = process.env.FF8_TEST_IMAGE_CACHE

test.beforeEach(async ({ page }) => {
  await page.route(imageRoute, route => {
    const url = route.request().url()
    const asset = imageSources.get(url)!
    if (imageCache) {
      const contentType = 'mediaType' in asset ? asset.mediaType : 'image/webp'
      const key = createHash('sha256').update(url).digest('hex')
      const extension = contentType.split('/')[1]
      return route.fulfill({ path: join(imageCache, `${key}.${extension}`), contentType })
    }
    const imageFixture = `<svg xmlns="http://www.w3.org/2000/svg" width="${asset.width}" height="${asset.height}"><rect width="100%" height="100%" fill="#385d68"/></svg>`
    return route.fulfill({ contentType: 'image/svg+xml', body: imageFixture })
  })
})

async function theme(page: Page, value: 'light' | 'dark' | 'system') {
  await page.getByRole('button', { name: '设置', exact: true }).click()
  await page.getByLabel('主题').selectOption(value)
  await page.getByRole('button', { name: '关闭', exact: true }).click()
}

test('persists tasks, resume, navigation, and explicit or system theme', async ({ page }) => {
  await page.goto('/guide/beach')
  const task = page.getByRole('checkbox').first()
  await task.focus()
  await page.keyboard.press('Space')
  await expect(task).toBeChecked()
  await page.reload()
  await expect(task).toBeChecked()
  await page.getByRole('link', { name: '首页', exact: true }).click()
  await expect(page.getByRole('link', { name: '继续攻略' })).toHaveAttribute('href', '/guide/beach')
  await page.getByRole('link', { name: '继续攻略' }).click()
  await page.getByRole('navigation', { name: '相邻章节' }).getByRole('link', { name: '卡片队伍' }).click()
  await expect(page).toHaveURL(/triple-triad/)
  await expect(page.locator('.board > div')).toHaveCount(9)
  await expect(page.locator('.board + figcaption')).toContainText('红牌')
  await page.goBack()
  await expect(task).toBeChecked()
  await theme(page, 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await theme(page, 'system')
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('migrates legacy save and tracks cards, GF, weapon and magic', async ({ page }) => {
  await page.addInitScript(() => {
    if (localStorage.getItem('ff8guide-v2')) return
    localStorage.setItem('ff8guide-v1', JSON.stringify({ cards: { 0: 5, 4: 9 }, tasks: { 't3-5': true, 'g0-0': true }, mode: 'full' }))
    localStorage.setItem('ff8-theme', 'dark')
  })
  await page.goto('/database/cards')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  const elnoyle = page.locator('section').filter({ has: page.getByRole('button', { name: 'Elnoyle', exact: true }) })
  await expect(elnoyle).toContainText('可精制 0 Pulse Ammo')
  await page.getByRole('button', { name: '增加 Elnoyle' }).click()
  await expect(elnoyle).toContainText('可精制 10 Pulse Ammo')
  await expect(page.getByRole('button', { name: '减少 Blitz' })).toBeDisabled()
  await page.getByLabel('路线').selectOption('fast')
  await page.reload()
  await expect(page.getByLabel('Abyss Worm 当前持有')).toHaveText('5 / 5')
  await page.getByRole('button', { name: 'Elnoyle', exact: true }).click()
  await expect(page.getByRole('dialog')).toContainText('Garden 食堂 Trepie')
  await page.keyboard.press('Escape')
  await page.goto('/guide/radio-tower')
  await expect(page.getByRole('checkbox', { name: /Siren/ })).toBeChecked()
  await page.goto('/database/gf')
  await expect(page.getByRole('checkbox', { name: 'Card 40 AP', exact: true })).toBeChecked()
  await page.goto('/database/weapons')
  const amounts = [['Adamantine', '1'], ['Dragon Fang', '4'], ['Pulse Ammo', '12'], ['Gil', '2000']]
  const materials = page.getByRole('region', { name: '狮子心材料清单' })
  for (const [name, amount] of amounts) await materials.getByRole('spinbutton', { name: new RegExp(name) }).fill(amount)
  await expect(page.getByText('材料已集齐')).toBeVisible()
  await page.goto('/database/magic')
  await expect(page.getByLabel('基础加成')).toHaveText('+48 Str')
  const slider = page.getByRole('slider')
  await slider.focus()
  await page.keyboard.press('End')
  await page.keyboard.press('ArrowRight')
  await expect(slider).toHaveValue('100')
})

test('exports, validates imports, confirms reset and reads saves offline', async ({ page, context }) => {
  await page.goto('/guide/beach')
  await page.getByRole('checkbox').first().check()
  await page.evaluate(async () => { await navigator.serviceWorker.ready })
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true)
  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('checkbox').first()).toBeChecked()
  await page.getByRole('button', { name: '设置', exact: true }).click()
  const downloadEvent = page.waitForEvent('download')
  await page.getByRole('button', { name: '导出 JSON' }).click()
  const download = await downloadEvent
  expect(download.suggestedFilename()).toBe('ff8-progress-v2.json')
  const file = page.locator('input[type=file]')
  await file.setInputFiles({ name: 'invalid.json', mimeType: 'application/json', buffer: Buffer.from('{}') })
  await expect(page.getByRole('dialog').getByRole('status')).toContainText('导入失败')
  await page.getByRole('button', { name: '重置进度' }).click()
  await page.getByRole('button', { name: '取消' }).click()
  await page.getByRole('button', { name: '重置进度' }).click()
  await page.getByRole('button', { name: '确认清除' }).click()
  await expect(page.getByRole('dialog').getByRole('status')).toContainText('已重置')
  await page.getByRole('button', { name: '关闭' }).click()
  await expect(page.getByRole('checkbox').first()).not.toBeChecked()
  await page.getByRole('button', { name: '设置', exact: true }).click()
  const path = await download.path()
  expect(path).toBeTruthy()
  await file.setInputFiles(path!)
  await expect(page.getByRole('dialog').getByRole('status')).toContainText('已导入')
  await page.getByRole('button', { name: '关闭' }).click()
  await expect(page.getByRole('checkbox').first()).toBeChecked()
})

test('integrates each chapter task once beside its walkthrough step', async ({ page }) => {
  const chapters = [
    { id: 'fire-cavern', count: 5, image: '认路 · 教室的学习电脑' },
    { id: 'beach', count: 4, image: '认怪 · Fastitocalon-F' },
    { id: 'radio-tower', count: 2, image: '认怪 · Elvoret 登场' },
    { id: 'lion-heart', count: 6, image: '对照 · Lionheart 武器图和材料表' },
  ]

  for (const { id, count, image } of chapters) {
    await page.goto(`/guide/${id}`)
    const article = page.getByRole('article')
    const tracker = article.getByRole('progressbar', { name: '本章任务完成进度' })
    const tasks = article.getByRole('checkbox')
    await expect(tasks).toHaveCount(count)
    await expect(article.getByRole('button', { name: `放大 ${image}` })).toBeAttached()
    await expect(tracker).toHaveAttribute('max', String(count))
    await tasks.first().check()
    await expect(tracker).toHaveJSProperty('value', 1)
    await page.reload()
    await expect(tasks.first()).toBeChecked()
    await expect(tracker).toHaveJSProperty('value', 1)
  }
})

test('shares AP, cards, intermediates and weapon stock across the walkthrough and catalog', async ({ page }) => {
  await page.goto('/guide/beach')
  const ability = page.getByRole('region', { name: 'Quezacotl Card AP 计划', exact: true })
  const ap = ability.getByRole('spinbutton', { name: 'Quezacotl Card 当前 AP' })
  await ap.fill('20')
  await expect(ability.getByText('再打 7 只')).toBeVisible()
  await expect(ability.getByText('再打 4 场')).toBeVisible()
  await ap.fill('22')
  await expect(ability.getByText('再打 6 只')).toBeVisible()
  await expect(ability.getByText('再打 3 场')).toBeVisible()
  await ability.getByRole('button', { name: '记录 Fastitocalon-F ×2 +6 AP' }).click()
  await expect(ap).toHaveValue('28')
  await ability.getByRole('button', { name: '撤销上次 AP 记录' }).click()
  await expect(ap).toHaveValue('22')
  await page.reload()
  await expect(ap).toHaveValue('22')
  const water = page.getByRole('region', { name: 'Water 精制流程' })
  await water.getByRole('spinbutton', { name: 'Fish Fin 持有数量' }).fill('5')
  await water.getByRole('button', { name: '记录已精制 Water 一批' }).click()
  await expect(water.getByRole('spinbutton', { name: 'Fish Fin 持有数量' })).toHaveValue('4')
  await expect(water.getByRole('spinbutton', { name: 'Water 持有数量' })).toHaveValue('20')

  await page.goto('/guide/lion-heart')
  const ammo = page.getByRole('region', { name: 'Pulse Ammo 精制流程' })
  await expect(ammo.getByText('按现有库存，还需 20 Elnoyle。')).toBeVisible()
  await ammo.getByRole('spinbutton', { name: 'Energy Crystal 持有数量' }).fill('1')
  await expect(ammo.getByText('按现有库存，还需 10 Elnoyle。')).toBeVisible()
  await ammo.getByRole('spinbutton', { name: 'Elnoyle 持有数量' }).fill('9')
  const crystalBatch = ammo.getByRole('button', { name: '记录已精制 Energy Crystal 一批' })
  await expect(crystalBatch).toBeDisabled()
  await ammo.getByRole('spinbutton', { name: 'Elnoyle 持有数量' }).fill('10')
  await crystalBatch.click()
  await expect(crystalBatch).toBeDisabled()
  await ammo.getByRole('button', { name: '记录已精制 Pulse Ammo 一批' }).click()
  await ammo.getByRole('button', { name: '记录已精制 Pulse Ammo 一批' }).click()
  await page.goto('/database/weapons')
  await expect(page.getByRole('region', { name: '狮子心材料清单' }).getByRole('spinbutton', { name: 'Pulse Ammo 持有数量' })).toHaveValue('20')
  await page.goto('/database/cards')
  await expect(page.getByLabel('Elnoyle 当前持有')).toHaveText('0 / 20')
})

test.describe('mobile touch', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  test('keeps battle AP and refined ammunition after reload', async ({ page }) => {
    await page.goto('/guide/lion-heart')
    const skill = page.getByRole('region', { name: 'Ifrit Ammo-RF AP 计划' })
    const ap = skill.getByRole('spinbutton', { name: 'Ifrit Ammo-RF 当前 AP' })
    await ap.fill('24')
    await expect(skill.getByText('再打 1 场')).toBeVisible()
    await skill.getByRole('button', { name: '记录 Fastitocalon-F ×2 +6 AP' }).tap()
    await skill.getByRole('button', { name: '确认游戏内已学会' }).tap()
    await expect(skill.getByRole('status')).toHaveText('已学会')

    const ammo = page.getByRole('region', { name: 'Pulse Ammo 精制流程' })
    const crystals = ammo.getByRole('spinbutton', { name: 'Energy Crystal 持有数量' })
    await crystals.fill('2')
    const batch = ammo.getByRole('button', { name: '记录已精制 Pulse Ammo 一批' })
    await batch.tap()
    await batch.tap()
    await page.reload()
    await expect(ap).toHaveValue('30')
    await expect(skill.getByRole('status')).toHaveText('已学会')
    await expect(crystals).toHaveValue('0')
    await expect(ammo.getByRole('spinbutton', { name: 'Pulse Ammo 持有数量' })).toHaveValue('20')

    await page.getByRole('button', { name: '放大 Ammo-RF · 弹药精制' }).tap()
    const dialog = page.getByRole('dialog')
    const close = dialog.getByRole('button', { name: '关闭' })
    const titleBox = await dialog.getByRole('heading').boundingBox()
    const closeBox = await close.boundingBox()
    expect(Math.abs(closeBox!.y - titleBox!.y)).toBeLessThan(2)
    await close.tap()
    await expect(dialog).toBeHidden()
  })
})

test('displays original image references, zooms cards and preserves text if an image fails', async ({ page }) => {
  await page.goto('/guide/beach')
  const beach = page.getByRole('button', { name: '放大 Balamb 海滩实机定位' })
  await expect(beach.locator('img')).toHaveJSProperty('complete', true)
  await expect(beach.locator('img')).toHaveAttribute('src', /^https:\/\/jegged\.com\/img\//)
  await beach.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.locator('img')).toBeVisible()
  await expect(dialog.getByRole('link', { name: '查看原站资料' })).toBeVisible()
  await dialog.getByRole('button', { name: '关闭' }).click()

  const water = page.getByRole('button', { name: '放大 I Mag-RF · 3 个 Fish Fin 精制 60 Water' })
  await water.scrollIntoViewIfNeeded()
  await expect.poll(() => water.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0)
  await water.click()
  await expect(dialog.getByRole('img', { name: /本批产出 60 Water/ })).toBeVisible()
  await expect(dialog.getByRole('link', { name: '查看原站资料' })).toHaveAttribute('href', /^https:\/\/lparchive\.org\//)
  await dialog.getByRole('button', { name: '关闭' }).click()

  await page.goto('/database/cards')
  const card = page.getByRole('button', { name: '放大 Abyss Worm 卡片' })
  await card.click()
  await expect(dialog.getByRole('img', { name: /实际 Triple Triad 卡面/ })).toBeVisible()
  await dialog.getByRole('button', { name: '关闭' }).click()

  await page.goto('/guide/fire-cavern')
  await page.getByRole('button', { name: '放大 认路 · 教室的学习电脑' }).locator('img').evaluate(img => {
    img.loading = 'eager'
    img.src = 'data:image/webp;base64,AAAA'
  })
  await expect(page.getByText('在线图片暂不可用')).toBeVisible()
  await expect(page.getByRole('heading', { name: /进入炎洞，击败 Ifrit/ })).toBeVisible()
  await expect(page.getByRole('link', { name: '认路 · 教室的学习电脑 · 图片来源 Jegged' })).toBeVisible()

  await page.goto('/guide/lion-heart')
  const material = page.getByRole('region', { name: '狮子心材料清单' })
  const thumbnail = material.getByRole('button', { name: '放大道具截图 Adamantine' })
  await thumbnail.focus()
  await page.keyboard.press('Enter')
  await expect(dialog.getByRole('img', { name: /1 张可精制成 10 个 Adamantine/ })).toBeVisible()
  await expect(dialog.getByRole('link', { name: '查看原站资料' })).toHaveAttribute('href', /^https:\/\/lparchive\.org\//)
  await page.keyboard.press('Escape')
  await expect(thumbnail).toBeFocused()
  const ammoMenu = page.getByRole('button', { name: '放大 Ammo-RF · 弹药精制' })
  await ammoMenu.scrollIntoViewIfNeeded()
  await expect.poll(() => ammoMenu.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0)
  await ammoMenu.click()
  await expect(dialog.getByRole('img', { name: /顶部写着弹药精制/ })).toBeVisible()
  await expect(dialog.getByRole('link', { name: '查看原站资料' })).toHaveAttribute('href', /bilibili\.com\/video\/BV12MXMBeEf5\/\?t=18620$/)
  await dialog.getByRole('button', { name: '关闭' }).click()

  const remodel = page.getByRole('button', { name: '放大 Balamb 武器店 · Lion Heart 改造菜单' })
  await remodel.scrollIntoViewIfNeeded()
  await expect.poll(() => remodel.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0)
  await remodel.click()
  await expect(dialog.getByRole('img', { name: /售价 2000 Gil/ })).toBeVisible()
  await dialog.getByRole('button', { name: '关闭' }).click()

  await page.goto('/guide/first-cards')
  await page.getByText('Hexadragon、Imp、Cockatrice、Tonberry 的精制步骤', { exact: true }).click()
  const artRegions = new Set<string>()
  for (const item of ['North Wind', 'Dynamo Stone', 'Red Fang', 'Cockatrice Pinion', 'Mesmerize Blade']) {
    if (item === 'Mesmerize Blade') await page.goto('/guide/second-cards')
    const thumbnail = page.locator('.recipe-line').getByRole('button', { name: '放大原创道具示意图 ' + item }).first()
    await thumbnail.click()
    const art = dialog.getByRole('img', { name: new RegExp(item + ' 原创示意图') })
    await expect.poll(() => art.evaluate(img => img.naturalWidth)).toBeGreaterThan(0)
    await expect(dialog.getByText('原创示意图', { exact: true })).toBeVisible()
    artRegions.add(await art.evaluate(img => img.style.transform))
    if (item === 'North Wind') await dialog.screenshot({ path: test.info().outputPath('north-wind-art.png') })
    await dialog.getByRole('button', { name: '关闭' }).click()
  }
  expect(artRegions.size).toBe(5)

  await page.goto('/guide/first-cards')
  const guard = page.getByRole('button', { name: '放大 Garden 门卫 · 挑战卡片' })
  await guard.scrollIntoViewIfNeeded()
  await expect(guard.locator('img')).toHaveJSProperty('complete', true)
  await guard.click()
  await expect(dialog.getByRole('img', { name: /门卫接待台/ })).toBeVisible()
  await expect(dialog.getByRole('link', { name: '查看原站资料' })).toHaveAttribute('href', /steamcommunity\.com\/sharedfiles/)
  await dialog.getByRole('button', { name: '关闭' }).click()

  const gasStation = page.getByRole('region', { name: '镇口加油站刷主力卡' })
  await expect(gasStation.getByRole('img', { name: /黄色 Gas Station 招牌/ })).toBeVisible()
  await expect(gasStation).toContainText('租车点前找女孩')
  const station = page.getByRole('region', { name: '车站找卡片女王看交易规则' })
  await expect(station.getByRole('img', { name: /火车站台阶旁穿红色上衣的卡片女王/ })).toBeVisible()
  await station.getByRole('link', { name: '查看 All 交易规则的操作' }).click()
  await expect(page).toHaveURL(/\/guide\/triple-triad$/)
  await page.getByRole('link', { name: '查看两处实机位置' }).click()
  await expect(page).toHaveURL(/\/guide\/first-cards$/)
})

test('shows illustrated reference rows and preserves original thumbnail ratios on small phones', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  const cases = [
    { path: '/guide/fire-cavern', selector: 'table .thumbnail img', count: 5 },
    { path: '/guide/triple-triad', selector: 'table .thumbnail img', count: 8 },
    { path: '/guide/radio-tower', selector: 'table .thumbnail img', count: 6 },
    { path: '/guide/beach', selector: 'table .thumbnail img', count: 3 },
    { path: '/guide/beach', selector: '.encounter-list .thumbnail img', count: 4 },
    { path: '/guide/routes', selector: 'table .thumbnail img', count: 3 },
    { path: '/guide/diablos', selector: 'table .thumbnail img', count: 1 },
    { path: '/guide/first-cards', selector: '.stock-row .thumbnail[data-kind="card"] img', count: 7 },
    { path: '/guide/first-cards', selector: '.prose > .quantity-panel .recipe-line .thumbnail[data-kind="card"] img', count: 3 },
    { path: '/database/weapons', selector: '.stock-row .thumbnail[data-kind="item-scene"] img', count: 3 },
    { path: '/database/cards', selector: '.catalog-card .image-button img', count: 20 },
  ]
  for (const { path, selector, count } of cases) {
    if (new URL(page.url(), 'http://127.0.0.1').pathname !== path) await page.goto(path)
    const images = page.locator(selector)
    await expect(images, path).toHaveCount(count)
    await images.evaluateAll(elements => {
      for (const img of elements) (img as HTMLImageElement).loading = 'eager'
    })
    await expect.poll(() => images.evaluateAll(elements => elements.every(element => {
      const img = element as HTMLImageElement
      const { width, height } = img.getBoundingClientRect()
      return img.naturalWidth > 0 && height > 0 &&
        Math.abs(width / height - img.naturalWidth / img.naturalHeight) < .03
    })), path).toBe(true)
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(320)
  }

  await page.goto('/guide/triple-triad')
  const card = page.getByRole('table').getByRole('link', { name: /Ifrit · 实图来源/ })
  const image = card.locator('img')
  await image.scrollIntoViewIfNeeded()
  const box = await image.boundingBox()
  expect(box!.height).toBeGreaterThan(box!.width)
  await image.evaluate(img => {
    img.loading = 'eager'
    img.src = 'data:image/webp;base64,AAAA'
  })
  await expect(card).toBeHidden()
  await expect(page.getByRole('cell', { name: 'Ifrit', exact: true })).toBeVisible()
})

const viewports = [[320, 568], [375, 812], [390, 844], [430, 932], [768, 1024], [1024, 768], [1440, 900]]
for (const [width, height] of viewports) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test.describe(`${width} ${colorScheme}`, () => {
      test.use({ viewport: { width, height }, colorScheme, hasTouch: width < 768 })
      test('responsive screenshots and layout', async ({ page }, info) => {
        const routes = [['home', '/'], ['beach', '/guide/beach'], ['progress', '/progress'], ['cards', '/database/cards']]
        if (width === 390) routes.push(...chapters.filter(chapter => chapter.id !== 'beach').map(chapter => [chapter.id, `/guide/${chapter.id}`]))
        for (const [name, route] of routes) {
          await page.goto(route)
          await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
          await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme)
          await page.evaluate(async () => {
            await document.fonts.ready
            for (const img of document.images) img.loading = 'eager'
            await Promise.all([...document.images].map(img => img.decode().catch(() => {})))
          })
          const layout = await page.evaluate(() => {
            const row = document.querySelector('.task-item')
            const check = row?.querySelector('input')?.getBoundingClientRect()
            const rect = row?.getBoundingClientRect()
            return {
              overflow: document.documentElement.scrollWidth - window.innerWidth,
              checkWidth: check?.width ?? 22,
              center: check && rect ? Math.abs(check.y + check.height / 2 - rect.y - rect.height / 2) : 0,
              broken: [...document.images].filter(img => img.complete && !img.naturalWidth).length,
            }
          })
          expect(layout.overflow, route).toBeLessThanOrEqual(0)
          expect(layout.checkWidth, route).toBe(22)
          expect(layout.center, route).toBeLessThan(2)
          expect(layout.broken, route).toBe(0)
          const fullPage = width === 390
          await page.screenshot({
            path: info.outputPath(`${name}.png`),
            animations: 'disabled',
            fullPage,
            // Anchor the mobile navigation to the page edge in long screenshots.
            style: fullPage ? 'body { position: relative } .sidebar { position: absolute }' : undefined,
          })
        }
      })
    })
  }
}
