import type { Metadata } from 'next'
import CommercialRepairLayout from './CommercialRepairLayout'

export const metadata: Metadata = {
  title: 'Commercial Roof Repair in Southwest Florida',
  description: 'Commercial roof leak repair for businesses, condominiums and HOAs in Lee, Collier, Charlotte and Sarasota counties. Plan diagnosis, repair scope and occupied-building access.',
  alternates: { canonical: '/roofing-services/commercial-roof-repair' },
  openGraph: {
    title: 'Commercial Roof Repair | Target Roofing',
    description: 'A clear next step for roof leaks, recurring water entry and repair planning at occupied commercial properties.',
    url: 'https://targetroofers.com/roofing-services/commercial-roof-repair',
  },
}

export default function CommercialRoofRepairPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Service', name: 'Commercial Roof Repair',
      url: 'https://targetroofers.com/roofing-services/commercial-roof-repair',
      description: 'Commercial roof repair evaluation and planning for businesses, condominiums and HOAs in Southwest Florida.',
      provider: { '@type': 'RoofingContractor', '@id': 'https://targetroofers.com', name: 'Target Roofing' },
      areaServed: ['Lee', 'Collier', 'Charlotte', 'Sarasota'].map(name => ({ '@type': 'AdministrativeArea', name: `${name} County, Florida` })),
      serviceType: 'Commercial Roof Repair',
    }) }} />
    <CommercialRepairLayout />
  </>
}
