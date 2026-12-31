// Reads the database and builds the 📢 Quadro de avisos notices of the trails, the panel parts, the
// shop shelves, the Who am I? picks and the news. The rules themselves live in notices.ts.

import { GUESS_GAME } from '../language.ts'
import { DECK_MIN, inboxNoticeStep } from '../deck/deck.ts'
import { deckVouchers } from './vouchers.ts'
import { db, type PracticeAnswer, type PracticeSource, type SchoolLesson } from '../db/db.ts'
import { FEATURES, featureStatus, grammarTopicOpens, ipaStageMilestone, milestoneText, reached, type TripState } from './features.ts'
import { idleNotice, milestoneDates, onTimeNotices, stalledNotice, type Notice, type TrailStep } from './notices.ts'
import { eitherTripAttempts } from './trips.ts'
import { newsNotices } from './news.ts'
import { LAST_CITY, mapRevealNotice } from './illustratedMap.ts'
import { CITY_PICTURES, HAS_MAP } from '../content/illustratedMap.ts'
import { cities } from '../content/index.ts'
import { isDevMode } from '../dev.ts'
import { SHELVES, shelfOnTime } from './shop.ts'
import type { Cefr } from '../content/types.ts'
import { EXAM_ID } from '../school/quiz.ts'
import { STAGES as IPA_STAGES, lessonId as ipaLessonId } from '../ipa/camping.ts'
import { STAGES as DICTATION_STAGES, stageLessonId } from '../dictation/trail.ts'
import { GROUPS, grammarLessonId } from '../grammar/trail.ts'
import { TOPICS } from '../grammar/exercises.ts'
import { RULE_TOPICS } from '../grammar/rules.ts'
import { CHALLENGES as DIRECTION_CHALLENGES, directionsLessonId } from '../directions/trail.ts'
import { cardRecords, deckAccess } from '../whoami/game.ts'
import { DECKS } from '../content/en/whoami/index.ts'
import { loadRivalChallenge } from '../workshop/rivalStore.ts'
import { RIVAL, RIVAL_FUEL } from '../workshop/rival.ts'

/** The notice of new pictures waits until every city of the trip has its own (Spanish is still being drawn). */
const MAP_DRAWN = HAS_MAP && CITY_PICTURES.length === LAST_CITY

const topicInfo = (t: string) => [...TOPICS, ...RULE_TOPICS].find((x) => x.id === t)

const passedAt = (id: string, lessons: Map<string, SchoolLesson>) => lessons.get(id)?.passedAt

function lastOf(practice: PracticeAnswer[], source: PracticeSource): Date | undefined {
  let last: Date | undefined
  for (const p of practice) if (p.source === source && (!last || p.at > last)) last = p.at
  return last
}

/** The challenge last trained in a trail, when its mini boss is still unbeaten. */
function lastStarted(practice: PracticeAnswer[], source: PracticeSource, lessonOf: (detail: string) => string, lessons: Map<string, SchoolLesson>): string | undefined {
  const last = practice.filter((p) => p.source === source && p.detail).sort((a, b) => +b.at - +a.at)[0]
  return last?.detail && !passedAt(lessonOf(last.detail), lessons) ? last.detail : undefined
}

export interface NoticeContext {
  trip: TripState
  homeCity?: string
  km: number
  leg: Cefr
  /** Version the traveler reads news from (settings.newsFrom). */
  newsFrom: string
  now: Date
}

