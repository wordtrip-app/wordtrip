import { passageVerses, ptWithBlanks, verseNumbers } from '../../study/passage.ts'
import { describe, expect, it, vi } from 'vitest'

// The Spanish course runs in developer mode with the language switched, so the saved choice has to
// be there before any module reads it.
vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'es' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved[k] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { DB_NAME } from '../../db/db.ts'
import type { DictionaryData } from '../../dictionary/dictionary.ts'
import { SpanishDictionary } from '../../dictionary/spanish.ts'
import { makeBossQuestions, MOTORHOME_UPGRADES, senseOfLine } from '../../game/boss.ts'
import { CUSTOMS_QUESTIONS, customsPool } from '../../game/customs.ts'
import { customsStatus } from '../../game/road.ts'
import { featureStatus, tripState } from '../../game/features.ts'
import { checkAnswer } from '../../study/answer.ts'
import { errorKind } from '../../study/errorKind.ts'
import { grammarTip } from '../../study/grammarTip.ts'
import { blankOptions, blankStarts } from '../../study/passage.ts'
import { distractors } from '../../study/session.ts'
import { isCardSynonym } from '../../study/synonym.ts'
import { allSenses, cities, getWildcardOfSense, packs, phases, wildcards } from '../index.ts'
import type { Dialogue } from '../types.ts'
import { allCities } from '../en/journey.ts'
import { packs as englishPacks } from '../en/packs/index.ts'
import { CUSTOMS_OFFICERS, STORIES } from '../stories.ts'
import { englishIpa, englishParts } from './english.ts'
import { inSpanishSlot, spanishPlural, spanishSlot } from './forms.ts'
import { spanishIpa } from './ipa.ts'
import { conjugate } from './verbs.ts'

const senses = phases.flatMap((p) => p.senses)

describe('the Spanish course', () => {
  it('serves only Spanish content, in a database of its own', () => {
    expect(DB_NAME).toBe('wordtrip-es-dev')
    expect(allSenses().every((s) => s.id.startsWith('es:'))).toBe(true)
    expect(wildcards.every((c) => c.id.startsWith('es:wild:'))).toBe(true)
    expect(packs.every((p) => p.id.startsWith('es:pack:'))).toBe(true)
  })
  it('plans 80 cities in legs of the English size, none of them on the English route', () => {
    expect(cities.map((c) => c.number)).toEqual(Array.from({ length: 80 }, (_, i) => i + 1))
    expect(['A1', 'A2', 'B1', 'B2'].map((l) => cities.filter((c) => c.cefr === l).length)).toEqual([12, 12, 26, 30])
    const english = new Set(allCities.slice(1).map((c) => c.name))
    expect(cities.slice(1).filter((c) => english.has(c.name))).toEqual([])
  })
  it('goes country by country and never comes back to one', () => {
    const countries = cities.map((c) => (c.region.length <= 2 ? 'Brasil' : c.region))
    // Andorra is the one detour: its roads lead to Spain or France, so the route comes back to Spain.
    const visits = countries.filter((c) => c !== 'Andorra').filter((c, i, all) => c !== all[i - 1])
    expect(new Set(visits).size).toBe(visits.length)
    // Every Aduana is a border: the next leg starts in another country.
    for (const last of [11, 23, 49]) expect(countries[last]).not.toBe(countries[last + 1])
  })
  it('has 50 senses, a boss and a curiosity in every city that is out', () => {
    expect(cities.filter((c) => c.available).map((c) => c.phaseId)).toEqual(phases.map((p) => p.id))
    for (const p of phases) {
      expect(p.senses).toHaveLength(50)
      expect(STORIES[p.id].boss.name).toBeTruthy()
      expect(STORIES[p.id].curiosity.es).toBeTruthy()
    }
    expect(new Set(senses.map((s) => s.id)).size).toBe(senses.length)
  })
  it('opens the map without the CNH and the parts with the Spanish bosses', () => {
    expect(tripState([], 'zero').license).toBe(true)
    const won = tripState([{ phaseId: 'es:a1:01', at: new Date(), correct: 20, total: 20, passed: true }], 'zero')
    expect(featureStatus('caravan', won)).toBe('open')
  })
})

