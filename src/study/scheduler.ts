import { createEmptyCard, fsrs, Rating, State, type Card as FsrsCard, type Grade } from 'ts-fsrs'
import type { AnswerMode, CardSource, FsrsCard as StoredCard, StudyCard } from '../db/db.ts'

const scheduler = fsrs({ enable_fuzz: true })

/** Interval (days) from which a sense counts as learned (green). */
export const LEARNED_DAYS = 21

/** Traffic light: red = discovering (answered wrong or forgotten), yellow = learning, green = learned.
 * A card never answered has no light at all. */
export type Light = 'discovering' | 'learning' | 'learned'

/** The stored FSRS card, plus whether its last answer was wrong. */
export type TrackedCard = StoredCard

/** Same calendar day (the learner's local time). */
const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString()

/** Whether the card was already answered earlier on this calendar day. */
export const answeredToday = (card: FsrsCard, now: Date) => !!card.last_review && sameDay(new Date(card.last_review), now)

/**
 * Same-day repeats (Revisões, Revisitar a cidade, Treinar…) can't fake learning: green needs the
 * passing of time. Measured with ts-fsrs, repeated Easy answers in one afternoon stretch an 11-day
 * interval to 25+, and even repeated Good answers near 21 days can cross it through the fuzz.
 * So, for a card answered earlier today:
 * - already in review (graduated): a right answer leaves its schedule as it is; a wrong one counts;
 * - still in its first steps (or relearning): Easy counts as Good, so the steps go on normally.
 * Returns null when the answer must not move the schedule. Invisible to the learner.
 */
export function effectiveRating(card: FsrsCard, now: Date, rating: Grade): Grade | null {
  if (!answeredToday(card, now)) return rating
  if (card.state === State.Review) return rating === Rating.Again ? rating : null
  return rating === Rating.Easy ? Rating.Good : rating
}

/** One FSRS step that also remembers whether the answer was wrong. */
function step(card: FsrsCard, now: Date, rating: Grade): TrackedCard {
  const effective = effectiveRating(card, now, rating)
  if (effective === null) return { ...card, missed: false }
  return { ...scheduler.next(card, now, effective).card, missed: effective === Rating.Again }
}

export function newStudyCard(senseId: string, source: CardSource, now: Date, mode: AnswerMode = 'choice'): StudyCard {
  return {
    id: `${senseId}#meaning`,
    senseId,
    kind: 'meaning',
    mode,
    choiceStreak: 0,
    typingFailStreak: 0,
    source,
    fsrs: createEmptyCard(now),
    createdAt: now,
  }
}

/** Traffic-light state of a card: none while it was never answered, red after a wrong answer
 * (until the next right one), then yellow, and green from an interval of 21 days. */
export function lightOf(card: TrackedCard): Light | undefined {
  if (card.state === State.New) return undefined
  // Older cards don't know their last answer: keep the old rule for them until they are answered again.
  if (card.missed ?? card.state !== State.Review) return 'discovering'
  return card.state === State.Review && card.scheduled_days >= LEARNED_DAYS ? 'learned' : 'learning'
}

/** Adds a card to traffic-light counts; a card never answered is left out. */
export function addLight(counts: Record<Light, number>, card: TrackedCard) {
  const light = lightOf(card)
  if (light) counts[light]++
}

/**
 * Whether a card counts toward a boss: yellow or green, exactly what the screens say ("80% em 🟡/🟢").
 * City bosses also need a share of green cards (see bossGoals).
 * Until 1.37 it also needed the card past its first steps, so a yellow card could be left out.
 */
export const countsForBoss = (card: FsrsCard) => {
  const light = lightOf(card)
  return light === 'learning' || light === 'learned'
}

/** Probability (0–1) that the learner still remembers the card now. */
export function retrievability(card: FsrsCard, now: Date): number {
  if (card.state === State.New) return 0
  return scheduler.get_retrievability(card, now, false)
}

export interface ReviewResult {
  card: StudyCard
}

/** The longest interval (days) of a card never typed right: one day short of green. */
export const UNTYPED_MAX_DAYS = LEARNED_DAYS - 1

/**
 * Green needs proof: a card only reaches 21 days after a right typed answer. Without one, a longer
 * interval is cut to 20 days (still yellow), and the card's next appearance asks for typing.
 */
function capUntyped(card: FsrsCard, now: Date): FsrsCard {
  if (card.state !== State.Review || card.scheduled_days <= UNTYPED_MAX_DAYS) return card
  return { ...card, scheduled_days: UNTYPED_MAX_DAYS, due: new Date(now.getTime() + UNTYPED_MAX_DAYS * 86_400_000) }
}

