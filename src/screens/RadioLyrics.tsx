import { useLiveQuery } from 'dexie-react-hooks'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { db } from '../db/db.ts'
import { makeGap } from '../explorer/explorer.ts'
import { blanksOf, checkBlank, lyricParts, lyricsScore, type LyricPart } from '../radio/boss.ts'
import { saveLyricsScore } from '../radio/store.ts'
import type { AnswerCheck } from '../study/answer.ts'

interface LyricVerse {
  en: string
  pt?: string
  parts: LyricPart[]
}

/** "🎵 Complete a letra": the song in order, with the chosen words blank, verse by verse. Practice only: the cards' schedule does not change. */
export default function RadioLyrics() {
  const id = Number(useParams().id)
  const song = useLiveQuery(() => db.detours.get(id), [id])
  const words = useLiveQuery(() => db.explorer.where('detourId').equals(id).toArray(), [id])
  // Blanks typed and checked, verse by verse.
  const [typed, setTyped] = useState<string[]>([])
  const [checks, setChecks] = useState<AnswerCheck[][]>([])
  const [showPt, setShowPt] = useState(false)
  const [saved, setSaved] = useState(false)

  const verses = useMemo<LyricVerse[]>(() => {
    if (!song?.song || !words) return []
    return song.song.verses.map((v) => {
      const answers = words
        .filter((w) => w.sentence === v.en)
        .flatMap((w) => {
          const answer = w.custom ? w.custom.gap.answer : makeGap(v.en, w.word)?.answer
          return answer ? [answer] : []
        })
      return { en: v.en, pt: v.pt, parts: lyricParts(v.en, answers) }
    })
  }, [song, words])

  if (song === undefined || words === undefined) return <section className="screen"><p className="muted">Carregando…</p></section>
  if (!song.song) return <section className="screen"><p>Música não encontrada.</p><Link className="button" to="/radio">Voltar ao Rádio</Link></section>

  // Verses with blanks, in order; the current one is the first not checked yet.
  const withBlanks = verses.map((v, i) => ({ v, i })).filter(({ v }) => blanksOf(v.parts).length > 0)
  const current = withBlanks[checks.length]
  const lastShown = current ? current.i : verses.length - 1
  const all = checks.flat()
  const done = !current

  async function confirm() {
    if (!current) return
    const blanks = blanksOf(current.v.parts)
    const result = blanks.map((b, k) => checkBlank(typed[k] ?? '', b.answer))
    const next = [...checks, result]
    setChecks(next)
    setTyped([])
    setShowPt(false)
    if (next.length === withBlanks.length && !saved) {
      setSaved(true)
      await saveLyricsScore(id, lyricsScore(next.flat()))
    }
  }

  const restart = () => { setChecks([]); setTyped([]); setShowPt(false); setSaved(false) }
  const score = Math.round(lyricsScore(all) * 100)

  return (
    <section className="screen">
      <p className="eyebrow">📻 {song.name}{song.song.artist && ` · ${song.song.artist}`}</p>
      <h1>🎵 Complete a letra</h1>
      {withBlanks.length === 0 ? (
        <div className="card"><p>Esta música ainda não tem palavras escolhidas para completar.</p></div>
      ) : (
        <div className="card lyric">
          {verses.slice(0, lastShown + 1).map((v, i) => {
            const n = withBlanks.findIndex((w) => w.i === i)
            const checked = n >= 0 && n < checks.length ? checks[n] : undefined
            const isCurrent = current?.i === i
            let k = 0
            return (
              <p key={i} className={!isCurrent && n < 0 ? 'muted' : undefined}>
                {v.parts.map((p, j) => {
                  if ('text' in p) return <span key={j}>{p.text}</span>
                  const b = k++
                  if (checked) {
                    const ok = checked[b] !== 'wrong'
                    return <strong key={j} className={ok ? 'gap-ok' : 'gap-wrong'}>{ok ? p.answer : `${p.answer} ✘`}</strong>
                  }
                  return (
                    <input
                      key={j}
                      className="lyric-blank"
                      aria-label={`Lacuna ${b + 1}`}
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      size={Math.max(4, p.answer.length)}
                      value={typed[b] ?? ''}
                      onChange={(e) => setTyped((t) => { const next = [...t]; next[b] = e.target.value; return next })}
                      onKeyDown={(e) => { if (e.key === 'Enter') void confirm() }}
                    />
                  )
                })}
                {isCurrent && showPt && v.pt && <span className="pt-line">{v.pt}</span>}
              </p>
            )
          })}
        </div>
      )}
      {current && (
        <>
          <button className="primary" onClick={() => void confirm()}>Conferir verso</button>
          {current.v.pt && <button className="button" disabled={showPt} onClick={() => setShowPt(true)}>Ver a tradução do verso</button>}
          <p className="muted">Verso {checks.length + 1} de {withBlanks.length}. É um treino: não mexe na agenda dos cards.</p>
        </>
      )}
      {done && withBlanks.length > 0 && (
        <div className="card">
          <h2>{score >= 70 ? '🎉 Letra completa!' : '🎵 Fim da música'}</h2>
          <p><strong>{all.filter((c) => c !== 'wrong').length}</strong> de {all.length} lacunas certas ({score}%).</p>
          <button className="button primary" onClick={restart}>Cantar de novo</button>
        </div>
      )}
      <Link className="button" to={`/radio/${id}`}>Voltar à música</Link>
    </section>
  )
}
