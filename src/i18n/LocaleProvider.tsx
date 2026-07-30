import type { ReactNode } from 'react'
import type { Locale } from '@/types/locale'
import { LocaleContext } from './context'

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext value={locale}>{children}</LocaleContext>
}
