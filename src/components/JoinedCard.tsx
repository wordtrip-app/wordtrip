import { useState } from 'react'
import { contributionText } from '../sync/contribution.ts'
import { acceptJoined, undoJoined } from '../sync/sync.ts'
import { useSyncState } from '../sync/useSync.ts'

/** "Progressos juntados", on Início and in Ajustes after two devices were joined: what came from each, and the way back. */
export default function JoinedCard() {
  const { joined } = useSyncState()
  const [asking, setAsking] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  if (!joined) return null

  const undo = async () => {
    setBusy(true)
    setError(null)
    try {
      await undoJoined()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não deu para desfazer.')
      setBusy(false)
    }
  }
  if (asking) {
    return (
      <div className="card joined-card" role="alertdialog" aria-label="Desfazer?">
        <h2>Desfazer?</h2>
        <p>Este aparelho volta a ter só o que era dele. No Drive e no outro aparelho, tudo continua junto.</p>
        <p>O Google Drive será desligado aqui. Se ligar de novo, os progressos se juntam outra vez.</p>
        {error && <p className="warning" role="alert">{error}</p>}
        <button className="button primary" disabled={busy} onClick={() => void undo()}>{busy ? 'Desfazendo…' : 'Desfazer'}</button>
        <button className="button" disabled={busy} onClick={() => { setAsking(false); setError(null) }}>Cancelar</button>
      </div>
    )
  }
  return (
    <div className="card joined-card">
      <h2>☁️ Progressos juntados</h2>
      <p>{joined.replaced ? 'O que você editou nos dois ficou na versão mais recente; a outra está em Cópias da viagem. O resto somou.' : 'Nada foi substituído: o progresso dos dois somou.'}</p>
      <div className="trip-card"><p><strong>📱 Deste aparelho</strong></p><p>{contributionText(joined.mine)}</p></div>
      <div className="trip-card"><p><strong>💻 Do outro aparelho</strong></p><p>{contributionText(joined.theirs)}</p></div>
      <button className="button primary" onClick={acceptJoined}>Continuar a viagem</button>
      <button className="button" onClick={() => setAsking(true)}>Desfazer</button>
    </div>
  )
}
