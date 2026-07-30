import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Reveal } from '@/components/ui/Reveal'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  lede?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({ eyebrow, title, lede, align = 'left', className }: SectionHeadingProps) {
  return (
    <Reveal className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className="mb-4 text-sm font-medium tracking-[0.18em] text-brass uppercase">{eyebrow}</p>
      )}
      <h2 className="text-4xl leading-[1.08] text-ink sm:text-5xl">{title}</h2>
      {lede && <p className="mt-5 text-lg leading-relaxed text-ink-muted">{lede}</p>}
    </Reveal>
  )
}
