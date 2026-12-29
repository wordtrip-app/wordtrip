import { fmtPct } from '../game/score.ts'
import MoreText from '../components/MoreText.tsx'
import BossGoals from '../components/BossGoals.tsx'
import ImagePopup from '../components/ImagePopup.tsx'
import { bossPicture, cityPicture } from '../components/pictures.ts'
import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link, useParams } from 'react-router-dom'
import { db, getSettings } from '../db/db.ts'
import { phases } from '../content/index.ts'
import { STORIES } from '../content/stories.ts'
import { routeCities } from '../game/route.ts'
import { routeProgress } from '../game/progress.ts'
import { nextTryAt } from '../game/boss.ts'
import { bestPct } from '../game/testStats.ts'
import { timeUntil } from '../study/when.ts'
import { REVISIT_SESSION } from '../study/session.ts'
import { useDevMode } from '../dev.ts'

/**
 * A city's own page: "🏙️ Visitar a cidade" while it is open for study (the current one, or ahead of
 * the motorhome) and "🗺️ Revisitar a cidade" after its boss is beaten. First the words already
 * studied, then the boss: its portrait (grey until beaten), what still opens it, or the retake.
 */
export default function Revisit() {
  const { phaseId } = useParams()
  const data = useLiveQuery(async () => {
    const [cards, bosses, profile, settings] = await Promise.all([db.cards.toArray(), db.bossAttempts.toArray(), db.profile.get('me'), getSettings()])
    const route = routeCities(profile?.homeCity)
    return { bosses, progress: routeProgress(route, phases, cards, bosses, profile?.level, settings.openedBosses), now: new Date() }
  })
  const [big, setBig] = useState<{ src: string; grey: boolean } | null>(null)
  // The pictures stay in developer mode until the illustrated map is released.
  const dev = useDevMode()
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const p = data.progress.find((x) => x.city.phaseId === phaseId)
  if (!p || p.status === 'ahead') return <section className="screen"><p className="muted">Cidade não encontrada.</p><Link className="button" to="/mapa">Voltar ao roteiro</Link></section>
  const { city, status } = p
  const done = status === 'done'
  const story = STORIES[city.phaseId]
  const best = done ? bestPct(city.phaseId, data.bosses) : undefined
  const studied = p.discovering + p.learning + p.learned
  const reached = (status === 'current' && !p.blockedBy) || status === 'pending' || status === 'open' || status === 'released'
  const tryAt = reached && p.bossReady ? nextTryAt(city.phaseId, data.bosses, data.now) : null
  const photo = dev ? cityPicture(city.number) : null
  const face = dev ? bossPicture(city.number) : null
  return (
    <section className="screen">
      <p className="eyebrow">{done ? '🗺️ Revisitar a cidade' : '🏙️ Visitar a cidade'}</p>
      <div className="city-hero">
        {photo
          ? <button type="button" className="round-photo big" style={{ backgroundImage: `url(${photo})` }} aria-label={`Cartão-postal de ${city.name}`} onClick={() => setBig({ src: photo, grey: false })} />
          : null}
        <h1>{photo ? `${city.number} · ${city.name}` : `${city.icon} ${city.name}`}</h1>
      </div>
      <div className="card">
        <h2>📚 Treinar as palavras de {city.name}</h2>
        <MoreText className="">Até {REVISIT_SESSION} palavras da cidade que você já estudou, primeiro as que estão mais perto de serem esquecidas. Vale como uma revisão normal: rende km, muda a cor do semáforo e, se errar, a palavra volta para a fila de revisão calculada pelo app.</MoreText>
        {studied > 0
          ? <Link className="button primary" to={`/estudar?tipo=revisit&cidade=${city.phaseId}`}>Treinar as palavras</Link>
          : <p className="muted">Você ainda não estudou palavras daqui: elas chegam na Sessão do dia.</p>}
      </div>
      <div className="card">
        <h2>{done ? '🏆 Refazer a prova do chefão' : `⚔️ Chefão de ${city.name}`}</h2>
        {story && (
          <div className="boss-row">
            {face && <button type="button" className={`round-photo ${done ? '' : 'grey'}`} style={{ backgroundImage: `url(${face})` }} aria-label={`Retrato de ${story.boss.name}`} onClick={() => setBig({ src: face, grey: !done })} />}
            <div><strong>{story.boss.name}</strong><p className="muted">{story.boss.about}</p></div>
          </div>
        )}
        {done ? (
          <>
            <MoreText className="">A prova do chefão com perguntas novas, para ver como você está. As refeitas aparecem separadas no Dashboard e não valem prêmio nem espera.</MoreText>
            {best !== undefined && <p>Seu melhor aproveitamento nesta prova: <strong>{fmtPct(best)}</strong></p>}
            <Link className="button" to={`/chefao/${city.phaseId}`}>🔁 Refazer a prova do chefão</Link>
          </>
        ) : p.blockedBy ? (
          <p className="muted">🚧 O chefão daqui espera a prata em <Link to={`/chefao/${p.blockedBy.phaseId}`}>{p.blockedBy.name}</Link>.</p>
        ) : !reached ? (
          <p className="muted">⏳ Os chefões seguem em ordem: este abre depois que o motorhome chegar aqui.</p>
        ) : !p.bossReady ? (
          <BossGoals progress={p} showNow />
        ) : tryAt && tryAt > data.now ? (
          <p className="trail-boss">⏳ Revanche contra o chefão {timeUntil(tryAt, data.now)}.</p>
        ) : (
          <Link className="button primary" to={`/chefao/${city.phaseId}`}>{status === 'pending' ? '⚔️ Refazer o chefão' : '⚔️ Enfrentar o chefão'}</Link>
        )}
      </div>
      <Link className="button" to="/mapa" state={{ city: city.phaseId }}>Voltar ao roteiro</Link>
      {big && <ImagePopup src={big.src} grey={big.grey} onClose={() => setBig(null)} />}
    </section>
  )
}
