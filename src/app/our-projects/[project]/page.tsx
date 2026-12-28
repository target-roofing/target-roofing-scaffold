import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumbs from '@/components/Breadcrumbs'
import { caseStudies, projectPath, type ProjectPhoto } from '@/data/project-studies'
import { CITY_MAP } from '@/lib/locations'

type Props = { params: Promise<{ project: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ project: slug }))
}
async function findProject({ params }: Props) {
  const { project } = await params
  return caseStudies.find(p => p.slug === project) ?? notFound()
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await findProject(props)
  const title = p.name + ' | ' + CITY_MAP[p.city].name + ' Roofing Project'
  const description = p.summary
  return { title, description, alternates: { canonical: projectPath(p) },
    openGraph: { title, description, url: projectPath(p), type: 'article' },
    twitter: { card: 'summary', title, description } }
}

function Photo({ photo, label }: { photo: ProjectPhoto; label?: string }) {
  return <figure>
    <div className="overflow-hidden rounded bg-[var(--gray-100)]">
      <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
        className="aspect-[4/3] w-full object-contain" sizes="(min-width: 768px) 40vw, 100vw" />
    </div>
    {(label || photo.caption) && <figcaption className="mt-2 text-sm text-[var(--gray-700)]">
      {label && <strong className="block text-base">{label}</strong>}
      {photo.caption}
    </figcaption>}
  </figure>
}

const link = 'text-[var(--red)] font-bold underline underline-offset-4'
export default async function ProjectPage(props: Props) {
  const p = await findProject(props)
  const city = CITY_MAP[p.city].name
  const service = p.service ?? {
    href: '/locations/' + p.city + '/roof-replacement',
    label: 'Roof replacement in ' + city,
  }
  return <article>
    <div className="mx-auto max-w-6xl px-5 py-4"><Breadcrumbs items={[{ name: 'Our Projects', href: '/our-projects' }, { name: p.name }]} /></div>
    <header className="bg-[var(--black)] text-white py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5 grid gap-8 md:grid-cols-[2fr_1fr] items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-[var(--gray-300)]">{city}, Florida · {p.system}</p>
          <h1 className="my-5 text-4xl md:text-6xl font-bold uppercase font-[family-name:var(--font-display)]">{p.name}</h1>
          <p className="text-xl leading-relaxed max-w-2xl">{p.summary}</p>
          <p className="mt-4 text-base text-[var(--gray-300)]">{p.address}</p>
        </div>
        <div className="border-l-4 border-[var(--red)] pl-6">
          <div className="font-[family-name:var(--font-display)] text-4xl font-bold">{p.metric}</div>
          <p className="mt-2 text-[var(--gray-300)]">{p.system}</p>
        </div>
      </div>
    </header>
    {(p.beforeAfter || p.photo || p.additionalPhotos?.length) && <section aria-labelledby="project-photos" className="mx-auto max-w-6xl px-5 pt-10">
      <h2 id="project-photos" className="mb-4 text-3xl font-bold font-[family-name:var(--font-display)]">Project photos</h2>
      {p.photo && <div className="mb-5 max-w-2xl"><Photo photo={p.photo} /></div>}
      {p.beforeAfter && <div className="grid items-start gap-5 sm:grid-cols-2">
        <Photo photo={p.beforeAfter.before} label="Before" />
        <Photo photo={p.beforeAfter.after} label="After" />
      </div>}
      {!!p.additionalPhotos?.length && <div className="mt-5 grid items-start gap-5 sm:grid-cols-2">
        {p.additionalPhotos.map(photo => <Photo key={photo.src} photo={photo} />)}
      </div>}
    </section>}
    <div className="mx-auto max-w-6xl px-5 py-12 grid md:grid-cols-[3fr_2fr] gap-10">
      <section className="space-y-5 text-lg leading-relaxed">
        <h2 className="text-3xl font-bold font-[family-name:var(--font-display)]">Project scope</h2>
        <p>{p.record}</p>
        {p.question && p.guidance && <>
          <h2 className="pt-4 text-2xl font-bold font-[family-name:var(--font-display)]">{p.question}</h2>
          <p>{p.guidance}</p>
        </>}
        {p.article && <Link href={'/target-news/' + p.article} className={link}>Read the original project summary</Link>}
      </section>
      <aside className="self-start bg-[var(--gray-50)] border-t-4 border-[var(--red)] px-6 py-3">
        <dl>{p.details.map(([label, value]) => <div className="border-b border-[var(--gray-200)] py-4" key={label}>
          <dt className="text-xs uppercase tracking-widest font-bold">{label}</dt><dd className="mt-1 text-lg">{value}</dd>
        </div>)}</dl>
        <nav aria-label="Related roofing services" className="flex flex-col gap-4 py-5">
          <Link className={link} href={service.href}>{service.label}</Link>
          {!p.service && <Link className={link} href="/roofing-services/roof-replacement">Compare replacement options</Link>}
          <Link className={link} href="/our-projects">All projects</Link>
        </nav>
      </aside>
    </div>
  </article>
}