describe('Spanish cards', () => {
  it.each(senses.map((s) => [s.id, s] as const))('%s', (_id, s) => {
    for (const field of [s.definition, s.definitionPt, s.translationPt, s.english, s.ipaUS, s.ipaUK]) expect(field).toBeTruthy()
    // Missing one? Run scripts/build-english-ipa.mjs.
    expect(englishIpa(s.english!).split(', '), 'IPA of the English word').toHaveLength(englishParts(s.english!).length)
    if (s.pos === 'noun') expect(s.gender).toBeTruthy()
    if (s.pos === 'verb') expect(conjugate(s.lemma)).not.toBeNull()
    expect(new Set(s.examples.map((e) => e.text)).size).toBeGreaterThanOrEqual(3)
    const before = new Set(s.definition.toLowerCase().split(/[^\p{L}]+/u))
    expect(before.has(s.lemma), 'the definition gives the word away').toBe(false)
    for (const e of s.examples) {
      expect(e.text.split('____')).toHaveLength(2)
      expect(e.pt).toBeTruthy()
      const a = e.answer.toLowerCase()
      expect(e.text.toLowerCase().split(/[^\p{L}_]+/u).includes(a), 'the sentence gives the answer away').toBe(false)
      const fits = a === s.lemma.toLowerCase() || spanishSlot(s.lemma, a) !== null
      expect(fits, `${e.answer} is a form of ${s.lemma}`).toBe(true)
      expect(before.has(a), `the definition gives "${a}" away`).toBe(false)
      // The options: three, different, and never the answer.
      const wrong = distractors(s, allSenses(), Math.random, e).map((w) => w.toLowerCase())
      expect(new Set([...wrong, a]).size).toBe(4)
      // "aña", "hombra": the feminine of any noun is not a word, so those options are written by hand.
      if (s.pos === 'noun' && /:f[sp]$/.test(spanishSlot(s.lemma, a) ?? '')) expect(e.wrong).toHaveLength(3)
    }
  })
})

