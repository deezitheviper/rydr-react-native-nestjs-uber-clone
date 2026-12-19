import { LocationSuggestion } from '@/types/type'
import {create} from 'axios'


const photon = create({
  baseURL: 'https://photon.komoot.io',
  timeout: 10000,
})

export const searchLocations = async (
  query: string,
  latitude?: number,
  longitude?: number,
  countryCode?: string,
  state?: string,
): Promise<LocationSuggestion[]> => {
  const response = await photon.get('/api/', {
    params: {
      q: query,
      limit: 6,
      lang: 'en',
      lat: latitude,
      lon: longitude,
    },
  })

  return response.data.features.filter((feature:any) => {
      const properties = feature.properties

  const matchesCountry =
    !countryCode ||
    properties.countrycode?.toUpperCase() === countryCode.toUpperCase()
  const matchesState =
    !state ||
    properties.state?.toLowerCase() === state.toLowerCase()

  return matchesCountry && matchesState
  })
  .map((feature: any) => {
    const [longitude, latitude] = feature.geometry.coordinates
    const properties = feature.properties

    const rawName = properties.name ?? ''
    const isPlusCode = /^[A-Z0-9]{4,}\+[A-Z0-9]{2,}$/i.test(rawName)

    const address = [
    isPlusCode ? null : rawName,
    properties.street,
    properties.district,
    properties.city || properties.locality,
    properties.state,
    properties.country,
    ]
    .filter(Boolean)
    .filter((value, index, array) => array.indexOf(value) === index)
    .join(', ')

    return {
      id: `${properties.osm_type ?? 'place'}-${properties.osm_id ?? `${longitude}-${latitude}`}`,
      name: isPlusCode ? address : rawName,
      address,
      latitude,
      longitude,
    }
  })
}