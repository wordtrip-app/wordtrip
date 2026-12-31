import { fmtPct, roundScore } from '../game/score.ts'
import { openAtTop } from '../components/scrollToReveal.ts'
import MoreText from '../components/MoreText.tsx'
import { InfoIcon } from '../components/Info.tsx'
import Recommend from '../components/Recommend.tsx'
import { useExamGuard } from '../game/examGuard.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { useActiveTime } from '../study/activeTime.ts'
import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useSearchParams } from 'react-router-dom'
import DictationRound, { NotEnough } from '../components/DictationRound.tsx'
import { db } from '../db/db.ts'
import { useDevTools } from '../dev.ts'
import { DICTATION_ROUND, type DictationCheck, type DictationItem } from '../dictation/dictation.ts'
import { dictationOpen, packBest, saveStageBoss, stageTrained, studiedPool } from '../dictation/store.ts'
import { dictationPacks, dictationPackSlug, masteredCount, packRound } from '../dictation/packs.ts'
import { BOSS_AFTER, BOSS_PASS, BOSS_ROUND, bossAccuracy, FREE_MODES, freeModeOpen, STAGES, stageBeaten, stageOnTime, stageOpen, stageLessonId, stageRound, TRAIN_ROUND, type DictationStage } from '../dictation/trail.ts'
import { SENTENCE_TYPES } from '../dictation/freeRound.ts'
import { milestoneText } from '../game/features.ts'
import { ownsPack } from '../game/shop.ts'
import { useTripState } from '../game/useTrip.ts'
import { trailBossSummary } from '../game/testStats.ts'
import ChallengeHead from '../components/ChallengeHead.tsx'
import { TrailConquest } from '../components/Achievement.tsx'
import { TrailBossCard, TrailBossPage, TrailBossTitle, TrailBossWords, type BossChallenge } from '../components/TrailBoss.tsx'
import { BOSS_CAST, theBoss } from '../school/bossCast.ts'
import { useScrollToNextChallenge } from '../components/useScrollToNextChallenge.ts'
import MotorhomeIcon from '../components/MotorhomeIcon.tsx'

// 🎧 Ditado: a trail of eight stages with mini bosses that follows the trip (like the IPA trail),
// a button to its free practice (its own page, DictationFree.tsx) and the themed dictation packs
// bought at the shop (?pacote=airport).
// URLs: /ditado (the trail) · ?etapa=short (training) · ?etapa=short&modo=chefao (mini boss) ·
// ?pacote=airport. The old ?livre=… links now open /ditado/livre.

/** Fewer sentences than this and a round is not worth it yet. */
const MIN_ROUND = 4
const BOSS_NAME = BOSS_CAST.dictation.name

export default function Dictation() {
  useScrollToNextChallenge()
  // Practice time counts for the day's streak (10 minutes make the day).
  useActiveTime(true)
  const [params] = useSearchParams()
  const location = useLocation()
  const pack = dictationPacks.find((p) => dictationPackSlug(p) === params.get('pacote'))
  const stage = STAGES.find((s) => s.id === params.get('etapa'))
  // A new URL starts a new round.
  if (pack) return <PackDictation key={location.search} slug={dictationPackSlug(pack)} />
  if (stage) return <StageRun key={location.search} stage={stage} boss={params.get('modo') === 'chefao'} />
  const free = params.get('livre')
  if (free) return <Navigate replace to={free === 'erradas' ? '/ditado/livre?erradas=1' : params.get('tema') ? `/ditado/livre?tema=${params.get('tema')}` : '/ditado/livre'} />
  return <Trail />
}

