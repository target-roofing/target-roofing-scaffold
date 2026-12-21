import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { CITIES, CITY_MAP } from '@/lib/locations'
import RepairExperience from './RepairExperience'
import './repair.css'

const title = 'Roof Repair & Leak Detection in SW Florida'
const description =
  'Roof leak in Fort Myers or Southwest Florida? Get a free roof repair survey, photos and an itemized estimate for your shingle, tile, metal or flat roof.'
const path = '/roofing-services/roof-repair'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title: `${title} | Target Roofing`,
    description,
    url: path,
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Target Roofing' }],
  },
}

const questions = [
  {
    q: 'What if water is coming in right now?',
    a: 'Call 239-332-5707 and tell us where you see water and when it started. If a storm has opened the roof, ask about temporary protection until a permanent repair is possible. Weather and roof access affect when the crew can start.',
    href: '/roofing-services/emergency-storm-repair',
    label: 'Emergency storm repairs',
  },
  {
    q: 'How do you find a leak that only happens during heavy rain?',
    a: 'Tell us which room gets wet and whether wind drives rain toward one side of the house. We compare the stain with nearby vents, valleys and roof seams. When needed, we test one area at a time with water to isolate where it gets in.',
    href: '/roofing-services/roof-inspections-surveys',
    label: 'What a roof inspection covers',
  },
  {
    q: 'What will I get after the roof inspection?',
    a: 'We’ll show you photos and an itemized estimate. Ask us to include warranty terms in writing and let us know if your insurer or condo board needs specific records.',
    href: '/warranties',
    label: 'Warranty information',
  },
  {
    q: 'Can you coordinate repairs for a business or HOA?',
    a: 'Yes. Include the building and unit number, the room where water appeared and who can provide roof access. If more than one unit is leaking, list each location so we can compare the pattern. We can coordinate access around tenants and business hours.',
    href: '/roofing-services/commercial-roof-repair',
    label: 'Commercial roof repair',
  },
]

const cities = CITIES.filter((city) => city !== 'southwest-florida')
const url = `https://targetroofers.com${path}`
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      url,
      description,
      name: 'Roof Repair in Fort Myers and Southwest Florida',
      serviceType: 'Roof repair and leak detection',
      provider: {
        '@type': 'RoofingContractor',
        '@id': 'https://targetroofers.com/#roofing-contractor',
        name: 'Target Roofing',
        url: 'https://targetroofers.com',
        telephone: '+12393325707',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '7011 Nalle Grade Rd',
          addressLocality: 'North Fort Myers',
          addressRegion: 'FL',
          postalCode: '33917',
          addressCountry: 'US',
        },
      },
      areaServed: cities.map((city) => ({ '@type': 'City', name: CITY_MAP[city].name })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://targetroofers.com/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Roofing Services',
          item: 'https://targetroofers.com/roofing-services',
        },
        { '@type': 'ListItem', position: 3, name: 'Roof Repair', item: url },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'en-US',
      mainEntity: { '@id': `${url}#service` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    {
      '@type': 'FAQPage',
      mainEntity: questions.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
}

export default function RoofRepairPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <RepairExperience>
        <section id="faq">
          <div className="answers">
            <h2>Roof repair questions</h2>
            {questions.map(({ q, a, href, label }) => (
              <details
                key={href}
                id={href.endsWith('/commercial-roof-repair') ? 'commercial-repair' : undefined}
              >
                <summary>{q}</summary>
                <p>
                  {a.includes('239-332-5707') ? (
                    <>
                      Call <a href="tel:+12393325707">239-332-5707</a>
                      {a.split('239-332-5707')[1]}
                    </>
                  ) : (
                    a
                  )}
                </p>
                <Link href={href}>{label}</Link>
                {href.endsWith('/commercial-roof-repair') && (
                  <>
                    {' '}
                    · <Link href="/commercial-hoa-roof-maintenance">Commercial &amp; HOA maintenance</Link>
                  </>
                )}
              </details>
            ))}
            <div id="areas">
              <h2>Southwest Florida service areas</h2>
              <p>
                We repair roofs in Lee, Collier, Charlotte, Sarasota and DeSoto counties. Choose your city for
                local repair information.
              </p>
              <div className="cities">
                {cities.map((city) => (
                  <Link key={city} href={`/locations/${city}/roof-repair`}>
                    {CITY_MAP[city].name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="contact">
          <div className="wrap end">
            <figure id="reviews">
              <blockquote>
                “Trey was more than accommodating in getting us an estimate and the roof at our office
                repaired.”
              </blockquote>
              <figcaption>
                Casey B. · <Link href="/reviews">Google review</Link>
              </figcaption>
            </figure>
            <div className="last">
              <h2>Get a free roof survey</h2>
              <p>Tell us what’s happening. We’ll call to arrange a visit.</p>
              <div className="actions">
                <a className="btn" href="#request">
                  Request a survey
                </a>
                <a href="tel:+12393325707">
                  <Phone /> 239-332-5707
                </a>
              </div>
            </div>
          </div>
        </section>
      </RepairExperience>
    </>
  )
}
