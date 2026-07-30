import { useRef, useState } from 'react'
import { galleryImages } from '@/data/gallery'
import { useCopy } from '@/i18n/useLocale'
import { publicUrl } from '@/lib/publicUrl'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EmptyState } from '@/components/ui/EmptyState'
import { Reveal } from '@/components/ui/Reveal'
import { Lightbox } from '@/components/ui/Lightbox'

export function Gallery() {
  const copy = useCopy()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([])

  const resolvedImages = galleryImages.map((image) => ({ ...image, src: publicUrl(image.src) }))

  function close() {
    const restoreIndex = openIndex
    setOpenIndex(null)
    if (restoreIndex !== null) triggerRefs.current[restoreIndex]?.focus()
  }

  return (
    <section id="gallery" className="bg-void py-28 sm:py-36">
      <Container>
        <SectionHeading eyebrow={copy.gallery.eyebrow} title={copy.gallery.title} />

        <div className="mt-16">
          {resolvedImages.length === 0 ? (
            <EmptyState title={copy.gallery.emptyTitle} description={copy.gallery.emptyDescription} />
          ) : (
            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
              {resolvedImages.map((image, index) => (
                <Reveal key={image.id} delay={(index % 3) * 0.06}>
                  <button
                    type="button"
                    ref={(el) => {
                      triggerRefs.current[index] = el
                    }}
                    onClick={() => setOpenIndex(index)}
                    className="block w-full cursor-zoom-in rounded-xl transition-opacity hover:opacity-90"
                  >
                    <img
                      src={image.src}
                      alt={copy.gallery.alts[image.id] ?? ''}
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full rounded-xl object-cover"
                    />
                  </button>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Container>

      <Lightbox
        images={resolvedImages}
        alts={copy.gallery.alts}
        index={openIndex}
        onClose={close}
        onNavigate={setOpenIndex}
        copy={copy.gallery}
      />
    </section>
  )
}
