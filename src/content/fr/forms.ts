import { ELIDED, elides, shortForm } from './elision.ts'
import { bareVerb, conjugate, knownVerbs, PERSONAL_TENSES, PERSONS, type PersonalTense } from './verbs.ts'

// The form of a French word in a sentence, as a slot: `fr:v:present:0` (je parle), `fr:v:participe`
// (parlé), `fr:v:participe:fs` (allée), `fr:a:mp` (plural), `fr:a:fs` (feminine), `fr:short` (j').
// Same idea as es/forms.ts.

export type FrenchSlot = `fr:${string}`

const PLURAL: Record<string, string> = {
  œil: 'yeux', monsieur: 'messieurs', madame: 'mesdames', mademoiselle: 'mesdemoiselles', travail: 'travaux', ferry: 'ferries', vitrail: 'vitraux', corail: 'coraux', bail: 'baux', bijou: 'bijoux', genou: 'genoux', chou: 'choux',
  caillou: 'cailloux', hibou: 'hiboux', joujou: 'joujoux', pneu: 'pneus', bleu: 'bleus', bal: 'bals', festival: 'festivals', carnaval: 'carnavals', final: 'finals', banal: 'banals', étal: 'étals', naval: 'navals', fatal: 'fatals',
  'grand-mère': 'grands-mères', 'grand-père': 'grands-pères', tout: 'tous', "aujourd'hui": "aujourd'hui",
  'ticket-restaurant': 'tickets-restaurant', 'auto-tamponneuse': 'autos-tamponneuses', vœu: 'vœux', pou: 'poux', "bouchon d'oreille": "bouchons d'oreilles", 'grand-duc': 'grands-ducs', 'maréchal-ferrant': 'maréchaux-ferrants', 'pont-levis': 'ponts-levis', 'arc-boutant': 'arcs-boutants', "chef-d'œuvre": "chefs-d'œuvre", 'longue-vue': 'longues-vues', 'coffre-fort': 'coffres-forts',
  'belle-mère': 'belles-mères', 'beau-père': 'beaux-pères', 'beau-frère': 'beaux-frères', 'belle-sœur': 'belles-sœurs', 'belle-fille': 'belles-filles', 'petit-fils': 'petits-fils', 'petite-fille': 'petites-filles',
  'chou-fleur': 'choux-fleurs', 'hors-jeu': 'hors-jeu', 'rond-point': 'ronds-points', 'aller-retour': 'allers-retours', 'station-service': 'stations-service', 'jeu vidéo': 'jeux vidéo', "boucle d'oreille": "boucles d'oreilles",
}

/** Plural: maison → maisons, bateau → bateaux, journal → journaux, temps → temps; salle de bains → salles de bains. */
export function frenchPlural(word: string): string {
  if (Object.hasOwn(PLURAL, word)) return PLURAL[word]
  if (word.includes(' ')) {
    const words = word.split(' ')
    const at = words.findIndex((w) => /^(?:de|du|des|à|au|aux|en|pour|par|sans|d'.+|l'.+)$/.test(w))
    return words.map((w, i) => (at >= 0 && i >= at ? w : frenchPlural(w))).join(' ')
  }
  if (/[sxz]$/.test(word)) return word
  if (/(?:eau|au|eu)$/.test(word)) return `${word}x`
  if (/al$/.test(word)) return word.replace(/al$/, 'aux')
  return `${word}s`
}

/** Nouns used only in the singular. */
export const COLLECTIVE = new Set<string>(['faim', 'soif', 'santé', 'paix', 'sang', 'avenir', 'justice', 'poussière', 'chaleur', 'enfance', 'jeunesse', 'bonheur', 'confiance', 'courage', 'gloire', 'magie',
  'indépendance', 'luxe', 'or', 'nord', 'repos', 'ail', 'beurre', 'farine', 'poivre', 'miel',
  // Shop packs.
  'foot', 'pétanque', 'tricot', 'bricolage', 'jardinage', 'couture', 'pêche à la ligne', 'photographie', 'bénévolat', 'cache-cache', 'baby-foot', 'dressage', 'seigle', 'variété', 'encens', 'carême', 'Pâques', 'Vendredi saint', 'miséricorde', 'Saint-Valentin', 'Toussaint',
  'covoiturage', 'autostop'])
