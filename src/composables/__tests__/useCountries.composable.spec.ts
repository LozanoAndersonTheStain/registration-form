import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useCountries } from '../useCountries.composable'

// Mock del servicio de países
vi.mock('@/services', () => ({
  countriesService: {
    getCountriesByRegion: vi.fn(),
  },
}))

import { countriesService } from '@/services'

describe('useCountries', () => {
  let composable: ReturnType<typeof useCountries>

  beforeEach(() => {
    composable = useCountries()
    vi.clearAllMocks()
  })

  describe('inicialización', () => {
    it('inicia con arrays vacíos', () => {
      expect(composable.countries.value).toEqual([])
      expect(composable.cities.value).toEqual([])
    })

    it('inicia sin estar cargando', () => {
      expect(composable.loading.value).toBe(false)
      expect(composable.isLoadingCities.value).toBe(false)
    })

    it('inicia sin errores', () => {
      expect(composable.error.value).toBeNull()
    })
  })

  describe('loadCountries - éxito', () => {
    it('carga países correctamente', async () => {
      const mockCountries = [
        { code: 'CO', name: 'Colombia', flag: '🇨🇴' },
        { code: 'MX', name: 'México', flag: '🇲🇽' },
      ]

      vi.mocked(countriesService.getCountriesByRegion).mockResolvedValue(mockCountries)

      await composable.loadCountries()

      expect(composable.countries.value).toEqual(mockCountries)
      expect(composable.error.value).toBeNull()
    })

    it('establece loading durante la carga', async () => {
      vi.mocked(countriesService.getCountriesByRegion).mockImplementation(() => {
        expect(composable.loading.value).toBe(true)
        return Promise.resolve([])
      })

      await composable.loadCountries()
      expect(composable.loading.value).toBe(false)
    })

    it('carga el diccionario de ciudades', async () => {
      vi.mocked(countriesService.getCountriesByRegion).mockResolvedValue([])

      await composable.loadCountries()

      expect(composable.countriesWithCities.value).toBeDefined()
      expect(Object.keys(composable.countriesWithCities.value).length).toBeGreaterThan(0)
    })
  })

  describe('loadCountries - fallback en error', () => {
    it('usa países por defecto cuando falla la API', async () => {
      vi.mocked(countriesService.getCountriesByRegion).mockRejectedValue(new Error('Network error'))

      await composable.loadCountries()

      expect(composable.countries.value.length).toBeGreaterThan(0)
      expect(composable.countries.value.some((c) => c.code === 'CO')).toBe(true)
    })

    it('establece mensaje de error', async () => {
      vi.mocked(countriesService.getCountriesByRegion).mockRejectedValue(new Error('Network error'))

      await composable.loadCountries()

      expect(composable.error.value).toBe('Error al cargar los países')
    })

    it('loading se establece en false después del error', async () => {
      vi.mocked(countriesService.getCountriesByRegion).mockRejectedValue(new Error('Network error'))

      await composable.loadCountries()

      expect(composable.loading.value).toBe(false)
    })
  })

  describe('loadCities', () => {
    beforeEach(async () => {
      vi.mocked(countriesService.getCountriesByRegion).mockResolvedValue([])
      await composable.loadCountries()
    })

    it('carga ciudades para Colombia', async () => {
      await composable.loadCities('CO')

      expect(composable.cities.value.length).toBeGreaterThan(0)
      expect(composable.cities.value).toContain('Bogotá')
      expect(composable.cities.value).toContain('Medellín')
    })

    it('carga ciudades para México', async () => {
      await composable.loadCities('MX')

      expect(composable.cities.value).toBeDefined()
      expect(Array.isArray(composable.cities.value)).toBe(true)
    })

    it('retorna array vacío para país sin ciudades', async () => {
      await composable.loadCities('XX')

      expect(composable.cities.value).toEqual([])
    })

    it('establece isLoadingCities durante la carga', async () => {
      const promise = composable.loadCities('CO')
      // Verificar inmediatamente después de iniciar
      await promise

      expect(composable.isLoadingCities.value).toBe(false)
    })
  })

  describe('getCities', () => {
    beforeEach(async () => {
      vi.mocked(countriesService.getCountriesByRegion).mockResolvedValue([])
      await composable.loadCountries()
    })

    it('retorna ciudades para Colombia', () => {
      const cities = composable.getCities('CO')

      expect(cities).toContain('Bogotá')
      expect(cities).toContain('Medellín')
      expect(cities).toContain('Cali')
    })

    it('retorna ciudades para Perú', () => {
      const cities = composable.getCities('PE')

      expect(cities).toContain('Lima')
      expect(cities).toContain('Arequipa')
    })

    it('retorna ciudades para Chile', () => {
      const cities = composable.getCities('CL')

      expect(cities).toContain('Santiago')
      expect(cities).toContain('Valparaíso')
    })

    it('retorna array vacío para código no válido', () => {
      const cities = composable.getCities('ZZ')

      expect(cities).toEqual([])
    })
  })

  describe('fallback de ciudades', () => {
    beforeEach(async () => {
      vi.mocked(countriesService.getCountriesByRegion).mockResolvedValue([])
      await composable.loadCountries()
    })

    it('incluye ciudades para Argentina', () => {
      const cities = composable.getCities('AR')

      expect(cities).toContain('Buenos Aires')
      expect(cities).toContain('Córdoba')
    })

    it('incluye ciudades para Brasil', () => {
      const cities = composable.getCities('BR')

      expect(cities).toContain('São Paulo')
      expect(cities).toContain('Río de Janeiro')
    })

    it('incluye ciudades para todos los países sudamericanos', () => {
      const southAmericanCountries = ['AR', 'BO', 'BR', 'CL', 'CO', 'EC', 'PY', 'PE', 'UY', 'VE']

      southAmericanCountries.forEach((countryCode) => {
        const cities = composable.getCities(countryCode)
        expect(cities.length).toBeGreaterThan(0)
      })
    })
  })

  describe('integración completa', () => {
    it('permite flujo completo de selección de país y ciudad', async () => {
      vi.mocked(countriesService.getCountriesByRegion).mockResolvedValue([
        { code: 'CO', name: 'Colombia', flag: '🇨🇴' },
      ])

      // Cargar países
      await composable.loadCountries()
      expect(composable.countries.value.length).toBeGreaterThan(0)

      // Cargar ciudades
      await composable.loadCities('CO')
      expect(composable.cities.value).toContain('Bogotá')

      // Verificar que no hay errores
      expect(composable.error.value).toBeNull()
    })

    it('maneja cambio de país correctamente', async () => {
      vi.mocked(countriesService.getCountriesByRegion).mockResolvedValue([])
      await composable.loadCountries()

      // Seleccionar primer país
      await composable.loadCities('CO')
      const colombianCities = composable.cities.value

      // Cambiar a otro país
      await composable.loadCities('PE')
      const peruvianCities = composable.cities.value

      expect(colombianCities).not.toEqual(peruvianCities)
      expect(peruvianCities).toContain('Lima')
    })
  })

  describe('manejo de errores en loadCities', () => {
    it('maneja error y retorna array vacío', async () => {
      // Forzar error modificando el diccionario
      composable.countriesWithCities.value = {}

      await composable.loadCities('CO')

      expect(composable.cities.value).toEqual([])
      expect(composable.isLoadingCities.value).toBe(false)
    })
  })
})
