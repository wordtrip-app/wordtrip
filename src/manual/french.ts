import type { ManualTopic } from './topics.ts'

// What the in-app manual says differently in the French course, by topic id. The course is being
// built: the parts that don't exist yet say so, and FRENCH_EDITS changes a few words of the others
// (a city, an example, the language).

/** Topics of the parts the French course doesn't have yet (App.tsx, WITH_TRAILS). */
const NOT_YET = [
  'habilitacao', 'gramatica', 'coringas', 'numeros', 'direcoes', 'ditado', 'ipa', 'who-am-i', 'trilhas', 'oficina', 'porta-luvas', 'caravana', 'radio',
  'diario', 'completar', 'baralhos', 'compartilhar-baralho', 'passeio', 'sobre',
]
/** Sections of a topic that the French course doesn't have yet. */
const SECTIONS_NOT_YET: Record<string, string[]> = { lojinha: ['🎧 Ditados temáticos', '🎫 VIP'] }
const TITLES: Record<string, string> = { 'who-am-i': '🕵️ Qui suis-je ?', ipa: '🏕️ IPA (os sons do francês)' }

/** Words of the English manual changed in a topic: [what it says, what it says in French]. */
export const FRENCH_EDITS: Record<string, [from: string, to: string][]> = {
  chefoes: [['o feirante do pastel em São Paulo, o Boto-cor-de-rosa em Manaus, o dançarino de tango em Buenos Aires…', 'como Madame Odette, da padaria da esquina, na sua cidade.']],
  'chefao-final': [
    ['nos Estados Unidos: o Tio Sam confere todo o inglês da viagem', "na França: D'Artagnan e os Três Mosqueteiros conferem todo o francês da viagem"],
    ['Chave das Américas', 'Chave de Paris'],
  ],
  provas: [['Erro de forma (-s, -ed…)', 'Erro de forma (o verbo em outra pessoa ou tempo, o gênero, o plural)']],
  card: [
    ['a definição em inglês e', 'a definição em francês e'],
    ['o outro sotaque, nota de uso,', 'o outro sotaque,'],
    ['plural especial (life → lives, incontáveis)', 'o gênero e o plural dos substantivos (une maison, des maisons)'],
    ['comparação dos adjetivos (big → bigger → the biggest)', 'as formas dos adjetivos (nouveau, nouvelle, nouvel)'],
  ],
  revisoes: [['vencer o chefão de Manaus', 'vencer o chefão da Chapada Diamantina']],
  hotel: [['abre no chefão dos Lençóis Maranhenses', 'abre no chefão de Goiânia']],
  drive: [['do chefão do Rio de Janeiro', 'do chefão de Curitiba']],
  outros: [
    ['a partir de Medellín', 'a partir de Marigot'],
    ['I’m running late ou No worries', 'Pas de souci ou Je te tiens au courant'],
    ['Drive a hard bargain', 'Faire d’une pierre deux coups'],
  ],
  lojinha: [
    ['(em inglês ou português)', '(em francês ou português)'],
    [' e dividida com as 🃏 Palavras-coringa, o 📻 Rádio e o 🧤 Porta-luvas. Você gasta onde quiser.', '.'],
  ],
  exportar: [['do chefão de Fernando de Noronha', 'do chefão do Jalapão']],
  dicionario: [['Palavra que o dicionário não conhece pede o significado em inglês', 'Palavra que o dicionário não conhece pede o significado em francês']],
  nota: [['(-s, -ed, -ing, plural, ortografia…)', '(pessoa do verbo, gênero, plural, ortografia…)']],
  aparencia: [
    ['americano ou britânico', 'da França ou do Quebec'],
    ['americana feminina e britânica masculina', 'da França feminina e do Quebec masculina'],
  ],
}

/** Rules of the typed answer that only French has, at the end of the topic of the grade. */
const TYPED_ANSWER = [
  '**Francês digitado:** acento, ç ou hífen errado vale **Quase**, menos quando muda a palavra (ou × où) ou a forma do verbo (parle × parlé). **coeur** e **cœur** são a mesma resposta.',
  'Antes de vogal, je vira **j\'**, ne vira **n\'**… Trocar um pelo outro vale **Quase**.',
  'Pode digitar o artigo junto: **la maison** vale por maison. Mas **le maison** é erro de gênero, e a correção mostra o certo.',
]

/** The fold that only the French card has, at the end of the topic of the card. */
const EXPLANATION = '**💬 Explicação**, logo abaixo do significado, ensina o que engana quem fala português: um bloco por ideia, com exemplos para ouvir (🔊 e 🐢) e o som escrito (IPA). Toque no título para fechar ou abrir: o app lembra a sua escolha.'

/** A topic of the manual as the French course shows it. */
export function inFrench(topic: ManualTopic): ManualTopic {
  if (NOT_YET.includes(topic.id)) {
    return { id: topic.id, title: TITLES[topic.id] ?? topic.title, bullets: ['🚧 Em preparo: esta parte chega ao curso de francês depois das primeiras cidades.'] }
  }
  const edits = FRENCH_EDITS[topic.id] ?? []
  const missing = SECTIONS_NOT_YET[topic.id] ?? []
  const edit = (text: string) => edits.reduce((t, [from, to]) => t.replace(from, to), text)
  return {
    ...topic,
    bullets: [...topic.bullets.map(edit), ...(topic.id === 'nota' ? TYPED_ANSWER : topic.id === 'card' ? [EXPLANATION] : [])],
    ...(topic.sections && { sections: topic.sections.filter((s) => !missing.includes(s.title)).map((s) => ({ ...s, bullets: s.bullets.map(edit) })) }),
  }
}
