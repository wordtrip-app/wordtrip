import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DictionaryDownload from '../components/DictionaryDownload.tsx'
import { getPackOfSense, getPhaseOfSense, getRouteSensesByLemma, getSensesByLemma } from '../content/index.ts'
import { pickLemma } from '../detour/analyze.ts'
import type { Dictionary } from '../dictionary/dictionary.ts'
import { useDictionary } from '../dictionary/useDictionary.ts'
import { POS_FROM_DICT } from '../explorer/explorer.ts'
import {
  GENRES, gapOf, isCommonWord, parseSong, SONG_MAX_CARDS, SONG_MIN_CARDS, suggestWord, tokenize,
  translationMismatch, type Token, type Verse,
} from '../radio/radio.ts'
import { createSong, type SongPick } from '../radio/store.ts'

/** A chosen word or expression: tokens from..to of a verse, inclusive. */
interface Span {
  from: number
  to: number
  /** The learner chose their own card instead of the route's (another meaning). */
  own?: boolean
  /** Which dictionary meaning is used (index in the lookup). */
  meaning: number
  translation: string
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
  const draft: Span = { from, to, meaning: 0, translation: '' }
  const f = spanFacts(v, draft, dict)
  return { ...draft, translation: f.known?.translationPt ?? '' }
}

/** "Nova música": paste the lyrics, pick verses and words, create the song's deck. */
export default function RadioNew() {
  const navigate = useNavigate()
  const { dict, status, download } = useDictionary()
  const [artist, setArtist] = useState('')
  const [genre, setGenre] = useState('')
  const [title, setTitle] = useState('')
  const [titlePt, setTitlePt] = useState('')
  const [lyrics, setLyrics] = useState('')
  const [translation, setTranslation] = useState('')
  const [verses, setVerses] = useState<VerseState[] | null>(null)
  const [busy, setBusy] = useState(false)

  const total = useMemo(() => (verses ?? []).reduce((n, v) => n + (v.checked ? v.spans.length : 0), 0), [verses])

  function separate() {
    if (!dict) return
    const facts = (word: string) => {
      const lemma = pickLemma(word.toLowerCase(), dict.resolve(word.toLowerCase()))
      return { lemma, inApp: !!lemma && getSensesByLemma(lemma).length > 0 }
    }
    let suggested = 0
    const list = parseSong(lyrics, translation).map((verse) => {
      const tokens = tokenize(verse.en)
      const state: VerseState = { verse, tokens, checked: false, spans: [] }
      const i = suggested < SONG_MAX_CARDS ? suggestWord(tokens, facts) : undefined
      if (i !== undefined) {
        suggested++
        state.checked = true
        state.spans = [newSpan(state, i, i, dict)]
      }
      return state
    })
    setVerses(list)
  }

  const update = (n: number, change: (v: VerseState) => VerseState) =>
    setVerses((list) => list && list.map((v) => (v.verse.n === n ? change(v) : v)))

  function tap(v: VerseState, i: number) {
    if (!dict) return
    update(v.verse.n, (cur) => {
      const inside = cur.spans.find((s) => i >= s.from && i <= s.to)
      if (inside) return { ...cur, spans: cur.spans.filter((s) => s !== inside) }
      // A word next to a chosen one joins it into an expression ("make" + "a" + "deal").
      const next = cur.spans.find((s) => i === s.to + 1 || i === s.from - 1)
      const spans = next
        ? cur.spans.map((s) => (s === next ? newSpan(cur, Math.min(s.from, i), Math.max(s.to, i), dict) : s))
        : [...cur.spans, newSpan(cur, i, i, dict)].sort((a, b) => a.from - b.from)
      return { ...cur, checked: true, spans }
    })
  }

  function picks(): SongPick[] {
    if (!dict || !verses) return []
    return verses.flatMap((v) =>
      !v.checked
        ? []
        : v.spans.map((s) => {
            const f = spanFacts(v, s, dict)
            const gap = gapOf(v.verse.en, v.tokens, s.from, s.to)
            const meaning = f.meanings[s.meaning]
            const own = !f.route || s.own
            return {
              verse: v.verse.en,
              versePt: v.verse.pt,
              gap,
              routeSenseId: own ? undefined : f.route.id,
              lemma: f.lemma,
              pos: meaning ? POS_FROM_DICT[meaning.pos] : s.to > s.from ? 'expression' : 'noun',
              definition: meaning?.definition ?? '',
              synonyms: meaning?.synonyms ?? [],
              translationPt: s.translation,
            }
          }),
    )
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
    navigate(`/radio/${id}`, { replace: true })
  }

  if (!dict)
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

  if (verses) {
    const repeated = verses.reduce((n, v) => n + v.verse.times - 1, 0)
    const missing = SONG_MIN_CARDS - total
    // A card needs a prompt: the dictionary's meaning or, when it has none, the learner's translation.
    const blank = picks().filter((p) => !p.routeSenseId && !p.definition && !p.translationPt?.trim()).length
    return (
      <section className="screen">
        <p className="eyebrow">📻 {title || 'Música'}{artist && ` · ${artist}`}</p>
        <h1>Escolha o que estudar</h1>
        <p className="muted">
          {verses.length} versos{repeated > 0 && ` · ${repeated} repetidos tirados`} · <strong>{total} cards</strong> (mínimo {SONG_MIN_CARDS}, máximo {SONG_MAX_CARDS})
        </p>
        <div className="card">
          {verses.map((v) => (
            <div key={v.verse.n} className="radio-verse">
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
                  {v.spans.map((s) => (
                    <SpanPanel key={`${s.from}-${s.to}`} v={v} span={s} dict={dict} onChange={(next) => update(v.verse.n, (cur) => ({ ...cur, spans: cur.spans.map((x) => (x === s ? next : x)) }))} />
                  ))}
                </>
              )}
            </div>
          ))}
        </div>
        <p className="muted">Toque numa palavra para escolher; toque na vizinha para juntar uma expressão. 📍 = a palavra já está na rota.</p>
        {blank > 0 && <p className="muted">⚠️ Escreva a tradução das palavras que o dicionário não conhece ({blank}).</p>}
        <button className="primary" disabled={busy || blank > 0 || total < SONG_MIN_CARDS || total > SONG_MAX_CARDS} onClick={() => void save()}>
          {missing > 0 ? `Criar baralho (faltam ${missing} cards)` : total > SONG_MAX_CARDS ? `Criar baralho (${total - SONG_MAX_CARDS} cards a mais)` : `Criar baralho com ${total} cards`}
        </button>
        <button className="button" onClick={() => setVerses(null)}>Voltar à letra</button>
      </section>
    )
  }

  const mismatch = translationMismatch(lyrics, translation)
  return (
    <section className="screen">
      <p className="eyebrow">📻 Rádio · Nova música</p>
      <h1>Cole a letra</h1>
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
        <label htmlFor="song-lyrics"><strong>Letra em inglês</strong></label>
        <textarea id="song-lyrics" rows={8} value={lyrics} onChange={(e) => setLyrics(e.target.value)} />
        <label htmlFor="song-translation"><strong>Tradução</strong> <span className="muted">(opcional, uma linha para cada verso)</span></label>
        <textarea id="song-translation" rows={8} value={translation} onChange={(e) => setTranslation(e.target.value)} />
        {mismatch && <p className="muted">⚠️ A tradução não tem o mesmo número de linhas da letra. Confira os pares na próxima tela.</p>}
        <p className="muted">A letra fica só no seu aparelho (e no seu backup).</p>
      </div>
      <button className="primary" disabled={!title.trim() || !genre || lyrics.trim().length < 20} onClick={separate}>
        Separar os versos
      </button>
    </section>
  )
}

