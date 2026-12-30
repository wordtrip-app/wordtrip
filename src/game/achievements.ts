import type { BossAttempt, Reward, SchoolLesson } from '../db/db.ts'
import { DECKS } from '../content/en/whoami/index.ts'
import { lessonId, RANGER } from '../ipa/camping.ts'
import { COURSE, GUESS_GAME, TROPHY } from '../language.ts'
import { FINAL_BOSS, numberLessonId } from '../numbers/trail.ts'
import { EXAM_ID } from '../school/quiz.ts'
import { RIVAL, rivalWins } from '../workshop/rival.ts'
import { cardRecords, deckMedal, deckScore, MEDALS, recordId } from '../whoami/game.ts'
import { finalTrophyAt } from './finalBoss.ts'
import { TRAIL_BOSSES, type TrailBoss } from './trailBosses.ts'

// The conquests of the 🏆 Mural de conquistas. Each trail of the Autoescola gives one: Números and
// IPA for their Desafio Final, the others for beating every boss of the trail (gold in the six
// decks of Who am I?). A conquest is kept once won, in a `badge:<trail>` row of schoolLessons, so
// a challenge that arrives later never takes it away. Kept free of React and of the database.

export type TrailAchievement = 'grammar' | 'wildcards' | 'numbers' | 'directions' | 'dictation' | 'ipa' | 'whoami'
export type AchievementId = TrailAchievement | 'license' | 'rival' | 'reward' | 'final' | 'platinum' | 'legend'

export interface AchievementInfo {
  icon: string
  name: string
  /** What was done for it, as the traveler tells it. */
  about: string
  /** The big line of the share picture. */
  title: string
  /** The word on the postmark, over the date. */
  mark: string
}

export const ACHIEVEMENTS: Record<AchievementId, AchievementInfo> = {
  license: { icon: '🪪', name: 'CNH', about: 'Passei na prova da Autoescola.', title: 'Tirei a CNH!', mark: 'AUTOESCOLA' },
  grammar: { icon: '📝', name: 'Pena de ouro', about: 'Venci todos os chefões da Gramática.', title: 'Ganhei a Pena de ouro!', mark: 'GRAMÁTICA' },
  wildcards: { icon: '🃏', name: 'Carta mestra', about: 'Venci todos os chefões das Palavras-coringa.', title: 'Ganhei a Carta mestra!', mark: 'CORINGAS' },
  numbers: { icon: '🔢', name: 'Selo dos números', about: 'Venci o Desafio Final dos Números.', title: 'Ganhei o Selo dos números!', mark: 'NÚMEROS' },
  directions: { icon: '🧭', name: 'Bússola de ouro', about: 'Venci todos os chefões das Direções.', title: 'Ganhei a Bússola de ouro!', mark: 'DIREÇÕES' },
  dictation: { icon: '🎧', name: 'Gramofone de ouro', about: 'Venci todos os chefões do Ditado.', title: 'Ganhei o Gramofone de ouro!', mark: 'DITADO' },
  ipa: { icon: '👂', name: 'Ouvido afiado', about: `Venci o Desafio Final da IPA e conheço todos os sons do ${COURSE.name}.`, title: 'Ouvido afiado!', mark: 'IPA' },
  whoami: { icon: '🕵️', name: 'Lupa de ouro', about: `Ganhei 🥇 em todos os baralhos do ${GUESS_GAME} da Autoescola.`, title: 'Ganhei a Lupa de ouro!', mark: 'BARALHOS' },
  rival: { icon: RIVAL.icon, name: RIVAL.name, about: `Venci o ${RIVAL.name}, o rival da Oficina.`, title: `Venci o ${RIVAL.name}!`, mark: 'OFICINA' },
  reward: { icon: '🎁', name: 'Recompensa', about: 'Minha recompensa por vencer o chefão da cidade.', title: 'Recompensa liberada!', mark: 'WORDTRIP' },
  final: { icon: '🗝️', name: TROPHY, about: `Venci o Chefão Final e cheguei a ${COURSE.destination}.`, title: `Ganhei a ${TROPHY}!`, mark: 'CHEFÃO FINAL' },
  platinum: { icon: '💎', name: 'Platina', about: 'Ganhei ouro em todas as provas da viagem, da Autoescola e da lojinha.', title: 'Platina conquistada!', mark: 'PLATINA' },
  legend: { icon: '🌟', name: 'Lenda da Estrada', about: 'Fiz 100% em todas as provas do app.', title: 'Sou Lenda da Estrada!', mark: '100%' },
}