/** Difícil on a review that needed help: the share of the last interval the card comes back in, and its bounds. */
export const HARD_REVIEW = { share: 1 / 4, minDays: 2, maxDays: UNTYPED_MAX_DAYS } as const

/**
 * FSRS reads Difícil as "recalled with effort" and still stretches the interval (a 60-day green
 * card would come back in about 4 months). When the learner needed help or the options to recall a
 * card already in review, the word comes back in a quarter of its last interval instead, between 2
 * and 20 days (yellow), and its stability drops to that interval so the next answers grow from there.
 */
export function shrinkAfterHardReview(before: FsrsCard, after: TrackedCard, now: Date): TrackedCard {
  if (before.state !== State.Review || after.state !== State.Review || answeredToday(before, now)) return after
  const { share, minDays, maxDays } = HARD_REVIEW
  const days = Math.min(maxDays, Math.max(minDays, Math.round(before.scheduled_days * share)))
  if (days >= after.scheduled_days) return after
  return {
    ...after,
    scheduled_days: days,
    due: new Date(now.getTime() + days * 86_400_000),
    stability: Math.min(after.stability, days),
  }
}

/**
 * Applies an answer to a card: FSRS scheduling plus the multiple-choice → typing rule.
 * - A card never typed right goes to typing after 1 right choice with score ≥ 7 ("Bom"/"Fácil"),
 *   so an easy first answer is checked again, typed, at the next review (about 10 days later);
 *   until then its interval stays under green (capUntyped), and reaching that cap also asks for typing.
 * - A card that was typed right before and fell back to choice needs 2 right choices in a row (≥ 7).
 * - 2 typing failures in a row → back to choice.
 */
export function applyReview(
  card: StudyCard,
  rating: Grade,
  score: number,
  correct: boolean,
  now: Date,
  /** Difícil on a review that needed help or the options: see shrinkAfterHardReview. */
  opts: { shrinkHard?: boolean } = {},
): StudyCard {
  let next = step(card.fsrs, now, rating)
  if (opts.shrinkHard && rating === Rating.Hard) next = shrinkAfterHardReview(card.fsrs, next, now)
  let { mode, choiceStreak, typingFailStreak } = card
  const typedRight = card.typedRight || (mode === 'typing' && correct)

  if (mode === 'choice') {
    choiceStreak = correct && score >= 7 ? choiceStreak + 1 : 0
    const capped = !typedRight && next.state === State.Review && next.scheduled_days > UNTYPED_MAX_DAYS
    if (choiceStreak >= (typedRight ? 2 : 1) || capped) {
      mode = 'typing'
      choiceStreak = 0
      typingFailStreak = 0
    }
  } else {
    typingFailStreak = correct ? 0 : typingFailStreak + 1
    if (typingFailStreak >= 2) {
      mode = 'choice'
      typingFailStreak = 0
      choiceStreak = 0
    }
  }
  if (!typedRight) next = { ...capUntyped(next, now), missed: next.missed }

  return { ...card, fsrs: next, mode, choiceStreak, typingFailStreak, ...(typedRight ? { typedRight } : {}) }
}

/** Plain FSRS step, for cards outside the word route (e.g. IPA sounds). */
export function scheduleFsrs(card: FsrsCard, now: Date, rating: Grade): TrackedCard {
  return step(card, now, rating)
}

/** "Já sei": the learner answered a new card right on the first try, without help. */
export function applyKnownShortcut(card: StudyCard, now: Date): StudyCard {
  const once = step(card.fsrs, now, Rating.Easy)
  return { ...card, fsrs: once, mode: 'typing', choiceStreak: 0, typingFailStreak: 0, typedRight: true }
}

/** Super Fácil (automatic grading): the first green interval, in days. */
export const SUPER_EASY_DAYS = { min: 21, max: 30 } as const

/**
 * "Super Fácil" (automatic grading): a new card typed exactly from the English definition, with no
 * help at all, goes straight to green, back in 21–30 days. The stability is raised to match, so the
 * first review is due when FSRS expects about 90% recall; a miss there sends it to red as usual.
 */
export function applySuperEasy(card: StudyCard, now: Date, random = Math.random, range: { min: number; max: number } = SUPER_EASY_DAYS): StudyCard {
  const once = step(card.fsrs, now, Rating.Easy)
  const days = range.min + Math.floor(random() * (range.max - range.min + 1))
  const fsrs = {
    ...once,
    state: State.Review,
    stability: Math.max(once.stability, days),
    scheduled_days: days,
    due: new Date(now.getTime() + days * 86_400_000),
  }
  return { ...card, fsrs, mode: 'typing', choiceStreak: 0, typingFailStreak: 0, typedRight: true }
}
