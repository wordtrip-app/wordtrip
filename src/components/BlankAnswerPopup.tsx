import { useEffect } from 'react'

/**
 * Asked when "Responder" is pressed with nothing typed (usually a slip of the finger), before the
 * blank counts as a wrong answer. Going back is the main button, so a second slip does no harm.
 */
export default function BlankAnswerPopup({ text, confirmLabel, onConfirm, onBack }: { text: string; confirmLabel: string; onConfirm: () => void; onBack: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onBack()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onBack])

  return (
    <div className="image-popup" role="alertdialog" aria-modal="true" aria-label="Card não respondido" onClick={onBack}>
      <div className="card blank-popup" onClick={(e) => e.stopPropagation()}>
        <h2>Card não respondido</h2>
        <p>{text}</p>
        <button type="button" className="primary" autoFocus onClick={onBack}>Voltar ao card</button>
        <button type="button" className="button" onClick={onConfirm}>{confirmLabel}</button>
      </div>
    </div>
  )
}
