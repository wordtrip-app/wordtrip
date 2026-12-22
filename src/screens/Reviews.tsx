import { useLiveQuery } from 'dexie-react-hooks'
import { useMemo, useState, type ReactNode } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { InfoIcon } from '../components/Info.tsx'
import RoundSize from '../components/RoundSize.tsx'
import { clampSize } from '../components/roundSize.ts'
import { LEGS } from '../content/legs.ts'
import { packs } from '../content/index.ts'
import { TOPICS, type Cefr, type Topic } from '../content/types.ts'
import { genreOf } from '../radio/radio.ts'
import { TOPIC_PT } from '../game/preview.ts'
import { groupOf, matchesFilters, ORIGIN_GROUPS, packTheme, packThemeName, ROUND_DEFAULT, ROUND_MAX, roundQuery, type OriginGroup, type OriginTag, type RoundCandidate, type RoundFilters } from '../study/customRound.ts'
import { loadRoundCandidates } from '../study/customRoundStore.ts'
import { LIGHTS } from '../study/lights.ts'
import type { Light } from '../study/scheduler.ts'

// 🔁 Revisões: the traveler builds a round from the cards already answered (map, shop, Coringas,
// Porta-luvas, Rádio), with four filters (level, traffic light, theme, origin), "only Oficina
// words", the size and "weakest first". The cards are drawn when the round starts, so the same
// filters never bring the same order twice.

const LIGHT_ORDER: Light[] = ['discovering', 'learning', 'learned']

/** The list filters (the Oficina one is a plain switch). */
type ListFilter = 'levels' | 'lights' | 'topics' | 'origins'

const GROUP_NAMES: Record<OriginGroup, string> = {
  map: '🗺️ Mapa', shop: '🏪 Lojinha', wild: '🃏 Palavras-coringa', glovebox: '🧤 Porta-luvas', radio: '📻 Rádio',
}

/** The button text of an origin tag. */
function originLabel(tag: OriginTag): string {
  if (tag === 'map') return '🗺️ Mapa'
  if (tag === 'wild') return '🃏 Coringas'
  if (tag === 'finds') return '🔖 Achados'
  if (tag === 'trips') return '🛣️ Passeios'
  if (tag.startsWith('radio:')) {
    const g = genreOf(tag.slice('radio:'.length))
    return `${g.icon} ${g.name}`
  }
  const pack = packs.find((p) => `pack:${packTheme(p)}` === tag)
  return pack ? `${pack.icon} ${packThemeName(pack)}` : tag
}

/** Fixed order inside a group: Achados before Passeios; packs and genres alphabetically. */
const ORIGIN_ORDER = ['map', 'wild', 'finds', 'trips']
const byOrigin = (a: OriginTag, b: OriginTag) =>
  (ORIGIN_ORDER.indexOf(a) + 1 || 99) - (ORIGIN_ORDER.indexOf(b) + 1 || 99) || originLabel(a).slice(2).localeCompare(originLabel(b).slice(2))

/** A filter card: folds open on its title, with an on/off switch beside it. */
function FilterFold({ title, on, summary, onToggle, children }: { title: string; on: boolean; summary: string; onToggle: (on: boolean) => void; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="card filter-fold">
      <div className="filter-head">
        <button className="filter-title" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <h2>{title} <span className="muted">· {summary}</span></h2>
          <span className="muted" aria-hidden="true">{open ? '▴' : '▾'}</span>
        </button>
        <label className="filter-switch">
          <input type="checkbox" role="switch" checked={on} aria-label={`Filtro de ${title.toLowerCase()}`}
            onChange={(e) => { onToggle(e.target.checked); if (e.target.checked) setOpen(true) }} />
        </label>
      </div>
      {open && (
        <div className={on ? '' : 'filter-off'}>
          {!on && <p className="muted">Desligado: vale tudo. Ligue a chave para escolher.</p>}
          {children}
        </div>
      )}
    </div>
  )
}

function toggled<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item]
}

