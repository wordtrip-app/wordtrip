import { conjugate, knownVerbs, PERSONAL_TENSES, PERSONS, type PersonalTense } from './verbs.ts'

// The form of a Spanish word in a sentence, as a slot: `es:v:presente:0` (yo hablo), `es:v:gerundio`,
// `es:n:p` (plural), `es:a:fs` (feminine adjective). The study screens use it to give wrong options
// in the same form and to explain a wrong answer.

export type SpanishSlot = `es:${string}`

/** Plurals that gain an accent mark, because the stress stays on the same syllable. */
const PLURAL: Record<string, string> = { joven: 'jóvenes', examen: 'exámenes', imagen: 'imágenes', orden: 'órdenes', origen: 'orígenes', crimen: 'crímenes',
  caries: 'caries', bíceps: 'bíceps', kosher: 'kosher', champú: 'champús', clip: 'clips', primer: 'primeros', recién: 'recién',
  carácter: 'caracteres', menú: 'menús', récord: 'récords', chip: 'chips', chef: 'chefs', régimen: 'regímenes', volumen: 'volúmenes',
  chat: 'chats', ticket: 'tickets', mitin: 'mítines', eslogan: 'eslóganes', barman: 'bármanes', páncreas: 'páncreas', ninot: 'ninots', crack: 'cracks', influencer: 'influencers',
  spoiler: 'spoilers', tráiler: 'tráilers', pódcast: 'pódcast', piercing: 'piercings', 'me gusta': 'me gusta', 'fuera de serie': 'fuera de serie',
}

/** Nouns that stay the same after another noun: coches cama, horas pico, tarjetas llave. */
const SECOND_NOUN = new Set(['cama', 'llave', 'despertador', 'pico', 'mate', 'luz', 'web', 'avión', 'robot', 'espía', 'fuente', 'turista', 'policía', 'invernadero', 'antirrobo', 'IP'])

/** Plural: casa → casas, ciudad → ciudades, vez → veces; tarjeta de crédito → tarjetas de crédito, oso polar → osos polares. */
export function spanishPlural(word: string): string {
  if (Object.hasOwn(PLURAL, word)) return PLURAL[word]
  if (word.includes(' ')) {
    const words = word.split(' ')
    // What comes after the first preposition stays as it is.
    const at = words.findIndex((w) => /^(de|del|a|al|en|para|por|bajo|con|sin)$/.test(w))
    return words.map((w, i) => ((at >= 0 && i >= at) || (i > 0 && SECOND_NOUN.has(w)) ? w : spanishPlural(w))).join(' ')
  }
  if (/[aeiouáéó]$/.test(word)) return `${word}s`
  // Longer words ending in an unstressed -s stay the same: la crisis, las crisis; el cumpleaños, los cumpleaños.
  if (/[aeiou][^aeiou]+[aeiou]s$/.test(word) && !/[áéíóú][^aeiou]*$/.test(word.slice(0, -1))) return word
  if (/z$/.test(word)) return `${word.slice(0, -1)}ces`
  // A stressed last syllable loses its accent mark with the extra one (canción → canciones),
  // except the one that splits two vowels (país → países).
  const at = /[aeo][íú][ns]$/.test(word) ? -1 : word.search(/[áéíóú][ns]$/)
  if (at >= 0) return `${word.slice(0, at)}${{ á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' }[word[at]]}${word.slice(at + 1)}es`
  return `${word}es`
}

/** The likely gender of a noun, from its ending: la ventana, la canción, la ciudad; el libro, el problema, el viaje. */
export function guessGender(noun: string): 'm' | 'f' {
  const word = noun.toLowerCase().split(' ')[0]
  if (/(?:[eo]ma|grama|ista|día|mapa|planeta)$/.test(word)) return 'm'
  return /(?:a|ción|sión|dad|tad|tud|umbre|itis|triz)$/.test(word) ? 'f' : 'm'
}

