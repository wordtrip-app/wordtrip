import { isDevMode } from '../dev.ts'
import { forgetSimulation } from '../devSim.ts'
import { migrateKm } from '../game/kmMigration.ts'
import { resetOldNumbersTrail } from '../numbers/store.ts'
import { decodeBackup, ownWordKeys, putOwnWordMedia, restoreBackup, type BackupFile } from './backup.ts'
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

/** Replaces the trip on this device, keeping a copy of it first, then brings old data up to date. */
export async function openTrip(backup: BackupFile, reason: CopyReason): Promise<void> {
  // Without the copy there would be no way back, so an error here stops everything.
  await copyThisTrip(reason).catch(() => { throw new Error('Não deu para guardar uma cópia da viagem de agora (o aparelho pode estar sem espaço). Nada foi trocado.') })
  await parkMedia(await restoreBackup(db, backup, reason !== 'back'))
  const words = ownWordKeys(await db.explorer.toArray())
  for (const media of await takeParkedMedia([...words.keys()])) await putOwnWordMedia(db, words.get(media.word)!, media)
  if (isDevMode()) forgetSimulation()
  await migrateKm()
  await resetOldNumbersTrail()
}

/** "Voltar": opens a kept copy; the trip of now becomes a copy too. */
export const openCopy = (copy: TripCopy) => openTrip(decodeBackup(copy.text), 'back')
