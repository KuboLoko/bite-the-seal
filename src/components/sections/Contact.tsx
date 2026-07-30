import { contact, socials } from '@/data/contact'
import { useCopy } from '@/i18n/useLocale'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'

export function Contact() {
  const copy = useCopy()
  const instagram = socials.find((s) => s.platform === 'instagram')

  return (
    <section id="contact" className="bg-stage py-28 sm:py-36">
      <Container>
        <div className="grid gap-14 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <div>
            <Reveal>
              <p className="mb-6 text-sm font-medium tracking-[0.18em] text-brass uppercase">{copy.contact.eyebrow}</p>
              <h2 className="max-w-lg text-4xl leading-[1.08] text-ink sm:text-5xl">{copy.contact.title}</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">{copy.contact.lede}</p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="flex flex-col gap-6">
            <a
              href={`tel:${contact.phone}`}
              className="group flex items-baseline justify-between border-b border-line pb-4 transition-colors hover:border-brass"
            >
              <span className="text-sm text-ink-faint">{copy.contact.phoneLabel}</span>
              <span className="font-display text-xl text-ink group-hover:text-brass-bright">
                {contact.phoneDisplay}
              </span>
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="group flex items-baseline justify-between border-b border-line pb-4 transition-colors hover:border-brass"
            >
              <span className="text-sm text-ink-faint">{copy.contact.emailLabel}</span>
              <span className="font-display text-xl text-ink group-hover:text-brass-bright">
                {contact.email}
              </span>
            </a>

            {instagram && (
              <a
                href={instagram.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-baseline justify-between border-b border-line pb-4 transition-colors hover:border-brass"
              >
                <span className="text-sm text-ink-faint">{copy.contact.instagramLabel}</span>
                <span className="font-display text-xl text-ink group-hover:text-brass-bright">
                  {instagram.label}
                </span>
              </a>
            )}

            <p className="text-sm text-ink-faint">{copy.contact.note}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
