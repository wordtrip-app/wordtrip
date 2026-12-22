import { describe, expect, it } from 'vitest'
import { getSense } from '../content/index.ts'
import type { Sense } from '../content/types.ts'
import { wordMiss } from '../workshop/workshop.ts'
import { autoGrade, autoReason } from './autoGrade.ts'
import { isCardSynonym } from './synonym.ts'

const card = (lemma: string, pos: Sense['pos'], ...synonyms: string[]) => ({ lemma, pos, synonyms })

describe('a synonym as the answer', () => {
  it('accepts the synonym written on the card', () => {
    const customer = getSense('en:customer:n:1')!
    expect(isCardSynonym(customer, ' Client ', 'customer')).toBe(true)
    expect(isCardSynonym(customer, 'buyer', 'customer')).toBe(false)
    expect(isCardSynonym(customer, '', 'customer')).toBe(false)
  })
  it('accepts it in the form the sentence asks for', () => {
    expect(isCardSynonym(card('customer', 'noun', 'client'), 'clients', 'customers')).toBe(true)
    expect(isCardSynonym(card('invite', 'verb', 'ask'), 'asked', 'invited')).toBe(true)
    expect(isCardSynonym(card('answer', 'verb', 'reply'), 'replies', 'answers')).toBe(true)
    expect(isCardSynonym(card('watch', 'verb', 'see'), 'seen', 'watched')).toBe(true)
    // A verb the app has no forms for follows the regular rules.
    expect(isCardSynonym(card('lose', 'verb', 'misplace'), 'misplaced', 'lost')).toBe(true)
  })
  it('does not accept another form, or a misspelled synonym', () => {
    expect(isCardSynonym(card('customer', 'noun', 'client'), 'clients', 'customer')).toBe(false)
    expect(isCardSynonym(card('customer', 'noun', 'client'), 'cliente', 'customer')).toBe(false)
  })
  it('counts as Difícil and never as a missed word', () => {
    const input = { correct: false, typed: true, typo: false, usedTranslation: false, usedHint: false, synonym: true, isNew: true, superEasyAllowed: true }
    expect(autoGrade(input)).toBe('hard')
    expect(autoReason(input)).toContain('sinônimo')
    expect(wordMiss({ correct: false, errorKind: 'synonym' })).toBe(false)
    expect(wordMiss({ correct: false, errorKind: 'word' })).toBe(true)
  })
})
