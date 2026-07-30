import { useCopy } from '@/i18n/useLocale'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'

export function MusicalUniverse() {
  const copy = useCopy()

  return (
    <section id="music" className="bg-stage py-28 sm:py-36">
      <Container>
        <SectionHeading eyebrow={copy.music.eyebrow} title={copy.music.title} lede={copy.music.intro} />

        <div className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {copy.music.clusters.map((cluster, index) => (
            <Reveal key={cluster.id} delay={index * 0.08} className="border-t border-line pt-6">
              <p className="font-display text-xl text-ink">{cluster.title}</p>
              <p className="mt-2 text-ink-muted">{cluster.description}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-16 max-w-xl border-l-2 border-brass pl-6">
          <p className="font-display text-xl italic leading-relaxed text-ink">{copy.music.originalNote}</p>
        </Reveal>
      </Container>
    </section>
  )
}
