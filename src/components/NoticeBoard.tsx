import { useEffect, useState, useSyncExternalStore } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { InfoIcon } from './Info.tsx'
import { db, getSettings } from '../db/db.ts'
import { afterShowing, boardNotices, firstMemory, GROUP_LABEL, markRead, type Notice, type NoticeMemory } from '../game/notices.ts'
import { NEWS_BEFORE_BOARD } from '../game/news.ts'
import { trailAndExtraNotices, type NoticeContext } from '../game/noticeStore.ts'
import { isStale, lastStudyText } from '../db/tripSummary.ts'
import { localDate, saveOutsideLiveQuery } from '../study/session.ts'
import { syncAvailable } from '../sync/drive.ts'
import { useSyncState } from '../sync/useSync.ts'
import { appInstalled, inIphoneBrowser, installTipClosedBefore, syncNeedsTap } from './deviceChecks.ts'
import { APP_VERSION } from '../version.ts'
import { applyUpdate, subscribeUpdate, updateReady } from '../pwa/update.ts'
import { MotorhomeText } from './MotorhomeIcon.tsx'

// 📢 Quadro de avisos, at the top of Home: the most urgent notice, and the others behind
// "Mais N avisos". OK (or the notice's button) takes it off the board; see game/notices.ts.

async function saveMemory(update: (memory: NoticeMemory) => NoticeMemory | null, newsFrom?: string) {
  await saveOutsideLiveQuery(async () => {
    const settings = await getSettings()
    const next = update(settings.notices ?? {})
    if (!next && (!newsFrom || settings.newsFrom)) return
    await db.settings.put({ ...settings, notices: next ?? settings.notices ?? {}, newsFrom: settings.newsFrom ?? newsFrom })
  })
}

export default function NoticeBoard({ base, context }: { base: Notice[]; context: Omit<NoticeContext, 'newsFrom' | 'now'> }) {
  const [open, setOpen] = useState(false)
  const sync = useSyncState()
  const newVersion = useSyncExternalStore(subscribeUpdate, updateReady)
  const [now] = useState(() => new Date())
  const settings = useLiveQuery(() => getSettings())
  const lastStudy = useLiveQuery(async () => (await db.days.orderBy('date').last())?.date ?? null)
  const { trip, homeCity, km, leg } = context
  const extra = useLiveQuery(
    () => trailAndExtraNotices({ trip, homeCity, km, leg, now, newsFrom: settings?.newsFrom ?? APP_VERSION }),
    [trip, homeCity, km, leg, now, settings?.newsFrom],
  )

  const device: Notice[] = []
  if (newVersion) {
    device.push({ id: 'update', group: 'attention', icon: '🆙', repeat: true, title: 'Versão nova pronta',
      text: 'Toque em Atualizar agora: o app recarrega em um segundo e nada do seu progresso se perde. Se preferir, ela entra sozinha na próxima vez que você abrir o app.',
      action: { label: 'Atualizar agora', run: applyUpdate } })
  }
  if (syncNeedsTap(sync, now.getTime())) {
    device.push({ id: 'sync', group: 'attention', icon: '☁️', repeat: true, title: 'O Google Drive pede um toque',
      text: sync.other ? 'Achei outra viagem no seu Drive. Escolha qual abrir.' : 'O login do Google expirou. Entre de novo para continuar sincronizando.',
      action: { label: 'Ir para Ajustes ›', to: '/ajustes' } })
  }
  if (syncAvailable() && !sync.connected && lastStudy) {
    device.push({ id: 'drive-off', group: 'attention', icon: '☁️', repeat: true, title: 'Guarde a sua viagem no Google Drive',
      text: 'Assim ela volta mesmo se o app for apagado ou o celular quebrar. E dá para estudar também no computador.', action: { label: 'Guardar ›', to: '/ajustes' } })
  }
  if (inIphoneBrowser() && lastStudy && isStale({ lastStudy }, localDate(now))) {
    device.push({ id: 'iphone-browser', group: 'attention', icon: '🍎', repeat: true, title: 'Você estuda pelo ícone do WordTrip?',
      text: `No iPhone, a viagem do ícone não aparece aqui no navegador. O último estudo desta foi ${lastStudyText(lastStudy, localDate(now))}. Para estudar ou guardar a sua, abra pelo ícone.`,
      action: { label: 'Entender ›', to: '/instalar' } })
  }
  if (!appInstalled() && !installTipClosedBefore()) {
    device.push({ id: 'install', group: 'attention', icon: '📲', title: 'Instale o WordTrip na tela inicial',
      text: 'Abre como um app, funciona sem internet e o celular protege melhor o seu progresso.', action: { label: 'Como instalar ›', to: '/instalar' } })
  }
  const candidates = extra && lastStudy !== undefined ? [...base, ...device, ...extra] : null
  const memory = settings?.notices
  const today = localDate(now)
  const shown = candidates && memory ? boardNotices(candidates, memory, now, today) : []

  // First run: what the traveler already knows starts as read. Then each notice shown gets its day.
  useEffect(() => {
    if (!candidates || !settings) return
    if (!settings.notices) {
      void db.cards.count().then((cards) => saveMemory(() => firstMemory(candidates, now), cards > 0 ? NEWS_BEFORE_BOARD : APP_VERSION))
      return
    }
    if (afterShowing(settings.notices, candidates, shown, today)) void saveMemory((m) => afterShowing(m, candidates, shown, today))
    // No dependency list: candidates are new arrays on every render, and this writes only when something changed.
  })

  if (!shown.length) return null
  const read = (id: string) => void saveMemory((m) => markRead(m, id, new Date()))
  const [first, ...rest] = shown
  return (
    <div className="card notice-board">
      <h2 className="board-head">📢 Quadro de avisos <InfoIcon>Aqui aparece o que abriu na viagem, o que está esperando por você e as novidades do app, do mais urgente para o menos. Toque em OK para tirar um aviso. Os lembretes voltam depois de alguns dias se o motivo continuar.</InfoIcon>
        <span className="board-count">{shown.length === 1 ? '1 aviso' : `${shown.length} avisos`}</span></h2>
      <NoticeRow notice={first} onRead={read} />
      {rest.length > 0 && open && <div className="notice-list">{rest.map((n) => <NoticeRow key={n.id} notice={n} onRead={read} />)}</div>}
      {rest.length > 0 && (
        <button className="board-more" onClick={() => setOpen(!open)}>
          {open ? '▴ Mostrar menos' : `▾ Mais ${rest.length === 1 ? '1 aviso' : `${rest.length} avisos`}`}
          {!open && <span aria-hidden="true">{rest.slice(0, 6).map((n) => n.icon).join(' ')}</span>}
        </button>
      )}
    </div>
  )
}

function NoticeRow({ notice: n, onRead }: { notice: Notice; onRead: (id: string) => void }) {
  return (
    <div className="notice">
      <div className="notice-icon" aria-hidden="true"><MotorhomeText text={n.icon} /></div>
      <div className="notice-body">
        <p className={`notice-tag ${n.group}`}>{GROUP_LABEL[n.group]}{n.tag && ` · ${n.tag}`}</p>
        <h3>{n.title}</h3>
        <p>{n.text}</p>
        <div className="row">
          {n.action?.to && <Link className="button primary" to={n.action.to} onClick={() => onRead(n.id)}>{n.action.label}</Link>}
          {n.action?.run && <button className="button primary" onClick={n.action.run}>{n.action.label}</button>}
          <button className="button" onClick={() => onRead(n.id)}>OK</button>
        </div>
      </div>
    </div>
  )
}
