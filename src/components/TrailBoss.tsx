import { useLiveQuery } from 'dexie-react-hooks'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { db } from '../db/db.ts'
import { useNewLook } from '../release.ts'
import { isTrailAchievement } from '../game/achievements.ts'
import { fmtPct } from '../game/score.ts'
import { trailBossSummary } from '../game/testStats.ts'
import { BOSS_CAST, bossLine, theBoss, type BossTheme } from '../school/bossCast.ts'
import { trailBossCard } from '../share/cards.ts'
import { TrailConquest } from './Achievement.tsx'
import ImagePopup from './ImagePopup.tsx'
import { trailBossPicture } from './pictures.ts'
import { openAtTop } from './scrollToReveal.ts'
import ShareButton from './ShareButton.tsx'

// The boss of an Autoescola theme on the screen: the card on top of the trail, the page before the
// test, and the title and words of the result. Always in colour, beaten or not.

/** The challenge being faced, as the page, the result and the share picture name it. */
export interface BossChallenge {
  /** "Desafio 4", "Desafio Final". */
  label: string
  title: string
  /** Its place in the trail, which picks the boss's lines. */
  turn?: number
}

const challengeName = (c: BossChallenge) => `${c.label} · ${c.title}`

/** The boss's picture while it is only in developer mode (docs/14), or null. */
const usePicture = (theme: BossTheme) => (useNewLook() ? trailBossPicture(theme) : null)

/** The round portrait; without a drawing yet, the emoji on the theme's colours. */
export function BossFace({ theme }: { theme: BossTheme }) {
  const picture = usePicture(theme)
  const [big, setBig] = useState(false)
  if (!picture) return <span className={`trail-boss-face theme-${theme}`} aria-hidden="true">{BOSS_CAST[theme].icon}</span>
  return (
    <>
      <button type="button" className="round-photo big" style={{ backgroundImage: `url(${picture})` }} aria-label={`Retrato: ${BOSS_CAST[theme].name}`} onClick={() => setBig(true)} />
      {big && <ImagePopup src={picture} onClose={() => setBig(false)} />}
    </>
  )
}

/** Who rules the theme, on top of its trail. */
export function TrailBossCard({ theme }: { theme: BossTheme }) {
  return (
    <div className="card trail-boss-card">
      <BossFace theme={theme} />
      <div>
        <p className="muted">{BOSS_CAST[theme].rules}</p>
        <strong>{BOSS_CAST[theme].name}</strong>
      </div>
    </div>
  )
}

function ShareWin({ theme, challenge, pct }: { theme: BossTheme; challenge: BossChallenge; pct: number }) {
  const picture = usePicture(theme)
  return <ShareButton card={trailBossCard(theme, challengeName(challenge), pct, picture)} label="📤 Compartilhar a vitória" />
}

/** The page before the test. `children` replaces the start button (a test with its own warnings). */
export function TrailBossPage({ theme, eyebrow, challenge, test, note, lessonId, best, back, onStart, children }: {
  theme: BossTheme
  eyebrow: string
  challenge: BossChallenge
  /** "10 perguntas". */
  test: string
  /** One more line about the test. */
  note?: ReactNode
  /** The saved row with the best score (or `best`, when the score lives elsewhere). */
  lessonId?: string
  best?: { pct: number; medal: string; won: boolean }
  back: string | (() => void)
  onStart?: () => void
  children?: ReactNode
}) {
  const picture = usePicture(theme)
  const row = useLiveQuery(async () => (lessonId ? await db.schoolLessons.get(lessonId) : undefined), [lessonId])
  const saved = trailBossSummary(row)
  const score = best ?? (saved && { pct: saved.pct, medal: saved.medal, won: !!row?.passedAt })
  const boss = BOSS_CAST[theme]
  const line = bossLine(theme, 'hello', challenge.turn)
  return (
    <section className="screen trail-boss-page">
      <p className="eyebrow">{eyebrow}</p>
      <div ref={openAtTop} className={`trail-boss-hero theme-${theme}`} style={picture ? { backgroundImage: `url(${picture})` } : undefined}
        role="img" aria-label={`Retrato: ${boss.name}`}>{!picture && <span>{boss.icon}</span>}</div>
      <p className="muted">{boss.rules}</p>
      <h1>{boss.name}</h1>
      {line && <p className="boss-quote">“{line}”</p>}
      <div className="card">
        <dl className="boss-facts">
          <div><dt>{challenge.label}</dt><dd>{challenge.title}</dd></div>
          <div><dt>Prova</dt><dd>{test}</dd></div>
          <div><dt>Para vencer</dt><dd>🥇 70%</dd></div>
          {score && <div><dt>Sua melhor nota</dt><dd>{score.medal} {fmtPct(score.pct)}</dd></div>}
        </dl>
        {note && <p className="muted">{note}</p>}
        {children ?? <button className="button primary" onClick={onStart}>⚔️ {score?.won ? 'Enfrentar de novo' : 'Enfrentar'}</button>}
        {score?.won && <ShareWin theme={theme} challenge={challenge} pct={score.pct} />}
        {typeof back === 'string'
          ? <Link className="button" to={back}>Voltar à trilha</Link>
          : <button className="button" onClick={back}>Voltar</button>}
      </div>
    </section>
  )
}

/** The title of the result, with the boss beside it. */
export function TrailBossTitle({ theme, won }: { theme: BossTheme; won: boolean }) {
  const name = theBoss(theme)
  return (
    <div className="result-title">
      <BossFace theme={theme} />
      <h1 ref={openAtTop}>{won ? `🥇 Você venceu ${name}!` : `${name[0].toUpperCase()}${name.slice(1)} venceu desta vez`}</h1>
    </div>
  )
}

/** What the boss says after the test and, on a win, the picture to share. */
export function TrailBossWords({ theme, won, challenge, pct }: { theme: BossTheme; won: boolean; challenge: BossChallenge; pct: number }) {
  return (
    <>
      <p className="boss-quote">“{bossLine(theme, won ? 'beaten' : 'wins', challenge.turn)}”</p>
      {won && <ShareWin theme={theme} challenge={challenge} pct={pct} />}
      {won && isTrailAchievement(theme) && <TrailConquest id={theme} justNow />}
    </>
  )
}
