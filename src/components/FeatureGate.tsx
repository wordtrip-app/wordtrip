import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { citiesUntil, FEATURES, featureStatus, milestoneText, type FeatureId } from '../game/features.ts'
import { BLOCK_TITLE, blockOf } from '../game/practice.ts'
import { PEEKS } from '../game/peek.ts'
import { useTripState } from '../game/useTrip.ts'
import { useAllPartsOpen } from '../devSim.ts'

// Wraps the screen of a panel feature: until its milestone, the 🔒 button (or a link straight to
// it) opens a peek instead of the screen: what it does, a small sample and what opens it.
// `openPart` is a piece that works from day one (the app invite in the Caravana): it shows above
// the lock, and the lock then speaks of "the rest".

export default function FeatureGate({ id, children, openPart }: { id: FeatureId; children: ReactNode; openPart?: ReactNode }) {
  const state = useTripState()
  const allOpen = useAllPartsOpen()
  if (!state) return null
  const feature = FEATURES.find((f) => f.id === id)!
  if (featureStatus(feature, state.trip, allOpen) === 'open') return <>{children}</>
  const block = blockOf(id)
  const peek = PEEKS[id]
  const left = citiesUntil(feature.opens, state.trip, state.homeCity)
  return (
    <section className="screen">
      <div>
        {block && <p className="eyebrow">{BLOCK_TITLE[block]}</p>}
        <h1>{feature.icon} {feature.name}</h1>
      </div>
      {openPart}
      <div className="lock-bar">
        🔒 {openPart ? `O resto da ${feature.name} abre` : 'Abre'} ao {milestoneText(feature.opens, state.homeCity)}
        {left.length > 0 && <small>{citiesLeftText(left)}</small>}
      </div>
      <div className="card">
        <h2>{openPart ? 'O que mais tem aqui' : 'O que tem aqui'}</h2>
        {peek ? <ul className="peek-list">{peek.does.map((line) => <li key={line}>{line}</li>)}</ul> : <p>{feature.about}</p>}
      </div>
      {peek && (
        <div className="card">
          <h2>Uma espiada</h2>
          <div className="peek-sample">
            {peek.sample.map((line) => <p key={line}>{highlight(line)}</p>)}
          </div>
        </div>
      )}
      <Link className="button primary" to="/mapa">🗺️ Ver no mapa</Link>
      <Link className="button" to="/">Voltar ao início</Link>
    </section>
  )
}

/** "Falta 1 cidade: Foz." / "Faltam 2 cidades: Balneário e Foz." / "Faltam 12 cidades." */
function citiesLeftText(names: string[]): string {
  if (names.length === 1) return `Falta 1 cidade: ${names[0]}.`
  if (names.length <= 3) return `Faltam ${names.length} cidades: ${names.slice(0, -1).join(', ')} e ${names.at(-1)}.`
  return `Faltam ${names.length} cidades.`
}

/** Words between *asterisks* come out highlighted. */
function highlight(line: string): ReactNode[] {
  return line.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))
}
