import type { CitySlug } from '@/lib/locations'

type Project = {
  slug: string; name: string; city: CitySlug; metric: string; system: string
  summary: string; record: string; question: string; guidance: string
  details: [string, string][]; article: string
  photo?: { src: string; alt: string; width: number; height: number }
}

export const caseStudies: Project[] = [
  {
    slug: 'salvation-army-fort-myers', name: 'Salvation Army', city: 'fort-myers',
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
    metric: '26,000 sq ft', system: 'TPO reroof',
    summary: 'Target Roofing completed a 26,000-square-foot TPO reroof at Saint Ann Jubilee Center, a church property in Naples.',
    record: 'The scope covered a new single-ply roof covering. TPO stands for thermoplastic polyolefin. On a roof of this size, the field of the membrane is only one part of a useful scope of work.',
    details: [['Property', 'Church facility'], ['Area reroofed', '26,000 square feet'], ['Roof covering', 'TPO membrane']],
    question: 'What should a TPO proposal show beyond square footage?',
    guidance: 'Ask for a plan identifying drains, edges, equipment curbs and penetrations. Compare how each proposal handles those transitions and how access to entrances will be managed during services and other gatherings.',
    article: 'saint-ann-jubilee-center-naples-tpo-reroof',
  },
]
export const projectPath = (project: Project) => '/our-projects/' + project.slug