/** The chosen word's card: the route's card (📍) or the learner's own, with meaning and translation. */
function SpanPanel({ v, span, dict, onChange }: { v: VerseState; span: Span; dict: Dictionary; onChange: (s: Span) => void }) {
  const f = spanFacts(v, span, dict)
  const city = f.route && getPhaseOfSense(f.route.id)?.city
  const pack = f.route || !f.known ? undefined : getPackOfSense(f.known.id)
  const meaning = f.meanings[span.meaning]
  return (
    <div className="radio-pick">
      <p><strong>{f.text}</strong>{f.lemma !== f.text.toLowerCase() && <span className="muted"> ({f.lemma})</span>}</p>
      {f.route && (
        <label className="sense-option bare">
          <input type="checkbox" checked={!span.own} onChange={() => onChange({ ...span, own: !span.own })} />
          <span>📍 Já está na rota{city && ` · ${city}`} ({f.route.translationPt}). Estudar o card da rota.</span>
        </label>
      )}
      {pack && <p className="muted">🏪 Também está no pacote {pack.name}.</p>}
      {(!f.route || span.own) && (
        <>
          {meaning ? (
            <p className="muted">
              {meaning.definition}
              {f.meanings.length > 1 && (
                <>
                  {' '}
                  <button className="link" onClick={() => onChange({ ...span, meaning: (span.meaning + 1) % f.meanings.length })}>↻ outro sentido</button>
                </>
              )}
            </p>
          ) : (
            <p className="muted">O dicionário não tem esta palavra ou expressão: o card mostra a sua tradução.</p>
          )}
          <input
            className="radio-translation"
            value={span.translation}
            placeholder="Tradução (ex.: fazer um trato)"
            onChange={(e) => onChange({ ...span, translation: e.target.value })}
          />
        </>
      )}
    </div>
  )
}
