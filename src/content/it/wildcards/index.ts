import type { WildcardChallenge } from '../../types.ts'
import { fareChallenge } from './fare.ts'
import { prendereChallenge } from './prendere.ts'
import { mettereChallenge } from './mettere.ts'
import { dareChallenge } from './dare.ts'
import { stareChallenge } from './stare.ts'
import { tenereChallenge } from './tenere.ts'
import { andareChallenge } from './andare.ts'
import { passareChallenge } from './passare.ts'

/** 🃏 Palavras-coringa of the Italian course, in trail order. */
export const wildcards: WildcardChallenge[] = [
  fareChallenge, prendereChallenge, mettereChallenge, dareChallenge, stareChallenge, tenereChallenge, andareChallenge, passareChallenge,
]
