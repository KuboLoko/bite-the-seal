import { motion, useReducedMotion } from 'framer-motion'
import { useCopy } from '@/i18n/useLocale'
import { publicUrl } from '@/lib/publicUrl'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'

export function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const copy = useCopy()

  return (
    <section id="top" className="relative flex min-h-[94vh] items-center overflow-hidden bg-void pt-24">
      <img
        src={publicUrl('/gallery/hero-duo-palco-bateria.webp')}
        alt={copy.hero.imageAlt}
        width={1200}
        height={1600}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[68%_30%] sm:object-[72%_25%]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(20,16,12,0.97) 0%, rgba(20,16,12,0.88) 32%, rgba(20,16,12,0.45) 58%, rgba(20,16,12,0.35) 100%), linear-gradient(0deg, rgba(20,16,12,0.9) 0%, rgba(20,16,12,0.15) 35%, rgba(20,16,12,0.15) 70%, rgba(20,16,12,0.55) 100%)',
        }}
      />

      <Container className="relative">
        <motion.p
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-sm font-medium tracking-[0.22em] text-brass uppercase"
        >
          {copy.hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-7xl"
        >
          {copy.hero.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl"
        >
          {copy.hero.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-11 flex flex-wrap items-center gap-4"
        >
          <Button href="#contact" variant="primary">
            {copy.hero.ctaPrimary}
          </Button>
          <Button href="#about" variant="secondary">
            {copy.hero.ctaSecondary}
          </Button>
        </motion.div>
      </Container>

      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <span className="block h-10 w-px bg-gradient-to-b from-transparent via-ink-faint to-transparent" />
      </motion.div>
    </section>
  )
}