const ALL_BOSSES: Partial<Record<TrailAchievement, TrailBoss['trail']>> = {
  grammar: 'Gramática', wildcards: 'Palavras-coringa', directions: 'Direções', dictation: 'Ditado',
}
const TRAILS: TrailAchievement[] = ['grammar', 'wildcards', 'numbers', 'directions', 'dictation', 'ipa', 'whoami']
export const isTrailAchievement = (id: string): id is TrailAchievement => (TRAILS as string[]).includes(id)
export const badgeId = (id: TrailAchievement) => `badge:${id}`

/** The day the last of these rows was won, or undefined while one is missing. */
function allWonAt(ids: string[], lessons: Map<string, SchoolLesson>): Date | undefined {
  const dates = ids.map((id) => lessons.get(id)?.passedAt)
  return dates.length && dates.every((d) => d) ? new Date(Math.max(...dates.map((d) => d!.getTime()))) : undefined
}

/** The day the last card of the golden decks was played, or undefined while a deck isn't gold. */
function decksWonAt(lessons: SchoolLesson[]): Date | undefined {
  const records = cardRecords(lessons)
  const decks = DECKS.filter((d) => d.cards.length)
  if (!decks.length || !decks.every((d) => deckMedal(deckScore(d, records), d) === MEDALS[0].medal)) return undefined
  const cards = new Set(decks.flatMap((d) => d.cards.map((c) => recordId(c.id))))
  const played = lessons.filter((l) => cards.has(l.id) && l.playedAt).map((l) => l.playedAt!.getTime())
  return played.length ? new Date(Math.max(...played)) : undefined
}

/** When each trail's conquest was won: the day kept, or the day its last boss fell. */
export function trailAchievements(lessons: SchoolLesson[]): Map<TrailAchievement, Date> {
  const byId = new Map(lessons.map((l) => [l.id, l]))
  const won = new Map<TrailAchievement, Date>()
  for (const id of TRAILS) {
    const trail = ALL_BOSSES[id]
    const at = byId.get(badgeId(id))?.passedAt
      ?? (id === 'whoami' ? decksWonAt(lessons)
        : id === 'numbers' ? byId.get(numberLessonId(FINAL_BOSS.id))?.passedAt
        : id === 'ipa' ? byId.get(lessonId(RANGER.id))?.passedAt
        : allWonAt(TRAIL_BOSSES.filter((b) => b.trail === trail).map((b) => b.id), byId))
    if (at) won.set(id, at)
  }
  return won
}

/** The conquests won and not kept yet, as the rows to save. */
export function badgesToKeep(lessons: SchoolLesson[]): SchoolLesson[] {
  const kept = new Set(lessons.map((l) => l.id))
  return [...trailAchievements(lessons)].filter(([id]) => !kept.has(badgeId(id))).map(([id, passedAt]) => ({ id: badgeId(id), best: 0, total: 0, passedAt }))
}

/** One conquest on the Mural. */
export interface MuralItem {
  key: string
  id: AchievementId
  name: string
  at: Date
  /** The word on the postmark: the trail, or the city that gave the reward. */
  mark: string
  about: string
  /** The learner's own reward, written on the sign of the present. */
  sign?: string
}

/** Everything on the Mural, in no particular order. `cityName` names the city of a reward. */
export function muralItems({ lessons, attempts, rewards, cityName }: {
  lessons: SchoolLesson[]; attempts: BossAttempt[]; rewards: Reward[]; cityName: (phaseId: string) => string | undefined
}): MuralItem[] {
  const item = (id: AchievementId, at: Date, extra: Partial<MuralItem> = {}): MuralItem => {
    const { name, mark, about } = ACHIEVEMENTS[id]
    return { key: id, id, name, mark, about, at, ...extra }
  }
  const license = attempts.filter((a) => a.phaseId === EXAM_ID && a.passed).sort((a, b) => a.at.getTime() - b.at.getTime())[0]
  const trophyAt = finalTrophyAt(attempts)
  return [
    ...(trophyAt ? [item('final', trophyAt)] : []),
    ...(license ? [item('license', license.at)] : []),
    ...[...trailAchievements(lessons)].map(([id, at]) => item(id, at)),
    ...rivalWins(lessons).map((win, i) => item('rival', win.passedAt!, { key: win.id, ...(i > 0 ? { about: `Venci o ${RIVAL.name} pela ${i + 1}ª vez.` } : {}) })),
    ...rewards.filter((r) => r.claimedAt).map((r) => {
      const city = cityName(r.phaseId)
      return item('reward', r.claimedAt!, { key: r.phaseId, name: r.text, sign: r.text, ...(city ? { mark: city.toUpperCase(), about: `Minha recompensa por vencer o chefão de ${city}.` } : {}) })
    }),
  ]
}