describe('Spanish shop packs', () => {
  const all = packs.flatMap((p) => p.senses)
  const words = all.filter((s) => s.kind !== 'passage')
  const passages = all.filter((s) => s.kind === 'passage')
  const tokens = (t: string) => t.toLowerCase().split(/[^\p{L}_]+/u)

  it('has packs of 30 words, with the slug, shelf and theme of an English pack', () => {
    for (const p of packs) {
      const english = englishPacks.find((e) => e.id.replace('en:', 'es:') === p.id)
      expect(english, p.id).toBeTruthy()
      expect([p.shelf, p.theme], p.id).toEqual([english!.shelf, english!.theme])
      expect(p.senses, p.id).toHaveLength(30)
      expect(p.devOnly, p.id).toBe(true)
      for (const text of [p.title, p.subtitle, p.about, p.souvenir.icon, p.souvenir.name, p.boss.icon, p.boss.name, p.boss.about]) expect(text, p.id).toBeTruthy()
      expect(`${p.about} ${p.boss.about}`, p.id).not.toMatch(/inglês/)
    }
    expect(new Set(packs.map((p) => p.id)).size).toBe(packs.length)
  })
  it('leaves the answers of every Bible passage out of its translation until the card is answered', () => {
    for (const { passage: p } of passages) expect(passageVerses(p!).filter((v) => v.pt).map((v) => v.number), p!.reference).toEqual(verseNumbers(p!.reference))
    const open = passages.filter(({ passage: p }) => p!.blanks.some((b) => !b.ptWords || ptWithBlanks({ ...p!, blanks: [b] }) === p!.pt))
    expect(open.map((s) => s.id)).toEqual([])
  })
  it('teaches words that are neither on the route nor in another pack', () => {
    const route = new Set(senses.map((s) => s.lemma.toLowerCase()))
    expect(words.filter((s) => route.has(s.lemma.toLowerCase())).map((s) => s.lemma)).toEqual([])
    expect(new Set(words.map((s) => s.lemma.toLowerCase())).size).toBe(words.length)
    expect(new Set([...senses, ...all].map((s) => s.id)).size).toBe(senses.length + all.length)
  })
  it.each(words.map((s) => [s.id, s] as const))('%s', (_id, s) => {
    for (const field of [s.definition, s.definitionPt, s.translationPt, s.english, s.ipaUS, s.ipaUK]) expect(field).toBeTruthy()
    expect(englishIpa(s.english!).split(', '), 'IPA of the English word').toHaveLength(englishParts(s.english!).length)
    if (s.pos === 'noun') expect(s.gender).toBeTruthy()
    if (s.pos === 'verb') expect(conjugate(s.lemma)).not.toBeNull()
    // The ones the Palavras-coringa share gain its three sentences.
    expect(s.examples).toHaveLength(getWildcardOfSense(s.id) ? 4 : 1)
    const [e] = s.examples
    expect(e.text.split('____')).toHaveLength(2)
    expect(e.text).not.toMatch(/\d/)
    expect(e.pt).toBeTruthy()
    const answer = e.answer.toLowerCase()
    expect(answer === s.lemma.toLowerCase() || spanishSlot(s.lemma, answer) !== null, `${e.answer} is a form of ${s.lemma}`).toBe(true)
    for (const text of [s.definition, e.text]) expect(tokens(text).filter((w) => w === s.lemma.toLowerCase() || w === answer), text).toEqual([])
    const wrong = distractors(s, allSenses(), Math.random, e).map((w) => w.toLowerCase())
    expect(new Set([...wrong, answer]).size).toBe(4)
  })
  it.each(passages.map((s) => [s.id, s] as const))('%s', (_id, s) => {
    const p = s.passage!
    for (const field of [p.reference, p.referencePt, p.text, p.pt, s.english, s.definition]) expect(field).toBeTruthy()
    expect(englishIpa(s.english!)).toBeTruthy()
    if (s.pos === 'verb') expect(conjugate(s.lemma)).not.toBeNull()
    const [fresh] = p.blanks
    expect(fresh.isNew).toBe(true)
    const answer = fresh.answer.toLowerCase()
    expect(answer === s.lemma.toLowerCase() || spanishSlot(s.lemma, answer) !== null, `${answer} is a form of ${s.lemma}`).toBe(true)
    expect(blankStarts(p).every((at) => at >= 0)).toBe(true)
    // Each blank's word is in the text only once, so the text never gives it away.
    for (const b of p.blanks) {
      expect(tokens(p.text).filter((w) => w === b.answer.toLowerCase()), b.answer).toHaveLength(1)
      expect(tokens(b.meaning!), b.answer).not.toContain(b.answer.toLowerCase())
      expect(new Set(blankOptions(b, passages.flatMap((x) => x.passage!.blanks.map((y) => y.answer)))).size).toBe(4)
    }
  })
  it('offers expressions with a verb as options for one', () => {
    const wrong = distractors(all.find((s) => s.lemma === 'dar calabazas')!)
    expect(wrong.map((w) => conjugate(w.split(' ')[0]) !== null)).toEqual([true, true, true])
  })
  it('never repeats a Bible passage or its new word', () => {
    expect(new Set(passages.map((s) => s.passage!.reference)).size).toBe(passages.length)
    expect(new Set(passages.map((s) => s.lemma)).size).toBe(passages.length)
  })
  it('knows the plural of compound nouns', () => {
    expect(['tarjeta de crédito', 'oso polar', 'coche cama', 'primer tiempo', 'recién nacido', 'baja por maternidad', 'año luz', 'me gusta'].map(spanishPlural))
      .toEqual(['tarjetas de crédito', 'osos polares', 'coches cama', 'primeros tiempos', 'recién nacidos', 'bajas por maternidad', 'años luz', 'me gusta'])
  })
})

