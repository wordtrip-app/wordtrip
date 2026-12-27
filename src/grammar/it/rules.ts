import { italianIpa } from '../../content/it/ipa.ts'
import type { RuleInfo } from '../rules.ts'
import { choose, friend, link, number, pair, polite, s, type RuleSentence } from '../sentence.ts'

// The hand-written grammar of the Italian course: the small choices where Portuguese gets in the
// way (lo zaino, nel, mi piacciono, ci and ne), the linking words and the traps: double letters that
// change the word, false friends, rude sentences and words that change from region to region.

export type ItalianRuleTopic = 'gender' | 'articles' | 'plural' | 'there-is' | 'avere-fame' | 'essere-stare' | 'joined' | 'places' | 'possessive' | 'piacere' | 'adjectives'
  | 'reflexive' | 'tu-lei' | 'time' | 'comparative' | 'pronouns' | 'ci-ne' | 'relative'
  | 'link-basic' | 'link-sequence' | 'link-contrast' | 'link-talk' | 'link-formal'
  | 'pronunciation' | 'false-friends' | 'polite' | 'regional-words'

export const ITALIAN_RULE_TOPICS: (RuleInfo & { id: ItalianRuleTopic })[] = [
  {
    id: 'gender', label: 'a flor é il fiore: gêneros trocados', icon: '🌸', options: ['il', 'la'],
    rule: 'Quase sempre -o é masculino e -a é feminino, como em português. Mas algumas palavras trocam de gênero. Masculinas: il fiore, il viaggio, il ponte, il conto. Femininas: la macchina, la domenica, la cena, la mano. As em -zione e -sione são femininas: la stazione.',
  },
  {
    id: 'articles', label: 'il, lo, l\', la: o artigo certo', icon: '🔤', options: [],
    rule: 'Olhe o começo da palavra. Masculino: il (il libro), lo antes de z, s + consoante, gn, ps (lo zaino, lo studente), l\' antes de vogal (l\'amico). Feminino: la, l\'. Plural: i (i libri), gli (gli zaini, gli amici), le (le case). "Um": un, uno (uno zaino), una, un\' (só feminino: un\'amica).',
  },
  {
    id: 'plural', label: 'Singular e plural', icon: '👥', options: [],
    rule: 'Nada de -s: a última vogal muda. -o → -i (libri), -a → -e (case), -e → -i (chiavi). Não mudam as terminadas em acento ou consoante (le città, i film) e as curtas (le foto). -ca e -ga ganham h: amiche. Estranhos: l\'uovo, le uova; l\'uomo, gli uomini; il dito, le dita.',
  },
  {
    id: 'there-is', label: 'c\'è, ci sono, ecco', icon: '👉', options: [],
    rule: 'O "tem" e o "há": c\'è + uma coisa (c\'è una banca), ci sono + várias (ci sono due banche). No passado: c\'era, c\'erano. Para mostrar ou entregar: ecco (ecco il conto). Nunca use avere: "ha una banca" quer dizer "ele tem um banco".',
  },
  {
    id: 'avere-fame', label: 'ho fame, ho 30 anni', icon: '🍽️', options: [],
    rule: 'Como o "ter" do português: avere fame, sete, sonno, paura, caldo, freddo, ragione, bisogno di, voglia di, e a idade: ho trent\'anni. Dor: ho mal di testa. O clima usa fare: fa freddo, fa caldo.',
  },
  {
    id: 'essere-stare', label: 'essere e stare', icon: '⚖️', options: [],
    rule: 'essere faz quase todo o trabalho do nosso "ser" e "estar": sono stanco, sono a casa, la porta è aperta. stare fica para a saúde (sto bene, come stai?), o gerúndio (sto leggendo) e "ficar" (sto a casa stasera). stare per = estar prestes a: sto per uscire.',
  },
  {
    id: 'joined', label: 'nel, sulla, dell\': tudo junto', icon: '🧲', options: [],
    rule: 'a, da, di, in e su grudam no artigo: al, dal, del, nel, sul; allo, dello, nello; alla, della, nella; all\', dell\', nell\'; ai, dei, nei; agli, degli, negli; alle, delle, nelle. Repare no l dobrado. con, per e tra ficam separados. E del também quer dizer "um pouco de": del pane.',
  },
  {
    id: 'places', label: 'a, in, da, di', icon: '📍', options: [],
    rule: 'Cidade: a Roma. País, região e rua: in Italia, in Toscana, in via Roma. Casa ou loja de uma pessoa: da Marco, dal medico. De onde você vem: vengo da Napoli, mas sono di Napoli. Transporte: in treno, in macchina, mas a piedi. Muitos lugares vão sem artigo: in ufficio, in banca, a casa, a scuola.',
  },
  {
    id: 'possessive', label: 'Posse: la mia casa, mia madre', icon: '👜', options: [],
    rule: 'Com artigo, e combina com a coisa: il mio libro, la mia casa, i miei libri, le mie chiavi. Família no singular vai SEM artigo: mia madre, tuo fratello. No plural ele volta: i miei fratelli. loro sempre leva artigo e não muda: il loro padre, la loro casa.',
  },
  {
    id: 'piacere', label: 'mi piace, mi piacciono', icon: '❤️', options: [],
    rule: 'Funciona como "me agrada": quem manda no verbo é a coisa. Uma coisa ou um verbo: mi piace il caffè, mi piace viaggiare. Várias: mi piacciono i gatti. Quem gosta: mi, ti, gli, le, ci, vi. Com nome: a Marco piace. Não existe "piaccio di".',
  },
  {
    id: 'adjectives', label: 'un bel film, un buon amico', icon: '🎨', options: [],
    rule: 'Combina com o substantivo: -o, -a, -i, -e (rosso, rossa, rossi, rosse) ou -e, -i (verde, verdi). Quase sempre vem depois. Antes do nome, dois encurtam: bello funciona como o artigo (bel, bello, bell\', bei, begli) e buono como un (buon amico, buono studente).',
  },
  {
    id: 'reflexive', label: 'mi alzo: verbos com -si', icon: '🪥', options: [],
    rule: 'O pronome vem antes do verbo e muda com a pessoa: mi alzo, ti alzi, si alza, ci alziamo, vi alzate, si alzano. No passado, sempre essere: mi sono alzato, mi sono alzata. No infinitivo e na ordem com tu, gruda no fim: alzarmi, alzati!',
  },
  {
    id: 'tu-lei', label: 'tu e Lei', icon: '🎩', options: [],
    rule: 'tu para amigos, família, crianças e gente jovem; Lei para desconhecidos, lojas, chefes e mais velhos. Lei usa o verbo de "ela", para homem e mulher: Lei parla, come sta?, La ringrazio, il Suo nome. Para várias pessoas, voi. Na dúvida, Lei, até ouvir "diamoci del tu".',
  },
  {
    id: 'time', label: 'da, fa, per, fra', icon: '⏱️', options: ['da', 'fa', 'per', 'fra', 'in'],
    rule: 'da = faz tempo e continua, com o verbo no presente (vivo qui da due anni). fa = há, já passou, e vem DEPOIS (due anni fa). per = durante (ho dormito per due ore). fra ou tra = daqui a (fra due giorni). in = o tempo que leva para fazer (in dieci minuti).',
  },
  {
    id: 'comparative', label: 'Comparações: più di, più che', icon: '🆚', options: [],
    rule: 'più… di entre duas pessoas ou coisas (Marco è più alto di me); più… che entre duas qualidades, ações ou quantidades da mesma pessoa (più bello che utile). così… come = tão… quanto. buono → migliore, bene → meglio. O mais: il più alto, la città più bella.',
  },
  {
    id: 'pronouns', label: 'lo, la, li, le, gli', icon: '🔗', options: [],
    rule: 'Vêm antes do verbo. Sem preposição: lo, la, li, le = o, a, os, as (lo vedo, la chiamo). Com a: mi, ti, gli = a ele, le = a ela (gli parlo, le scrivo). Juntos: me lo, te lo, glielo. No infinitivo grudam: vederlo. Depois de preposição: con me, per te.',
  },
  {
    id: 'ci-ne', label: 'ci e ne', icon: '🪄', options: ['ci', 'ne'],
    rule: 'Duas palavrinhas que o português não tem. ci = lá, nisso: substitui a, in, su + lugar ou coisa (ci vado, ci penso). ne = disso, dele: substitui di + coisa e as quantidades (ne voglio due, ne parliamo).',
  },
  {
    id: 'relative', label: 'che, cui, chi, dove', icon: '🧵', options: ['che', 'cui', 'chi', 'dove'],
    rule: 'che é o nosso "que", para quem faz e quem recebe (la donna che parla, il libro che leggo). Depois de preposição, cui (la ragazza con cui esco, il motivo per cui parto). chi = quem, a pessoa que (chi dorme non piglia pesci). dove = onde.',
  },
  {
    id: 'link-basic', label: 'e, o, ma, perché, quindi', icon: '➕', options: [],
    rule: 'e soma, o dá opções, ma contrasta, perché pergunta e também explica, quindi mostra a consequência, se é a condição. Com o "nem… nem": né… né. "Também" é anche; "também não", neanche.',
  },
  {
    id: 'link-sequence', label: 'prima, poi, infine', icon: '🔢', options: [],
    rule: 'Para contar em ordem: prima, poi, dopo, infine ou alla fine. "Antes de fazer" = prima di + verbo; "depois de fazer" = dopo + avere/essere + particípio (dopo aver mangiato). "Assim que" = appena.',
  },
  {
    id: 'link-contrast', label: 'però, anche se, invece', icon: '🔀', options: [],
    rule: 'però = porém, e pode ir para o fim; anche se = mesmo que, embora (com indicativo); nonostante + substantivo = apesar de; mentre = enquanto; invece = já, em vez disso; invece di = em vez de; eppure = e no entanto.',
  },
  {
    id: 'link-talk', label: 'Conversa: allora, comunque, magari', icon: '💬', options: [],
    rule: 'O que faz a fala soar italiana: allora (então), comunque (de todo jeito), insomma (enfim), cioè (quer dizer), infatti (é isso mesmo, de fato), magari (talvez; quem me dera!), dai (vamos, poxa), boh (sei lá), anzi (aliás, pelo contrário), mica (nem).',
  },
  {
    id: 'link-formal', label: 'Formais: tuttavia, inoltre', icon: '👔', options: [],
    rule: 'Para textos, e-mails e trabalho: tuttavia (no entanto), inoltre (além disso), pertanto e di conseguenza (portanto), a causa di (por causa de), al fine di (a fim de), nonché (bem como), in merito a (a respeito de), poiché (visto que).',
  },
  {
    id: 'pronunciation', label: 'Letra dobrada muda a palavra', icon: '😳', options: [],
    rule: 'Em italiano a letra dobrada dura mais, e isso muda a palavra, às vezes para um palavrão. Segure a consoante: an-no, pen-ne. Também conta onde vai a força: casino e casinò. Ouça os dois lados e escolha o que você quer dizer.',
  },
  {
    id: 'false-friends', label: 'Falsos cognatos', icon: '🎭', options: [],
    rule: 'Palavras iguais ou parecidas com o português que querem dizer outra coisa. Guarde o par: o que a palavra em italiano quer dizer e qual é a armadilha.',
  },
  {
    id: 'polite', label: 'Frases que soam grosseiras', icon: '🙊', options: [],
    rule: 'Na Itália, entre dizendo Buongiorno e saia com Grazie, arrivederci. Ciao é só para quem você trata por tu. Para pedir: vorrei, potrei avere, mi può portare… Com desconhecido, Lei e mi scusi.',
  },
  {
    id: 'regional-words', label: 'Do norte ao sul', icon: '🧭', options: [],
    rule: 'A Itália virou um país só em 1861, e muitas palavras do dia a dia ainda mudam com a região. Todas são italianas: aprenda uma para falar e reconheça as outras. Na Suíça italiana também há palavras próprias, como natel, o celular.',
  },
]

