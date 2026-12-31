import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import CardPictureField from '../components/CardPictureField.tsx'
import CardSkeleton from '../components/CardSkeleton.tsx'
import DictionaryDownload from '../components/DictionaryDownload.tsx'
import { InfoIcon } from '../components/Info.tsx'
import { ToneBadge } from '../components/LightBadge.tsx'
import { getPhaseOfSense, getRouteSensesByLemma } from '../content/index.ts'
import { db, type ExplorerEntry } from '../db/db.ts'
import { normalizeWord } from '../dictionary/lemmatize.ts'
import { useDictionary } from '../dictionary/useDictionary.ts'
import { explorerSenseId } from '../explorer/explorer.ts'
import { newSkeleton, skeletonOfWord, skeletonProblems, wordOfSkeleton, type Skeleton } from '../explorer/skeleton.ts'
import { deletePicture } from '../pictures/store.ts'
import { LEAVE_UNSAVED_WARNING, mayLeave, useExamGuard } from '../game/examGuard.ts'
import { useAccent } from '../favorites/useAccent.ts'
import { COURSE } from '../language.ts'

/** Completes an inbox word (or edits one) in the "esqueleto do card", or picks the route's sense. */
export default function ExplorerForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  // Opened from another screen (a Rádio song): saving or going back returns there.
  const back = useSearchParams()[0].get('voltar')
  const entry = useLiveQuery(() => db.explorer.get(Number(id)), [id])
  // A Rádio card keeps its verse as the first sentence.
  const fromSong = useLiveQuery(async () => {
    const detourId = (await db.explorer.get(Number(id)))?.detourId
    return detourId !== undefined && !!(await db.detours.get(detourId))?.song
  }, [id])
  const dictionary = useDictionary()
  // The skeleton starts filled with what the dictionary knows, so wait until it has loaded (or is missing).
  if (entry === undefined || fromSong === undefined || dictionary.status === 'checking') return <section className="screen"><p className="muted">Carregando…</p></section>
  return <Form key={entry.id} entry={entry} dictionary={dictionary} lockFirst={fromSong} onDone={() => navigate(back?.startsWith('/') ? back : '/diario')} />
}

