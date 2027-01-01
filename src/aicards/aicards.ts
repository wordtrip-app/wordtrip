import { meaningGiveaway } from '../bodyshop/giveaway.ts'
import type { Cefr, GapSentence, PartOfSpeech } from '../content/types.ts'
import type { Accent } from '../db/db.ts'
import { lemmaCandidates, wordPattern } from '../dictionary/lemmatize.ts'
import { makeGap } from '../explorer/explorer.ts'
import { gapOf, MAX_SENTENCES, withPos, type Skeleton, type SkeletonSentence } from '../explorer/skeleton.ts'
import { byLanguage, COURSE, isEnglish } from '../language.ts'

// 🧠 Cards com IA: the app writes a request with the learner's words, they take it to the AI they
// already use, and paste its answer back. Here: the text of the request and the reading of the
// answer. Pure rules, no React and no database. The answer comes from outside, so everything in it
// is checked, and nothing is saved before the learner sees it.

/** Most words in one request: a full deck. All the AIs in AI_TESTED finished a request of this size. */
export const AI_WORDS_MAX = 30
/** Far above the answer for 30 words; anything bigger is not one. */
export const AI_ANSWER_MAX = 400_000
/** Where the request was tested, for the ⓘ (tested, not guaranteed). */
export const AI_TESTED = 'ChatGPT, Gemini, Claude, Grok, Perplexity, Copilot e modo IA do Google'

/** A word to ask for; with the sentence where it was found, the AI knows which meaning it has. */
export interface AiWord {
  word: string
  sentence?: string
}

/** One meaning the AI gave for a word, already checked. */
export interface AiMeaning {
  pos: PartOfSpeech
  /** Only for the nouns of the other courses. */
  gender?: 'm' | 'f'
  /** Only in English: the other courses read every word by themselves. */
  ipa: string
  translation: string
  definition: string
  definitionPt: string
  /** Portuguese of the learner's own sentence. */
  sentencePt: string
  sentences: GapSentence[]
  synonym: string
  synonymPt: string
  antonym: string
  antonymPt: string
}

export interface AiCard {
  word: string
  meanings: AiMeaning[]
}

export interface AiAnswer {
  cards: AiCard[]
  /** Words asked for that can't become a card, and why. */
  problems: { word: string; reason: string }[]
}

/** What the request says about the language itself. */
const ASKS = byLanguage({
  en: {
    form: '"went" para "go"', expression: '"ran out of", e não só "ran"', variety: '',
    a1: 'presente, "is/are + -ing", passado simples, "can"', a1Avoid: '"which", "although", voz passiva ou "have + particípio"',
    a2: 'presente, passado simples e futuro ("will", "going to")', links: '"and", "but" ou "because"',
  },
  es: {
    form: '"fueron" para "ir"', expression: '"quedamos sin", e não só "quedamos"', variety: 'Use espanhol latino-americano neutro, com "tú" e "ustedes".',
    a1: 'presente, "estar + gerundio", "ir a + infinitivo", "poder"', a1Avoid: '"aunque", voz passiva ou subjuntivo',
    a2: 'presente, pretérito indefinido, imperfecto e "ir a + infinitivo"', links: '"y", "pero" ou "porque"',
  },
  fr: {
    form: '"allés" para "aller"', expression: '"tombée en panne", e não só "tombée"', variety: 'Use francês da França, atual e do dia a dia.',
    a1: 'presente, "aller + infinitif", "pouvoir"', a1Avoid: '"bien que", "dont", voz passiva ou subjuntivo',
    a2: 'presente, passé composé, imparfait e "aller + infinitif"', links: '"et", "mais" ou "parce que"',
  },
  it: {
    form: '"andati" para "andare"', expression: '"rimasti senza", e não só "rimasti"', variety: 'Use italiano padrão, atual e do dia a dia.',
    a1: 'presente, "stare + gerundio", "potere"', a1Avoid: '"sebbene", "cui", voz passiva ou subjuntivo',
    a2: 'presente, passato prossimo, imperfetto e futuro simples', links: '"e", "ma" ou "perché"',
  },
})