/** Nouns used only in the plural. */
export const PLURAL_ONLY = new Set<string>(['gens', 'vacances', 'lunettes', 'jumelles', 'prolongations', 'moustaches', 'mots croisés', 'petits pois', 'écouteurs', 'paroles', 'coulisses', 'tourtereaux', 'tongs', 'ténèbres'])

const FEMININE: Record<string, string> = {
  beau: 'belle', nouveau: 'nouvelle', vieux: 'vieille', bon: 'bonne', bref: 'brève', joueur: 'joueuse', menteur: 'menteuse', malin: 'maligne', bénin: 'bénigne', blanc: 'blanche', long: 'longue', frais: 'fraîche', doux: 'douce', faux: 'fausse', roux: 'rousse',
  sec: 'sèche', public: 'publique', gentil: 'gentille', gros: 'grosse', gras: 'grasse', bas: 'basse', épais: 'épaisse', fou: 'folle', inquiet: 'inquiète', complet: 'complète', secret: 'secrète', discret: 'discrète', pareil: 'pareille', favori: 'favorite', grec: 'grecque', franc: 'franche', tout: 'toute',
  aigu: 'aiguë', ambigu: 'ambiguë', paysan: 'paysanne', éditeur: 'éditrice', inventeur: 'inventrice', collectionneur: 'collectionneuse', admirateur: 'admiratrice', dessinateur: 'dessinatrice', inspecteur: 'inspectrice', donateur: 'donatrice', conservateur: 'conservatrice', restaurateur: 'restauratrice', séducteur: 'séductrice', créateur: 'créatrice', producteur: 'productrice', organisateur: 'organisatrice', viticulteur: 'viticultrice', apiculteur: 'apicultrice', agriculteur: 'agricultrice',
  chelou: 'chelou', relou: 'relou', accro: 'accro', intello: 'intello', tueur: 'tueuse', brasseur: 'brasseuse', moqueur: 'moqueuse', brocanteur: 'brocanteuse', acheteur: 'acheteuse', déménageur: 'déménageuse', sauveteur: 'sauveteuse', râleur: 'râleuse', parfumeur: 'parfumeuse', souffleur: 'souffleuse', connaisseur: 'connaisseuse', bagarreur: 'bagarreuse', voyageur: 'voyageuse', flatteur: 'flatteuse', vendeur: 'vendeuse', danseur: 'danseuse',
}

/** Feminine of an adjective, the same word when it doesn't change: petit → petite, heureux → heureuse, jeune → jeune. */
export function feminine(word: string): string {
  if (Object.hasOwn(FEMININE, word)) return FEMININE[word]
  if (word.endsWith('e')) return word
  return word.replace(/x$/, 's').replace(/f$/, 'v').replace(/er$/, 'èr').replace(/(et|el|en|on)$/, (e) => e + e.slice(-1)) + 'e'
}

/** Masculine forms used before a vowel sound: un nouvel ami, un vieil homme. */
const BEFORE_VOWEL: Record<string, string> = { nouveau: 'nouvel', beau: 'bel', vieux: 'vieil', fou: 'fol' }

/** Determiners with forms of their own: [feminine, plural, feminine plural, before a vowel]. */
const DETERMINER: Record<string, [string, string, string, string?]> = {
  ce: ['cette', 'ces', 'ces', 'cet'], mon: ['ma', 'mes', 'mes'], ton: ['ta', 'tes', 'tes'], son: ['sa', 'ses', 'ses'],
  notre: ['notre', 'nos', 'nos'], votre: ['votre', 'vos', 'vos'], leur: ['leur', 'leurs', 'leurs'], un: ['une', 'des', 'des'], le: ['la', 'les', 'les'],
  tout: ['toute', 'tous', 'toutes'], quel: ['quelle', 'quels', 'quelles'], chaque: ['chaque', 'chaque', 'chaque'], celui: ['celle', 'ceux', 'celles'], plusieurs: ['plusieurs', 'plusieurs', 'plusieurs'],
}

/**
 * Words that answer "who?", "which one?" or "yes or no?" instead of describing: as a wrong option
 * for another word they are never believable, so only their own cards show them.
 */
export const FUNCTION_WORDS = new Set([...Object.keys(DETERMINER), 'pas', 'où', 'comment', 'quand', 'pourquoi', 'combien', 'oui', 'non', 'ne', 'y', 'en', 'autre', 'même', 'aucun', 'que', 'qui', 'quoi', 'si', 'ou',
  'dont', 'ni', 'car', 'ceci', 'voici', 'lorsque', 'puisque', 'selon', 'dès', 'sauf', 'hors', 'parmi', 'durant', 'lors', 'auprès', 'jusque', 'certes', 'soit'])

