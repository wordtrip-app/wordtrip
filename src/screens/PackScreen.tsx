import { openAtTop } from '../components/scrollToReveal.ts'
import MoreText from '../components/MoreText.tsx'
import ResultTitle from '../components/ResultTitle.tsx'
import type { RoteiroTarget } from '../components/roteiroTarget.ts'
import { stampCardOf, useShareTraveler } from '../components/shareArt.ts'
import { packBossPicture } from '../components/pictures.ts'
import { PackBossPortrait, PackCircle, PackStamp } from '../components/PackPicture.tsx'
import SaveNudge from '../components/SaveNudge.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import FavoriteRow from '../components/FavoriteRow.tsx'
import { useAccent } from '../favorites/useAccent.ts'
import StackedBar from '../components/StackedBar.tsx'
import { packs } from '../content/index.ts'
import type { Pack } from '../content/types.ts'
import { db, getSettings, type StudyCard } from '../db/db.ts'
import { packDailyLimit, REVISIT_SESSION } from '../study/session.ts'
import { InfoIcon } from '../components/Info.tsx'
import { markExamMisses } from '../study/examMiss.ts'
import { useDevTools } from '../dev.ts'
import { useNewLook } from '../release.ts'
import { fmtPct, hasPassed, passMark, scorePct } from '../game/score.ts'
import { makeBossQuestions, nextTryAt, type BossQuestion } from '../game/boss.ts'
import { fmt, fuelBonus, fuelLeft, isMasterPack, ownsPack, PACK_BOSS_QUESTIONS, packBossId, packBossWords, packPrice, packProgress, packSlug, shelfInfo } from '../game/shop.ts'
import { buyPack } from '../shop/store.ts'
import { LIGHTS } from '../study/lights.ts'
import { bestPct } from '../game/testStats.ts'
import RecordNote from '../components/RecordNote.tsx'
import { lightOf, type Light } from '../study/scheduler.ts'
import { timeUntil } from '../study/when.ts'
import { BossQuestionCard, TestPatterns, type Answer } from './Boss.tsx'
import { mistakeOf } from '../study/errorKind.ts'
import { BuyButton } from './Shop.tsx'
import ExamGate from '../components/ExamGate.tsx'
import BossGoals from '../components/BossGoals.tsx'
import { useExamGuard } from '../game/examGuard.ts'
import { finishAttempt, leftLastTry, minutesFor, startAttempt } from '../game/attempts.ts'

// One shop pack: its words, a study button and the mini-boss. Beating the mini-boss gives the
// pack's souvenir, a fridge magnet that sticks to the motorhome next to the postcards.

const ORDER: Light[] = ['discovering', 'learning', 'learned']

