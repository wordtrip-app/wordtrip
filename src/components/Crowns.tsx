import { GUESS_GAME } from '../language.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import { packs, releasedPacks } from '../content/index.ts'
import { releasedShopDecks, SHOP_DECKS } from '../content/en/whoami/shop.ts'
import { useDevMode } from '../dev.ts'
import { db, getSettings } from '../db/db.ts'
import { completion, completionPct, crownTests, platinumGroups, platinumScore, type BlockCompletion, type CrownTest } from '../game/crowns.ts'
import { otherTripRoute, routeCities } from '../game/route.ts'
import { asOtherTrip, otherTripAttempts } from '../game/trips.ts'
import type { City } from '../content/types.ts'
import type { BossAttempt } from '../db/db.ts'
import Fold from './Fold.tsx'

// The last two crowns, in the Dashboard between 📝 Provas and the reports: 💎 Platina (gold in
// every test of the base game) and 💯 Zerar o app (100% in every test of the app). Once won, each
// is saved with its date and never lost, even when new tests arrive. Rules in src/game/crowns.ts.

const date = (d: Date) => d.toLocaleDateString('pt-BR')

export default function Crowns() {
  // Developer mode counts everything it shows, the packs and decks still being prepared included.
  const dev = useDevMode()
  const data = useLiveQuery(async () => {
    const [attempts, lessons, profile, settings] = await Promise.all([db.bossAttempts.toArray(), db.schoolLessons.toArray(), db.profile.get('me'), getSettings()])
    const testsOf = (route: City[], tripAttempts: BossAttempt[]) =>
      crownTests({ route, attempts: tripAttempts, lessons, packs: dev ? packs : releasedPacks, shopDecks: dev ? SHOP_DECKS : releasedShopDecks })
    // One complete trip is enough: with two (English), the one with more golds counts.
    const golds = (tests: CrownTest[]) => tests.filter((t) => t.block === 'trip' && t.gold).length
    const here = testsOf(routeCities(profile?.homeCity), attempts)
    const there = otherTripAttempts(attempts).length ? asOtherTrip(attempts) : null
    const other = there && testsOf(otherTripRoute(profile?.homeCity), there)
    const useOther = other !== null && golds(other) > golds(here)
    const tests = useOther ? other : here
    const groups = platinumGroups(tests, useOther ? there! : attempts)
    return { groups, platinum: platinumScore(groups), done: completion(tests), settings }
  }, [dev])
  const platinumNow = !!data?.platinum.won && !data.settings.platinumAt
  const legendNow = !!data && data.done.share >= 1 && !data.settings.legendAt
  useEffect(() => {
    if (!platinumNow && !legendNow) return
    void (async () => {
      const settings = await getSettings()
      const now = new Date()
      await db.settings.put({ ...settings, ...(platinumNow && !settings.platinumAt ? { platinumAt: now } : {}), ...(legendNow && !settings.legendAt ? { legendAt: now } : {}) })
    })()
  }, [platinumNow, legendNow])
  if (!data) return null
  const { groups, platinum, done, settings } = data
  const pct = completionPct(done.share)
  const platinumPct = platinum.total ? Math.floor((platinum.gold / platinum.total) * 100) : 0

  return (
    <>
      <Fold title={<>💎 Platina <span className="muted crown-summary">· {settings.platinumAt ? 'conquistada' : `${platinum.gold} de ${platinum.total} ouros`}</span></>}
        info={`Ouro (70% ou mais) em todas as provas: chefões das cidades, Aduanas, Chefão Final, chefões da Autoescola (CNH e trilhas), baralhos do ${GUESS_GAME} e mini chefões da lojinha (todos os publicados, comprados ou não). Oficina, Zé Ferrugem e Rádio não contam. Conquistada, a Platina não se perde, mesmo quando entra prova nova.`}>
        <p>Ouro em todas as provas da viagem e da Autoescola.</p>
        <p className="crown-total"><strong>{platinum.gold} de {platinum.total}</strong><span className="muted">{platinumPct}%</span></p>
        <div className="crown-bar"><div style={{ width: `${platinumPct}%` }} /></div>
        <ul className="crown-groups">
          {groups.map((g) => g.parts ? (
            <li key={g.id} className="crown-parts">
              <details>
                <summary><span>{g.icon} {g.name} <span className="muted crown-small">▾</span></span><span>{g.gold} de {g.total}</span></summary>
                <ul>{g.parts.map((p) => <li key={p.name}><span>{p.name}</span><span>{p.gold} de {p.total}</span></li>)}</ul>
              </details>
            </li>
          ) : <li key={g.id}><span>{g.icon} {g.name}</span><span>{g.gold} de {g.total}</span></li>)}
        </ul>
        {settings.platinumAt && (
          <p className="magnet magnet-big"><span className="magnet-icon" aria-hidden="true">💎</span><span><strong>Platina conquistada!</strong><br /><span className="muted">em {date(settings.platinumAt)}</span></span></p>
        )}
      </Fold>
      <Fold title={<>💯 Zerar o app <span className="muted crown-summary">· {pct}%</span></>}
        info="100% em todas as provas do app, valendo a melhor nota de cada uma. Dentro de cada bloco, cada prova pesa pelo número de perguntas; os blocos valem 60% (Viagem), 25% (Autoescola e trilhas) e 15% (Lojinha). Pacote não comprado e cidade pulada pelo nivelamento contam 0% até você fazer a prova. Chegando a 100%, você ganha o título 🌟 Lenda da Estrada, que fica mesmo se entrar prova nova.">
        <p>100% em todas as provas do app. Vale a melhor nota de cada uma.</p>
        <p className="crown-total"><strong>{pct}%</strong><span className="muted">até 🌟 Lenda da Estrada</span></p>
        <div className="crown-bar"><div style={{ width: `${pct}%` }} /></div>
        <p className="muted crown-small">Toque num bloco para ver as provas que estão mais perto dos 100%.</p>
        {done.blocks.map((b) => <Block key={b.id} block={b} />)}
        {settings.legendAt && (
          <p className="magnet magnet-big"><span className="magnet-icon" aria-hidden="true">🌟</span><span><strong>Lenda da Estrada</strong><br /><span className="muted">100% em tudo, desde {date(settings.legendAt)}. O título fica mesmo se entrar prova nova.</span></span></p>
        )}
      </Fold>
    </>
  )
}

function Block({ block }: { block: BlockCompletion }) {
  const [open, setOpen] = useState(false)
  const pct = completionPct(block.share)
  return (
    <button className="crown-block" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
      <span className="crown-block-head"><span>{block.icon} {block.name} <span className="muted crown-small">(vale {Math.round(block.weight * 100)}%)</span></span><strong>{pct}%</strong></span>
      <span className="crown-bar thin"><span style={{ width: `${pct}%` }} /></span>
      <span className="muted crown-small">{block.about}</span>
      {open && (block.closest.length
        ? <span className="crown-closest"><strong>Mais perto dos 100%:</strong> {block.closest.map((t) => `${t.name} · ${completionPct(t.best)}%`).join(' · ')}</span>
        : <span className="crown-closest">{block.share >= 1 ? 'Tudo em 100% neste bloco! 🎉' : 'Nenhuma prova deste bloco feita ainda: a primeira já faz a barra andar.'}</span>)}
    </button>
  )
}
