import type { GalleryImage } from '@/types/content'

/**
 * Single source of truth for the photo gallery. Files live in
 * public/gallery (converted from the client's raw drops via
 * scripts/optimize-gallery.mjs). Add new entries here as more
 * photography comes in, plus a matching alt text under `gallery.alts`
 * in both src/i18n/pt.ts and src/i18n/en.ts (keyed by id).
 *
 * The stage shot (hero-duo-palco-bateria.webp) is used in the Hero
 * only, so it isn't repeated here.
 */
export const galleryImages: GalleryImage[] = [
  {
    id: 'duo-lago-poente',
    src: '/gallery/duo-lago-poente.webp',
    orientation: 'portrait',
    width: 1400,
    height: 1867,
  },
  {
    id: 'barras-cajon-lago',
    src: '/gallery/barras-cajon-lago.webp',
    orientation: 'portrait',
    width: 1152,
    height: 2048,
  },
  {
    id: 'jamie-barras-bastidores',
    src: '/gallery/jamie-barras-bastidores.webp',
    orientation: 'portrait',
    width: 1400,
    height: 1401,
  },
  {
    id: 'jamie-ensaio-casa',
    src: '/gallery/jamie-ensaio-casa.webp',
    orientation: 'portrait',
    width: 902,
    height: 1600,
  },
  {
    id: 'duo-palco-noite',
    src: '/gallery/duo-palco-noite.webp',
    orientation: 'portrait',
    width: 1400,
    height: 1400,
  },
  {
    id: 'instrumentos-calcada',
    src: '/gallery/instrumentos-calcada.webp',
    orientation: 'portrait',
    width: 1200,
    height: 1600,
  },
  {
    id: 'jamie-estudio-casa',
    src: '/gallery/jamie-estudio-casa.webp',
    orientation: 'portrait',
    width: 902,
    height: 1600,
  },
]
