import { use } from 'react'
import type { Locale } from '@/types/locale'
import type { Copy } from './types'
import { pt } from './pt'
import { en } from './en'
import { LocaleContext } from './context'

export const copy: Record<Locale, Copy> = { pt, en }

export function useLocale(): Locale {
  const locale = use(LocaleContext)
  if (!locale) throw new Error('useLocale must be used within a LocaleProvider')
  return locale
}

export function useCopy(): Copy {
  return copy[useLocale()]
}
