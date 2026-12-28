'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Phone, Play } from 'lucide-react'
import InlineLeadForm from '@/components/InlineLeadForm'
import { causes, commercialCauses, commercialMaterials, materials } from './guides'
import './repair.css'

function Film({
  id,
  video,
  title,
  active,
  selectFilm,
  start = 0,
}: {
  id: string
  video: string
  title: string
  active: string
  selectFilm: (id: string) => void
  start?: number
}) {
  const poster =
    video === 'Ywio4IhCQPI'
      ? 'maxres3'
      : ['PcOjfh7VgKY', 'LVp8_u9TXA8', 'YAzIqPfd2I4'].includes(video)
        ? 'hqdefault'
        : 'maxresdefault'
  return (
    <figure className="movie" id={id}>
      {active === id ? (
        <iframe
          key={video}
          title={title + ' | Target Roofing'}
          src={`https://www.youtube.com/embed/${video}?playsinline=1&mute=1&cc_load_policy=1&rel=0&autoplay=1&start=${start}&loop=1&playlist=${video}`}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => selectFilm(id)}
          aria-label={`Play ${title}`}
          style={{ backgroundImage: `url(https://img.youtube.com/vi/${video}/${poster}.jpg)` }}
        >
          <Play fill="currentColor" />
        </button>
      )}
    </figure>
  )
}

function playerViewport(dock: boolean) {
  const top = document.querySelector('header')?.getBoundingClientRect().bottom ?? 120
  const bottom = innerHeight - (dock ? (document.getElementById('dock')?.offsetHeight ?? 70) : 0)
  return { top, bottom }
}

function inView(rect: DOMRect, top: number, bottom: number) {
  return Math.min(bottom, rect.bottom) - Math.max(top, rect.top) > rect.height / 2
}

