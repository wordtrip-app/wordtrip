import type { WildcardChallenge } from '../../types.ts'
import { darChallenge } from './dar.ts'
import { dejarChallenge } from './dejar.ts'
import { echarChallenge } from './echar.ts'
import { hacerChallenge } from './hacer.ts'
import { llevarChallenge } from './llevar.ts'
import { ponerChallenge } from './poner.ts'
import { quedarChallenge } from './quedar.ts'
import { tenerChallenge } from './tener.ts'

/** 🃏 Palavras-coringa of the Spanish course, in trail order. */
export const wildcards: WildcardChallenge[] = [
  hacerChallenge, tenerChallenge, darChallenge, ponerChallenge, quedarChallenge, dejarChallenge, llevarChallenge, echarChallenge,
]
