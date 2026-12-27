import type { ManualTopic } from './topics.ts'

// What the in-app manual says differently in the Italian course, by topic id. The course is being
// built: the parts that don't exist yet say so, and ITALIAN_EDITS changes a few words of the others
// (a city, an example, the language, the single accent).

/** Topics of the parts the Italian course doesn't have yet (App.tsx, WITH_TRAILS). */
const NOT_YET = [
  'habilitacao', 'gramatica', 'coringas', 'numeros', 'direcoes', 'ditado', 'ipa', 'who-am-i', 'trilhas', 'oficina', 'porta-luvas', 'caravana', 'radio',
  'diario', 'completar', 'baralhos', 'compartilhar-baralho', 'passeio', 'sobre',
]
/** Sections of a topic that wait for the Painel and the game. */
const SECTIONS_NOT_YET: Record<string, string[]> = { lojinha: ['🎧 Ditados temáticos', '🎫 VIP'] }
const TITLES: Record<string, string> = { 'who-am-i': '🕵️ Chi sono?', ipa: '🏕️ IPA (os sons do italiano)', aparencia: '🎨 Aparência, voz e sons' }

/** Words of the English manual changed in a topic: [what it says, what it says in Italian]. */
export const ITALIAN_EDITS: Record<string, [from: string, to: string][]> = {
  chefoes: [['o feirante do pastel em São Paulo, o Boto-cor-de-rosa em Manaus, o dançarino de tango em Buenos Aires…', 'como a Nonna Assunta, da cantina da esquina, na sua cidade.']],
  'chefao-final': [
    ['nos Estados Unidos: o Tio Sam confere todo o inglês da viagem', 'na Itália, dentro do Coliseu: Dante e Virgílio conferem todo o italiano da viagem'],
    ['Chave das Américas', 'Chave de Roma'],
  ],
  provas: [
    ['Valem também as contrações por extenso (I am), a grafia britânica (colour) e as alternativas do card.', 'Valem também as alternativas do card.'],
    ['Erro de forma (-s, -ed…)', 'Erro de forma (o verbo em outra pessoa ou tempo, o gênero, o plural)'],
  ],
  card: [
    ['a definição em inglês e', 'a definição em italiano e'],
    ['o outro sotaque, nota de uso,', 'a palavra em inglês,'],
    ['plural especial (life → lives, incontáveis)', 'o artigo e o plural dos substantivos (la casa, le case)'],
    ['comparação dos adjetivos (big → bigger → the biggest)', 'as formas dos adjetivos (nuovo, nuova, nuovi, nuove)'],
    ['(work no lugar de works)', '(parlo no lugar de parla)'],
  ],
  frases: [['she runs, two churches, depois o passado e outros tempos verbais', 'parlo, parliamo, due case, depois o passado e outros tempos verbais']],
  outros: [
    ['a partir de Medellín', 'a partir de Melbourne'],
    ['I’m running late ou No worries', 'Non ti preoccupare ou Ci sentiamo dopo'],
    ['Drive a hard bargain', 'Prendere due piccioni con una fava'],
  ],
  revisoes: [['vencer o chefão de Manaus', 'vencer o chefão de Nova Trento']],
  hotel: [['abre no chefão dos Lençóis Maranhenses', 'abre no chefão de Campos do Jordão']],
  drive: [['do chefão do Rio de Janeiro', 'do chefão de Venda Nova do Imigrante']],
  exportar: [['do chefão de Fernando de Noronha', 'do chefão de Santos']],
  dicionario: [[
    'Tocou numa palavra de um card e ela não está na rota nem na lojinha? No dicionário, use **📓 Guardar no Diário**: ela vai para **📥 Para completar** com a frase do card.',
    'Por enquanto, o dicionário só conhece as palavras do curso, em qualquer forma: toque em **parliamo** e ele abre parlare.',
  ]],
  nota: [
    ['Valem contrações, grafia britânica e as outras respostas que o card aceita.', 'Valem as outras respostas que o card aceita.'],
    ['(-s, -ed, -ing, plural, ortografia…)', '(pessoa do verbo, gênero, plural, ortografia…)'],
    ['(client no lugar de customer)', '(gradevole no lugar de piacevole)'],
    ['Em **frases longas**, uma letra trocada numa palavra comprida é perdoada, menos no verbo ou quando vira outra palavra (then × than).', 'Em **frases longas**, valem as mesmas regras, palavra por palavra.'],
  ],
  lojinha: [['(em inglês ou português)', '(em italiano ou português)']],
  aparencia: [
    ['**Sotaque principal:** americano ou britânico. Define o áudio e o primeiro IPA mostrado.', '**Sotaque:** o italiano tem um só, o padrão, entendido no país inteiro.'],
    ['feminina ou masculina para cada sotaque (padrão: americana feminina e britânica masculina)', 'feminina ou masculina (padrão: feminina)'],
  ],
}

/** Rules of the typed answer that only Italian has, at the end of the topic of the grade. */
const TYPED_ANSWER = [
  '**Italiano digitado:** acento errado vale **Quase** (citta ou citta\' por città), menos quando muda a palavra (e × è) ou a forma do verbo (parlo × parlò).',
  '**Letra dupla:** esquecer uma vale **Quase** (matina por mattina), menos quando vira outra palavra: nono é "nono", nonno é "avô".',
  'Pode digitar o artigo junto: **la casa** vale por casa. **il casa** é erro de gênero, com a correção; o artigo do gênero certo na forma errada (il studente, un amica) vale **Quase**.',
]

/** The fold of the Italian card, at the end of the topic of the card. */
const EXPLANATION = '**💬 Explicação**, logo abaixo do significado, diz em poucas linhas o que engana quem fala português, com no máximo um quadro de exemplos para ouvir (🔊 e 🐢). Começa fechada: toque no título para abrir. O próximo card vem do jeito que você deixou.'

/** A topic of the manual as the Italian course shows it. */
export function inItalian(topic: ManualTopic): ManualTopic {
  const title = TITLES[topic.id] ?? topic.title
  if (NOT_YET.includes(topic.id)) return { id: topic.id, title, bullets: ['🚧 Em preparo: esta parte ainda não chegou ao curso de italiano.'] }
  const edits = ITALIAN_EDITS[topic.id] ?? []
  const missing = SECTIONS_NOT_YET[topic.id] ?? []
  const edit = (text: string) => edits.reduce((t, [from, to]) => t.replace(from, to), text)
  return {
    ...topic, title,
    bullets: [...topic.bullets.map(edit), ...(topic.id === 'nota' ? TYPED_ANSWER : topic.id === 'card' ? [EXPLANATION] : [])],
    ...(topic.sections && { sections: topic.sections.filter((s) => !missing.includes(s.title)).map((s) => ({ ...s, bullets: s.bullets.map(edit) })) }),
  }
}
