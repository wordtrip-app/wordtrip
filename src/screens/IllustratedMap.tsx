import { useDevMode } from '../dev.ts'
import { withoutReleases } from '../game/released.ts'
import { Album } from '../components/Album.tsx'
import { useAlbum } from '../components/albumData.ts'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import MapTabs from '../components/MapTabs.tsx'
import MotorhomeIcon from '../components/MotorhomeIcon.tsx'
import { db, getSettings } from '../db/db.ts'
import { phases } from '../content/index.ts'
import { routeCities } from '../game/route.ts'
import { routeProgress } from '../game/progress.ts'
import { customsCrossed, roadOf as tripRoad } from '../game/road.ts'
import { citiesAt, simStops, stopAfterCity, stopsBeaten, type SimStop } from '../game/mapSim.ts'
import { endSimulation, simulateTrip } from '../db/devSimulation.ts'
import { useSimulatedStop } from '../devSim.ts'
import { finalTrophy } from '../game/finalBoss.ts'
import { CUSTOMS_OFFICERS, FINAL_BOSS, STORIES } from '../content/stories.ts'
import type { Cefr, City } from '../content/types.ts'
import {
  FINAL_BOSS_PIN, MAPS, PANORAMA_LEGS, PANORAMA_PAD, REGION_PATHS,
  type LegView, type MapView, type Point,
} from '../content/illustratedMap.ts'
import {
  LAST_CITY, mapOfLeg, neighbourMaps, shownPart, citiesOf, cityOnMap, customsVanPx, cityRevealed, mapInColor, openingSpot, customsLook, finalLook, drivenStretches, landmarkPx, legOfCity, legOnMap, pictureLook, roadOf, roadPath,
  roadPx, sidePx, tripOnMap, type Look, type TripOnMap,
} from '../game/illustratedMap.ts'
import { bossPicture, cityPicture, customsPicture, finalBossPicture, mapBanner, TRIP_PICTURES, vehiclePin } from '../components/pictures.ts'
import { COURSE, isEnglish } from '../language.ts'
import './IllustratedMap.css'

// 🗺️ The illustrated map (part of the new look, release.ts): a theme-park map of the
// trip being studied. The panorama shows the four legs; a tap zooms into a leg's map, with its cities as pins
// on a wavy road, 📌 on the cities whose boss was beaten and a postcard for each city.
// Rules live in game/illustratedMap.ts and each course's positions in content/<language>/illustratedMap.ts.

const MAX_ZOOM = 4

type Sheet = { kind: 'city' | 'boss'; n: number } | { kind: 'customs'; cefr: Cefr } | { kind: 'final' }

/** dd/mm/aa, as in "🏆 Vencido · 01/12/26". */
const shortDate = (d: Date) => d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' })

export default function IllustratedMap() {
  const data = useLiveQuery(async () => {
    const [cards, bosses, profile, settings] = await Promise.all([db.cards.toArray(), db.bossAttempts.toArray(), db.profile.get('me'), getSettings()])
    const route = routeCities(profile?.homeCity)
    const statuses = routeProgress(route, phases, cards, bosses, profile?.level, settings.openedBosses).map((p) => p.status)
    // The day each boss was first beaten, by city number (retakes don't move it).
    const beatenOn = new Map<number, Date>()
    route.forEach((c, i) => {
      const first = withoutReleases(bosses).filter((b) => b.passed && b.phaseId === c.phaseId).map((b) => b.at).sort((a, b) => a.getTime() - b.getTime())[0]
      if (first) beatenOn.set(i + 1, first)
    })
    return { route, beatenOn, stops: simStops(route), beatenStops: stopsBeaten(simStops(route), bosses), trip: tripOnMap(statuses, customsCrossed(route, bosses), finalTrophy(bosses), tripRoad(route, bosses).stop) }
  })
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  return <MapBody {...data} />
}

