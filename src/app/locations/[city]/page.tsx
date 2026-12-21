import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  Phone,
  Wrench,
  RotateCcw,
  Building2,
  ArrowRight,
  ChevronRight,
  MapPin,
  ShieldCheck,
  FileCheck,
} from 'lucide-react'
import { caseStudies, projectPath } from '@/data/project-studies'
import LocalRoofPlanning from '@/components/LocalRoofPlanning'
import Breadcrumbs from '@/components/Breadcrumbs'
import InlineLeadForm from '@/components/InlineLeadForm'
import Image from 'next/image'
import styles from './survey.module.css'
import { CITIES, CITY_MAP, SERVICES, SERVICE_MAP, isCity, type CitySlug, type ServiceSlug } from '@/lib/locations'
import { googleReviews } from '@/lib/google-reviews'

export const dynamicParams = false

const PHONE_DISPLAY = '239-332-5707'
const PHONE_HREF = 'tel:+12393325707'
const BASE_URL = 'https://targetroofers.com'

const SERVICE_ICON: Record<ServiceSlug, typeof Wrench> = {
  'roof-repair': Wrench,
  'roof-replacement': RotateCcw,
  'commercial-roofing': Building2,
}

const SERVICE_BLURB: Record<ServiceSlug, string> = {
  'roof-repair': 'We trace leaks and check the flashing and layers beneath damaged tiles.',
  'roof-replacement': 'Leaks in several areas? Compare repair costs with a full reroof.',
  'commercial-roofing': 'Plan roof access, repairs and replacement by building.',
}

/** Short, locally-grounded "why this city" copy. Repair-first framing. */
const WHY_CITY: Record<CitySlug, string> = {
  'southwest-florida':
    'From Sarasota down to Naples, Southwest Florida takes the brunt of Gulf storms every hurricane season. We keep repair crews staged across all five counties, so a wind-lifted shingle or a fresh leak gets handled before the next afternoon downpour turns it into a ceiling stain.',
  'fort-myers':
    'Fort Myers roofs fight salt air off the Caloosahatchee, blistering summer UV, and the wind loads Hurricane Ian proved are real. A surprising number of our re-roofs here start as a single repair call — a downtown flat-roof seam or a leaking valley out in McGregor — that we catch early.',
  'cape-coral':
    'With more than 400 miles of canals, Cape Coral roofs live in salt spray that chews through fasteners and flashing faster than inland homes. A quick repair on a lifted ridge cap or a corroded pipe boot is often all it takes to add years before a full replacement is ever needed.',
  'bonita-springs':
    'Sitting between Fort Myers and Naples, Bonita Springs mixes Gulf-front condos with inland neighborhoods that flood in a hard rain. We chase leaks down to their real source — failed valleys, tired tile underlayment — so water stops before it reaches your drywall.',
  'sanibel':
    'Sanibel is still rebuilding after Hurricane Ian tore across the island in 2022. Whether it&rsquo;s a storm-damage repair to buy you time or a full coastal-code re-roof, we work within the island&rsquo;s strict construction and environmental rules from the first nail.',
  'naples':
    'Naples estates and the commercial corridor along US-41 expect tile and metal work that looks flawless and holds up to Collier County&rsquo;s high wind loads. We start nearly every job with a detailed repair inspection, so you only replace what actually needs replacing.',
  'punta-gorda':
    'Punta Gorda took direct hits from Charley in 2004 and Ian in 2022, so nobody here needs convincing that roofs matter. We handle everything from a fast leak repair around Charlotte Harbor to a fully wind-rated re-roof engineered for the next big blow.',
  'port-charlotte':
    'As Charlotte County&rsquo;s largest community, Port Charlotte spans older homes and fast-growing subdivisions — both battered by back-to-back hurricanes. A same-day repair keeps water out now, while we plan any bigger work around your schedule and budget.',
  'sarasota':
    'From Siesta Key barrier-island homes to the downtown arts district, Sarasota roofs face coastal wind and relentless sun. We lead with repairs — resealing a flashing, swapping cracked tile — and only recommend replacement when the numbers genuinely say so.',
  'arcadia':
    'Inland Arcadia still catches serious wind as tropical storms push through DeSoto County. On historic homes, agricultural buildings, and rural properties, a targeted repair is usually the smartest first move before committing to a full re-roof.',
}

