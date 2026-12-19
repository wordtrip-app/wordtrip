import { useState } from 'react'
import MoreText from './MoreText.tsx'
import { syncAvailable } from '../sync/drive.ts'
import { disconnect, syncNow, syncResultText } from '../sync/sync.ts'
import { useSyncState } from '../sync/useSync.ts'

// "Sincronizar com o Google Drive", in Ajustes. When a tap is needed (Google's login expired or both
// sides changed), the 📢 Quadro de avisos on Home points here (components/deviceChecks.ts).

const CONFIRM_TEXT = {
  device: 'Ficar com a viagem deste aparelho? A viagem que está no Drive será apagada e substituída por esta.',
  drive: 'Ficar com a viagem do Drive? Tudo o que está neste aparelho agora, inclusive o que você fez desde a última sincronização, será apagado e substituído pela viagem do Drive.',
}

const when = (iso: string) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })

export default function SyncCard() {
  const sync = useSyncState()
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  // Picking a side in a conflict replaces the other one for good, so it asks once more first.
  const [confirming, setConfirming] = useState<'device' | 'drive' | null>(null)

  if (!syncAvailable()) return null

  const run = async (keep?: 'device' | 'drive') => {
    setBusy(true)
    setMessage(null)
    setConfirming(null)
    try {
      setMessage(syncResultText(await syncNow({ interactive: true, keep })))
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Não deu para sincronizar.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card settings-group sync-card">
      <h2>☁️ Sincronizar com o Google Drive</h2>
      <MoreText>Guarda a sua viagem no seu próprio Google Drive, numa pasta escondida que só o WordTrip enxerga, e deixa o celular e o computador iguais. O app sincroniza sozinho ao abrir e ao sair; de vez em quando o Google pede para você tocar em sincronizar de novo.</MoreText>
      {sync.conflict ? (
        <div className="warning">
          <p>Este aparelho e o Drive mudaram desde a última sincronização. Qual viagem fica? A outra é substituída.</p>
          {confirming ? (
            <>
              <p><strong>{CONFIRM_TEXT[confirming]}</strong> Isso não dá para desfazer, a menos que você tenha um seguro salvo.</p>
              <div className="row">
                <button className="button danger" disabled={busy} onClick={() => void run(confirming)}>Sim, substituir</button>
                <button className="button" disabled={busy} onClick={() => setConfirming(null)}>Voltar</button>
              </div>
            </>
          ) : (
            <div className="row">
              <button className="button" disabled={busy} onClick={() => setConfirming('device')}>📱 A deste aparelho</button>
              <button className="button" disabled={busy} onClick={() => setConfirming('drive')}>☁️ A do Drive</button>
            </div>
          )}
        </div>
      ) : (
        <button className="button primary" disabled={busy} onClick={() => void run()}>
          {busy ? 'Sincronizando…' : sync.connected ? '🔄 Sincronizar agora' : 'Conectar ao Google Drive'}
        </button>
      )}
      {sync.lastSyncAt && <p className="muted">Última sincronização: {when(sync.lastSyncAt)}</p>}
      {message && <p role="status">{message}</p>}
      {sync.connected && (
        <button className="button" onClick={() => { disconnect(); setMessage('Desconectado. Os dados continuam neste aparelho e no Drive.') }}>Desconectar deste aparelho</button>
      )}
    </div>
  )
}
