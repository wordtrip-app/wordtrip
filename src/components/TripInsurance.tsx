import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { backupFileName, createBackup, encodeBackup, isTestTrip } from '../db/backup.ts'
import { useDevMode } from '../dev.ts'
import { db, getSettings } from '../db/db.ts'
import { isStale, shortDate, tripSummary } from '../db/tripSummary.ts'
import { download } from '../download.ts'
import { localDate } from '../study/session.ts'
import { syncAvailable } from '../sync/drive.ts'
import { inIphoneBrowser } from './deviceChecks.ts'
import JoinedCard from './JoinedCard.tsx'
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
  const now = useLiveQuery(async () => {
    const backup = await createBackup(db)
    return { trip: tripSummary(backup), test: isTestTrip(backup) }
  })
  const dev = useDevMode()
  const copies = useCopies()
  const [today] = useState(() => localDate(new Date()))
  const [message, setMessage] = useState<string | null>(null)
  if (!settings || !now?.trip) return null
  const { trip, test } = now

  const savedAt = settings.lastBackupAt
  // Saved on the last day of study or later: near enough to what the learner did.
  const upToDate = !!savedAt && (!trip.lastStudy || localDate(savedAt) >= trip.lastStudy)
  const drive = syncAvailable()
  // A trip nobody studies here may not be the one the learner uses: say so before they trust this copy.
  const wrongPlace = inIphoneBrowser()
    ? 'No iPhone, a viagem do ícone da tela inicial não aparece aqui no navegador. Se você estuda pelo ícone, abra por lá e guarde a viagem por lá.'
    : isStale(trip, today)
      ? `Estudou depois de ${shortDate(trip.lastStudy!)}? Então a sua viagem de agora está em outro lugar: outro navegador ou outro aparelho. Abra o WordTrip por lá e guarde a viagem por lá.`
      : null

  const saveFile = async () => {
    const at = new Date()
    const file = download(encodeBackup(await createBackup(db, at)), backupFileName(at, test), 'application/json')
    await db.settings.put({ ...(await getSettings()), lastBackupAt: at })
    setMessage(test ? `🧪 Arquivo ${file.name} salvo, com o perfil de teste. Ele só abre no modo desenvolvedor.` : `✅ Arquivo ${file.name} salvo, com a viagem em ${trip.city}. Guarde fora do celular: no Google Drive, no e-mail ou no computador.`)
  }

  return (
    <div className="settings-group trip-insurance">
      {test && (
        <p className="warning">{dev
          ? <>🧪 <strong>Este é o perfil de teste</strong>, não a sua viagem. Para guardar a de verdade, desligue o modo desenvolvedor antes.</>
          : <>❗ <strong>Esta não é a sua viagem de verdade.</strong> Ela veio do modo desenvolvedor, com chefões que você não venceu, e não vai para o Drive. Traga a sua do Google Drive, de um arquivo ou de uma cópia: tudo aqui embaixo.</>}</p>
      )}
      <TripCard trip={trip} saved={upToDate && !test}>
        {!test && <p>{upToDate ? <>✅ Guardada: <strong>{copyTime(savedAt!).toLowerCase()}</strong></>
          : savedAt ? <>❗ Guardada só até <strong>{copyTime(savedAt).toLowerCase()}</strong>. O que veio depois só existe neste aparelho.</>
          : <>❗ <strong>Só existe neste aparelho.</strong> Se apagar o app, ela se perde.</>}</p>}
      </TripCard>
      {wrongPlace && <p className="warning">❗ {wrongPlace}</p>}
      {message && <p role="status">{message}</p>}
      <JoinedCard />
      {drive ? <SyncCard trip={trip} test={test} /> : <button className="button primary" onClick={() => void saveFile()}>Guardar num arquivo</button>}

      <details className="insurance-fold">
        <summary>Cópias da viagem ({copies?.length ?? 0})</summary>
        {copies && <TripCopies copies={copies} onOpened={setMessage} />}
      </details>
      <details className="insurance-fold">
        <summary>Arquivo de seguro</summary>
        <OpenTripFile current={trip} onOpened={setMessage}>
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
