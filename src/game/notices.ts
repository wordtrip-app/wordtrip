// 📢 Quadro de avisos: the notices on Home. Pure rules only (no React, no database): which notices
// exist (the candidates are built by the callers from the trip's state), in what order they show,
// and how "OK" hides them. One-shot notices (something opened, a novelty) never come back after
// OK; repeating ones (reminders, the backup, the Drive login) come back after 3, 6 and 12 days
// while the reason lasts, then rest until the reason ends and starts again.

import type { Milestone } from './features.ts'
import { reached, type TripState } from './features.ts'
import type { BossAttempt } from '../db/db.ts'
import { isCityId } from '../language.ts'
import { tryMedal } from './road.ts'

/** From the most urgent to the least: ❗ Atenção, 🎉 Abriu, ⏰ Lembrete, 📰 Novidade. */
export type NoticeGroup = 'attention' | 'opened' | 'reminder' | 'news'
export const GROUP_ORDER: NoticeGroup[] = ['attention', 'opened', 'reminder', 'news']
export const GROUP_LABEL: Record<NoticeGroup, string> = {
  attention: '❗ Atenção', opened: '🎉 Abriu', reminder: '⏰ Lembrete', news: '📰 Novidade',
}

export interface Notice {
  /** Stable id of this notice and its reason (`boss:en:a1:06`, `idle:ipa`). */
  id: string
  group: NoticeGroup
  icon: string
  title: string
  text: string
  /** The button that takes the traveler there; tapping it also counts as read. */
  action?: { label: string; to?: string; run?: () => void }
  /** Comes back after OK while the reason lasts (3, 6 and 12 days later). */
  repeat?: boolean
  /** Small text after the group label, like the version of a novelty. */
  tag?: string
}

/** What the board remembers per notice: the day it first showed, when OK was tapped and how many times. */
export interface NoticeMark {
  seen?: string
  okAt?: string
  times?: number
}
export type NoticeMemory = Record<string, NoticeMark>

/** Days a repeating notice waits after each OK; after the last one it rests until its reason ends. */
export const REPEAT_DAYS = [3, 6, 12]
/** New reminders that can join the board on one day, so it never turns into a list of chores. */
export const NEW_REMINDERS_PER_DAY = 1
/** IPA and Números (their own review calendars): days without training and reviews due for a reminder. */
export const IDLE_DAYS = 5
export const IDLE_DUE = 5
/** Other trails: days a started, unbeaten challenge waits before a reminder. */
export const STALLED_DAYS = 7

const DAY_MS = 86_400_000

/** Whether a notice shows now, given its memory. */
export function showsNow(notice: Notice, mark: NoticeMark | undefined, now: Date): boolean {
  if (!mark?.okAt) return true
  if (!notice.repeat) return false
  const times = mark.times ?? 1
  const wait = REPEAT_DAYS[times - 1]
  if (wait === undefined) return false
  return now.getTime() - new Date(mark.okAt).getTime() >= wait * DAY_MS
}

/**
 * The notices on the board, most urgent first (inside a group, in the callers' order: the oldest
 * reason first). Reminders never seen before join at most NEW_REMINDERS_PER_DAY a day.
 */
export function boardNotices(candidates: Notice[], memory: NoticeMemory, now: Date, today: string): Notice[] {
  const seenToday = candidates.filter((n) => n.group === 'reminder' && memory[n.id]?.seen === today).length
  let room = Math.max(0, NEW_REMINDERS_PER_DAY - seenToday)
  const out: Notice[] = []
  for (const n of candidates) {
    if (!showsNow(n, memory[n.id], now)) continue
    if (n.group === 'reminder' && !memory[n.id]?.seen) {
      if (room === 0) continue
      room--
    }
    out.push(n)
  }
  return out.sort((a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group))
}

/**
 * The memory after the board was shown: notices on it get their first day, and repeating ones
 * whose reason ended are forgotten (so a new reason starts over). Returns null when nothing changed.
 */
export function afterShowing(memory: NoticeMemory, candidates: Notice[], shown: Notice[], today: string): NoticeMemory | null {
  const next = { ...memory }
  let changed = false
  for (const n of shown) {
    if (!next[n.id]?.seen) {
      next[n.id] = { ...next[n.id], seen: today }
      changed = true
    }
  }
  const live = new Set(candidates.map((n) => n.id))
  for (const id of Object.keys(next)) {
    if (!live.has(id) && REPEATING_PREFIXES.some((p) => id.startsWith(p))) {
      delete next[id]
      changed = true
    }
  }
  return changed ? next : null
}

/** Ids of repeating notices (forgotten when their reason ends). */
export const REPEATING_PREFIXES = ['update', 'idle:', 'stalled:', 'insurance', 'sync', 'drive-off', 'iphone-browser', 'workshop', 'rival', 'deck:inbox:', 'silver:', 'half:', 'trophies']

