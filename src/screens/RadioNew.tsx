import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { draftCards, type AiDraft } from '../aicards/aicards.ts'
import AiCards from '../components/AiCards.tsx'
import DictionaryDownload from '../components/DictionaryDownload.tsx'
import { InfoIcon } from '../components/Info.tsx'
import { getPackOfSense, getPhaseOfSense, getRouteSensesByLemma, getSensesByLemma } from '../content/index.ts'
import { synonymPt } from '../content/wordPt.ts'
import { pickLemma } from '../detour/analyze.ts'
import { translateUrl, wiktionaryUrl, type Dictionary } from '../dictionary/dictionary.ts'
import { useDictionary } from '../dictionary/useDictionary.ts'
import CardSkeleton from '../components/CardSkeleton.tsx'
import TwoStepButton from '../components/TwoStepButton.tsx'
import { POS_FROM_DICT } from '../explorer/explorer.ts'
import { newSkeleton, skeletonProblems, withMeaning, wordOfSkeleton, type Skeleton } from '../explorer/skeleton.ts'
import { useAccent } from '../favorites/useAccent.ts'
import { useExamGuard } from '../game/examGuard.ts'
import {
  bestSuggestions, GENRES, gapOf, isCommonWord, parseSong, routeWords, SONG_MAX_CARDS, SONG_MIN_CARDS, songCount, songProblem, splitInterleaved,
  SUGGESTED_DEFAULT, SUGGESTED_PRESETS, suggestions, tokenize, translationMismatch, type PickState, type Suggestion, type Token, type Verse,
} from '../radio/radio.ts'
import { createSong, deleteSongDraft, saveSongDraft, type SongPick } from '../radio/store.ts'
import { db, type Accent } from '../db/db.ts'
import { byLanguage, COURSE } from '../language.ts'

/** Suggested site to find lyrics with their translation (opens outside the app). */
const LYRICS_SITE = 'https://www.letras.mus.br/'

const LEAVE_WARNING = 'Há mudanças nesta música que você ainda não salvou. Se sair agora, elas se perdem (use 💾 Salvar rascunho para guardar). Deseja sair mesmo assim?'

/** A chosen word or expression: tokens from..to of a verse, inclusive. */
interface Span {
  from: number
  to: number
  /** The learner chose their own card instead of the route's (another meaning). */
  own?: boolean
  /** Which dictionary meaning is used (index in the lookup). */
  meaning: number
  translation: string
  /** The learner's own meaning in the course's language, when the dictionary has none, and its translation. */
  definition: string
  meaningPt: string
  /** The card's full skeleton, when the learner opened ✏️ to fill more than the quick fields. */
  skeleton?: Skeleton
  /** The skeleton is folded: its fields are kept, and a line shows what it holds. */
  folded?: boolean
}

interface VerseState {
  verse: Verse
  tokens: Token[]
  checked: boolean
  spans: Span[]
}

/** Base form of a word or expression ("getting somewhere" → "get somewhere"). */
function lemmaOf(text: string, dict: Dictionary): string {
  const words = text.toLowerCase().replace(/’/g, "'").split(/\s+/)
  const first = pickLemma(words[0], dict.resolve(words[0])) ?? words[0]
  return [first, ...words.slice(1)].join(' ')
}

/** What the app knows about a chosen span: base form, route sense, dictionary meanings. */
function spanFacts(v: VerseState, s: Span, dict: Dictionary) {
  const text = v.tokens.slice(s.from, s.to + 1).map((t) => t.text).join(' ')
  const lemma = lemmaOf(text, dict)
  const route = getRouteSensesByLemma(lemma)[0]
  const known = getSensesByLemma(lemma)[0]
  const meanings = dict.lookup(lemma).length ? dict.lookup(lemma) : dict.lookup(text.toLowerCase())
  return { text, lemma, route, known, meanings }
}

function newSpan(v: VerseState, from: number, to: number, dict: Dictionary): Span {
  const draft: Span = { from, to, meaning: 0, translation: '', definition: '', meaningPt: '' }
  const f = spanFacts(v, draft, dict)
  const pos = f.meanings[0] ? POS_FROM_DICT[f.meanings[0].pos] : 'noun'
  return { ...draft, translation: f.known?.translationPt ?? synonymPt(f.lemma, pos) ?? '' }
}

/** The card's skeleton with what the quick fields hold (its "point zero"); the verse stays the first sentence. */
function freshSkeleton(v: VerseState, span: Span, dict: Dictionary, accent: Accent): Skeleton {
  const f = spanFacts(v, span, dict)
  const meaning = f.meanings[span.meaning]
  const base = withMeaning(newSkeleton(f.lemma, v.verse.en, f.meanings, accent, span.translation), meaning)
  return {
    ...base,
    sentences: [{ text: v.verse.en, pt: v.verse.pt ?? '', fixed: gapOf(v.verse.en, v.tokens, span.from, span.to) }],
    ...(meaning ? {} : { definition: span.definition, meaningPt: span.meaningPt, pos: span.to > span.from ? 'expression' as const : base.pos }),
  }
}

