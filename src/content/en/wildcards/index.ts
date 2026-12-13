import type { WildcardChallenge } from '../../types.ts'
import { getChallenge } from './get.ts'
import { takeChallenge } from './take.ts'
import { makeChallenge } from './make.ts'
import { haveChallenge } from './have.ts'
import { goChallenge } from './go.ts'
import { putChallenge } from './put.ts'
import { keepChallenge } from './keep.ts'
import { comeChallenge } from './come.ts'

/** 🃏 Palavras-coringa, in trail order. */
export const wildcards: WildcardChallenge[] = [getChallenge, takeChallenge, makeChallenge, haveChallenge, goChallenge, putChallenge, keepChallenge, comeChallenge]