/** The memory after OK (or after the action button). */
export function markRead(memory: NoticeMemory, id: string, now: Date): NoticeMemory {
  const mark = memory[id] ?? {}
  return { ...memory, [id]: { ...mark, okAt: now.toISOString(), times: (mark.times ?? 0) + 1 } }
}

/**
 * The first time the board runs: someone who already travels with the app would get a pile of
 * "opened" notices for things they know, so those start as read. Problems (❗) and reminders still
 * show; news is filtered by settings.newsFrom instead.
 */
export function firstMemory(candidates: Notice[], now: Date): NoticeMemory {
  const memory: NoticeMemory = {}
  for (const n of candidates) if (n.group === 'opened') memory[n.id] = { okAt: now.toISOString(), times: 1 }
  return memory
}

// ——— Builders shared by the trails ———

/** The day each milestone was reached (the first medal of a boss, the CNH), for "already on time". */
export function milestoneDates(attempts: Pick<BossAttempt, 'phaseId' | 'at' | 'passed' | 'correct' | 'total' | 'unfinished' | 'rounds'>[], licenseId: string): Map<string, number> {
  const out = new Map<string, number>()
  for (const a of attempts) {
    if (!a.passed && !(isCityId(a.phaseId) && tryMedal(a))) continue
    const key = a.phaseId === licenseId ? 'license' : a.phaseId
    const t = new Date(a.at).getTime()
    if (!out.has(key) || t < out.get(key)!) out.set(key, t)
  }
  return out
}

export interface TrailStep {
  id: string
  icon: string
  name: string
  /** Desafio N, from 1. */
  number: number
  milestone: Milestone
  open: boolean
  won: boolean
  started: boolean
  /** When the mini boss before it was beaten (the step opened then); undefined for the first one. */
  openedAt?: Date
}

/**
 * 🎉 A trail challenge that opened while it was still ahead of the trip ("💡 Recomendado ao …") and
 * whose recommended point the trip has now reached, but that was never started.
 */
export function onTimeNotices(trail: { key: string; icon: string; name: string; to: string; milestoneLabel: (m: Milestone) => string }, steps: TrailStep[], trip: TripState, dates: Map<string, number>): Notice[] {
  const out: Notice[] = []
  for (const s of steps) {
    if (!s.open || s.won || s.started || s.milestone === 'start' || !reached(s.milestone, trip)) continue
    const reachedAt = dates.get(s.milestone)
    // Opened after the trip got there: the traveler saw it open inside the trail, no need to tell.
    if (reachedAt === undefined || !s.openedAt || new Date(s.openedAt).getTime() >= reachedAt) continue
    out.push({
      id: `ontime:${trail.key}:${s.id}`, group: 'opened', icon: s.icon,
      title: `${trail.name}: ${s.name} já está na hora`,
      text: `O desafio ${s.number} era recomendado ao ${trail.milestoneLabel(s.milestone)}, e você já chegou lá.`,
      action: { label: 'Começar ›', to: trail.to },
    })
  }
  return out
}

/** ⏰ IPA or Números: days without training and reviews piling up in their own calendar. */
export function idleNotice(trail: { key: string; icon: string; name: string; to: string; unit: [string, string] }, lastAt: Date | undefined, due: number, now: Date): Notice | null {
  if (!lastAt || due < IDLE_DUE) return null
  const days = Math.floor((now.getTime() - new Date(lastAt).getTime()) / DAY_MS)
  if (days < IDLE_DAYS) return null
  return {
    id: `idle:${trail.key}`, group: 'reminder', icon: trail.icon, repeat: true,
    title: `${trail.name} parado há ${days} dias`,
    text: `${due} ${due === 1 ? trail.unit[0] : trail.unit[1]} esperando revisão. Uns minutinhos hoje evitam que se acumulem.`,
    action: { label: 'Treinar ›', to: trail.to },
  }
}

/** ⏰ A trail challenge started (trained) but not beaten, untouched for STALLED_DAYS. */
export function stalledNotice(trail: { key: string; icon: string; name: string; to: string }, step: { name: string; number: number } | undefined, lastAt: Date | undefined, now: Date): Notice | null {
  if (!step || !lastAt) return null
  const days = Math.floor((now.getTime() - new Date(lastAt).getTime()) / DAY_MS)
  if (days < STALLED_DAYS) return null
  return {
    id: `stalled:${trail.key}`, group: 'reminder', icon: trail.icon, repeat: true,
    title: `${trail.name}: desafio parado há ${days} dias`,
    text: `Você começou o desafio ${step.number}, ${step.name}, e ainda falta vencer o chefão.`,
    action: { label: 'Continuar ›', to: trail.to },
  }
}
