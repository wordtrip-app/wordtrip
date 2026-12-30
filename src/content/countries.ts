import type { City } from './types.ts'

// The country of each city on the route, for the small flags on the map.

export type Country = 'BR' | 'US' | 'UK' | 'AR' | 'CL' | 'BO' | 'PE' | 'EC' | 'CO' | 'PA' | 'CR' | 'GT' | 'MX' | 'CA'
  | 'ES' | 'PY' | 'UY' | 'VE' | 'PR' | 'DO' | 'CU' | 'NI' | 'HN' | 'SV' | 'AD'
  | 'FR' | 'QC' | 'HT' | 'MA' | 'SN' | 'CI' | 'BJ' | 'MG' | 'MU' | 'SC' | 'DJ' | 'TN' | 'MC' | 'CH' | 'LU' | 'BE'
  | 'AU' | 'ER' | 'EG' | 'MT' | 'GR' | 'AL' | 'ME' | 'HR' | 'SI' | 'IT' | 'SM' | 'VA'
  | 'GY' | 'GD' | 'TT' | 'DM' | 'KN' | 'JM' | 'KY' | 'BS' | 'BZ' | 'BM' | 'FJ' | 'NZ' | 'PH' | 'HK' | 'SG' | 'IN' | 'KE' | 'NA' | 'ZA' | 'LS' | 'NG' | 'GH' | 'GI' | 'IM' | 'IE'
  | 'SCO' | 'ENG' | 'WLS'

/** Regions that are countries (or Canada, or territories); every other region is a Brazilian (A1) or US state. */
const REGION_COUNTRY: Record<string, Country> = {
  Argentina: 'AR', Chile: 'CL', Bolívia: 'BO', Peru: 'PE', Equador: 'EC', Colômbia: 'CO', Panamá: 'PA',
  'Costa Rica': 'CR', Guatemala: 'GT', México: 'MX', Canadá: 'CA',
  Espanha: 'ES', Paraguai: 'PY', Uruguai: 'UY', Venezuela: 'VE', 'Porto Rico': 'PR', 'República Dominicana': 'DO', Cuba: 'CU',
  Nicarágua: 'NI', Honduras: 'HN', 'El Salvador': 'SV', Andorra: 'AD',
  França: 'FR', Haiti: 'HT', Marrocos: 'MA', Senegal: 'SN', 'Costa do Marfim': 'CI', Benin: 'BJ', Madagascar: 'MG', Maurício: 'MU',
  Seicheles: 'SC', Djibuti: 'DJ', Tunísia: 'TN', Mônaco: 'MC', Suíça: 'CH', Luxemburgo: 'LU', Bélgica: 'BE',
  Austrália: 'AU', Eritreia: 'ER', Egito: 'EG', Malta: 'MT', Grécia: 'GR', Albânia: 'AL', Montenegro: 'ME', Croácia: 'HR', Eslovênia: 'SI', Itália: 'IT', 'San Marino': 'SM', Vaticano: 'VA',
  // The British trip. England, Scotland and Wales have flags of their own; Northern Ireland and London fly the Union Jack.
  Guiana: 'GY', Granada: 'GD', 'Trinidad e Tobago': 'TT', Dominica: 'DM', 'São Cristóvão e Névis': 'KN', Jamaica: 'JM', 'Ilhas Cayman': 'KY', Bahamas: 'BS',
  Belize: 'BZ', Bermuda: 'BM', Fiji: 'FJ', 'Nova Zelândia': 'NZ', Filipinas: 'PH', 'Hong Kong': 'HK', Singapura: 'SG', Índia: 'IN', Quênia: 'KE', Namíbia: 'NA',
  'África do Sul': 'ZA', Lesoto: 'LS', Nigéria: 'NG', Gana: 'GH', Gibraltar: 'GI', Irlanda: 'IE', 'Ilha de Man': 'IM', Escócia: 'SCO', Inglaterra: 'ENG',
  'País de Gales': 'WLS', 'Irlanda do Norte': 'UK', Londres: 'UK',
  // French territories: their official flag is the French one.
  'Guiana Francesa': 'FR', Martinica: 'FR', Guadalupe: 'FR', 'São Bartolomeu': 'FR', 'São Martinho': 'FR', 'Saint-Pierre e Miquelon': 'FR', Reunião: 'FR',
}

export function countryOf(city: Pick<City, 'region' | 'cefr'>): Country {
  return REGION_COUNTRY[city.region] ?? (city.cefr === 'A1' ? 'BR' : 'US')
}