/** Whether the learner hasn't filled anything in this word's card yet. */
const isUntouched = (v: VerseState, s: Span, dict: Dictionary) =>
  JSON.stringify({ ...s, own: undefined }) === JSON.stringify(newSpan(v, s.from, s.to, dict))

const spanKey = (n: number, s: Span) => `pick-${n}-${s.from}`
const verseKey = (n: number) => `verse-${n}`

/** Everything on the screen, kept by "Salvar rascunho" to continue later. */
interface DraftState {
  artist: string
  genre: string
  title: string
  titlePt: string
  interleaved: boolean
  lyrics: string
  translation: string
  suggested: Suggestion[]
  /** Null while the song is still on the first screen, never separated. */
  verses: VerseState[] | null
  /** The lyrics the verses came from (see `sourceOf`); drafts from before this field came from their own lyrics. */
  source?: string
  /** The AI's cards being checked. */
  ai?: AiDraft
  /** Saved on the first screen. */
  onLyrics?: boolean
}

/** What the verses are made from: separating again only makes sense when this changes. */
const sourceOf = (lyrics: string, translation: string, interleaved: boolean) => JSON.stringify([lyrics, interleaved ? '' : translation, interleaved])

const timeNow = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

/** The verses with only the given words marked (a shortcut or the first suggestions). */
function marked(list: VerseState[], picks: Suggestion[], dict: Dictionary): VerseState[] {
  const byVerse = new Map(picks.map((p) => [p.verse, p.token]))
  return list.map((v) => {
    const i = byVerse.get(v.verse.n)
    return i === undefined ? { ...v, checked: false, spans: [] } : { ...v, checked: true, spans: [newSpan(v, i, i, dict)] }
  })
}

