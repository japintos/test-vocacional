import sharp from 'sharp'
import { readdir } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dir = path.join(__dirname, '../src/assets/images')

const files = (await readdir(dir)).filter((f) => f.endsWith('.png'))

for (const file of files) {
  const input = path.join(dir, file)
  const base = file.replace(/\.png$/i, '')
  const output = path.join(dir, `${base}.webp`)

  const info = await sharp(input)
    .resize(1280, null, { withoutEnlargement: true, fit: 'inside' })
    .webp({ quality: 82, effort: 4 })
    .toFile(output)

  console.log(`${file} → ${base}.webp (${Math.round(info.size / 1024)} KB)`)
}

console.log('Done.')
