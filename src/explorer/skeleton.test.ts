import { describe, expect, it } from 'vitest'
import { gapOf, guessVerbForms, skeletonOfWord, skeletonProblems, withSentence, wordOfSkeleton, type Skeleton } from './skeleton.ts'

const base: Skeleton = {
  lemma: 'leave',
  ipa: '/liːv/',
  translationPt: 'sair, partir',
  sentences: [{ text: "The train leaves at nine o'clock.", pt: 'O trem sai às nove horas.' }, { text: 'She left early.', pt: '' }, { text: '', pt: '' }],
  definition: 'to go away from a place',
  meaningPt: 'ir embora de um lugar',
  pos: 'verb',
  forms: guessVerbForms('leave'),
  synonyms: ['go', 'depart'],
  synonym: 'depart',
  synonymPt: 'partir',
  antonym: 'arrive',
  antonymPt: 'chegar',
}

describe('guessVerbForms', () => {
  it('uses the irregular list and the spelling rules', () => {
    expect(guessVerbForms('leave')).toEqual({ thirdPerson: 'leaves', past: 'left', pastParticiple: 'left', ing: 'leaving', irregular: true })
    expect(guessVerbForms('stop')).toMatchObject({ thirdPerson: 'stops', past: 'stopped', ing: 'stopping', irregular: false })
    expect(guessVerbForms('study')).toMatchObject({ thirdPerson: 'studies', past: 'studied', ing: 'studying' })
    expect(guessVerbForms('watch')).toMatchObject({ thirdPerson: 'watches', past: 'watched' })
    expect(guessVerbForms('lie')).toMatchObject({ ing: 'lying' })
    expect(guessVerbForms('give up')).toMatchObject({ past: 'gave up', ing: 'giving up', irregular: true })
  })

  it('can force the regular rules', () => {
    expect(guessVerbForms('leave', true)).toMatchObject({ past: 'leaved', irregular: false })
  })
})

describe('gapOf', () => {
  it('finds the word or a form of it', () => {
    expect(gapOf(base.sentences[0], 'leave')).toMatchObject({ text: "The train ____ at nine o'clock.", answer: 'leaves', pt: 'O trem sai às nove horas.' })
  })

  it('uses the word the learner tapped', () => {
    expect(gapOf({ text: 'They split up last year.', pt: '', tapped: 1 }, 'break up')).toMatchObject({ text: 'They ____ up last year.', answer: 'split' })
    expect(gapOf({ text: 'They split up.', pt: '' }, 'break up')).toBeNull()
  })
})

describe('skeleton ↔ word', () => {
  it('needs the meaning and a first sentence with its blank', () => {
    expect(skeletonProblems(base)).toEqual([])
    expect(skeletonProblems({ ...base, definition: ' ' })).toHaveLength(1)
    expect(skeletonProblems({ ...base, sentences: [{ text: 'Nothing here.', pt: '' }] })).toHaveLength(1)
  })

  it('saves up to three sentences and the extra facts, and reads them back', () => {
    const word = wordOfSkeleton(base)
    expect(word.gap.answer).toBe('leaves')
    expect(word.moreGaps).toEqual([{ text: '____ early.'.replace(/^/, 'She '), answer: 'left' }])
    expect(word).toMatchObject({ ipa: 'liːv', antonym: 'arrive', relatedPt: { depart: 'partir', arrive: 'chegar' }, synonyms: ['depart', 'go'] })
    const back = skeletonOfWord(word)
    expect(back.sentences.map((s) => s.text)).toEqual(["The train leaves at nine o'clock.", 'She left early.'])
    expect(back).toMatchObject({ synonym: 'depart', synonymPt: 'partir', antonymPt: 'chegar', forms: base.forms })
  })

  it('keeps verb forms only for verbs', () => {
    expect(wordOfSkeleton({ ...base, pos: 'noun', sentences: [{ text: 'Take a leave.', pt: '' }] }).forms).toBeUndefined()
  })
})

describe('fixed blank', () => {
  it('keeps a saved blank while the sentence stays the same', () => {
    const fixed = { text: 'We ____ last night.', answer: 'struck a deal' }
    const s = { text: 'We struck a deal last night.', pt: 'Fechamos', fixed }
    expect(gapOf(s, 'strike a deal')).toEqual({ ...fixed, pt: 'Fechamos' })
    expect(gapOf({ ...s, text: 'We struck a deal today.' }, 'strike')?.answer).toBe('struck')
  })
})

describe('withSentence', () => {
  it('writes an optional sentence a new word does not have yet', () => {
    const one = [{ text: 'She left early.', pt: '' }]
    expect(withSentence(one, 1, { text: 'He leaves.' })).toEqual([one[0], { text: 'He leaves.', pt: '' }])
    expect(withSentence(one, 2, { text: 'We left.' })).toEqual([one[0], { text: '', pt: '' }, { text: 'We left.', pt: '' }])
    expect(withSentence(one, 0, { pt: 'Ela saiu cedo.' })).toEqual([{ text: 'She left early.', pt: 'Ela saiu cedo.' }])
  })
})
