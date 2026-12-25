// Small flags drawn in SVG: flag emojis don't render on Windows (they show letters like "BR").
import type { Country } from '../content/countries.ts'

const LABEL: Record<Country, string> = {
  BR: 'Português', US: 'Inglês americano', UK: 'Inglês britânico', AR: 'Argentina', CL: 'Chile', BO: 'Bolívia',
  PE: 'Peru', EC: 'Equador', CO: 'Colômbia', PA: 'Panamá', CR: 'Costa Rica', GT: 'Guatemala', MX: 'México', CA: 'Canadá',
  ES: 'Espanha', PY: 'Paraguai', UY: 'Uruguai', VE: 'Venezuela', PR: 'Porto Rico', DO: 'República Dominicana', CU: 'Cuba',
  NI: 'Nicarágua', HN: 'Honduras', SV: 'El Salvador', AD: 'Andorra',
  FR: 'França', QC: 'Quebec', HT: 'Haiti', MA: 'Marrocos', SN: 'Senegal', CI: 'Costa do Marfim', BJ: 'Benin', MG: 'Madagascar', MU: 'Maurício',
  SC: 'Seicheles', DJ: 'Djibuti', TN: 'Tunísia', MC: 'Mônaco', CH: 'Suíça', LU: 'Luxemburgo', BE: 'Bélgica',
}

/** Horizontal (h) or vertical (v) stripes, as [color, weight] pairs. */
const STRIPES: Partial<Record<Country, { dir: 'h' | 'v'; bands: [string, number][] }>> = {
  AR: { dir: 'h', bands: [['#74acdf', 1], ['#fff', 1], ['#74acdf', 1]] },
  BO: { dir: 'h', bands: [['#d52b1e', 1], ['#f9e300', 1], ['#007934', 1]] },
  PE: { dir: 'v', bands: [['#d91023', 1], ['#fff', 1], ['#d91023', 1]] },
  EC: { dir: 'h', bands: [['#ffdd00', 2], ['#034ea2', 1], ['#ed1c24', 1]] },
  CO: { dir: 'h', bands: [['#fcd116', 2], ['#003893', 1], ['#ce1126', 1]] },
  CR: { dir: 'h', bands: [['#002b7f', 1], ['#fff', 1], ['#ce1126', 2], ['#fff', 1], ['#002b7f', 1]] },
  GT: { dir: 'v', bands: [['#4997d0', 1], ['#fff', 1], ['#4997d0', 1]] },
  MX: { dir: 'v', bands: [['#006847', 1], ['#fff', 1], ['#ce1126', 1]] },
  CA: { dir: 'v', bands: [['#d80621', 1], ['#fff', 2], ['#d80621', 1]] },
  ES: { dir: 'h', bands: [['#aa151b', 1], ['#f1bf00', 2], ['#aa151b', 1]] },
  PY: { dir: 'h', bands: [['#d52b1e', 1], ['#fff', 1], ['#0038a8', 1]] },
  UY: { dir: 'h', bands: [['#fff', 1], ['#0038a8', 1], ['#fff', 1], ['#0038a8', 1], ['#fff', 1], ['#0038a8', 1], ['#fff', 1], ['#0038a8', 1], ['#fff', 1]] },
  VE: { dir: 'h', bands: [['#ffcc00', 1], ['#00247d', 1], ['#cf142b', 1]] },
  PR: { dir: 'h', bands: [['#ed0000', 1], ['#fff', 1], ['#ed0000', 1], ['#fff', 1], ['#ed0000', 1]] },
  CU: { dir: 'h', bands: [['#002a8f', 1], ['#fff', 1], ['#002a8f', 1], ['#fff', 1], ['#002a8f', 1]] },
  NI: { dir: 'h', bands: [['#0067c6', 1], ['#fff', 1], ['#0067c6', 1]] },
  HN: { dir: 'h', bands: [['#0073cf', 1], ['#fff', 1], ['#0073cf', 1]] },
  SV: { dir: 'h', bands: [['#0f47af', 1], ['#fff', 1], ['#0f47af', 1]] },
  AD: { dir: 'v', bands: [['#10069f', 1], ['#fedd00', 1], ['#d50032', 1]] },
  FR: { dir: 'v', bands: [['#000091', 1], ['#fff', 1], ['#e1000f', 1]] },
  HT: { dir: 'h', bands: [['#00209f', 1], ['#d21034', 1]] },
  SN: { dir: 'v', bands: [['#00853f', 1], ['#fdef42', 1], ['#e31b23', 1]] },
  CI: { dir: 'v', bands: [['#ff8200', 1], ['#fff', 1], ['#009a44', 1]] },
  MU: { dir: 'h', bands: [['#ea2839', 1], ['#1a206d', 1], ['#ffd500', 1], ['#00a551', 1]] },
  MC: { dir: 'h', bands: [['#ce1126', 1], ['#fff', 1]] },
  LU: { dir: 'h', bands: [['#ed2939', 1], ['#fff', 1], ['#00a1de', 1]] },
  BE: { dir: 'v', bands: [['#000', 1], ['#fae042', 1], ['#ed2939', 1]] },
}

