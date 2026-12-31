import { fmtPct, passMark, roundScore, scorePct } from '../game/score.ts'
import { DeckArtBoss, DeckArtCover } from '../components/DeckArt.tsx'
import { deckArtPicture } from '../components/pictures.ts'
import ResultTitle from '../components/ResultTitle.tsx'
import { deckBoss } from '../deck/deckArt.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import BossGoals from '../components/BossGoals.tsx'
import EntryRow from '../components/EntryRow.tsx'
import ExamGate from '../components/ExamGate.tsx'
import StackedBar from '../components/StackedBar.tsx'
import { getSense } from '../content/index.ts'
import type { Sense } from '../content/types.ts'
import { db, type ExplorerEntry } from '../db/db.ts'
import { DETOUR_NEW_PER_SESSION, deleteDetour } from '../detour/detour.ts'
import { useDevTools } from '../dev.ts'
import { useNewLook } from '../release.ts'
import { explorerSenseId, senseOfEntry } from '../explorer/explorer.ts'
import { minutesFor } from '../game/attempts.ts'
import { makeBossQuestions, type BossQuestion } from '../game/boss.ts'
import { useExamGuard } from '../game/examGuard.ts'
import { bossGoals, meetsBossGoals } from '../game/progress.ts'
import { firmCounts } from '../game/stats.ts'
import { bestShare, passedTry, SONG_BOSS_QUESTIONS, songMedal, songNextTryAt } from '../radio/boss.ts'
import { genreOf } from '../radio/radio.ts'
import { saveSongBossTry } from '../radio/store.ts'
import { mistakeOf } from '../study/errorKind.ts'
import { markExamMisses } from '../study/examMiss.ts'
import { countsForBoss, lightOf, type Light } from '../study/scheduler.ts'
import { timeUntil } from '../study/when.ts'
import { BossQuestionCard, TestPatterns, type Answer } from './Boss.tsx'

