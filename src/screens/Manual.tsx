import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import HowItWorks from '../components/HowItWorks.tsx'
import TrafficLight from '../components/TrafficLight.tsx'
import { LEGS } from '../content/legs.ts'
import { MANUAL, manualEntries, sectionId, SUMMARY_ID, topicId, type ManualTopic } from '../manual/topics.ts'
import { MIN_QUERY_LENGTH, searchManual } from '../manual/search.ts'
import { MotorhomeText } from '../components/MotorhomeIcon.tsx'

// The instruction manual: groups of short topics, all closed on arrival, with a search on top
// that lists every topic holding the typed words and opens the one you tap.

/**
 * An id plus the folds around it, so opening a topic also opens its group, and opening a
 * sub-topic ("progresso-dashboard--2") also opens its topic and group.
 */
function withGroup(id: string): Set<string> {
  const group = MANUAL.find((g) => id.startsWith(`${g.id}-`))
  const topic = id.includes('--') ? id.slice(0, id.indexOf('--')) : null
  return new Set([id, ...(topic ? [topic] : []), ...(group ? [group.id] : [])])
}

export default function Manual() {
  const entries = useMemo(() => manualEntries(), [])
  const [query, setQuery] = useState('')
  // A link from another screen opens one topic: /manual?topico=cards-sessao.
  const [params] = useSearchParams()
  const linked = params.get('topico')
  const [open, setOpen] = useState<Set<string>>(() => (linked ? withGroup(linked) : new Set()))
  const hits = searchManual(entries, query)

  const toggle = (id: string, isOpen: boolean) => setOpen((prev) => {
    if (prev.has(id) === isOpen) return prev
    const next = new Set(prev)
    if (isOpen) next.add(id)
    else next.delete(id)
    return next
  })

  const go = (id: string) => {
    setOpen((prev) => new Set([...prev, ...withGroup(id)]))
    // Scroll once the opened topic is on the screen.
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  useEffect(() => {
    if (linked) requestAnimationFrame(() => document.getElementById(linked)?.scrollIntoView({ block: 'start' }))
  }, [linked])

  const section = (id: string, title: string, body: ReactNode, className?: string) => (
    <details key={id} id={id} className={className} open={open.has(id)} onToggle={(e) => toggle(id, e.currentTarget.open)}>
      <summary><MotorhomeText text={title} /></summary>
      {body}
    </details>
  )

  return (
    <section className="screen">
      <h1>📘 Como funciona o WordTrip</h1>
      <div className="card manual-search search">
        <p className="muted">Toque num assunto para abrir, ou busque uma palavra.</p>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar no manual (ex.: chefão)"
          aria-label="Buscar no manual"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
        />
        {query.trim().length >= MIN_QUERY_LENGTH && (
          hits.length === 0
            ? <p className="muted">Nada encontrado. Tente outra palavra.</p>
            : (
              <ul className="manual-hits">
                {hits.map((hit) => (
                  <li key={hit.id}>
                    <button type="button" className="link" onClick={() => go(hit.id)}>{hit.path.join(' › ')}</button>
                    <p className="muted">{hit.snippet}</p>
                  </li>
                ))}
              </ul>
            )
        )}
      </div>
      <div className="card manual">
        {section(SUMMARY_ID, '📌 Em resumo', <HowItWorks />)}
        {MANUAL.map((group) => section(group.id, group.title, (
          <div className="manual-group">
            {group.topics.map((topic) => {
              const id = topicId(group, topic)
              const subs = topic.sections?.map((sub, i) => section(sectionId(id, i), sub.title, <Bullets list={sub.bullets} />, 'manual-sub'))
              return section(id, topic.title, <TopicBody topic={topic} sections={subs} />)
            })}
          </div>
        )))}
      </div>
      <div className="row">
        <Link className="button" to="/dicas">🧭 Como estudar melhor</Link>
        <Link className="button" to="/">Voltar ao início</Link>
      </div>
    </section>
  )
}

/** Turns the **bold** marks of a bullet into <strong>. */
function Rich({ text }: { text: string }) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>))
}

function Bullets({ list }: { list: string[] }) {
  return <ul>{list.map((b) => <li key={b}><Rich text={b} /></li>)}</ul>
}

function TopicBody({ topic, sections }: { topic: ManualTopic; sections?: ReactNode[] }) {
  return (
    <>
      {topic.intro && <p><Rich text={topic.intro} /></p>}
      {topic.widget === 'trafficLight' && <TrafficLight />}
      {topic.widget === 'legs' && (
        <ol className="legs">
          {LEGS.map((leg, i) => (
            <li key={leg.cefr}>
              <strong>{leg.cefr} · {leg.name}</strong> <span className="muted">· {i === 0 ? `cerca de ${leg.words.toLocaleString('pt-BR')} palavras` : `cerca de ${(leg.words - LEGS[i - 1].words).toLocaleString('pt-BR')} palavras a mais | ${leg.words.toLocaleString('pt-BR')} no total`}</span>
              <p className="muted">{leg.places}</p>
            </li>
          ))}
        </ol>
      )}
      {topic.table && (
        <table className="manual-table">
          <thead><tr>{topic.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{topic.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
        </table>
      )}
      {topic.bullets.length > 0 && <Bullets list={topic.bullets} />}
      {sections && (
        <div className="manual-subs">
          <p className="muted">{sections.length} assuntos para abrir:</p>
          {sections}
        </div>
      )}
      {topic.outro && <p><Rich text={topic.outro} /></p>}
    </>
  )
}
