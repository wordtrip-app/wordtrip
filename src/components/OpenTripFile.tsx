import { useState, type ReactNode } from 'react'
import type { BackupFile } from '../db/backup.ts'
import { readTripFile } from '../db/loadBackup.ts'
import { tripSummary, type TripSummary } from '../db/tripSummary.ts'
import { openFileHere } from '../sync/sync.ts'
import { useSyncState } from '../sync/useSync.ts'
import { copyTime } from './copyTime.ts'
import { DRIVE_GOES_OFF, DRIVE_WENT_OFF } from './driveTexts.ts'
import TripCard from './TripCard.tsx'

/**
 * "Abrir um arquivo de seguro": shows the trip inside the file before anything changes, next to
 * the one on this device (`current`) when there is one.
 */
export default function OpenTripFile({ current, onOpened, onFound, children }: {
  current?: TripSummary | null
  onOpened?: (message: string) => void
  /** Told when a file is waiting for the answer, so the caller can hide its other buttons. */
  onFound?: (found: boolean) => void
  children?: ReactNode
}) {
  const { connected } = useSyncState()
  const [found, setFound] = useState<{ backup: BackupFile; trip: TripSummary } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const show = (f: typeof found) => { setFound(f); onFound?.(!!f) }

  const choose = async (file: File | undefined) => {
    if (!file) return
    setError(null)
    try {
      const backup = readTripFile(await file.text())
      show({ backup, trip: tripSummary(backup)! })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não deu para ler o arquivo.')
    }
  }
  const open = async () => {
    if (!found) return
    setBusy(true)
    try {
      const driveOff = await openFileHere(found.backup, 'load')
      show(null)
      onOpened?.(`✅ Viagem aberta. A anterior está em Cópias da viagem.${driveOff ? ` ${DRIVE_WENT_OFF}` : ''}`)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não deu para abrir o arquivo.')
    } finally {
      setBusy(false)
    }
  }

  if (!found) {
    return (
      <>
        {children}
        <label className="button">
          🛡️ Abrir um arquivo de seguro
          <input type="file" accept="application/json,.json" hidden onChange={(e) => { void choose(e.target.files?.[0]); e.target.value = '' }} />
        </label>
        {error && <p className="warning" role="alert">{error}</p>}
      </>
    )
  }
  const older = !!current?.lastStudy && current.lastStudy > (found.trip.lastStudy ?? '')
  return (
    <div role="alertdialog" aria-label="Abrir a viagem do arquivo?">
      <p className="muted">No arquivo, salvo {copyTime(found.backup.exportedAt).toLowerCase()}:</p>
      <TripCard trip={found.trip} />
      {current && (
        <>
          <p className="muted">Neste aparelho agora:</p>
          <TripCard trip={current} />
          {older && <p className="warning"><strong>❗ O arquivo é mais antigo</strong> que a viagem deste aparelho.</p>}
          <p className="muted">A viagem de agora vira uma cópia: dá para voltar a ela em Cópias da viagem.{connected && ` ${DRIVE_GOES_OFF}`}</p>
        </>
      )}
      {error && <p className="warning" role="alert">{error}</p>}
      <button className={`button${older ? '' : ' primary'}`} disabled={busy} onClick={() => void open()}>{busy ? 'Abrindo…' : current ? 'Abrir a do arquivo' : 'Continuar esta viagem'}</button>
      <button className={`button${older ? ' primary' : ''}`} disabled={busy} onClick={() => show(null)}>{current ? 'Ficar com a deste aparelho' : 'Não é esta'}</button>
    </div>
  )
}