describe('Spanish phrases and conversations', () => {
  const b1 = phases.filter((p) => p.cefr === 'B1')
  const b2 = phases.filter((p) => p.cefr === 'B2')
  const words = (t: string) => t.toLowerCase().match(/[\p{L}\d]+/gu) ?? []
  const wellFormed = (d: Dialogue, name: string) => {
    for (const t of d.turns) {
      expect(t.pt.length, t.text).toBeGreaterThan(1)
      const blanks = t.text.split('____').length - 1
      if (t.speaker === 'them') { expect(blanks, t.text).toBe(0); continue }
      expect(new Set(t.wrong).size, t.text).toBe(3)
      expect(blanks, t.text).toBe(t.answer ? 1 : 0)
      for (const w of t.wrong!) expect([t.text, t.answer, ...(t.accepted ?? [])], `${name}: ${w}`).not.toContain(w)
      if (t.answer) expect(words(t.text), `${name}: gives "${t.answer}" away`).not.toContain(t.answer.toLowerCase())
    }
  }

  it('has everyday phrases in the last three A2 cities and in every B1 and B2 city, with ids of their own', () => {
    const phrases = phases.flatMap((p) => p.phrases ?? [])
    for (const p of phases) expect(p.phrases?.length ?? 0, p.id).toBeGreaterThanOrEqual(p.cefr === 'B2' ? 15 : p.cefr === 'B1' ? 8 : p.number >= 22 ? 5 : 0)
    const all = [...phrases, ...phases.flatMap((p) => p.dialogues ?? [])]
    expect(new Set(all.map((s) => s.id)).size).toBe(all.length)
    for (const s of phrases) {
      const [e] = s.examples
      expect(s.kind).toBe('phrase')
      expect(e.text.split('____'), s.lemma).toHaveLength(2)
      expect(words(s.lemma), s.lemma).toContain(e.answer.toLowerCase())
      expect(new Set([...e.wrong!, e.answer]).size, s.lemma).toBe(4)
      expect(words(s.definition), s.lemma).not.toContain(e.answer.toLowerCase())
      expect(englishIpa(s.english!), s.english).toBeTruthy()
    }
  })
  it('gives every B1 city three mini-dialogues and three boss conversations', () => {
    for (const p of b1) {
      expect(p.dialogues, p.id).toHaveLength(3)
      expect(p.bossTalks, p.id).toHaveLength(3)
      for (const d of p.dialogues!) wellFormed(d.dialogue!, d.id)
      for (const d of p.bossTalks!) {
        wellFormed(d, p.id)
        expect(d.partner.name).toBe(STORIES[p.id].boss.name)
        expect(d.turns.filter((t) => t.speaker === 'you').length, p.id).toBeGreaterThanOrEqual(8)
      }
    }
  })
  it('gives every B2 city one long dialogue and two arguments with the boss, three in the last city', () => {
    for (const p of b2) {
      expect(p.dialogues, p.id).toHaveLength(1)
      expect(p.bossTalks, p.id).toHaveLength(p.number === 80 ? 3 : 2)
      for (const d of [...p.dialogues!.map((s) => s.dialogue!), ...p.bossTalks!]) {
        wellFormed(d, p.id)
        expect(d.turns.filter((t) => t.speaker === 'you').length, p.id).toBeGreaterThanOrEqual(10)
      }
      for (const d of p.bossTalks!) expect(d.partner.name).toBe(STORIES[p.id].boss.name)
    }
  })
  it.each([...b1, ...b2].map((p) => [p.city, p] as const))('%s repeats the sentences of the lesson in its conversations', (_city, p) => {
    const run = (a: string[], b: string[]) => Math.max(...a.flatMap((_, i) => b.map((_, j) => { let k = 0; while (a[i + k] !== undefined && a[i + k] === b[j + k]) k++; return k })))
    for (const t of [...p.dialogues!.map((d) => d.dialogue!), ...p.bossTalks!].flatMap((d) => d.turns)) {
      if (!t.answer) continue
      const answer = t.answer.toLowerCase()
      const lessons = [...p.senses, ...p.phrases!].flatMap((s) => s.examples).filter((e) => e.answer.toLowerCase() === answer).map((e) => words(e.text.replace('____', e.answer)))
      const said = words(t.text.replace('____', t.answer))
      // Three words in a row, or the whole sentence when it is shorter.
      expect(lessons.some((l) => run(said, l) >= Math.min(3, l.length)), `"${t.text}" should repeat a sentence of the lesson`).toBe(true)
      expect(senseOfLine(p, t), t.text).toBeDefined()
    }
  })
})

