import type { WildcardChallenge } from '../../types.ts'
import { faireChallenge } from './faire.ts'
import { avoirChallenge } from './avoir.ts'
import { prendreChallenge } from './prendre.ts'
import { mettreChallenge } from './mettre.ts'
import { passerChallenge } from './passer.ts'
import { donnerChallenge } from './donner.ts'
import { tenirChallenge } from './tenir.ts'
import { tomberChallenge } from './tomber.ts'

/** 🃏 Palavras-coringa of the French course, in trail order. */
export const wildcards: WildcardChallenge[] = [
  faireChallenge, avoirChallenge, prendreChallenge, mettreChallenge, passerChallenge, donnerChallenge, tenirChallenge, tomberChallenge,
]
