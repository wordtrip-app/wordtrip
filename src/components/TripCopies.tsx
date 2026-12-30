import { useState } from 'react'
import { isSimulatedCopy, MAX_COPIES, type CopyReason, type TripCopy } from '../db/copies.ts'
import { isDevMode } from '../dev.ts'
import { wordsText } from '../db/tripSummary.ts'
import { openCopyHere } from '../sync/sync.ts'
import { useSyncState } from '../sync/useSync.ts'
import { copyTime } from './copyTime.ts'
import { DRIVE_GOES_OFF, DRIVE_WENT_OFF } from './driveTexts.ts'

const REASON: Record<CopyReason, string> = {
  open: 'ao abrir o app',
  load: 'antes de abrir um arquivo',
  back: 'antes de voltar a uma cópia',
  reset: 'antes de zerar',
  sync: 'antes de sincronizar',
  merge: 'antes de juntar',
  drive: 'a que estava no Drive',
}

/** The copies kept on this device, each with "Voltar": going back keeps the trip of now as a copy too. */
export default function TripCopies({ copies, onOpened }: { copies: TripCopy[]; onOpened: (message: string) => void }) {
  const { connected } = useSyncState()
  const [asking, setAsking] = useState<TripCopy | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (asking) {
    const time = copyTime(asking.at).toLowerCase()
    return (
      <div role="alertdialog" aria-label={`Voltar para ${time}?`}>
        <p><strong>Voltar para {time}?</strong></p>
        <p>Sua viagem fica como estava, em {asking.summary.city}, com {wordsText(asking.summary.words)}. A de agora vira uma cópia, e você pode trazê-la de volta.</p>
        {connected && <p>{DRIVE_GOES_OFF}</p>}
        {error && <p className="warning" role="alert">{error}</p>}
        <button className="button primary" disabled={busy} onClick={async () => {
          setBusy(true)
          setError(null)
          try {
            const driveOff = await openCopyHere(asking)
            setAsking(null)
            onOpened(`Pronto: a viagem voltou para ${time}.${driveOff ? ` ${DRIVE_WENT_OFF}` : ''}`)
          } catch (e) {
            setError(e instanceof Error ? e.message : 'Não deu para voltar a esta cópia.')
          } finally {
            setBusy(false)
          }
        }}>{busy ? 'Voltando…' : 'Voltar para esta cópia'}</button>
        <button className="button" disabled={busy} onClick={() => { setAsking(null); setError(null) }}>Cancelar</button>
      </div>
    )
  }
  return (
    <>
      <p className="muted">O app guarda sozinho as {MAX_COPIES} últimas neste aparelho. Se apagar o app, elas somem junto.</p>
      <ul className="trip-copies">
        {copies.map((c) => {
          const test = !isDevMode() && isSimulatedCopy(c)
          return (<li key={c.id}>
            <div>
              <strong>{copyTime(c.at)}</strong>
              <p className="muted">{c.summary.city} · {wordsText(c.summary.words)}<br />{test ? '🧪 do modo desenvolvedor: não é a sua viagem' : REASON[c.reason]}</p>
            </div>
            {!test && <button className="button" onClick={() => setAsking(c)}>Voltar</button>}
          </li>)
        })}
      </ul>
    </>
  )
}
