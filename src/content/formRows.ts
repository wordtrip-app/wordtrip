import type { Sense } from './types.ts'

// What "Mais sobre a palavra" shows of a Spanish or French word: es/formRows.ts and fr/formRows.ts.

/** Each form with its label: ["Plural", "las casas"]. */
export type FormRow = [label: string, shown: string]
/** What the table reads from a card. */
export type FormWord = Pick<Sense, 'lemma' | 'pos' | 'gender' | 'ipaUS'>

export interface FormTable {
  title: string
  badge?: string
  irregular?: boolean
  rows: FormRow[]
  /** The other tenses of a verb, folded. */
  more?: FormRow[]
}
