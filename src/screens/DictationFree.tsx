import { useLiveQuery } from 'dexie-react-hooks'
import PageCover from '../components/PageCover.tsx'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import DictationRound, { NotEnough } from '../components/DictationRound.tsx'
import FilterFold from '../components/FilterFold.tsx'
import { InfoIcon } from '../components/Info.tsx'
import MotorhomeIcon from '../components/MotorhomeIcon.tsx'
import RoundSize from '../components/RoundSize.tsx'
import { clampSize, FREE_CAP, FREE_MIN } from '../components/roundSize.ts'
import { LEGS } from '../content/legs.ts'
import { TOPICS, type Cefr, type Topic } from '../content/types.ts'
import { db } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import type { DictationCheck, DictationItem } from '../dictation/dictation.ts'
import { freeUnlocks, matchesFree, pickFree, SENTENCE_TYPES, type FreeFilters, type FreeSentence } from '../dictation/freeRound.ts'
import { loadFreeDictation } from '../dictation/store.ts'
import { bossAccuracy, STAGES } from '../dictation/trail.ts'
import { TOPIC_PT } from '../game/preview.ts'
import { useActiveTime } from '../study/activeTime.ts'
import { groupOf, ORIGIN_GROUPS, type OriginTag } from '../study/customRound.ts'
import { byOrigin, GROUP_NAMES, originLabel, toggled } from '../study/originLabels.ts'
import { LIGHTS } from '../study/lights.ts'
import type { Light } from '../study/scheduler.ts'

// 🎧 Treino livre do ditado (/ditado/livre): the same filters as the 🔁 Revisões over the sentences
// of the words already answered, plus the type of sentence and "only the ones I missed" (see
// dictation/freeRound.ts). Opens with the trail's first mini boss; the Tema filter, "only the
// ones I missed" and each type of sentence open with later ones. ?tema=food and ?erradas=1 come
// from the old free practice links.

const LIGHT_ORDER: Light[] = ['discovering', 'learning', 'learned']
type ListFilter = 'levels' | 'lights' | 'topics' | 'origins' | 'types'

const stageNumber = (id: string) => STAGES.findIndex((s) => s.id === id) + 1

