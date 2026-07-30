import { useCopy } from '@/i18n/useLocale'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'

export function Difference() {
  const copy = useCopy()

  return (
    <section id="live" className="bg-stage py-28 sm:py-36">
      <Container>
        <SectionHeading eyebrow={copy.difference.eyebrow} title={copy.difference.title} lede={copy.difference.lede} />

        <ol className="mt-16 divide-y divide-line border-y border-line">
          {copy.difference.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06} as="li">
              <div className="grid gap-3 py-9 sm:grid-cols-[auto_1fr] sm:items-baseline sm:gap-10">
                <span className="font-display text-lg text-brass-dim">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="font-display text-2xl text-ink">{item.title}</p>
                  <p className="mt-2 max-w-2xl text-ink-muted">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
