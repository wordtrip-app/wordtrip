import AppInvite from '../components/AppInvite.tsx'
import { InfoIcon } from '../components/Info.tsx'
import MoreText from '../components/MoreText.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { db } from '../db/db.ts'
import { COURSE } from '../language.ts'
import { caravanInvite, challengeOf, challengeProgress } from '../duel/caravan.ts'
import { outcomeOf } from '../duel/duel.ts'
import { fmt } from '../game/shop.ts'
import { APP_URL, caravanInviteCard } from '../share/cards.ts'
import ShareButton from '../components/ShareButton.tsx'
import { coverPicture } from '../components/pictures.ts'
import { useShareTraveler } from '../components/shareArt.ts'
import { shareText } from '../share/shareText.ts'

// Caravana: studying with friends. The invite to install the app (open from day one), the invite for a WhatsApp group, the weekly challenge (the same
// for everyone) and duels by link. Everything works offline: what travels is the link and the pictures.

export default function Caravan() {
  const [note, setNote] = useState('')
  const traveler = useShareTraveler()
  const cover = coverPicture('caravan')
  const data = useLiveQuery(async () => {
    const [days, duels, profile] = await Promise.all([db.days.toArray(), db.duels.orderBy('at').reverse().toArray(), db.profile.get('me')])
    const now = new Date()
    const challenge = challengeOf(now)
    return { challenge, progress: challengeProgress(challenge, days, now), duels, name: profile?.name }
  })
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const { challenge, progress, duels, name } = data
  const invite = caravanInvite(APP_URL, name)
  const done = progress >= challenge.goal

  return (
    <section className="screen">
      <p className="eyebrow page-title">🚌 Caravana</p>
      <h1 className="page-title">Viajar junto é melhor <InfoIcon>Para estudar com os amigos: convite para o app, mensagem pronta para montar o grupo, desafio da semana e duelo por link (10 perguntas, só diversão: não mexe nas revisões nem dá km).</InfoIcon></h1>
      <MoreText className="">Chame os amigos que também estão aprendendo {COURSE.name} para uma caravana: um grupo no WhatsApp onde cada um posta o seu progresso, cumpre o desafio da semana e manda duelos por link.</MoreText>

      <AppInvite />

      <div className="card">
        <h2>🏁 Desafio da semana</h2>
        <p><strong>{challenge.text}</strong></p>
        <div className="progress" aria-hidden="true"><div style={{ width: `${Math.min(100, Math.round((progress / challenge.goal) * 100))}%` }} /></div>
        <p className="muted">{done ? '✔ Desafio cumprido! Poste o resumo da semana no grupo.' : `Agora: ${fmt(progress)} de ${fmt(challenge.goal)}. O desafio vale de segunda a domingo e é o mesmo para todo mundo.`}</p>
        <Link className="button" to="/painel">📤 Resumo da semana (no Dashboard)</Link>
      </div>

      <div className="card">
        <h2>⚔️ Duelo por link</h2>
        <MoreText className="">Responda a 10 perguntas e mande o link com o seu placar. Quem abrir responde às mesmas perguntas e devolve o resultado.</MoreText>
        <Link className="button primary" to="/duelo/novo">Desafiar um amigo</Link>
        {duels.length > 0 && (
          <>
            <h3>Seus duelos</h3>
            <ul className="duel-history">
              {duels.slice(0, 10).map((d) => (
                <li key={d.id}>
                  {d.role === 'sent' ? (
                    <span>📤 Desafio enviado · você fez <strong>{d.mine} de {d.total}</strong></span>
                  ) : (
                    <span>{{ win: '🏆', loss: '⚔️', tie: '🤝' }[outcomeOf(d.mine, d.theirs ?? 0)]} Você <strong>{d.mine} × {d.theirs}</strong> {d.opponent}</span>
                  )}
                  <span className="muted">{d.at.toLocaleDateString('pt-BR')}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <div className="card">
        <h2>📣 Monte sua caravana</h2>
        <p>Uma mensagem pronta para criar o grupo, com o link do app e as regras da caravana:</p>
        <pre className="invite-preview">{invite}</pre>
        {traveler && cover
          ? <ShareButton card={{ ...caravanInviteCard(invite), art: { kind: 'caravan', cover, traveler } }} label="📤 Convidar para o grupo" />
          : <button className="primary" onClick={() => void shareText(invite).then(setNote)}>📤 Convidar para o grupo</button>}
        {note && <p className="muted">{note}</p>}
      </div>
    </section>
  )
}
