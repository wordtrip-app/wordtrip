import type { WildcardChallenge } from '../../types.ts'
import { getChallenge } from './get.ts'
import { takeChallenge } from './take.ts'
import { makeChallenge } from './make.ts'
import { haveChallenge } from './have.ts'
import { goChallenge } from './go.ts'

/** 🃏 Palavras-coringa, in trail order. put, keep and come come next. */
export const wildcards: WildcardChallenge[] = [getChallenge, takeChallenge, makeChallenge, haveChallenge, goChallenge]
