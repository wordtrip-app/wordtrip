import type { WildcardChallenge } from '../../types.ts'
import { getChallenge } from './get.ts'
import { takeChallenge } from './take.ts'

/** 🃏 Palavras-coringa, in trail order. make, have, go, put, keep and come come next. */
export const wildcards: WildcardChallenge[] = [getChallenge, takeChallenge]
