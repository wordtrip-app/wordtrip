import type { GrammarGroup } from '../trail.ts'
import type { ItalianRuleTopic } from './rules.ts'
import type { ItalianTense } from './tenses.ts'

const c = (topic: ItalianTense | ItalianRuleTopic, short: string) => ({ topic, short })

/** The four groups of 📝 Gramática in the Italian course, in trip order. */
export const ITALIAN_GROUPS: GrammarGroup[] = [
  {
    id: 'tenses', icon: '⏳', name: 'Tempos verbais',
    about: 'Do presente ao "se eu fizesse". O final do verbo diz a pessoa, então io, tu e noi quase sempre somem, como em português.',
    challenges: [
      c('presente', 'parlo, parli, parla, parliamo, parlate, parlano.'), c('presente-irregolare', 'faccio, vado, vengo, finisco: os mais usados mudam.'),
      c('stare-gerundio', 'sto mangiando, stai dormendo: igual ao "estou comendo".'), c('passato-prossimo', 'O passado da conversa: ho mangiato, hai preso, ha detto.'),
      c('passato-prossimo-essere', 'Ir, vir, chegar, ficar: lei è andata, loro sono partiti.'), c('imperfetto', 'Prima: mangiavo, prendeva, eravamo.'),
      c('futuro', 'Domani: mangerò, sarò, andrò.'), c('imperativo', 'Com tu: guarda, prendi. Com Lei: guardi, prenda.'),
      c('condizionale', 'O que você faria: mangerei, andrei, vorrei.'), c('congiuntivo', 'È importante che tu sia, che lui venga, che io faccia.'),
      c('congiuntivo-imperfetto', 'Se eu fizesse: se facessi, se avessi, se fossi.'),
    ],
  },
  {
    id: 'rules', icon: '📐', name: 'Regrinhas',
    about: 'Onde o português atrapalha: lo e gli, plurais em -i, nello e sull\', mi piace, e as palavrinhas ci e ne.',
    challenges: [
      c('gender', 'il latte, il fiore, la macchina: quase iguais, com o gênero trocado.'), c('articles', 'il libro, lo zaino, l\'amico; i, gli, le.'), c('plural', 'libri, case, chiavi; città e caffè não mudam.'),
      c('there-is', 'c\'è uma coisa, ci sono várias, ecco mostra.'), c('avere-fame', 'ho fame, ho trent\'anni, fa freddo.'), c('essere-stare', 'sono stanco, mas sto bene: essere faz quase tudo.'),
      c('joined', 'nel, sulla, dell\', agli: preposição + artigo numa palavra só.'), c('places', 'a Roma, in Italia, da Marco, di Napoli.'), c('possessive', 'la mia casa, mas mia madre, sem artigo.'),
      c('piacere', 'mi piace il caffè, mi piacciono i gatti.'), c('adjectives', 'un bel film, un buon amico: quem encurta antes do nome.'), c('reflexive', 'mi alzo, ci vediamo, alzati!'),
      c('tu-lei', 'tu para amigos; Lei para desconhecidos.'), c('time', 'da due anni, due anni fa, per, fra.'), c('comparative', 'più di, più che, meglio, migliore.'),
      c('pronouns', 'lo vedo, le parlo, gliel\'ho detto.'), c('ci-ne', 'ci vado = vou lá; ne voglio = quero disso.'), c('relative', 'che, cui, chi, dove.'),
    ],
  },
  {
    id: 'links', icon: '🔗', name: 'Conectivos',
    about: 'As palavras que ligam frases e ideias: são elas que fazem a fala de iniciante virar conversa.',
    challenges: [
      c('link-basic', 'e, o, ma, perché, quindi, se.'), c('link-sequence', 'prima, poi, infine; prima di e dopo aver.'), c('link-contrast', 'però, anche se, nonostante, invece, mentre.'),
      c('link-talk', 'allora, comunque, insomma, magari, dai, boh.'), c('link-formal', 'tuttavia, inoltre, pertanto, al fine di.'),
    ],
  },
  {
    id: 'traps', icon: '🪤', name: 'Armadilhas',
    about: 'Não é gramática, mas derruba muito brasileiro: letras dobradas que mudam a palavra, falsos cognatos, frases secas e palavras que mudam de região.',
    challenges: [
      c('pronunciation', 'anno não é ano, penne não é pene.'), c('false-friends', 'Parecem português, mas querem dizer outra coisa (salire = subir).'), c('polite', 'Troque voglio por vorrei e ciao por buongiorno.'),
      c('regional-words', 'anguria ou cocomero? Muda do norte ao sul.'),
    ],
  },
]