/** The forms of an adjective or noun by slot, leaving out the ones equal to the word itself. */
export function adjectiveForms(word: string): [FrenchSlot, string][] {
  const [fs, mp, fp, vowel] = Object.hasOwn(DETERMINER, word)
    ? DETERMINER[word]
    : [feminine(word), frenchPlural(word), frenchPlural(feminine(word)), BEFORE_VOWEL[word]]
  const forms: [FrenchSlot, string | undefined][] = [['fr:a:fs', fs], ['fr:a:mp', mp], ['fr:a:fp', fp], ['fr:a:vowel', vowel]]
  return forms.filter((f): f is [FrenchSlot, string] => f[1] !== undefined && f[1] !== word)
}

/** The participle and its agreement: allé, allée, allés, allées. */
export function participleForms(participe: string): [FrenchSlot, string][] {
  if (participe === 'dû') return [['fr:v:participe', 'dû'], ['fr:v:participe:fs', 'due'], ['fr:v:participe:mp', 'dus'], ['fr:v:participe:fp', 'dues']]
  const plural = /s$/.test(participe) ? participe : `${participe}s`
  return [['fr:v:participe', participe], ['fr:v:participe:fs', `${participe}e`], ['fr:v:participe:mp', plural], ['fr:v:participe:fp', `${participe}es`]]
}

/** One spelling for the typed answers: œ as oe, straight apostrophes. */
const sameSpelling = (word: string) => word.toLowerCase().replace(/œ/g, 'oe').replace(/’/g, "'")

/** An expression that starts with a verb, split after it: "faire peur" → ["faire", "peur"], "se mettre à" → ["mettre", "à"]. */
export function verbAndRest(expression: string): [verb: string, rest: string] | null {
  const bare = bareVerb(expression)
  const at = bare.indexOf(' ')
  return at > 0 && conjugate(bare.slice(0, at)) ? [bare.slice(0, at), bare.slice(at + 1)] : null
}

/** Which form of the lemma the answer is, or null when it is the lemma itself or another word. */
export function frenchSlot(lemma: string, answer: string): FrenchSlot | null {
  const a = sameSpelling(answer)
  const base = lemma.toLowerCase()
  if (a === sameSpelling(base)) return null
  if (ELIDED[a]?.includes(base)) return 'fr:short'
  // "faire peur": only the verb changes (fait peur, font peur). In "je vais me mettre à" the pronoun is in the sentence.
  const split = verbAndRest(base)
  if (split) {
    if (!a.endsWith(` ${sameSpelling(split[1])}`)) return null
    const form = a.slice(0, -split[1].length - 1)
    return form === split[0] ? 'fr:v:infinitif' : frenchSlot(split[0], form)
  }
  const verb = conjugate(base)
  if (!verb) return adjectiveForms(base).find(([, f]) => sameSpelling(f) === a)?.[0] ?? null
  // The infinitive after another verb: "comment tu veux t'____" → appeler.
  if (a === bareVerb(base)) return 'fr:v:infinitif'
  for (const tense of PERSONAL_TENSES) {
    const person = verb[tense].indexOf(a)
    if (person >= 0) return `fr:v:${tense}:${person}`
  }
  const participle = participleForms(verb.participe).find(([, f]) => f === a)
  if (participle) return participle[0]
  if (a === verb.gerondif) return 'fr:v:gerondif'
  const order = verb.imperatif.indexOf(a)
  if (order >= 0) return `fr:v:imperatif:${order}`
  // A noun written like a verb: un souvenir, des souvenirs.
  return adjectiveForms(base).find(([, f]) => sameSpelling(f) === a)?.[0] ?? null
}

/** Another word in the same form, or null when it has none (an unknown verb, a noun with no plural). */
export function inFrenchSlot(word: string, slot: FrenchSlot | null): string | null {
  const base = word.toLowerCase()
  if (!slot) return word
  if (slot === 'fr:short') return shortForm(base) ?? null
  const [, kind, form, detail] = slot.split(':')
  if (kind === 'v') {
    const split = verbAndRest(base)
    if (split) {
      const changed = inFrenchSlot(split[0], slot)
      return changed && `${changed} ${split[1]}`
    }
    const verb = conjugate(base)
    if (!verb) return null
    if (form === 'infinitif') return bareVerb(base)
    if (form === 'gerondif') return verb.gerondif
    if (form === 'participe') return participleForms(verb.participe).find(([s]) => s === slot)?.[1] ?? null
    return verb[form as PersonalTense | 'imperatif'][Number(detail)] ?? null
  }
  if (COLLECTIVE.has(base) || PLURAL_ONLY.has(base)) return null
  return adjectiveForms(base).find(([s]) => s === slot)?.[1] ?? word
}

