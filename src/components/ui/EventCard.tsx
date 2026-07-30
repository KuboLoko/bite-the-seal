import type { SiteEvent } from '@/types/events'
import type { Copy } from '@/i18n/types'
import { formatEventDate } from '@/lib/events'
import { Badge } from '@/components/ui/Badge'
import { Reveal } from '@/components/ui/Reveal'

function scheduleLine(event: SiteEvent, copy: Copy['events']): string {
  if (event.type === 'jam_session') {
    return event.sessionWindow ? `${event.sessionWindow} · ${copy.jamSessionLine}` : copy.jamSessionLine
  }
  if (event.type === 'private_event') {
    return copy.privateEventLabel
  }
  return event.time ?? copy.timeUnconfirmed
}

export function EventCard({
  event,
  copy,
  index = 0,
}: {
  event: SiteEvent
  copy: Copy['events']
  index?: number
}) {
  return (
    <Reveal delay={(index % 4) * 0.06}>
      <article className="flex flex-col gap-4 rounded-2xl border border-line bg-surface/60 p-7 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge>{copy.typeLabels[event.type]}</Badge>
            <span className="text-sm text-ink-faint">{formatEventDate(event.date, copy.dateLocale)}</span>
          </div>
          <p className="mt-3 font-display text-xl text-ink">{event.title ?? event.venue}</p>
          <p className="mt-1 text-sm text-ink-muted">
            {event.venue}
            {event.city ? ` · ${event.city}` : ''}
          </p>
          {event.note && <p className="mt-2 max-w-md text-sm text-ink-faint">{event.note}</p>}
        </div>

        <div className="shrink-0 sm:text-right">
          <p className="text-sm text-brass-bright">{scheduleLine(event, copy)}</p>
          {event.ticketUrl && (
            <a
              href={event.ticketUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-sm text-ink-muted underline decoration-brass-dim underline-offset-4 transition-colors hover:text-brass-bright"
            >
              {copy.ticketsLabel}
            </a>
          )}
        </div>
      </article>
    </Reveal>
  )
}