describe('Spanish verbs', () => {
  it('conjugates regular verbs, keeping the sound of the stem', () => {
    expect(conjugate('hablar')!.presente).toEqual(['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan'])
    expect(conjugate('vivir')!.presente).toEqual(['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven'])
    expect(conjugate('llegar')!.preterito[0]).toBe('llegué')
    expect(conjugate('hablar')!.irregular).toBe(false)
  })
  it('conjugates irregular ones', () => {
    expect(conjugate('tener')!.presente).toEqual(['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'])
    expect(conjugate('poder')!.presente).toEqual(['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'])
    expect(conjugate('decir')!.presente).toEqual(['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'])
    expect(conjugate('venir')!.preterito).toEqual(['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'])
    expect(conjugate('querer')!.futuro[0]).toBe('querré')
    expect(conjugate('hacer')!.participio).toBe('hecho')
    expect(conjugate('llamarse')!.presente[0]).toBe('llamo')
    expect(conjugate('dormir')!.preterito).toEqual(['dormí', 'dormiste', 'durmió', 'dormimos', 'dormisteis', 'durmieron'])
    expect(conjugate('sentir')!.gerundio).toBe('sintiendo')
    expect(conjugate('seguir')!.presente).toEqual(['sigo', 'sigues', 'sigue', 'seguimos', 'seguís', 'siguen'])
    expect(conjugate('oír')!.preterito).toEqual(['oí', 'oíste', 'oyó', 'oímos', 'oísteis', 'oyeron'])
    expect(conjugate('oír')!.imperfecto[0]).toBe('oía')
    expect(conjugate('leer')!.participio).toBe('leído')
    expect(conjugate('empezar')!.preterito[0]).toBe('empecé')
    expect(conjugate('jugar')!.preterito[0]).toBe('jugué')
    expect(conjugate('inventado')).toBeNull()
  })
  it('finds and builds forms', () => {
    expect(['este', 'mi', 'cada'].map((w) => inSpanishSlot(w, 'es:a:fp'))).toEqual(['estas', 'mis', 'cada'])
    expect(spanishSlot('joven', 'jóvenes')).toBe('es:a:mp')
    expect(spanishSlot('haber', 'hay')).toBe('es:v:presente:2')
    expect(inSpanishSlot('tener', 'es:v:presente:0')).toBe('tengo')
    expect(spanishSlot('bueno', 'buen')).toBe('es:a:short')
    expect(['casa', 'mujer', 'vez', 'canción', 'país'].map(spanishPlural)).toEqual(['casas', 'mujeres', 'veces', 'canciones', 'países'])
  })
})

describe('Spanish IPA', () => {
  it.each([
    ['casa', 'ˈkasa', 'ˈkasa'], ['ciudad', 'sjuˈdad', 'θjuˈdad'], ['hacer', 'aˈseɾ', 'aˈθeɾ'], ['llegar', 'ʝeˈɡaɾ', 'ʝeˈɡaɾ'],
    ['gente', 'ˈxente', 'ˈxente'], ['mujer', 'muˈxeɾ', 'muˈxeɾ'], ['año', 'ˈaɲo', 'ˈaɲo'], ['aquí', 'aˈki', 'aˈki'],
    ['muy', 'mui̯', 'mui̯'], ['hoy', 'oi̯', 'oi̯'], ['bueno', 'ˈbweno', 'ˈbweno'], ['siempre', 'ˈsjempɾe', 'ˈsjempɾe'],
    ['perro', 'ˈpero', 'ˈpero'], ['pero', 'ˈpeɾo', 'ˈpeɾo'], ['día', 'ˈdia', 'ˈdia'], ['también', 'tamˈbjen', 'tamˈbjen'],
    ['guerra', 'ˈɡera', 'ˈɡera'], ['pingüino', 'pinˈɡwino', 'pinˈɡwino'], ['México', 'ˈmexiko', 'ˈmexiko'], ['examen', 'ekˈsamen', 'ekˈsamen'],
    ['hueso', 'ˈweso', 'ˈweso'], ['cruzar', 'kɾuˈsaɾ', 'kɾuˈθaɾ'], ['me llamo', 'me ˈʝamo', 'me ˈʝamo'], ['noche', 'ˈnotʃe', 'ˈnotʃe'],
  ])('%s', (word, latin, spain) => {
    expect(spanishIpa(word, 'latin')).toBe(latin)
    expect(spanishIpa(word, 'spain')).toBe(spain)
  })
})

