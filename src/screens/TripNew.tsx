import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { draftCards, type AiDraft } from '../aicards/aicards.ts'
import AiCards from '../components/AiCards.tsx'
import CardSkeleton from '../components/CardSkeleton.tsx'
import DictionaryDownload from '../components/DictionaryDownload.tsx'
import { InfoIcon } from '../components/Info.tsx'
import TwoStepButton from '../components/TwoStepButton.tsx'
import { ToneBadge } from '../components/LightBadge.tsx'
import { getPhaseOfSense, getRouteSensesByLemma, getSense } from '../content/index.ts'
import { synonymPt } from '../content/wordPt.ts'
import { db, type Accent, type Detour, type ExplorerEntry, type StudyCard, type TripWord } from '../db/db.ts'
import { DECK_MAX, DECK_MIN, deckProblem, tripDecks, tripLooseEntries, tripsOf } from '../deck/deck.ts'
import { analyzeText, pickLemma } from '../detour/analyze.ts'
import type { Dictionary } from '../dictionary/dictionary.ts'
import { useDictionary } from '../dictionary/useDictionary.ts'
import { explorerSenseId, POS_FROM_DICT, senseOfEntry } from '../explorer/explorer.ts'
import { gapOf, newSkeleton, sentenceWords, skeletonProblems, wordOfSkeleton, type Skeleton } from '../explorer/skeleton.ts'
import { useAccent } from '../favorites/useAccent.ts'
import { mayLeave, useExamGuard } from '../game/examGuard.ts'
import { COURSE } from '../language.ts'
import { lightOf, type Light } from '../study/scheduler.ts'
import { createTripDeck, discardTripDraft, saveTripDraft, type TripPick } from '../trip/store.ts'
import { countWords, cutWords, rankWords, TRIP_LIST_STEP, TRIP_PRESETS, TRIP_TITLE_MAX, TRIP_WORD_LIMIT, tripCount, tripDeckName, tripTitle, wordsOfKinds, type TripKinds } from '../trip/trip.ts'

const LEAVE_WARNING = 'Se você sair agora, as escolhas deste passeio se perdem (use 💾 Salvar rascunho para continuar depois). Deseja sair mesmo assim?'
const RANK: Record<Light, number> = { discovering: 1, learning: 2, learned: 3 }

/** What the text had, shown on top of the choice ("1.180 palavras · 412 diferentes…"). */
interface TextStats { totalWords: number; distinct: number; known: number; studying: number; fresh: number }

/** Everything on the choice screen, kept by "Salvar rascunho". */
interface DraftState {
  title: string
  text: string
  stats?: TextStats
  words: TripWord[]
  chosen: string[]
  entryIds: number[]
  skeletons: Record<string, Skeleton>
  /** The AI's cards being checked. */
  ai?: AiDraft
  /** Missing in drafts made before the filter: both kinds. */
  kinds?: TripKinds
}

/** "🛣️ Fazer um passeio" (/diario/passeio/novo) and the next deck of a Passeio from its 📋 Sobras (/diario/passeio/:id). */
export default function TripNew() {
  const id = useParams().id
  const tripId = id ? Number(id) : undefined
  const dictionary = useDictionary()
  const data = useLiveQuery(async () => {
    const [detours, entries, cards] = await Promise.all([db.detours.toArray(), db.explorer.toArray(), db.cards.toArray()])
    return { detours, entries, cards }
  })
  if (!data || dictionary.status === 'checking') return <section className="screen"><p className="muted">Carregando…</p></section>
  const trip = tripId !== undefined ? data.detours.find((d) => d.id === tripId && d.trip) : undefined
  if (tripId !== undefined && !trip) {
    return <section className="screen"><p>Passeio não encontrado.</p><Link className="button" to="/diario">Voltar ao Diário</Link></section>
  }
  // Spanish always has the course's words, but a text needs the whole dictionary.
  if (!dictionary.dict || dictionary.status !== 'ready') {
    return (
      <section className="screen">
        <h1>🛣️ Fazer um passeio</h1>
        <div className="card">
          <p>Para ler o texto, o app usa o dicionário offline.</p>
          <DictionaryDownload status={dictionary.status} onDownload={dictionary.download} />
        </div>
      </section>
    )
  }
  return <Trip key={tripId ?? 'new'} dict={dictionary.dict} trip={trip} {...data} />
}

