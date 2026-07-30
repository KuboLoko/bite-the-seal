import { contact, socials } from '@/data/contact'
import { useCopy } from '@/i18n/useLocale'
import { Container } from '@/components/ui/Container'

export function Footer() {
  const year = new Date().getFullYear()
  const copy = useCopy()

  return (
    <footer className="border-t border-line/60 bg-stage">
      <Container className="grid gap-12 py-16 sm:grid-cols-3">
        <div>
          <p className="font-display text-xl text-ink">Bite the Seal</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-faint">{copy.footer.tagline}</p>
        </div>

        <nav aria-label={copy.footer.navLabel} className="flex flex-col gap-2.5">
          {copy.nav.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-muted transition-colors hover:text-brass-bright"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-2.5 text-sm">
          <a href={`tel:${contact.phone}`} className="text-ink-muted transition-colors hover:text-brass-bright">
            {contact.phoneDisplay}
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="text-ink-muted transition-colors hover:text-brass-bright"
          >
            {contact.email}
          </a>
          {socials.map((social) => (
            <a
              key={social.url}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="text-ink-muted transition-colors hover:text-brass-bright"
            >
              {social.label}
            </a>
          ))}
        </div>
      </Container>

      <Container className="flex flex-col-reverse gap-3 border-t border-line/60 py-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Bite the Seal</p>
        <p>Portugal</p>
      </Container>
    </footer>
  )
}
