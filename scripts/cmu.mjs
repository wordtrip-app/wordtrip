// The CMU Pronouncing Dictionary, shared by the scripts that build the IPA tables.

import { readFileSync } from 'node:fs'

/** Word → phones, from the path to cmudict.dict (only the first pronunciation of each word). */
export function readCmu(path) {
  const cmu = new Map()
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    const [word, ...phones] = line.split('#')[0].trim().split(/\s+/)
    if (word && !word.includes('(') && !cmu.has(word)) cmu.set(word, phones)
  }
  return cmu
}

const VOWELS = {
  AA: 'ɑː', AE: 'æ', AO: 'ɔː', AW: 'aʊ', AY: 'aɪ', EH: 'e', EY: 'eɪ', IH: 'ɪ', IY: 'iː', OW: 'oʊ', OY: 'ɔɪ', UH: 'ʊ', UW: 'uː',
}
const CONSONANTS = {
  B: 'b', CH: 'tʃ', D: 'd', DH: 'ð', F: 'f', G: 'ɡ', HH: 'h', JH: 'dʒ', K: 'k', L: 'l', M: 'm', N: 'n', NG: 'ŋ', P: 'p',
  R: 'r', S: 's', SH: 'ʃ', T: 't', TH: 'θ', V: 'v', W: 'w', Y: 'j', Z: 'z', ZH: 'ʒ',
}
const ONSETS = new Set(['pl', 'pr', 'bl', 'br', 'tr', 'dr', 'kl', 'kr', 'ɡl', 'ɡr', 'fl', 'fr', 'θr', 'ʃr', 'sp', 'st', 'sk', 'sl', 'sm', 'sn', 'sw', 'tw', 'kw'])

/** CMU phones → US IPA, with a primary stress mark when the word has more than one syllable. */
export function cmuToUs(phones) {
  const parts = phones.map((p) => {
    const base = p.replace(/\d/, '')
    const stress = p.match(/\d/)?.[0]
    if (base === 'AH') return { ipa: stress === '0' ? 'ə' : 'ʌ', vowel: true, stress }
    if (base === 'ER') return { ipa: stress === '0' ? 'ɚ' : 'ɝː', vowel: true, stress }
    if (base === 'IY' && stress === '0') return { ipa: 'i', vowel: true, stress }
    if (VOWELS[base]) return { ipa: VOWELS[base], vowel: true, stress }
    return { ipa: CONSONANTS[base] ?? '', vowel: false }
  })
  const vowels = parts.filter((p) => p.vowel)
  if (vowels.length > 1) {
    const i = parts.findIndex((p) => p.vowel && p.stress === '1')
    if (i >= 0) {
      let at = i
      if (i > 0 && !parts[i - 1].vowel) {
        at = i - 1
        if (i >= 2 && !parts[i - 2].vowel && ONSETS.has(parts[i - 2].ipa + parts[i - 1].ipa)) at = i - 2
      }
      parts.splice(at, 0, { ipa: 'ˈ', vowel: false })
    }
  }
  return parts.map((p) => p.ipa).join('')
}