export function generateStaticParams() {
  return CITIES.map((city) => ({ city }))
}

interface PageProps {
  params: Promise<{ city: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params
  if (!isCity(city)) return {}

  const { name } = CITY_MAP[city]
  const areaSnippet = city === 'fort-myers' ? {
    title: 'Fort Myers Roofing Contractor for Homes & Businesses',
    description: `Compare roof repair, replacement and commercial roofing for homes, businesses and HOAs in Fort Myers, FL. Call ${PHONE_DISPLAY} for 24/7 emergency service.`,
  } : undefined

  return {
    // Template in layout appends " | Target Roofing"
    title: areaSnippet?.title ?? `Roofing in ${name}, FL`,
    description: areaSnippet?.description ?? `Roof repair, storm damage & replacement in ${name}, FL. Licensed, insured, 24/7 emergency dispatch. Call Target Roofing: ${PHONE_DISPLAY}.`,
    alternates: { canonical: `/locations/${city}` },
    openGraph: {
      title: areaSnippet ? `${areaSnippet.title} | Target Roofing` : `Roofing in ${name}, FL | Target Roofing`,
      description: areaSnippet?.description ?? `Fast roof repair, 24/7 storm response, and full re-roofs in ${name}, FL. FL License #CCC1334168. Call ${PHONE_DISPLAY}.`,
      url: `${BASE_URL}/locations/${city}`,
      images: [
        {
          url: '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: `Target Roofing — roofing services in ${name}, FL`,
        },
      ],
    },
  }
}

export default async function CityHubPage({ params }: PageProps) {
  const { city } = await params
  if (!isCity(city)) notFound()

  const cityData = CITY_MAP[city]
  const cityName = cityData.name
  const example = caseStudies.find(project => project.city === city)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RoofingContractor',
    '@id': `${BASE_URL}/locations/${city}#business`,
    name: 'Target Roofing',
    url: `${BASE_URL}/locations/${city}`,
    telephone: '+1-239-332-5707',
    email: 'projects@targetroofers.com',
    image: 'https://targetroofers.com/og-image.jpg',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '7011 Nalle Grade Rd',
      addressLocality: 'North Fort Myers',
      addressRegion: 'FL',
      postalCode: '33917',
      addressCountry: 'US',
    },
    areaServed: {
      '@type': 'City',
      name: cityName,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: cityData.county,
      },
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Roofing services in ${cityName}, FL`,
      itemListElement: SERVICES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: `${SERVICE_MAP[service].title} in ${cityName}, FL`,
          url: `${BASE_URL}/locations/${city}/${service}`,
        },
      })),
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative bg-black text-white">
        <Image
          src="/images/crew/crew-roof-inspection-hires.png"
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
        <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 md:py-12 lg:px-8">
          <Breadcrumbs
            items={[{ name: 'Locations', href: '/locations' }, { name: cityName }]}
            className="mb-4 [&_*]:text-white/85 [&_[aria-current]]:text-white"
          />
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Roofing in <span className="block sm:inline">{cityName}{city !== 'southwest-florida' && ', FL'}</span>
          </h1>
          <p className="mt-3 max-w-xl text-base sm:text-lg">
            We repair and replace roofs for homeowners, businesses and condo associations in {cityData.county}.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={PHONE_HREF} className="flex w-full items-center justify-center gap-2 rounded bg-[var(--red)] px-4 py-3 font-bold hover:bg-[var(--red-dark)] sm:w-auto">
              <Phone size={18} aria-hidden /> {PHONE_DISPLAY} · 24/7 leak help
            </a>
            <a href="#request" className="flex w-full items-center justify-center gap-2 rounded border border-white px-5 py-3 font-bold hover:bg-white hover:text-black sm:w-auto">
              Free roof survey <ArrowRight size={18} aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 md:py-10 lg:px-8">
        <h2 className="mb-4 text-2xl font-bold sm:text-3xl">Choose a service</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICON[service]
            return (
              <Link
                key={service}
                href={`/locations/${city}/${service}`}
                className="flex gap-3 rounded-lg border border-[var(--gray-200)] bg-white p-4 hover:border-[var(--red)] focus-visible:outline-[var(--red)] lg:p-6"
              >
                <Icon className="mt-1 shrink-0 text-[var(--red)]" size={22} aria-hidden />
                <div className="grow">
                  <h3 className="flex items-center justify-between gap-2 text-lg font-bold">
                    {service === 'commercial-roofing' ? 'Commercial & HOA roofing' : SERVICE_MAP[service].title}
                    <ArrowRight className="shrink-0 text-[var(--red)]" size={18} aria-hidden />
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--gray-700)] sm:text-base">
                    {SERVICE_BLURB[service]}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
        {city === 'cape-coral' && (
          <p className="mt-5 max-w-4xl border-l-4 border-[var(--red)] pl-4 text-[var(--gray-700)]">
            Our local roofing work includes Cape Coral Fire Station 7 and Hooters Cape Coral.
            <Link href="/our-projects" className="flex min-h-11 w-fit items-center font-semibold underline underline-offset-4">
              Explore our roofing projects
            </Link>
          </p>
        )}
        {example && (
          <p className="mt-5 max-w-4xl border-l-4 border-[var(--red)] pl-4 text-[var(--gray-700)]">
            {example.summary}{' '}
            <Link href={projectPath(example)} className="flex min-h-11 w-fit items-center font-semibold underline underline-offset-4">
              See the work at {example.name}
            </Link>
          </p>
        )}
      </section>

      <section className="bg-[var(--gray-50)] py-6 md:py-10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
          <div id="request" tabIndex={-1} className={styles.survey}>
            <InlineLeadForm
              formId={`lead-${city}`}
              headingLevel={2}
              title={`Free roof survey in ${cityName}`}
              subtitle="Unsure which service to choose? Select Roof Inspection."
              buttonText="Request my survey"
              darkTheme
            />
          </div>
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 bg-[var(--red)]/10 rounded">
                <MapPin className="h-4 w-4 text-[var(--red)]" />
                <span className="text-xs font-semibold text-[var(--red)] uppercase tracking-wider font-[family-name:var(--font-display)]">
                  Local to {cityName}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--black)] leading-tight uppercase font-[family-name:var(--font-display)] mb-4">
                Why {cityName} Roofs Need a Local Crew
              </h2>
              <div className="red-accent-left">
                <p
                  className="text-[var(--gray-700)] leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: WHY_CITY[city] }}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 p-4 bg-[var(--gray-50)] border border-[var(--gray-200)] rounded-lg">
                <MapPin className="h-5 w-5 text-[var(--red)] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-[var(--black)] font-[family-name:var(--font-display)] uppercase">
                    Coverage
                  </h3>
                  <p className="text-sm text-[var(--gray-600)] mt-0.5">
                    {cityData.county} — ZIP codes {cityData.zipRange}.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-[var(--gray-50)] border border-[var(--gray-200)] rounded-lg">
                <FileCheck className="h-5 w-5 text-[var(--red)] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-[var(--black)] font-[family-name:var(--font-display)] uppercase">
                    Built to Code
                  </h3>
                  <p className="text-sm text-[var(--gray-600)] mt-0.5">
                    Every job meets {cityData.reg}.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-[var(--gray-50)] border border-[var(--gray-200)] rounded-lg">
                <ShieldCheck className="h-5 w-5 text-[var(--red)] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-[var(--black)] font-[family-name:var(--font-display)] uppercase">
                    Licensed &amp; Trusted
                  </h3>
                  <p className="text-sm text-[var(--gray-600)] mt-0.5">
                    FL License #CCC1334168. GAF Master Elite — the top 2% of U.S. roofers. Rated{' '}
                    {googleReviews.rating} on Google across {googleReviews.count} reviews.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LocalRoofPlanning city={city} />

      {/* Pillar + region links */}
      <section className="bg-white py-12 border-t border-[var(--gray-200)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[var(--gray-600)]">
              Want the full breakdown of how our repair process works?
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/roofing-services/roof-repair"
                className="inline-flex min-h-11 items-center gap-2 px-6 py-3 bg-[var(--black)] text-white text-sm font-bold uppercase tracking-wider rounded hover:bg-[var(--gray-800)] transition-colors font-[family-name:var(--font-display)]"
              >
                Roof Repair Guide
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/locations"
                className="inline-flex min-h-11 items-center gap-2 px-6 py-3 border border-[var(--gray-300)] text-[var(--gray-700)] text-sm font-bold uppercase tracking-wider rounded hover:border-[var(--red)] hover:text-[var(--red)] transition-colors font-[family-name:var(--font-display)]"
              >
                All Service Areas
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
