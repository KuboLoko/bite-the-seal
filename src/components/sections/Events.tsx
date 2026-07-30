import { events } from '@/data/events'
import { socials } from '@/data/contact'
import { getPastEvents, getUpcomingEvents } from '@/lib/events'
import { useCopy } from '@/i18n/useLocale'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EmptyState } from '@/components/ui/EmptyState'
import { EventCard } from '@/components/ui/EventCard'
import { Button } from '@/components/ui/Button'

export function Events() {
  const copy = useCopy()
  const upcoming = getUpcomingEvents(events)
  const past = getPastEvents(events)
  const instagram = socials.find((s) => s.platform === 'instagram')

  return (
    <section id="shows" className="bg-void py-28 sm:py-36">
      <Container>
        <SectionHeading eyebrow={copy.events.eyebrow} title={copy.events.title} lede={copy.events.lede} />

        <div className="mt-16 flex flex-col gap-5">
          {upcoming.length === 0 ? (
            <EmptyState
              title={copy.events.emptyTitle}
              description={copy.events.emptyDescription}
              action={
                <div className="flex flex-wrap gap-4">
                  {instagram && (
                    <Button href={instagram.url} variant="secondary" target="_blank" rel="noreferrer">
                      {copy.events.ctaInstagram}
                    </Button>
                  )}
                  <Button href="#contact" variant="secondary">
                    {copy.events.ctaPrivate}
                  </Button>
                </div>
              }
            />
          ) : (
            upcoming.map((event, index) => (
              <EventCard key={event.id} event={event} copy={copy.events} index={index} />
            ))
          )}
        </div>

        {past.length > 0 && (
          <details className="mt-14 border-t border-line pt-8">
            <summary className="cursor-pointer text-sm font-medium tracking-[0.1em] text-ink-muted uppercase transition-colors hover:text-brass-bright">
              {copy.events.pastLabel}
            </summary>
            <div className="mt-8 flex flex-col gap-5">
              {past.map((event, index) => (
                <EventCard key={event.id} event={event} copy={copy.events} index={index} />
              ))}
            </div>
          </details>
        )}
      </Container>
    </section>
  )
}