function Stripes({ dir, bands }: { dir: 'h' | 'v'; bands: [string, number][] }) {
  const total = bands.reduce((sum, [, w]) => sum + w, 0)
  const size = dir === 'h' ? 20 : 28
  const starts = bands.map((_, i) => bands.slice(0, i).reduce((sum, [, w]) => sum + w, 0))
  return (
    <>
      {bands.map(([color, w], i) => {
        const start = (starts[i] / total) * size
        const length = (w / total) * size
        return dir === 'h'
          ? <rect key={i} y={start} width="28" height={length} fill={color} />
          : <rect key={i} x={start} width={length} height="20" fill={color} />
      })}
    </>
  )
}

export default function Flag({ country, big = false }: { country: Country; big?: boolean }) {
  const stripes = STRIPES[country]
  return (
    <svg className="flag" viewBox="0 0 28 20" width={big ? 34 : 21} height={big ? 24 : 15} role="img" aria-label={LABEL[country]}>
      {stripes && <Stripes {...stripes} />}
      {country === 'AR' && <circle cx="14" cy="10" r="2.4" fill="#f6b40e" />}
      {(country === 'EC' || country === 'MX') && <circle cx="14" cy="10" r="2.6" fill={country === 'EC' ? '#8b6b2e' : '#8a5a2b'} />}
      {country === 'ES' && <rect x="6.5" y="7" width="4" height="5.5" rx="1" fill="#aa151b" />}
      {country === 'PY' && <circle cx="14" cy="10" r="2" fill="none" stroke="#009b3a" strokeWidth="1" />}
      {country === 'UY' && <><rect width="11" height="11.1" fill="#fff" /><circle cx="5.5" cy="5.5" r="3" fill="#fcd116" /></>}
      {country === 'VE' && [9, 11.5, 14, 16.5, 19].map((x, i) => <circle key={x} cx={x} cy={i % 4 === 0 ? 10.6 : 9.4} r="0.8" fill="#fff" />)}
      {(country === 'PR' || country === 'CU') && <><path d="M0 0 14 10 0 20z" fill={country === 'PR' ? '#0050f0' : '#cb1515'} /><circle cx="4.8" cy="10" r="2" fill="#fff" /></>}
      {country === 'DO' && (
        <>
          <rect width="28" height="20" fill="#fff" />
          <path d="M0 0h12v8H0zM16 12h12v8H16z" fill="#002d62" />
          <path d="M16 0h12v8H16zM0 12h12v8H0z" fill="#ce1126" />
        </>
      )}
      {country === 'NI' && <circle cx="14" cy="10" r="1.9" fill="none" stroke="#c8a951" strokeWidth="0.9" />}
      {country === 'SV' && <circle cx="14" cy="10" r="1.9" fill="none" stroke="#009b3a" strokeWidth="0.9" />}
      {country === 'HN' && [[14, 10], [10.5, 8.6], [17.5, 8.6], [10.5, 11.4], [17.5, 11.4]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.8" fill="#0073cf" />)}
      {country === 'CA' && <path d="M14 4.5 15.3 7.5 17.5 6.8 16.6 10 18.5 10.6 14.6 13.4 14.6 15.5 13.4 15.5 13.4 13.4 9.5 10.6 11.4 10 10.5 6.8 12.7 7.5z" fill="#d80621" />}
      {country === 'CL' && (
        <>
          <rect width="28" height="20" fill="#d52b1e" />
          <rect width="28" height="10" fill="#fff" />
          <rect width="10" height="10" fill="#0039a6" />
          <circle cx="5" cy="5" r="1.8" fill="#fff" />
        </>
      )}
      {country === 'PA' && (
        <>
          <rect width="28" height="20" fill="#fff" />
          <rect x="14" width="14" height="10" fill="#da121a" />
          <rect y="10" width="14" height="10" fill="#072357" />
          <circle cx="7" cy="5" r="2" fill="#072357" />
          <circle cx="21" cy="15" r="2" fill="#da121a" />
        </>
      )}
      {country === 'QC' && (
        <>
          <rect width="28" height="20" fill="#003da5" />
          <path d="M14 0v20M0 10h28" stroke="#fff" strokeWidth="4" />
          {[[6, 4], [22, 4], [6, 16], [22, 16]].map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y - 2.6}l1.1 2.2 1.4-.6-.9 2h-3.2l-.9-2 1.4.6z`} fill="#fff" />)}
        </>
      )}
      {country === 'HT' && <><rect x="10" y="6.5" width="8" height="7" fill="#fff" /><circle cx="14" cy="10" r="2" fill="#016a16" /></>}
      {country === 'MA' && <><rect width="28" height="20" fill="#c1272d" /><path d="M14 5.5 16.7 13.7 9.7 8.6h8.6l-7 5.1z" fill="none" stroke="#006233" strokeWidth="1" /></>}
      {country === 'SN' && <path d="M14 7 14.9 9.2 17.2 9.3 15.4 10.8 16 13 14 11.7 12 13 12.6 10.8 10.8 9.3 13.1 9.2z" fill="#00853f" />}
      {country === 'BJ' && <><rect width="11" height="20" fill="#008751" /><rect x="11" width="17" height="10" fill="#fcd116" /><rect x="11" y="10" width="17" height="10" fill="#e8112d" /></>}
      {country === 'MG' && <><rect width="28" height="20" fill="#fff" /><rect x="9" width="19" height="10" fill="#fc3d32" /><rect x="9" y="10" width="19" height="10" fill="#007e3a" /></>}
      {country === 'SC' && (
        <>
          <rect width="28" height="20" fill="#003d88" />
          <path d="M0 20 9.3 0h9.4z" fill="#fcd955" />
          <path d="M0 20 18.7 0H28v6.7z" fill="#d92223" />
          <path d="M0 20 28 6.7v6.6z" fill="#fff" />
          <path d="M0 20 28 13.3V20z" fill="#007a39" />
        </>
      )}
      {country === 'DJ' && <><rect width="28" height="10" fill="#6ab2e7" /><rect y="10" width="28" height="10" fill="#12ad2b" /><path d="M0 0 15 10 0 20z" fill="#fff" /><circle cx="5" cy="10" r="1.8" fill="#d7141a" /></>}
      {country === 'TN' && <><rect width="28" height="20" fill="#e70013" /><circle cx="14" cy="10" r="5" fill="#fff" /><circle cx="14" cy="10" r="3.4" fill="#e70013" /><circle cx="15.2" cy="10" r="2.7" fill="#fff" /><circle cx="15.4" cy="10" r="1.2" fill="#e70013" /></>}
      {country === 'CH' && <><rect width="28" height="20" fill="#da291c" /><path d="M14 4v12M8 10h12" stroke="#fff" strokeWidth="3.6" /></>}
      {country === 'BR' && (
        <>
          <rect width="28" height="20" fill="#009c3b" />
          <path d="M14 2.5 25.5 10 14 17.5 2.5 10z" fill="#ffdf00" />
          <circle cx="14" cy="10" r="4.6" fill="#002776" />
          <path d="M9.6 9.2c3-.9 6.1-.5 8.8 1" stroke="#fff" strokeWidth="0.9" fill="none" />
        </>
      )}
      {country === 'US' && (
        <>
          <rect width="28" height="20" fill="#fff" />
          {[0, 2, 4, 6, 8, 10, 12].map((i) => (
            <rect key={i} y={i * (20 / 13)} width="28" height={20 / 13} fill="#b22234" />
          ))}
          <rect width="12" height={(20 / 13) * 7} fill="#3c3b6e" />
        </>
      )}
      {country === 'UK' && (
        <>
          <rect width="28" height="20" fill="#012169" />
          <path d="M0 0 28 20M28 0 0 20" stroke="#fff" strokeWidth="4" />
          <path d="M0 0 28 20M28 0 0 20" stroke="#c8102e" strokeWidth="1.5" />
          <path d="M14 0v20M0 10h28" stroke="#fff" strokeWidth="6" />
          <path d="M14 0v20M0 10h28" stroke="#c8102e" strokeWidth="3.5" />
        </>
      )}
      <rect width="28" height="20" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" rx="1" />
    </svg>
  )
}
