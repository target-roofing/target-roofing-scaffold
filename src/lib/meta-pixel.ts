// Only run on the public Target site. No contact fields, form values or saved IDs
// are passed to Meta. GA and the other ad pixel have their own separate sinks.
const pixel = '1923438242003103'
type EventName = 'PageView' | 'Contact' | 'Lead'
type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void
  queue: unknown[][]
  push?: Pixel
  loaded: boolean
  version: string
  disablePushState: boolean
}
type PixelWindow = Window & { fbq?: Pixel; _fbq?: Pixel }
let initialized = false
let previous: string | undefined

// The browser SDK includes the page URL and referrer. Exclude private paths
// and unexpected parameters instead of shipping form values or tokens in URLs.
function publicURL(url: URL): boolean {
  if (!/^\/(?:$|(?:about|careers|commercial-hoa-roof-maintenance|contact|financing|locations|mobile-privacy-policy|our-process|our-projects|our-team|reviews|roofing-services|softwash|target-news|video-gallery|warranties|website-privacy-policy)(?:\/[a-z0-9-]+)*\/?$)/.test(url.pathname)) return false
  if (url.hash && !/^#[a-zA-Z][a-zA-Z0-9_-]{0,60}$/.test(url.hash)) return false
  for (const [key, value] of url.searchParams) {
    if (key === 'request' && value === 'roof-cleaning') continue
    if (!/^(utm_(source|medium|campaign|term|content|id)|service|fbclid|gclid|gbraid|wbraid|gad_source|gad_campaignid|oai_click_id|msclkid|srsltid)$/.test(key)) return false
    if (!/^[\w .~+-]{0,512}$/.test(value)) return false
  }
  return true
}

function enabled() {
  if (!['targetroofers.com', 'www.targetroofers.com'].includes(location.hostname)) return false
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl || navigator.doNotTrack === '1') return false
  if (!publicURL(new URL(location.href))) return false
  if (document.referrer) {
    const ref = new URL(document.referrer)
    if (ref.origin === location.origin ? !publicURL(ref) : ref.search || ref.hash) return false
  }
  return true
}

function setup(w: PixelWindow) {
  if (initialized) return w.fbq
  // Do not initialize twice or change a different integration's SDK.
  if (w.fbq || w._fbq) return
  const send: Pixel = Object.assign(function (...args: unknown[]) {
    if (send.callMethod) send.callMethod(...args)
    else send.queue.push(args)
  }, { queue: [] as unknown[][], loaded: true, version: '2.0', disablePushState: true })
  send.push = send
  w.fbq = w._fbq = send
  send('set', 'autoConfig', false, pixel)
  send('init', pixel)
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(script)
  initialized = true
  return send
}

export function trackMeta(event: EventName) {
  try {
    if (typeof window === 'undefined' || !enabled()) {
      previous = undefined
      return
    }
    const send = setup(window)
    if (!send) return
    if (event === 'PageView') {
      const url = location.pathname + location.search
      if (previous === url) return
      previous = url
    }
    send('trackSingle', pixel, event, event === 'Contact' ? { method: 'phone' } : {})
  } catch {
    // An unavailable tag must never interfere with a call or a saved lead.
  }
}
