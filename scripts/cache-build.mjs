import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'

const files = (await readdir('dist', { recursive: true, withFileTypes: true }))
  .filter(file => file.isFile() && file.name !== 'sw.js')
  .map(file => `${file.parentPath}/${file.name}`)
  .sort()
const worker = await readFile('public/sw.js', 'utf8')
const hash = createHash('sha256').update(worker)
for (const file of files) hash.update(await readFile(file))
const resources = files.map(file => file === 'dist/index.html' ? '/' : file.slice(4))
await writeFile('dist/sw.js', worker
  .replace('__GUIDE_VERSION__', `ff8guide-${hash.digest('hex').slice(0, 20)}`)
  .replace('__GUIDE_RESOURCES__', JSON.stringify(resources)))