/** The first meanings of a word, the text's part of speech first (a verb form in the text → a verb sense). */
const meaningsOf = (dict: Dictionary, w: TripWord) => {
  const all = dict.lookup(w.lemma)
  return w.posHint ? [...all.filter((m) => m.pos === w.posHint), ...all.filter((m) => m.pos !== w.posHint)] : all
}

/** The card the app proposes for a word of the text: its first meaning, the text's sentence, the blank found. */
function proposedSkeleton(dict: Dictionary, w: TripWord, accent: Accent): Skeleton {
  const s = newSkeleton(w.lemma, w.sentence, meaningsOf(dict, w), accent)
  const first = s.sentences[0]
  if (gapOf(first, w.lemma)) return s
  // The word appears as a form the gap search doesn't know (went → go): blank the form the dictionary resolves.
  const tapped = sentenceWords(first.text).findIndex((t) => pickLemma(t.word.toLowerCase(), dict.resolve(t.word.toLowerCase())) === w.lemma)
  return tapped < 0 ? s : { ...s, sentences: [{ ...first, tapped }, ...s.sentences.slice(1)] }
}

function Trip({ dict, trip, detours, entries, cards }: { dict: Dictionary; trip?: Detour; detours: Detour[]; entries: ExplorerEntry[]; cards: StudyCard[] }) {
  const navigate = useNavigate()
  const accent = useAccent()
  const saved = trip?.trip?.draft as DraftState | undefined
  // A Passeio with words already (in decks or Sobras) keeps its title; a new one (or its first draft) takes the typed one.
  const titleFixed = !!trip && entries.some((e) => e.tripId === trip.id)
  const configured = trip ? tripLooseEntries(entries, trip.id!) : []
  const rank = (words: TripWord[]) => rankWords(words, (l) => !!synonymPt(l, POS_FROM_DICT[dict.lookup(l)[0]?.pos ?? 'n']), (l) => dict.lookup(l).length)

  const [title, setTitle] = useState(saved?.title ?? trip?.name ?? '')
  const [text, setText] = useState(saved?.text ?? '')
  const [fileNote, setFileNote] = useState('')
  const [stats, setStats] = useState<TextStats | undefined>(saved?.stats)
  const [words, setWords] = useState<TripWord[] | null>(saved?.words ?? (titleFixed ? rank(trip!.trip!.leftovers) : null))
  const [chosen, setChosen] = useState<Set<string>>(() => new Set(saved?.chosen ?? []))
  const [entryIds, setEntryIds] = useState<Set<number>>(() => new Set((saved?.entryIds ?? []).filter((e) => configured.some((c) => c.id === e))))
  const [skeletons, setSkeletons] = useState<Record<string, Skeleton>>(saved?.skeletons ?? {})
  const [open, setOpen] = useState<string | null>(null)
  // A reset starts the skeleton again, its own memory included (which meaning it shows).
  const [resets, setResets] = useState(0)
  const [kinds, setKinds] = useState<TripKinds>(saved?.kinds ?? { fresh: true, route: true })
  const [shown, setShown] = useState(TRIP_LIST_STEP)
  const [preset, setPreset] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const [tried, setTried] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [aiOpen, setAiOpen] = useState(false)
  const [aiDraft, setAiDraft] = useState(saved?.ai)
  /** How many cards the AI just filled, to say so. */
  const [aiFilled, setAiFilled] = useState(0)
  // The draft of a new Passeio becomes a row on the first save, and the next saves go to it.
  const [draftId, setDraftId] = useState(trip?.id)
  const state: DraftState = { title, text, stats, words: words ?? [], chosen: [...chosen], entryIds: [...entryIds], skeletons, kinds, ai: aiDraft }
  const draftText = JSON.stringify(state)
  // The last draft saved, to know what is still unsaved (a draft just opened is all saved).
  const [lastSaved, setLastSaved] = useState<{ text: string; skeletons: Record<string, Skeleton>; at?: string } | null>(saved ? { text: draftText, skeletons } : null)
  const draftSaved = lastSaved?.text === draftText
  useExamGuard(words !== null && !busy && !draftSaved, false, LEAVE_WARNING)

  const titles = tripsOf(detours).filter((d) => d.id !== draftId).map((d) => d.name)
  const placeholder = tripTitle('', titles)
  const deckTitle = titleFixed ? trip!.name : tripTitle(title, titles)
  const nextDeck = tripDeckName(deckTitle, trip ? tripDecks(detours, trip.id!).map((d) => d.name) : [])
  const typedWords = countWords(text)

  const skeletonOf = (w: TripWord) => skeletons[w.lemma] ?? proposedSkeleton(dict, w, accent)
  const isMissing = (w: TripWord) => !w.routeSenseId && skeletonProblems(skeletonOf(w)).length > 0
  const chosenWords = (words ?? []).filter((w) => chosen.has(w.lemma))
  const missing = chosenWords.filter(isMissing)
  const total = chosen.size + entryIds.size
  const problem = deckProblem(total)
  const count = tripCount(total, missing.length)
  const visible = wordsOfKinds(words ?? [], kinds)

  async function readFile(file: File) {
    setBusy(true)
    setFileNote('')
    try {
      let read: string
      if (file.name.toLowerCase().endsWith('.pdf')) {
        const { pdfToText } = await import('../detour/pdf.ts')
        read = (await pdfToText(file)).text
      } else {
        read = await file.text()
      }
      const cut = cutWords(read)
      setText(cut.text)
      setFileNote(cut.cut ? `Texto grande: fiquei com as primeiras ${TRIP_WORD_LIMIT.toLocaleString('pt-BR')} palavras.` : 'Arquivo lido.')
      if (!title) setTitle(file.name.replace(/\.[^.]+$/, '').slice(0, TRIP_TITLE_MAX))
    } catch {
      setFileNote('Não consegui ler esse arquivo. Tente copiar e colar o texto.')
    } finally {
      setBusy(false)
    }
  }

  function analyze() {
    const { text: used, cut } = cutWords(text)
    if (cut) {
      setText(used)
      setFileNote(`O texto passou de ${TRIP_WORD_LIMIT.toLocaleString('pt-BR')} palavras: fiquei com as primeiras.`)
    }
    const lightBySense = new Map(cards.map((c) => [c.senseId, lightOf(c.fsrs)]))
    // Lemmas the learner already has as their own words, with their card's light (no card yet = studying).
    const ownLights = new Map<string, Light | undefined>()
    for (const e of entries) {
      if (e.custom && e.id !== undefined) ownLights.set(e.custom.lemma.toLowerCase(), lightBySense.get(explorerSenseId(e.id)) ?? 'discovering')
    }
    const queued = new Set(entries.flatMap((e) => (e.senseId ? [e.senseId] : [])))
    const best = (lights: (Light | undefined)[]) => lights.filter(Boolean).sort((a, b) => RANK[b!] - RANK[a!])[0]
    const result = analyzeText(used, {
      resolve: (w) => dict.resolve(w),
      lightOf: (lemma) => best([...getRouteSensesByLemma(lemma).map((s) => lightBySense.get(s.id)), ownLights.get(lemma)]),
      routeSenseOf: (lemma) => getRouteSensesByLemma(lemma).find((s) => !lightBySense.has(s.id) && !queued.has(s.id))?.id,
    })
    const ranked = rank(result.candidates)
    setStats({ totalWords: result.totalWords, distinct: result.distinct, known: result.known.length, studying: result.studying.length, fresh: ranked.length })
    setWords(ranked)
    setKinds({ fresh: true, route: true })
    setChosen(new Set(ranked.slice(0, 15).map((w) => w.lemma)))
    setPreset(15)
    window.scrollTo(0, 0)
  }

  const toggle = (lemma: string) => {
    setPreset(null)
    setChosen((prev) => {
      const next = new Set(prev)
      if (next.has(lemma)) next.delete(lemma)
      else next.add(lemma)
      return next
    })
  }
  const toggleEntry = (entryId: number) => setEntryIds((prev) => {
    const next = new Set(prev)
    if (next.has(entryId)) next.delete(entryId)
    else next.add(entryId)
    return next
  })
  /** Marks the first words of the kinds shown, up to n cards in the deck. */
  const markFirst = (n: number, of: TripKinds) => setChosen(new Set(wordsOfKinds(words ?? [], of).slice(0, Math.max(0, n - entryIds.size)).map((w) => w.lemma)))
  /** Shows or hides a kind: the hidden words leave the deck, and a chosen quantity is filled again. */
  function toggleKind(kind: keyof TripKinds) {
    const next = { ...kinds, [kind]: !kinds[kind] }
    setKinds(next)
    if (preset !== null) return markFirst(preset, next)
    const shownNow = new Set(wordsOfKinds(words ?? [], next).map((w) => w.lemma))
    setChosen((prev) => new Set([...prev].filter((l) => shownNow.has(l))))
  }
  function applyPreset(n: number) {
    if (!words) return
    setPreset(n)
    markFirst(n, kinds)
    setShown((s) => Math.max(s, n))
  }
  function allOrNone() {
    if (!words) return
    setPreset(null)
    if (chosen.size) setChosen(new Set())
    else markFirst(DECK_MAX, kinds)
  }

  /** Brings a word's line to the top of the screen, under the sticky line. */
  const toWord = (w: TripWord) => setTimeout(() => document.getElementById(`trip-${w.lemma}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  const touched = (w: TripWord) => !!skeletons[w.lemma] && JSON.stringify(skeletons[w.lemma]) !== JSON.stringify(proposedSkeleton(dict, w, accent))
  /** Whether this word's card is in the saved draft as it is now. */
  const skeletonSaved = (w: TripWord) => !!lastSaved && JSON.stringify(lastSaved.skeletons[w.lemma]) === JSON.stringify(skeletons[w.lemma])

  function goToMissing() {
    const first = missing[0]
    if (!first || !words) return
    setShown((s) => Math.max(s, visible.indexOf(first) + 1))
    setOpen(first.lemma)
    toWord(first)
  }

  async function create() {
    setTried(true)
    if (problem || busy || !words) return
    if (missing.length) { goToMissing(); return }
    setBusy(true)
    const picks: TripPick[] = chosenWords.map((w) => (w.routeSenseId
      ? { lemma: w.lemma, sentence: w.sentence, routeSenseId: w.routeSenseId }
      : { lemma: w.lemma, sentence: w.sentence, custom: wordOfSkeleton(skeletonOf(w)) }))
    const deckId = await createTripDeck({
      tripId: draftId,
      title,
      textWords: stats?.totalWords ?? trip?.textWords ?? 0,
      picks,
      entryIds: [...entryIds],
      leftovers: words.filter((w) => !chosen.has(w.lemma)),
    })
    navigate(`/porta-luvas/${deckId}`, { replace: true })
  }

  /** Keeps everything as it is, and the learner on the page. */
  async function draft(now = state) {
    setDraftId(await saveTripDraft(draftId, title, stats?.totalWords ?? 0, now))
    setLastSaved({ text: JSON.stringify(now), skeletons: now.skeletons, at: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) })
  }

  if (!words) {
    return (
      <section className="screen">
        <p><Link to="/diario">‹ Diário</Link></p>
        <h1>🛣️ Fazer um passeio <InfoIcon>
          Cole um texto ou PDF em {COURSE.name} (até {TRIP_WORD_LIMIT.toLocaleString('pt-BR')} palavras) de um assunto que você gosta. O app tira as palavras
          que você já sabe ou estuda e mostra as novas, das que mais aparecem no texto para as outras. Você escolhe de {DECK_MIN} a {DECK_MAX} e
          elas viram um baralho do 🧤 Porta-luvas com o nome do texto. As que sobrarem ficam nas 📋 Sobras do texto, para o próximo baralho.
        </InfoIcon></h1>
        <div className="card capture">
          <label htmlFor="trip-title"><strong>Título</strong></label>
          <input id="trip-title" value={title} maxLength={TRIP_TITLE_MAX} onChange={(e) => setTitle(e.target.value)} placeholder={placeholder} />
          <p className="muted small-note">Até {TRIP_TITLE_MAX} letras. Em branco, fica “{placeholder}”.</p>
          <label htmlFor="trip-text"><strong>Texto</strong> <span className="muted">(em {COURSE.name})</span></label>
          <textarea id="trip-text" value={text} onChange={(e) => setText(e.target.value)} rows={8} placeholder="Cole uma notícia, um artigo, um capítulo…" />
          <p className={`small-note ${typedWords > TRIP_WORD_LIMIT ? 'warning' : 'muted'}`}>
            {typedWords.toLocaleString('pt-BR')} de {TRIP_WORD_LIMIT.toLocaleString('pt-BR')} palavras
            {typedWords > TRIP_WORD_LIMIT && ': o app usa só as primeiras.'}
          </p>
          <label className="button file-button">
            📄 Ou carregar arquivo (.txt ou .pdf)
            <input type="file" accept=".txt,.pdf,text/plain,application/pdf" onChange={(e) => e.target.files?.[0] && void readFile(e.target.files[0])} hidden />
          </label>
          {fileNote && <p className="muted">{fileNote}</p>}
          <p className="muted small-note">O texto é lido no seu aparelho e não é enviado para lugar nenhum. 🎵 Para letras de música, use o 📻 Rádio.</p>
        </div>
        <div className="radio-actions">
          <button className="primary" disabled={busy || text.trim().length < 20} onClick={analyze}>{busy ? 'Lendo…' : 'Ler o texto ›'}</button>
        </div>
        {saved && trip && <button type="button" className="button" onClick={() => void discardTripDraft(trip.id!).then(() => navigate('/diario'))}>🗑️ Descartar rascunho</button>}
      </section>
    )
  }

  // The AI fills the chosen words the learner hasn't touched: the app's first guess is only a guess.
  const forAi = chosenWords.filter((w) => !w.routeSenseId && !touched(w))
  const aiWords = forAi.map((w) => ({ word: w.lemma, sentence: w.sentence }))
  const aiWaiting = draftCards(aiDraft, aiWords)
  if (aiOpen) {
    const wordOf = (lemma: string) => words.find((w) => w.lemma === lemma)!
    return (
      <AiCards
        words={aiWords}
        draft={aiDraft}
        onDraft={async (ai) => { setAiDraft(ai); await draft({ ...state, ai }) }}
        baseOf={(lemma) => proposedSkeleton(dict, wordOf(lemma), accent)}
        // The phone may close the app while the learner is at the AI: the draft brings the list back.
        onCopy={() => void draft()}
        onSave={async (done) => {
          const next = { ...skeletons, ...Object.fromEntries(done.map((c) => [c.word, c.skeleton])) }
          setSkeletons(next)
          setAiDraft(undefined)
          await draft({ ...state, skeletons: next, ai: undefined })
          setAiFilled(done.length)
          setAiOpen(false)
          window.scrollTo(0, 0)
        }}
        onBack={() => setAiOpen(false)}
      />
    )
  }

  const cardOf = (e: ExplorerEntry) => cards.find((c) => c.senseId === (e.senseId ?? explorerSenseId(e.id ?? -1)))
  const back = `/diario/passeio/${trip?.id}`
  const leftAfter = words.length - chosen.size + configured.length - entryIds.size
  return (
    <section className="screen radio-choose">
      <div className="radio-legend trip-legend">
        <div>
          <h1>🛣️ {nextDeck}</h1>
          <p>
            <strong>{total}</strong> {total === 1 ? 'marcada' : 'marcadas'} · <strong>{count.ready}</strong> {count.ready === 1 ? 'pronta' : 'prontas'} ·{' '}
            <span className={tried && (count.lacking || count.tooMany) ? 'radio-missing-count' : undefined}>{count.tooMany ? <>tire <strong>{count.tooMany}</strong></> : <>faltam <strong>{count.lacking}</strong></>}</span>
          </p>
        </div>
        <button className="link" onClick={() => setHelpOpen((o) => !o)} aria-expanded={helpOpen}>❓ Ajuda</button>
      </div>
      {!titleFixed && text && <button className="link radio-back" onClick={() => { if (mayLeave()) setWords(null) }}>‹ Voltar ao texto</button>}
      {titleFixed && <p><Link to="/diario">‹ Diário</Link></p>}
      {titleFixed && <p className="muted">Próximo baralho com as 📋 Sobras do texto.</p>}
      {helpOpen && <div className="card radio-help">
        <strong>❓ Como usar</strong>
        <ul>
          <li>Escolha de {DECK_MIN} a {DECK_MAX} palavras: elas viram o baralho “{nextDeck}” no 🧤 Porta-luvas.</li>
          <li>Ordem: as que mais aparecem no texto, depois as que o app já traduz, depois as mais comuns em {COURSE.name}. Nomes próprios ficam de fora.</li>
          <li>O app propõe o card de cada palavra (o primeiro sentido do dicionário e a frase do texto). ✏️ abre o esqueleto do card para conferir ou mudar.</li>
          <li>🧠 Completar com IA leva as marcadas que você ainda não editou para a IA que você usa: ela escreve a tradução, o significado e mais duas frases, e você confere antes de guardar.</li>
          <li>Quais entram? Desligue 📍 Da rota para ficar só com as palavras novas, ou ✨ Novas para ficar só com as da rota. A quantidade se completa com as que sobram.</li>
          <li>No card aberto, 💾 Salvar guarda, ▴ Recolher fecha sem perder nada e ↻ Resetar volta ao começo só aquele card. ↻ Frase do app troca a frase do texto por uma dos cards do app.</li>
          <li>📍 = a palavra já está numa cidade: você estuda o card da rota, adiantado.</li>
          <li>Palavra que o dicionário não tem fica em vermelho: abra ✏️ e escreva o significado em {COURSE.name}.</li>
          <li>As que você não escolher ficam nas 📋 Sobras deste texto, para o próximo baralho. Elas não vão para os 🔖 Achados.</li>
        </ul>
      </div>}
      <div className="card">
        <h2>Quantas palavras?</h2>
        <div className="chips radio-presets">
          {TRIP_PRESETS.map((n) => (
            <button type="button" key={n} className="chip" aria-pressed={preset === n} onClick={() => applyPreset(n)}>{n}</button>
          ))}
          <button type="button" className="chip" onClick={allOrNone}>Todas / nenhuma</button>
        </div>
        <h2>Quais entram?</h2>
        <div className="chips radio-presets">
          <button type="button" className="chip" aria-pressed={kinds.fresh} onClick={() => toggleKind('fresh')}>✨ Novas ({wordsOfKinds(words, { fresh: true, route: false }).length})</button>
          <button type="button" className="chip" aria-pressed={kinds.route} onClick={() => toggleKind('route')}>📍 Da rota ({wordsOfKinds(words, { fresh: false, route: true }).length})</button>
        </div>
        {forAi.length > 0 && <button type="button" className="button ai-button" onClick={() => { setAiFilled(0); setAiOpen(true); window.scrollTo(0, 0) }}>🧠 {aiWaiting ? `Continuar a conferência da IA (${aiWaiting})` : `Completar com IA (${forAi.length})`}</button>}
        {aiFilled > 0 && <p className="ok-text" role="status">✓ {aiFilled === 1 ? '1 card guardado' : `${aiFilled} cards guardados`} neste passeio.</p>}
      </div>
      {(stats || !titleFixed) && (
        <details className="card trip-text">
          <summary>📄 {titleFixed ? 'O que tinha no texto' : 'Título e resumo do texto'}</summary>
          {!titleFixed && (
            <div className="capture">
              <label htmlFor="trip-title2"><strong>Título</strong></label>
              <input id="trip-title2" value={title} maxLength={TRIP_TITLE_MAX} onChange={(e) => setTitle(e.target.value)} placeholder={placeholder} />
              <p className="muted small-note">Até {TRIP_TITLE_MAX} letras. Em branco, fica “{placeholder}”. O baralho se chama “{nextDeck}”.</p>
            </div>
          )}
          {stats && (
            <p>
              {stats.totalWords.toLocaleString('pt-BR')} palavras · {stats.distinct.toLocaleString('pt-BR')} diferentes · <strong>{stats.known}</strong> você já sabe ·{' '}
              {stats.studying} estudando · <strong>{stats.fresh}</strong> para escolher
            </p>
          )}
        </details>
      )}

      {configured.length > 0 && (
        <div className="card">
          <h2>📋 Já completadas ({configured.length})</h2>
          <p className="muted small-note">Palavras deste texto que saíram de um baralho, com o histórico.</p>
          <ul className="entry-list">
            {configured.map((e) => {
              const sense = senseOfEntry(e)
              const card = cardOf(e)
              return (
                <li key={e.id}>
                  <label className="sense-option bare">
                    <input type="checkbox" checked={entryIds.has(e.id!)} onChange={() => toggleEntry(e.id!)} />
                    <span>{card && <ToneBadge fsrs={card.fsrs} />} <strong>{sense?.lemma ?? e.word}</strong>{sense?.translationPt && <span className="muted"> · {sense.translationPt}</span>}</span>
                  </label>
                  {e.custom && <Link className="button small" to={`/diario/completar/${e.id}?voltar=${encodeURIComponent(back)}`} aria-label={`Editar ${e.word}`}>✏️</Link>}
                </li>
              )
            })}
          </ul>
        </div>
      )}

      <div className="card">
        <h2>Palavras do texto ({visible.length})</h2>
        {words.length > 0 && visible.length === 0 && <p className="muted">Ligue ✨ Novas ou 📍 Da rota para ver as palavras.</p>}
        {words.length === 0 && <p className="muted">Nenhuma palavra nova sobrou neste texto.</p>}
        <ul className="entry-list trip-list">
          {visible.slice(0, shown).map((w) => {
            const route = w.routeSenseId ? getSense(w.routeSenseId) : undefined
            const sk = skeletonOf(w)
            const red = isMissing(w)
            return (
              <li key={w.lemma} id={`trip-${w.lemma}`} className="trip-word">
                <div className="trip-word-line">
                  <label className="sense-option bare">
                    <input type="checkbox" checked={chosen.has(w.lemma)} onChange={() => toggle(w.lemma)} />
                    <span>
                      <strong>{w.lemma}</strong> <span className="muted">×{w.count}</span>
                      <br />
                      {route ? (
                        <span className="muted small-note">📍 na rota · {getPhaseOfSense(route.id)?.city} · {route.translationPt}</span>
                      ) : red ? (
                        <span className={`small-note ${tried && chosen.has(w.lemma) ? 'warning' : 'muted'}`}>sem sentido no dicionário: abra ✏️ e escreva o significado</span>
                      ) : (
                        <span className="muted small-note trip-word-hint">{sk.translationPt || sk.definition}</span>
                      )}
                    </span>
                  </label>
                  {!route && (red
                    ? <span className={`trip-lacking${tried && chosen.has(w.lemma) ? ' warning' : ''}`}>⚠️ falta</span>
                    : <span className="radio-ready">✔ pronta</span>)}
                  {!route && (
                    <button type="button" className="button small" aria-expanded={open === w.lemma} aria-label={`Editar ${w.lemma}`}
                      onClick={() => setOpen(open === w.lemma ? null : w.lemma)}>✏️</button>
                  )}
                </div>
                {open === w.lemma && !route && (
                  <>
                    <CardSkeleton key={resets} value={sk} meanings={meaningsOf(dict, w)}
                      onChange={(next) => setSkeletons((all) => ({ ...all, [w.lemma]: next }))} />
                    {skeletonProblems(sk).length > 0 && <p className="muted small-note">Falta: {skeletonProblems(sk).join(' ')}</p>}
                    <div className="skeleton-actions">
                      <button type="button" className="button" disabled={skeletonSaved(w)} onClick={() => void draft()}>{skeletonSaved(w) ? '✓ Salvo' : '💾 Salvar'}</button>
                      <button type="button" className="button" onClick={() => { setOpen(null); toWord(w) }}>▴ Recolher</button>
                    </div>
                    {touched(w) && (
                      <TwoStepButton label="↻ Resetar original" question={`Voltar o card de "${w.lemma}" ao começo? O que você preencheu nele se perde.`} yes="↻ Sim, resetar"
                        onConfirm={() => { setSkeletons((all) => Object.fromEntries(Object.entries(all).filter(([lemma]) => lemma !== w.lemma))); setResets((n) => n + 1) }} />
                    )}
                  </>
                )}
              </li>
            )
          })}
        </ul>
        {visible.length > shown && (
          <p className="muted">Mostrando {shown} de {visible.length} · <button className="link" onClick={() => setShown(shown + TRIP_LIST_STEP)}>Ver mais</button></p>
        )}
      </div>

      <p className="note">
        {leftAfter > 0
          ? <>As {leftAfter} não escolhidas ficam em <strong>📋 Sobras de “{deckTitle}”</strong>, para o próximo baralho. Elas não vão para os 🔖 Achados.</>
          : <>Todas as palavras do texto entram neste baralho.</>}
      </p>
      {tried && problem && <p className="warning">{problem}</p>}
      {tried && !problem && missing.length > 0 && (
        <p className="warning">{missing.length} {missing.length === 1 ? 'palavra sem significado' : 'palavras sem significado'} · <button className="link" onClick={goToMissing}>Ir até ela ›</button></p>
      )}
      {draftSaved && lastSaved?.at && <p className="muted small-note" role="status">📝 Rascunho salvo às {lastSaved.at}. Continue aqui ou retome em 🗂️ Meus baralhos, no Diário.</p>}
      <div className="radio-actions">
        <button className="button" disabled={busy || draftSaved} onClick={() => void draft()}>{draftSaved ? '✓ Rascunho salvo' : '💾 Salvar rascunho'}</button>
        <button className="primary" disabled={busy} onClick={() => void create()}>✔ Criar baralho ({total})</button>
      </div>
      {saved && trip && <button type="button" className="button" onClick={() => void discardTripDraft(trip.id!).then(() => navigate('/diario'))}>🗑️ Descartar rascunho</button>}
    </section>
  )
}
