import type { Sense } from '../../types.ts'
import { why } from '../explanations/helpers.ts'

/** A card that only the British trip has, with the text that compares it to the American word. */
export const explained = (s: Sense, text: string): Sense => ({ ...s, explanation: why(text) })