/** Nouns used only in the singular: one word for many people or things. */
export const COLLECTIVE = new Set(['gente', 'dinero', 'ropa', 'leche', 'azúcar', 'salud', 'sangre', 'suerte', 'paz',
  'hambre', 'sed', 'fe', 'calor', 'humor', 'naturaleza', 'norte', 'sur', 'oeste',
  'basura', 'plata', 'luto', 'magia', 'conciencia', 'pánico', 'supervivencia', 'surf', 'equilibrio', 'algodón', 'prensa', 'oposición', 'vigilancia', 'oxígeno', 'calma',
  'buceo', 'oscuridad', 'nostalgia', 'soledad', 'tabaco', 'confianza', 'imaginación', 'literatura', 'justicia', 'patrimonio', 'existencia', 'atmósfera', 'contaminación',
  'petróleo', 'gasolina', 'electricidad', 'consumo', 'equipaje', 'pobreza', 'turismo', 'limpieza', 'caos', 'maíz', 'harina', 'mantequilla', 'juventud',
  'aprendizaje', 'inteligencia', 'actualidad', 'agricultura', 'ganado', 'fama', 'orgullo',
  'magnitud', 'densidad', 'geografía', 'humedad', 'vegetación', 'escasez', 'radiación', 'aire', 'inmensidad', 'ironía', 'reputación', 'descaro',
  'elegancia', 'lealtad', 'valentía', 'destreza', 'rebeldía', 'vértigo', 'misericordia', 'cortesía', 'amabilidad', 'simpatía', 'convivencia',
  'tolerancia', 'diversidad', 'discriminación', 'comunidad', 'sabiduría', 'riego', 'esplendor', 'decadencia', 'piedad', 'fraternidad', 'entendimiento',
  'creatividad', 'estética', 'yeso', 'geometría', 'melancolía', 'conservación', 'belleza', 'perfección', 'admiración', 'innovación', 'azafrán',
  'robótica', 'alcohol', 'arrepentimiento', 'sudor', 'tranquilidad', 'rentabilidad', 'inflación', 'papeleo', 'arquitectura', 'cemento', 'urbanismo',
  'hormigón', 'simetría', 'serenidad', 'armonía', 'devoción', 'humildad', 'gratitud', 'compasión', 'caridad', 'eternidad', 'aprecio', 'paciencia',
  'aliento', 'pureza', 'cansancio', 'incienso', 'quietud', 'psicología', 'ansiedad', 'olvido', 'subconsciente', 'esquí', 'contrabando', 'propaganda',
  'aceleración', 'munición', 'crueldad', 'contabilidad', 'publicidad', 'adrenalina', 'socorro', 'aburrimiento', 'tocino', 'maquinaria', 'liderazgo',
  'productividad', 'eficacia', 'caza', 'autenticidad', 'humanidad', 'fauna', 'flora', 'leña', 'paja', 'ganadería', 'constancia', 'solidaridad', 'barro',
  'fatiga', 'agotamiento', 'ciudadanía', 'nobleza', 'inocencia', 'culpabilidad', 'prestigio', 'coherencia', 'honestidad', 'autoestima', 'ternura',
  'desprecio', 'rabia', 'ira', 'desesperación', 'sensibilidad', 'madurez', 'desconfianza', 'euforia', 'impaciencia', 'ingeniería', 'precisión',
  'exactitud', 'funcionamiento', 'asombro', 'eficiencia', 'complejidad', 'abastecimiento', 'censura', 'fútbol', 'objetividad', 'realismo', 'dignidad',
  'fidelidad', 'generosidad', 'inmortalidad', 'artesanía',
  // Shop packs
  'ajedrez', 'bricolaje', 'jardinería', 'alfarería', 'plastilina', 'senderismo', 'ganchillo', 'póquer', 'flamenco', 'pelaje', 'ropa interior', 'crianza', 'parentesco',
  'San Valentín', 'desamor', 'brócoli', 'perejil', 'cilantro', 'Semana Santa', 'marfil', 'presión arterial', 'flexibilidad', 'ritmo cardíaco', 'percusión',
  'familia política', 'niñez', 'adolescencia', 'pubertad', 'mayoría de edad', 'adultez', 'mediana edad', 'vejez', 'viudez', 'custodia', 'maternidad', 'mal de amores',
  'calefacción', 'ortografía', 'Papá Noel', 'Día de los Inocentes', 'Año Nuevo', 'Viernes Santo', 'cuaresma', 'confeti', 'avena', 'aceite de oliva', 'carne molida',
  'papel higiénico', 'equipaje de mano', 'exceso de equipaje', 'desfase horario', 'caspa', 'media pensión', 'cristianismo', 'judaísmo', 'islam', 'budismo', 'hinduismo',
  'Corán', 'Torá', 'Buda', 'Ramadán', 'karma', 'Pachamama', 'santería', 'mal humor', 'desánimo', 'entusiasmo', 'asco', 'empatía', 'pereza', 'vista al mar',
  'reanimación', 'dopaje', 'gimnasia', 'natación', 'atletismo', 'esgrima', 'tiro con arco', 'boxeo', 'yudo', 'halterofilia', 'voleibol', 'puntualidad',
  'disponibilidad', 'trabajo en equipo', 'teletrabajo', 'desempleo', 'seguridad social', 'mano de obra', 'acoso laboral', 'educación física', 'selectividad',
  'Día de Muertos', 'papel picado', 'Grito de Dolores', 'Cinco de Mayo', 'San Fermín', 'tomatina', 'Feria de Abril', 'Noche de San Juan', 'Inti Raymi',
  'atención al cliente', 'megafonía', 'primera clase', 'clase ejecutiva', 'clase turista', 'modo avión', 'colorete', 'acné', 'banca en línea', 'calderilla',
  'cuesta de enero', 'dinero negro', 'cobertura', 'wifi', 'programación', 'código abierto', 'almacenamiento en la nube', 'fibra óptica', 'ancho de banda',
  'ciberseguridad', 'suplantación de identidad', 'reconocimiento facial', 'inteligencia artificial', 'aprendizaje automático', 'vandalismo', 'perjurio',
  'legítima defensa', 'falta de pruebas', 'libertad bajo fianza', 'libertad condicional', 'cadena perpetua', 'letra pequeña', 'postureo', 'salseo', 'neta',
  'posta', 'buena onda', 'arte callejero', 'ciencia ficción', 'cine mudo', 'cámara lenta', 'ley seca', 'voto por correo', 'desinformación', 'fotosíntesis',
  'hidrógeno', 'helio', 'dióxido de carbono', 'médula espinal', 'tapeo', 'tequila', 'vodka', 'reguetón', 'minigolf', 'karting', 'realidad virtual',
  'teología', 'eucaristía', 'Trinidad', 'Espíritu Santo', 'redención', 'juicio final', 'purgatorio', 'más allá', 'clero', 'monoteísmo', 'apologética',
  'sentido de la vida', 'libre albedrío', 'moralidad', 'ética', 'problema del mal', 'ateísmo', 'teísmo', 'deísmo', 'panteísmo', 'politeísmo', 'materialismo',
  'naturalismo', 'relativismo', 'humanismo', 'escepticismo', 'carga de la prueba', 'Big Bang', 'ajuste fino', 'creacionismo', 'salud mental', 'bienestar',
  'insomnio', 'claustrofobia', 'paranoia', 'desintoxicación', 'autocuidado', 'autocontrol', 'atención plena', 'resiliencia', 'autoayuda', 'cambio climático',
  'calentamiento global', 'efecto invernadero', 'capa de ozono', 'energía renovable', 'reciclaje', 'lluvia ácida', 'deforestación', 'reforestación',
  'deshielo', 'nivel del mar', 'biodiversidad', 'prehistoria', 'Edad de Piedra', 'Edad Media', 'Renacimiento', 'arqueología', 'reconquista', 'esclavitud',
  'abolición', 'Revolución Industrial', 'sufragio', 'Guerra Fría', 'Muro de Berlín', 'carrera espacial', 'prosa', 'realismo mágico', 'algodón de azúcar',
  'metabolismo'])

