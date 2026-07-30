import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCopy, useLocale } from '@/i18n/useLocale'
import { locales } from '@/types/locale'
import { Container } from '@/components/ui/Container'

const localeLabel: Record<(typeof locales)[number], string> = { pt: 'PT', en: 'EN' }
const localePath: Record<(typeof locales)[number], string> = { pt: '/', en: '/en' }

function LanguageSwitch({ label }: { label: string }) {
  const locale = useLocale()

  return (
    <div aria-label={label} className="flex items-center gap-1 text-sm">
      {locales.map((l, index) => (
        <span key={l} className="flex items-center gap-1">
          {index > 0 && <span className="text-ink-faint">/</span>}
          {l === locale ? (
            <span className="text-brass-bright" aria-current="true">
              {localeLabel[l]}
            </span>
          ) : (
            <Link to={localePath[l]} className="text-ink-muted transition-colors hover:text-brass-bright">
              {localeLabel[l]}
            </Link>
          )}
        </span>
      ))}
    </div>
  )
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const copy = useCopy()

  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-void/85 backdrop-blur-md">
      <Container className="flex items-center justify-between py-5">
        <a href="#top" className="font-display text-lg text-ink">
          Bite the Seal
        </a>

        <nav aria-label={copy.nav.mainNavLabel} className="hidden items-center gap-9 md:flex">
          {copy.nav.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-muted transition-colors hover:text-brass-bright"
            >
              {item.label}
            </a>
          ))}
          <LanguageSwitch label={copy.nav.languageSwitchLabel} />
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <LanguageSwitch label={copy.nav.languageSwitchLabel} />
          <button
            type="button"
            className="flex flex-col gap-1.5 p-2"
            aria-label={isOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
          >
            <span
              className={`h-px w-6 bg-ink transition-transform ${isOpen ? 'translate-y-[3.5px] rotate-45' : ''}`}
            />
            <span
              className={`h-px w-6 bg-ink transition-transform ${isOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            aria-label={copy.nav.mobileNavLabel}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-line/60 bg-void md:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {copy.nav.items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-2 py-3 text-base text-ink-muted transition-colors hover:text-brass-bright"
                >
                  {item.label}
                </a>
              ))}
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
