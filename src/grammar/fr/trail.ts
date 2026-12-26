import type { GrammarGroup } from '../trail.ts'
import type { FrenchRuleTopic } from './rules.ts'
import type { FrenchTense } from './tenses.ts'

const c = (topic: FrenchTense | FrenchRuleTopic, short: string) => ({ topic, short })

/** The four groups of 📝 Gramática in the French course, in trip order. */
export const FRENCH_GROUPS: GrammarGroup[] = [
  {
    id: 'tenses', icon: '⏳', name: 'Tempos verbais',
    about: 'Do presente ao condicional. Na escrita o verbo muda bastante; no som, bem menos: parle, parles e parlent são iguais.',
    challenges: [
      c('present', 'je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent.'), c('present-irregular', 'je fais, je prends, je vais: os mais usados mudam.'),
      c('negation', 'ne + verbo + pas: je ne mange pas de pain.'), c('futur-proche', 'Igual ao português: je vais manger, sem nada no meio.'),
      c('passe-compose', 'O passado da conversa: j\'ai mangé, tu as fini, il a pris.'), c('passe-compose-etre', 'Ir, vir, chegar, ficar: elle est allée, ils sont partis.'),
      c('imparfait', 'Avant: je mangeais, il prenait, nous étions.'), c('futur', 'Demain: je mangerai, je serai, j\'irai.'),
      c('imperatif', 'Com tu: mange, prends. Com vous: mangez, prenez.'), c('subjonctif', 'Il faut que je fasse, que tu ailles, qu\'il prenne.'), c('conditionnel', 'O que você faria: je mangerais, j\'irais, je voudrais.'),
    ],
  },
  {
    id: 'rules', icon: '📐', name: 'Regrinhas',
    about: 'Onde o português atrapalha: gêneros trocados, du pain, c\'est ou il est, os pronomes y e en.',
    challenges: [
      c('gender', 'la mer, la dent, le voyage: quase iguais, com o gênero trocado.'), c('articles', 'l\'hôtel, au marché, du voisin; j\'aime LE café.'), c('partitive', 'du pain, de la salade, de l\'eau; pas DE pain.'),
      c('plural', 'livres, gâteaux, chevaux; o -s não tem som.'), c('cest-ilest', 'c\'est un ami; il est grand; elle est médecin.'), c('possessive', 'ma valise, mon amie, leurs enfants: combina com a coisa.'),
      c('question', 'est-ce que, qu\'est-ce que, quoi, quel.'), c('avoir-faim', 'j\'ai faim, j\'ai trente ans, il fait froid.'), c('prepositions', 'à Paris, en France, au Brésil, chez Marie.'),
      c('adjectives', 'un bel hôtel, une voiture blanche: quem vem antes e quem vem depois.'), c('reflexive', 'je me lève, nous nous levons, lève-toi !'), c('comparative', 'plus que, aussi que, meilleur, mieux.'),
      c('tu-vous', 'tu para amigos; vous para desconhecidos e para vários.'), c('time', 'depuis, il y a, pendant, dans, en.'), c('pronouns', 'je le vois, je lui parle, avec moi.'),
      c('y-en', 'j\'y vais = vou lá; j\'en veux = quero disso.'), c('relative', 'qui faz, que recebe, où é lugar, dont é "de que".'),
    ],
  },
  {
    id: 'links', icon: '🔗', name: 'Conectivos',
    about: 'As palavras que ligam frases e ideias: são elas que fazem a fala de iniciante virar conversa.',
    challenges: [
      c('link-basic', 'et, ou, mais, parce que, donc, si.'), c('link-sequence', 'd\'abord, puis, ensuite, enfin; avant de e après avoir.'), c('link-contrast', 'pourtant, même si, malgré, par contre, au lieu de.'),
      c('link-talk', 'alors, du coup, en fait, d\'ailleurs, bref, quand même.'), c('link-formal', 'toutefois, en outre, par conséquent, afin de.'),
    ],
  },
  {
    id: 'traps', icon: '🪤', name: 'Armadilhas',
    about: 'Não é gramática, mas derruba muito brasileiro: sons que mudam a palavra, falsos cognatos, frases secas e palavras que mudam no Quebec.',
    challenges: [
      c('pronunciation', 'poisson não é poison, beaucoup não é "beau cul".'), c('false-friends', 'Parecem português, mas querem dizer outra coisa (attendre = esperar).'), c('polite', 'Comece com Bonjour e troque je veux por je voudrais.'),
      c('country-words', 'gosses, blonde, déjeuner: mudam da França para o Quebec.'),
    ],
  },
]
