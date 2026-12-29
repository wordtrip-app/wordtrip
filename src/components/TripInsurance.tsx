import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { backupFileName, createBackup, encodeBackup } from '../db/backup.ts'
import { db, getSettings } from '../db/db.ts'
import { isStale, shortDate, tripSummary } from '../db/tripSummary.ts'
import { useAllPartsOpen } from '../devSim.ts'
import { download } from '../download.ts'
import { FEATURES, featureStatus, milestoneText } from '../game/features.ts'
import { useTripState } from '../game/useTrip.ts'
import { localDate } from '../study/session.ts'
import { syncAvailable } from '../sync/drive.ts'
import { useSyncState } from '../sync/useSync.ts'
import { inIphoneBrowser } from './deviceChecks.ts'
import OpenTripFile from './OpenTripFile.tsx'
import Segmented from './Segmented.tsx'
import SyncCard from './SyncCard.tsx'
import TripCard from './TripCard.tsx'
import TripCopies from './TripCopies.tsx'
import { copyTime, useCopies } from './copyTime.ts'

const REMINDER_OPTIONS = [
  { value: '0', label: 'Nunca' },
  { value: '7', label: 'Semanal' },
  { value: '14', label: '15 dias' },
  { value: '30', label: 'Mensal' },
]

/** 🛡️ Seguro da viagem, in Ajustes: one place for everything that keeps the trip safe (Drive, copies on the device, a file). */
export default function TripInsurance() {
  const settings = useLiveQuery(getSettings)
  const trip = useLiveQuery(async () => tripSummary(await createBackup(db)))
  const copies = useCopies()
  const sync = useSyncState()
  const state = useTripState()
  const allOpen = useAllPartsOpen()
  const [today] = useState(() => localDate(new Date()))
  const [message, setMessage] = useState<string | null>(null)
  if (!settings || !trip || !state) return null

  const savedAt = settings.lastBackupAt
  // Saved on the last day of study or later: near enough to what the learner did.
  const upToDate = !!savedAt && (!trip.lastStudy || localDate(savedAt) >= trip.lastStudy)
  const feature = FEATURES.find((f) => f.id === 'sync')!
  const drive = !syncAvailable() ? 'hidden' : sync.connected ? 'open' : featureStatus(feature, state.trip, allOpen)
  // A trip nobody studies here may not be the one the learner uses: say so before they trust this copy.
  const wrongPlace = inIphoneBrowser()
    ? 'No iPhone, a viagem do ícone da tela inicial não aparece aqui no navegador. Se você estuda pelo ícone, abra por lá e guarde a viagem por lá.'
    : isStale(trip, today)
      ? `Estudou depois de ${shortDate(trip.lastStudy!)}? Então a sua viagem de agora está em outro lugar: outro navegador ou outro aparelho. Abra o WordTrip por lá e guarde a viagem por lá.`
      : null

  const saveFile = async () => {
    const now = new Date()
    const file = download(encodeBackup(await createBackup(db, now)), backupFileName(now), 'application/json')
    await db.settings.put({ ...(await getSettings()), lastBackupAt: now })
    setMessage(`✅ Arquivo ${file.name} salvo, com a viagem em ${trip.city}. Guarde fora do celular: no Google Drive, no e-mail ou no computador.`)
  }

  return (
    <div className="settings-group trip-insurance">
      <TripCard trip={trip} saved={upToDate}>
        <p>{upToDate ? <>✅ Guardada: <strong>{copyTime(savedAt!).toLowerCase()}</strong></>
          : savedAt ? <>❗ Guardada só até <strong>{copyTime(savedAt).toLowerCase()}</strong>. O que veio depois só existe neste aparelho.</>
          : <>❗ <strong>Só existe neste aparelho.</strong> Se apagar o app, ela se perde.</>}</p>
      </TripCard>
      {wrongPlace && <p className="warning">❗ {wrongPlace}</p>}
      {message && <p role="status">{message}</p>}
      {drive === 'open' && <SyncCard />}
      {drive === 'locked' && <p className="muted">🔒 ☁️ Guardar no Google Drive abre ao {milestoneText(feature.opens, state.homeCity)}.</p>}
      {drive !== 'open' && <button className="button primary" onClick={() => void saveFile()}>Guardar num arquivo</button>}

      <details className="insurance-fold">
        <summary>Cópias da viagem ({copies?.length ?? 0})</summary>
        {copies && <TripCopies copies={copies} onOpened={setMessage} />}
      </details>
      <details className="insurance-fold">
        <summary>Arquivo de seguro</summary>
        <OpenTripFile current={trip} onOpened={() => setMessage('✅ Viagem aberta. A anterior está em Cópias da viagem.')}>
          <p className="muted">Um arquivo com a viagem toda, para guardar fora do celular ou levar para outro aparelho.</p>
          <button className="button" onClick={() => void saveFile()}>Guardar num arquivo</button>
        </OpenTripFile>
      </details>
      <details className="insurance-fold">
        <summary>Lembretes</summary>
        <Segmented
          label="Lembrete do seguro"
          value={String(settings.backupReminderDays)}
          options={REMINDER_OPTIONS}
          onChange={(v) => void db.settings.put({ ...settings, backupReminderDays: Number(v) })}
        />
        <p className="muted">O app avisa no Início quando faz tempo que a viagem não é guardada.</p>
        <label className="toggle">
          <input type="checkbox" checked={settings.saveNudge !== false} onChange={(e) => void db.settings.put({ ...settings, saveNudge: e.target.checked })} />
          Ao terminar uma lição ou um chefão, guardar no Google Drive (se estiver conectado) ou lembrar de guardar a viagem
        </label>
      </details>
    </div>
  )
}
