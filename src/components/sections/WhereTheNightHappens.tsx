import { useCopy } from '@/i18n/useLocale'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'

export function WhereTheNightHappens() {
  const copy = useCopy()

  return (
    <section id="venues" className="bg-void py-28 sm:py-36">
      <Container>
        <SectionHeading eyebrow={copy.venues.eyebrow} title={copy.venues.title} lede={copy.venues.lede} />

        <div className="mt-16 grid gap-x-12 gap-y-14 sm:grid-cols-2 sm:[&>*:nth-child(even)]:mt-14">
          {copy.venues.items.map((venue, index) => (
            <Reveal key={venue.id} delay={(index % 2) * 0.08}>
              <span aria-hidden className="mb-5 block h-px w-10 bg-brass-dim" />
              <p className="font-display text-2xl text-ink">{venue.title}</p>
              <p className="mt-3 max-w-sm text-ink-muted">{venue.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
