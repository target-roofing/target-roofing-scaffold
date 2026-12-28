import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { fortMyersOffice as office } from '@/lib/fort-myers-office'

const siteUrl = 'https://targetroofers.com'
const officeUrl = `${siteUrl}${office.path}`
const fullAddress = `${office.streetAddress}, ${office.cityLine}`
const mapQuery = encodeURIComponent(fullAddress)
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`
const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`
const phone = { label: '(239) 332-5707', href: 'tel:+12393325707' }
const estimateHref = '/contact?service=free-estimate'
const description = `Find Target Roofing’s Fort Myers office at ${fullAddress}. Get directions, call ${phone.label}, or request a roofing estimate.`

export const metadata: Metadata = {
  title: office.name,
  description,
  alternates: { canonical: office.path },
  openGraph: {
    title: `${office.name} | Target Roofing`,
    description,
    url: office.path,
    siteName: 'Target Roofing',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: `${office.name} | Target Roofing`,
    description,
  },
}

const officeSchema = {
  '@context': 'https://schema.org',
  '@type': 'RoofingContractor',
  '@id': `${officeUrl}#office`,
  name: 'Target Roofing Fort Myers Office',
  url: officeUrl,
  telephone: '+1-239-332-5707',
  branchOf: { '@id': siteUrl },
  hasMap: mapUrl,
  address: {
    '@type': 'PostalAddress',
    streetAddress: office.streetAddress,
    addressLocality: office.city,
    addressRegion: office.state,
    postalCode: office.zip,
    addressCountry: 'US',
  },
}

const services = [
  {
    name: 'Roof repair',
    description: 'Roof leaks, damaged roofing and storm-related repairs.',
    href: '/locations/fort-myers/roof-repair',
  },
  {
    name: 'Roof replacement',
    description: 'Reroofing options for homes and multi-unit properties.',
    href: '/locations/fort-myers/roof-replacement',
  },
  {
    name: 'Commercial roof repair',
    description: 'Repairs for commercial buildings and managed properties.',
    href: '/roofing-services/commercial-roof-repair',
  },
]

export default function FortMyersOfficePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(officeSchema) }}
      />

      <section aria-labelledby="office-title" className="relative overflow-hidden bg-[#111111] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[url('/images/logos/reticle-white.svg')] bg-[length:600px] bg-[position:calc(100%_+_225px)_center] bg-no-repeat opacity-[0.045]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 lg:py-20">
          <div>
            <h1 id="office-title" className="text-[clamp(2.625rem,6vw,5rem)] leading-[0.98] font-bold tracking-[-0.035em]">
              <span className="mb-3 block text-base leading-tight font-semibold tracking-[0.06em] text-white sm:text-lg">Target Roofing</span>
              Fort Myers <span className="block text-[#ff6560]">Office</span>
            </h1>
            <p className="mt-5 max-w-[39ch] text-lg leading-snug text-neutral-200 sm:text-xl">
              Our Porto Fino Circle location for roofing inquiries and project consultations in Fort Myers.
            </p>
            <address className="mt-7 flex gap-3 border-t border-white/20 pt-5 text-lg leading-tight not-italic">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#ff6560]" />
              <div>
                <span className="block font-bold">{office.streetAddress}</span>
                <span className="mt-1 block text-neutral-300">{office.cityLine}</span>
              </div>
            </address>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={office.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-[var(--red)] px-3 font-bold hover:bg-[var(--red-dark)] sm:px-5"
              >
                Get Directions <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href={phone.href}
                className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-white/35 px-3 font-bold hover:bg-white/10 sm:px-5"
              >
                <Phone aria-hidden="true" className="size-4" />
                {phone.label}
              </a>
            </div>
          </div>

          <figure className="overflow-hidden rounded-xl bg-[#edece7] text-black">
            <iframe
              src={mapEmbedUrl}
              title="Google map of Target Roofing’s Fort Myers office on Porto Fino Circle"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="block h-[310px] w-full border-0 lg:h-[410px]"
            />
            <figcaption className="flex min-h-14 items-center justify-between gap-3 border-t border-black/10 bg-white px-4 sm:px-5">
              <span className="font-semibold">Fort Myers office map</span>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-bold text-[var(--red)] hover:underline"
              >
                Open in Maps <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="visit-title" className="border-b border-[var(--gray-200)] bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 lg:py-20">
          <div>
            <h2 id="visit-title" className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">Planning a visit?</h2>
            <p className="mt-3 max-w-[45ch] text-lg leading-relaxed text-[var(--gray-700)]">
              Our office is on Porto Fino Circle near Hammond Stadium. Call our main line before stopping by to confirm hours and arrange a time to meet with the team.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href={estimateHref} className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[var(--red)] px-4 font-bold text-white hover:bg-[var(--red-dark)]">
                Request an Estimate <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link href="/contact" className="inline-flex min-h-11 items-center font-bold text-[var(--red)] hover:underline">
                View both locations
              </Link>
            </div>
          </div>
          <div className="border-t border-[var(--gray-200)] pt-7 lg:border-t-0 lg:pt-0">
            <h2 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">Roofing in Fort Myers</h2>
            <ul className="mt-4 divide-y divide-[var(--gray-200)] border-y border-[var(--gray-200)]">
              {services.map(({ name, description, href }) => (
                <li key={href}>
                  <Link href={href} className="group flex items-center justify-between gap-4 py-3.5">
                    <span>
                      <span className="block text-lg font-bold group-hover:text-[var(--red)]">{name}</span>
                      <span className="block text-[var(--gray-700)]">{description}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-[var(--red)]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