export default function Reviews() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const loaded = useLiveQuery(loadRoundCandidates)
  const candidates = useMemo<RoundCandidate[]>(() => loaded ?? [], [loaded])
  // The Oficina links here with ?oficina=1 to train the words it repaired.
  const [repaired, setRepaired] = useState(params.get('oficina') === '1')
  const [on, setOn] = useState({ levels: false, lights: false, topics: false, origins: false })
  const [picked, setPicked] = useState<RoundFilters>({ levels: [], lights: [], topics: [], origins: [] })
  const [size, setSize] = useState(ROUND_DEFAULT)
  const [weakestFirst, setWeakestFirst] = useState(false)

  // A filter that is off (or on with nothing chosen) lets everything pass.
  const filters: RoundFilters = {
    levels: on.levels ? picked.levels : [],
    lights: on.lights ? picked.lights : [],
    topics: on.topics ? picked.topics : [],
    origins: on.origins ? picked.origins : [],
    repaired,
  }
  const count = (f: RoundFilters) => candidates.filter((c) => matchesFilters(c, f)).length
  const available = count(filters)
  const max = Math.min(available, ROUND_MAX)

  if (!loaded) return <section className="screen"><p className="muted">Carregando…</p></section>

  const levels = LEGS.filter((l) => candidates.some((c) => c.cefr === l.cefr))
  const origins = [...new Set(candidates.flatMap((c) => c.origins))].sort(byOrigin)
  const topics = TOPICS.filter((t) => candidates.some((c) => c.sense.topics.includes(t))).sort((a, b) => TOPIC_PT[a].localeCompare(TOPIC_PT[b]))
  const summary = (key: ListFilter, labels: string[]) => (!on[key] ? 'todos' : labels.length ? labels.join(', ') : 'escolha abaixo')

  const chip = (key: ListFilter, value: Cefr | Light | Topic | OriginTag, label: string) => (
    <button key={value} className="chip" disabled={!on[key]} aria-pressed={on[key] && ((picked[key] ?? []) as string[]).includes(value)}
      onClick={() => setPicked((p) => ({ ...p, [key]: toggled((p[key] ?? []) as string[], value) }))}>
      {label} <small className="muted">{count({ ...filters, [key]: [value] })}</small>
    </button>
  )

  return (
    <section className="screen">
      <p className="eyebrow page-title">🎛️ Painel do motorhome</p>
      <h1 className="page-title">🔁 Revisões <InfoIcon>Monte um treino com os cards que você já respondeu: do mapa, da lojinha, das Coringas, do Porta-luvas e do Rádio. Cada filtro tem uma chave: desligado, vale tudo. O Nível é o trecho do mapa: com ele ligado, cards de outras origens só entram se você escolher a origem deles. A quantidade é dividida por igual entre as origens do treino. Os cards são sorteados na hora de começar, então a ordem nunca se repete. As respostas valem como revisão: mexem no semáforo e na próxima data de cada card.</InfoIcon></h1>
      <p className="muted">Treino sob medida com as palavras que você já viu.</p>

      <FilterFold title="Nível" on={on.levels} onToggle={(v) => setOn({ ...on, levels: v })}
        summary={summary('levels', picked.levels)}>
        <div className="chips">{levels.map((l) => chip('levels', l.cefr, `${l.cefr} · ${l.name}`))}</div>
      </FilterFold>

      <FilterFold title="Semáforo" on={on.lights} onToggle={(v) => setOn({ ...on, lights: v })}
        summary={summary('lights', LIGHT_ORDER.filter((l) => picked.lights.includes(l)).map((l) => LIGHTS[l].icon))}>
        <div className="chips">{LIGHT_ORDER.map((l) => chip('lights', l, `${LIGHTS[l].icon} ${LIGHTS[l].label}`))}</div>
      </FilterFold>

      <FilterFold title="Tema" on={on.topics} onToggle={(v) => setOn({ ...on, topics: v })}
        summary={summary('topics', picked.topics.map((t) => TOPIC_PT[t]))}>
        <div className="chips">{topics.map((t) => chip('topics', t, TOPIC_PT[t]))}</div>
      </FilterFold>

      <FilterFold title="Origem" on={on.origins} onToggle={(v) => setOn({ ...on, origins: v })}
        summary={summary('origins', (picked.origins ?? []).map(originLabel))}>
        {ORIGIN_GROUPS.filter((g) => origins.some((o) => groupOf(o) === g)).map((g) => (
          <div key={g}>
            {g !== 'map' && g !== 'wild' && <h3>{GROUP_NAMES[g]}</h3>}
            <div className="chips">{origins.filter((o) => groupOf(o) === g).map((o) => chip('origins', o, g === 'shop' || g === 'radio' || g === 'glovebox' ? originLabel(o) : GROUP_NAMES[g]))}</div>
          </div>
        ))}
      </FilterFold>

      {candidates.some((c) => c.repaired) && (
        <div className="card">
          <label className="toggle">
            <input type="checkbox" checked={repaired} onChange={(e) => setRepaired(e.target.checked)} />
            🔧 Só palavras consertadas na Oficina <small className="muted">{count({ ...filters, repaired: true })}</small>
          </label>
        </div>
      )}

      <div className="card settings-group">
        <p><strong>{available}</strong> {available === 1 ? 'card' : 'cards'} com esses filtros.</p>
        {available > 0 && <RoundSize value={size} max={max} unit="cards" onChange={setSize} />}
        <label className="toggle">
          <input type="checkbox" checked={weakestFirst} onChange={(e) => setWeakestFirst(e.target.checked)} />
          🎯 Priorizar os mais fracos
        </label>
        <p className="muted">{weakestFirst
          ? 'Entre os filtrados, entram os cards com mais risco de esquecer agora (vistos poucas vezes, errados ou parados há tempo), em ordem embaralhada.'
          : 'Sorteio puro entre os filtrados, numa ordem nova a cada vez.'}</p>
        <button className="button primary" disabled={available === 0}
          onClick={() => navigate(`/estudar?${roundQuery(filters, clampSize(size, max), weakestFirst)}`)}>
          {available ? `Começar (${clampSize(size, max)} cards)` : 'Nenhum card com esses filtros'}
        </button>
      </div>
      <Link className="button" to="/">Voltar ao início</Link>
    </section>
  )
}
