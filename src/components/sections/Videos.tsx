import { videos } from '@/data/videos'
import { useCopy } from '@/i18n/useLocale'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EmptyState } from '@/components/ui/EmptyState'
import { Reveal } from '@/components/ui/Reveal'

export function Videos() {
  const copy = useCopy()

  return (
    <section id="videos" className="bg-stage py-28 sm:py-36">
      <Container>
        <SectionHeading eyebrow={copy.videos.eyebrow} title={copy.videos.title} />

        <div className="mt-16">
          {videos.length === 0 ? (
            <EmptyState title={copy.videos.emptyTitle} description={copy.videos.emptyDescription} />
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((video, index) => (
                <Reveal key={video.id} delay={(index % 3) * 0.06}>
                  <a
                    href={video.embedUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group block overflow-hidden rounded-xl border border-line bg-surface/60"
                  >
                    <img
                      src={video.thumbnail}
                      alt=""
                      loading="lazy"
                      className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="p-5">
                      <p className="text-lg text-ink">{video.title}</p>
                      <p className="mt-1 text-sm text-ink-faint">{video.description}</p>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