/** How hard the definitions and sentences may be, by the leg the traveler is on. */
const LEVEL_RULES: Record<Cefr, { name: string; definition: number; sentence: string; style: string }> = {
  A1: {
    name: 'A1 (iniciante)', definition: 10, sentence: 'de 4 a 8 palavras',
    style: `Nas frases, use só tempos simples (${ASKS.a1}), uma ideia por frase, sem ${ASKS.a1Avoid}. Fora a palavra do card, use só vocabulário de iniciante.`,
  },
  A2: {
    name: 'A2 (básico)', definition: 12, sentence: 'de 5 a 10 palavras',
    style: `Nas frases, use ${ASKS.a2} e no máximo duas ideias ligadas por ${ASKS.links}. Fora a palavra do card, use só vocabulário básico.`,
  },
  B1: {
    name: 'B1 (intermediário)', definition: 15, sentence: 'de 6 a 14 palavras',
    style: 'Nas frases, varie os tempos verbais e use vocabulário do dia a dia.',
  },
  B2: {
    name: 'B2 (intermediário avançado)', definition: 18, sentence: 'de 8 a 18 palavras',
    style: 'Nas frases, varie os tempos verbais e as estruturas, como um nativo falaria, sem palavras raras.',
  },
}

const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim()

/** The request the learner copies to the AI. */
export function aiRequest(words: AiWord[], level: Cefr, accent: Accent): string {
  const n = words.length
  const rules = LEVEL_RULES[level]
  const list = words.map((w, i) => `${i + 1}. ${oneLine(w.word)}${w.sentence?.trim() ? ` | frase: ${oneLine(w.sentence)}` : ''}`)
  const lang = COURSE.name
  // English asks for the sounds; the other courses read by themselves and ask for the gender of the nouns.
  const own = isEnglish ? '"ipa":""' : '"gender":"f"'
  return `Você vai criar cards de vocabulário de ${lang} para um brasileiro de nível ${rules.name}. Crie ${n === 1 ? 'o card da palavra' : `os cards das ${n} palavras`} da LISTA, seguindo as regras.

REGRAS
1. Responda só com um bloco de código JSON, sem nenhum texto antes ou depois. Faça todas as palavras, na ordem, sem pular, resumir ou parar no meio.
2. Escreva compacto: cada card em UMA linha, sem recuo e sem linhas em branco. Deixe de fora os campos que não têm valor.
3. Palavra com "frase": use o sentido que ela tem nessa frase, devolva 1 significado e traduza a frase em "sentencePt".
4. Palavra sem frase: devolva os 2 significados mais comuns, do mais usado para o menos usado, sem "sentencePt". Se só houver 1 comum, devolva 1.
5. "word": copie a palavra igual à da lista.
6. "definition": em ${lang} simples, até ${rules.definition} palavras, sem usar a própria palavra nem outra da mesma família.
7. "sentences": exatamente 2 frases novas em ${lang}, naturais, ${rules.sentence}, as duas com o mesmo sentido da definição. Não repita a frase da lista.
8. ${rules.style}
9. "answer": a palavra exatamente como aparece na frase (por exemplo, ${ASKS.form}). Se for uma expressão, ponha a expressão inteira (${ASKS.expression}). Ela aparece uma única vez na frase.
10. ${isEnglish ? `"ipa": pronúncia ${accent === 'UK' ? 'britânica' : 'americana'}, sem barras.` : '"gender": só em substantivo, "m" ou "f". Nos outros, deixe de fora.'}
11. "pos": use só noun, verb, adjective, adverb, pronoun, preposition, conjunction, interjection ou expression. Expressão com verbo é verb.
12. "synonym" e "antonym": uma palavra comum com o mesmo sentido da definição. Se não houver uma boa, deixe de fora. Não invente.
13. Traduções naturais em português do Brasil. Em animais, plantas e objetos, use o nome exato, não o de um parecido.${ASKS.variety && ` ${ASKS.variety}`}
14. Use aspas retas (") e não escreva comentários dentro do JSON. Confira os colchetes: feche "sentences", "meanings" e o card antes de começar o próximo.

FORMATO
{"app":"wordtrip","kind":"ai-cards","version":1,"cards":[
{"id":1,"word":"palavra da lista","meanings":[{"pos":"noun",${own},"translation":"tradução da palavra","definition":"significado em ${lang}","definitionPt":"tradução do significado","sentencePt":"tradução da frase da lista","sentences":[{"text":"frase completa em ${lang}","answer":"palavra como está na frase","pt":"tradução da frase"},{"text":"","answer":"","pt":""}],"synonym":"","synonymPt":"","antonym":"","antonymPt":""}]},
{"id":2,"word":"palavra sem frase","meanings":[{"pos":"noun",${own},"translation":"","definition":"","definitionPt":"","sentences":[{"text":"","answer":"","pt":""},{"text":"","answer":"","pt":""}]},{"pos":"verb"${isEnglish ? ',"ipa":""' : ''},"translation":"","definition":"","definitionPt":"","sentences":[{"text":"","answer":"","pt":""},{"text":"","answer":"","pt":""}]}]}
]}

LISTA
${list.join('\n')}
`
}