export async function trailAndExtraNotices(ctx: NoticeContext): Promise<Notice[]> {
  const { trip, now } = ctx
  const [lessonRows, attempts, practice, ipaCards, numberCards, settings] = await Promise.all([
    db.schoolLessons.toArray(), db.bossAttempts.toArray(), db.practiceLog.toArray(), db.ipaCards.toArray(), db.numberCards.toArray(), db.settings.get('app'),
  ])
  const lessons = new Map(lessonRows.map((l) => [l.id, l]))
  const dates = milestoneDates(eitherTripAttempts(attempts), EXAM_ID)
  const label = (m: string) => milestoneText(m, ctx.homeCity)
  const out: Notice[] = []

  // 🎉 Trail challenges whose recommended point the trip reached after they opened.
  const ipaCardIds = new Set(ipaCards.map((c) => c.id))
  const ipaSteps: TrailStep[] = IPA_STAGES.map((s, i) => ({
    id: s.id, icon: s.icon, name: s.name, number: i + 1, milestone: ipaStageMilestone(i),
    open: i === 0 || !!passedAt(ipaLessonId(IPA_STAGES[i - 1].id), lessons),
    won: !!passedAt(ipaLessonId(s.id), lessons),
    started: s.soundIds.some((id) => ipaCardIds.has(id)) || lessons.has(ipaLessonId(s.id)),
    openedAt: i > 0 ? passedAt(ipaLessonId(IPA_STAGES[i - 1].id), lessons) : undefined,
  }))
  out.push(...onTimeNotices({ key: 'ipa', icon: '🏕️', name: 'IPA', to: '/ipa', milestoneLabel: label }, ipaSteps, trip, dates))

  const dictated = new Set(practice.filter((p) => p.source === 'dictation' && p.detail).map((p) => p.detail))
  const dictationSteps: TrailStep[] = DICTATION_STAGES.map((s, i) => ({
    id: s.id, icon: s.icon, name: s.name, number: i + 1, milestone: s.opens,
    open: i === 0 || !!passedAt(stageLessonId(DICTATION_STAGES[i - 1].id), lessons),
    won: !!passedAt(stageLessonId(s.id), lessons),
    started: dictated.has(s.id) || lessons.has(stageLessonId(s.id)),
    openedAt: i > 0 ? passedAt(stageLessonId(DICTATION_STAGES[i - 1].id), lessons) : undefined,
  }))
  out.push(...onTimeNotices({ key: 'dictation', icon: '🎧', name: 'Ditado', to: '/ditado', milestoneLabel: label }, dictationSteps, trip, dates))

  const grammarTrained = new Set(practice.filter((p) => p.source === 'grammar' && p.detail).map((p) => p.detail))
  for (const group of GROUPS) {
    const steps: TrailStep[] = group.challenges.map((ch, i) => {
      const prev = group.challenges[i - 1]
      const prevWon = prev ? passedAt(grammarLessonId(prev.topic), lessons) : undefined
      const info = topicInfo(ch.topic)
      return {
        id: ch.topic, icon: info?.icon ?? group.icon, name: info?.label ?? ch.topic, number: i + 1, milestone: grammarTopicOpens(ch.topic),
        open: i === 0 || !!prevWon || !!passedAt(grammarLessonId(ch.topic), lessons),
        won: !!passedAt(grammarLessonId(ch.topic), lessons),
        started: grammarTrained.has(ch.topic) || lessons.has(grammarLessonId(ch.topic)),
        openedAt: prevWon,
      }
    })
    out.push(...onTimeNotices({ key: `grammar-${group.id}`, icon: '📝', name: `Gramática (${group.name})`, to: '/gramatica', milestoneLabel: label }, steps, trip, dates))
  }

  // ⏰ IPA and Números: their own review calendars, idle with reviews piling up.
  const ipaLast = lastOf(practice, 'ipa')
  const ipaIdle = idleNotice({ key: 'ipa', icon: '🏕️', name: 'IPA', to: '/ipa', unit: ['som', 'sons'] }, ipaLast, ipaCards.filter((c) => c.fsrs.due <= now).length, now)
  if (ipaIdle) out.push(ipaIdle)
  const numbersIdle = idleNotice({ key: 'numbers', icon: '🔢', name: 'Números', to: '/numeros', unit: ['card', 'cards'] }, lastOf(practice, 'numbers'), numberCards.filter((c) => c.fsrs.due <= now).length, now)
  if (numbersIdle) out.push(numbersIdle)

  // ⏰ Trails without a calendar: a challenge started and left without its mini boss.
  const stalled: { key: string; icon: string; name: string; to: string; source: PracticeSource; lessonOf: (d: string) => string; step: (d: string) => { name: string; number: number } | undefined }[] = [
    { key: 'grammar', icon: '📝', name: 'Gramática', to: '/gramatica', source: 'grammar', lessonOf: (d) => grammarLessonId(d as never), step: (d) => {
      const group = GROUPS.find((g) => g.challenges.some((c) => c.topic === d))
      const i = group?.challenges.findIndex((c) => c.topic === d) ?? -1
      return i < 0 ? undefined : { name: topicInfo(d)?.label ?? d, number: i + 1 }
    } },
    { key: 'dictation', icon: '🎧', name: 'Ditado', to: '/ditado', source: 'dictation', lessonOf: stageLessonId, step: (d) => {
      const i = DICTATION_STAGES.findIndex((s) => s.id === d)
      return i < 0 ? undefined : { name: DICTATION_STAGES[i].name, number: i + 1 }
    } },
    { key: 'directions', icon: '🧭', name: 'Direções', to: '/direcoes', source: 'directions', lessonOf: directionsLessonId, step: (d) => {
      const i = DIRECTION_CHALLENGES.findIndex((c) => c.id === d)
      return i < 0 ? undefined : { name: DIRECTION_CHALLENGES[i].name, number: i + 1 }
    } },
  ]
  for (const t of stalled) {
    const detail = lastStarted(practice, t.source, t.lessonOf, lessons)
    const notice = stalledNotice(t, detail ? t.step(detail) : undefined, lastOf(practice, t.source), now)
    if (notice) out.push(notice)
  }

  // 🎉 Panel and Autoescola parts that opened (the ones open at the start, or already opened by a
  // 🎫 voucher, never make news).
  for (const f of FEATURES) {
    if (f.opens === 'start' || trip.kept?.has(f.id) || !reached(f.opens, trip)) continue
    out.push({ id: `part:${f.id}`, group: 'opened', icon: f.icon, title: `Peça nova: ${f.name}`, text: f.about, action: { label: 'Abrir ›', to: f.to } })
  }

  // 🎉 Enough saved words waiting to be completed for a deck of the 🧤 Porta-luvas (again at every full ten).
  const waiting = await db.explorer.where('status').equals('inbox').count()
  const step = inboxNoticeStep(waiting)
  if (step > 0) {
    out.push({ id: `deck:inbox:${step}`, group: 'opened', icon: '🎴', title: 'Dá para montar um baralho novo',
      text: `Você já guardou ${waiting} palavras que esperam em 📥 Completar palavras, no Diário. Complete ${DECK_MIN} ou mais e junte tudo num baralho.`,
      action: { label: 'Completar palavras ›', to: '/diario' } })
  }

  // 🎉 Shop shelves that reached their recommended leg.
  for (const shelf of SHELVES.slice(1)) {
    if (!shelfOnTime(shelf.shelf, ctx.leg, ctx.km)) continue
    out.push({ id: `shelf:${shelf.shelf}`, group: 'opened', icon: shelf.icon, title: `Lojinha: a prateleira ${shelf.name} já está na hora`,
      text: `Os pacotes dela eram recomendados a partir do trecho ${shelf.opensAt}, e você já chegou lá.`, action: { label: 'Ver na lojinha ›', to: '/loja' } })
  }

  // 🎉 A Who am I? deck to pick, earned on the map.
  const picked = settings?.whoAmIDecks ?? []
  const access = deckAccess(trip.beaten, picked, false, DECKS, deckVouchers(await db.purchases.toArray()), cardRecords(await db.schoolLessons.toArray()))
  if (access.choosable.length > 0) {
    out.push({ id: `whoami-pick:${picked.length}`, group: 'opened', icon: '🕵️', title: `${GUESS_GAME}: abra um baralho novo`,
      text: 'Você ganhou um baralho no mapa. Toque nele para abrir.', action: { label: 'Abrir ›', to: '/who-am-i' } })
  }

  // ⏰ The rival of the Oficina, waiting with the words that trip the traveler up.
  const rival = featureStatus('workshop', trip) === 'open' ? await loadRivalChallenge() : null
  if (rival) {
    out.push({ id: `rival:${rival.round}`, group: 'reminder', icon: RIVAL.icon, repeat: true, title: `${RIVAL.name} quer te desafiar`,
      text: `Ele está tirando sarro das ${rival.senseIds.length} palavras que você mais erra. Vença o desafio e ganhe ${RIVAL_FUEL} ⛽.`,
      action: { label: rival.started ? 'Tentar de novo ›' : 'Ver o desafio ›', to: '/oficina/rival' } })
  }

  out.push(...newsNotices(ctx.newsFrom))
  // 🗺️ Pictures of the illustrated map that left the padlock (developer mode while the map is being built).
  if (isDevMode() && MAP_DRAWN) {
    const here = cities.findIndex((c) => !trip.beaten.has(c.phaseId)) + 1
    const notice = here > 0 ? mapRevealNotice(here, (n) => (n === 1 ? ctx.homeCity?.trim() || cities[0].name : cities[n - 1].name)) : null
    if (notice) out.push(notice)
  }

  return out
}
