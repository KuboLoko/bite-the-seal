import { cn } from '@/lib/cn'

export function Badge({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-brass-dim/60 px-3 py-1 text-xs font-medium tracking-[0.08em] text-brass-bright uppercase',
        className,
      )}
    >
      {children}
    </span>
  )
}
