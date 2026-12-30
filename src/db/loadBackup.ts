import { isDevMode } from '../dev.ts'
import { forgetSimulation } from '../devSim.ts'
import { migrateKm } from '../game/kmMigration.ts'
import { resetOldNumbersTrail } from '../numbers/store.ts'
import { mergeTrips, type Joined } from '../sync/merge.ts'
import { createBackup, decodeBackup, isTestTrip, ownWordKeys, putOwnWordMedia, restoreBackup, type BackupFile, type OwnWordMedia } from './backup.ts'
import { copyThisTrip, parkMedia, takeParkedMedia, type CopyReason, type TripCopy } from './copies.ts'
import { COURSE, LANGUAGE } from '../language.ts'
import { db, type Profile } from './db.ts'

/** Reads a backup file's text and checks it is of this course. Nothing changes in the app yet. */
export function readBackupText(text: string): BackupFile {
  const backup = decodeBackup(text)
  // A trip of another language would mix two courses in one database.
  const profile = backup.tables.profile?.[0] as Partial<Profile> | undefined
  if (!profile) throw new Error('Esse arquivo não tem uma viagem.')
  if ((profile.language ?? 'en') !== LANGUAGE) throw new Error(`Este seguro é de outro idioma. Aqui você está no curso de ${COURSE.name}.`)
  return backup
}

/** Reads a file the learner picked. One saved in the developer mode only opens there: it never takes the place of the real trip. */
export function readTripFile(text: string): BackupFile {
  const backup = readBackupText(text)
  if (isTestTrip(backup) && !isDevMode()) {
    throw new Error('Este arquivo é do perfil de teste do modo desenvolvedor, não da sua viagem. Nada foi trocado. No aparelho onde você o salvou, desligue o modo desenvolvedor e guarde o arquivo de novo.')
  }
  return backup
}

/** Without the copy there would be no way back, so an error here stops everything. */
const copyFirst = (reason: CopyReason) =>
  copyThisTrip(reason).catch(() => { throw new Error('Não deu para guardar uma cópia da viagem de agora (o aparelho pode estar sem espaço). Nada foi trocado.') })

/** After a restore: recordings and pictures go to their words, and old data is brought up to date. */
async function settle(left: OwnWordMedia[]): Promise<void> {
  await parkMedia(left)
  const words = ownWordKeys(await db.explorer.toArray())
  for (const media of await takeParkedMedia([...words.keys()])) await putOwnWordMedia(db, words.get(media.word)!, media)
  if (isDevMode()) forgetSimulation()
  await migrateKm()
  await resetOldNumbersTrail()
}

/** Replaces the trip on this device, keeping a copy of it first. */
export async function openTrip(backup: BackupFile, reason: CopyReason): Promise<void> {
  await copyFirst(reason)
  await settle(await restoreBackup(db, backup, reason !== 'back'))
}

/** Joins the trip of another device into this one, keeping a copy of this one first. Returns what each side brought, and the copy. */
export async function joinTrip(base: BackupFile | null, remote: BackupFile): Promise<Omit<Joined, 'trip'> & { copyId?: number }> {
  const copyId = await copyFirst('merge')
  // Read, join and write in one go: an answer given meanwhile waits, instead of getting lost.
  const { left, ...result } = await db.transaction('rw', db.tables, async () => {
    const { trip, ...rest } = mergeTrips(base, await createBackup(db), remote)
    return { ...rest, left: await restoreBackup(db, trip, false) }
  })
  await settle(left)
  return { ...result, copyId }
}

/** "Voltar": opens a kept copy; the trip of now becomes a copy too. */
export const openCopy = (copy: TripCopy) => openTrip(decodeBackup(copy.text), 'back')
