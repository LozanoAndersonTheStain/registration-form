import type { Country } from '@/types'

interface CountryApiResponse {
  cca2: string
  name: {
    common: string
  }
  flags: {
    svg: string
  }
  capital?: string[]
  subregion?: string
  region?: string
}

interface CountryWithCities extends Country {
  cities: string[]
}

const REST_COUNTRIES_API = 'https://restcountries.com/v3.1'

export const countriesService = {
  async getAllCountries(): Promise<Country[]> {
    try {
      const response = await fetch(`${REST_COUNTRIES_API}/all?fields=name,cca2,flags`)

      if (!response.ok) throw new Error('Error al obtener los países')

      const data = await response.json()

      return data
        .map((country: CountryApiResponse) => ({
          code: country.cca2,
          name: country.name.common,
          flag: country.flags.svg || country.flags,
        }))
        .sort((a: Country, b: Country) => a.name.localeCompare(b.name))
    } catch (error) {
      console.error('Error fetching countries:', error)
      throw error
    }
  },

  async getCountriesByRegion(region: string = 'americas'): Promise<Country[]> {
    try {
      const response = await fetch(`${REST_COUNTRIES_API}/region/${region}?fields=name,cca2,flags`)

      if (!response.ok) throw new Error('Error al obtener los países por región')

      const data = await response.json()

      return data
        .map((country: CountryApiResponse) => ({
          code: country.cca2,
          name: country.name.common,
          flag: country.flags.svg || country.flags,
        }))
        .sort((a: Country, b: Country) => a.name.localeCompare(b.name))
    } catch (error) {
      console.error(`Error fetching countries for region ${region}:`, error)
      throw error
    }
  },

  async getCountriesWithCities(region: string = 'americas'): Promise<CountryWithCities[]> {
    try {
      const response = await fetch(
        `${REST_COUNTRIES_API}/region/${region}?fields=name,cca2,flags,capital`
      )

      if (!response.ok) throw new Error('Error al obtener los países con ciudades')

      const data = await response.json()

      return data
        .map((country: CountryApiResponse) => ({
          code: country.cca2,
          name: country.name.common,
          flag: country.flags.svg || country.flags,
          cities: country.capital || []
        }))
        .sort((a: CountryWithCities, b: CountryWithCities) => a.name.localeCompare(b.name))
    } catch (error) {
      console.error('Error fetching countries with cities:', error)
      throw error
    }
  }
}
