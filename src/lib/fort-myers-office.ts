const streetAddress = '6830 Porto Fino Circle, Suite 2'
const city = 'Fort Myers'
const state = 'FL'
const zip = '33912'
const cityLine = `${city}, ${state} ${zip}`

export const fortMyersOffice = {
  name: 'Fort Myers Office',
  path: '/locations/fort-myers-office',
  streetAddress,
  city,
  state,
  zip,
  cityLine,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${streetAddress}, ${cityLine}`)}`,
}
