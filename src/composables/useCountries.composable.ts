import { countriesService } from '@/services'
import type { Country } from '@/types'
import { ref } from 'vue'

export const useCountries = () => {
  const countries = ref<Country[]>([])
  const cities = ref<string[]>([])
  const countriesWithCities = ref<Record<string, string[]>>({})

  const isLoading = ref(false)
  const isLoadingCities = ref(false)
  const error = ref<string | null>(null)

  const loadCountries = async () => {
    isLoading.value = true
    error.value = null

    try {
      countries.value = await countriesService.getCountriesByRegion('americas')
      
      // Cargar el fallback de ciudades
      countriesWithCities.value = getCitiesFallback()
    } catch (err) {
      error.value = 'Error al cargar los países'
      console.error(err)

      // Fallback de paises estaticos por si se produce un error
      countries.value = [
        { code: 'AR', name: 'Argentina', flag: '🇦🇷' },
        { code: 'BO', name: 'Bolivia', flag: '🇧🇴' },
        { code: 'BR', name: 'Brasil', flag: '🇧🇷' },
        { code: 'CL', name: 'Chile', flag: '🇨🇱' },
        { code: 'CO', name: 'Colombia', flag: '🇨🇴' },
        { code: 'EC', name: 'Ecuador', flag: '🇪🇨' },
        { code: 'PY', name: 'Paraguay', flag: '🇵🇾' },
        { code: 'PE', name: 'Perú', flag: '🇵🇪' },
        { code: 'UY', name: 'Uruguay', flag: '🇺🇾' },
        { code: 'VE', name: 'Venezuela', flag: '🇻🇪' },
      ]

      // Fallback de ciudades
      countriesWithCities.value = getCitiesFallback()
    } finally {
      isLoading.value = false
    }
  }

  const loadCities = async (countryCode: string) => {
    isLoadingCities.value = true
    
    try {
      cities.value = getCities(countryCode)
    } catch (err) {
      console.error('Error loading cities:', err)
      cities.value = []
    } finally {
      isLoadingCities.value = false
    }
  }

  const getCities = (countryCode: string): string[] => {
    // Buscar ciudades en el diccionario cargado
    const cityList = countriesWithCities.value[countryCode] || []
    return cityList
  }

  // Fallback estático de ciudades
  const getCitiesFallback = (): Record<string, string[]> => {
    return {
      'AR': ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'La Plata', 'San Miguel de Tucumán'],
      'CO': ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena', 'Bucaramanga'],
      'PE': ['Lima', 'Arequipa', 'Cusco', 'Trujillo', 'Chiclayo', 'Piura'],
      'CL': ['Santiago', 'Valparaíso', 'Concepción', 'La Serena', 'Antofagasta', 'Temuco'],
      'BR': ['São Paulo', 'Río de Janeiro', 'Brasilia', 'Salvador', 'Fortaleza', 'Belo Horizonte'],
      'BO': ['La Paz', 'Santa Cruz', 'Cochabamba', 'Sucre', 'Oruro', 'Potosí'],
      'EC': ['Quito', 'Guayaquil', 'Cuenca', 'Ambato', 'Machala', 'Manta'],
      'PY': ['Asunción', 'Ciudad del Este', 'San Lorenzo', 'Luque', 'Capiatá', 'Lambaré'],
      'UY': ['Montevideo', 'Salto', 'Paysandú', 'Las Piedras', 'Rivera', 'Maldonado'],
      'VE': ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto', 'Maracay', 'Barcelona']
    }
  }

  return {
    countries,
    cities,
    countriesWithCities,
    loading: isLoading,
    isLoadingCities,
    error,
    loadCountries,
    loadCities,
    getCities,
  }
}