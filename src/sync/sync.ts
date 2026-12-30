import { createBackup, decodeBackup, encodeBackup, isTestTrip, type BackupFile } from '../db/backup.ts'
import { copiesDb, keepCopy, type CopyReason, type TripCopy } from '../db/copies.ts'
import { joinTrip, openCopy, openTrip, readBackupText } from '../db/loadBackup.ts'
import { db, getSettings } from '../db/db.ts'
import { tripSummary, type TripSummary } from '../db/tripSummary.ts'
import { examRunning } from '../game/examGuard.ts'
import { LANGUAGE } from '../language.ts'
import { downloadRemote, findRemote, forgetToken, savedToken, signIn, syncAvailable, uploadRemote, type RemoteFile } from './drive.ts'
import { isEmptyContribution, startOf, type Contribution } from './merge.ts'
import { decideSync, fingerprint } from './plan.ts'

// The sync flow: compare this device with the file in Drive, then send, bring or join the trips.
// What this device last synced is kept outside the trip (it belongs to the device): the marks in
// localStorage and the trip itself in the copies database, as the base to join from (merge.ts).

/** Each language is a trip of its own. */
const STATE_KEY = LANGUAGE === 'en' ? 'wordtrip:sync' : `wordtrip:sync-${LANGUAGE}`

/** The last time two devices were joined, shown until the learner taps "Continuar" or "Desfazer". */
export interface JoinedNote {
  mine: Contribution
  theirs: Contribution
  /** The copy of this device's trip from before joining. */
  copyId?: number
  /** Something edited on both sides kept only its newest version. */
  replaced?: boolean
}

export interface SyncState {
  connected: boolean
  lastHash: string | null
  lastRemoteTime: string | null
  lastSyncAt: string | null
  /** The Drive has a trip of another setup: the learner picks which one to open. */
  other: TripSummary | null
  joined: JoinedNote | null
}

const EMPTY: SyncState = { connected: false, lastHash: null, lastRemoteTime: null, lastSyncAt: null, other: null, joined: null }

let state: SyncState = readState()
const listeners = new Set<() => void>()

function readState(): SyncState {
  try {
    return { ...EMPTY, ...(JSON.parse(localStorage.getItem(STATE_KEY) ?? 'null') as Partial<SyncState> | null) }
  } catch {
    return EMPTY
  }
}

function setState(patch: Partial<SyncState>) {
  state = { ...state, ...patch }
  try { localStorage.setItem(STATE_KEY, JSON.stringify(state)) } catch { /* private mode */ }
  listeners.forEach((l) => l())
}

