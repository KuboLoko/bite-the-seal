import type { EventType } from '@/types/events'

export interface CopyDifferentiator {
  id: string
  title: string
  description: string
}

export interface CopyVenue {
  id: string
  title: string
  description: string
}

export interface CopyMoodCluster {
  id: string
  title: string
  description: string
}

export interface Copy {
  meta: {
    title: string
    description: string
    ogDescription: string
  }
  nav: {
    items: { label: string; href: string }[]
    mainNavLabel: string
    mobileNavLabel: string
    openMenu: string
    closeMenu: string
    languageSwitchLabel: string
  }
  hero: {
    eyebrow: string
    headline: string
    sub: string
    ctaPrimary: string
    ctaSecondary: string
    imageAlt: string
  }
  about: {
    eyebrow: string
    lead: string
    paragraphs: string[]
    jamieLabel: string
    jamieDesc: string
    barrasLabel: string
    barrasDesc: string
  }
  difference: {
    eyebrow: string
    title: string
    lede: string
    items: CopyDifferentiator[]
  }
  venues: {
    eyebrow: string
    title: string
    lede: string
    items: CopyVenue[]
  }
  gallery: {
    eyebrow: string
    title: string
    emptyTitle: string
    emptyDescription: string
    alts: Record<string, string>
    closeLabel: string
    prevLabel: string
    nextLabel: string
    counterLabel: (current: number, total: number) => string
  }
  videos: {
    eyebrow: string
    title: string
    emptyTitle: string
    emptyDescription: string
  }
  music: {
    eyebrow: string
    title: string
    intro: string
    clusters: CopyMoodCluster[]
    originalNote: string
  }
  events: {
    eyebrow: string
    title: string
    lede: string
    emptyTitle: string
    emptyDescription: string
    ctaInstagram: string
    ctaPrivate: string
    pastLabel: string
    typeLabels: Record<EventType, string>
    ticketsLabel: string
    timeUnconfirmed: string
    jamSessionLine: string
    privateEventLabel: string
    dateLocale: string
  }
  contact: {
    eyebrow: string
    title: string
    lede: string
    phoneLabel: string
    emailLabel: string
    instagramLabel: string
    note: string
  }
  footer: {
    tagline: string
    navLabel: string
  }
}
