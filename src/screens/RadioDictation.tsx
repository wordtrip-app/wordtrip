import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import DictationCard from '../components/DictationCard.tsx'
import { db, getSettings, type Accent } from '../db/db.ts'
import type { DictationItem } from '../dictation/dictation.ts'
import { shuffle } from '../directions/trail.ts'
import { saveDictationScore } from '../radio/store.ts'

/** Verses heard per round. */
const ROUND = 10

/** "🎧 Ditado dos versos": hear the song's verses that have cards and write them whole. Practice only. */
export default function RadioDictation() {
  const id = Number(useParams().id)
  const song = useLiveQuery(() => db.detours.get(id), [id])
  const words = useLiveQuery(() => db.explorer.where('detourId').equals(id).toArray(), [id])
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  const [round, setRound] = useState<DictationItem[] | null>(null)
  const [scores, setScores] = useState<number[]>([])

  useEffect(() => {
    void getSettings().then((s) => { setAccent(s.accent); setSoundEffects(s.soundEffects) })
  }, [])

  if (song === undefined || words === undefined) return <section className="screen"><p className="muted">Carregando…</p></section>
  if (!song.song) return <section className="screen"><p>Música não encontrada.</p><Link className="button" to="/radio">Voltar ao Rádio</Link></section>

  // The verses of the song that have one of its cards, each once.
  const withCards = new Set(words.map((w) => w.sentence))
  const verses = song.song.verses.filter((v) => withCards.has(v.en))
  const start = () => {
    setScores([])
    setRound(shuffle(verses).slice(0, ROUND).map((v) => ({ senseId: `radio:${id}`, text: v.en, pt: v.pt })))
  }
  const done = round !== null && scores.length >= round.length
  const average = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0

  return (
    <section className="screen">
      <p className="eyebrow">📻 {song.name}{song.song.artist && ` · ${song.song.artist}`}</p>
      <h1>🎧 Ditado dos versos</h1>
      {!round && (
        <div className="card">
          <p>O app lê um verso da música com a voz do aparelho e você escreve o verso inteiro. A correção mostra, palavra por palavra, o que ficou certo, quase certo, errado ou faltando.</p>
          <p className="muted">Rodadas de até {ROUND} versos, em ordem aleatória, só com os versos que têm cards. É treino: não mexe nas revisões.</p>
          {song.song.dictationBest !== undefined && <p className="muted">Sua melhor rodada: {Math.round(song.song.dictationBest * 100)}% das palavras.</p>}
          <button className="primary" disabled={verses.length === 0} onClick={start}>Começar o ditado</button>
        </div>
      )}
      {round && !done && (
        <DictationCard
          key={scores.length}
          item={round[scores.length]}
          accent={accent}
          soundEffects={soundEffects}
          label={`🎧 verso ${scores.length + 1} de ${round.length}`}
          // The song's verses stay out of the Ditado's own history (its trail and "As que mais errei").
          save={async () => 0}
          onDone={(_, check) => {
            const next = [...scores, check.accuracy]
            setScores(next)
            if (next.length === round.length) void saveDictationScore(id, next.reduce((a, b) => a + b, 0) / next.length)
          }}
        />
      )}
      {done && (
        <div className="card">
          <h2>{average >= 0.7 ? '🎉 Ditado completo!' : '🎧 Fim da rodada'}</h2>
          <p><strong>{Math.round(average * 100)}%</strong> das palavras certas em {scores.length} versos.</p>
          <button className="button primary" onClick={start}>Outra rodada</button>
        </div>
      )}
      <Link className="button" to={`/radio/${id}`}>Voltar à música</Link>
    </section>
  )
}
