import type { CitySlug } from '@/lib/locations'

export type ProjectPhoto = {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
}

type Project = {
  slug: string; name: string; city: CitySlug; metric: string; system: string
  summary: string; record: string
  question?: string; guidance?: string
  details: [string, string][]; article?: string
  address: string
  service?: { href: string; label: string }
  completedOn?: string
  photo?: ProjectPhoto
  beforeAfter?: { before: ProjectPhoto; after: ProjectPhoto }
  additionalPhotos?: ProjectPhoto[]
}

export const caseStudies: Project[] = [
  {
    slug: 'salvation-army-fort-myers', name: 'Salvation Army', city: 'fort-myers',
    address: '2450 Fowler Street, Fort Myers, FL',
    metric: '5,000 sq ft', system: 'Steel deck replacement and TPO roofing',
    summary: 'At the Salvation Army office on Fowler Street, Target Roofing replaced 5,000 square feet of steel roof deck, installed insulation and added a TPO membrane.',
    record: 'The steel deck supports the layers above it. At 2450 Fowler Street, the scope extended below the waterproofing layer to the structure supporting it. Target Roofing reported completion in January 2019.',
    details: [['Deck replaced', '5,000 square feet of steel'], ['Insulation', 'New layer over the deck'], ['Roof covering', 'Thermoplastic polyolefin (TPO) membrane']],
    question: 'How much of the deck needs replacing?',
    guidance: 'Ask the contractor to mark the affected areas on a plan and separate deck work from membrane work in the estimate. The area of steel replaced is not necessarily the total roof area. Agree on how additional concealed damage will be documented and approved.',
    article: 'salvation-army-fort-myers-roof-deck-replacement',
    // Target Roofing's January 2019 project announcement published this photo.
    photo: {
      src: '/images/portfolio/salvation-army-fowler-street.jpg',
      alt: 'Aerial view of the white TPO roof on the Salvation Army building on Fowler Street',
      width: 855,
      height: 632,
    },
  },
  {
    slug: 'willow-glen-port-charlotte', name: 'Willow Glen', city: 'port-charlotte',
    address: 'Willow Glen Court, Port Charlotte, FL 33953',
    metric: '33 buildings', system: 'Condominium tile reroof',
    summary: 'Target Roofing reroofed 33 buildings at Willow Glen in Port Charlotte. Together the tile roofs covered 110,000 square feet.',
    record: 'One total describes the size of this project, but a condominium board also needs to understand the work by building. Willow Glen illustrates the difference between a single roof estimate and a community-wide scope.',
    details: [['Property', 'Condominium community'], ['Buildings', '33'], ['Combined roof area', '110,000 square feet']],
    question: 'How can a board keep track of 33 roofs?',
    guidance: 'Use the same building numbers on the roof plan, proposal, resident notices and completion photos. Ask for a separate sign-off for each building so that an open item on one roof does not get lost in the community total.',
    article: 'willow-glen-port-charlotte-tile-reroof',
    photo: {
      src: '/images/portfolio/willow-glen.jpg',
      alt: 'Aerial view of tile roofing work on Willow Glen condominium buildings',
      width: 460,
      height: 295,
    },
  },
  {
    slug: 'saint-ann-jubilee-center-naples', name: 'Saint Ann Jubilee Center', city: 'naples',
    address: '525 9th Avenue South, Naples, FL 34102',
    metric: '26,000 sq ft', system: 'TPO reroof',
    summary: 'Target Roofing completed a 26,000-square-foot TPO reroof at Saint Ann Jubilee Center, a church property in Naples.',
    record: 'The scope covered a new single-ply roof covering. TPO stands for thermoplastic polyolefin. On a roof of this size, the field of the membrane is only one part of a useful scope of work.',
    details: [['Property', 'Church facility'], ['Area reroofed', '26,000 square feet'], ['Roof covering', 'TPO membrane']],
    question: 'What should a TPO proposal show beyond square footage?',
    guidance: 'Ask for a plan identifying drains, edges, equipment curbs and penetrations. Compare how each proposal handles those transitions and how access to entrances will be managed during services and other gatherings.',
    article: 'saint-ann-jubilee-center-naples-tpo-reroof',
  },
  {
    slug: 'bermuda-club-building-b-fort-myers', name: 'Bermuda Club Building B', city: 'fort-myers',
    address: '5959 Winkler Road, Fort Myers, FL 33919',
    completedOn: '2026-10-01',
    metric: 'Building B', system: 'Condominium roof replacement',
    summary: 'Target Roofing replaced the flat roof on Building B at Bermuda Club in Fort Myers.',
    record: 'The before photo shows the existing roof surface near the rooftop equipment and raised wall. The after photos show the new white roof surface around the equipment and along the roof edges.',
    details: [['Property', 'Condominium'], ['Scope', 'Flat roof replacement']],
    // ProLine 1277; CompanyCam 113159752.
    beforeAfter: {
      before: { src: '/images/portfolio/bermuda-club-b-before.jpg', alt: 'Original flat roof at Bermuda Club Building B beside a raised wall and rooftop equipment', width: 750, height: 1000 },
      after: { src: '/images/portfolio/bermuda-club-b-after.jpg', alt: 'New white roof at Bermuda Club Building B surrounding the rooftop equipment', width: 750, height: 1000 },
    },
    additionalPhotos: [
      { src: '/images/portfolio/bermuda-club-b-detail.jpg', alt: 'Another view of the completed white roof and raised walls at Bermuda Club Building B', width: 750, height: 1000, caption: 'Completed roof from the opposite side' },
    ],
  },
  {
    slug: 'parcel-c-naples', name: 'Parcel C', city: 'naples',
    address: '325 12th Street South, Naples, FL 34102',
    completedOn: '2026-10-01',
    metric: 'New construction', system: 'Flat roofing',
    summary: 'Target Roofing installed a flat roof on the new Parcel C building in Naples.',
    record: 'This new-construction project shows the roof deck before the roof covering was installed and the finished roof surface, including the drainage openings and rooftop penetrations.',
    details: [['Scope', 'New flat roof'], ['Property', 'New construction']],
    service: { href: '/roofing-services#new-roofs', label: 'New construction roofing' },
    // ProLine 2758 (completion stage); CompanyCam 102692096.
    beforeAfter: {
      before: { src: '/images/portfolio/naples-parcel-c-before.jpg', alt: 'Exposed metal roof deck before roofing installation at Parcel C in Naples', width: 1000, height: 750 },
      after: { src: '/images/portfolio/naples-parcel-c-after.jpg', alt: 'Finished white roof surface against a parapet and drainage opening at Parcel C', width: 750, height: 1000 },
    },
    additionalPhotos: [
      { src: '/images/portfolio/naples-parcel-c-detail.jpg', alt: 'Finished roofing detail around a rooftop penetration at Parcel C', width: 750, height: 1000, caption: 'Roof detail at a rooftop penetration' },
    ],
  },
  {
    slug: 'lake-kennedy-recreation-center-cape-coral', name: 'Lake Kennedy Recreation Center', city: 'cape-coral',
    address: '400 Santa Barbara Boulevard, Cape Coral, FL 33991',
    completedOn: '2026-07-16',
    metric: 'City facility', system: 'Roof replacement and carport repairs',
    summary: 'Target Roofing replaced roofing and repaired the covered entrance at Lake Kennedy Recreation Center in Cape Coral.',
    record: 'The project covered roof replacement and carport repairs. The photos document the recreation center’s covered entrance before and after the work.',
    details: [['Property', 'City recreation center'], ['Scope', 'Roof replacement and carport repairs']],
    // ProLine 2302; CompanyCam 98271270.
    beforeAfter: {
      before: { src: '/images/portfolio/lake-kennedy-before.jpg', alt: 'Covered entrance to Lake Kennedy Recreation Center before roof and carport work', width: 750, height: 1000 },
      after: { src: '/images/portfolio/lake-kennedy-after.jpg', alt: 'Repaired covered entrance above the main doors at Lake Kennedy Recreation Center', width: 1000, height: 750 },
    },
    additionalPhotos: [
      { src: '/images/portfolio/lake-kennedy-detail.jpg', alt: 'Side view of the completed covered entrance and trim at Lake Kennedy Recreation Center', width: 1000, height: 750, caption: 'Side view of the repaired entrance' },
    ],
  },
  {
    slug: 'davis-village-naples', name: 'Davis Village', city: 'naples',
    address: '2800 Davis Boulevard, Naples, FL 34104',
    completedOn: '2026-12-18',
    metric: 'Retail plaza', system: 'Flat roof replacement',
    summary: 'Target Roofing replaced flat roofing at the 2800 Davis Boulevard building in the Davis Village retail plaza.',
    record: 'The photos show the old flat roof as materials arrived and the new white roof surface beside the green metal roof.',
    details: [['Property', 'Retail plaza'], ['Scope shown', 'Flat roof replacement at 2800 Davis Boulevard']],
    // ProLine 1946; CompanyCam 110612558 for the 2800 building.
    beforeAfter: {
      before: { src: '/images/portfolio/davis-village-before.jpg', alt: 'Existing dark flat roof at Davis Village as the crew lifts materials onto the building', width: 750, height: 1000 },
      after: { src: '/images/portfolio/davis-village-after.jpg', alt: 'White replacement roof surface beside the green metal roof at Davis Village', width: 563, height: 1000 },
    },
    additionalPhotos: [
      { src: '/images/portfolio/davis-village-detail.jpg', alt: 'Finished white roof and flashing at a support below the green metal roof', width: 750, height: 1000, caption: 'Roofing detail at a metal roof support' },
    ],
  },
  {
    slug: 'fifth-avenue-south-naples', name: '531 Fifth Avenue South', city: 'naples',
    address: '531 5th Avenue South, Naples, FL 34102',
    completedOn: '2026-10-22',
    metric: 'Commercial property', system: 'Flat roof replacement',
    summary: 'Target Roofing replaced the flat roof at 531 Fifth Avenue South in downtown Naples.',
    record: 'The crew documented the original dark roof before installing the replacement covering. The finished photos show the new white roof surface and its edge at the service lane.',
    details: [['Property', 'Downtown commercial building'], ['Scope', 'Flat roof replacement']],
    // ProLine 2830 (paid and closed); CompanyCam 109390055 documents finished roof on October 22.
    beforeAfter: {
      before: { src: '/images/portfolio/fifth-avenue-south-before.jpg', alt: 'Original dark flat roof and rooftop equipment at 531 Fifth Avenue South before replacement', width: 750, height: 1000 },
      after: { src: '/images/portfolio/fifth-avenue-south-after.jpg', alt: 'Completed white flat roof at 531 Fifth Avenue South in Naples', width: 1000, height: 750 },
    },
    additionalPhotos: [
      { src: '/images/portfolio/fifth-avenue-south-detail.jpg', alt: 'Roof edge and a small penetration on the replacement roof at 531 Fifth Avenue South', width: 750, height: 1000, caption: 'Finished roof edge along the service lane' },
    ],
  },
]
export const projectPath = (project: Project) => '/our-projects/' + project.slug

export const projectCover = (project: Project) => project.beforeAfter?.after ?? project.photo
