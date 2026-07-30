import { useCopy } from '@/i18n/useLocale'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'

export function About() {
  const copy = useCopy()

  return (
    <section id="about" className="bg-void py-28 sm:py-36">
      <Container>
        <div className="grid gap-16 md:grid-cols-[1.15fr_0.85fr] md:gap-20">
          <div className="max-w-xl">
            <Reveal>
              <p className="mb-6 text-sm font-medium tracking-[0.18em] text-brass uppercase">{copy.about.eyebrow}</p>
            </Reveal>

            <Reveal>
              <h2 className="font-display text-3xl leading-snug font-normal text-ink sm:text-4xl">
                {copy.about.lead}
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="mt-8 space-y-5 text-lg leading-relaxed text-ink-muted">
              {copy.about.paragraphs.map((paragraph, index) => (
                <p key={index} className={index === copy.about.paragraphs.length - 1 ? 'text-ink' : undefined}>
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.12} className="self-start">
            <div className="rounded-2xl border border-line bg-surface/60 p-8 sm:p-10">
              <div className="border-b border-line pb-8">
                <p className="font-display text-2xl italic text-ink">{copy.about.jamieLabel}</p>
                <p className="mt-2 text-sm text-ink-faint">{copy.about.jamieDesc}</p>
              </div>
              <div className="pt-8">
                <p className="font-display text-2xl text-ink">{copy.about.barrasLabel}</p>
                <p className="mt-2 text-sm text-ink-faint">{copy.about.barrasDesc}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
