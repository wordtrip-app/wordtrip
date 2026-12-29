import { useState } from 'react'

/** A link button for something that can't be undone: the first tap only asks, the second one does it. */
export default function TwoStepButton({ label, question, yes, onConfirm }: { label: string; question: string; yes: string; onConfirm: () => void }) {
  const [asking, setAsking] = useState(false)
  if (!asking) return <button type="button" className="link-button small-note" onClick={() => setAsking(true)}>{label}</button>
  return (
    <div className="two-step" role="alertdialog" aria-label={question}>
      <p>{question}</p>
      <div className="row">
        <button type="button" className="button" autoFocus onClick={() => setAsking(false)}>Cancelar</button>
        <button type="button" className="button danger" onClick={() => { setAsking(false); onConfirm() }}>{yes}</button>
      </div>
    </div>
  )
}
