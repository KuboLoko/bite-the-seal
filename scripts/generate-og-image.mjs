// One-off script: build a real 1200x630 social share card from the
// stage photo, matching the Hero. Run manually with:
//   node scripts/generate-og-image.mjs
import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const input = path.join(root, '..', 'Images', 'WhatsApp Image 2026-07-30 at 07.50.40.jpeg')
const output = path.join(root, '..', 'public', 'og-image.jpg')

const overlay = Buffer.from(`
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="scrim" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#14100c" stop-opacity="0.92"/>
        <stop offset="45%" stop-color="#14100c" stop-opacity="0.35"/>
        <stop offset="70%" stop-color="#14100c" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#scrim)"/>
    <text x="70" y="500" font-family="Georgia, serif" font-size="64" fill="#f4ecdf">Bite the Seal</text>
    <text x="72" y="545" font-family="Arial, sans-serif" font-size="26" letter-spacing="1" fill="#cabda9">Dupla acústica · Portugal</text>
  </svg>
`)

const info = await sharp(input)
  .resize({ width: 1200, height: 630, fit: 'cover', position: sharp.strategy.attention })
  .composite([{ input: overlay }])
  .jpeg({ quality: 82 })
  .toFile(output)

console.log('og-image.jpg', info.width, info.height, `${Math.round(info.size / 1024)}kb`)