type Fields = Record<string, unknown>
const isObject = (v: unknown): v is Fields => typeof v === 'object' && v !== null && !Array.isArray(v)
const listOf = (v: unknown): unknown[] => (Array.isArray(v) ? v : [])
/** A text field, trimmed and cut; empty when missing or when the AI wrote "null". */
const text = (v: unknown, max = 300): string => {
  const s = typeof v === 'string' ? oneLine(v).slice(0, max) : ''
  return /^(null|none|n\/a|-)$/i.test(s) ? '' : s
}
const POS: PartOfSpeech[] = ['noun', 'verb', 'adjective', 'adverb', 'pronoun', 'preposition', 'conjunction', 'interjection', 'expression']
const key = (word: string) => oneLine(word).toLowerCase().replace(/[’‘]/g, "'").replace(/^to /, '')

/** The object that starts at `start`, up to its closing brace; undefined when the answer stops before it. */
function objectAt(content: string, start: number): string | undefined {
  let depth = 0
  let quoted = false
  for (let i = start; i < content.length; i++) {
    const c = content[i]
    if (quoted) {
      if (c === '\\') i++
      else if (c === '"') quoted = false
    } else if (c === '"') quoted = true
    else if (c === '{') depth++
    else if (c === '}' && --depth === 0) return content.slice(start, i + 1)
  }
  return undefined
}

const parsed = (json: string | undefined): Fields | undefined => {
  if (!json) return undefined
  try {
    const value: unknown = JSON.parse(json)
    return isObject(value) ? value : undefined
  } catch {
    return undefined
  }
}

