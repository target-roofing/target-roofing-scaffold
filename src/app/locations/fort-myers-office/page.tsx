import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Phone } from 'lucide-react'
import { fortMyersOffice as office } from '@/lib/fort-myers-office'

const siteUrl = 'https://targetroofers.com'
const officeUrl = `${siteUrl}${office.path}`
const description = `Find Target Roofing’s Fort Myers office at ${office.streetAddress}, ${office.cityLine}. Get directions or call (239) 332-5707.`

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
  address: {
    '@type': 'PostalAddress',
    streetAddress: office.streetAddress,
    addressLocality: office.city,
    addressRegion: office.state,
    postalCode: office.zip,
    addressCountry: 'US',
  },
}

export default function FortMyersOfficePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(officeSchema) }}
      />
      <section className="bg-[var(--black)] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl font-[family-name:var(--font-display)]">
            Target Roofing Fort Myers Office
          </h1>
        </div>
      </section>
      <section className="bg-[var(--gray-50)] py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-sm border-l-4 border-[var(--red)] bg-white p-6 shadow-md sm:p-8">
            <h2 className="mb-3 text-2xl font-bold font-[family-name:var(--font-display)]">
              Office Address
            </h2>
            <address className="mb-4 text-lg not-italic leading-relaxed">
              {office.streetAddress}
              <br />
              {office.cityLine}
            </address>
            <a
              href={office.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 font-bold text-[var(--red)] hover:underline"
            >
              <MapPin aria-hidden="true" className="size-5 shrink-0" />
              Get Directions
            </a>
          </div>
          <div className="rounded-sm bg-white p-6 shadow-md sm:p-8">
            <h2 className="mb-3 text-2xl font-bold font-[family-name:var(--font-display)]">
              Contact Target Roofing
            </h2>
            <p className="mb-4 text-[var(--gray-700)]">
              Call our main line about roof repairs, replacement or commercial roofing.
              You can also request an estimate online.
            </p>
            <div className="flex flex-wrap items-center gap-x-6">
              <a
                href="tel:+12393325707"
                className="inline-flex min-h-[44px] items-center gap-2 font-bold text-[var(--red)] hover:underline"
              >
                <Phone aria-hidden="true" className="size-5 shrink-0" />
                (239) 332-5707
              </a>
              <Link href="/contact?service=free-estimate" className="inline-flex min-h-[44px] items-center font-bold text-[var(--red)] hover:underline">
                Request an Estimate
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
