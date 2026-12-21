'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Phone, Play } from 'lucide-react'
import InlineLeadForm from '@/components/InlineLeadForm'
import { causes, materials } from './guides'

type VideoApi = {
  Player: new (
    element: HTMLIFrameElement,
    options: {
      events: {
        onReady: (event: { target: { getPlayerState: () => number } }) => void
        onError: () => void
        onAutoplayBlocked: () => void
        onStateChange: (event: { data: number }) => void
      }
    },
  ) => { destroy: () => void; getPlayerState: () => number }
}

let api: Promise<VideoApi> | undefined

function loadVideoApi() {
  const host = window as Window & { YT?: VideoApi; onYouTubeIframeAPIReady?: () => void }
  if (host.YT?.Player) return Promise.resolve(host.YT)
  if (!api)
    api = new Promise<VideoApi>((resolve, reject) => {
      const previous = host.onYouTubeIframeAPIReady
      host.onYouTubeIframeAPIReady = () => {
        if (host.YT) resolve(host.YT)
        previous?.()
      }
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.onerror = reject
      document.head.appendChild(script)
    })
  return api
}

function Film({
  id,
  video,
  title,
  active,
  start = 0,
}: {
  id: string
  video: string
  title: string
  active: string
  start?: number
}) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [failed, setFailed] = useState('')
  const [ready, setReady] = useState(false)
  const poster =
    video === 'Ywio4IhCQPI'
      ? 'maxres3'
      : ['PcOjfh7VgKY', 'LVp8_u9TXA8', 'YAzIqPfd2I4'].includes(video)
        ? 'hqdefault'
        : 'maxresdefault'
  const playing = id === active && failed !== video
  useEffect(() => {
    const element = frame.current
    if (!element || !playing) return
    let player: InstanceType<VideoApi['Player']> | undefined
    let cancelled = false
    function fallback() {
      if (!cancelled) setFailed(video)
    }
    // Autoplay can begin before the API attaches its event listeners.
    const timeout = window.setTimeout(() => {
      if (player && player.getPlayerState() >= 0) reveal()
      else fallback()
    }, 8500)
    function reveal() {
      clearTimeout(timeout)
      if (!cancelled) setReady(true)
    }
    loadVideoApi()
      .then((yt) => {
        if (cancelled) return
        player = new yt.Player(element, {
          events: {
            onReady: ({ target }) => {
              if (target.getPlayerState() === 1) reveal()
            },
            onError: fallback,
            onAutoplayBlocked: reveal,
            onStateChange: ({ data }) => {
              if (data === 1 || data === 2 || data === 5) reveal()
            },
          },
        })
      })
      .catch(fallback)
    return () => {
      cancelled = true
      clearTimeout(timeout)
      if (!element.isConnected) player?.destroy()
    }
  }, [playing, video])
  return (
    <figure className="movie" id={id}>
      {playing && (
        <iframe
          key={video}
          ref={frame}
          title={title + ' | Target Roofing'}
          src={`https://www.youtube.com/embed/${video}?enablejsapi=1&playsinline=1&mute=1&cc_load_policy=1&rel=0&autoplay=1&start=${start}&loop=1&playlist=${video}`}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          onError={() => setFailed(video)}
        />
      )}
      {(!playing || !ready) && (
        <a
          href={`https://www.youtube.com/watch?v=${video}&t=${start}s`}
          target="_blank"
          rel="noopener"
          aria-label={`Watch ${title} on YouTube`}
          style={{ backgroundImage: `url(https://img.youtube.com/vi/${video}/${poster}.jpg)` }}
        >
          <Play fill="currentColor" />
          {failed === video && <span>Watch on YouTube ↗</span>}
        </a>
      )}
    </figure>
  )
}

function showFilm(id: string) {
  requestAnimationFrame(() => {
    const film = document.getElementById(id)
    if (!film) return
    const rect = film.getBoundingClientRect()
    if (rect.top < 140 || rect.bottom > window.innerHeight - 76) film.scrollIntoView({ block: 'center' })
  })
}