/** "Nova música": paste the lyrics, pick verses and words, create the song's deck. */
export default function RadioNew() {
  const navigate = useNavigate()
  const { dict, status, download } = useDictionary()
  const [artist, setArtist] = useState('')
  const [genre, setGenre] = useState('')
  const [title, setTitle] = useState('')
  const [titlePt, setTitlePt] = useState('')
  const [interleaved, setInterleaved] = useState(true)
  const [lyrics, setLyrics] = useState('')
  const [translation, setTranslation] = useState('')
  const [verses, setVerses] = useState<VerseState[] | null>(null)
  const [source, setSource] = useState('')
  // The first screen (the lyrics) or the second one (the choice); going back to the lyrics keeps the choices.
  const [onLyrics, setOnLyrics] = useState(true)
  // The last draft saved, to know what is still unsaved, and when.
  const [lastSaved, setLastSaved] = useState<{ text: string; verses: VerseState[] | null; at: string } | null>(null)
  const [suggested, setSuggested] = useState<Suggestion[]>([])
  const [preset, setPreset] = useState<number | 'route' | null>(SUGGESTED_DEFAULT)
  const [helpOpen, setHelpOpen] = useState(false)
  const [nextMissing, setNextMissing] = useState(0)
  const [busy, setBusy] = useState(false)
  const accent = useAccent()
  const [aiOpen, setAiOpen] = useState(false)
  const [aiDraft, setAiDraft] = useState<AiDraft>()
  /** How many cards the AI just filled, to say so. */
  const [aiFilled, setAiFilled] = useState(0)
  // After a Confirmar too early: the alert (until closed) and the verses outlined in red (until touched).
  const [attempted, setAttempted] = useState(false)
  const [outlined, setOutlined] = useState<Set<number>>(new Set())
  const [alertOpen, setAlertOpen] = useState(false)
  // The draft being continued ("?rascunho=<id>"), if any.
  const draftParam = useSearchParams()[0].get('rascunho')
  const [draftId, setDraftId] = useState<number | undefined>(draftParam ? Number(draftParam) : undefined)
  const draft: DraftState = { artist, genre, title, titlePt, interleaved, lyrics, translation, suggested, verses, source, onLyrics, ai: aiDraft }
  const draftText = useMemo(
    () => JSON.stringify([artist, genre, title, titlePt, interleaved, lyrics, translation, verses]),
    [artist, genre, title, titlePt, interleaved, lyrics, translation, verses],
  )
  const unsaved = lastSaved ? lastSaved.text !== draftText : verses !== null || !!lyrics.trim()
  useExamGuard(unsaved && !busy, false, LEAVE_WARNING)

  useEffect(() => {
    if (!draftParam) return
    void db.detours.get(Number(draftParam)).then((d) => {
      const saved = d?.song?.draft as DraftState | undefined
      if (!saved) return
      setArtist(saved.artist); setGenre(saved.genre); setTitle(saved.title); setTitlePt(saved.titlePt)
      setInterleaved(saved.interleaved); setLyrics(saved.lyrics); setTranslation(saved.translation)
      setSuggested(saved.suggested); setPreset(null); setVerses(saved.verses); setAiDraft(saved.ai)
      setSource(saved.source ?? sourceOf(saved.lyrics, saved.translation, saved.interleaved)); setOnLyrics(!saved.verses || !!saved.onLyrics)
      setLastSaved({
        text: JSON.stringify([saved.artist, saved.genre, saved.title, saved.titlePt, saved.interleaved, saved.lyrics, saved.translation, saved.verses]),
        verses: saved.verses, at: '',
      })
    })
  }, [draftParam])

  // Every chosen span with its facts, in the song's order; a word chosen again is a repeat.
  const chosen = useMemo(() => {
    if (!dict || !verses) return []
    const first = new Map<string, number>()
    return verses.flatMap((v) =>
      !v.checked
        ? []
        : v.spans.map((s) => {
            const f = spanFacts(v, s, dict)
            const repeatOf = first.get(f.lemma)
            if (repeatOf === undefined) first.set(f.lemma, v.verse.n)
            const own = !f.route || !!s.own
            const missing = own && repeatOf === undefined && (s.skeleton ? !s.skeleton.definition.trim() : !f.meanings[s.meaning] && !s.definition.trim())
            return { v, s, f, own, repeatOf, missing }
          }),
    )
  }, [verses, dict])
  const cards = chosen.filter((c) => c.repeatOf === undefined)
  // Every card marked, in the song's order, with what it still needs. A marked verse counts even
  // before a word is chosen in it.
  const picked = (verses ?? []).flatMap((v): { n: number; at: string; state: PickState }[] => {
    if (!v.checked) return []
    if (!v.spans.length) return [{ n: v.verse.n, at: verseKey(v.verse.n), state: 'word' }]
    return chosen.filter((c) => c.v === v).map((c) => ({
      n: v.verse.n, at: spanKey(v.verse.n, c.s), state: c.repeatOf !== undefined ? 'repeat' : c.missing ? 'meaning' : 'ready',
    }))
  })
  const pending = picked.filter((p) => p.state !== 'ready')
  const count = songCount(picked.map((p) => p.state))
  const problem = songProblem(count)

  const nowSource = sourceOf(lyrics, translation, interleaved)

  function separate() {
    if (!dict) return
    if (verses) {
      // Back from the lyrics with nothing changed there: the choices are still the same.
      if (nowSource === source) {
        setOnLyrics(false)
        window.scrollTo(0, 0)
        return
      }
      if (verses.some((v) => v.checked) && !window.confirm('A letra mudou. Separar os versos de novo apaga as palavras que você já escolheu. Deseja continuar?')) return
    }
    setSource(nowSource)
    setOnLyrics(false)
    const facts = (word: string) => {
      const lemma = pickLemma(word.toLowerCase(), dict.resolve(word.toLowerCase()))
      const inApp = !!lemma && getSensesByLemma(lemma).length > 0
      return { lemma, inApp, knownPt: !!lemma && !!synonymPt(lemma, 'noun') }
    }
    const { lyrics: en, translation: pt } = interleaved ? splitInterleaved(lyrics) : { lyrics, translation }
    const list = parseSong(en, pt).map((verse): VerseState => ({ verse, tokens: tokenize(verse.en), checked: false, spans: [] }))
    const all = suggestions(list.map((v) => ({ n: v.verse.n, tokens: v.tokens })), facts)
    setSuggested(all)
    setPreset(SUGGESTED_DEFAULT)
    setVerses(marked(list, bestSuggestions(all, SUGGESTED_DEFAULT), dict))
    window.scrollTo(0, 0)
  }

  function applyPreset(p: number | 'route') {
    if (!dict || !verses) return
    setPreset(p)
    if (p === 'route') {
      const routeLemma = (word: string) => {
        const lemma = pickLemma(word.toLowerCase(), dict.resolve(word.toLowerCase()))
        return lemma && getRouteSensesByLemma(lemma).length ? lemma : undefined
      }
      setVerses(marked(verses, routeWords(verses.map((v) => ({ n: v.verse.n, tokens: v.tokens })), routeLemma, SUGGESTED_PRESETS[SUGGESTED_PRESETS.length - 1]), dict))
    } else {
      setVerses(marked(verses, bestSuggestions(suggested, p), dict))
    }
  }

  const allChecked = !!verses && verses.length > 0 && verses.every((v) => v.checked)
  function toggleAll() {
    if (!dict || !verses) return
    setPreset(null)
    if (allChecked) {
      setVerses(verses.map((v) => ({ ...v, checked: false })))
      return
    }
    const byVerse = new Map(suggested.map((s) => [s.verse, s.token]))
    setVerses(verses.map((v) => {
      const i = byVerse.get(v.verse.n)
      const spans = v.spans.length || i === undefined ? v.spans : [newSpan(v, i, i, dict)]
      return { ...v, checked: true, spans }
    }))
  }

  const update = (n: number, change: (v: VerseState) => VerseState) => {
    setPreset(null)
    setOutlined((all) => new Set([...all].filter((x) => x !== n)))
    setVerses((list) => list && list.map((v) => (v.verse.n === n ? change(v) : v)))
  }

  function tap(v: VerseState, i: number) {
    if (!dict) return
    update(v.verse.n, (cur) => {
      const inside = cur.spans.find((s) => i >= s.from && i <= s.to)
      if (inside) return { ...cur, spans: cur.spans.filter((s) => s !== inside) }
      // A word next to a chosen one joins it into an expression ("strike" + "a" + "deal").
      const next = cur.spans.find((s) => i === s.to + 1 || i === s.from - 1)
      const spans = next
        ? cur.spans.map((s) => (s === next ? newSpan(cur, Math.min(s.from, i), Math.max(s.to, i), dict) : s))
        : [...cur.spans, newSpan(cur, i, i, dict)].sort((a, b) => a.from - b.from)
      return { ...cur, checked: true, spans }
    })
  }

  function goToMissing(from = nextMissing) {
    if (!pending.length) return
    const next = pending[from % pending.length]
    setNextMissing(from + 1)
    const el = document.getElementById(next.at)
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    if (next.state === 'meaning') el?.querySelector<HTMLElement>('textarea, input:not([type=checkbox])')?.focus({ preventScroll: true })
  }

  /** Confirmar: creates the deck, or says what is missing and goes to the first pending verse. */
  function confirm() {
    if (problem) {
      setAttempted(true)
      setOutlined(new Set(pending.map((p) => p.n)))
      setAlertOpen(true)
      setNextMissing(0)
      goToMissing(0)
      return
    }
    void save()
  }

  /** Keeps everything as it is, and the learner on the page. */
  async function saveDraft(now = draft) {
    setDraftId(await saveSongDraft(draftId, title, { artist: artist.trim(), genre: genre || 'other', titlePt: titlePt.trim() || undefined, verses: [], draft: now }))
    setLastSaved({ text: draftText, verses, at: timeNow() })
  }
  const savedNote = lastSaved?.at && !unsaved ? `📝 Rascunho salvo às ${lastSaved.at}.` : ''
  /** Whether this word's skeleton is in the saved draft as it is now. */
  const skeletonSaved = (n: number, s: Span) => {
    const kept = lastSaved?.verses?.find((v) => v.verse.n === n)?.spans.find((x) => x.from === s.from && x.to === s.to)
    return JSON.stringify(kept?.skeleton) === JSON.stringify(s.skeleton)
  }

  function picks(): SongPick[] {
    return cards.map(({ v, s, f, own }) => {
      if (own && s.skeleton) {
        const w = wordOfSkeleton(s.skeleton)
        return {
          verse: v.verse.en,
          versePt: w.gap?.pt ?? v.verse.pt,
          gap: gapOf(v.verse.en, v.tokens, s.from, s.to),
          lemma: w.lemma || f.lemma,
          pos: w.pos,
          definition: w.definition,
          synonyms: w.synonyms,
          translationPt: w.translationPt,
          meaningPt: w.meaningPt,
          extra: { moreGaps: w.moreGaps, ipa: w.ipa, forms: w.forms, antonym: w.antonym, relatedPt: w.relatedPt, ai: w.ai },
        }
      }
      const meaning = f.meanings[s.meaning]
      return {
        verse: v.verse.en,
        versePt: v.verse.pt,
        gap: gapOf(v.verse.en, v.tokens, s.from, s.to),
        routeSenseId: own ? undefined : f.route.id,
        lemma: f.lemma,
        pos: meaning ? POS_FROM_DICT[meaning.pos] : s.to > s.from ? 'expression' : 'noun',
        definition: meaning?.definition ?? s.definition.trim(),
        synonyms: meaning?.synonyms ?? [],
        translationPt: s.translation,
        meaningPt: meaning ? undefined : s.meaningPt,
      }
    })
  }

  async function save() {
    if (!verses) return
    setBusy(true)
    const id = await createSong({
      title,
      song: {
        artist: artist.trim(),
        genre: genre || 'other',
        titlePt: titlePt.trim() || undefined,
        verses: verses.map((v) => ({ en: v.verse.en, pt: v.verse.pt, times: v.verse.times })),
      },
      picks: picks(),
    })
    if (draftId !== undefined) await deleteSongDraft(draftId)
    navigate(`/radio/${id}`, { replace: true })
  }

  // Spanish always has the course's words, but a song needs the whole dictionary.
  if (!dict || status !== 'ready')
    return (
      <section className="screen">
        <p className="eyebrow">📻 Rádio · Nova música</p>
        <h1>Cole a letra</h1>
        <div className="card">
          <p>Para separar as palavras da música, o app usa o dicionário offline.</p>
          <DictionaryDownload status={status} onDownload={download} />
        </div>
      </section>
    )

  // 🧠 The learner's own words of the song they haven't filled; only the words go, never a verse.
  const forAi = cards.filter((c) => c.own && isUntouched(c.v, c.s, dict))
  const aiWords = forAi.map((c) => ({ word: c.f.lemma }))
  const aiWaiting = draftCards(aiDraft, aiWords)
  if (verses && !onLyrics && aiOpen) {
    return (
      <AiCards
        song
        words={aiWords}
        draft={aiDraft}
        onDraft={async (ai) => { setAiDraft(ai); await saveDraft({ ...draft, ai }) }}
        baseOf={(lemma) => { const c = forAi.find((x) => x.f.lemma === lemma)!; return freshSkeleton(c.v, c.s, dict, accent) }}
        // The phone may close the app while the learner is at the AI: the draft brings the song back.
        onCopy={() => void saveDraft()}
        onSave={async (done) => {
          const byLemma = new Map(done.map((d) => [d.word, d.skeleton]))
          const filled = new Map(forAi.flatMap((c) => { const sk = byLemma.get(c.f.lemma); return sk ? [[c.s, sk] as const] : [] }))
          setVerses(verses.map((v) => ({ ...v, spans: v.spans.map((s) => { const sk = filled.get(s); return sk ? { ...s, skeleton: sk, folded: true } : s }) })))
          setAiDraft(undefined)
          setAiFilled(done.length)
          setAiOpen(false)
          window.scrollTo(0, 0)
        }}
        onBack={() => setAiOpen(false)}
      />
    )
  }

  if (verses && !onLyrics) {
    const repeated = verses.reduce((n, v) => n + v.verse.times - 1, 0)
    const label = count.tooMany ? `✔ Confirmar (tire ${count.tooMany})` : `✔ Confirmar (${count.ready}/${count.goal})`
    // A song may have fewer suggestions than the button's number: it says what it really marks.
    const presets = SUGGESTED_PRESETS.map((n) => ({ n, marks: bestSuggestions(suggested, n).length })).filter((p, i, all) => i === 0 || p.marks > all[i - 1].marks)
    return (
      <section className="screen radio-choose">
        <div className="radio-legend">
          <span><strong>{count.marked} cards</strong> · {count.ready} {count.ready === 1 ? 'pronto' : 'prontos'} · <span className={attempted && problem ? 'radio-missing-count' : undefined}>{count.tooMany ? <>tire <strong>{count.tooMany}</strong></> : <>faltam <strong>{count.lacking}</strong></>}</span></span>
          <button className="link" onClick={() => setHelpOpen((o) => !o)} aria-expanded={helpOpen}>❓ Ajuda</button>
        </div>
        {alertOpen && problem && (
          <p className="radio-warning" role="alert">
            ⚠️ {problem}{' '}
            {pending.length > 0 && !count.tooMany && <button className="link" onClick={() => goToMissing()}>Próximo ›</button>}
            <button className="radio-warning-close" aria-label="Fechar o aviso" onClick={() => setAlertOpen(false)}>✕</button>
          </p>
        )}
        <button className="link radio-back" onClick={() => { setOnLyrics(true); window.scrollTo(0, 0) }}>‹ Voltar à letra</button>
        <p className="eyebrow">📻 {title || 'Música'}{artist && ` · ${artist}`}</p>
        <h1>
          Escolha o que estudar{' '}
          <InfoIcon>Cada verso que você marcar vira um ou mais cards: a palavra escolhida some do verso e você completa. O baralho da música precisa de {SONG_MIN_CARDS} a {SONG_MAX_CARDS} cards. Toque em ❓ Ajuda para o passo a passo.</InfoIcon>
        </h1>
        <p className="muted">
          {verses.length} versos{repeated > 0 && ` · ${repeated} repetidos tirados`} · <strong>{count.marked} cards</strong> (mínimo {SONG_MIN_CARDS}, máximo {SONG_MAX_CARDS})
        </p>
        <details className="card radio-help" open={helpOpen} onToggle={(e) => setHelpOpen(e.currentTarget.open)}>
          <summary><strong>❓ Como usar</strong></summary>
          <ul>
            <li>Todo verso marcado conta como card e fica pronto quando tem a palavra e o significado. O app já marca até {SUGGESTED_DEFAULT} versos, cada um com uma palavra que ele ainda não ensina, sem repetir palavra. Mude à vontade.</li>
            <li>Toque numa palavra para escolher ou tirar. Toque na vizinha para juntar uma expressão ({byLanguage({ en: 'strike + a + deal', es: 'echar + de + menos', fr: 'faire + la + queue', it: 'fare + la + fila' })}).</li>
            <li>📍 = a palavra já está numa cidade: vem com a tradução da rota e não pede nada. Se na música o sentido for outro, desmarque "Estudar o card da rota" e crie o seu.</li>
            <li>As outras pedem o sentido e a tradução. ↻ outro sentido mostra os sentidos do dicionário: escolha o que combina com a música.</li>
            <li>Quando o app conhece a palavra, a tradução já vem escrita. Palavra ou expressão que o dicionário não tem pede o significado em {COURSE.name} (obrigatório), a tradução da palavra e, se quiser, a tradução do significado.</li>
            <li>Para ajudar, cada palavra tem os links 🔎 Wiktionary (significados em {COURSE.name}) e 🌐 Google Tradutor. São sites de terceiros, que precisam de internet, só para facilitar: o app não responde pelo conteúdo deles.</li>
            <li>💾 Salvar rascunho guarda tudo como está e você continua aqui; para retomar outro dia, abra em 📝 Rascunhos, na página do Rádio.</li>
            <li>🧠 Completar com IA leva as palavras escolhidas que você ainda não preencheu para a IA que você usa. Vão só as palavras, nunca a letra. Você confere tudo antes de guardar.</li>
            <li>✏️ Montar o card completo abre todos os campos de uma palavra. 💾 Salvar guarda, ▴ Recolher fecha sem perder nada e ↻ Resetar volta ao começo só aquele card.</li>
            <li> ✔ Confirmar mostra quantos cards estão prontos e cria o baralho. Se faltar algo, o app diz o que é e leva até o verso.</li>
            <li>Os atalhos marcam as 10, 15 ou 20 melhores sugestões (primeiro as que o app sabe traduzir), ou só palavras 📍 da rota, para revisar sem digitar.</li>
          </ul>
        </details>
        <div className="card">
          <label className="sense-option bare">
            <input type="checkbox" checked={allChecked} onChange={toggleAll} />
            <span>Todos / nenhum</span>
          </label>
          <div className="chips radio-presets">
            {presets.map(({ n, marks }) => (
              <button key={n} type="button" className="chip" aria-pressed={preset === n} onClick={() => applyPreset(n)}>
                {n === SUGGESTED_DEFAULT ? `${marks} ${marks === 1 ? 'sugerida' : 'sugeridas'}` : marks}
              </button>
            ))}
            <button type="button" className="chip" aria-pressed={preset === 'route'} onClick={() => applyPreset('route')}>Só 📍 da rota</button>
          </div>
          {forAi.length > 0 && <button type="button" className="button ai-button" onClick={() => { setAiFilled(0); setAiOpen(true); window.scrollTo(0, 0) }}>🧠 {aiWaiting ? `Continuar a conferência da IA (${aiWaiting})` : `Completar com IA (${forAi.length})`}</button>}
          {aiFilled > 0 && <p className="ok-text" role="status">✓ {aiFilled === 1 ? '1 card preenchido' : `${aiFilled} cards preenchidos`} pela IA. Salve o rascunho ou confirme.</p>}
          <p className="muted">⚠️ Antes de sair, toque em 💾 Salvar rascunho: o que não foi salvo se perde.</p>
        </div>
        <div className="card">
          {verses.map((v) => (
            <div key={v.verse.n} id={verseKey(v.verse.n)} className={`radio-verse${outlined.has(v.verse.n) && pending.some((p) => p.n === v.verse.n) ? ' radio-verse-missing' : ''}`}>
              <label className="sense-option bare">
                <input
                  type="checkbox"
                  checked={v.checked}
                  onChange={() => update(v.verse.n, (cur) => ({ ...cur, checked: !cur.checked }))}
                />
                <span>
                  {v.verse.n} · {v.verse.en}
                  {v.verse.times > 1 && <span className="muted"> ×{v.verse.times}</span>}
                  {v.verse.pt && <span className="pt-line">{v.verse.pt}</span>}
                </span>
              </label>
              {v.checked && (
                <>
                  <div className="chips radio-words">
                    {v.tokens.map((t, i) => {
                      const on = v.spans.some((s) => i >= s.from && i <= s.to)
                      const lemma = pickLemma(t.text.toLowerCase(), dict.resolve(t.text.toLowerCase()))
                      const inRoute = !!lemma && getRouteSensesByLemma(lemma).length > 0
                      return (
                        <button key={i} type="button" className={`chip${isCommonWord(t.text) && !on ? ' muted' : ''}`} aria-pressed={on} onClick={() => tap(v, i)}>
                          {t.text}{inRoute && ' 📍'}
                        </button>
                      )
                    })}
                  </div>
                  {!v.spans.length && <p className={`radio-hint${outlined.has(v.verse.n) ? ' alert' : ''}`}>{outlined.has(v.verse.n) && '⚠️ '}Toque numa palavra deste verso.</p>}
                  {v.spans.map((s) => {
                    const c = chosen.find((x) => x.v.verse.n === v.verse.n && x.s === s)
                    if (c?.repeatOf !== undefined) return <p key={spanKey(v.verse.n, s)} id={spanKey(v.verse.n, s)} className="radio-repeat">⚠️ "{c.f.text}" já foi escolhida no verso {c.repeatOf}. Escolha outra palavra ou desmarque este verso.</p>
                    return (
                      <SpanPanel key={spanKey(v.verse.n, s)} id={spanKey(v.verse.n, s)} v={v} span={s} dict={dict} missing={attempted && !!c?.missing} ready={!!c && !c.missing}
                        saved={skeletonSaved(v.verse.n, s)} onSave={() => void saveDraft()}
                        onChange={(next) => update(v.verse.n, (cur) => ({ ...cur, spans: cur.spans.map((x) => (x === s ? next : x)) }))} />
                    )
                  })}
                </>
              )}
            </div>
          ))}
        </div>
        {savedNote && <p className="muted small-note" role="status">{savedNote}</p>}
        <div className="radio-actions">
          <button className="button" disabled={busy} onClick={() => void saveDraft()}>💾 Salvar rascunho</button>
          <button className="primary" disabled={busy} onClick={confirm}>{label}</button>
        </div>
      </section>
    )
  }

  const canDraft = !!title.trim() && !!artist.trim()
  const mismatch = !interleaved && translationMismatch(lyrics, translation)
  return (
    <section className="screen">
      <p className="eyebrow">📻 Rádio · Nova música</p>
      <h1>
        Cole a letra{' '}
        <InfoIcon>Cole a letra em {COURSE.name} e a tradução. Na próxima tela, cada verso vira uma frase numerada (os repetidos aparecem uma vez) e você escolhe as palavras que viram cards. O app não traz letras prontas: a letra fica só no seu aparelho e no seu backup.</InfoIcon>
      </h1>
      <p className="card muted">
        🔎 Procurando a letra? O <a href={LYRICS_SITE} target="_blank" rel="noreferrer">Letras (letras.mus.br) ↗</a> mostra a música com a tradução.
      </p>
      <div className="card capture">
        <label htmlFor="song-artist"><strong>Artista</strong></label>
        <input id="song-artist" value={artist} onChange={(e) => setArtist(e.target.value)} />
        <label htmlFor="song-genre"><strong>Gênero</strong></label>
        <select id="song-genre" value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="">Escolha…</option>
          {GENRES.map((g) => <option key={g.id} value={g.id}>{g.icon} {g.name}</option>)}
        </select>
        <label htmlFor="song-title"><strong>Música</strong></label>
        <input id="song-title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <label htmlFor="song-title-pt"><strong>Título em português</strong> <span className="muted">(opcional)</span></label>
        <input id="song-title-pt" value={titlePt} onChange={(e) => setTitlePt(e.target.value)} />
        <label className="radio-toggle">
          <span>
            <strong>A tradução veio embaixo de cada verso</strong>
            <span className="muted small-note"> Cole tudo junto: o app separa as linhas.</span>
          </span>
          <input type="checkbox" checked={interleaved} onChange={(e) => setInterleaved(e.target.checked)} />
        </label>
        {interleaved ? (
          <>
            <label htmlFor="song-lyrics"><strong>Letra com a tradução</strong></label>
            <textarea id="song-lyrics" rows={12} value={lyrics} onChange={(e) => setLyrics(e.target.value)} placeholder={`Verso em ${COURSE.name}\nTradução do verso\nVerso em ${COURSE.name}\nTradução do verso`} />
          </>
        ) : (
          <>
            <label htmlFor="song-lyrics"><strong>Letra em {COURSE.name}</strong></label>
            <textarea id="song-lyrics" rows={8} value={lyrics} onChange={(e) => setLyrics(e.target.value)} />
            <label htmlFor="song-translation"><strong>Tradução</strong> <span className="muted">(uma linha para cada verso)</span></label>
            <textarea id="song-translation" rows={8} value={translation} onChange={(e) => setTranslation(e.target.value)} />
          </>
        )}
        {mismatch && <p className="muted">⚠️ A tradução não tem o mesmo número de linhas da letra. Confira os pares na próxima tela.</p>}
        <p className="muted">A letra fica só no seu aparelho (e no seu backup).</p>
      </div>
      <p className="muted small-note" role="status">{savedNote || (canDraft ? '💾 O rascunho guarda a música para configurar depois.' : 'Para salvar um rascunho, basta o artista e o nome da música.')}</p>
      <div className="radio-actions">
        <button className="button" disabled={!canDraft} onClick={() => void saveDraft()}>💾 Salvar rascunho</button>
        <button className="primary" disabled={!title.trim() || !genre || lyrics.trim().length < 20} onClick={separate}>
          {verses && nowSource === source ? 'Voltar aos versos' : 'Separar os versos'}
        </button>
      </div>
    </section>
  )
}

