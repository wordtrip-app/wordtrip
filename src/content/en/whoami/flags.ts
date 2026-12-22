// 🕵️ Who am I? · Países: the ISO 3166 code of each country card (by the slug of its id), turned
// into its flag emoji (🇧🇷) for the answer once the card is turned. Never shown in a clue: the
// flag would give the answer away.

const ISO: Record<string, string> = {
  brazil: 'BR', argentina: 'AR', 'united-states': 'US', canada: 'CA', mexico: 'MX', japan: 'JP', china: 'CN', india: 'IN',
  france: 'FR', italy: 'IT', spain: 'ES', portugal: 'PT', germany: 'DE', 'united-kingdom': 'GB', australia: 'AU', russia: 'RU',
  egypt: 'EG', 'south-africa': 'ZA', chile: 'CL', peru: 'PE', colombia: 'CO', greece: 'GR', netherlands: 'NL', switzerland: 'CH',
  ireland: 'IE', jamaica: 'JM', cuba: 'CU', 'south-korea': 'KR', turkey: 'TR', thailand: 'TH',
  'new-zealand': 'NZ', uruguay: 'UY', paraguay: 'PY', bolivia: 'BO', venezuela: 'VE', ecuador: 'EC', sweden: 'SE', norway: 'NO',
  denmark: 'DK', finland: 'FI', iceland: 'IS', belgium: 'BE', austria: 'AT', poland: 'PL', morocco: 'MA', kenya: 'KE',
  nigeria: 'NG', israel: 'IL', 'saudi-arabia': 'SA', 'united-arab-emirates': 'AE', vietnam: 'VN', indonesia: 'ID', philippines: 'PH',
  singapore: 'SG', 'dominican-republic': 'DO', 'costa-rica': 'CR', panama: 'PA', ukraine: 'UA', 'czech-republic': 'CZ', hungary: 'HU',
  iran: 'IR', iraq: 'IQ', pakistan: 'PK', afghanistan: 'AF', nepal: 'NP', mongolia: 'MN', 'north-korea': 'KP', malaysia: 'MY',
  cambodia: 'KH', 'sri-lanka': 'LK', ethiopia: 'ET', ghana: 'GH', senegal: 'SN', tanzania: 'TZ', madagascar: 'MG', angola: 'AO',
  mozambique: 'MZ', 'cape-verde': 'CV', algeria: 'DZ', tunisia: 'TN', jordan: 'JO', lebanon: 'LB', qatar: 'QA', croatia: 'HR',
  romania: 'RO', bulgaria: 'BG', serbia: 'RS', luxembourg: 'LU', monaco: 'MC', 'vatican-city': 'VA',
  guatemala: 'GT', haiti: 'HT', nicaragua: 'NI', belize: 'BZ', guyana: 'GY', suriname: 'SR', 'trinidad-and-tobago': 'TT', bahamas: 'BS',
  bhutan: 'BT', myanmar: 'MM', laos: 'LA', bangladesh: 'BD', kazakhstan: 'KZ', uzbekistan: 'UZ', georgia: 'GE', armenia: 'AM',
  oman: 'OM', syria: 'SY', cyprus: 'CY', malta: 'MT', estonia: 'EE', slovenia: 'SI', albania: 'AL', liechtenstein: 'LI',
  rwanda: 'RW', botswana: 'BW', namibia: 'NA', zimbabwe: 'ZW', mauritius: 'MU', fiji: 'FJ',
}

/** "BR" → 🇧🇷 (two regional indicator letters). */
export const flagEmoji = (iso: string) => String.fromCodePoint(...[...iso.toUpperCase()].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65))

/** The flag of a country card (`countries-1:brazil` → 🇧🇷), or undefined. */
export function countryFlag(cardId: string): string | undefined {
  const iso = ISO[cardId.split(':')[1] ?? '']
  return iso ? flagEmoji(iso) : undefined
}
