import type { ReactNode } from 'react'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { CITIES, CITY_MAP } from '@/lib/locations'
import { googleReviews } from '@/lib/google-reviews'

type Question = { q: string; a: string; href?: string; label?: string }
const cities = CITIES.filter((city) => city !== 'southwest-florida')

export default function RepairServiceDetails({
  questions,
  title = 'Roof repair questions',
  location,
  localDetails,
  review,
  commercialService,
}: {
  questions: Question[]
  title?: string
  location?: string
  localDetails?: ReactNode
  review?: { text: string; name: string }
  commercialService?: 'repair' | 'new-roof'
}) {
  return (
    <>
      <section id="faq">
        <div className="answers">
          <h2>{location ? `${title} in ${location}` : title}</h2>
          {questions.map(({ q, a, href, label }) => (
            <details
              key={q}
              id={href?.endsWith('/commercial-roof-repair') ? 'commercial-repair' : undefined}
            >
              <summary>{q}</summary>
              <p>
                {a.includes('239-332-5707') ? (
                  <>
                    {a.split('239-332-5707')[0]}<a href="tel:+12393325707">239-332-5707</a>
                    {a.split('239-332-5707')[1]}
                  </>
                ) : (
                  a
                )}
              </p>
              {href && <Link href={href}>{label}</Link>}
              {href?.endsWith('/commercial-roof-repair') && (
                <>
                  {' '}
                  · <Link href="/commercial-hoa-roof-maintenance">Commercial &amp; HOA maintenance</Link>
                </>
              )}
            </details>
          ))}
          {localDetails}
          <div id="areas">
            <h2>{commercialService ? 'Commercial roofing service areas' : 'Southwest Florida service areas'}</h2>
            <p>
              {commercialService
                ? 'We offer commercial roof repair in Lee, Collier, Charlotte and Sarasota counties. Select your city for local commercial roofing information or to plan a new commercial roof in Arcadia.'
                : 'We repair roofs in Lee, Collier, Charlotte, Sarasota and DeSoto counties. Choose your city for local repair information.'}
            </p>
            <div className="cities">
              {cities.map((city) => (
                <Link key={city} href={`/locations/${city}/${commercialService ? 'commercial-roofing' : 'roof-repair'}`}>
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
              {review ? `“${review.text}”` : <>
                “Trey was more than accommodating in getting us an estimate and the roof at our office
                repaired.”
              </>}
            </blockquote>
            <figcaption>
              {review?.name ?? 'Casey B.'} · <Link href="/reviews">Google review</Link>
              {location && ` · ${googleReviews.rating} from ${googleReviews.count} Google reviews`}
            </figcaption>
          </figure>
          <div className="last">
            <h2>{commercialService === 'new-roof' ? 'Plan your commercial roof' : commercialService ? 'Request a commercial repair survey' : 'Get a free roof survey'}</h2>
            <p>
              {commercialService === 'new-roof'
                ? 'Share the building address, how the property is used and your project timeline.'
                : commercialService
                  ? 'Share the affected areas, when the leak started and who can let us onto the roof.'
                  : 'Tell us what’s happening. We’ll call to arrange a visit.'}
            </p>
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
    </>
  )
}
