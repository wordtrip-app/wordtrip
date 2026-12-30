import type { ReactNode } from 'react'
import type { Country } from '../content/countries.ts'

// The flags of the 🎡 British trip that stripes alone can't draw (28 × 20, simplified for 21 px).

const star = (x: number, y: number, r: number, fill: string, key?: string) => {
  const points = Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 ? r * 0.42 : r
    const angle = (Math.PI / 5) * i - Math.PI / 2
    return `${(x + radius * Math.cos(angle)).toFixed(2)},${(y + radius * Math.sin(angle)).toFixed(2)}`
  })
  return <polygon key={key} points={points.join(' ')} fill={fill} />
}

/** The Union Jack in the corner of a one-colour flag. */
const ensign = (field: string, badge: ReactNode) => (
  <>
    <rect width="28" height="20" fill={field} />
    <rect width="14" height="10" fill="#012169" />
    <path d="M0 0 14 10M14 0 0 10" stroke="#fff" strokeWidth="2" />
    <path d="M7 0v10M0 5h14" stroke="#fff" strokeWidth="3" />
    <path d="M7 0v10M0 5h14" stroke="#c8102e" strokeWidth="1.8" />
    {badge}
  </>
)
const shield = (fill: string, inside: ReactNode) => <><path d="M18 6h6v5c0 2.4-1.6 3.6-3 4.2-1.4-.6-3-1.8-3-4.2z" fill={fill} stroke="#fff" strokeWidth="0.6" />{inside}</>

