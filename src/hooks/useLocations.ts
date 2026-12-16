import { getLocations } from '../services/locationService'
import type { Location } from '../types/models'
import { useFetch } from './useFetch'

const NO_LOCATIONS: Location[] = []
let cachedRequest: Promise<Location[]> | null = null

// Shared between every SearchBar on the page; a failed request is dropped so the next mount retries.
const fetchLocations = () => {
  cachedRequest ??= getLocations().catch((error) => {
    cachedRequest = null
    throw error
  })
  return cachedRequest
}

export const useLocations = () => useFetch(fetchLocations, NO_LOCATIONS)
