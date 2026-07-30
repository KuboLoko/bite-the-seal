import { galleryImages } from '@/data/gallery'
import { useCopy } from '@/i18n/useLocale'
import { publicUrl } from '@/lib/publicUrl'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EmptyState } from '@/components/ui/EmptyState'
import { Reveal } from '@/components/ui/Reveal'

export function Gallery() {
  const copy = useCopy()

  return (
    <section id="gallery" className="bg-void py-28 sm:py-36">
      <Container>
        <SectionHeading eyebrow={copy.gallery.eyebrow} title={copy.gallery.title} />

        <div className="mt-16">
          {galleryImages.length === 0 ? (
            <EmptyState title={copy.gallery.emptyTitle} description={copy.gallery.emptyDescription} />
          ) : (
            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
              {galleryImages.map((image, index) => (
                <Reveal key={image.id} delay={(index % 3) * 0.06}>
                  <img
                    src={publicUrl(image.src)}
                    alt={copy.gallery.alts[image.id] ?? ''}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-xl object-cover"
                  />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