/** Nouns used only in the plural. */
export const PLURAL_ONLY = new Set(['vacaciones', 'tortolitos', 'fuegos artificiales', 'Reyes Magos', 'papas fritas', 'grandes almacenes', 'rebajas', 'objetos perdidos',
  'recién casados', 'bodas de plata', 'cenizas', 'sobras', 'primeros auxilios', 'cuidados intensivos', 'juegos olímpicos', 'recursos humanos', 'gastos de envío', 'pestañas postizas', 'vacas flacas', 'datos móviles',
  'esposas', 'Fallas', 'dibujos animados', 'palomitas', 'bolos', 'derechos civiles'])

/** Feminine of an adjective, the same word when it doesn't change: nuevo → nueva, encantador → encantadora, musulmán → musulmana, gruñón → gruñona, grande → grande. */
export const feminine = (word: string) => word.replace(/o$/, 'a').replace(/([dts]or)$/, '$1a').replace(/mán$/, 'mana').replace(/ñón$/, 'ñona')

/** Short forms before a masculine noun: buen amigo, primer día; "gran" goes before any noun. */
const SHORT_FORM: Record<string, string> = { bueno: 'buen', malo: 'mal', primero: 'primer', tercero: 'tercer', grande: 'gran',
  alguno: 'algún', ninguno: 'ningún', cualquiera: 'cualquier',
}

/** Determiners with forms of their own: [feminine, plural, feminine plural]. */
const DETERMINER: Record<string, [string, string, string]> = {
  este: ['esta', 'estos', 'estas'], ese: ['esa', 'esos', 'esas'], aquel: ['aquella', 'aquellos', 'aquellas'], mi: ['mi', 'mis', 'mis'], tu: ['tu', 'tus', 'tus'], su: ['su', 'sus', 'sus'], cada: ['cada', 'cada', 'cada'],
  varios: ['varias', 'varios', 'varias'], ambos: ['ambas', 'ambos', 'ambas'], cuyo: ['cuya', 'cuyos', 'cuyas'],
}

/**
 * Words that answer "which one?", "where?" or "yes or no?" instead of describing: as a wrong option
 * for another word they are never believable, so only their own cards show them.
 */