export const getSyncState = () => state
export function subscribeSync(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** The whole trip as the file's text, and a fingerprint that ignores the backup date. */
async function snapshot() {
  const backup = await createBackup(db)
  const text = encodeBackup(backup)
  const tables = { ...backup.tables, settings: backup.tables.settings?.map((s) => ({ ...(s as object), lastBackupAt: undefined })) }
  const empty = ['cards', 'days', 'explorer', 'detours', 'practiceLog', 'schoolLessons'].every((t) => !backup.tables[t]?.length)
  return { text, hash: fingerprint(encodeBackup({ ...backup, exportedAt: new Date(0), tables })), empty, test: isTestTrip(backup), startedAt: startOf(backup) }
}

/** The trip as both sides had it at the last sync, or null when this device doesn't have it. */
async function syncBase(): Promise<BackupFile | null> {
  const base = await copiesDb.base.get('drive')
  return base && base.remoteTime === state.lastRemoteTime ? decodeBackup(base.text) : null
}

/** Marks what the Drive and this device had in common. */
async function markSynced(text: string, hash: string | null, remote: RemoteFile) {
  await copiesDb.base.put({ id: 'drive', remoteTime: remote.modifiedTime, text })
  setState({ lastHash: hash, lastRemoteTime: remote.modifiedTime })
}

export type SyncResult = 'sent' | 'received' | 'joined' | 'up-to-date' | 'ask' | 'needs-login'

const RESULT_TEXT: Record<SyncResult, string> = {
  sent: 'Viagem guardada no Drive.',
  received: 'Viagem trazida do Drive. O app está igual ao outro aparelho.',
  joined: 'Progressos juntados. O Drive já está com tudo.',
  'up-to-date': 'Tudo em dia: o Drive e este aparelho estão iguais.',
  ask: 'Achei outra viagem no seu Drive. Escolha qual abrir.',
  'needs-login': 'Toque em Guardar agora para entrar de novo com o Google.',
}
export const syncResultText = (r: SyncResult) => RESULT_TEXT[r]

// One thing at a time: a sync never runs while another one, or a change of trip, is on its way.
let last: Promise<unknown> = Promise.resolve()
function inLine<T>(work: () => Promise<T>): Promise<T> {
  const mine = last.then(work, work)
  last = mine.catch(() => {})
  return mine
}

/**
 * One sync. `interactive` may open Google's window (only from a tap); `keep` answers which of two
 * different trips stays. Uploads also count as a backup, so the backup reminder does not nag.
 */
export async function syncNow({ interactive = false, keep }: { interactive?: boolean; keep?: 'device' | 'drive' } = {}): Promise<SyncResult> {
  if (!syncAvailable()) throw new Error('A sincronização ainda não está configurada.')
  // Google's window only opens straight from the tap, so this part never waits in line.
  const token = savedToken() ?? (interactive ? await signIn(state.connected ? 'again' : 'first') : null)
  if (!token) return 'needs-login'
  return inLine(async () => {
    if (!state.connected) setState({ connected: true })
    for (let round = 0; round < 3; round++) {
      const result = await syncOnce(token, keep)
      if (result) return result
    }
    throw new Error('O outro aparelho está sincronizando agora. Tente de novo daqui a pouco.')
  })
}

/** One round; null when another device wrote to the Drive meanwhile and it has to start over. */
async function syncOnce(token: string, keep?: 'device' | 'drive'): Promise<SyncResult | null> {
  const file = await findRemote(token)
  const changed = file?.modifiedTime !== state.lastRemoteTime
  const base = await syncBase()
  // Only downloads what it needs: a file that changed, or one whose trip this device doesn't know.
  const text = file && (changed || !base || keep) ? await downloadRemote(token, file) : null
  // A file with no trip inside (an app that was reset) is the same as no file.
  const remote = text ? withTrip(decodeBackup(text)) : null
  const hasRemote = !!file && (!text || !!remote)
  const local = await snapshot()
  if (!state.connected) throw new Error('O Google Drive foi desligado neste aparelho.')
  if (local.test && (keep === 'device' || !hasRemote)) throw new Error('A viagem aberta aqui veio do perfil de teste, por isso não vai para o Drive. Abra a sua viagem de verdade e tente de novo.')
  const action = keep === 'drive' && remote ? 'download' : keep === 'device' ? 'upload'
    : decideSync({
      remote: !hasRemote ? 'none' : changed ? 'changed' : 'same',
      localChanged: local.hash !== state.lastHash,
      localEmpty: local.empty,
      localTest: local.test,
      sameTrip: startOf(remote ?? base ?? { tables: {} }) === local.startedAt,
    })

  if (action === 'ask') {
    setState({ other: tripSummary(remote ?? base!) })
    return 'ask'
  }
  if (action === 'none') return done('up-to-date')
  if (action === 'download') {
    await openTrip(readBackupText(text ?? (await downloadRemote(token, file!))), 'sync')
    const now = await snapshot()
    await markSynced(now.text, now.hash, file!)
    return done('received')
  }
  if (action === 'merge') {
    const { mine, theirs, replaced, copyId } = await joinTrip(base, readBackupText(text!))
    // The edit that lost is in one of the two copies.
    if (replaced) await keepCopy(remote!, 'drive')
    // Joined here, not sent yet: if the upload fails, the next sync sends it.
    await markSynced(text!, null, file!)
    if (!isEmptyContribution(mine) && !isEmptyContribution(theirs)) setState({ joined: { mine, theirs, copyId, replaced } })
    return (await send(token, file)) ? done('joined') : null
  }
  // The trip in Drive is about to be replaced by choice: it stays here as a copy.
  if (keep === 'device' && remote) await keepCopy(remote, 'drive')
  return (await send(token, file)) ? done('sent') : null
}

const withTrip = (backup: BackupFile) => (backup.tables.profile?.length ? backup : null)

/** Sends this device's trip, unless the file in Drive is no longer the one just looked at. */
async function send(token: string, seen: RemoteFile | null): Promise<boolean> {
  if ((await findRemote(token))?.modifiedTime !== seen?.modifiedTime) return false
  const local = await snapshot()
  // Turned off (or the trip reset) while this one was on its way.
  if (!state.connected) throw new Error('O Google Drive foi desligado neste aparelho.')
  const file = await uploadRemote(token, local.text, seen)
  await db.settings.put({ ...(await getSettings()), lastBackupAt: new Date() })
  await markSynced(local.text, local.hash, file)
  return true
}

function done(result: SyncResult): SyncResult {
  setState({ lastSyncAt: new Date().toISOString(), other: null })
  return result
}

/** Quiet sync when the app opens or goes to the background, only while Google's token is valid (and never under a running test). */
export async function autoSync(): Promise<SyncResult | null> {
  if (!syncAvailable() || !state.connected || state.other || examRunning() || !savedToken()) return null
  try { return await syncNow() } catch { return null /* tried again next time */ }
}

/** On the first screen: the trip in the learner's Drive, to be recognized before it opens. Null when that account has none. */
export async function findDriveTrip(otherAccount = false): Promise<TripSummary | null> {
  const token = (!otherAccount && savedToken()) || (await signIn(otherAccount ? 'other-account' : 'first'))
  const file = await findRemote(token)
  return file ? tripSummary(decodeBackup(await downloadRemote(token, file))) : null
}

export function disconnect() {
  forgetToken()
  setState(EMPTY)
  void copiesDb.base.clear().catch(() => {})
}

/**
 * Opens a file or a copy by the learner's choice. The Drive is turned off on this device, so the older
 * trip never replaces the one there (nor the other devices'); turning it on again joins them.
 * Returns whether the Drive was on.
 */
const openHere = (open: () => Promise<void>) => inLine(async () => {
  await open()
  const { connected } = state
  if (connected) disconnect()
  return connected
})
export const openFileHere = (backup: BackupFile, reason: CopyReason) => openHere(() => openTrip(backup, reason))
export const openCopyHere = (copy: TripCopy) => openHere(() => openCopy(copy))

/** "Continuar a viagem": the joined trip is fine. */
export const acceptJoined = () => setState({ joined: null })

/** "Desfazer": this device goes back to its trip from before joining. */
export async function undoJoined(): Promise<void> {
  const copy = state.joined?.copyId !== undefined ? await copiesDb.copies.get(state.joined.copyId) : undefined
  if (!copy) throw new Error('A cópia de antes de juntar não está mais neste aparelho. Veja as outras em Ajustes → 🛡️ Seguro da viagem → Cópias da viagem.')
  await openCopyHere(copy)
}