/** The trail page: the button to the free practice, then the eight stages. */
function Trail() {
  const dev = useDevTools()
  const tripInfo = useTripState()
  const lessons = useLiveQuery(() => db.schoolLessons.toArray())
  const [trained, setTrained] = useState<Map<string, number>>(new Map())
  useEffect(() => { void stageTrained().then(setTrained) }, [])
  if (!tripInfo || !lessons) return <section className="screen"><p className="muted">Carregando a trilha…</p></section>
  const isOpen = (i: number) => dev || stageOpen(i, lessons)
  const early = (i: number) => !dev && !stageOnTime(i, tripInfo.trip)
  const beaten = (id: string) => stageBeaten(id, lessons)
  const opensAt = (s: DictationStage) => milestoneText(s.opens, tripInfo.homeCity)

  return (
    <section className="screen">
      <p className="eyebrow page-title">🎧 Ditado</p>
      <h1 className="page-title">Trilha do ditado <InfoIcon>Ouça a frase (normal ou 🐢) e escreva inteira; maiúsculas e pontuação não contam. A correção mostra palavra por palavra o que ficou certo, quase, errado ou faltou. São 8 desafios, cada um com um teste de 8 frases da Madame Gramofone, e o treino livre abre com eles.</InfoIcon></h1>
      <MoreText>O app lê a frase e você escreve tudo. São {STAGES.length} desafios, das frases curtas a duas frases seguidas, e cada um termina com a {BOSS_NAME}. A trilha acompanha a viagem: as frases saem só das palavras que você já estudou.</MoreText>
      {dev || freeModeOpen('mixed', lessons)
        ? <Link className="button free-mode" to="/ditado/livre"><strong>🎧 Treino livre</strong><small>Monte o seu ditado com filtros, como nas Revisões.</small></Link>
        : <span className="button disabled feature-locked free-mode"><strong>🔒 Treino livre</strong><small>Abre ao vencer o Desafio 1 ({STAGES[0].name}).</small></span>}
      <TrailBossCard theme="dictation" />
      <TrailConquest id="dictation" />
      {STAGES.map((s, i) => {
        const open = isOpen(i)
        const won = beaten(s.id)
        const done = trained.get(s.id) ?? 0
        return (
          <details key={s.id} className={`card ipa-stage ${open ? '' : 'locked'}`} open={open && !won} data-next-challenge={(open && !won) || undefined}>
            <summary>
              {(() => {
                const boss = trailBossSummary(lessons.find((l) => l.id === stageLessonId(s.id)))
                return <ChallengeHead icon={s.icon} label={`Desafio ${i + 1}`} medal={open ? boss?.medal : '🔒'} title={s.name}
                  detail={boss?.detail ?? (open ? `${Math.min(done, BOSS_AFTER)} de ${BOSS_AFTER} frases treinadas` : `abre ao vencer o Desafio ${i}`)} />
              })()}
            </summary>
            <p>{s.about}</p>
            {!open && <p className="muted">🔒 Abre quando você vencer o desafio {i}.</p>}
            {open && !won && early(i) && <Recommend when={opensAt(s)} why="As frases ficam mais variadas quando você já estudou as palavras até lá; antes disso, a rodada pode vir curta." />}
            {open && (
              <div className="stage-actions">
                <Link className="button" to={`/ditado?etapa=${s.id}`}>✍️ Treinar ({TRAIN_ROUND} frases)</Link>
                {done >= BOSS_AFTER || won || dev
                  ? <Link className="button primary" to={`/ditado?etapa=${s.id}&modo=chefao`}>⚔️ {won ? 'Enfrentar de novo' : `Enfrentar ${theBoss('dictation')}`}</Link>
                  : <p className="muted">⚔️ A {BOSS_NAME} aparece depois de {BOSS_AFTER} frases treinadas neste desafio.</p>}
              </div>
            )}
          </details>
        )
      })}
      <Link className="button" to="/">Voltar ao início</Link>
    </section>
  )
}

/** What a stage's mini boss opens in the free practice: the page, a filter, its type of sentence. */
function freeOpened(stage: DictationStage): string[] {
  const out = FREE_MODES.filter((m) => m.afterStage === stage.id).map((m) => m.id === 'mixed' ? `Abriu o ${m.icon} ${m.name}` : `Abriu no treino livre: ${m.icon} ${m.name}`)
  const type = SENTENCE_TYPES.find((t) => t.id === stage.id)
  if (type) out.push(`Abriu no treino livre o tipo de frase ${type.icon} ${type.name}`)
  return out
}