describe('Spanish answers', () => {
  it('passes a missing accent mark as a slip', () => {
    expect(checkAnswer('tambien', 'también')).toBe('typo')
    expect(checkAnswer('aqui', 'aquí')).toBe('typo')
    expect(checkAnswer('donde', 'dónde')).toBe('typo')
    expect(checkAnswer('¿Dónde', 'dónde')).toBe('correct')
  })
  it('but not when it makes another word', () => {
    expect(checkAnswer('tu', 'tú')).toBe('wrong')
    expect(checkAnswer('esta', 'está')).toBe('wrong')
    expect(checkAnswer('hablo', 'habló')).toBe('wrong')
    expect(checkAnswer('se', 'sé')).toBe('wrong')
    expect(checkAnswer('ano', 'año')).toBe('wrong')
  })
  it('names the mistake', () => {
    expect(errorKind('tener', 'tiene', 'tengo')).toBe('conjugation')
    expect(errorKind('nuevo', 'nuevo', 'nueva')).toBe('agreement')
    expect(errorKind('estar', 'esta', 'está')).toBe('accent')
    expect(errorKind('casa', 'perro', 'casa')).toBe('word')
    expect(errorKind('ser', 'van', 'son')).toBe('word')
    expect(errorKind('siempre', 'sienpre', 'siempre')).toBe('spelling')
    expect(grammarTip('ser', 'van', 'son')).toBeNull()
    expect(grammarTip('tener', 'tiene', 'tengo')?.title).toBe('Presente, com yo: tener → tengo')
  })
  it('takes a synonym of the card in the same form', () => {
    const ver = senses.find((s) => s.lemma === 'ver')!
    expect(isCardSynonym(ver, 'miro', 'veo')).toBe(true)
    expect(isCardSynonym(ver, 'como', 'veo')).toBe(false)
  })
})

describe('the A1 customs in Spanish', () => {
  const leg = cities.filter((c) => c.cefr === 'A1')
  const wins = leg.map((c) => ({ phaseId: c.phaseId, at: new Date(), correct: 20, total: 20, passed: true }))
  it('opens after the twelfth boss, on the border with Argentina', () => {
    expect(leg.every((c) => c.available)).toBe(true)
    expect(customsStatus(leg, wins.slice(0, 11))).toBe('ahead')
    expect(customsStatus(leg, wins)).toBe('current')
    expect(CUSTOMS_OFFICERS.A1.name).toContain('uruguaia')
  })
  it('asks 50 written questions from the 600 words of the leg', () => {
    const pool = customsPool(leg, phases, senses.map((s) => ({ senseId: s.id })))
    expect(pool).toHaveLength(600)
    const questions = makeBossQuestions(pool, CUSTOMS_QUESTIONS)
    expect(new Set(questions.map((q) => q.sense.id)).size).toBe(50)
  })
  it('gives upgrades that fit the roads of the Spanish trip', () => {
    expect(MOTORHOME_UPGRADES).toHaveLength(4)
    expect(MOTORHOME_UPGRADES.map((u) => u.text).join(' ')).not.toMatch(/Nova York|Canadá|Alasca|EUA/)
  })
})

describe('the A2 customs in Spanish', () => {
  const leg = cities.filter((c) => c.cefr === 'A2')
  const wins = leg.map((c) => ({ phaseId: c.phaseId, at: new Date(), correct: 20, total: 20, passed: true }))
  it('opens after the boss of Nazca, on the border with Ecuador', () => {
    expect(leg.every((c) => c.available)).toBe(true)
    expect(leg.at(-1)!.name).toBe('Nazca')
    expect(customsStatus(leg, wins.slice(0, 11))).toBe('ahead')
    expect(customsStatus(leg, wins)).toBe('current')
    expect(CUSTOMS_OFFICERS.A2.name).toContain('Peru')
  })
  it('asks 50 written questions from the 600 words of the leg', () => {
    const pool = customsPool(leg, phases, senses.map((s) => ({ senseId: s.id })))
    expect(pool).toHaveLength(600)
    expect(pool.every((s) => s.cefr === 'A2')).toBe(true)
    expect(new Set(makeBossQuestions(pool, CUSTOMS_QUESTIONS).map((q) => q.sense.id)).size).toBe(50)
  })
})