export default function DictationFree() {
  useActiveTime(true)
  const dev = useDevMode()
  const [params] = useSearchParams()
  const lessons = useLiveQuery(() => db.schoolLessons.toArray())
  const [data, setData] = useState<{ sentences: FreeSentence[]; recent: Set<string> } | null>(null)
  const [round, setRound] = useState(0)
  useEffect(() => { void loadFreeDictation().then(setData) }, [round])
  const startTopic = params.get('tema') as Topic | null
  const [on, setOn] = useState({ levels: false, lights: false, topics: !!startTopic, origins: false, types: false })
  const [picked, setPicked] = useState({ levels: [] as Cefr[], lights: [] as Light[], topics: startTopic ? [startTopic] : [] as Topic[], origins: [] as OriginTag[], types: [] as string[] })
  const [missed, setMissed] = useState(params.get('erradas') === '1')
  const [size, setSize] = useState(FREE_MIN)
  const [items, setItems] = useState<DictationItem[] | null>(null)
  const [end, setEnd] = useState<{ checks: DictationCheck[]; xp: number } | null>(null)

  if (!data || !lessons) return <section className="screen"><p className="muted">Preparando o ditado…</p></section>
  const opened = freeUnlocks(lessons, dev)
  if (!opened.page) return <NotEnough text={`O treino livre abre quando você vencer o mini chefão do Desafio 1 (${STAGES[0].name}).`} />

  // A filter that is off (or on with nothing chosen) lets everything pass; a locked one stays off.
  const filters: FreeFilters = {
    levels: on.levels ? picked.levels : [],
    lights: on.lights ? picked.lights : [],
    topics: on.topics && opened.topics ? picked.topics : [],
    origins: on.origins ? picked.origins : [],
    types: on.types ? picked.types.filter((t) => opened.types.has(t)) : [],
    missed: missed && opened.missed,
  }
  const { sentences, recent } = data
  const count = (f: FreeFilters) => sentences.filter((s) => matchesFree(s, f)).length
  const available = count(filters)
  const max = Math.min(available, FREE_CAP)

  if (end)
    return (
      <section className="screen">
        <h1>Ditado concluído! 🎧</h1>
        <div className="card">
          <p><strong>{Math.round(bossAccuracy(end.checks) * 100)}%</strong> das palavras certas em {end.checks.length} frases.</p>
          <p><strong>+{end.xp} km</strong> rodados <MotorhomeIcon /></p>
          <button className="button primary" onClick={() => { setEnd(null); setItems(null); setData(null); setRound((r) => r + 1) }}>Mais um ditado</button>
          <Link className="button" to="/ditado">Voltar à trilha</Link>
        </div>
      </section>
    )
  if (items) return <DictationRound key={round} items={items} eyebrow="🎧 Treino livre" onEnd={(checks, xp) => setEnd({ checks, xp })} />

  const candidates = sentences.map((s) => s.candidate)
  const levels = LEGS.filter((l) => candidates.some((c) => c.cefr === l.cefr))
  const origins = [...new Set(candidates.flatMap((c) => c.origins))].sort(byOrigin)
  const topics = TOPICS.filter((t) => candidates.some((c) => c.sense.topics.includes(t))).sort((a, b) => TOPIC_PT[a].localeCompare(TOPIC_PT[b]))
  const summary = (key: ListFilter, labels: string[]) => (!on[key] ? 'todos' : labels.length ? labels.join(', ') : 'escolha abaixo')

  const chip = (key: ListFilter, value: string, label: string) => (
    <button key={value} className="chip" disabled={!on[key]} aria-pressed={on[key] && (picked[key] as string[]).includes(value)}
      onClick={() => setPicked((p) => ({ ...p, [key]: toggled(p[key] as string[], value) }))}>
      {label} <small className="muted">{count({ ...filters, [key]: [value] })}</small>
    </button>
  )
  const fold = (key: ListFilter, title: string, labels: string[], children: ReactNode) => (
    <FilterFold title={title} on={on[key]} onToggle={(v) => setOn({ ...on, [key]: v })} summary={summary(key, labels)}>{children}</FilterFold>
  )

  return (
    <section className="screen">
      <PageCover page={{ id: 'dictation', icon: '🎧', label: 'Ditado · Treino livre', block: 'school' }} />
      <p className="eyebrow page-title">🎧 Ditado</p>
      <h1 className="page-title">🎧 Treino livre <InfoIcon>Monte um ditado com as frases das palavras que você já respondeu. Cada filtro tem uma chave: desligado, vale tudo. Sem nenhum filtro, a maior parte das frases vem das últimas cidades. O Tema, o Só as que mais errei e cada tipo de frase abrem com os mini chefões da trilha. Ouça quantas vezes quiser, no normal 🔊 ou no segundo botão, na velocidade dos Ajustes. As respostas não mexem no semáforo nem nas revisões.</InfoIcon></h1>
      <p className="muted">Ditado sob medida com as frases das palavras que você já viu.</p>

      {fold('levels', 'Nível', picked.levels, <div className="chips">{levels.map((l) => chip('levels', l.cefr, `${l.cefr} · ${l.name}`))}</div>)}
      {fold('lights', 'Semáforo', LIGHT_ORDER.filter((l) => picked.lights.includes(l)).map((l) => LIGHTS[l].icon),
        <div className="chips">{LIGHT_ORDER.map((l) => chip('lights', l, `${LIGHTS[l].icon} ${LIGHTS[l].label}`))}</div>)}
      {opened.topics
        ? fold('topics', 'Tema', picked.topics.map((t) => TOPIC_PT[t]), <div className="chips">{topics.map((t) => chip('topics', t, TOPIC_PT[t]))}</div>)
        : <div className="card"><h2>🔒 Tema</h2><p className="muted">Abre ao vencer o mini chefão do Desafio 2 ({STAGES[1].name}).</p></div>}
      {fold('origins', 'Origem', picked.origins.map(originLabel),
        ORIGIN_GROUPS.filter((g) => origins.some((o) => groupOf(o) === g)).map((g) => (
          <div key={g}>
            {g !== 'map' && g !== 'wild' && <h3>{GROUP_NAMES[g]}</h3>}
            <div className="chips">{origins.filter((o) => groupOf(o) === g).map((o) => chip('origins', o, g === 'shop' || g === 'radio' || g === 'glovebox' ? originLabel(o) : GROUP_NAMES[g]))}</div>
          </div>
        )))}
      {fold('types', 'Tipo de frase', SENTENCE_TYPES.filter((t) => picked.types.includes(t.id)).map((t) => `${t.icon} ${t.name}`), <>
        <div className="chips">{SENTENCE_TYPES.map((t) => opened.types.has(t.id)
          ? chip('types', t.id, `${t.icon} ${t.name}`)
          : <button key={t.id} className="chip chip-locked" disabled>🔒 {t.icon} {t.name} <small>Desafio {stageNumber(t.id)}</small></button>)}</div>
        {opened.types.size < SENTENCE_TYPES.length && <p className="muted">🔒 Cada tipo abre ao vencer o mini chefão do desafio dele na trilha.</p>}
      </>)}

      <div className="card">
        {opened.missed
          ? <label className="toggle">
              <input type="checkbox" checked={missed} onChange={(e) => setMissed(e.target.checked)} />
              🎯 Só as que mais errei <small className="muted">{count({ ...filters, missed: true })}</small>
            </label>
          : <p className="muted">🔒 🎯 Só as que mais errei: abre ao vencer o mini chefão do Desafio 3 ({STAGES[2].name}).</p>}
      </div>

      <div className="card settings-group">
        <p><strong>{available}</strong> {available === 1 ? 'frase' : 'frases'} com esses filtros.</p>
        {available > 0 && <RoundSize value={size} max={max} unit="frases" onChange={setSize} />}
        <button className="button primary" disabled={available === 0}
          onClick={() => setItems(pickFree(sentences, filters, clampSize(size, max), recent))}>
          {available ? `Começar (${clampSize(size, max)} frases)` : 'Nenhuma frase com esses filtros'}
        </button>
      </div>
      <Link className="button" to="/ditado">Voltar à trilha</Link>
    </section>
  )
}