/** A pair of words that one sound tells apart, with the IPA of each. */
const sound = (text: string, pt: string, right: string, wrong: string, note: string): RuleSentence =>
  pair(text, pt, `${right} /${italianIpa(right)}/`, `${wrong} /${italianIpa(wrong)}/`, note)

export const ITALIAN_RULE_SENTENCES: Record<ItalianRuleTopic, RuleSentence[]> = {
  gender: [
    s('____ fiore sul tavolo è per te.', 'il', 'A flor em cima da mesa é para você.', 'il fiore é masculino.'), s('Dopo ____ ponte, gira a destra.', 'il', 'Depois da ponte, vire à direita.', 'il ponte é masculino.'),
    s('____ viaggio dura tre ore.', 'il', 'A viagem dura três horas.', 'il viaggio, com -o: masculino.'), s('Cameriere, ____ conto, per favore.', 'il', 'Garçom, a conta, por favor.', 'il conto = a conta do restaurante.'),
    s('____ macchina è nel garage.', 'la', 'O carro está na garagem.', 'la macchina = o carro.'), s('Dammi ____ mano.', 'la', 'Me dê a mão.', 'la mano: feminino, mesmo com -o. Plural: le mani.'),
    s('Ci vediamo per ____ cena.', 'la', 'A gente se vê para o jantar.', 'la cena = o jantar; il pranzo = o almoço.'), s('____ domenica dormo fino a tardi.', 'la', 'No domingo durmo até tarde.', 'domenica é o único dia feminino.'),
    s('____ latte è in frigo.', 'il', 'O leite está na geladeira.', 'il latte.'), s('____ stazione è chiusa di notte.', 'la', 'A estação fica fechada à noite.', 'Tudo em -zione é feminino.'),
    s('Metti ____ sale nella pasta.', 'il', 'Ponha o sal no macarrão.', 'il sale = o sal.'), s('____ problema non è grave.', 'il', 'O problema não é grave.', 'Em -ma, muitas são masculinas: il problema, il tema, il clima.'),
    s('Ho perso ____ chiave di casa.', 'la', 'Perdi a chave de casa.', 'la chiave é feminino.'),
  ],
  articles: [
    choose('Dov\'è ____ zaino di Marco?', 'lo', ['il', 'l\''], 'Onde está a mochila do Marco?', 'Antes de z: lo zaino.'), choose('____ libro è sul tavolo.', 'il', ['lo', 'l\''], 'O livro está em cima da mesa.', 'Começo simples: il.'),
    choose('____ amico di Anna è simpatico.', 'l\'', ['il', 'lo'], 'O amigo da Anna é simpático.', 'Antes de vogal: l\'amico.'), choose('____ studente arriva in ritardo.', 'lo', ['il', 'l\''], 'O estudante chega atrasado.', 's + consoante: lo studente, lo specchio.'),
    choose('____ amici di Luca sono qui.', 'gli', ['i', 'l\''], 'Os amigos do Luca estão aqui.', 'Plural de l\' e de lo, no masculino: gli.'), choose('Compro ____ giornali al bar.', 'i', ['gli', 'le'], 'Compro os jornais no bar.', 'Plural de il: i.'),
    choose('____ uova sono fresche.', 'le', ['gli', 'i'], 'Os ovos estão frescos.', 'l\'uovo é masculino, le uova é feminino.'), choose('Ho ____ amica a Torino.', 'un\'', ['un', 'una'], 'Tenho uma amiga em Turim.', 'Feminino antes de vogal: un\', com apóstrofo.'),
    choose('Marco è ____ amico di scuola.', 'un', ['un\'', 'uno'], 'O Marco é um amigo da escola.', 'Masculino antes de vogal: un, sem apóstrofo.'), choose('C\'è ____ specchio in bagno.', 'uno', ['un', 'una'], 'Tem um espelho no banheiro.', 's + consoante: uno specchio.'),
    choose('____ spaghetti sono pronti.', 'gli', ['i', 'le'], 'O espaguete está pronto.', 's + consoante no plural: gli. E em italiano spaghetti é plural.'), choose('____ acqua è fredda.', 'l\'', ['la', 'le'], 'A água está fria.', 'Antes de vogal, la vira l\'.'),
  ],
  plural: [
    number('Compro due ____.', 'libri', 'libros', 'Compro dois livros.', '-o → -i. O plural italiano não tem -s.'), number('Le ____ sono chiuse.', 'finestre', 'finestri', 'As janelas estão fechadas.', '-a → -e.'),
    number('Dove sono le ____?', 'chiavi', 'chiave', 'Onde estão as chaves?', '-e → -i, também no feminino.'), number('Ci sono tante ____ in Italia.', 'città', 'citte', 'Tem muitas cidades na Itália.', 'Com acento no fim: não muda.'),
    number('Due ____, per favore.', 'caffè', 'caffi', 'Dois cafés, por favor.', 'Com acento no fim: não muda.'), number('Le mie ____ vivono a Roma.', 'amiche', 'amice', 'As minhas amigas moram em Roma.', '-ca → -che, para manter o som de k.'),
    number('I miei ____ arrivano domani.', 'amici', 'amichi', 'Os meus amigos chegam amanhã.', 'amico → amici, com som de "tch". Já parco → parchi.'), number('Voglio due ____.', 'uova', 'uovi', 'Quero dois ovos.', 'l\'uovo → le uova.'),
    number('Quegli ____ parlano troppo.', 'uomini', 'uomi', 'Aqueles homens falam demais.', 'l\'uomo → gli uomini.'), number('Ho visto due ____ ieri sera.', 'film', 'filmi', 'Vi dois filmes ontem à noite.', 'Termina em consoante: não muda.'),
    number('Mi fanno male le ____.', 'dita', 'diti', 'Os meus dedos estão doendo.', 'il dito → le dita. Igual: le braccia, le ginocchia.'), number('Guarda queste ____!', 'foto', 'fote', 'Olhe estas fotos!', 'foto, moto, auto e radio não mudam: são palavras encurtadas.'),
  ],
  'there-is': [
    choose('____ una farmacia qui vicino?', 'C\'è', ['Ha', 'Ci sono'], 'Tem uma farmácia aqui perto?', 'Uma coisa: c\'è. Ha quer dizer "ele tem".'), choose('In frigo ____ due birre.', 'ci sono', ['c\'è', 'hanno'], 'Na geladeira tem duas cervejas.', 'Várias coisas: ci sono.'),
    choose('____ il conto, signore.', 'Ecco', ['C\'è', 'Ci'], 'Aqui está a conta, senhor.', 'Para entregar: ecco.'), choose('Non ____ nessuno in casa.', 'c\'è', ['ha', 'ci sono'], 'Não tem ninguém em casa.', 'nessuno é singular: non c\'è nessuno.'),
    choose('Ieri ____ molta gente al mercato.', 'c\'era', ['c\'erano', 'aveva'], 'Ontem tinha muita gente no mercado.', 'gente é singular: c\'era.'), choose('Quando ero piccolo, qui ____ tre cinema.', 'c\'erano', ['c\'era', 'avevano'], 'Quando eu era pequeno, aqui tinha três cinemas.', 'Plural no passado: c\'erano.'),
    choose('____ l\'autobus, corri!', 'Ecco', ['È', 'Ci sono'], 'Olha o ônibus, corra!', 'Para mostrar o que aparece: ecco.'), choose('Quanti piani ____?', 'ci sono', ['c\'è', 'ci è'], 'Quantos andares tem?', 'Plural: ci sono.'),
    choose('Pronto, ____ Paolo?', 'c\'è', ['è', 'sta'], 'Alô, o Paolo está?', 'Pessoa que está ou não em casa: c\'è Paolo?'), choose('Oggi ____ il sole.', 'c\'è', ['fa', 'ha'], 'Hoje está sol.', 'c\'è il sole, c\'è vento, c\'è nebbia.'),
    choose('Domani ____ una festa in piazza.', 'ci sarà', ['ci saranno', 'avrà'], 'Amanhã vai ter uma festa na praça.', 'Futuro: ci sarà, ci saranno.'),
  ],
  'avere-fame': [
    choose('____ fame, andiamo a mangiare?', 'Ho', ['Sono', 'Sto'], 'Estou com fome, vamos comer?', 'avere fame, nunca essere.'), choose('Mia figlia ____ otto anni.', 'ha', ['è', 'fa'], 'A minha filha tem oito anos.', 'Idade com avere, e anni não pode faltar.'),
    choose('Oggi ____ freddo.', 'fa', ['è', 'ha'], 'Hoje está frio.', 'O tempo: fa freddo, fa caldo.'), choose('Chiudi la finestra, ____ freddo.', 'ho', ['sono', 'faccio'], 'Feche a janela, estou com frio.', 'A pessoa: ho freddo. sono freddo = sou uma pessoa fria.'),
    choose('Hai ragione tu, io ____ torto.', 'ho', ['sono', 'faccio'], 'Você tem razão, eu estou errado.', 'avere ragione e avere torto.'), choose('Ho bisogno ____ aiuto.', 'di', ['a', 'da'], 'Preciso de ajuda.', 'avere bisogno di.'),
    choose('Non ho voglia ____ uscire.', 'di', ['a', 'per'], 'Não estou com vontade de sair.', 'avere voglia di + verbo.'), choose('Ho mal ____ testa.', 'di', ['a', 'nella'], 'Estou com dor de cabeça.', 'mal di testa, mal di denti, mal di pancia.'),
    choose('I bambini ____ paura del buio.', 'hanno', ['sono', 'stanno'], 'As crianças têm medo do escuro.', 'avere paura di.'), choose('____ stanco, vado a letto.', 'Sono', ['Ho', 'Faccio'], 'Estou cansado, vou para a cama.', 'stanco é adjetivo: com essere. Já o sono é ho sonno.'),
    choose('Quanti anni ____?', 'hai', ['sei', 'fai'], 'Quantos anos você tem?', 'Idade com avere.'), choose('Abbiamo ____ sete!', 'molta', ['molto', 'molti'], 'Estamos com muita sede!', 'sete é feminino: molta sete, molta fame.'),
  ],
  'essere-stare': [
    choose('Come ____, signora?', 'sta', ['è', 'ha'], 'Como a senhora está?', 'Saúde: stare. "Com\'è?" quer dizer "como é?".'), choose('La porta ____ aperta.', 'è', ['sta', 'ha'], 'A porta está aberta.', 'Estado de uma coisa: essere.'),
    choose('____ a casa, puoi venire.', 'Sono', ['Ho', 'È'], 'Estou em casa, pode vir.', 'Onde alguém está: essere.'), choose('____ leggendo un bel libro.', 'Sto', ['Sono', 'Ho'], 'Estou lendo um livro bonito.', 'Gerúndio só com stare.'),
    choose('Il caffè ____ freddo.', 'è', ['sta', 'fa'], 'O café está frio.', 'Coisa quente ou fria: essere.'), choose('Il treno ____ per partire.', 'sta', ['è', 'va'], 'O trem está para partir.', 'stare per + verbo = estar prestes a.'),
    choose('Oggi ____ molto felice.', 'sono', ['sto', 'ho'], 'Hoje estou muito feliz.', 'Com adjetivo: essere.'), choose('Ieri non ____ bene.', 'stavo', ['ero', 'avevo'], 'Ontem eu não estava bem.', 'bene e male pedem stare.'),
    choose('Dove ____ le chiavi?', 'sono', ['è', 'hanno'], 'Onde estão as chaves?', 'Lugar das coisas: essere, no plural sono.'), choose('____ zitto un momento!', 'Sta\'', ['È', 'Ha'], 'Fique quieto um momento!', 'Ordem com stare: sta\' (ou stai) zitto, attento, tranquillo.'),
    choose('Marta ____ in vacanza.', 'è', ['sta', 'ha'], 'A Marta está de férias.', 'in vacanza, in ritardo, in viaggio: com essere.'),
  ],
  joined: [
    choose('Il gatto dorme ____ tavolo.', 'sul', ['su il', 'nel'], 'O gato dorme em cima da mesa.', 'su + il = sul.'), choose('Il latte è ____ frigorifero.', 'nel', ['in il', 'nello'], 'O leite está na geladeira.', 'in + il = nel.'),
    choose('La chiave è ____ zaino.', 'nello', ['nel', 'in lo'], 'A chave está na mochila.', 'in + lo = nello, com l dobrado.'), choose('Vado ____ stazione.', 'alla', ['a la', 'al'], 'Vou à estação.', 'a + la = alla.'),
    choose('Il bar ____ albergo è chiuso.', 'dell\'', ['del', 'dello'], 'O bar do hotel está fechado.', 'di + l\' = dell\'.'), choose('Scrivo ____ amici di Milano.', 'agli', ['ai', 'a gli'], 'Escrevo aos amigos de Milão.', 'a + gli = agli.'),
    choose('Vorrei ____ pane, per favore.', 'del', ['di', 'dello'], 'Eu queria pão, por favor.', 'Um pouco de: del pane, della frutta, dei pomodori.'), choose('Esco ____ ufficio alle sei.', 'dall\'', ['dal', 'della'], 'Saio do escritório às seis.', 'da + l\' = dall\'.'),
    choose('Le foto ____ bambini sono belle.', 'dei', ['degli', 'di i'], 'As fotos das crianças são bonitas.', 'di + i = dei.'), choose('Cammino ____ strade del centro.', 'nelle', ['negli', 'in le'], 'Ando pelas ruas do centro.', 'in + le = nelle.'),
    choose('Esco ____ amici.', 'con gli', ['cogli', 'con i'], 'Saio com os amigos.', 'con fica separado: con il, con gli.'), choose('Il treno arriva ____ otto.', 'alle', ['agli', 'a le'], 'O trem chega às oito.', 'Hora com artigo: alle otto, mas all\'una e a mezzogiorno.'),
  ],
  places: [
    choose('Vivo ____ Roma da due anni.', 'a', ['in', 'da'], 'Moro em Roma há dois anos.', 'Cidade: a.'), choose('Quest\'estate andiamo ____ Italia.', 'in', ['a', 'all\''], 'Neste verão vamos à Itália.', 'País: in, para ir e para estar.'),
    choose('Stasera ceno ____ Marco.', 'da', ['a', 'in'], 'Hoje janto na casa do Marco.', 'Casa de alguém: da, sem "casa".'), choose('Domani vado ____ medico.', 'dal', ['al', 'nel'], 'Amanhã vou ao médico.', 'Profissional: dal medico, dal parrucchiere.'),
    choose('Sono ____ Napoli, ma vivo a Torino.', 'di', ['da', 'in'], 'Sou de Nápoles, mas moro em Turim.', 'essere di + cidade.'), choose('Vengo ____ Brasile.', 'dal', ['di', 'del'], 'Venho do Brasil.', 'venire da + artigo do país.'),
    choose('Andiamo ____ piedi?', 'a', ['in', 'di'], 'Vamos a pé?', 'a piedi, mas in macchina, in treno, in bici.'), choose('Viaggiano ____ treno.', 'in', ['di', 'a'], 'Eles viajam de trem.', 'Transporte: in treno, ou con il treno.'),
    choose('Torno ____ casa alle sei.', 'a', ['in', 'alla'], 'Volto para casa às seis.', 'a casa, sem artigo, para ir e para estar.'), choose('I bambini sono ____ scuola.', 'a', ['nella', 'da'], 'As crianças estão na escola.', 'a scuola, a casa, a teatro: sem artigo.'),
    choose('Abito ____ via Garibaldi.', 'in', ['a', 'alla'], 'Moro na rua Garibaldi.', 'Rua e praça: in via, in piazza.'), choose('Andiamo ____ mare domenica?', 'al', ['in', 'a il'], 'Vamos à praia no domingo?', 'al mare, mas in montagna e in campagna.'),
  ],
  possessive: [
    choose('Dov\'è ____ valigia?', 'la mia', ['mia', 'il mio'], 'Onde está a minha mala?', 'Com artigo: la mia valigia.'), choose('____ madre cucina benissimo.', 'Mia', ['La mia', 'Il mio'], 'A minha mãe cozinha muito bem.', 'Família no singular: sem artigo.'),
    choose('____ fratelli vivono in Canada.', 'I miei', ['Miei', 'Mie'], 'Os meus irmãos moram no Canadá.', 'Família no plural: o artigo volta.'), choose('Quanti anni ha ____ sorella?', 'tua', ['la tua', 'tuo'], 'Quantos anos tem a sua irmã?', 'Família no singular: sem artigo.'),
    choose('Anna cerca ____ occhiali.', 'i suoi', ['i sua', 'suoi'], 'A Anna está procurando os óculos dela.', 'Combina com occhiali, não com Anna.'), choose('____ casa è in centro.', 'La loro', ['Loro', 'La sua loro'], 'A casa deles fica no centro.', 'loro leva artigo e nunca muda.'),
    choose('____ padre fa il cuoco.', 'Il loro', ['Loro', 'I loro'], 'O pai deles é cozinheiro.', 'Com loro, até a família leva artigo.'), choose('Signora, è ____ borsa?', 'la Sua', ['la tua', 'Sua'], 'Senhora, é a sua bolsa?', 'Com Lei: il Suo, la Sua.'),
    choose('Questo posto è ____.', 'mio', ['di me', 'il io'], 'Este lugar é meu.', 'Depois de essere, pode ir sem artigo: è mio.'), choose('Venite a ____!', 'casa mia', ['la mia casa', 'mia la casa'], 'Venham à minha casa!', 'Expressão pronta: a casa mia, a casa tua.'),
    choose('Ho perso ____ chiavi.', 'le mie', ['i miei', 'mie'], 'Perdi as minhas chaves.', 'Feminino plural: le mie.'),
  ],
  piacere: [
    choose('Mi ____ il caffè.', 'piace', ['piaccio', 'piacciono'], 'Gosto de café.', 'Uma coisa: piace.'), choose('Mi ____ i film italiani.', 'piacciono', ['piace', 'piaccio'], 'Gosto dos filmes italianos.', 'Várias coisas: piacciono.'),
    choose('Ti piace ____ in montagna?', 'camminare', ['di camminare', 'cammini'], 'Você gosta de caminhar na montanha?', 'Verbo no infinitivo, sem di.'), choose('____ Marco piace il mare.', 'A', ['Il', 'Di'], 'O Marco gosta do mar.', 'Com nome: a Marco piace.'),
    choose('Anna è vegetariana: non ____ piace la carne.', 'le', ['la', 'gli'], 'A Anna é vegetariana: não gosta de carne.', 'A ela: le piace.'), choose('Paolo è felice: ____ piacciono i regali.', 'gli', ['lo', 'le'], 'O Paolo está feliz: ele gosta dos presentes.', 'A ele: gli piace, gli piacciono.'),
    choose('Il concerto mi è ____ molto.', 'piaciuto', ['piacuto', 'piaciuta'], 'Gostei muito do show.', 'Passado com essere: mi è piaciuto il concerto, mi è piaciuta la festa.'), choose('____ piace la pizza?', 'Vi', ['Voi', 'Vostro'], 'Vocês gostam de pizza?', 'mi, ti, gli, le, ci, vi.'),
    choose('Mi ____ provare quel vino.', 'piacerebbe', ['piacerei', 'piacerebbero'], 'Eu gostaria de provar aquele vinho.', 'Vontade: mi piacerebbe.'), choose('Siamo brasiliani: il freddo non ____ piace.', 'ci', ['si', 'noi'], 'Somos brasileiros: não gostamos do frio.', 'A nós: ci piace.'),
  ],
  adjectives: [
    choose('Abbiamo visto un ____ film.', 'bel', ['bello', 'bell\''], 'Vimos um filme bonito.', 'Antes do nome, bello funciona como il: bel film.'), choose('Che ____ occhi hai!', 'begli', ['belli', 'bei'], 'Que olhos bonitos você tem!', 'Como gli: begli occhi.'),
    choose('Marco è un ____ amico.', 'buon', ['buono', 'bene'], 'O Marco é um bom amigo.', 'Como un: buon amico, buon libro.'), choose('Questo vino è ____.', 'buono', ['buon', 'bene'], 'Este vinho é bom.', 'Depois do verbo, a forma inteira.'),
    choose('Ho comprato due camicie ____.', 'bianche', ['biance', 'bianchi'], 'Comprei duas camisas brancas.', '-ca → -che: bianche.'), choose('Mi piacciono le mele ____.', 'verdi', ['verde', 'verdes'], 'Gosto das maçãs verdes.', '-e → -i, nos dois gêneros.'),
    choose('Le scarpe ____ sono nuove.', 'blu', ['blue', 'blui'], 'Os sapatos azuis são novos.', 'blu, rosa e viola nunca mudam.'), choose('È una ragazza molto ____.', 'gentile', ['gentila', 'gentili'], 'É uma moça muito gentil.', 'Em -e, o feminino é igual.'),
    choose('Che ____ idea!', 'bell\'', ['bel', 'bello'], 'Que ideia bonita!', 'Antes de vogal: bell\'idea.'), choose('Questa pizza è ____ buona.', 'molto', ['molta', 'molte'], 'Esta pizza é muito boa.', 'Antes de adjetivo, molto não muda.'),
    choose('Ho ____ amici a Bologna.', 'molti', ['molto', 'molte'], 'Tenho muitos amigos em Bolonha.', 'Antes de substantivo, molto combina.'), choose('Sono strade ____.', 'lunghe', ['lunge', 'lunghi'], 'São ruas compridas.', '-ga → -ghe.'),
  ],
  reflexive: [
    choose('____ alle sette.', 'Mi alzo', ['Alzo me', 'Mi alza'], 'Eu me levanto às sete.', 'mi + alzo.'), choose('Come ____?', 'ti chiami', ['si chiami', 'chiami te'], 'Como você se chama?', 'tu → ti, não si.'),
    choose('____ domani al bar.', 'Ci vediamo', ['Si vediamo', 'Vediamoci noi'], 'A gente se vê amanhã no bar.', 'noi → ci.'), choose('Marta ____ i denti.', 'si lava', ['lava i suoi', 'ti lava'], 'A Marta escova os dentes.', 'Partes do corpo: si lava i denti, sem possessivo.'),
    choose('Ieri Anna si ____ tardi.', 'è svegliata', ['ha svegliato', 'è svegliato'], 'Ontem a Anna acordou tarde.', 'No passado, sempre essere, e combina.'), choose('____, è tardi!', 'Alzati', ['Ti alza', 'Alzi ti'], 'Levante-se, está tarde!', 'Na ordem com tu, o pronome gruda no fim.'),
    choose('Voglio ____ un po\'.', 'riposarmi', ['mi riposare', 'riposarsi'], 'Quero descansar um pouco.', 'No infinitivo gruda, e muda com a pessoa: riposarmi.'), choose('I ragazzi ____ molto.', 'si divertono', ['divertono', 'ci divertono'], 'Os meninos se divertem muito.', 'loro → si.'),
    choose('Voi ____ presto?', 'vi svegliate', ['si svegliate', 'ci svegliate'], 'Vocês acordam cedo?', 'voi → vi.'), choose('Non ____ di te.', 'mi dimentico', ['dimentico me', 'si dimentico'], 'Não me esqueço de você.', 'dimenticarsi di.'),
    choose('____ bene, signora?', 'Si sente', ['Ti senti', 'Sente si'], 'A senhora se sente bem?', 'Com Lei: si.'),
  ],
  'tu-lei': [
    choose('Buongiorno signora, come ____?', 'sta', ['stai', 'state'], 'Bom dia, como a senhora está?', 'Com Lei, o verbo de "ela": sta.'), choose('Ciao Luca, come ____?', 'stai', ['sta', 'state'], 'Oi, Luca, como você está?', 'Com amigo: tu.'),
    choose('____, dov\'è la stazione?', 'Mi scusi', ['Scusami', 'Mi scusa'], 'Com licença, onde fica a estação?', 'Desconhecido na rua: mi scusi, ou só scusi.'), choose('Professore, posso ____ una domanda?', 'farLe', ['farti', 'farvi'], 'Professor, posso lhe fazer uma pergunta?', 'A Lei: Le, também para homem.'),
    choose('Signor Rossi, qual è ____ numero?', 'il Suo', ['il tuo', 'la Sua'], 'Senhor Rossi, qual é o seu número?', 'Com Lei: Suo.'), choose('Mamma, mi ____ una mano?', 'dai', ['dà', 'date'], 'Mãe, você me dá uma mão?', 'Família: tu.'),
    choose('Possiamo ____ del tu?', 'darci', ['dirci', 'farci'], 'Podemos nos tratar por "tu"?', 'dare del tu = tratar por você; dare del Lei = tratar por senhor.'), choose('Dottore, ____ ringrazio.', 'La', ['Ti', 'Lo'], 'Doutor, eu lhe agradeço.', 'La, com Lei, até para homem.'),
    choose('Ragazzi, ____ pronti?', 'siete', ['sei', 'è'], 'Pessoal, vocês estão prontos?', 'Várias pessoas: voi.'), choose('Signora, ____ pure.', 'si accomodi', ['accomodati', 'ti accomodi'], 'Senhora, fique à vontade.', 'Convite formal: si accomodi. Com amigo: accomodati.'),
    choose('Buonasera, ____ prenotato un tavolo?', 'ha', ['hai', 'avete tu'], 'Boa noite, o senhor reservou uma mesa?', 'Com Lei: ha.'),
  ],
  time: [
    s('Vivo a Milano ____ tre anni.', 'da', 'Moro em Milão há três anos.', 'Ainda continua: da, com o presente.'), s('Siamo arrivati due ore ____.', 'fa', 'Chegamos há duas horas.', 'Já passou: fa, depois do tempo.'),
    s('Ho studiato ____ tutta la notte.', 'per', 'Estudei a noite toda.', 'Duração que acabou: per.'), s('Il treno parte ____ dieci minuti.', 'fra', 'O trem sai daqui a dez minutos.', 'Daqui a: fra ou tra.'),
    s('Aspetto ____ mezz\'ora e non arriva nessuno.', 'da', 'Estou esperando há meia hora e não chega ninguém.', 'aspetto da = estou esperando há.'), s('Mio nonno è nato cento anni ____.', 'fa', 'O meu avô nasceu há cem anos.', 'fa vem sempre depois.'),
    s('Mi sposo ____ un mese!', 'fra', 'Vou me casar daqui a um mês!', 'Futuro: fra.'), s('Questa ricetta si prepara ____ venti minuti.', 'in', 'Esta receita se prepara em vinte minutos.', 'O tempo que leva: in.'),
    s('Lavoro qui ____ gennaio.', 'da', 'Trabalho aqui desde janeiro.', 'da também é "desde".'), s('Un mese ____ abbiamo comprato casa.', 'fa', 'Há um mês compramos uma casa.', 'Mesmo no começo da frase: un mese fa.'),
    s('Ha piovuto ____ due giorni, poi è uscito il sole.', 'per', 'Choveu por dois dias, depois saiu o sol.', 'Durante: per.'), s('Ci vediamo ____ poco!', 'fra', 'A gente se vê daqui a pouco!', 'fra poco = daqui a pouco.'),
  ],
  comparative: [
    choose('Milano è più cara ____ Napoli.', 'di', ['che', 'da'], 'Milão é mais cara que Nápoles.', 'Entre duas cidades ou pessoas: di.'), choose('Mia sorella è più alta ____ me.', 'di', ['che', 'come'], 'A minha irmã é mais alta que eu.', 'Entre duas pessoas: di me, di te.'),
    choose('È più difficile parlare ____ capire.', 'che', ['di', 'da'], 'É mais difícil falar do que entender.', 'Entre duas ações: che.'), choose('Mangio più pesce ____ carne.', 'che', ['di', 'della'], 'Como mais peixe do que carne.', 'Entre duas quantidades: che.'),
    choose('Il treno è più veloce ____ autobus.', 'dell\'', ['che', 'di'], 'O trem é mais rápido que o ônibus.', 'di + l\' = dell\'.'), choose('Questo gelato è ____ dell\'altro.', 'migliore', ['più bene', 'meglio di'], 'Este sorvete é melhor que o outro.', 'buono → migliore, com coisa. (più buono também vale para comida.)'),
    choose('Oggi sto ____ di ieri.', 'meglio', ['migliore', 'più bene'], 'Hoje estou melhor do que ontem.', 'bene → meglio, com verbo.'), choose('È ____ del mondo!', 'la pizza più buona', ['la più buona pizza che', 'più buona la pizza'], 'É a pizza mais gostosa do mundo!', 'Artigo + nome + più + adjetivo.'),
    choose('Sono alto ____ te.', 'come', ['di', 'quanto che'], 'Sou tão alto quanto você.', 'Igualdade: come, ou quanto.'), choose('Il caffè è ____ caro del tè.', 'meno', ['menos', 'più poco'], 'O café é menos caro que o chá.', 'meno… di.'),
    choose('È stato il giorno ____ della mia vita.', 'peggiore', ['peggio', 'più male'], 'Foi o pior dia da minha vida.', 'cattivo → peggiore; male → peggio.'),
  ],
  pronouns: [
    choose('Marco? ____ vedo ogni giorno.', 'Lo', ['Gli', 'Il'], 'O Marco? Eu o vejo todos os dias.', 'vedere, sem preposição: lo.'), choose('Quando vedi Anna, ____ dici ciao?', 'le', ['la', 'gli'], 'Quando você vir a Anna, diz oi para ela?', 'dire a: a ela = le.'),
    choose('Le chiavi? Non ____ trovo.', 'le', ['li', 'gli'], 'As chaves? Não as encontro.', 'Feminino plural: le.'), choose('Paolo è lì: ____ parlo io.', 'gli', ['lo', 'le'], 'O Paolo está ali: eu falo com ele.', 'parlare a: a ele = gli.'),
    choose('Il libro? ____ presto domani.', 'Te lo', ['Ti lo', 'Lo ti'], 'O livro? Eu te empresto amanhã.', 'ti + lo = te lo; mi + lo = me lo.'), choose('Hai detto la verità a Luca? Sì, ____ ho detta.', 'gliel\'', ['le l\'', 'gli la'], 'Você contou a verdade ao Luca? Sim, contei.', 'gli ou le + la = gliela; antes de vogal, gliel\'.'),
    choose('Vieni al cinema con ____?', 'me', ['io', 'mi'], 'Você vem ao cinema comigo?', 'Depois de preposição: me, te, lui, lei, noi, voi, loro.'), choose('Voglio ____ subito.', 'chiamarla', ['la chiamare', 'chiamare la'], 'Quero ligar para ela agora mesmo.', 'No infinitivo gruda; ou antes de tudo: la voglio chiamare.'),
    choose('I pomodori? ____ compro al mercato.', 'Li', ['Gli', 'Lo'], 'Os tomates? Eu compro na feira.', 'Masculino plural: li.'), choose('____ aiuti, per favore?', 'Mi', ['Me', 'Io'], 'Você me ajuda, por favor?', 'Antes do verbo: mi. Depois de preposição: me.'),
    choose('L\'ho ____ ieri, la zia.', 'vista', ['visto', 'visti'], 'Eu vi a tia ontem.', 'Com lo, la, li, le antes de avere, o particípio combina.'),
  ],
  'ci-ne': [
    s('Vai al mercato? Sì, ____ vado adesso.', 'ci', 'Você vai à feira? Vou, vou lá agora.', 'andare a → ci.'), s('Quante mele vuoi? ____ voglio tre.', 'ne', 'Quantas maçãs você quer? Quero três.', 'Quantidade: ne + número.'),
    s('È un problema serio: ____ parliamo stasera.', 'ne', 'É um problema sério: a gente fala disso hoje à noite.', 'parlare di → ne.'), s('Non preoccuparti, ____ penso io.', 'ci', 'Não se preocupe, deixe comigo.', 'pensare a → ci. "Ci penso io" = eu cuido disso.'),
    s('Il pane è finito, non ____ abbiamo più.', 'ne', 'O pão acabou, não temos mais.', 'Quantidade zero: ne.'), s('Sei mai stato a Venezia? No, non ____ sono mai stato.', 'ci', 'Você já esteve em Veneza? Não, nunca estive lá.', 'essere a → ci.'),
    s('Babbo Natale? Io ____ credo ancora.', 'ci', 'Papai Noel? Eu ainda acredito.', 'credere a → ci.'), s('Hai fratelli? Sì, ____ ho due.', 'ne', 'Você tem irmãos? Tenho dois.', 'ne ho due: o ne é obrigatório.'),
    s('Quanto ____ vuole per arrivare?', 'ci', 'Quanto tempo leva para chegar?', 'ci vuole + tempo: ci vuole un\'ora, ci vogliono due ore.'), s('Bella idea! Che ____ dici, Marta?', 'ne', 'Boa ideia! O que você acha, Marta?', 'che ne dici? = o que você diz disso?'),
    s('La radio è rotta? Prova, non ____ riesco.', 'ci', 'O rádio quebrou? Tente, eu não consigo.', 'riuscire a → ci riesco.'), s('Sono stanco, me ____ vado.', 'ne', 'Estou cansado, vou embora.', 'andarsene = ir embora: me ne vado.'),
  ],
  relative: [
    s('La donna ____ parla è mia zia.', 'che', 'A mulher que está falando é a minha tia.', 'Quem faz: che.'), s('Il libro ____ leggo è bellissimo.', 'che', 'O livro que estou lendo é lindo.', 'O que recebe: che também.'),
    s('La ragazza con ____ esco è di Bari.', 'cui', 'A moça com quem eu saio é de Bari.', 'Depois de preposição: cui.'), s('Il motivo per ____ ti chiamo è semplice.', 'cui', 'O motivo pelo qual eu te ligo é simples.', 'per cui = pelo qual.'),
    s('____ arriva tardi non trova posto.', 'chi', 'Quem chega tarde não acha lugar.', 'A pessoa que: chi, com verbo no singular.'), s('La città ____ sono nato è piccola.', 'dove', 'A cidade onde nasci é pequena.', 'Lugar: dove, ou in cui.'),
    s('È l\'amico di ____ ti ho parlato.', 'cui', 'É o amigo de quem te falei.', 'di cui = de quem, do qual.'), s('I turisti ____ aspettano sono brasiliani.', 'che', 'Os turistas que esperam são brasileiros.', 'che não muda no plural.'),
    s('Non so ____ ha chiuso la porta.', 'chi', 'Não sei quem fechou a porta.', 'Quem, sem nome antes: chi.'), s('Conosco un posto ____ si mangia bene.', 'dove', 'Conheço um lugar onde se come bem.', 'Lugar: dove.'),
    s('La casa in ____ vivo è vecchia.', 'cui', 'A casa em que moro é velha.', 'in cui = em que.'), s('Le scarpe ____ hai comprato sono belle.', 'che', 'Os sapatos que você comprou são bonitos.', 'che nunca pode sumir.'),
  ],
  'link-basic': [
    link('Vorrei un caffè ____ un cornetto.', 'e', ['o', 'ma'], 'Eu queria um café e um croissant.', 'Soma: e.'), link('Vuoi il tè ____ il caffè?', 'o', ['e non', 'ma'], 'Você quer chá ou café?', 'Opção: o, ou oppure.'),
    link('È piccolo ____ comodo.', 'ma', ['o', 'se'], 'É pequeno, mas confortável.', 'Contraste: ma.'), link('Resto a casa ____ piove.', 'perché', ['quindi', 'ma'], 'Fico em casa porque está chovendo.', 'perché pergunta e responde.'),
    link('Ho perso il treno, ____ arrivo tardi.', 'quindi', ['perché', 'o'], 'Perdi o trem, então chego tarde.', 'Consequência: quindi, perciò.'), link('____ hai tempo, vieni con noi.', 'Se', ['Ma', 'O'], 'Se você tiver tempo, venha com a gente.', 'se + presente: nada de futuro do subjuntivo.'),
    link('Non mangio ____ carne né pesce.', 'né', ['o', 'e'], 'Não como nem carne nem peixe.', 'né… né, com acento.'), link('Vengo ____ io!', 'anche', ['neanche', 'ma'], 'Eu também vou!', 'anche vem antes: anch\'io, anche tu.'),
    link('Non lo so ____ io.', 'neanche', ['anche', 'e'], 'Eu também não sei.', 'Na negativa: neanche, nemmeno.'), link('Penso ____ sia tardi.', 'che', ['di', 'se'], 'Acho que está tarde.', 'O che não pode sumir.'),
  ],
  'link-sequence': [
    link('____ mangiamo, poi usciamo.', 'Prima', ['Infine', 'Appena'], 'Primeiro comemos, depois saímos.', 'prima… poi.'), link('Lavati le mani ____ mangiare.', 'prima di', ['prima', 'dopo'], 'Lave as mãos antes de comer.', 'prima di + verbo.'),
    link('____ aver mangiato, ho dormito.', 'Dopo', ['Prima di', 'Poi'], 'Depois de comer, dormi.', 'dopo + avere/essere + particípio.'), link('Gira a destra e ____ a sinistra.', 'poi', ['prima di', 'infine che'], 'Vire à direita e depois à esquerda.', 'poi = depois, em seguida.'),
    link('____ arrivo, ti chiamo.', 'Appena', ['Prima', 'Infine'], 'Assim que eu chegar, te ligo.', 'appena = assim que; também "acabei de".'), link('Abbiamo camminato tanto e ____ siamo arrivati.', 'alla fine', ['all\'inizio', 'appena'], 'Andamos muito e no fim chegamos.', 'alla fine = no fim das contas.'),
    link('____ di tutto, buongiorno a tutti.', 'Prima', ['Dopo', 'Poi'], 'Antes de tudo, bom dia a todos.', 'prima di tutto = antes de mais nada.'), link('____ non capivo niente, poi ho imparato.', 'All\'inizio', ['Alla fine', 'Dopo'], 'No começo eu não entendia nada, depois aprendi.', 'all\'inizio = no começo.'),
    link('Ti aspetto ____ torni.', 'finché non', ['appena', 'prima'], 'Eu te espero até você voltar.', 'finché non = até que; o non não nega.'), link('____ cucinavo, è andata via la luce.', 'Mentre', ['Dopo', 'Infine'], 'Enquanto eu cozinhava, acabou a luz.', 'mentre = enquanto.'),
  ],
  'link-contrast': [
    link('È caro, ____ è buonissimo.', 'però', ['perché', 'quindi'], 'É caro, porém é muito gostoso.', 'però = porém.'), link('Esco ____ piove.', 'anche se', ['perché', 'quindi'], 'Saio mesmo que esteja chovendo.', 'anche se + indicativo.'),
    link('____ il freddo, siamo andati al mare.', 'Nonostante', ['Perché', 'Anche se'], 'Apesar do frio, fomos à praia.', 'nonostante + substantivo.'), link('Io lavoro, lui ____ dorme.', 'invece', ['anche', 'quindi'], 'Eu trabalho, já ele dorme.', 'invece = já, por outro lado.'),
    link('____ lamentarti, aiutami!', 'Invece di', ['Prima che', 'Anche se'], 'Em vez de reclamar, me ajude!', 'invece di + verbo.'), link('Ha studiato poco, ____ ha passato l\'esame.', 'eppure', ['perché', 'quindi'], 'Estudou pouco, e no entanto passou na prova.', 'eppure mostra surpresa.'),
    link('Lui ama il mare, ____ io preferisco la montagna.', 'mentre', ['perché', 'se'], 'Ele ama o mar, enquanto eu prefiro a montanha.', 'mentre também compara.'), link('Non è stanco, ____ è pieno di energia.', 'anzi', ['quindi', 'se'], 'Não está cansado, pelo contrário, está cheio de energia.', 'anzi = pelo contrário, aliás.'),
    link('____ sia giovane, ha molta esperienza.', 'Sebbene', ['Anche se', 'Perché'], 'Embora seja jovem, tem muita experiência.', 'sebbene e benché pedem o subjuntivo.'), link('Tutti sono venuti ____ Marco.', 'tranne', ['anche', 'come'], 'Todos vieram, menos o Marco.', 'tranne = exceto.'),
  ],
  'link-talk': [
    link('____, che facciamo stasera?', 'Allora', ['Boh', 'Mica'], 'Então, o que vamos fazer hoje à noite?', 'allora abre a conversa.'), link('Dov\'è Luca? ____, non lo so.', 'Boh', ['Infatti', 'Dai'], 'Cadê o Luca? Sei lá, não sei.', 'boh = sei lá.'),
    link('Vuoi vincere alla lotteria? ____!', 'Magari', ['Boh', 'Cioè'], 'Quer ganhar na loteria? Quem me dera!', 'magari sozinho = quem me dera.'), link('____, vieni con noi!', 'Dai', ['Cioè', 'Infatti'], 'Vamos, venha com a gente!', 'dai! = vamos, anda, poxa.'),
    link('Non è venuto. ____, aveva detto che era malato.', 'Infatti', ['Magari', 'Dai'], 'Ele não veio. De fato, tinha dito que estava doente.', 'infatti confirma; não é "de fato, porém".'), link('Fa brutto, ____ io esco.', 'comunque', ['infatti', 'cioè'], 'O tempo está feio, mas de todo jeito eu saio.', 'comunque = de todo jeito.'),
    link('È bravo, ____ bravissimo!', 'anzi', ['boh', 'comunque non'], 'Ele é bom, aliás, ótimo!', 'anzi corrige para mais.'), link('Arrivo dopo, ____ verso le nove.', 'cioè', ['magari no', 'dai'], 'Chego depois, quer dizer, lá pelas nove.', 'cioè = quer dizer, ou seja.'),
    link('____, è stata una giornata terribile.', 'Insomma', ['Magari', 'Dai'], 'Enfim, foi um dia terrível.', 'insomma resume. Como resposta, "mais ou menos".'), link('Non sono ____ stupido!', 'mica', ['magari', 'allora'], 'Eu não sou bobo, não!', 'mica reforça o não.'),
  ],
  'link-formal': [
    link('Il progetto è interessante; ____, costa troppo.', 'tuttavia', ['inoltre', 'pertanto'], 'O projeto é interessante; no entanto, custa demais.', 'tuttavia = no entanto.'), link('L\'hotel è centrale. ____, offre la colazione.', 'Inoltre', ['Tuttavia', 'Nonostante'], 'O hotel é central. Além disso, oferece café da manhã.', 'inoltre = além disso.'),
    link('L\'ufficio è chiuso; ____, La preghiamo di tornare domani.', 'pertanto', ['tuttavia', 'nonché'], 'O escritório está fechado; portanto, pedimos que volte amanhã.', 'pertanto = portanto.'), link('Il volo è in ritardo ____ nebbia.', 'a causa della', ['al fine di', 'nonostante la'], 'O voo está atrasado por causa da neblina.', 'a causa di + artigo.'),
    link('Le scrivo ____ ottenere informazioni.', 'al fine di', ['a causa di', 'in merito a'], 'Escrevo a fim de obter informações.', 'al fine di + verbo.'), link('Le scrivo ____ alla Sua richiesta.', 'in merito', ['al fine', 'a causa'], 'Escrevo a respeito do seu pedido.', 'in merito a = a respeito de.'),
    link('____ il museo è chiuso, la visita è annullata.', 'Poiché', ['Tuttavia', 'Inoltre'], 'Visto que o museu está fechado, a visita está cancelada.', 'poiché e siccome abrem a frase; siccome é da conversa.'), link('Ringrazio il direttore ____ tutti i colleghi.', 'nonché', ['tuttavia', 'pertanto'], 'Agradeço ao diretor, bem como a todos os colegas.', 'nonché = bem como.'),
    link('____ ritardo, il biglietto sarà rimborsato.', 'In caso di', ['Al fine di', 'Nonché'], 'Em caso de atraso, a passagem será reembolsada.', 'in caso di + substantivo.'), link('____ riguarda il prezzo, siamo d\'accordo.', 'Per quanto', ['A causa', 'Al fine'], 'No que diz respeito ao preço, estamos de acordo.', 'per quanto riguarda = quanto a.'),
  ],
  pronunciation: [
    sound('Buon ____ a tutti!', 'ano', 'anno', 'ano', 'anno = ano; ano = ânus. Segure o nn no Ano-Novo!'), sound('Un piatto di ____ al pomodoro.', 'macarrão', 'penne', 'pene', 'penne é a massa (e as canetas); pene é o pênis.'),
    sound('____ è seduto vicino alla finestra.', 'avô', 'nonno', 'nono', 'nonno = avô; nono = nono (9º).'), sound('Il gatto è sul ____.', 'telhado', 'tetto', 'tetta', 'tetto = telhado; tetta = peito, na gíria. Aqui a vogal do fim salva você.'),
    sound('La ____ è chiusa a chiave.', 'casa', 'casa', 'cassa', 'casa = casa; cassa = caixa registradora.'), sound('Ho ____ di sonno.', 'caio', 'cado', 'caddo', 'cado di sonno = estou caindo de sono.'),
    sound('Prendi la ____ e scava!', 'pá', 'pala', 'palla', 'pala = pá; palla = bola.'), sound('Ho tanta ____, dammi un po\' d\'acqua.', 'sede', 'sete', 'sette', 'sete = sede; sette = sete (7).'),
    sound('Il ____ di mio padre è grigio.', 'cabelo', 'capello', 'cappello', 'capello = fio de cabelo; cappello = chapéu.'), sound('I bambini fanno un gran ____.', 'bagunça', 'casino', 'casinò', 'casino = bagunça (e bordel, na origem); casinò = cassino.'),
    sound('Questo albergo è troppo ____.', 'caro', 'caro', 'carro', 'caro = caro (e querido); carro = carroça.'), sound('Che cosa hai ____ ieri?', 'feito', 'fatto', 'fato', 'fatto = feito; fato = destino.'),
  ],
  'false-friends': [
    friend('Devo salire al terzo piano.', 'salire', 'Tenho que subir ao terceiro andar.', 'subir', 'sair', 'sair = uscire.'), friend('Il burro è in frigo.', 'burro', 'A manteiga está na geladeira.', 'manteiga', 'burro, o animal', 'O animal é l\'asino.'),
    friend('Mia zia guida molto bene.', 'guida', 'A minha tia dirige muito bem.', 'dirige', 'guia turistas', 'guidare = dirigir; o guia é la guida.'), friend('Che bella tovaglia!', 'tovaglia', 'Que toalha de mesa bonita!', 'toalha de mesa', 'toalha de banho', 'A de banho é l\'asciugamano.'),
    friend('Prima o poi arriverà.', 'prima', 'Mais cedo ou mais tarde ele vai chegar.', 'antes, primeiro', 'filha da minha tia', 'A prima é la cugina.'), friend('Ho una camera con vista mare.', 'camera', 'Tenho um quarto com vista para o mar.', 'quarto', 'câmera', 'A câmera é la macchina fotografica.'),
    friend('Questo dolce è squisito!', 'squisito', 'Este doce está delicioso!', 'delicioso', 'esquisito', 'Esquisito = strano.'), friend('Il negozio apre alle nove.', 'negozio', 'A loja abre às nove.', 'loja', 'negócio, empresa', 'Negócios = affari.'),
    friend('Aspetta un attimo, per favore.', 'attimo', 'Espere um instante, por favor.', 'instante', 'ótimo', 'Ótimo = ottimo.'), friend('Che cuscino morbido!', 'morbido', 'Que travesseiro macio!', 'macio', 'mórbido', 'Mórbido = morboso.'),
    friend('La mia squadra ha vinto!', 'squadra', 'O meu time ganhou!', 'time', 'quadra de esportes', 'A quadra é il campo.'), friend('Non ho sentito il telefono.', 'sentito', 'Não ouvi o telefone.', 'ouvido', 'sentado', 'sentire = ouvir e sentir; sentado = seduto.'),
    friend('Mi fa male la gamba.', 'gamba', 'A minha perna está doendo.', 'perna', 'gambá, o animal', 'essere in gamba = ser muito capaz.'), friend('Apri il cassetto, per favore.', 'cassetto', 'Abra a gaveta, por favor.', 'gaveta', 'cassetete', 'O cassetete é il manganello.'),
  ],
  polite: [
    polite('____ un caffè, per favore.', 'Vorrei', 'Voglio', 'Eu queria um café, por favor.', 'voglio soa como ordem; vorrei é o normal.'), polite('(Entrando na loja) ____!', 'Buongiorno', 'Ciao', 'Bom dia!', 'ciao é só para quem você trata por tu.'),
    polite('____, dov\'è il bagno?', 'Mi scusi', 'Ehi', 'Com licença, onde fica o banheiro?', 'Com desconhecido: mi scusi.'), polite('(Ao garçom) ____ il conto?', 'Mi può portare', 'Dammi', 'O senhor pode me trazer a conta?', 'dammi é "me dá", só entre amigos.'),
    polite('(Ao telefone) ____, sono Ana.', 'Pronto', 'Che vuoi', 'Alô, é a Ana.', 'Na Itália se atende dizendo pronto.'), polite('(Alguém agradece) ____!', 'Prego', 'E allora', 'De nada!', 'prego = de nada, pois não, sirva-se.'),
    polite('(Num ônibus cheio) ____, devo scendere.', 'Permesso', 'Via', 'Com licença, tenho que descer.', 'permesso = com licença para passar ou entrar.'), polite('Signora, ____ sedersi qui?', 'vuole', 'vuoi', 'A senhora quer se sentar aqui?', 'Com signora: Lei.'),
    polite('____ ripetere, per favore?', 'Può', 'Devi', 'O senhor pode repetir, por favor?', 'può pede; devi manda.'), polite('(Não entendeu) ____?', 'Come, scusi', 'Eh', 'Como, desculpe?', 'Sozinho, "eh?" soa seco.'),
    polite('(Antes de comer, com amigos) ____!', 'Buon appetito', 'Mangia', 'Bom apetite!', 'E se responde: grazie, altrettanto.'),
  ],
  'regional-words': [
    choose('Al Nord la chiamano ____, a Roma cocomero.', 'anguria', ['ananas', 'albicocca'], 'No Norte a chamam de "anguria", em Roma de "cocomero".', 'As duas são melancia. ananas = abacaxi; albicocca = damasco.'),
    choose('A Roma si chiede un ____, a Milano una brioche.', 'cornetto', ['cono', 'corno'], 'Em Roma se pede um "cornetto", em Milão uma "brioche".', 'O croissant do café da manhã.'),
    choose('In Toscana il papà è il ____.', 'babbo', ['bimbo', 'nonno'], 'Na Toscana, o papai é o "babbo".', 'babbo é também o de Babbo Natale, o Papai Noel.'),
    choose('Un romano dice "vengo ____", cioè adesso.', 'mo\'', ['mai', 'mica'], 'Um romano diz "vengo mo\'", quer dizer, agora.', 'mo\' = agora, no centro e no sul.'),
    choose('In Svizzera il cellulare si chiama ____.', 'natel', ['natale', 'nastro'], 'Na Suíça, o celular se chama "natel".', 'Na Itália: cellulare, telefonino.'),
    choose('A Napoli un ragazzo è un ____.', 'guaglione', ['guanto', 'guaio'], 'Em Nápoles, um rapaz é um "guaglione".', 'guaio = encrenca; guanto = luva.'),
    choose('In Sicilia si dice "____!" per la sorpresa.', 'mizzica', ['mollica', 'musica'], 'Na Sicília se diz "mizzica!" para a surpresa.', 'É a versão leve de um palavrão. mollica = miolo do pão.'),
    choose('A Firenze il rubinetto è la ____.', 'cannella', ['candela', 'caramella'], 'Em Florença, a torneira é a "cannella".', 'No resto da Itália, cannella é canela, a especiaria.'),
    choose('A Venezia un "ciao" era un saluto da ____.', 'schiavo', ['scherzo', 'scienza'], 'Em Veneza, um "ciao" era uma saudação de escravo.', 'Vem de s-ciavo, "sou seu escravo", isto é, às suas ordens.'),
    choose('Al Sud un amico è spesso un ____.', 'compare', ['comune', 'comodo'], 'No Sul, um amigo é muitas vezes um "compare".', 'compare = compadre; comune = prefeitura.'),
  ],
}
