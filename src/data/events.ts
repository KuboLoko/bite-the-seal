import type { SiteEvent } from '@/types/events'

/**
 * Single source of truth for all events. The Events section derives
 * upcoming/past ordering and empty states entirely from this list. See
 * src/lib/events.ts. Add real dates here; nothing else needs to change.
 *
 * Example shape (copy this to add a real event, then delete the comment):
 *
 * {
 *   id: 'concert-2026-09-12',
 *   type: 'concert',
 *   title: 'Noite de verão',
 *   venue: 'Casa da Música',
 *   city: 'Porto',
 *   date: '2026-09-12',
 *   time: '22:00',
 *   isPublic: true,
 * },
 */
export const events: SiteEvent[] = []