function MapBody({ route, trip, beatenOn, stops, beatenStops }: { route: City[]; trip: TripOnMap; beatenOn: ReadonlyMap<number, Date>; stops: SimStop[]; beatenStops: number }) {
  const [view, setView] = useState<MapView>('panorama')
  // The map we came from: going forward opens on the first city, going back on the last.
  const [from, setFrom] = useState<MapView>('panorama')
  const [zoom, setZoom] = useState(1)
  const [showCities, setShowCities] = useState(true)
  const [showTacks, setShowTacks] = useState(true)
  const [albumOpen, setAlbumOpen] = useState(false)
  const [sheet, setSheet] = useState<Sheet | null>(null)
  // 🧪 The simulator stays in developer mode (it writes made-up wins, never on a real trip): hide it to see the page as the traveler will.
  const dev = useDevMode()
  const [showSim, setShowSim] = useState(true)
  const vp = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ width: 0, height: 0 })
  const map = MAPS[view]

  // The viewport's size: the picture is as wide as the screen times the zoom.
  useLayoutEffect(() => {
    const el = vp.current
    if (!el) return
    const measure = () => setBox({ width: el.clientWidth, height: el.clientHeight })
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  // Landscape maps start zoomed so they fill the screen's height (drag sideways to see the rest).
  const minZoom = box.width ? Math.max(1, box.height / (box.width * map.ratio)) : 1
  const z = Math.max(zoom, minZoom)
  const size = { width: box.width * z, height: box.width * z * map.ratio }
  // The picture's part without cities stays out of the screen when the rest already fills it.
  const shown = shownPart(view, size, box.height * z / minZoom)

  // Zooming keeps the point under the fingers (or the mouse) in place.
  const anchor = useRef<{ x: number; y: number; cx: number; cy: number } | null>(null)
  const zoomTo = (next: number, cx = box.width / 2, cy = box.height / 2) => {
    const el = vp.current
    if (!el) return
    const clamped = Math.max(minZoom, Math.min(MAX_ZOOM * minZoom, next))
    anchor.current = { x: (el.scrollLeft + cx) / z, y: (el.scrollTop + cy + shown.top) / z, cx, cy }
    setZoom(clamped)
  }
  useLayoutEffect(() => {
    const el = vp.current, a = anchor.current
    if (!el || !a) return
    el.scrollLeft = a.x * z - a.cx
    el.scrollTop = a.y * z - a.cy - shown.top
    anchor.current = null
    // Only when the zoom changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [z])

  // Opening a map centres it on the motorhome, or on the first (forward) or last (back) city.
  // The panorama opens at the top, where its title is.
  useLayoutEffect(() => {
    const el = vp.current
    if (!el || !box.width) return
    if (view !== 'panorama') {
      const spot = openingSpot(view, from, trip)
      const c = map.customs
      const p = spot === 'customs' && c ? [c[0] * size.width / 100, c[1] * size.height / 100] : landmarkPx(view, spot === 'customs' ? citiesOf(view)[0] : spot, size)
      el.scrollLeft = p[0] - box.width / 2
      el.scrollTop = p[1] - shown.top - box.height / 2
    } else {
      el.scrollLeft = 0
      el.scrollTop = 0
    }
    // Only when the map changes, not on every zoom.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, box.width > 0])

  usePinchAndDrag(vp, z, zoomTo)

  const go = (next: MapView) => { setFrom(view); setView(next); setZoom(1) }
  const { prev, next } = neighbourMaps(view)
  const grey = view !== 'panorama' && !mapInColor(view, trip)

  return (
    <section className="imap">
      <header className="imap-head">
        <MapTabs />
        <div className="imap-top">
          {view !== 'panorama' && (
            <button className="imap-back" onClick={() => go('panorama')}>🔍 Geral</button>
          )}
          <h1>{map.title}</h1>
          {dev && <button className={`imap-sim-toggle ${showSim ? 'on' : ''}`} onClick={() => setShowSim(!showSim)} aria-label={showSim ? 'Esconder o simulador' : 'Mostrar o simulador'} title="Simulador (desenvolvedor)">🧪</button>}
        </div>
        {dev && showSim && <Simulator stops={stops} beaten={beatenStops} />}
        <div className="imap-tools">
          {view !== 'panorama' && (
            <>
              <button className={`imap-tog ${showCities ? '' : 'off'}`} onClick={() => setShowCities(!showCities)}>📍 Cidades</button>
              <button className={`imap-tog ${showTacks ? '' : 'off'}`} onClick={() => setShowTacks(!showTacks)}>📌 Alfinetes</button>
            </>
          )}
          {/* The album's photos are of the English trip. */}
          {isEnglish && <button className="imap-tog" onClick={() => setAlbumOpen(true)}>📸 Álbum</button>}
        </div>
      </header>
      <div className="imap-frame">
      <div className="imap-viewport" ref={vp}>
        {box.width > 0 && (
          <div key={view} className="imap-window" style={{ width: size.width, height: shown.height }}>
            <div className="imap-stage" style={{ width: size.width, height: size.height, top: -shown.top }}>
              <img className={`imap-picture ${grey ? 'grey' : ''}`} src={TRIP_PICTURES + map.file} alt="" draggable={false} />
              {view === 'panorama'
                ? <Panorama size={size} trip={trip} onLeg={(v) => go(v)} onFinal={() => setSheet({ kind: 'final' })} />
                : <LegMap view={view} size={size} trip={trip} route={route} showCities={showCities} showTacks={showTacks} go={go} open={setSheet} />}
            </div>
          </div>
        )}
      </div>
      {/* Always in the same corners, over the map, so that every map is left the same way. */}
      {prev && <button className="imap-link prev" onClick={() => go(prev)}>‹ anterior</button>}
      {next && <button className="imap-link next" onClick={() => go(next)}>próximo ›</button>}
      </div>
      {grey && <p className="imap-grey-note">🔒 Este mapa ganha cor quando a cidade {citiesOf(view as LegView)[0]} abrir para estudo.</p>}
      {albumOpen && <AlbumWindow onClose={() => setAlbumOpen(false)} />}
      {sheet && <MapSheet sheet={sheet} trip={trip} route={route} beatenOn={beatenOn} open={setSheet} close={() => setSheet(null)} />}
    </section>
  )
}

/**
 * 🧪 The slider that pretends the bosses up to a point are beaten (cities, customs and the Final Boss).
 * It changes the whole test profile, so the other screens follow it until ↺.
 */
function Simulator({ stops, beaten }: { stops: SimStop[]; beaten: number }) {
  const simulated = useSimulatedStop()
  // While the finger drags or the number is typed, only the slider and the field move; the trip changes after a pause.
  const [wanted, setWanted] = useState<{ stop: number; wait: number } | null>(null)
  // What is in the field while it is being edited (it can be empty for a moment).
  const [typed, setTyped] = useState<string | null>(null)
  useEffect(() => {
    if (!wanted) return
    const timer = window.setTimeout(() => { void simulateTrip(wanted.stop).then(() => setWanted((w) => (w === wanted ? null : w))) }, wanted.wait)
    return () => window.clearTimeout(timer)
  }, [wanted])
  const at = wanted?.stop ?? simulated ?? beaten
  const cities = citiesAt(stops, at)
  const cityStop = stopAfterCity(stops, cities)
  const customsNext = cities > 0 && stops[cityStop]?.city === undefined
  const type = (text: string) => {
    setTyped(text)
    const n = Number(text)
    if (text !== '' && Number.isInteger(n) && n >= 0 && n <= LAST_CITY) setWanted({ stop: stopAfterCity(stops, n), wait: 500 })
  }
  const step = (to: number) => { setTyped(null); setWanted({ stop: to, wait: 0 }) }
  return (
    <div className="imap-sim">
      <span className="imap-step">
        <button aria-label="Voltar um chefão" disabled={at <= 0} onClick={() => step(at - 1)}><Chevron left /></button>
        <button aria-label="Avançar um chefão" disabled={at >= stops.length} onClick={() => step(at + 1)}><Chevron /></button>
      </span>
      <label>
        🧪
        <input type="range" min={0} max={stops.length} value={at} onChange={(e) => { setTyped(null); setWanted({ stop: Number(e.target.value), wait: 250 }) }} aria-label="Chefões vencidos" />
      </label>
      <input className="imap-sim-number" type="number" inputMode="numeric" min={0} max={LAST_CITY} value={typed ?? cities}
        onFocus={(e) => e.target.select()} onChange={(e) => type(e.target.value)} onBlur={() => setTyped(null)} aria-label="Número de chefões vencidos" />
      <span>{at === stops.length ? 'chefões + Final' : 'chefões'}</span>
      {customsNext && at < stops.length && (
        <button className="imap-reset imap-sim-customs" aria-pressed={at > cityStop} title="Aduana vencida" aria-label="Aduana vencida"
          onClick={() => setWanted({ stop: at > cityStop ? cityStop : cityStop + 1, wait: 0 })}>🛂{at > cityStop && ' ✓'}</button>
      )}
      {simulated !== null && <button className="imap-reset" onClick={() => { setWanted(null); setTyped(null); void endSimulation() }} aria-label="Voltar à minha viagem">↺</button>}
    </div>
  )
}

/** Two fingers (or Ctrl + the mouse wheel) zoom; the mouse drags the picture around. One finger and the plain wheel scroll as usual. */
function usePinchAndDrag(vp: React.RefObject<HTMLDivElement | null>, zoom: number, zoomTo: (z: number, cx?: number, cy?: number) => void) {
  const latest = useRef({ zoom, zoomTo })
  useLayoutEffect(() => { latest.current = { zoom, zoomTo } })
  useEffect(() => {
    const el = vp.current
    if (!el) return
    const touches = new Map<number, PointerEvent>()
    let pinch: { zoom: number; distance: number } | null = null
    let drag: { x: number; y: number; left: number; top: number } | null = null
    let dragged = false
    const local = (x: number, y: number) => { const r = el.getBoundingClientRect(); return [x - r.left, y - r.top] as const }
    const onWheel = (e: WheelEvent) => {
      // On a computer the wheel scrolls as usual (the map, then the page; Shift + wheel goes sideways);
      // Ctrl + wheel, or a pinch on the touchpad (which comes as Ctrl + wheel), zooms.
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      const [cx, cy] = local(e.clientX, e.clientY)
      latest.current.zoomTo(latest.current.zoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12), cx, cy)
    }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        drag = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop }
        dragged = false
        return
      }
      touches.set(e.pointerId, e)
      if (touches.size === 2) {
        const [a, b] = [...touches.values()]
        pinch = { zoom: latest.current.zoom, distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1 }
      }
    }
    const onMove = (e: PointerEvent) => {
      if (drag && e.pointerType === 'mouse') {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y
        if (Math.abs(dx) + Math.abs(dy) > 4) dragged = true
        el.scrollLeft = drag.left - dx
        el.scrollTop = drag.top - dy
        return
      }
      if (!touches.has(e.pointerId)) return
      touches.set(e.pointerId, e)
      if (pinch && touches.size === 2) {
        const [a, b] = [...touches.values()]
        const [cx, cy] = local((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2)
        latest.current.zoomTo(pinch.zoom * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / pinch.distance, cx, cy)
      }
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') drag = null
      touches.delete(e.pointerId)
      if (touches.size < 2) pinch = null
    }
    // A drag with the mouse is not a tap on a pin.
    const onClick = (e: MouseEvent) => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false } }
    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('click', onClick, true)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('click', onClick, true)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [vp])
}

/** Customs and the Final Boss follow the outlines of the legs: red until beaten, green after. */
const BOSS_PIN = { todo: { fill: '#e8553e', line: '#9c2b1a' }, done: { fill: '#3fbf5a', line: '#1f7a33' } }

const at = (p: Point) => ({ left: p[0], top: p[1] })
const atPct = (p: Point) => ({ left: `${p[0]}%`, top: `${p[1]}%` })
/** Panorama positions were measured below the sea added for the title ribbon. */
const panY = (y: number) => PANORAMA_PAD * 100 + y * (1 - PANORAMA_PAD)

function Panorama({ size, trip, onLeg, onFinal }: { size: { width: number; height: number }; trip: TripOnMap; onLeg: (v: LegView) => void; onFinal: () => void }) {
  const final = finalLook(trip)
  return (
    <>
      <svg className="imap-layer" viewBox={`0 0 ${size.width} ${size.height}`}>
        <g transform={`translate(0,${size.height * PANORAMA_PAD}) scale(${size.width / 100},${size.height * (1 - PANORAMA_PAD) / 100})`}>
          {PANORAMA_LEGS.map((leg) => (
            <path key={leg.cefr} d={REGION_PATHS[leg.cefr]} className={`imap-region ${legOnMap(leg, trip)}`} vectorEffect="non-scaling-stroke" onClick={() => onLeg(mapOfLeg(leg, trip))} />
          ))}
        </g>
      </svg>
      <img className="imap-banner" src={mapBanner} alt="WordTrip" draggable={false} />
      {PANORAMA_LEGS.map((leg) => {
        const state = legOnMap(leg, trip)
        return (
          <button key={leg.cefr} className="imap-chip" style={atPct([leg.chip[0], panY(leg.chip[1])])} onClick={() => onLeg(mapOfLeg(leg, trip))}>
            {state === 'done' ? '✅ ' : state === 'now' ? <><MotorhomeIcon /> </> : ''}{leg.label}
          </button>
        )
      })}
      <button className={`imap-pin ${FINAL_BOSS_PIN.small ? 'small' : 'big'} ${final}`} style={atPct([FINAL_BOSS_PIN.at[0], panY(FINAL_BOSS_PIN.at[1])])} onClick={onFinal} title="Chefão Final">
        <Drop {...BOSS_PIN[trip.finalDone ? 'done' : 'todo']} />
        <span className="imap-face">{final === 'locked' ? '🔒' : <PinFace src={finalBossPicture()} icon={FINAL_BOSS.icon} />}</span>
      </button>
    </>
  )
}

interface LegMapProps {
  view: LegView; size: { width: number; height: number }; trip: TripOnMap; route: City[]
  showCities: boolean; showTacks: boolean; go: (v: MapView) => void; open: (s: Sheet) => void
}

function LegMap({ view, size, trip, route, showCities, showTacks, go, open }: LegMapProps) {
  const map = MAPS[view]
  const { next } = neighbourMaps(view)
  const nums = citiesOf(view)
  const road = useMemo(() => roadOf(view, size), [view, size.width, size.height]) // eslint-disable-line react-hooks/exhaustive-deps
  const driven = drivenStretches(view, trip)
  const lastLeg = legOfCity(nums[nums.length - 1])
  const officer = customsLook(lastLeg.cefr, trip)
  const customsPx: Point | null = map.customs ? [map.customs[0] * size.width / 100, map.customs[1] * size.height / 100] : null
  return (
    <>
      <svg className="imap-layer" viewBox={`0 0 ${size.width} ${size.height}`}>
        <path d={roadPath(road, 0, road.stretches.length)} className="imap-road-halo" />
        <path d={roadPath(road, 0, driven)} className="imap-road-done" />
        <path d={roadPath(road, driven, road.stretches.length)} className="imap-road-todo" />
      </svg>
      {customsPx && (
        <button className={`imap-pin ${officer}`} style={at(customsPx)} onClick={() => open({ kind: 'customs', cefr: lastLeg.cefr })} title="Aduana">
          <Drop {...BOSS_PIN[trip.customsDone.has(lastLeg.cefr) ? 'done' : 'todo']} number={lastLeg.cefr} color="#fff" />
          <span className="imap-face">{officer === 'locked' ? '🔒' : <PinFace src={customsPicture(lastLeg.cefr)} icon="🛂" />}</span>
        </button>
      )}
      {customsPx && trip.atCustoms === lastLeg.cefr && <Van at={customsVanPx(view, size)} />}
      {map.spot && next && <button className="imap-spot" style={atPct(map.spot.at)} onClick={() => go(next)}>{map.spot.label}</button>}
      {/* Every city's dot on the road stays visible, under the pins. */}
      {nums.map((n) => <span key={`dot${n}`} className="imap-dot" style={at(roadPx(view, n, size))} />)}
      {nums.map((n) => {
        const state = cityOnMap(n, trip)
        const city = route[n - 1]
        return (
          <CityPins key={n} n={n} state={state} van={n === trip.current} city={city} look={pictureLook(n, 'city', trip)} road={roadPx(view, n, size)} side={sidePx(view, n, size)}
            showCity={showCities} showTack={showTacks} onOpen={() => open({ kind: 'city', n })} />
        )
      })}
    </>
  )
}

function CityPins({ n, state, van, city, look, road, side, showCity, showTack, onOpen }: {
  n: number; state: ReturnType<typeof cityOnMap>; van: boolean; city: City; look: Look; road: Point; side: Point; showCity: boolean; showTack: boolean; onOpen: () => void
}) {
  return (
    <>
      {state === 'beaten' && showTack && <Tack at={road} />}
      {van && <Van at={state === 'beaten' ? [side[0] + 34, side[1]] : side} onClick={onOpen} />}
      {showCity && (
        <button className={`imap-pin ${look}`} style={at(state === 'beaten' ? side : road)} onClick={onOpen} title={`${n} · ${city.name}`}>
          <Drop fill="#fdf3e1" line="#b8875a" number={n} />
          <span className="imap-face">
            {look === 'locked' ? '🔒' : <PinFace src={cityPicture(n)} icon={city.icon} />}
          </span>
        </button>
      )}
    </>
  )
}

function Drop({ fill, line, number, color = '#0f766e' }: { fill: string; line: string; number?: number | string; color?: string }) {
  return (
    <svg className="imap-drop" viewBox="0 0 40 56" aria-hidden="true">
      <path d="M20 55 C16 47 3 38 3 20 A17 17 0 1 1 37 20 C37 38 24 47 20 55 Z" fill={fill} stroke={line} strokeWidth="2" />
      {number !== undefined && <text x="20" y="44" textAnchor="middle" fontSize="10" fontWeight="700" fill={color}>{number}</text>}
    </svg>
  )
}

/** The picture in a pin, or its emoji while the picture isn't drawn. */
function PinFace({ src, icon }: { src: string | null; icon: string }) {
  return src ? <img src={src} alt="" loading="lazy" /> : <>{icon}</>
}

function Van({ at: p, onClick }: { at: Point; onClick?: () => void }) {
  return (
    <button className="imap-pin van" style={at(p)} onClick={onClick} title="Você está aqui">
      <Drop fill="#0f766e" line="#0b4f4a" />
      <span className="imap-face"><img src={vehiclePin} alt="" /></span>
    </button>
  )
}

function Tack({ at: p }: { at: Point }) {
  return (
    <svg className="imap-tack" style={at(p)} viewBox="0 0 24 30" aria-hidden="true">
      <path d="M12 14 L12 29" stroke="#8a8a8a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="9" r="8" fill="#d94b3d" stroke="#8f2a20" strokeWidth="1.5" />
      <circle cx="9.3" cy="6.4" r="2.6" fill="#ffb3a6" />
    </svg>
  )
}

// --- the sheet: postcard, boss, customs, Final Boss ---------------------------------------------

function Photo({ look, src, fallback, lockedText }: { look: Look; src: string | null; fallback: string; lockedText: string }) {
  if (look === 'locked') return <div className="imap-photo locked"><span>🔒</span><span className="imap-soon">{lockedText}</span></div>
  return (
    <div className={`imap-photo ${look === 'grey' ? 'locked' : ''}`}>
      {src ? <img src={src} alt="" /> : <><span>{fallback}</span><span className="imap-soon">Imagem ainda não feita</span></>}
    </div>
  )
}

/** ‹ › beside the title of a city's or a boss's window: the previous and the next one. */
function StepButtons({ before, after, n, go }: { before: string; after: string; n: number; go: (n: number) => void }) {
  return (
    <span className="imap-step">
      <button aria-label={before} disabled={n <= 1} onClick={() => go(n - 1)}><Chevron left /></button>
      <button aria-label={after} disabled={n >= LAST_CITY} onClick={() => go(n + 1)}><Chevron /></button>
    </span>
  )
}

/** Drawn, not the ‹ › letters: those sit off the center of a circle, each font in its own way. */
const Chevron = ({ left = false }: { left?: boolean }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d={left ? 'M10 3 5 8l5 5' : 'M6 3l5 5-5 5'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

function MapSheet({ sheet, trip, route, beatenOn, open, close }: { sheet: Sheet; trip: TripOnMap; route: City[]; beatenOn: ReadonlyMap<number, Date>; open: (s: Sheet) => void; close: () => void }) {
  const body = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => { if (body.current) body.current.scrollTop = 0 }, [sheet])
  let content: ReactNode
  let buttons: ReactNode = <button className="imap-btn" onClick={close}>Fechar</button>

  if (sheet.kind === 'city' || sheet.kind === 'boss') {
    const { n } = sheet
    const city = route[n - 1]
    const story = STORIES[city.phaseId]
    const state = cityOnMap(n, trip)
    const reached = cityRevealed(n, trip)
    if (sheet.kind === 'city') {
      content = (
        <>
          <Photo look={pictureLook(n, 'city', trip)} src={cityPicture(n)} fallback={city.icon} lockedText="Vença mais chefões para avistar esta cidade" />
          <div className="imap-title-row">
            <h2>{n} · {city.name}</h2>
            <StepButtons before="Cidade anterior" after="Próxima cidade" n={n} go={(to) => open({ kind: 'city', n: to })} />
          </div>
          <p className="imap-meta">{[city.region, city.landmark].filter(Boolean).join(' · ')}</p>
          <span className="imap-status">{state === 'beaten' ? '📌 Chefão vencido' : state === 'current' ? <><MotorhomeIcon /> Você está aqui</> : trip.pending?.has(n) ? '⏳ Falta o 🏆 do chefão' : trip.released?.has(n) ? '🔓 Liberada pelo nivelamento' : reached ? '📖 Aberta para estudo' : '🔒 Ainda não chegou'}</span>
          <div className="imap-note"><b>💡 Curiosidade</b>{reached ? story?.curiosity.pt : '🔒 Aparece quando o motorhome chegar aqui.'}</div>
          <Link className="imap-go" to="/mapa" state={{ city: city.phaseId }}>📋 Ver esta cidade no roteiro ›</Link>
        </>
      )
      buttons = <><button className="imap-btn alt" onClick={() => open({ kind: 'boss', n })}>⚔️ Chefão</button>{buttons}</>
    } else {
      const boss = story?.boss
      content = (
        <>
          <Photo look={pictureLook(n, 'boss', trip)} src={bossPicture(n)} fallback={boss?.icon ?? '🎭'} lockedText="Vença mais chefões para avistar este chefão" />
          <div className="imap-title-row">
            <h2>{reached ? boss?.name : `🔒 Chefão de ${city.name}`}</h2>
            <StepButtons before="Chefão anterior" after="Próximo chefão" n={n} go={(to) => open({ kind: 'boss', n: to })} />
          </div>
          <p className="imap-meta">Chefão da cidade {n} · {city.name}</p>
          <span className="imap-status">{state === 'beaten' ? `🏆 Vencido${beatenOn.has(n) ? ` · ${shortDate(beatenOn.get(n)!)}` : ''}` : state === 'current' || trip.pending?.has(n) || trip.released?.has(n) ? '⏳ Esperando você' : reached ? '⏳ Espera o motorhome chegar' : '🔒 Aparece quando o motorhome chegar'}</span>
          {reached && <div className="imap-note">{boss?.about}</div>}
          {reached && <Link className="imap-go" to={`/chefao/${city.phaseId}`}>⚔️ Ir para a página do chefão ›</Link>}
        </>
      )
      buttons = <><button className="imap-btn alt" onClick={() => open({ kind: 'city', n })}>← Cartão-postal</button>{buttons}</>
    }
  } else if (sheet.kind === 'customs') {
    const { cefr } = sheet
    const officer = CUSTOMS_OFFICERS[cefr]
    const done = trip.customsDone.has(cefr), waiting = trip.atCustoms === cefr
    content = (
      <>
        <Photo look={customsLook(cefr, trip)} src={customsPicture(cefr)} fallback="🛂" lockedText="Chegue a este trecho para avistar o fiscal" />
        <h2>🛂 Aduana do trecho {cefr}</h2>
        <p className="imap-meta">{officer.name}</p>
        <span className="imap-status">{done ? '✅ Liberada' : waiting ? '⏳ Esperando você' : '🔒 Abre depois da última cidade do trecho'}</span>
        <div className="imap-note">{officer.about}</div>
        {customsLook(cefr, trip) !== 'locked' && <Link className="imap-go" to={`/aduana/${cefr}`}>🛂 Ir para a página da Aduana ›</Link>}
      </>
    )
  } else {
    const waiting = PANORAMA_LEGS.every((l) => trip.customsDone.has(l.cefr))
    content = (
      <>
        <Photo look={finalLook(trip)} src={finalBossPicture()} fallback={FINAL_BOSS.icon} lockedText="Chegue ao trecho B1 para avistar o Chefão Final" />
        <h2>🏆 Chefão Final · {FINAL_BOSS.name}</h2>
        <p className="imap-meta">A prova da viagem inteira, do Brasil a {COURSE.destination}</p>
        <span className="imap-status">{trip.finalDone ? '🏆 Vencido' : waiting ? '⏳ Esperando você' : `🔒 Depois da aduana de ${COURSE.destination}`}</span>
        <div className="imap-note">{FINAL_BOSS.about}</div>
        {finalLook(trip) !== 'locked' && <Link className="imap-go" to="/chefao-final">🏆 Ir para a página do Chefão Final ›</Link>}
      </>
    )
  }

  return (
    <div className="imap-sheet-bg" onClick={(e) => { if (e.target === e.currentTarget) close() }}>
      <div className="imap-sheet" role="dialog" aria-modal="true">
        <div className="imap-sheet-body" ref={body}>{content}</div>
        <div className="imap-sheet-foot">{buttons}</div>
      </div>
    </div>
  )
}

/** The buttons of 🚗 Autoescola or 🎛️ Painel do motorhome, all of them: a locked one opens its peek. */

/** 📸 Álbum da viagem from the map's tool bar, in the map's window. */
function AlbumWindow({ onClose }: { onClose: () => void }) {
  const album = useAlbum()
  return (
    <div className="imap-sheet-bg" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="imap-sheet" role="dialog" aria-modal="true" aria-label="Álbum da viagem">
        <div className="imap-sheet-body">
          <h2>📸 Álbum da viagem{album ? ` · ${album.items.filter((i) => i.at).length} de ${album.items.length}` : ''}</h2>
          {album ? <Album data={album} /> : <p>Carregando…</p>}
        </div>
        <div className="imap-sheet-foot"><button className="imap-btn" onClick={onClose}>Fechar</button></div>
      </div>
    </div>
  )
}