export default function RepairExperience({
  children,
  location,
  variant = 'residential',
}: {
  children: ReactNode
  location?: { name: string; area: string }
  variant?: 'residential' | 'commercial-repair' | 'commercial-roofing'
}) {
  const commercial = variant !== 'residential'
  const newRoofSurvey = variant === 'commercial-roofing'
  const heading = newRoofSurvey ? 'Commercial roofing in' : commercial ? 'Commercial roof repair in' : 'Roof repair in'
  const suggest = useRef<((message: string) => void) | null>(null)
  const leakGuides = commercial ? commercialCauses : causes
  const roofGuides = commercial ? commercialMaterials : materials
  const [cause, setCause] = useState(leakGuides[0])
  const [material, setMaterial] = useState(roofGuides[0])
  const [active, setActive] = useState('')
  const [dock, setDock] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const selected = useRef('')

  function selectFilm(id: string) {
    const film = document.getElementById(id)
    if (!film) return
    const rect = film.getBoundingClientRect()
    const { top, bottom } = playerViewport(dock)
    if (inView(rect, top, bottom)) {
      selected.current = id
      setActive(id)
    }
    if (rect.top < top || rect.bottom > bottom) {
      window.scrollBy({ top: (rect.top + rect.bottom - top - bottom) / 2 })
    }
  }

  useEffect(() => {
    const container = root.current!
    const request = container.querySelector('#request')!
    const contact = container.querySelector('#contact')!
    const films = container.querySelectorAll<HTMLElement>('.movie')
    function openCommercial() {
      if (window.location.hash === '#commercial-repair') {
        const details = container.querySelector<HTMLDetailsElement>('#commercial-repair')
        if (details) details.open = true
      }
    }
    openCommercial()
    // Each figure stays mounted across selections. Only the iframe changes.
    // YouTube permits a single automatic player with more than half in view.
    let frame = 0
    function update() {
      frame = 0
      const showDock =
        request.getBoundingClientRect().bottom < 120 &&
        contact.getBoundingClientRect().top > innerHeight - 110
      setDock(showDock)
      const { top, bottom } = playerViewport(showDock)
      let closest = ''
      let distance = Infinity
      if (!document.hidden)
        for (const film of films) {
          const rect = film.getBoundingClientRect()
          if (!inView(rect, top, bottom)) continue
          const delta = Math.abs(rect.top + rect.bottom - bottom - top)
          if (film.id === selected.current) {
            closest = film.id
            break
          }
          if (delta < distance) {
            closest = film.id
            distance = delta
          }
        }
      if (closest !== selected.current) selected.current = ''
      setActive(closest)
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(container)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', openCommercial)
    document.addEventListener('visibilitychange', schedule)
    update()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', openCommercial)
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [])

  return (
    <div className="repairPage" ref={root}>
      <section id="hero">
        <div className="wrap opening">
          <div className="lead">
            <h1>
              {location
                ? <>{heading} <span>{location.area}</span></>
                : <>Roof repair in Fort Myers <span>&amp; Southwest Florida</span></>}
            </h1>
            <p>
              {newRoofSurvey
                ? 'Plan a new commercial roof for your business, condominium or managed property.'
                : commercial
                  ? 'Roof leak diagnosis and written repair scopes for businesses, property managers, condos and HOAs.'
                  : 'Get photos of the damage and an itemized repair estimate before you decide.'}
            </p>
            <Film
              id="primary"
              video="Ywio4IhCQPI"
              title="What happens during a roof repair visit"
              active={active}
              selectFilm={selectFilm}
              start={9}
            />
            <div className="buttons">
              <a className="btn" href="tel:+12393325707">
                <Phone /> <span>Call </span>239-332-5707
              </a>
              <a className="btn line" href="#request">
                {commercial && !newRoofSurvey ? 'Free repair survey' : 'Free roof survey'} <ArrowRight />
              </a>
              <a className="quickreview" href="#reviews">
                <span aria-hidden="true">★</span> Read a customer review
              </a>
            </div>
          </div>
          <div id="request" tabIndex={-1}>
            {location && (!commercial || newRoofSurvey) && <span id="free-survey" className="block scroll-mt-[136px]" />}
            <div id="lead-form">
              <InlineLeadForm
                defaultService={newRoofSurvey ? 'new-roofs' : 'repairs'}
                repairType={newRoofSurvey ? undefined : commercial ? 'commercial' : 'residential'}
                formId={variant === 'commercial-repair' ? 'commercial-repair' : 'lead'}
                darkTheme
                headingLevel={2}
                title={newRoofSurvey ? 'Plan a new commercial roof' : commercial ? 'Get a free repair survey' : 'Get a free roof survey'}
                subtitle={newRoofSurvey
                  ? 'Tell us about your commercial roofing project.'
                  : variant === 'commercial-repair'
                    ? 'Tell us which rooms or units are affected and who can arrange roof access.'
                    : location
                      ? `Tell us where you see water in ${location.name} and when it started.`
                      : 'We’ll call you to arrange a visit.'}
                buttonText="Request my free survey"
                suggestMessageRef={suggest}
              />
            </div>
          </div>
        </div>
      </section>
      <section id="price">
        <div className="wrap split">
          <div className="cost">
            <h2>{newRoofSurvey ? 'Planning a commercial roof project' : commercial ? 'What goes into a commercial repair estimate?' : 'How much will my roof repair cost?'}</h2>
            <p>
              {newRoofSurvey
                ? 'Start with how the building is used, what equipment sits on the roof and how the crew can access it. Bring any plans or roof records you have to the survey.'
                : commercial
                  ? 'The survey is free. Repair pricing depends on the roof system, the extent of any wet materials and how crews can reach the work area while the building stays in use.'
                  : 'The survey is free. The repair price depends on access, materials and how far water has spread. Resetting one loose tile takes less work than lifting a whole section to replace wet wood underneath.'}
            </p>
            <div className="pricingDetails">
              {newRoofSurvey ? (
                <>
                  <h3>Compare roof systems</h3>
                  <p>Ask how the proposed system handles drainage, equipment supports and service access. For an existing building, include earlier leaks and repairs in the survey.</p>
                  <h3>Coordinate work at the property</h3>
                  <p>Confirm staging areas, tenant notices and hours when deliveries or work would disrupt operations.</p>
                </>
              ) : commercial ? (
                <>
                  <h3>What should the written scope include?</h3>
                  <p>Look for the source of the leak, photos, the areas being repaired and compatible materials. Ask which measures are temporary and who approves extra work if the crew finds wet insulation.</p>
                  <h3>How will the building stay accessible?</h3>
                  <p>Identify who can give the crew roof access and approve work. Flag operating hours, tenant notices, parking and loading zones before scheduling.</p>
                </>
              ) : (
                <>
                  <h3>When is a repair enough?</h3>
                  <p>
                    If the leak is isolated and the surrounding roof is sound, we can quote just that area. If
                    several areas keep leaking or the underlayment is failing across the roof, ask for a{' '}
                    <Link href="/roofing-services/roof-replacement">roof replacement</Link> price alongside the
                    repair estimate.
                  </p>
                  <h3>What will I pay for?</h3>
                  <p>
                    You’ll see photos and an itemized estimate before you approve work. Ask which items have a
                    fixed price, which are billed by the hour plus materials, and how you’ll approve additional
                    work if we uncover damage.
                  </p>
                </>
              )}
            </div>
            <a href="#request" className="btn">
              {commercial && !newRoofSurvey ? 'Request a repair survey' : 'Request a free survey'} <ArrowRight />
            </a>
          </div>
          <div className="pricingVideo">
            <Film
              id="estimate"
              video="i3MtmrGrJVw"
              title="Estimate vs. time and materials"
              active={active}
              selectFilm={selectFilm}
            />
            <p className="caption">
              {commercial
                ? 'See how fixed estimates and time-and-materials billing work before approving a scope.'
                : 'Target Roofing explains fixed estimates and billing for time and materials.'}
            </p>
          </div>
        </div>
      </section>
      <section id="how" className="wrap lesson">
        <div className="lessontext">
          <h2>{commercial ? 'How we trace a commercial roof leak' : 'Where is the water getting in?'}</h2>
          <p>
            {commercial
              ? 'We compare reports from affected rooms or units with the roof above. We check membrane seams, drains, flashings and equipment curbs. A controlled water test may help isolate the source.'
              : 'Water can run along a rafter before it stains your ceiling. We follow the water marks in the attic. If the source is still unclear, one technician wets a small area of the roof while another checks inside for drips.'}
          </p>
        </div>
        <div className="causes" role="group" aria-label="Watch a common cause of roof leaks">
          {leakGuides.map((item) => (
            <button
              key={item.video}
              aria-controls="sitework"
              aria-pressed={cause === item}
              onClick={() => {
                setCause(item)
                selectFilm('sitework')
              }}
            >
              <span>{item.title}</span>
              <Play fill="currentColor" />
              <small>{item.description}</small>
            </button>
          ))}
          {!newRoofSurvey && (
            <a className="suggest" href="#request" onClick={() => suggest.current?.(cause.message)}>
              {cause.cta} <ArrowRight />
            </a>
          )}
        </div>
        <Film id="sitework" video={cause.video} title={cause.title} active={active} selectFilm={selectFilm} />
      </section>
      <section id="repairs">
        <div className="wrap split">
          <div className="intro">
            <h2>{newRoofSurvey ? 'Commercial roof systems' : commercial ? 'Repairs for commercial roof systems' : 'Roof repairs by material'}</h2>
            <p>
              {commercial
                ? 'The existing roof determines which materials and repair methods will work. Explore examples for low-slope and metal systems.'
                : 'We repair shingle, tile, metal and flat roofs on homes, condos and commercial buildings. Select a roof type to watch Target’s guide.'}
            </p>
          </div>
          <div id="systems" role="group" aria-label="Choose a roof video">
            {roofGuides.map((item) => (
              <div key={item.href}>
                <h3>
                  <button
                    aria-controls="material"
                    aria-pressed={material === item}
                    onClick={() => {
                      setMaterial(item)
                      selectFilm('material')
                    }}
                  >
                    {item.title}
                    <Play fill="currentColor" />
                  </button>
                </h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
          <div className="guidefilm">
            <Film
              id="material"
              video={material.video}
              title={commercial && material.video === 'YAzIqPfd2I4' ? 'Flat roof repair' : material.title}
              active={active}
              selectFilm={selectFilm}
            />
            <div id="notes" aria-live="polite">
              <div>
                <Link href={material.href}>
                  More about {material.topic} <ArrowUpRight />
                </Link>
                <a
                  className="suggest"
                  href="#request"
                  onClick={() => suggest.current?.(
                    commercial
                      ? `We’d like to discuss ${material.topic} for our building.`
                      : 'I’d like a ' + material.title.toLowerCase() + ' estimate.'
                  )}
                >
                  {commercial ? 'Discuss this roof system' : `Get a ${material.title.toLowerCase()} estimate`} <ArrowRight />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {children}
      {dock && (
        <nav id="dock" aria-label="Roof repair shortcuts">
          <div className="wrap">
            <a className="jump" href="#price">
              Repair costs
            </a>
            <a className="jump" href="#how">
              Leak detection
            </a>
            <a className="jump" href="#repairs">
              Roof types
            </a>
            <a href="tel:+12393325707">
              <Phone /> 239-332-5707
            </a>
            <a className="btn" href="#request">
              Free <span className="dockExtra">roof</span> survey
            </a>
          </div>
        </nav>
      )}
    </div>
  )
}
