import type { ReactNode } from 'react'
import Link from 'next/link'
import InlineLeadForm from '@/components/InlineLeadForm'
import RepairExperience from '@/app/roofing-services/roof-repair/RepairExperience'
import RepairServiceDetails from '@/app/roofing-services/roof-repair/RepairServiceDetails'

const questions = [
  { q: 'Can a commercial roof be repaired instead of replaced?', a: 'A localized defect may be repairable when the surrounding roof assembly remains suitable. Recurring leaks, deteriorated areas or moisture within the assembly need a broader evaluation. Ask for the findings, proposed repair boundaries and limitations before comparing repair with replacement.' },
  { q: 'What should I send with a leak repair request?', a: 'Share the building address, affected rooms or roof areas, when water appears, recent rooftop work and earlier repair records. Interior photos taken from a safe location can help describe the issue. Include the property contact and any access or tenant restrictions.' },
  { q: 'Does a repair include a warranty?', a: 'Review the written workmanship and material terms for the proposed repair. An existing roof warranty may affect who can perform work and what details are approved. A repair does not automatically renew or extend a roof-system warranty.' },
  { q: 'Can repairs be coordinated around tenants or residents?', a: 'Discuss operating hours, tenant notices, loading areas, roof access and areas requiring protection. Confirm the proposed sequence and restrictions with the project team. Scheduling and any temporary measures depend on weather, access and the condition found.' },
]

interface CommercialRepairLocation {
  name: string
  area: string
  canRequestRepair: boolean
  faqs: { q: string; a: string }[]
  planning: ReactNode
  review?: { text: string; name: string }
}

export default function CommercialRepairLayout({ location }: { location?: CommercialRepairLocation }) {
  const canRequestRepair = location?.canRequestRepair ?? true

  return (
    <RepairExperience
      location={location ?? { name: 'Southwest Florida', area: 'Southwest Florida' }}
      variant={canRequestRepair ? 'commercial-repair' : 'commercial-roofing'}
    >
      <RepairServiceDetails
        questions={location?.faqs ?? questions}
        title="Commercial roof repair questions"
        location={location?.name}
        review={location?.review}
        localDetails={
          <>
            <details>
              <summary>Where is commercial roof repair available?</summary>
              <p>Target Roofing serves businesses, condominiums and HOAs in Lee, Collier, Charlotte and Sarasota counties for commercial roof repair.</p>
            </details>
            <details>
              <summary>What should a commercial repair scope cover?</summary>
              <p>Confirm the evaluated areas, repair locations, materials, compatibility with the existing roof and any follow-up. Discuss tenant access, rooftop equipment, operating hours, temporary measures and how changes will be approved.</p>
              <p><a href="/resources/property-manager-roof-leak-checklist.pdf">Property manager roof leak checklist (PDF)</a></p>
              <p><Link href="/roofing-services/roof-inspections-surveys">Commercial roof inspection options</Link> · <Link href="/commercial-hoa-roof-maintenance">Commercial and HOA roof maintenance</Link></p>
              <p><Link href="/roofing-services/tpo-pvc-membrane-roofing">TPO and PVC membrane roofs</Link> · <Link href="/roofing-services/built-up-roofing-bur">Built-up and modified bitumen roofs</Link></p>
            </details>
            {location?.planning}
            {location && canRequestRepair && (
              <div id="free-survey" className="mt-8 scroll-mt-[136px]">
                <InlineLeadForm
                  defaultService="new-roofs"
                  formId="new-roof-survey"
                  title="Request a new commercial roof survey"
                  subtitle={`Tell us about your commercial roofing project in ${location.name}.`}
                  buttonText="Submit Estimate Request"
                />
              </div>
            )}
          </>
        }
      />
    </RepairExperience>
  )
}