export default function RepairExperience({ children }: { children: ReactNode }) {
  const suggest = useRef<((message: string) => void) | null>(null)
  const [cause, setCause] = useState(causes[0])
  const [material, setMaterial] = useState(materials[0])
  const [active, setActive] = useState('primary')
  const [dock, setDock] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = root.current!
    const request = container.querySelector('#request')!
    const contact = container.querySelector('#contact')!
    const films = container.querySelectorAll<HTMLElement>('.movie')
    function openCommercial() {
      if (location.hash === '#commercial-repair') {
        container.querySelector<HTMLDetailsElement>('#commercial-repair')!.open = true
      }
    }
    openCommercial()
    // Mount only the closest visible player so another video never plays offscreen.
    let frame = 0
    function update() {
      frame = 0
      const showDock =
        request.getBoundingClientRect().bottom < 120 &&
        contact.getBoundingClientRect().top > innerHeight - 110
      setDock(showDock)
      const bottom = innerHeight - (showDock ? 70 : 0)
      let closest = ''
      let distance = Infinity
      if (!document.hidden)
        for (const film of films) {
          const rect = film.getBoundingClientRect()
          const visible = Math.min(bottom, rect.bottom) - Math.max(120, rect.top)
          const delta = Math.abs(rect.top + rect.bottom - bottom - 120)
          if (
            (visible >= Math.min(bottom - 120, rect.height) * 0.45 ||
              (scrollY < 5 && film.id === 'primary' && visible > 80)) &&
            delta < distance
          ) {
            closest = film.id
            distance = delta
          }
        }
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
              Roof repair in Fort Myers <span>&amp; Southwest Florida</span>
            </h1>
            <p>Get photos of the damage and an itemized repair estimate before you decide.</p>
            <Film
              id="primary"
              video="Ywio4IhCQPI"
              title="What happens during a roof repair visit"
              active={active}
              start={9}
            />
            <div className="buttons">
              <a className="btn" href="tel:+12393325707">
                <Phone /> <span>Call </span>239-332-5707
              </a>
              <a className="btn line" href="#request">
                Free roof survey <ArrowRight />
              </a>
              <a className="quickreview" href="#reviews">
                <span aria-hidden="true">★</span> Read a customer review
              </a>
            </div>
          </div>
          <div id="request" tabIndex={-1}>
            <div id="lead-form">
              <InlineLeadForm
                defaultService="repairs"
                repairType="residential"
                darkTheme
                headingLevel={2}
                title="Get a free roof survey"
                subtitle="We’ll call you to arrange a visit."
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
            <h2>How much will my roof repair cost?</h2>
            <p>
              The survey is free. The repair price depends on access, materials and how far water has spread.
              Resetting one loose tile takes less work than lifting a whole section to replace wet wood
              underneath.
            </p>
            <div className="pricingDetails">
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
            </div>
            <a href="#request" className="btn">
              Request a free survey <ArrowRight />
            </a>
          </div>
          <div className="pricingVideo">
            <Film id="estimate" video="i3MtmrGrJVw" title="Estimate vs. time and materials" active={active} />
            <p className="caption">
              Target Roofing explains fixed estimates and billing for time and materials.
            </p>
          </div>
        </div>
      </section>
      <section id="how" className="wrap lesson">
        <div className="lessontext">
          <h2>Where is the water getting in?</h2>
          <p>
            Water can run along a rafter before it stains your ceiling. We follow the water marks in the
            attic. If the source is still unclear, one technician wets a small area of the roof while another
            checks inside for drips.
          </p>
        </div>
        <div className="causes" role="group" aria-label="Watch a common cause of roof leaks">
          {causes.map((item) => (
            <button
              key={item.video}
              aria-controls="sitework"
              aria-pressed={cause === item}
              onClick={() => {
                setCause(item)
                showFilm('sitework')
              }}
            >
              <span>{item.title}</span>
              <Play fill="currentColor" />
              <small>{item.description}</small>
            </button>
          ))}
          <a className="suggest" href="#request" onClick={() => suggest.current?.(cause.message)}>
            {cause.cta} <ArrowRight />
          </a>
        </div>
        <Film key={cause.video} id="sitework" video={cause.video} title={cause.title} active={active} />
      </section>
      <section id="repairs">
        <div className="wrap split">
          <div className="intro">
            <h2>Roof repairs by material</h2>
            <p>
              We repair shingle, tile, metal and flat roofs on homes, condos and commercial buildings. Select
              a roof type to watch Target’s guide.
            </p>
          </div>
          <div id="systems" role="group" aria-label="Choose a roof video">
            {materials.map((item) => (
              <div key={item.video}>
                <h3>
                  <button
                    aria-controls="material"
                    aria-pressed={material === item}
                    onClick={() => {
                      setMaterial(item)
                      showFilm('material')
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
              key={material.video}
              id="material"
              video={material.video}
              title={material.title}
              active={active}
            />
            <div id="notes" aria-live="polite">
              <div>
                <Link href={material.href}>
                  More about {material.topic} <ArrowUpRight />
                </Link>
                <a
                  className="suggest"
                  href="#request"
                  onClick={() =>
                    suggest.current?.('I’d like a ' + material.title.toLowerCase() + ' estimate.')
                  }
                >
                  Get a {material.title.toLowerCase()} estimate <ArrowRight />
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
