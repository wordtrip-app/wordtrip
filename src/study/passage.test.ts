import { describe, expect, it } from 'vitest'
import type { Passage } from '../content/types.ts'
import { allRight, blankNumbers, blankOptions, checkBlank, passagePieces, referenceOptions, sentenceOf, sentenceWithBlank, ptWithBlanks, passageVerses, textWithPauses, verseNumbers, worstGrade } from './passage.ts'

const john: Passage = {
  reference: 'John 3:16',
  referencePt: 'João 3:16',
  text: 'For God so loved the world, that he gave his one and only Son, that whoever believes in him should not perish, but have eternal life.',
  pt: 'Porque Deus amou o mundo de tal maneira…',
  blanks: [{ answer: 'eternal', isNew: true }, { answer: 'perish', isNew: false }],
}

describe('Bible passages', () => {
  it('numbers the blanks in reading order, whatever their order in the data', () => {
    const blanks = passagePieces(john).filter((p) => 'blank' in p)
    expect(blanks).toEqual([{ blank: 1 }, { blank: 0 }])
  })

  it('reads the verse numbers of a reference', () => {
    expect(verseNumbers('John 3:16')).toEqual([16])
    expect(verseNumbers('1 John 4:7-9')).toEqual([7, 8, 9])
    expect(verseNumbers('Exodus 20:3, 12-15')).toEqual([3, 12, 13, 14, 15])
  })

  it('cuts the passage into verses, each with its blanks and its translation', () => {
    const p: Passage = {
      reference: 'Psalm 23:1-2', referencePt: 'Salmos 23:1-2', verseStarts: [['He makes'], ['Ele me faz']],
      text: 'The LORD is my shepherd. He makes me lie down in green pastures.', pt: 'O Senhor é o meu pastor. Ele me faz deitar em pastos verdes.',
      blanks: [{ answer: 'pastures', isNew: true, ptWords: 'pastos' }, { answer: 'shepherd', isNew: false, ptWords: 'pastor' }],
    }
    const verses = passageVerses(p)
    expect(verses).toEqual([
      { number: 1, pieces: [{ text: 'The LORD is my ' }, { blank: 1 }, { text: '. ' }], pt: 'O Senhor é o meu pastor.' },
      { number: 2, pieces: [{ text: 'He makes me lie down in green ' }, { blank: 0 }, { text: '.' }], pt: 'Ele me faz deitar em pastos verdes.' },
    ])
    expect(ptWithBlanks(p, verses[1].pt)).toBe('Ele me faz deitar em ____² verdes.')
  })

  it('opens one blank and fills the other for the word card sentence', () => {
    expect(sentenceWithBlank(john, 0)).toContain('should not perish, but have ____ life.')
  })

  it('finds a whole word only (not "rest" inside "restores")', () => {
    const p: Passage = { ...john, text: 'He restores my soul, and gives me rest.', blanks: [{ answer: 'rest', isNew: true }] }
    expect(sentenceWithBlank(p, 0)).toBe('He restores my soul, and gives me ____.')
  })

  it('finds the sentence a tapped word is in', () => {
    expect(sentenceOf('Be still. I will rest, and rest again; it is good.', 'Rest')).toBe('I will rest, and rest again;')
    expect(sentenceOf('He restores my soul.', 'rest')).toBe('He restores my soul.')
  })

  it('gives 4 options of the same shape and case', () => {
    const options = blankOptions({ answer: 'Knock', isNew: true }, ['seek', 'pastures', 'lamp', 'wicked', 'hills', 'knock'], () => 0.3)
    expect(options).toHaveLength(4)
    expect(options).toContain('Knock')
    expect(options.every((o) => o[0] === o[0].toUpperCase())).toBe(true)
    expect(options.filter((o) => o.toLowerCase() === 'knock')).toHaveLength(1)
  })

  it('checks a typed word like any card (any case), and a chosen option only as the word itself', () => {
    expect(checkBlank({ answer: 'eternal', isNew: true }, 'eternl', true)).toBe('wrong')
    expect(checkBlank({ answer: 'eternal', isNew: true }, 'Eternal', true)).toBe('correct')
    expect(checkBlank({ answer: 'eternal', isNew: true }, 'external', false)).toBe('wrong')
  })

  it('asks the reference among 4 different ones', () => {
    const options = referenceOptions('John 3:16', ['John 3:16', 'Psalm 23:1-4', 'Proverbs 3:5-6', 'John 14:6', 'Romans 8:28'], () => 0.5)
    expect(new Set(options).size).toBe(4)
    expect(options).toContain('John 3:16')
  })

  it('counts the card as right only with every blank right', () => {
    expect(allRight(['correct', 'typo'])).toBe(true)
    expect(allRight(['correct', 'wrong'])).toBe(false)
    expect(allRight(['correct', null])).toBe(false)
  })
})

describe('Bible passage grade and numbers', () => {
  it('takes the worst blank as the grade of the card', () => {
    expect(worstGrade(['easy', 'good'])).toBe('good')
    expect(worstGrade(['easy', 'again'])).toBe('again')
  })

  it('numbers each blank by its place in the text', () => {
    expect(blankNumbers(john)).toEqual([2, 1])
  })

  it('leaves the answers out of the translation shown before answering', () => {
    const p = { ...john, pt: 'para que todo aquele não pereça, mas tenha a vida eterna.', blanks: [{ ...john.blanks[0], ptWords: 'eterna' }, { ...john.blanks[1], ptWords: 'pereça' }] }
    expect(ptWithBlanks(p)).toBe('para que todo aquele não ____¹, mas tenha a vida ____².')
  })

  it('reads the passage with a pause where each blank is', () => {
    expect(textWithPauses(john)).toContain('should not …, but have … life.')
  })
})