export default function PackScreen() {
  const { slug } = useParams()
  const pack = packs.find((p) => packSlug(p) === slug)
  const dev = useDevTools()
  const newLook = useNewLook()
  const accent = useAccent()
  const [questions, setQuestions] = useState<BossQuestion[] | null>(null)
  const [attemptId, setAttemptId] = useState<number | null>(null)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [result, setResult] = useState<{ passed: boolean; correct: number; retake: boolean; previousBest?: number } | null>(null)
  useExamGuard(attemptId !== null && result === null)
  const [message, setMessage] = useState<string | null>(null)

  const data = useLiveQuery(async () => {
    const [days, purchases, cards, attempts, lessons, settings] = await Promise.all([db.days.toArray(), db.purchases.toArray(), db.cards.toArray(), db.bossAttempts.toArray(), db.schoolLessons.toArray(), getSettings()])
    return { goal: settings.cardsPerDay, fuel: fuelLeft(days, purchases, fuelBonus(days, purchases, attempts, lessons)), owned: !!pack && ownsPack(pack.id, purchases), cards, attempts, now: new Date() }
  }, [slug])

  if (!pack) return <section className="screen"><p>Pacote não encontrado.</p><Link to="/loja">Voltar à lojinha</Link></section>
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const bossId = packBossId(pack.id)
  const words = packBossWords(pack.id)
  const title = `${words.boss} · ${pack.name}`
  // The prize: a fridge magnet, or (developer mode, with the illustrated map) the pack's ✉️ stamp.
  const prize = newLook ? <>✉️ selo {pack.name}</> : <>{pack.souvenir.icon} {pack.souvenir.name}</>

  if (result) {
    const retryAt = nextTryAt(bossId, data.attempts, data.now)
    const retryNow = !result.passed && retryAt !== null && retryAt <= data.now
    const tryAgain = () => { setQuestions(null); setAnswers([]); setResult(null); setAttemptId(null) }
    return <PackBossResult pack={pack} answers={answers} passed={result.passed} correct={result.correct} retake={result.retake} previousBest={result.previousBest} retryNow={retryNow} onRetry={tryAgain} onBack={tryAgain} />
  }

  if (questions) {
    const finish = async (all: Answer[]) => {
      const correct = all.filter((a) => a.check !== 'wrong').length
      const passed = hasPassed(correct, all.length)
      const now = new Date()
      // Taken again after beating it: compare with the record before this try (already saved, unfinished).
      const earlier = data.attempts.filter((a) => a.id !== attemptId)
      const retake = earlier.some((a) => a.phaseId === bossId && a.passed)
      const previousBest = retake ? bestPct(bossId, earlier) : undefined
      await db.transaction('rw', [db.bossAttempts, db.cards, db.reviews], async () => {
        const mistakes = all.filter((a) => a.check === 'wrong').map(mistakeOf)
        if (attemptId !== null) await finishAttempt(attemptId, correct, all.length, passed, mistakes)
        else await db.bossAttempts.add({ phaseId: bossId, at: now, correct, total: all.length, passed, mistakes })
        // The words the mini-boss caught count as wrong answers (🔴, review right away).
        await markExamMisses(all.filter((a) => a.check === 'wrong').map((a) => a.question.sense.id), now, mistakes)
      })
      setResult({ passed, correct, retake, previousBest })
    }
    if (answers.length >= questions.length) return <section className="screen"><p className="muted">Contando os acertos…</p></section>
    return (
      <BossQuestionCard
        key={answers.length}
        title={title}
        icon={words.icon}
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

  const { owned, cards, attempts, now, fuel, goal } = data
  const progress = packProgress(pack, cards, attempts)
  const bySense = new Map(cards.map((c) => [c.senseId, c]))
  const beaten = attempts.find((a) => a.phaseId === bossId && a.passed)
  const tryAt = nextTryAt(bossId, attempts, now)
  // Developer mode asks every word of the pack, studied or not.
  const pool = pack.senses.filter((s) => dev || bySense.has(s.id))
  const count = Math.min(PACK_BOSS_QUESTIONS, pool.length)
  const shelf = shelfInfo(pack.shelf)
  const start = async () => {
    setAttemptId(await startAttempt(bossId, count))
    setQuestions(makeBossQuestions(pool, count))
  }

  return (
    <section className="screen">
      <p className="eyebrow">🏪 Lojinha do posto · {shelf.icon} {shelf.name}</p>
      {newLook ? (
        <div className="pack-head">
          <PackCircle packId={pack.id} name={pack.name} look={!owned ? 'shelf' : beaten ? 'beaten' : 'owned'} big />
          <h1>{pack.icon} {pack.name}</h1>
        </div>
      ) : <h1>{pack.icon} {pack.name}</h1>}
      <MoreText className="">{pack.about}</MoreText>

      {!owned ? (
        <div className="card">
          <h2>🛒 Este pacote ainda não é seu</h2>
          <MoreText className="">São {pack.senses.length} palavras de nível A2, com frase de exemplo, pronúncia e tradução. Elas entram na sua repetição espaçada com a etiqueta 🏪 e têm {isMasterPack(pack.id) ? 'a prova de um mestre' : 'um mini-chefão'} que dá {newLook ? 'um selo' : 'um ímã de geladeira'} para o motorhome.</MoreText>
          {message && <p className="shop-message" role="status">{message}</p>}
          <BuyButton label={`Comprar · ${fmt(packPrice(pack))} ⛽`} price={packPrice(pack)} fuel={fuel} free={dev}
            onBuy={async () => {
              const result = await buyPack(pack, dev)
              if (result === 'no-fuel') setMessage('Combustível insuficiente.')
            }} />
          <p className="muted">Você tem ⛽ {fmt(fuel)}.</p>
        </div>
      ) : (
        <>
          <div className="card">
            <h2>📚 Suas palavras do pacote</h2>
            <div className="stat-tiles">
              {ORDER.map((light) => (
                <div key={light} className={`stat-tile state-${light}`}>
                  <span className="stat-number"><span className="stat-icon" aria-hidden="true">{LIGHTS[light].icon}</span> {progress.counts[light]}</span>
                  <span>{LIGHTS[light].label}</span>
                </div>
              ))}
            </div>
            <StackedBar counts={progress.counts} total={progress.total} firm={progress.firm} />
            <p className="muted">{progress.studied} de {progress.total} palavras estudadas · até {packDailyLimit(goal)} novas por dia, depois da Sessão do dia.{' '}
              <InfoIcon>Os pacotes são um estudo extra: depois que você termina a Sessão do dia, liberam até {packDailyLimit(goal)} palavras novas por dia (a cota extra, do tamanho das novas da sua meta, dividida com Coringas, Rádio e Porta-luvas), sem tirar vagas da trilha. As revisões do pacote entram também na Sessão do dia, com 🏪.{' '}Mais no <Link to="/manual?topico=painel-lojinha--0">manual</Link>.</InfoIcon>
            </p>
            <Link className="button primary" to={`/estudar?tipo=pack&pacote=${packSlug(pack)}`}>Estudar o pacote</Link>
            {progress.studied > 0 && (
              <>
                <Link className="button" to={`/estudar?tipo=revisit&pacote=${packSlug(pack)}`}>🏋️ Treinar as palavras</Link>
                <p className="muted">Treino livre, sem gastar a meta do dia.{' '}
                  <InfoIcon>Até {REVISIT_SESSION} palavras já estudadas, as mais fracas primeiro, mesmo sem revisão vencida. Não gasta a meta do dia. Acertar de novo no mesmo dia não mexe na agenda; errar volta o card para 🔴.{' '}Mais no <Link to="/manual?topico=painel-lojinha--1">manual</Link>.</InfoIcon>
                </p>
              </>
            )}
          </div>

          <div className="card">
            <h2>{words.icon} {title}</h2>
            <div className="boss-character">
              {newLook ? <PackBossPortrait packId={pack.id} name={pack.boss.name} icon={pack.boss.icon} beaten={!!beaten} /> : <span className="boss-character-icon" aria-hidden="true">{pack.boss.icon}</span>}
              <div>
                <p className="muted">{words.role}</p>
                <strong>{pack.boss.name}</strong>
                <p>{pack.boss.about}</p>
              </div>
            </div>
            {beaten ? (
              <>
                <p>🥇 {isMasterPack(pack.id) ? `Você foi aprovado por ${pack.boss.name.split(',')[0]}` : 'Você venceu o mini-chefão'} em {beaten.at.toLocaleDateString('pt-BR')} · melhor nota: <strong>{bestPct(bossId, attempts)}%</strong>. Você ganhou o <strong>{prize}</strong>, que está colado no motorhome.</p>
                <p>Se quiser, refaça a prova para melhorar a nota: as refeitas aparecem separadas no Dashboard e não valem prêmio nem espera.</p>
                <ExamGate label="🔁 Refazer a prova" minutes={minutesFor(count)} onStart={start} />
              </>
            ) : (
              <>
                {leftLastTry(bossId, attempts) && <p className="muted">{words.left}</p>}
                <p>{PACK_BOSS_QUESTIONS} perguntas escritas com as palavras do pacote, sem tradução e sem dica. Acerte {passMark(PACK_BOSS_QUESTIONS)} (70%) e ganhe o <strong>{prize}</strong>.</p>
                {dev ? (
                  <button className="primary" onClick={() => void start()}>🛠️ Enfrentar (modo desenvolvedor)</button>
                ) : !progress.bossReady ? (
                  <BossGoals who={words.who} showNow progress={{ goals: progress.goals, seen: progress.seen, learning: progress.counts.learning, learned: progress.counts.learned }} />
                ) : tryAt && tryAt > now ? (
                  <p className="muted">⏳ {words.retry} {timeUntil(tryAt, now)}.</p>
                ) : (
                  <ExamGate label={words.face} minutes={minutesFor(count)} onStart={start} />
                )}
              </>
            )}
          </div>
        </>
      )}

      <details className="card pack-words">
        <summary><strong>Ver as {pack.senses.length} palavras</strong></summary>
        <ul className="favorite-list">
          {pack.senses.map((s) => {
            const card: StudyCard | undefined = bySense.get(s.id)
            // Words not studied yet have no card to open.
            return <FavoriteRow key={s.id} sense={s} accent={accent} light={card && lightOf(card.fsrs)} link={!!card} />
          })}
        </ul>
      </details>

      {owned ? <Link className="button" to="/bagageiro">Voltar ao 🧳 Bagageiro</Link> : <Link className="button" to="/loja">Voltar à lojinha</Link>}
    </section>
  )
}

function PackBossResult({ pack, answers, passed, correct, retake, previousBest, retryNow, onRetry, onBack }: {
  pack: Pack; answers: Answer[]; passed: boolean; correct: number; retake: boolean; previousBest?: number; retryNow: boolean; onRetry: () => void; onBack: () => void
}) {
  const newLook = useNewLook()
  const traveler = useShareTraveler()
  // The day on the stamp's postmark: the moment the result first shows.
  const [today] = useState(() => new Date())
  const portrait = newLook ? packBossPicture(pack.id) : null
  const words = packBossWords(pack.id)
  const missed = answers.filter((a) => a.check === 'wrong')
  if (retake) {
    return (
      <section className="screen">
        <h1 ref={openAtTop}>🔁 Prova refeita</h1>
        <div className="card">
          <p><strong>{correct}</strong> de {answers.length} acertos ({fmtPct(scorePct(correct, answers.length))}).</p>
          <RecordNote previousBest={previousBest} pct={scorePct(correct, answers.length)} />
          <TestPatterns mistakes={missed.map(mistakeOf)} />
          <SaveNudge />
          {missed.length > 0 && (
            <ul className="missed">
              {missed.map((a) => <li key={a.question.sense.id}><strong>{a.question.answer}</strong> <span className="muted">· {a.question.sense.translationPt}</span></li>)}
            </ul>
          )}
          <button className="primary" onClick={onBack}>Voltar ao pacote</button>
        </div>
      </section>
    )
  }
  return (
    <section className="screen">
      <ResultTitle picture={portrait} name={pack.boss.name} beaten={passed}>{passed ? words.won : '💥 Não foi dessa vez'}</ResultTitle>
      <div className="card">
        <p className="muted">{!portrait && `${pack.boss.icon} `}{(passed ? words.wonBy : words.lostTo)(pack.boss.name)}</p>
        <p><strong>{correct}</strong> de {answers.length} acertos ({fmtPct(scorePct(correct, answers.length))}). Precisava de {passMark(answers.length)} (70%).</p>
        <TestPatterns mistakes={missed.map(mistakeOf)} />
        <SaveNudge />
        {passed ? (
          <>
            {newLook ? (
              <div className="stamp-prize">
                <PackStamp packId={pack.id} name={pack.name} icon={pack.icon} date={today} share={stampCardOf(pack, today, traveler)} />
                <span>Você ganhou o <strong>selo {pack.name}</strong>! Ele já está colado no motorhome, ao lado dos cartões-postais.</span>
              </div>
            ) : (
              <div className="magnet magnet-big">
                <span className="magnet-icon" aria-hidden="true">{pack.souvenir.icon}</span>
                <span>Você ganhou o <strong>{pack.souvenir.name}</strong>! Ele já está colado no motorhome, ao lado dos cartões-postais.</span>
              </div>
            )}
          </>
        ) : (
          <>
            <p>{retryNow ? 'Você ainda tem mais uma tentativa agora, com perguntas novas.' : words.wait} As palavras que escaparam já voltaram para a sua revisão:</p>
            <ul className="missed">
              {missed.map((a) => <li key={a.question.sense.id}><strong>{a.question.answer}</strong> <span className="muted">· {a.question.sense.translationPt}</span></li>)}
            </ul>
          </>
        )}
        {retryNow && <button className="button primary" onClick={onRetry}>{words.again}</button>}
        <button className={retryNow ? '' : 'primary'} onClick={onBack}>Voltar ao pacote</button>
        {passed && <Link className="button" to="/mapa" state={{ stamp: pack.id } satisfies RoteiroTarget}>{newLook ? '✉️ Ver nos meus selos' : '🧲 Ver nos meus ímãs'}</Link>}
      </div>
    </section>
  )
}
