/**
 * Whether an answer field may take the focus when its question shows: only with a mouse (a
 * computer). On a phone the focus opens the keyboard over the card, before the learner has read it.
 */
export const FOCUS_ANSWER = typeof window !== 'undefined' && !!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