export const FUNCTION_WORDS = new Set([...Object.keys(DETERMINER), 'todo', 'mío', 'tuyo', 'suyo', 'nuestro', 'alguno', 'ninguno', 'cualquiera', 'tanto', 'tal', 'quien', 'donde', 'dónde', 'cómo', 'cuándo', 'no', 'sí'])

/** The forms of an adjective by slot, its own form first. */
export function adjectiveForms(word: string): [SpanishSlot, string][] {
  const [fs, mp, fp] = Object.hasOwn(DETERMINER, word) ? DETERMINER[word] : [feminine(word), spanishPlural(word), spanishPlural(feminine(word))]
  const forms: [SpanishSlot, string][] = [['es:a:fs', fs], ['es:a:mp', mp], ['es:a:fp', fp]]
  if (SHORT_FORM[word]) forms.push(['es:a:short', SHORT_FORM[word]])
  return forms.filter(([, f]) => f !== word)
}

const variants = (form: string) => form.split(' / ')

/** An expression that starts with a verb, split after it: "hacer falta" → ["hacer", "falta"]. */
export function verbAndRest(expression: string): [verb: string, rest: string] | null {
  const at = expression.indexOf(' ')
  return at > 0 && conjugate(expression.slice(0, at)) ? [expression.slice(0, at), expression.slice(at + 1)] : null
}

/** Which form of the lemma the answer is, or null when it is the lemma itself or another word. */
export function spanishSlot(lemma: string, answer: string): SpanishSlot | null {
  const a = answer.toLowerCase()
  const base = lemma.toLowerCase()
  if (a === base) return null
  // "hacer falta": only the verb changes (hace falta, hacen falta).
  const split = verbAndRest(base)
  if (split) return a.endsWith(` ${split[1]}`) ? spanishSlot(split[0], a.slice(0, -split[1].length - 1)) : null
  const verb = conjugate(base)
  if (verb) {
    for (const tense of PERSONAL_TENSES) {
      const person = verb[tense].findIndex((f) => variants(f).includes(a))
      if (person >= 0) return `es:v:${tense}:${person}`
    }
    if (a === verb.gerundio) return 'es:v:gerundio'
    if (a === verb.participio) return 'es:v:participio'
    if (a === verb.imperativo) return 'es:v:imperativo'
    return null
  }
  // Adjectives before nouns: "nuevos" is the masculine plural of the first, "casas" the plural of the second.
  return adjectiveForms(base).find(([, f]) => f === a)?.[0] ?? null
}

/** Another word in the same form, or null when it has none (an unknown verb, a word that doesn't change). */
export function inSpanishSlot(word: string, slot: SpanishSlot | null): string | null {
  const base = word.toLowerCase()
  if (!slot) return word
  const [, kind, tense, person] = slot.split(':')
  if (kind === 'v') {
    const split = verbAndRest(base)
    if (split) {
      const form = inSpanishSlot(split[0], slot)
      return form && `${form} ${split[1]}`
    }
    const verb = conjugate(base)
    if (!verb) return null
    const form = person === undefined ? verb[tense as 'gerundio' | 'participio' | 'imperativo'] : verb[tense as PersonalTense][Number(person)]
    return variants(form)[0] || null
  }
  if (COLLECTIVE.has(base) || PLURAL_ONLY.has(base)) return null
  if (slot === 'es:a:short') return SHORT_FORM[base] ?? word
  return adjectiveForms(base).find(([s]) => s === slot)?.[1] ?? word
}

const TENSE_PT: Record<PersonalTense, string> = {
  presente: 'Presente', preterito: 'Passado (pretérito)', imperfecto: 'Passado (imperfecto)', futuro: 'Futuro',
  condicional: 'Condicional', subjuntivo: 'Subjuntivo',
}

/** The slot in Portuguese, for the tip after a wrong answer: "Presente, com yo". */
export function slotText(slot: SpanishSlot | null): string {
  if (!slot) return 'a palavra como está no dicionário'
  const [, kind, form, person] = slot.split(':')
  if (kind === 'v') {
    if (person !== undefined) return `${TENSE_PT[form as PersonalTense]}, com ${PERSONS[Number(person)]}`
    return { gerundio: 'Gerúndio', participio: 'Particípio', imperativo: 'Imperativo, com tú' }[form] ?? form
  }
  return { fs: 'Feminino', mp: 'Plural', fp: 'Feminino plural', short: 'Forma curta, antes do substantivo' }[form] ?? form
}

let forms: Set<string> | undefined
/** Every form of every verb of the course, to tell a missing accent mark from another form (hablo, habló). */
export function isSpanishVerbForm(word: string): boolean {
  forms ??= new Set(knownVerbs().flatMap((v) => {
    const c = conjugate(v)!
    return [v, ...PERSONAL_TENSES.flatMap((t) => c[t].flatMap(variants)), c.gerundio, c.participio, c.imperativo]
  }))
  return forms.has(word)
}
