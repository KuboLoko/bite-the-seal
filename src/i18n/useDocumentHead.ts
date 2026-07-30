import { useEffect } from 'react'
import { siteUrl } from '@/data/site-metadata'
import { useCopy, useLocale } from './useLocale'
import { localePaths, locales } from '@/types/locale'

function setMeta(selector: string, attr: string, value: string) {
  const el = document.querySelector<HTMLMetaElement>(selector)
  if (el) el.setAttribute(attr, value)
}

function setLink(rel: string, hreflang: string | null, href: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`
  let el = document.querySelector<HTMLLinkElement>(selector)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (hreflang) el.setAttribute('hreflang', hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Client-side head management for this CSR-only SPA. Keeps title, meta
 * description, canonical and hreflang alternates in sync with the active
 * locale. A future move to an SSR/prerendering setup could replace this
 * with real per-route static heads, but this keeps things correct for
 * both users and crawlers that execute JS in the meantime.
 */
export function useDocumentHead() {
  const locale = useLocale()
  const copy = useCopy()

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-PT' : 'en'
    document.title = copy.meta.title

    setMeta('meta[name="description"]', 'content', copy.meta.description)
    setMeta('meta[property="og:title"]', 'content', copy.meta.title)
    setMeta('meta[property="og:description"]', 'content', copy.meta.description)
    setMeta('meta[property="og:locale"]', 'content', locale === 'pt' ? 'pt_PT' : 'en_GB')
    setMeta('meta[property="og:url"]', 'content', `${siteUrl}${localePaths[locale]}`)
    setMeta('meta[name="twitter:title"]', 'content', copy.meta.title)
    setMeta('meta[name="twitter:description"]', 'content', copy.meta.ogDescription)

    setLink('canonical', null, `${siteUrl}${localePaths[locale]}`)
    for (const l of locales) {
      setLink('alternate', l === 'pt' ? 'pt-PT' : 'en', `${siteUrl}${localePaths[l]}`)
    }
    setLink('alternate', 'x-default', siteUrl)
  }, [locale, copy])
}