export const TRIP_FLAGS: Partial<Record<Country, ReactNode>> = {
  GY: <><rect width="28" height="20" fill="#009e49" /><path d="M0 0 28 10 0 20z" fill="#fff" /><path d="M0 .8 26 10 0 19.2z" fill="#fcd116" /><path d="M0 0 14 10 0 20z" fill="#000" /><path d="M0 1 12.6 10 0 19z" fill="#ce1126" /></>,
  GD: <><rect width="28" height="20" fill="#ce1126" /><rect x="3" y="3" width="22" height="14" fill="#fcd116" /><path d="M3 3 14 10 3 17zM25 3 14 10 25 17z" fill="#007a5e" /><circle cx="14" cy="10" r="2.8" fill="#ce1126" />{star(14, 10, 2.2, '#fcd116')}</>,
  TT: <><rect width="28" height="20" fill="#da1a35" /><path d="M0 0h10l18 20H18z" fill="#fff" /><path d="M1.6 0h6.8l18 20h-6.8z" fill="#000" /></>,
  DM: <><rect width="28" height="20" fill="#006b3f" /><path d="M14 0v20M0 10h28" stroke="#fcd116" strokeWidth="4.5" /><path d="M14.8 0v20M0 10.8h28" stroke="#000" strokeWidth="3" /><path d="M15.4 0v20M0 11.4h28" stroke="#fff" strokeWidth="1.5" /><circle cx="14" cy="10" r="4" fill="#d41c30" /><circle cx="14" cy="10" r="1.6" fill="#006b3f" /></>,
  KN: <><path d="M0 0h28L0 20z" fill="#009e49" /><path d="M28 0v20H0z" fill="#ce1126" /><path d="M-1 20 29 0" stroke="#fcd116" strokeWidth="8" /><path d="M-1 20 29 0" stroke="#000" strokeWidth="5.6" />{star(9.5, 13, 2, '#fff', 'a')}{star(18.5, 7, 2, '#fff', 'b')}</>,
  JM: <><rect width="28" height="20" fill="#000" /><path d="M0 0h28L14 10zM0 20h28L14 10z" fill="#009b3a" /><path d="M0 0 28 20M28 0 0 20" stroke="#fed100" strokeWidth="3.4" /></>,
  KY: ensign('#012169', shield('#fff', <><path d="M18.6 8.6q1.2-1 2.4 0t2.4 0M18.6 10.6q1.2-1 2.4 0t2.4 0" stroke="#0061b0" strokeWidth="0.9" fill="none" /><path d="M18.3 6.3h5.4v1.4h-5.4z" fill="#c8102e" /></>)),
  BS: <><rect width="28" height="20" fill="#00778b" /><rect y="6.7" width="28" height="6.6" fill="#ffc72c" /><path d="M0 0 14 10 0 20z" fill="#000" /></>,
  BZ: <><rect width="28" height="20" fill="#003f87" /><rect width="28" height="2.4" fill="#ce1126" /><rect y="17.6" width="28" height="2.4" fill="#ce1126" /><circle cx="14" cy="10" r="5.2" fill="#fff" /><circle cx="14" cy="10" r="3.6" fill="none" stroke="#009e49" strokeWidth="1" /><circle cx="14" cy="10" r="1.7" fill="#8a5a2b" /></>,
  BM: ensign('#c8102e', shield('#fff', <path d="M21 7.6c1.6 0 1.8 1.2 1.8 2.6s-.6 2.6-1.8 2.6-1.8-1.2-1.8-2.6.2-2.6 1.8-2.6z" fill="#c8102e" />)),
  FJ: ensign('#62b5e5', shield('#fff', <><path d="M18 6h6v2h-6z" fill="#c8102e" /><path d="M21 8v6.6M18.3 11h5.4" stroke="#c8102e" strokeWidth="0.9" /></>)),
  NZ: ensign('#012169', <>{[[21, 4, 1.7], [18, 9, 1.6], [24, 8, 1.5], [21, 15, 2]].map(([x, y, r]) => <g key={`${x}`+`${y}`}>{star(x, y, r, '#fff')}{star(x, y, r * 0.65, '#c8102e')}</g>)}</>),
  PH: <><rect width="28" height="10" fill="#0038a8" /><rect y="10" width="28" height="10" fill="#ce1126" /><path d="M0 0 17.3 10 0 20z" fill="#fff" /><circle cx="5.8" cy="10" r="2.4" fill="#fcd116" /></>,
  HK: <><rect width="28" height="20" fill="#de2910" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="14" cy="6.6" rx="1.7" ry="3" fill="#fff" transform={`rotate(${a} 14 10)`} />)}</>,
  SG: <><rect width="28" height="20" fill="#fff" /><rect width="28" height="10" fill="#ed2939" /><circle cx="6.5" cy="5" r="3.4" fill="#fff" /><circle cx="8" cy="5" r="3.2" fill="#ed2939" />{[[10, 2.8], [8.2, 4.2], [11.8, 4.2], [8.9, 6.4], [11.1, 6.4]].map(([x, y]) => <circle key={`${x}`} cx={x} cy={y} r="0.6" fill="#fff" />)}</>,
  IN: <circle cx="14" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.9" />,
  KE: <><path d="M14 3.4c2.6 1.6 3.4 4 3.4 6.6s-.8 5-3.4 6.6c-2.6-1.6-3.4-4-3.4-6.6s.8-5 3.4-6.6z" fill="#bb0000" stroke="#000" strokeWidth="0.8" /><path d="M14 6.4v7.2" stroke="#fff" strokeWidth="1.2" /></>,
  NA: <><path d="M0 0h28L0 20z" fill="#003580" /><path d="M28 0v20H0z" fill="#009543" /><path d="M-1 20.7 29-.7" stroke="#fff" strokeWidth="7" /><path d="M-1 20.7 29-.7" stroke="#d21034" strokeWidth="5" /><circle cx="6" cy="5.5" r="2.4" fill="#ffce00" /></>,
  ZA: <><rect width="28" height="20" fill="#e03c31" /><rect y="10" width="28" height="10" fill="#001489" /><path d="M0 0 12 10 0 20M12 10h16" stroke="#fff" strokeWidth="6.6" fill="none" /><path d="M0 0 12 10 0 20M11 10h17" stroke="#007749" strokeWidth="4" fill="none" /><path d="M0 4.4 6.8 10 0 15.6z" fill="#000" stroke="#ffb81c" strokeWidth="1.2" /></>,
  LS: <><path d="M14 5.6 16.6 12h-5.2z" fill="#000" /><path d="M10.8 12.4h6.4" stroke="#000" strokeWidth="1" /></>,
  GH: star(14, 10, 2.9, '#000'),
  GI: <><path d="M8 10.5V5h3V3.6h1.2V5h1.2V2.8h1.2V5h1.2V3.6H17V5h3v5.5z" fill="#c8102e" /><path d="M14 10.5v5.5M14 13.6h1.8M14 15.4h1.8" stroke="#f5c400" strokeWidth="1" /></>,
  IM: <><rect width="28" height="20" fill="#c8102e" />{[0, 120, 240].map((a) => <path key={a} d="M14 10V4.6l3.4 1.8" stroke="#fff" strokeWidth="1.8" fill="none" transform={`rotate(${a} 14 10)`} />)}</>,
  SCO: <><rect width="28" height="20" fill="#005eb8" /><path d="M0 0 28 20M28 0 0 20" stroke="#fff" strokeWidth="3.6" /></>,
  ENG: <><rect width="28" height="20" fill="#fff" /><path d="M14 0v20M0 10h28" stroke="#ce1124" strokeWidth="4" /></>,
  WLS: <><rect width="28" height="10" fill="#fff" /><rect y="10" width="28" height="10" fill="#00ab39" /><path d="M5 8.5 8.5 6l2 1.8 3-3.8 2.6 2.6L20 4.4l-1.4 4.2 3.8-.4-2.4 3.4 2 3.6-3.4-1.6-1.6 2.6-2.2-2.8-3.6 2.6.2-3-3.4 1.6 1.4-3.4z" fill="#d30731" /></>,
}
