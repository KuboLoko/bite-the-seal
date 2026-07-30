import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.95rem] font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-brass-bright'

const variants = {
  primary: 'bg-brass text-void hover:bg-brass-bright',
  secondary: 'border border-line text-ink hover:border-brass hover:text-brass-bright',
}

type Variant = keyof typeof variants

export function Button({
  variant = 'primary',
  className,
  children,
  href,
  ...props
}: {
  variant?: Variant
  className?: string
  children: ReactNode
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href) {
    return (
      <a href={href} className={cn(base, variants[variant], className)} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button
      className={cn(base, variants[variant], className)}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  )
}
