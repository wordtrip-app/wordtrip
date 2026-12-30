import { useState } from 'react'
import type { TripSummary } from '../db/tripSummary.ts'
import { disconnect, syncNow, syncResultText } from '../sync/sync.ts'
import { useSyncState } from '../sync/useSync.ts'
import MoreText from './MoreText.tsx'
import TripCard from './TripCard.tsx'

// The Google Drive part of 🛡️ Seguro da viagem. When a tap is needed (Google's login expired or the
// Drive has another trip), the 📢 Quadro de avisos on Home points here (components/deviceChecks.ts).

const when = (iso: string) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
const titled = (where: string, trip: TripSummary) => `${where}: ${[trip.name, trip.motorhomeName].filter(Boolean).join(' · ')}`

/** `trip`: the one on this device. `test`: it came from the test profile, so the Drive can only bring the real one. */
export default function SyncCard({ trip, test = false }: { trip: TripSummary; test?: boolean }) {
  const sync = useSyncState()
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const run = async (keep?: 'device' | 'drive') => {
    setBusy(true)
    setMessage(null)
    try {
      const result = await syncNow({ interactive: true, keep })
      setMessage(result === 'ask' ? null : syncResultText(result))
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Não deu para sincronizar.')
    } finally {
      setBusy(false)
    }
  }
  const status = message && <p role="status">{message}</p>

  if (sync.other) {
    return (
      <div className="settings-group sync-card" role="alertdialog" aria-label="Achei outra viagem no seu Drive">
        <h3>☁️ Achei outra viagem no seu Drive</h3>
        <p>Ela começou em outro cadastro. Pode ser sua ou de outra pessoa.</p>
        <TripCard trip={trip} title={titled('📱 Aqui', trip)} />
        <TripCard trip={sync.other} title={titled('☁️ No Drive', sync.other)} />
        <button className="button primary" disabled={busy} onClick={() => void run('drive')}>{busy ? 'Um momento…' : 'Abrir a do Drive'}</button>
        <button className="button" disabled={busy} onClick={() => { disconnect(); setMessage('O Google Drive ficou desligado neste aparelho. A viagem de lá continua como está.') }}>Continuar nesta, sem mexer no Drive</button>
        <p className="muted">Nenhuma das duas é apagada: se abrir a do Drive, a daqui fica em Cópias da viagem.</p>
        {!test && <details className="insurance-fold">
          <summary>Quero guardar esta no Drive</summary>
          <p>Esta entra no lugar da que está no Drive. A de lá vira uma cópia neste aparelho.</p>
          <button className="button" disabled={busy} onClick={() => void run('device')}>Trocar a do Drive por esta</button>
        </details>}
        {status}
      </div>
    )
  }
  return (
    <div className="settings-group sync-card">
      <button className="button primary" disabled={busy} onClick={() => void run()}>
        {busy ? (test ? 'Trazendo…' : 'Guardando…') : test ? '☁️ Trazer a viagem do meu Google Drive' : sync.connected ? 'Guardar agora' : '☁️ Guardar no meu Google Drive'}
      </button>
      {status}
      {sync.lastSyncAt && <p className="muted">Última sincronização: {when(sync.lastSyncAt)}</p>}
      <MoreText>A viagem fica no seu próprio Google Drive, numa pasta escondida que só o WordTrip vê. Estudou no celular e no computador? O app junta os dois progressos, sem você escolher um lado. Ele sincroniza sozinho ao abrir e ao sair; de vez em quando o Google pede um toque em Guardar agora.</MoreText>
      {sync.connected && (
        <button className="button" disabled={busy} onClick={() => { disconnect(); setMessage('Desconectado. Os dados continuam neste aparelho e no Drive.') }}>Desconectar deste aparelho</button>
      )}
    </div>
  )
}