/** A training round or the mini boss of a trail stage. */
function StageRun({ stage, boss }: { stage: DictationStage; boss: boolean }) {
  const index = STAGES.indexOf(stage)
  const [items, setItems] = useState<DictationItem[] | null>(null)
  const [end, setEnd] = useState<{ checks: DictationCheck[]; xp: number; won?: boolean; bossReady?: boolean } | null>(null)
  // A boss waits on its own page until the learner starts the test.
  const [started, setStarted] = useState(!boss)
  useExamGuard(boss && started && items !== null && items.length >= MIN_ROUND && end === null, true)
  const again = () => { setEnd(null); setItems(null); setRound((r) => r + 1) }
  const challenge: BossChallenge = { label: `Desafio ${index + 1}`, title: stage.name, turn: index }
  const [round, setRound] = useState(0)
  useEffect(() => { void studiedPool().then((pool) => setItems(stageRound(stage, pool, boss ? BOSS_ROUND : TRAIN_ROUND))) }, [stage, boss, round])
  const name = `Desafio ${index + 1} · ${stage.name}`
  if (!items) return <section className="screen"><p className="muted">Preparando o ditado…</p></section>
  if (items.length < MIN_ROUND)
    return <NotEnough text={`Ainda há poucas frases das palavras que você estudou para o desafio "${stage.name}". Estude mais um pouco na viagem e volte aqui.`} />
  if (!started)
    return <TrailBossPage theme="dictation" eyebrow="🎧 Trilha do ditado" challenge={challenge} test={`${items.length} frases`} note="Para vencer, 70% das palavras certas." lessonId={stageLessonId(stage.id)} back="/ditado" onStart={() => setStarted(true)} />
  if (end) {
    const accuracy = bossAccuracy(end.checks)
    const next = STAGES[index + 1]
    return (
      <section className="screen">
        <p className="eyebrow">{stage.icon} {name}</p>
        {boss ? <TrailBossTitle theme="dictation" won={!!end.won} /> : <h1 ref={openAtTop}>Treino concluído! 🎧</h1>}
        <div className="card">
          <p><strong>{fmtPct(roundScore(accuracy * 100))}</strong> das palavras certas em {end.checks.length} frases{boss ? ` (para vencer: ${Math.round(BOSS_PASS * 100)}%)` : ''}.</p>
          <p><strong>+{end.xp} km</strong> rodados <MotorhomeIcon /></p>
          {boss && <TrailBossWords theme="dictation" won={!!end.won} challenge={challenge} pct={roundScore(accuracy * 100)} />}
          {boss && end.won && next && <p>O próximo desafio, <strong>{next.icon} {next.name}</strong>, abre assim que a viagem chegar lá.</p>}
          {boss && end.won && freeOpened(stage).map((what) => <p key={what}>🆕 {what}.</p>)}
          {boss && !end.won && <button className="button primary" onClick={again}>⚔️ Tentar de novo</button>}
          {boss && !end.won && <Link className="button" to={`/ditado?etapa=${stage.id}`}>✍️ Treinar {TRAIN_ROUND} frases</Link>}
          {!boss && (end.bossReady
            ? <Link className="button primary" to={`/ditado?etapa=${stage.id}&modo=chefao`}>⚔️ Enfrentar {theBoss('dictation')}</Link>
            : <p className="muted">⚔️ A {BOSS_NAME} aparece depois de {BOSS_AFTER} frases treinadas neste desafio.</p>)}
          {!boss && <button className={`button ${end.bossReady ? '' : 'primary'}`} onClick={again}>✍️ Treinar de novo</button>}
          <Link className={`button ${boss && end.won ? 'primary' : ''}`} to="/ditado">Voltar à trilha</Link>
        </div>
      </section>
    )
  }
  return (
    <DictationRound key={round} items={items} stage={stage} boss={boss} eyebrow={`${boss ? '⚔️' : stage.icon} ${name}`}
      onEnd={(checks, xp) => {
        if (!boss) return void stageTrained().then((t) => setEnd({ checks, xp, bossReady: (t.get(stage.id) ?? 0) >= BOSS_AFTER }))
        void saveStageBoss(stage.id, bossAccuracy(checks), checks.reduce((s, c) => s + c.total, 0)).then((won) => setEnd({ checks, xp, won }))
      }} />
  )
}

/** A themed dictation pack bought at the shop. */
function PackDictation({ slug }: { slug: string }) {
  const dev = useDevTools()
  const pack = dictationPacks.find((p) => dictationPackSlug(p) === slug)!
  const [mastered, setMastered] = useState<number | null>(null)
  const [items, setItems] = useState<DictationItem[] | null>(null)
  const [open, setOpen] = useState(true)
  const [end, setEnd] = useState<{ xp: number } | null>(null)
  const [round, setRound] = useState(0)

  useEffect(() => {
    void (async () => {
      const owned = ownsPack(pack.id, await db.purchases.toArray())
      setOpen((await dictationOpen() && owned) || dev)
      const best = await packBest(pack.id)
      setMastered(masteredCount(pack, best))
      setItems(packRound(pack, best, DICTATION_ROUND))
    })()
  }, [dev, pack, round])

  if (!open)
    return (
      <section className="screen">
        <h1>🎧 Ditado</h1>
        <div className="card">
          <p>Este pacote de ditado está na lojinha do posto. Ele abre quando você chegar ao fim do trecho A2.</p>
          <Link className="button" to="/loja">Ir para a lojinha</Link>
          <Link className="button primary" to="/">Voltar ao início</Link>
        </div>
      </section>
    )
  if (!items) return <section className="screen"><p className="muted">Preparando o ditado…</p></section>
  if (end)
    return (
      <section className="screen">
        <h1>Ditado concluído! 🎧</h1>
        <div className="card">
          <p><strong>{items.length}</strong> frases escritas</p>
          {mastered !== null && <p>{pack.icon} {pack.name}: frases dominadas antes desta rodada: <strong>{mastered} de {pack.sentences.length}</strong> (90% das palavras certas ou mais).</p>}
          <p><strong>+{end.xp} km</strong> rodados <MotorhomeIcon /></p>
          <button className="button primary" onClick={() => { setEnd(null); setItems(null); setRound((r) => r + 1) }}>Mais um ditado</button>
          <Link className="button" to="/loja">Voltar à lojinha</Link>
        </div>
      </section>
    )
  return <DictationRound key={round} items={items} eyebrow={`${pack.icon} Ditado · ${pack.name}`} onEnd={(_, xp) => setEnd({ xp })} />
}
