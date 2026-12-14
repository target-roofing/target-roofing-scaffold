'use client'

import { Suspense, useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { trackMeta } from '@/lib/meta-pixel'
import { captureAttribution, trackCallClick } from '@/lib/tracking'

/**
 * Mounted once in the root layout. On load it captures the ad attribution
 * (UTMs + OpenAI click id) for the session, then listens site-wide for clicks
 * on any phone-number link and fires a call-click conversion — so every tel:
 * link on every page is tracked without touching each one individually.
 * (The OpenAI pixel auto-fires the landing page_viewed on init.)
 */
export default function TrackingListeners() {
  useEffect(() => {
    captureAttribution()

    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null
      const link = el?.closest?.('a[href^="tel:"]') as HTMLAnchorElement | null
      if (!link) return
      const phone = link.getAttribute('href')?.replace('tel:', '') ?? ''
      trackCallClick(phone)
    }

    // Capture phase so it still fires if an inner handler stops propagation.
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return <Suspense fallback={null}><PublicPageView /></Suspense>
}

// App Router handles both history traversal and client links. Disable the
// SDK's history listener to prevent an additional PageView for the same URL.
function PublicPageView() {
  const path = usePathname()
  const query = useSearchParams().toString()
  useEffect(() => { trackMeta('PageView') }, [path, query])
  return null
}
