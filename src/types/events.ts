/**
 * Event data model for Bite the Seal.
 *
 * Jam Sessions and Concerts are deliberately not symmetrical: a jam session
 * often has no fixed performance slot, only a session window, while a
 * concert usually has a defined start time. `time` stays optional so the
 * UI never fabricates a precision that doesn't exist.
 */
export type EventType = 'jam_session' | 'concert' | 'festival' | 'private_event'

export interface SiteEvent {
  id: string
  type: EventType
  /** Concert/festival title or session name. Venue name is used when omitted. */
  title?: string
  venue: string
  city?: string
  /** ISO date, e.g. "2026-09-12" */
  date: string
  /** Defined start time, e.g. "22:00". Omit for jam sessions without a fixed slot. */
  time?: string
  /** Session window for jam sessions, e.g. "21:00 – 01:00". */
  sessionWindow?: string
  /** Short, factual context line. Never promotional filler. */
  note?: string
  ticketUrl?: string
  /** Private events default to hidden; flip only when the client wants it public. */
  isPublic: boolean
}
