import { useLiveQuery } from 'dexie-react-hooks'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import FilterFold from '../components/FilterFold.tsx'
import { InfoIcon } from '../components/Info.tsx'
import RoundSize from '../components/RoundSize.tsx'
import { clampSize } from '../components/roundSize.ts'
import { LEGS } from '../content/legs.ts'
import { TOPICS, type Cefr, type Topic } from '../content/types.ts'
import { TOPIC_PT } from '../game/preview.ts'
import { groupOf, matchesFilters, ORIGIN_GROUPS, ROUND_DEFAULT, ROUND_MAX, roundQuery, type OriginTag, type RoundCandidate, type RoundFilters } from '../study/customRound.ts'
import { byOrigin, GROUP_NAMES, originLabel, toggled } from '../study/originLabels.ts'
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