const TENSE_PT: Record<string, string> = {
  present: 'Presente', imparfait: 'Imperfeito (imparfait)', futur: 'Futuro', conditionnel: 'Condicional', subjonctif: 'Subjuntivo',
}
const ENDING_PT: Record<string, string> = { fs: 'feminino', mp: 'plural', fp: 'feminino plural' }

/** The slot in Portuguese, for the tip after a wrong answer: "Presente, com je". */
export function slotText(slot: FrenchSlot | null): string {
  if (!slot) return 'a palavra como está no dicionário'
  if (slot === 'fr:short') return 'Forma curta, antes de vogal'
  const [, kind, form, detail] = slot.split(':')
  if (kind === 'v') {
    if (form === 'participe') return `Particípio${detail ? ` no ${ENDING_PT[detail]}` : ''}`
    if (form === 'gerondif') return 'Forma em -ant'
    if (form === 'infinitif') return 'Infinitivo'
    if (form === 'imperatif') return `Imperativo, com ${['tu', 'nous', 'vous'][Number(detail)]}`
    return `${TENSE_PT[form]}, com ${PERSONS[Number(detail)]}`
  }
  return { fs: 'Feminino', mp: 'Plural', fp: 'Feminino plural', vowel: 'Antes de vogal, no masculino' }[form] ?? form
}

let forms: Set<string> | undefined
/** Every form of every verb of the course, to tell a missing accent mark from another form (parle, parlé). */
export function isFrenchVerbForm(word: string): boolean {
  forms ??= new Set(knownVerbs().flatMap((v) => {
    const c = conjugate(v)!
    return [v, ...PERSONAL_TENSES.flatMap((t) => c[t]), ...c.imperatif, c.gerondif, ...participleForms(c.participe).map(([, f]) => f)]
  }))
  return forms.has(word)
}

/** The gender of each noun of the course, filled as its cards are built (helpers.ts): "maison" and "maisons" → f. */
const genders = new Map<string, 'm' | 'f'>()
export function rememberGender(noun: string, gender: 'm' | 'f') {
  genders.set(sameSpelling(noun), gender)
  genders.set(sameSpelling(frenchPlural(noun)), gender)
}

/** The likely gender of a noun that is not in the course, from its ending: la nation, la voiture; le fromage, le bateau. */
export function guessGender(noun: string): 'm' | 'f' {
  const word = noun.toLowerCase().split(' ')[0]
  if (/(?:age|isme|iste|ège|è[mt]e|ogue|scope|phone|gramme|mètre|cide|ire|aume|able)$/.test(word)) return 'm'
  return /(?:e|ion|son|[^é]té|ité|tié|eur)$/.test(word) && !/(?:teur|ieur|seur|deur|geur|neur|lion|vion|pion|camion)$/.test(word) ? 'f' : 'm'
}

export const isNoun = (word: string) => genders.has(word)
export const genderOf = (noun: string) => genders.get(noun)

const ARTICLE = /^(le|la|les|un|une|des) (.+)$|^(l')(.+)$/

/**
 * An article typed before the noun: "la maison" for "maison". Null when there is none; otherwise
 * the noun and whether that article is right for it (le maison is not).
 */
export function withoutArticle(typed: string): { word: string; fits: boolean } | null {
  const m = typed.match(ARTICLE)
  if (!m) return null
  const [article, word] = [m[1] ?? m[3], m[2] ?? m[4]]
  const gender = genders.get(word)
  if (article === "l'") return { word, fits: elides(word) }
  if ((article === 'le' || article === 'la') && elides(word)) return { word, fits: false }
  return { word, fits: article === 'les' || article === 'des' || !gender || (gender === 'f') === (article === 'la' || article === 'une') }
}

/** The noun with "un" or "une", which show the gender that "l'" hides: une école. */
export const withArticle = (noun: string, gender: 'm' | 'f' | undefined): string =>
  PLURAL_ONLY.has(noun) ? `des ${noun}` : `${gender === 'f' ? 'une' : 'un'} ${noun}`
