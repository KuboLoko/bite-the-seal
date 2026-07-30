import type { SiteEvent } from '@/types/events'

const toTimestamp = (event: SiteEvent) => new Date(`${event.date}T${event.time ?? '00:00'}`).getTime()

export function getPublicEvents(events: SiteEvent[]): SiteEvent[] {
  return events.filter((event) => event.isPublic)
}

export function getUpcomingEvents(events: SiteEvent[], now: Date = new Date()): SiteEvent[] {
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  return getPublicEvents(events)
    .filter((event) => toTimestamp(event) >= startOfToday)
    .sort((a, b) => toTimestamp(a) - toTimestamp(b))
}

export function getPastEvents(events: SiteEvent[], now: Date = new Date()): SiteEvent[] {
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  return getPublicEvents(events)
    .filter((event) => toTimestamp(event) < startOfToday)
    .sort((a, b) => toTimestamp(b) - toTimestamp(a))
}

export function formatEventDate(isoDate: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short', year: 'numeric' }).format(
    new Date(`${isoDate}T00:00:00`),
  )
}