/** The meanings of a card whose own brackets are broken: each one that is whole still counts. */
function looseMeanings(card: string): Fields[] {
  return [...card.matchAll(/\{\s*"pos"\s*:/g)].map((m) => parsed(objectAt(card, m.index))).filter((m) => m !== undefined)
}

/**
 * Every card found in the answer, one by one: text around them, several blocks, an answer cut
 * halfway or one broken card don't lose the others. Gemini often forgets to close a card before
 * the next one (or drops a quote in "id"), so each card is read only up to where the next starts.
 * It also writes the 1st sentence inside "sentencePt", without opening the list: that is put back.
 */
function rawCards(content: string): Fields[] {
  const starts = [...content.matchAll(/\{\s*(?:"id"?\s*:\s*"?\d+"?\s*,\s*)?"word"\s*:\s*"([^"]+)"/g)]
  return starts.map((m, i) => {
    const card = content.slice(m.index, starts[i + 1]?.index)
      .replace(/"sentencePt"\s*:\s*("(?:[^"\\]|\\.)*")\s*,\s*"answer"/g, '"sentences":[{"text":$1,"answer"')
    return parsed(objectAt(card, 0)) ?? { word: m[1], meanings: looseMeanings(card) }
  })
}

/** Whether `form`, as written in a sentence, is the word or one of its forms. */
function isFormOf(form: string, word: string): boolean {
  const [head, ...rest] = key(form).split(' ')
  const [wordHead, ...wordRest] = key(word).split(' ')
  return rest.join(' ') === wordRest.join(' ') && (head === wordHead || lemmaCandidates(head).includes(wordHead))
}

/** The blank of a sentence: the word or expression, in the form it has there; null when it isn't there exactly once. */
export function blankIn(sentence: string, word: string): GapSentence | null {
  if (!isEnglish) {
    const gap = makeGap(sentence, key(word))
    return gap && !makeGap(gap.text.replace('____', ' · '), key(word)) ? gap : null
  }
  const size = key(word).split(' ').length
  const words = [...sentence.matchAll(wordPattern())]
  const found = words.flatMap((m, i) => {
    const last = words[i + size - 1]
    if (!last) return []
    const end = last.index + last[0].length
    const form = sentence.slice(m.index, end)
    return isFormOf(form, word) ? [{ start: m.index, end, form }] : []
  })
  if (found.length !== 1) return null
  const [{ start, end, form }] = found
  return { text: `${sentence.slice(0, start)}____${sentence.slice(end)}`, answer: form }
}

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

/**
 * In the other courses a verb missing from the dictionary has forms the app can't tell ("sbiadita",
 * of sbiadire): there the AI's own answer shows the blank, when it starts like the word and is in
 * the sentence once. Its pronoun or auxiliary ("si è ristretta") stays in the sentence.
 */
function blankSaidByAi(sentence: string, word: string, answer: string): GapSentence | null {
  const said = [...answer.matchAll(wordPattern())].at(-1)?.[0]
  if (isEnglish || !said || word.includes(' ') || plain(said).slice(0, 4) !== plain(word).slice(0, 4)) return null
  const found = [...sentence.matchAll(wordPattern())].filter((m) => m[0].toLowerCase() === said.toLowerCase())
  if (found.length !== 1) return null
  const [{ index, 0: form }] = found
  return { text: `${sentence.slice(0, index)}____${sentence.slice(index + form.length)}`, answer: form }
}

function readMeaning(v: unknown, word: string): AiMeaning | { reason: string } {
  if (!isObject(v)) return { reason: 'o card veio incompleto' }
  const translation = text(v.translation, 80)
  const definition = text(v.definition)
  if (!translation || !definition) return { reason: 'faltou a tradução ou o significado' }
  const sentences = listOf(v.sentences).flatMap((s): GapSentence[] => {
    if (!isObject(s)) return []
    const gap = blankIn(text(s.text), word) ?? blankSaidByAi(text(s.text), word, text(s.answer))
    return gap ? [{ ...gap, pt: text(s.pt) || undefined }] : []
  }).slice(0, MAX_SENTENCES)
  if (!sentences.length) return { reason: 'a lacuna não funciona nas frases' }
  const definitionPt = text(v.definitionPt)
  if (meaningGiveaway({ lemma: word, definition: '', definitionPt: '', examples: [] }, { definition, definitionPt: '' }, sentences.map((s) => s.answer))) return { reason: 'o significado entrega a resposta' }
  const different = (other: string) => (key(other) === key(word) ? '' : other)
  const synonym = different(text(v.synonym, 80))
  const antonym = different(text(v.antonym, 80))
  return {
    pos: POS.find((p) => p === v.pos) ?? (word.includes(' ') ? 'expression' : 'noun'),
    gender: !isEnglish && v.pos === 'noun' && (v.gender === 'm' || v.gender === 'f') ? v.gender : undefined,
    ipa: isEnglish ? text(v.ipa, 80).replace(/^[/[]|[/\]]$/g, '') : '',
    translation, definition, definitionPt,
    sentencePt: text(v.sentencePt),
    sentences,
    synonym, synonymPt: synonym && text(v.synonymPt, 80),
    antonym, antonymPt: antonym && text(v.antonymPt, 80),
  }
}

/** Reads the AI's answer for the words asked; throws with a message for the learner when there is no card in it. */
export function readAiAnswer(content: string, words: AiWord[]): AiAnswer {
  const answer = content.slice(0, AI_ANSWER_MAX)
  if (!answer.trim()) throw new Error('Não há nada copiado. Copie a resposta da IA e tente de novo.')
  // Some phones and AIs turn the quotes into curly ones, which are not JSON.
  let raw = rawCards(answer)
  if (!raw.length) raw = rawCards(answer.replace(/[“”]/g, '"'))
  // The same word twice is one card: some AIs write one card per meaning.
  const byWord = new Map<string, unknown[]>()
  for (const card of raw) {
    const word = key(text(card.word, 80))
    byWord.set(word, [...(byWord.get(word) ?? []), ...listOf(card.meanings)])
  }
  if (!words.some((w) => byWord.has(key(w.word)))) {
    if (answer.includes('\nLISTA\n')) throw new Error('Isso é o pedido, não a resposta. Cole o pedido na sua IA, espere ela terminar e copie o que ela escreveu.')
    if (raw.length) throw new Error('Esta resposta é de outra lista: nenhuma palavra dela está neste pedido.')
    throw new Error('Não achei os cards nesse texto. Copie a resposta inteira da IA, do primeiro { ao último }, e tente de novo.')
  }
  const result: AiAnswer = { cards: [], problems: [] }
  for (const { word } of words) {
    const found = byWord.get(key(word))
    if (!found) {
      result.problems.push({ word, reason: 'não veio na resposta' })
      continue
    }
    const read = found.slice(0, 2).map((m) => readMeaning(m, word))
    const meanings = read.filter((m): m is AiMeaning => !('reason' in m))
    const reason = read.find((m): m is { reason: string } => 'reason' in m)?.reason
    if (meanings.length) result.cards.push({ word, meanings })
    else result.problems.push({ word, reason: reason ?? 'o card veio incompleto' })
  }
  return result
}

/**
 * The learner's card filled with one of the AI's meanings. `base` is the card as the app proposes
 * it: the sentence where the word was found stays first, and the app's own IPA wins.
 */
export function fillWithAi(base: Skeleton, meaning: AiMeaning): Skeleton {
  const found = base.sentences[0]
  const own = found?.text.trim() && gapOf(found, base.lemma) ? [{ ...found, pt: found.pt || meaning.sentencePt }] : []
  const fromAi = meaning.sentences.map((s): SkeletonSentence => ({ text: s.text.replace('____', s.answer), pt: s.pt ?? '', fixed: s }))
  const { synonym, synonymPt, antonym, antonymPt } = meaning
  return withPos({
    ...base,
    ipa: base.ipa || meaning.ipa,
    // The app only guesses the gender of an expression by its ending ("corriente de aire").
    gender: meaning.gender ?? base.gender,
    translationPt: meaning.translation,
    sentences: [...own, ...fromAi].slice(0, MAX_SENTENCES),
    definition: meaning.definition,
    meaningPt: meaning.definitionPt,
    forms: undefined,
    synonyms: synonym ? [synonym] : [],
    synonym, synonymPt, antonym, antonymPt,
    ai: true,
  }, meaning.pos)
}

/** The check screen as it was, kept by "Salvar rascunho" to finish later. */
export interface AiDraft {
  answer: AiAnswer
  /** Which meaning was chosen, when it isn't the first. */
  meaningAt: Record<string, number>
  edited: Record<string, Skeleton>
  /** The cards without the tick. */
  off: string[]
}

/** How many cards of a draft are still wanted: a word may have been filled by hand or taken out meanwhile. */
export function draftCards(draft: AiDraft | undefined, words: AiWord[]): number {
  const wanted = new Set(words.map((w) => w.word))
  return draft?.answer.cards.filter((c) => wanted.has(c.word)).length ?? 0
}

/**
 * A draft opened again with the words that still need a card; undefined when none of its cards does.
 * The words chosen after it was saved show up as left out, ready to ask for.
 */
export function resumeDraft(draft: AiDraft | undefined, words: AiWord[]): { words: AiWord[]; draft: AiDraft } | undefined {
  if (!draft || !draftCards(draft, words)) return undefined
  const has = new Set(draft.answer.cards.map((c) => c.word))
  const reasons = new Map(draft.answer.problems.map((p) => [p.word, p.reason]))
  // Its own cards first, so the limit never leaves one of them out.
  const ordered = [...words.filter((w) => has.has(w.word)), ...words.filter((w) => !has.has(w.word))].slice(0, AI_WORDS_MAX)
  const wanted = new Set(ordered.map((w) => w.word))
  return {
    words: ordered,
    draft: {
      ...draft,
      answer: {
        cards: draft.answer.cards.filter((c) => wanted.has(c.word)),
        problems: ordered.filter((w) => !has.has(w.word)).map((w) => ({ word: w.word, reason: reasons.get(w.word) ?? 'ainda não foi pedida' })),
      },
    },
  }
}