function Form({ entry, dictionary, lockFirst, onDone }: { entry: ExplorerEntry; dictionary: ReturnType<typeof useDictionary>; lockFirst: boolean; onDone: () => void }) {
  const { dict, status, download } = dictionary
  const accent = useAccent()
  // Base forms of the captured word that exist in the dictionary ("went" → go).
  const bases = dict ? dict.resolve(entry.word) : []
  const saved = entry.draft as Skeleton | undefined
  const [lemma, setLemma] = useState<string | null>(entry.custom?.lemma ?? saved?.lemma ?? null)
  const current = lemma ?? bases[0] ?? (normalizeWord(entry.word) || entry.word.trim())
  const [routeChoice, setRouteChoice] = useState<string | null>(entry.senseId ?? null)
  const [skeleton, setSkeleton] = useState<Skeleton>(() =>
    entry.custom ? skeletonOfWord(entry.custom) : saved ?? newSkeleton(current, entry.sentence ?? '', dict?.lookup(current) ?? [], accent))

  // Leaving with something filled in and not saved asks first (tab bar, Voltar and the phone's Back).
  const [start, setStart] = useState(() => JSON.stringify([routeChoice, skeleton]))
  const [touched, setTouched] = useState(false)
  const [saving, setSaving] = useState(false)
  const [draftKept, setDraftKept] = useState(!!saved)
  const now = JSON.stringify([routeChoice, skeleton])
  const unsaved = touched && !saving && now !== start
  useExamGuard(unsaved, false, LEAVE_UNSAVED_WARNING)

  const routeSenses = getRouteSensesByLemma(current)
  const cards = useLiveQuery(() => db.cards.where('senseId').anyOf(routeSenses.map((s) => s.id)).toArray(), [current])
  const meanings = dict ? dict.lookup(skeleton.lemma.trim().toLowerCase()) : []
  const problems = skeletonProblems(skeleton)
  const canSave = routeChoice !== null || problems.length === 0

  function pickBase(base: string) {
    setLemma(base)
    setRouteChoice(null)
    setSkeleton(newSkeleton(base, entry.sentence ?? '', dict?.lookup(base) ?? [], accent))
  }

  async function save() {
    if (!canSave || entry.id === undefined) return
    setSaving(true)
    const base = { ...entry, status: 'ready' as const, draft: undefined }
    if (routeChoice) {
      await db.explorer.put({ ...base, senseId: routeChoice, custom: undefined })
      await deletePicture(explorerSenseId(entry.id))
    }
    else await db.explorer.put({ ...base, word: skeleton.lemma.trim(), senseId: undefined, custom: wordOfSkeleton(skeleton) })
    onDone()
  }

  /** Keeps the card half filled in, and the learner on the page. */
  async function saveDraft() {
    if (entry.id === undefined) return
    await db.explorer.update(entry.id, { draft: skeleton })
    setStart(now)
    setDraftKept(true)
  }

  return (
    <section className="screen" onInput={() => setTouched(true)} onClick={() => setTouched(true)}>
      {entry.status === 'inbox' && <p><Link to="/diario" onClick={(e) => { if (!mayLeave()) e.preventDefault() }}>‹ Diário</Link></p>}
      <h1>Completar a palavra <InfoIcon>
        Monte o seu card como ele aparece no estudo: a palavra e a tradução, a frase (a palavra vira a lacuna), o significado
        em {COURSE.name} e, se quiser, Mais sobre a palavra. O que o app já sabe vem preenchido.<br />
        Até 3 frases: no estudo, o card mostra uma de cada vez, como os cards da rota.<br />
        Os links 🔎 Wiktionary e 🌐 Google Tradutor abrem sites de fora do app, que ajudam a achar o significado, a IPA e a tradução.
      </InfoIcon></h1>

      {bases.length > 1 && !entry.custom && (
        <div className="sheet-choices">
          {bases.map((b) => (
            <button key={b} className={b === current ? 'active' : ''} onClick={() => pickBase(b)}>{b}</button>
          ))}
        </div>
      )}

      {status !== 'ready' && status !== 'checking' && (
        <div className="card">
          <DictionaryDownload status={status} onDownload={download} />
          <p className="muted">Sem o dicionário, você ainda pode escrever o significado no card.</p>
        </div>
      )}

      {routeSenses.length > 0 && !entry.custom && (
        <div className="card road-found">
          <p>🛣️ <strong>Encontrada na estrada!</strong> Essa palavra está na rota em {getPhaseOfSense(routeSenses[0].id)?.city}. Se for um destes sentidos, você estuda agora a versão da rota:</p>
          {routeSenses.map((s) => {
            const card = cards?.find((c) => c.senseId === s.id)
            return (
              <label key={s.id} className={`sense-option ${card ? 'disabled' : ''}`}>
                <input type="radio" name="sense" disabled={!!card} checked={routeChoice === s.id} onChange={() => setRouteChoice(s.id)} />
                <span>
                  {card && <ToneBadge fsrs={card.fsrs} comesBack />} <strong>{s.translationPt}</strong> · {s.definition}
                  {card && <em className="muted"> (você já estuda essa)</em>}
                </span>
              </label>
            )
          })}
          <label className="sense-option">
            <input type="radio" name="sense" checked={routeChoice === null} onChange={() => setRouteChoice(null)} />
            <span>Outro sentido: montar o meu card</span>
          </label>
        </div>
      )}

      {routeChoice === null && <CardSkeleton key={current} value={skeleton} onChange={setSkeleton} meanings={meanings} lockFirst={lockFirst && !!entry.custom} />}

      {routeChoice === null && entry.id !== undefined && <div className="card study"><CardPictureField senseId={explorerSenseId(entry.id)} /></div>}

      {routeChoice === null && problems.length > 0 && <p className="muted small-note">Falta: {problems.join(' ')}</p>}
      <div className="radio-actions">
        {entry.status === 'inbox'
          ? <button className="button" disabled={routeChoice !== null || (draftKept && now === start)} onClick={() => void saveDraft()}>{draftKept && now === start ? '✓ Rascunho salvo' : '💾 Salvar rascunho'}</button>
          : <button className="button" onClick={() => { if (mayLeave()) onDone() }}>Voltar</button>}
        <button className="primary" onClick={() => void save()} disabled={!canSave}>✔ Salvar palavra</button>
      </div>
    </section>
  )
}