/** The chosen word's card: the route's card (📍) or the learner's own, with meaning and translation. */
function SpanPanel({ id, v, span, dict, missing, ready, saved, onSave, onChange }: {
  id: string; v: VerseState; span: Span; dict: Dictionary; missing: boolean
  /** Nothing left to fill: it counts as a ready card. */
  ready: boolean
  /** The skeleton is in the saved draft as it is now. */
  saved: boolean
  onSave: () => void
  onChange: (s: Span) => void
}) {
  const accent = useAccent()
  // A reset starts the skeleton again, its own memory included (which meaning it shows).
  const [resets, setResets] = useState(0)
  const f = spanFacts(v, span, dict)
  const fresh = () => freshSkeleton(v, span, dict, accent)
  const touched = !!span.skeleton && JSON.stringify(span.skeleton) !== JSON.stringify(fresh())
  const city = f.route && getPhaseOfSense(f.route.id)?.city
  const pack = f.route || !f.known ? undefined : getPackOfSense(f.known.id)
  const meaning = f.meanings[span.meaning]
  return (
    <div className="radio-pick" id={id}>
      <p><strong>{f.text}</strong>{f.lemma !== f.text.toLowerCase() && <span className="muted"> ({f.lemma})</span>}{ready && <span className="radio-ready"> ✔ pronto</span>}</p>
      {f.route && (
        <label className="sense-option bare">
          <input type="checkbox" checked={!span.own} onChange={() => onChange({ ...span, own: !span.own })} />
          <span>📍 Já está na rota{city && ` · ${city}`} ({f.route.translationPt}). Estudar o card da rota.</span>
        </label>
      )}
      {pack && <p className="muted">🏪 Também está no pacote {pack.name}.</p>}
      {(!f.route || span.own) && span.skeleton && (
        <>
          {span.folded ? (
            <p>✏️ Card completo: {[span.skeleton.translationPt, span.skeleton.definition].filter((t) => t.trim()).join(' · ') || 'ainda em branco'}</p>
          ) : (
            <CardSkeleton key={resets} value={span.skeleton} onChange={(skeleton) => onChange({ ...span, skeleton })} meanings={f.meanings} lockFirst />
          )}
          {skeletonProblems(span.skeleton).length > 0 && <p className={missing ? 'warning' : 'muted small-note'}>Falta: {skeletonProblems(span.skeleton).join(' ')}</p>}
          <div className="skeleton-actions">
            <button type="button" className="button" disabled={saved} onClick={onSave}>{saved ? '✓ Salvo' : '💾 Salvar'}</button>
            {/* Untouched, folding goes back to the quick fields: there is nothing to keep. */}
            <button type="button" className="button" onClick={() => onChange(span.folded ? { ...span, folded: false } : touched ? { ...span, folded: true } : { ...span, skeleton: undefined })}>
              {span.folded ? '▾ Abrir' : '▴ Recolher'}
            </button>
          </div>
          {touched && (
            <TwoStepButton label="↻ Resetar original" question={`Voltar o card de "${f.lemma}" ao começo? O que você preencheu nele se perde.`} yes="↻ Sim, resetar"
              onConfirm={() => { onChange({ ...span, skeleton: fresh(), folded: false }); setResets((n) => n + 1) }} />
          )}
        </>
      )}
      {(!f.route || span.own) && !span.skeleton && (
        <>
          {meaning ? (
            <>
              <p className="muted">
                {meaning.definition}
                {f.meanings.length > 1 && (
                  <>
                    {' '}
                    <button className="link" onClick={() => onChange({ ...span, meaning: (span.meaning + 1) % f.meanings.length })}>↻ outro sentido</button>
                  </>
                )}
              </p>
              <input className="radio-translation" value={span.translation} placeholder="Tradução da palavra" aria-label="Tradução da palavra"
                onChange={(e) => onChange({ ...span, translation: e.target.value })} />
            </>
          ) : (
            <>
              <p className="muted">O dicionário não tem esta palavra ou expressão: escreva o significado.</p>
              <label className="radio-field">Significado em {COURSE.name} (obrigatório)
                <textarea className={`radio-translation${missing ? ' radio-missing' : ''}`} rows={2} value={span.definition}
                  onChange={(e) => onChange({ ...span, definition: e.target.value })} />
              </label>
              <label className="radio-field">Tradução da palavra
                <input className="radio-translation" value={span.translation} onChange={(e) => onChange({ ...span, translation: e.target.value })} />
              </label>
              <label className="radio-field">Tradução do significado <span className="muted">(opcional)</span>
                <textarea className="radio-translation" rows={2} value={span.meaningPt} onChange={(e) => onChange({ ...span, meaningPt: e.target.value })} />
              </label>
            </>
          )}
          <p className="radio-links">
            <a href={wiktionaryUrl(f.lemma)} target="_blank" rel="noreferrer">🔎 Wiktionary ↗</a>
            <a href={translateUrl(f.text)} target="_blank" rel="noreferrer">🌐 Google Tradutor ↗</a>
          </p>
          <button type="button" className="link-button small-note" onClick={() => onChange({ ...span, skeleton: fresh(), folded: false })}>✏️ Montar o card completo (mais frases, IPA, verbo, sinônimo…)</button>
        </>
      )}
    </div>
  )
}
