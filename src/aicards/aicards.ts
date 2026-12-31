import { meaningGiveaway } from '../bodyshop/giveaway.ts'
import type { Cefr, GapSentence, PartOfSpeech } from '../content/types.ts'
import type { Accent } from '../db/db.ts'
import { lemmaCandidates, wordPattern } from '../dictionary/lemmatize.ts'
import { gapOf, MAX_SENTENCES, withPos, type Skeleton, type SkeletonSentence } from '../explorer/skeleton.ts'

// 🧠 Cards com IA: the app writes a request with the learner's words, they take it to the AI they
// already use, and paste its answer back. Here: the text of the request and the reading of the
// answer. Pure rules, no React and no database. The answer comes from outside, so everything in it
// is checked, and nothing is saved before the learner sees it.

/** Most words in one request: a full deck. All the AIs in AI_TESTED finished a request of this size. */
export const AI_WORDS_MAX = 30
/** Far above the answer for 30 words; anything bigger is not one. */
export const AI_ANSWER_MAX = 400_000
/** Where the request was tested, for the ⓘ (tested, not guaranteed). */
export const AI_TESTED = 'ChatGPT, Gemini, Claude, Grok, Perplexity e modo IA do Google'

/** A word to ask for; with the sentence where it was found, the AI knows which meaning it has. */
export interface AiWord {
  word: string
  sentence?: string
}

/** One meaning the AI gave for a word, already checked. */
export interface AiMeaning {
  pos: PartOfSpeech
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

/** How hard the definitions and sentences may be, by the leg the traveler is on. */
const LEVEL_RULES: Record<Cefr, { name: string; definition: number; sentence: string; style: string }> = {
  A1: {
    name: 'A1 (iniciante)', definition: 10, sentence: 'de 4 a 8 palavras',
    style: 'Nas frases, use só tempos simples (presente, "is/are + -ing", passado simples, "can"), uma ideia por frase, sem "which", "although", voz passiva ou "have + particípio". Fora a palavra do card, use só vocabulário de iniciante.',
  },
  A2: {
    name: 'A2 (básico)', definition: 12, sentence: 'de 5 a 10 palavras',
    style: 'Nas frases, use presente, passado simples e futuro ("will", "going to") e no máximo duas ideias ligadas por "and", "but" ou "because". Fora a palavra do card, use só vocabulário básico.',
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
  return `Você vai criar cards de vocabulário de inglês para um brasileiro de nível ${rules.name}. Crie ${n === 1 ? 'o card da palavra' : `os cards das ${n} palavras`} da LISTA, seguindo as regras.

REGRAS
1. Responda só com um bloco de código JSON, sem nenhum texto antes ou depois. Faça todas as palavras, na ordem, sem pular, resumir ou parar no meio.
2. Escreva compacto: cada card em UMA linha, sem recuo e sem linhas em branco. Deixe de fora os campos que não têm valor.
3. Palavra com "frase": use o sentido que ela tem nessa frase, devolva 1 significado e traduza a frase em "sentencePt".
4. Palavra sem frase: devolva os 2 significados mais comuns, do mais usado para o menos usado, sem "sentencePt". Se só houver 1 comum, devolva 1.
5. "word": copie a palavra igual à da lista.
6. "definition": em inglês simples, até ${rules.definition} palavras, sem usar a própria palavra nem outra da mesma família.
7. "sentences": exatamente 2 frases novas em inglês, naturais, ${rules.sentence}, as duas com o mesmo sentido da definição. Não repita a frase da lista.
8. ${rules.style}
9. "answer": a palavra exatamente como aparece na frase (por exemplo, "went" para "go"). Se for uma expressão, ponha a expressão inteira ("ran out of", e não só "ran"). Ela aparece uma única vez na frase.
10. "ipa": pronúncia ${accent === 'UK' ? 'britânica' : 'americana'}, sem barras.
11. "pos": use só noun, verb, adjective, adverb, pronoun, preposition, conjunction, interjection ou expression. Expressão com verbo é verb.
12. "synonym" e "antonym": uma palavra comum com o mesmo sentido da definição. Se não houver uma boa, deixe de fora. Não invente.
13. Traduções naturais em português do Brasil. Em animais, plantas e objetos, use o nome exato, não o de um parecido.
14. Use aspas retas (") e não escreva comentários dentro do JSON. Confira os colchetes: feche "sentences", "meanings" e o card antes de começar o próximo.

FORMATO
{"app":"wordtrip","kind":"ai-cards","version":1,"cards":[
{"id":1,"word":"palavra da lista","meanings":[{"pos":"noun","ipa":"","translation":"tradução da palavra","definition":"significado em inglês","definitionPt":"tradução do significado","sentencePt":"tradução da frase da lista","sentences":[{"text":"frase completa em inglês","answer":"palavra como está na frase","pt":"tradução da frase"},{"text":"","answer":"","pt":""}],"synonym":"","synonymPt":"","antonym":"","antonymPt":""}]},
{"id":2,"word":"palavra sem frase","meanings":[{"pos":"noun","ipa":"","translation":"","definition":"","definitionPt":"","sentences":[{"text":"","answer":"","pt":""},{"text":"","answer":"","pt":""}]},{"pos":"verb","ipa":"","translation":"","definition":"","definitionPt":"","sentences":[{"text":"","answer":"","pt":""},{"text":"","answer":"","pt":""}]}]}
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

function readMeaning(v: unknown, word: string): AiMeaning | { reason: string } {
  if (!isObject(v)) return { reason: 'o card veio incompleto' }
  const translation = text(v.translation, 80)
  const definition = text(v.definition)
  if (!translation || !definition) return { reason: 'faltou a tradução ou o significado' }
  const sentences = listOf(v.sentences).flatMap((s): GapSentence[] => {
    if (!isObject(s)) return []
    const gap = blankIn(text(s.text), word)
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
    ipa: text(v.ipa, 80).replace(/^[/[]|[/\]]$/g, ''),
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