/** A song of the Rádio: its deck's traffic light, study, "Complete a letra", the mini-boss and its cards. */
export default function RadioSong() {
  const id = Number(useParams().id)
  const navigate = useNavigate()
  const dev = useDevTools()
  const newLook = useNewLook()
  const song = useLiveQuery(() => db.detours.get(id), [id])
  const words = useLiveQuery(() => db.explorer.where('detourId').equals(id).toArray(), [id])
  const cards = useLiveQuery(() => db.cards.toArray())
  const [questions, setQuestions] = useState<BossQuestion[] | null>(null)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [result, setResult] = useState<{ passed: boolean; correct: number; retryNow: boolean } | null>(null)
  useExamGuard(questions !== null && result === null)
  // The time the page opened: enough for the retry countdown.
  const [now] = useState(() => new Date())

  if (song === undefined || words === undefined || cards === undefined) return <section className="screen"><p className="muted">Carregando…</p></section>
  if (!song.song) return <section className="screen"><p>Música não encontrada.</p><Link className="button" to="/radio">Voltar ao Rádio</Link></section>

  const bySense = new Map(cards.map((c) => [c.senseId, c]))
  const cardOf = (e: ExplorerEntry) => bySense.get(e.senseId ?? explorerSenseId(e.id ?? -1))
  const counts: Record<Light, number> = { discovering: 0, learning: 0, learned: 0 }
  let seen = 0
  let ready = 0
  for (const w of words) {
    const c = cardOf(w)
    const light = c && lightOf(c.fsrs)
    if (!c || !light) continue
    seen++
    counts[light]++
    if (countsForBoss(c.fsrs)) ready++
  }
  const genre = genreOf(song.song.genre)
  const tries = song.song.bossTries ?? []
  const beaten = tries.some(passedTry)
  const tryAt = songNextTryAt(tries, now)
  // Like the packs: all seen, 80% yellow or green and 30% green; once faced, it stays open.
  const open = tries.length > 0 || meetsBossGoals(words.length, { seen, ready, green: counts.learned })
  const medal = songMedal(tries)
  const best = bestShare(tries)
  // The questions use the song's studied cards (every card in developer mode).
  const pool = words.flatMap((w): Sense[] => {
    const sense = w.senseId ? getSense(w.senseId) : senseOfEntry(w)
    return sense && (dev || cardOf(w)) ? [sense] : []
  })
  const count = Math.min(SONG_BOSS_QUESTIONS, pool.length)
  const start = () => setQuestions(makeBossQuestions(pool, count))
  const reset = () => { setQuestions(null); setAnswers([]); setResult(null) }

  if (result) {
    const missed = answers.filter((a) => a.check === 'wrong')
    return (
      <section className="screen">
        <ResultTitle picture={newLook ? deckArtPicture('radio', words.length, true) : null} name={deckBoss('radio', words.length).name} beaten={result.passed}>{result.passed ? '🥇 Mini chefão vencido!' : '💥 Não foi dessa vez'}</ResultTitle>
        <div className="card">
          <p><strong>{result.correct}</strong> de {answers.length} acertos ({fmtPct(scorePct(result.correct, answers.length))}). Precisava de {passMark(answers.length)} (70%).</p>
          <TestPatterns mistakes={missed.map(mistakeOf)} />
          {!result.passed && (
            <p>{result.retryNow ? 'Você ainda tem mais uma tentativa agora, com perguntas novas.' : 'Foram 2 derrotas seguidas: a revanche abre em 24 horas.'}</p>
          )}
          {missed.length > 0 && (
            <>
              <p>As palavras que escaparam já voltaram para a sua revisão:</p>
              <ul className="missed">
                {missed.map((a) => <li key={a.question.sense.id}><strong>{a.question.answer}</strong> <span className="muted">· {a.question.sense.translationPt}</span></li>)}
              </ul>
            </>
          )}
          <button className="primary" onClick={reset}>Voltar à música</button>
        </div>
      </section>
    )
  }

  if (questions) {
    const finish = async (all: Answer[]) => {
      const correct = all.filter((a) => a.check !== 'wrong').length
      const at = new Date()
      const wrong = all.filter((a) => a.check === 'wrong')
      const thisTry = { at, correct, total: all.length }
      await db.transaction('rw', [db.detours, db.cards, db.reviews], async () => {
        await saveSongBossTry(id, thisTry)
        // The words the mini-boss caught count as wrong answers (🔴, review right away).
        await markExamMisses(wrong.map((a) => a.question.sense.id), at, wrong.map(mistakeOf))
      })
      const next = songNextTryAt([...tries, thisTry], at)
      setResult({ passed: passedTry(thisTry), correct, retryNow: next !== null && next <= at })
    }
    if (answers.length >= questions.length) return <section className="screen"><p className="muted">Contando os acertos…</p></section>
    return (
      <BossQuestionCard
        key={answers.length}
        title={`${newLook ? deckBoss('radio', words.length).name : 'Mini chefão'} · ${song.name}`}
        icon="🎤"
        question={questions[answers.length]}
        number={answers.length + 1}
        total={questions.length}
        dev={dev}
        onAnswer={(a) => {
          const all = [...answers, a]
          setAnswers(all)
          if (all.length === questions.length) void finish(all)
        }}
      />
    )
  }

  return (
    <section className="screen">
      <p className="eyebrow">📻 {genre.icon} {genre.name}{song.song.artist && ` · ${song.song.artist}`}</p>
      {newLook ? <DeckArtCover family="radio" cards={words.length} name={song.name} /> : <h1>{song.name}</h1>}
      <p className="muted">{song.song.titlePt && `${song.song.titlePt} · `}{words.length} cards · {song.song.verses.length} versos</p>
      <div className="card">
        <StackedBar counts={counts} total={words.length} firm={firmCounts(words.flatMap((w) => cardOf(w) ?? []))} />
        <p className="muted">{seen} de {words.length} vistas · até {DETOUR_NEW_PER_SESSION} novas por treino, da cota extra do dia (dividida com lojinha, Coringas e Porta-luvas); as revisões também entram no seu estudo do dia.</p>
        <Link className="button primary" to={`/estudar?tipo=detour&desvio=${id}&voltar=${encodeURIComponent(`/radio/${id}`)}`}>📚 Estudar o baralho</Link>
        <Link className="button" to={`/radio/${id}/letra`}>🎵 Complete a letra{song.song.lyricsBest !== undefined && ` · melhor ${Math.round(song.song.lyricsBest * 100)}%`}</Link>
        <Link className="button" to={`/radio/${id}/ditado`}>🎧 Ditado dos versos{song.song.dictationBest !== undefined && ` · melhor ${Math.round(song.song.dictationBest * 100)}%`}</Link>
      </div>

      <div className="card">
        <h2>🎤 Mini chefão{medal && ` · ${medal}`}{best !== undefined && ` ${fmtPct(roundScore(best * 100))}`}</h2>
        {newLook && <DeckArtBoss family="radio" cards={words.length} beaten={beaten} />}
        {beaten ? (
          <p>🥇 Você venceu o mini chefão desta música.</p>
        ) : (
          <>
            <p className="muted">{count || Math.min(SONG_BOSS_QUESTIONS, words.length)} perguntas escritas com os cards da música, sem tradução e sem dica. Vence com 70% (🥇); 🥈 a partir de 50% e 🥉 a partir de 30%.</p>
            {dev ? (
              <button className="primary" disabled={count === 0} onClick={start}>🛠️ Enfrentar (modo desenvolvedor)</button>
            ) : !open ? (
              <BossGoals who="o mini chefão" showNow progress={{ goals: bossGoals(words.length), seen, learning: counts.learning, learned: counts.learned }} />
            ) : tryAt && tryAt > now ? (
              <p className="muted">⏳ Revanche liberada {timeUntil(tryAt, now)}.</p>
            ) : (
              <ExamGate label={tries.length ? 'Enfrentar de novo' : 'Enfrentar o mini chefão'} minutes={minutesFor(count)} onStart={start} />
            )}
          </>
        )}
      </div>

      <details className="card pack-words">
        <summary>Cards da música ({words.length})</summary>
        <ul className="entry-list">
          {words.map((w) => <EntryRow key={w.id} entry={w} card={cardOf(w)} showSource={false} back={`/radio/${id}`} />)}
        </ul>
      </details>
      <button
        className="button"
        onClick={() => {
          if (window.confirm(`Apagar a música "${song.name}" e os cards dela? As palavras da rota continuam na rota.`)) {
            void deleteDetour(id).then(() => navigate('/radio'))
          }
        }}
      >
        🗑️ Apagar música
      </button>
    </section>
  )
}
