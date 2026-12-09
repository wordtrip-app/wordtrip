import { useState } from 'react'
import { Link } from 'react-router-dom'
import { compareErrors, compareSince, type GrammarMiss } from '../game/errorCompare.ts'
import { ERROR_KINDS, type ErrorKind } from '../study/errorKind.ts'

// "Padrões de erros" (Dashboard): a bar chart comparing, kind by kind, the share of the test
// mistakes with the share of the everyday ones; the most frequent mistake of the last 30 days to
// train before the next test; and one fold per kind with the rule, the latest mistakes and the
// shortcut to train it.

/** Where a kind is trained: its Gramática topic, or the Oficina (spelling). */
function TrainLink({ kind, primary = false, label }: { kind: ErrorKind; primary?: boolean; label?: string }) {
  const { topic } = ERROR_KINDS[kind]
  const className = primary ? 'button primary' : 'button'
  return topic
    ? <Link className={className} to={`/gramatica?tema=${topic}&modo=treino`}>📝 {label ?? 'Treinar na Gramática'}</Link>
    : <Link className={className} to="/oficina">🔧 Reforçar na Oficina</Link>
}

export default function ErrorCompare({ misses, now, testName, boosted }: {
  misses: GrammarMiss[]
  now: Date
  /** Name of a test from its id, as in the "Provas" card. */
  testName: (id: string) => string
  /** Kinds with a "Reforço sob medida" suggested now. */
  boosted: Map<ErrorKind, number>
}) {
  const [all, setAll] = useState(false)
  const recent = compareErrors(misses, compareSince(now))
  const { examTotal, dailyTotal, kinds } = all ? compareErrors(misses) : recent
  const focus = recent.kinds[0]
  const max = Math.max(1, ...kinds.flatMap((k) => [k.examShare, k.dailyShare]))
  const width = (share: number) => `${(share / max) * 80}%`

  return (
    <>
      <div className="segmented small compare-period" role="group" aria-label="Período">
        <button type="button" aria-pressed={!all} onClick={() => setAll(false)}>Últimos 30 dias</button>
        <button type="button" aria-pressed={all} onClick={() => setAll(true)}>Tudo</button>
      </div>
      {kinds.length === 0 ? (
        <p className="muted">Nenhum erro de gramática ou de ortografia nos últimos 30 dias.</p>
      ) : (
        <>
          <p className="compare-legend muted">
            <span><span className="compare-swatch exam" /> Provas: {examTotal} {examTotal === 1 ? 'erro' : 'erros'}</span>
            <span><span className="compare-swatch daily" /> Dia a dia: {dailyTotal} {dailyTotal === 1 ? 'erro' : 'erros'}</span>
          </p>
          <div className="compare-bars" role="img" aria-label={kinds.map((k) => `${ERROR_KINDS[k.kind].label}: provas ${k.examShare}%, dia a dia ${k.dailyShare}%`).join('; ')}>
            {kinds.map((k) => (
              <div key={k.kind} className="compare-row">
                <span className="compare-label">{ERROR_KINDS[k.kind].icon} {ERROR_KINDS[k.kind].label}</span>
                <span className="compare-pair">
                  <span className="compare-bar exam" style={{ width: width(k.examShare) }}><span>{k.examShare}%</span></span>
                  <span className="compare-bar daily" style={{ width: width(k.dailyShare) }}><span>{k.dailyShare}%</span></span>
                </span>
              </div>
            ))}
          </div>
        </>
      )}
      {focus && (
        <div className="compare-focus">
          <p><strong>🎯 Antes da próxima prova</strong></p>
          <p className="muted">Seu erro mais frequente agora é <strong>{ERROR_KINDS[focus.kind].icon} {ERROR_KINDS[focus.kind].label}</strong>.</p>
          <TrainLink kind={focus.kind} label="Treinar agora" />
        </div>
      )}
      {kinds.map((k) => {
        const info = ERROR_KINDS[k.kind]
        const boost = boosted.get(k.kind)
        return (
          <details key={k.kind} className="more-word compare-kind">
            <summary>
              <span className="summary-line">
                <span>{info.icon} {info.label}</span>
                <span className="muted compare-counts" aria-label={`${k.exam} nas provas, ${k.daily} no dia a dia`}>
                  <span className="compare-swatch exam" /> {k.exam} <span className="compare-swatch daily" /> {k.daily}
                </span>
              </span>
            </summary>
            <p className="muted">{info.advice}</p>
            {k.recent.length > 0 && (
              <ul className="compare-recent">
                {k.recent.map((m, i) => (
                  <li key={i}>
                    {m.typed && <><s>{m.typed}</s> → </>}<strong>{m.expected}</strong>
                    <span className="muted"> · {m.testId ? testName(m.testId) : 'dia a dia'}</span>
                  </li>
                ))}
              </ul>
            )}
            {boost && <p className="muted">🩺 Reforço sob medida sugerido: {boost} erros em 30 dias.</p>}
            <TrainLink kind={k.kind} primary />
          </details>
        )
      })}
    </>
  )
}
