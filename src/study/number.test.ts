import { describe, expect, it } from 'vitest'
import { allSenses } from '../content/index.ts'
import { formSlot } from './examples.ts'
import { pluralForced, withNumberAccepted } from './number.ts'

describe('pluralForced', () => {
  it('says no when the singular also fits', () => {
    for (const text of [
      'I play soccer with my ____ on Fridays.',
      'Wash your ____ before you eat.',
      'Do you have any ____ for dinner?',
      'My ____ and I are going to the beach.',
      'You are my best ____.',
      'My ____ hurt after the long walk.',
    ]) expect(pluralForced(text), text).toBe(false)
  })

  it('says yes when the sentence only works with a plural', () => {
    for (const text of [
      'I play soccer with all my ____ on Fridays.',
      'We can see three ____ from our window.',
      'These ____ are the best I have ever eaten!',
      'The ____ in the old town are narrow.',
      'Rio and Salvador are beautiful ____.',
      'The ____ at this hospital speak English.',
      '____ sleep a lot during the day.',
      'We visit new ____ every vacation.',
      'Bats live in dark ____.',
      "Don't climb on the ____. They are wet.",
      'Cuba is only ninety ____ from Key West.',
    ]) expect(pluralForced(text), text).toBe(true)
  })

  it('lets food words be a mass ("Cutting onion makes me cry")', () => {
    expect(pluralForced('Cutting ____ always makes me cry.', true)).toBe(false)
  })
})

describe('withNumberAccepted', () => {
  it('accepts the singular when the plural is not forced', () => {
    const e = withNumberAccepted('friend', { text: 'I meet my ____ on Fridays.', answer: 'friends' })
    expect(e.accepted).toEqual(['friend'])
  })

  it('keeps sentences that force the plural, or have a singular answer', () => {
    const forced = { text: 'I meet my two ____ on Fridays.', answer: 'friends' }
    expect(withNumberAccepted('friend', forced)).toBe(forced)
    const singular = { text: 'He is a ____ from work.', answer: 'friend' }
    expect(withNumberAccepted('friend', singular)).toBe(singular)
  })

  it('keeps the capital letter at the start of a sentence', () => {
    expect(withNumberAccepted('whale', { text: '____ swim in this bay.', answer: 'Whales' }).accepted).toBeUndefined()
    expect(withNumberAccepted('bean', { text: '____ with rice, please.', answer: 'Beans' }, true).accepted).toEqual(['Bean'])
  })

  it('leaves no card demanding a plural that the sentence does not force', () => {
    const ambiguous = allSenses().flatMap((s) => s.pos !== 'noun' || s.lemma.includes(' ') ? [] : s.examples
      .filter((e) => formSlot(s.lemma.toLowerCase(), e.answer) === 'plural')
      .filter((e) => !pluralForced(e.text, s.topics.includes('food')) && !(e.accepted ?? []).some((a) => a.toLowerCase() === s.lemma.toLowerCase()))
      .map((e) => `${s.id}: ${e.text}`))
    expect(ambiguous).toEqual([])
  })
})
