import { createContext } from 'react'
import type { Locale } from '@/types/locale'

export const LocaleContext = createContext<Locale | null>(null)
