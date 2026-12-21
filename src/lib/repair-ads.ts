import 'server-only'
import type { Attribution } from './tracking'

type Repair = 'commercial' | 'residential'
type RequestFields = {
  firstName: string; lastName: string; phone: string; email: string
  streetAddress: string; city: string; zip: string; message: string
}

const campaigns = new Set(['swfl_commercial_repair', 'swfl_residential_repair', 'roof_repairs_swfl_leads'])

export function repairSource(placement?: Repair, tags?: Attribution | null) {
  if (placement !== 'residential' && placement !== 'commercial') return
  if (tags?.utm_source !== 'chatgpt' || tags.utm_medium !== 'cpc' || !campaigns.has(tags.utm_campaign || '')) return
  const id = (s?: string) => typeof s === 'string' && /^[a-zA-Z0-9_-]{1,160}$/.test(s) ? s : undefined
  const ref = tags.oai_click_id
  const oppref = typeof ref === 'string' && ref !== 'preview_mock' && /^[a-zA-Z0-9._~+/=-]{1,4096}$/.test(ref) ? ref : undefined
  return {
    placement, oppref,
    utm_source: 'chatgpt', utm_medium: 'cpc', utm_campaign: tags.utm_campaign,
    utm_term: id(tags.utm_term), utm_content: id(tags.utm_content),
    campaign_id: id(tags.campaign_id), ad_group_id: id(tags.ad_group_id),
  }
}

type Source = NonNullable<ReturnType<typeof repairSource>>

async function post(name: string, url: string, body: unknown, key?: string) {
  try {
    const res = await fetch(url, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(4000),
      headers: { 'Content-Type': 'application/json', ...(key ? { Authorization: 'Bearer ' + key } : {}) },
      body: JSON.stringify(body),
    })
    if (!res.ok) console.error('[repair ads]', name, 'HTTP', res.status)
  } catch {
    // Never log the webhook, credentials, ad click ID or contact data.
    console.error('[repair ads]', name, 'delivery failed')
  }
}

// Runs after the saved form response. Only server-side production settings can enable delivery.
export async function reportRepair(leadId: string, source: Source, request: RequestFields) {
  if (process.env.VERCEL_ENV !== 'production') return
  const key = process.env.OPENAI_ADS_CONVERSION_KEY
  const hook = process.env.PROLINE_CHATGPT_WEB_LEADS_URL
  const { placement, oppref, ...tags } = source
  const work: Promise<void>[] = []
  if (key && oppref) {
    const page = placement === 'commercial' ? 'commercial-roof-repair' : 'roof-repair'
    work.push(post('OpenAI', 'https://bzr.openai.com/v1/events?pid=FEohsvWdD9sBAXVH9PngLf', {
      events: [{
        id: 'tr-lead-' + leadId, type: 'lead_created', timestamp_ms: Date.now(),
        action_source: 'web', source_url: 'https://targetroofers.com/roofing-services/' + page,
        oppref, data: { type: 'customer_action' }, opt_out: true,
      }],
    }, key))
  }
  // The dedicated ProLine Web Leads URL supplies routing and the ChatGPT Ads lead source.
  if (hook?.startsWith('https://') && oppref) {
    const details = Object.entries(tags).filter(([, value]) => value).map(([k, v]) => k + '=' + v)
    work.push(post('ProLine', hook, {
      first_name: request.firstName, last_name: request.lastName, email: request.email,
      phone: request.phone, address1: request.streetAddress, city: request.city, zip: request.zip,
      subject: 'ChatGPT Ads | ' + placement + ' roof repair',
      message: [request.message, 'Website lead ' + leadId, details.join(' | ')].join('\n'),
      utm_source: tags.utm_source, utm_medium: tags.utm_medium, utm_campaign: tags.utm_campaign,
      utm_term: tags.utm_term, utm_content: tags.utm_content,
    }))
  }
  await Promise.all(work)
}
