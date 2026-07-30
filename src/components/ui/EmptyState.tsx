import type { ReactNode } from 'react'
import { Reveal } from '@/components/ui/Reveal'

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <Reveal className="flex flex-col items-start gap-5 rounded-2xl border border-line bg-surface/60 px-8 py-12 sm:px-12">
      <span aria-hidden className="h-px w-10 bg-brass" />
      <div className="max-w-md">
        <p className="text-xl text-ink">{title}</p>
        <p className="mt-2 text-ink-faint">{description}</p>
      </div>
      {action}
    </Reveal>
  )
}