describe('the B1 customs in Spanish', () => {
  const leg = cities.filter((c) => c.cefr === 'B1')
  const wins = leg.map((c) => ({ phaseId: c.phaseId, at: new Date(), correct: 20, total: 20, passed: true }))
  it('opens after the boss of Veracruz, where the ship to Spain leaves', () => {
    expect(leg.every((c) => c.available)).toBe(true)
    expect(leg.at(-1)!.name).toBe('Veracruz')
    expect(customsStatus(leg, wins.slice(0, 25))).toBe('ahead')
    expect(customsStatus(leg, wins)).toBe('current')
    expect(CUSTOMS_OFFICERS.B1.name).toContain('Veracruz')
  })
  it('asks 50 written questions from the 1,300 words of the leg', () => {
    const pool = customsPool(leg, phases, senses.map((s) => ({ senseId: s.id })))
    expect(pool).toHaveLength(1300)
    expect(pool.every((s) => s.cefr === 'B1')).toBe(true)
    expect(new Set(makeBossQuestions(pool, CUSTOMS_QUESTIONS).map((q) => q.sense.id)).size).toBe(50)
  })
})

describe('the end of the Spanish route', () => {
  const leg = cities.filter((c) => c.cefr === 'B2')
  const wins = leg.map((c) => ({ phaseId: c.phaseId, at: new Date(), correct: 20, total: 20, passed: true }))
  it('has the 80 cities with words and opens the last customs after Toledo', () => {
    expect(cities.every((c) => c.available)).toBe(true)
    expect(leg.at(-1)!.name).toBe('Toledo')
    expect(customsStatus(leg, wins.slice(0, 29))).toBe('ahead')
    expect(customsStatus(leg, wins)).toBe('current')
  })
  it('asks 50 written questions from the 1,500 words of the leg', () => {
    const pool = customsPool(leg, phases, senses.map((s) => ({ senseId: s.id })))
    expect(pool).toHaveLength(1500)
    expect(pool.every((s) => s.cefr === 'B2')).toBe(true)
    expect(new Set(makeBossQuestions(pool, CUSTOMS_QUESTIONS).map((q) => q.sense.id)).size).toBe(50)
  })
})

describe('Spanish forms of the B1 leg', () => {
  const subjunctive = (verb: string) => conjugate(verb)!.subjuntivo.join(' ')
  it('builds the present subjunctive', () => {
    expect(subjunctive('hablar')).toBe('hable hables hable hablemos habléis hablen')
    expect(subjunctive('comer')).toBe('coma comas coma comamos comáis coman')
    expect(subjunctive('tener')).toBe('tenga tengas tenga tengamos tengáis tengan')
    expect(subjunctive('poder')).toBe('pueda puedas pueda podamos podáis puedan')
    expect(subjunctive('sentir')).toBe('sienta sientas sienta sintamos sintáis sientan')
    expect(subjunctive('pedir')).toBe('pida pidas pida pidamos pidáis pidan')
    expect(subjunctive('empezar')).toBe('empiece empieces empiece empecemos empecéis empiecen')
    expect(subjunctive('jugar')).toBe('juegue juegues juegue juguemos juguéis jueguen')
    expect(subjunctive('averiguar')).toBe('averigüe averigües averigüe averigüemos averigüéis averigüen')
    expect(subjunctive('corregir')).toBe('corrija corrijas corrija corrijamos corrijáis corrijan')
    expect(subjunctive('ir')).toBe('vaya vayas vaya vayamos vayáis vayan')
    expect(subjunctive('incluir')).toBe('incluya incluyas incluya incluyamos incluyáis incluyan')
  })
  it('builds the conditional from the stem of the future', () => {
    expect(conjugate('hablar')!.condicional).toEqual(['hablaría', 'hablarías', 'hablaría', 'hablaríamos', 'hablaríais', 'hablarían'])
    expect(['tener', 'hacer', 'decir', 'imponer', 'freír'].map((v) => conjugate(v)!.condicional[0])).toEqual(['tendría', 'haría', 'diría', 'impondría', 'freiría'])
  })
  it('conjugates the new irregular verbs', () => {
    expect(conjugate('mantener')!.imperativo).toBe('mantén')
    expect(conjugate('traducir')!.preterito[2]).toBe('tradujo')
    expect(conjugate('extraer')!.preterito[5]).toBe('extrajeron')
    expect(conjugate('bendecir')!.participio).toBe('bendecido')
    expect(conjugate('predecir')!.presente).toEqual(['predigo', 'predices', 'predice', 'predecimos', 'predecís', 'predicen'])
    expect(conjugate('prevenir')!.presente[1]).toBe('previenes')
    expect(conjugate('hervir')!.gerundio).toBe('hirviendo')
    expect(conjugate('imponer')!.participio).toBe('impuesto')
  })
  it('names the subjunctive in the tip', () => {
    expect(grammarTip('rechazar', 'rechazas', 'rechaces')?.title).toBe('Subjuntivo, com tú: rechazar → rechaces')
  })
  it('gives a feminine to encantador and musulmán', () => {
    expect(['encantador', 'musulmán', 'mayor'].map((w) => inSpanishSlot(w, 'es:a:fs'))).toEqual(['encantadora', 'musulmana', 'mayor'])
  })
})

