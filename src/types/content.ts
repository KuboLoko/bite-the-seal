export type SocialPlatform = 'instagram'

export interface SocialLink {
  platform: SocialPlatform
  label: string
  url: string
}

export interface ContactInfo {
  phone: string
  phoneDisplay: string
  email: string
}

export interface GalleryImage {
  id: string
  src: string
  orientation: 'portrait' | 'landscape'
  /** Intrinsic pixel size, used to set width/height and avoid layout shift. */
  width: number
  height: number
}

export interface VideoItem {
  id: string
  title: string
  description: string
  embedUrl: string
  thumbnail: string
}
