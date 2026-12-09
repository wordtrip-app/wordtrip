import { describe, expect, it } from 'vitest'
import { allSenses } from '../index.ts'
import { adjectiveForms, NOUN_PLURALS, pluralNote } from './wordForms.ts'

const forms = (lemma: string, us: string, uk = us) => adjectiveForms(lemma, us, uk)

describe('adjective comparison', () => {
  it('follows the spelling rules', () => {
    expect(forms('big', 'bɪɡ')).toMatchObject({ kind: 'double', comparative: 'bigger', superlative: 'biggest' })
    expect(forms('cheap', 'tʃiːp')).toMatchObject({ kind: 'er', comparative: 'cheaper', superlative: 'cheapest' })
    expect(forms('nice', 'naɪs')).toMatchObject({ kind: 'e', comparative: 'nicer', superlative: 'nicest' })
    expect(forms('easy', 'ˈiːzi')).toMatchObject({ kind: 'y', comparative: 'easier', superlative: 'easiest' })
    expect(forms('simple', 'ˈsɪmpəl')).toMatchObject({ comparative: 'simpler', superlative: 'simplest' })
    expect(forms('shy', 'ʃaɪ')).toMatchObject({ comparative: 'shyer' })
    expect(forms('new', 'nuː')).toMatchObject({ comparative: 'newer' })
    expect(forms('dry', 'draɪ')).toMatchObject({ comparative: 'drier', superlative: 'driest' })
    expect(forms('red', 'red')).toMatchObject({ comparative: 'redder' })
  })

  it('uses more/most for long adjectives and -ed ones', () => {
    expect(forms('famous', 'ˈfeɪməs')).toMatchObject({ kind: 'more', comparative: 'more famous', superlative: 'most famous' })
    expect(forms('scared', 'skerd')).toMatchObject({ kind: 'more' })
    expect(forms('hard-working', 'ˌhɑːrd ˈwɝːkɪŋ')).toMatchObject({ kind: 'more' })
  })

  it('knows the irregular ones and skips adjectives that are not compared', () => {
    expect(forms('good', 'ɡʊd')).toMatchObject({ kind: 'irregular', comparative: 'better', superlative: 'best' })
    expect(forms('bad', 'bæd')).toMatchObject({ comparative: 'worse', superlative: 'worst' })
    expect(forms('vegan', 'ˈviːɡən')).toBeUndefined()
    expect(forms('unique', 'juˈniːk')).toBeUndefined()
  })

  it('derives the IPA from the lemma', () => {
    expect(forms('big', 'bɪɡ')?.ipa.comparative).toEqual(['ˈbɪɡɚ', 'ˈbɪɡə'])
    expect(forms('simple', 'ˈsɪmpəl')?.ipa.superlative[0]).toBe('ˈsɪmplɪst')
    expect(forms('young', 'jʌŋ')?.ipa.comparative[0]).toBe('ˈjʌŋɡɚ')
    expect(forms('sore', 'sɔːr', 'sɔː')?.ipa.comparative).toEqual(['ˈsɔːrɚ', 'ˈsɔːrə'])
  })

  it('gives every adjective in the content a comparison or a reason to skip it', () => {
    for (const s of allSenses().filter((x) => x.pos === 'adjective')) {
      const f = adjectiveForms(s.lemma, s.ipaUS, s.ipaUK)
      if (f) expect(f.comparative, s.lemma).toMatch(/^(more )?[a-z-]+$/)
    }
  })
})

describe('noun plurals', () => {
  it('lists only the plurals that break the rule', () => {
    expect(NOUN_PLURALS.life.plural).toBe('lives')
    expect(NOUN_PLURALS.car).toBeUndefined()
    for (const [lemma, p] of Object.entries(NOUN_PLURALS)) {
      if (p.kind === 'uncountable' || p.kind === 'plural-only') expect(pluralNote(lemma, p.kind), lemma).toBeTruthy()
      else expect(p.plural && p.ipa, lemma).toBeTruthy()
    }
  })
})