describe('Spanish forms of the A2 leg', () => {
  it('keeps words with an unstressed last -s the same in the plural', () => {
    expect(['crisis', 'cumpleaños', 'mes', 'gris', 'crimen', 'carácter'].map(spanishPlural))
      .toEqual(['crisis', 'cumpleaños', 'meses', 'grises', 'crímenes', 'caracteres'])
  })
  it('conjugates the new irregular verbs', () => {
    expect(conjugate('conducir')!.preterito).toEqual(['conduje', 'condujiste', 'condujo', 'condujimos', 'condujisteis', 'condujeron'])
    expect(conjugate('huir')!.presente).toEqual(['huyo', 'huyes', 'huye', 'huimos', 'huis', 'huyen'])
    expect(conjugate('averiguar')!.preterito[0]).toBe('averigüé')
    expect(conjugate('conseguir')!.gerundio).toBe('consiguiendo')
    expect(conjugate('proponer')!.imperativo).toBe('propón')
  })
})

describe('Spanish options', () => {
  it('never offers a synonym of the answer as a wrong option', () => {
    const jamas = senses.find((s) => s.lemma === 'jamás')!
    for (let i = 0; i < 50; i++) expect(distractors(jamas, senses, Math.random, jamas.examples[2])).not.toContain('nunca')
  })
})

describe('Spanish dictionary', () => {
  it('finds a word by any of its forms', () => {
    const dict = new SpanishDictionary()
    expect(dict.resolve('Tengo')).toEqual(['tener'])
    expect(dict.resolve('nuevas')).toEqual(['nuevo'])
    expect(dict.resolve('está')).toEqual(['estar'])
    expect(dict.resolve('jóvenes')).toEqual(['joven'])
    expect(dict.resolve('zapatos')).toEqual(['zapato'])
    expect(dict.resolve('alfileres')).toEqual([])
    expect(dict.search('casa')).toEqual(['casa', 'casa de cambio', 'casa rural', 'casado', 'casarse'])
    expect(dict.search('arbol')).toContain('árbol')
  })

  it('takes the glued pronouns off a verb', () => {
    const dict = new SpanishDictionary()
    expect(dict.resolve('verlo')).toEqual(['ver'])
    expect(dict.resolve('diciéndonos')).toEqual(['decir'])
  })

  it('joins the downloaded dictionary with the words of the course', () => {
    // A slice of the real file (scripts/data/spanish-dictionary.json.gz).
    const data: DictionaryData = {
      v: 1,
      synsets: [['n', 'Clavo de metal muy fino, usado para sujetar telas.', '', ['aguja']], ['n', 'Parte abierta en un muro.', '', []], ['v', 'Ceder gratuitamente.', '', []]],
      lemmas: { alfiler: [0], ventana: [1], dar: [2] },
      forms: { alfileres: 'alfiler', tengo: ['tener', 'tenerse'], da: 'dar' },
      pt: { ventana: 'janela' },
    }
    const dict = new SpanishDictionary(data)
    expect(dict.resolve('alfileres')).toEqual(['alfiler'])
    expect(dict.lookup('alfiler')[0].pos).toBe('n')
    expect(dict.resolve('Tengo')[0]).toBe('tener')
    expect(dict.resolve('dámelo')).toContain('dar')
    expect(dict.translation('ventana')).toBe('janela')
    // In the course, but with no definition in the downloaded file.
    expect(dict.has('sonreír')).toBe(true)
    expect(dict.lookup('sonreír')).toEqual([])
  })
})
