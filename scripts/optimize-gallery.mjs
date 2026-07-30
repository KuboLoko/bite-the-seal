// One-off script: convert the raw drop-in photos into optimized WebP files
// in public/gallery. Not part of the build; run manually with:
//   node scripts/optimize-gallery.mjs
import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const srcDir = path.join(root, '..', 'Images')
const outDir = path.join(root, '..', 'public', 'gallery')

// Gallery grid images (capped at 1400px wide).
const files = [
  ['WhatsApp Image 2026-07-30 at 07.50.35.jpeg', 'duo-lago-poente.webp'],
  ['WhatsApp Image 2026-07-30 at 07.50.36.jpeg', 'barras-cajon-lago.webp'],
  ['WhatsApp Image 2026-07-30 at 07.50.385.jpeg', 'jamie-ensaio-casa.webp'],
  ['WhatsApp Image 2026-07-30 at 07.50.41.jpeg', 'duo-palco-noite.webp'],
  ['WhatsApp Image 2026-07-30 at 07.50.42.jpeg', 'jamie-estudio-casa.webp'],
  ['WhatsApp Image 2026-07-30 at 07.50.45.jpeg', 'jamie-barras-bastidores.webp'],
  ['WhatsApp Image 2026-07-30 at 07.50.46.jpeg', 'instrumentos-calcada.webp'],
]

for (const [src, out] of files) {
  const input = path.join(srcDir, src)
  const output = path.join(outDir, out)
  const info = await sharp(input)
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(output)
  console.log(out, info.width, info.height, `${Math.round(info.size / 1024)}kb`)
}

// Hero background: wider crop, higher quality (this is the LCP element).
const heroInfo = await sharp(path.join(srcDir, 'WhatsApp Image 2026-07-30 at 07.50.40.jpeg'))
  .resize({ width: 1920, withoutEnlargement: true })
  .webp({ quality: 76 })
  .toFile(path.join(outDir, 'hero-duo-palco-bateria.webp'))
console.log('hero-duo-palco-bateria.webp', heroInfo.width, heroInfo.height, `${Math.round(heroInfo.size / 1024)}kb`)
