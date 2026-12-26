import { frenchIpa } from '../../content/fr/ipa.ts'
import type { RuleInfo } from '../rules.ts'
import { choose, friend, link, NOTHING, number, pair, polite, s, type RuleSentence } from '../sentence.ts'

// The hand-written grammar of the French course: the small choices where Portuguese gets in the
// way (la mer, du pain, c'est / il est), the linking words and the traps: sounds that change the
// word, false friends, rude sentences and words that change between France and Québec.

export type FrenchRuleTopic = 'gender' | 'articles' | 'partitive' | 'plural' | 'cest-ilest' | 'possessive' | 'question' | 'avoir-faim' | 'prepositions' | 'adjectives'
  | 'reflexive' | 'comparative' | 'tu-vous' | 'time' | 'pronouns' | 'y-en' | 'relative'
  | 'link-basic' | 'link-sequence' | 'link-contrast' | 'link-talk' | 'link-formal'
  | 'pronunciation' | 'false-friends' | 'polite' | 'country-words'

export const FRENCH_RULE_TOPICS: (RuleInfo & { id: FrenchRuleTopic })[] = [
  {
    id: 'gender', label: 'o mar é la mer: gêneros trocados', icon: '🌊', options: ['le', 'la'],
    rule: 'Palavras quase iguais às do português trocam de gênero. Femininas: la mer, la dent, la fin, la tomate, la planète, la minute. Masculinas: le pont, le doute, le voyage. Dica: quase tudo em -age é masculino (le garage, le paysage) e quase tudo em -eur que não é pessoa é feminino (la couleur, la chaleur).',
  },
  {
    id: 'articles', label: 'Artigos: le, la, l\', les, du, au', icon: '🔤', options: [],
    rule: 'le e la viram l\' antes de vogal ou h mudo: l\'hôtel, l\'école. à + le = au, à + les = aux; de + le = du, de + les = des. Com la e l\' nada se junta: à la gare, de l\'hôtel. Para gosto, o artigo é obrigatório: j\'aime le café.',
  },
  {
    id: 'partitive', label: 'du pain, de la salade: um pouco de', icon: '🥖', options: [],
    rule: 'Quando você não diz a quantidade, o francês pede du (masculino), de la (feminino), de l\' (vogal) ou des (plural): je mange du pain. Depois de pas e de quantidade fica só de ou d\': pas de pain, beaucoup de pain, un kilo de tomates.',
  },
  {
    id: 'plural', label: 'Singular e plural', icon: '👥', options: [],
    rule: 'Quase sempre + s, que não se pronuncia: quem avisa é o artigo (le livre, les livres). -eau e -eu ganham -x (gâteaux, jeux), -al vira -aux (cheval, chevaux), e o que termina em -s, -x ou -z não muda (un bras, des bras).',
  },
  {
    id: 'cest-ilest', label: 'c\'est / il est, elle est', icon: '👉', options: [],
    rule: 'c\'est + artigo ou nome: c\'est un ami, c\'est Paul, c\'est ma sœur. il est / elle est + adjetivo ou profissão sem artigo: il est grand, elle est médecin. Para opinião sobre tudo aquilo, c\'est + adjetivo masculino: c\'est beau ! No plural: ce sont des amis.',
  },
  {
    id: 'possessive', label: 'Posse: mon, ma, mes, le mien', icon: '👜', options: [],
    rule: 'Sem artigo antes: mon sac, ma valise, mes clés. A palavra combina com a COISA, não com o dono: son sac = a bolsa dele ou dela. Antes de vogal, feminino usa mon, ton, son: mon amie, son école. leur = deles, delas: leur maison, leurs enfants.',
  },
  {
    id: 'question', label: 'Perguntas: est-ce que, qu\'est-ce que, quel', icon: '❓', options: [],
    rule: 'Sim ou não: est-ce que + frase normal (est-ce que tu viens ?) ou só a entonação. "O que": qu\'est-ce que + frase, ou quoi no fim da frase (tu fais quoi ?). Antes de substantivo: quel, quelle, quels, quelles (quelle heure).',
  },
  {
    id: 'avoir-faim', label: 'j\'ai faim, j\'ai 30 ans', icon: '🍽️', options: [],
    rule: 'Como no português "ter": avoir faim, soif, sommeil, peur, froid, chaud, raison, besoin de, envie de, mal à la tête, e a idade: j\'ai trente ans. Nada de "je suis faim". O clima usa faire: il fait froid, il fait beau. Saúde usa aller: je vais bien.',
  },
  {
    id: 'prepositions', label: 'à, en, au, aux, chez', icon: '📍', options: [],
    rule: 'Cidade: à Paris. País feminino (termina em -e) ou que começa com vogal: en France, en Iran. País masculino: au Brésil, au Canada. Plural: aux États-Unis. Casa ou loja de uma pessoa: chez Marie, chez le médecin. Transporte: en train, en voiture, mas à pied e à vélo.',
  },
  {
    id: 'adjectives', label: 'beau, bel, belle: o adjetivo', icon: '🎨', options: [],
    rule: 'Combina com o substantivo e quase sempre vem depois: une voiture rouge. Vêm antes os curtos do dia a dia: petit, grand, bon, beau, jeune, vieux, nouveau, joli. Três mudam antes de vogal no masculino: un bel hôtel, un nouvel ami, un vieil homme.',
  },
  {
    id: 'reflexive', label: 'je me lève: verbos com se', icon: '🪥', options: [],
    rule: 'O pronome vem ANTES do verbo e muda com a pessoa: je me lève, tu te lèves, il se lève, nous nous levons, vous vous levez, ils se lèvent. Com vogal: je m\'appelle. No passado, sempre être: je me suis levé. Na ordem, vai para o fim: lève-toi !',
  },
  {
    id: 'comparative', label: 'Comparações: plus que, meilleur, mieux', icon: '🆚', options: [],
    rule: 'plus… que, moins… que, aussi… que (tão… quanto); com substantivo, autant de. bon → meilleur (acompanha coisa), bien → mieux (acompanha verbo). O mais: le plus grand, la meilleure plage du monde.',
  },
  {
    id: 'tu-vous', label: 'tu e vous', icon: '🎩', options: [],
    rule: 'tu para amigos, família, crianças e colegas próximos; vous para desconhecidos, lojas, chefes e mais velhos, e sempre para mais de uma pessoa. O resto combina: tu, te, ton, s\'il te plaît; vous, votre, s\'il vous plaît. Na dúvida, vous. No Quebec, o tu aparece mais cedo.',
  },
  {
    id: 'time', label: 'depuis, il y a, pendant, dans', icon: '⏱️', options: ['depuis', 'il y a', 'pendant', 'dans', 'en'],
    rule: 'depuis = faz tempo e continua, com o verbo no presente (j\'habite ici depuis deux ans). il y a = há, já passou (il y a deux ans). pendant = durante. dans = daqui a (dans deux jours). en = o tempo que leva para fazer (en dix minutes).',
  },
  {
    id: 'pronouns', label: 'le, la, les, lui, leur', icon: '🔗', options: [],
    rule: 'Vêm ANTES do verbo: je le vois, je l\'aime. le, la, les = o, a, os, as (sem preposição); lui, leur = a ele, a ela, a eles (verbos com à: parler à, téléphoner à). Depois de preposição: moi, toi, lui, elle, eux (avec moi, pour eux).',
  },
  {
    id: 'y-en', label: 'y e en', icon: '🪄', options: ['y', 'en'],
    rule: 'Duas palavrinhas que o português não tem. y = lá, nisso: substitui à, chez, dans + lugar ou coisa (j\'y vais, j\'y pense). en = disso, dele: substitui de + coisa e as quantidades (j\'en veux, il y en a trois).',
  },
  {
    id: 'relative', label: 'qui, que, où, dont', icon: '🧵', options: ['qui', 'que', 'où', 'dont'],
    rule: 'Em português quase tudo é "que". Em francês: qui faz a ação (l\'homme qui parle); que recebe a ação (le livre que je lis); où para lugar e tempo (la ville où je vis, le jour où); dont quando o verbo pede de (le film dont je parle).',
  },
  {
    id: 'link-basic', label: 'et, ou, mais, parce que, donc', icon: '➕', options: [],
    rule: 'et soma (o t é mudo), ou dá opções (où, com acento, é onde), mais contrasta, parce que explica (parce qu\' antes de vogal) e donc mostra a consequência. "Porque" da pergunta é pourquoi.',
  },
  {
    id: 'link-sequence', label: 'd\'abord, ensuite, enfin', icon: '🔢', options: [],
    rule: 'Para contar em ordem: d\'abord, puis ou ensuite, après, enfin ou à la fin. "Antes de fazer" = avant de + verbo; "depois de fazer" = après + avoir/être + particípio (après avoir mangé).',
  },
  {
    id: 'link-contrast', label: 'pourtant, même si, alors que', icon: '⚖️', options: [],
    rule: 'pourtant e cependant = no entanto; même si = mesmo que (com indicativo); malgré + substantivo = apesar de; alors que e tandis que = enquanto, ao passo que; par contre e en revanche = por outro lado; au lieu de = em vez de.',
  },
  {
    id: 'link-talk', label: 'Conversa: alors, du coup, en fait', icon: '💬', options: [],
    rule: 'O que faz a fala soar francesa: alors (então), du coup (aí, então), en fait (na verdade), d\'ailleurs (aliás), bref (resumindo), au fait (a propósito), quand même (mesmo assim, poxa), ben (bom…), en plus (além disso).',
  },
  {
    id: 'link-formal', label: 'Formais: toutefois, en outre', icon: '👔', options: [],
    rule: 'Para textos, e-mails e trabalho: toutefois e néanmoins (no entanto), en outre e de plus (além disso), par conséquent (por conseguinte), en raison de (em razão de), afin de (a fim de), ainsi que (bem como).',
  },
  {
    id: 'pronunciation', label: 'Sons que mudam a palavra', icon: '😳', options: [],
    rule: 'Um som muda a palavra, às vezes para um palavrão. Os campeões entre brasileiros: u /y/ × ou /u/ (rue, roue), s /s/ × z /z/ (poisson, poison), an /ɑ̃/ × on /ɔ̃/ × in /ɛ̃/ (vent, vont, vin). Ouça os dois lados e escolha o que você quer dizer.',
  },
  {
    id: 'false-friends', label: 'Falsos cognatos', icon: '🎭', options: [],
    rule: 'Palavras iguais ou parecidas com o português que querem dizer outra coisa. Guarde o par: o que a palavra em francês quer dizer e qual é a armadilha.',
  },
  {
    id: 'polite', label: 'Frases que soam grosseiras', icon: '🙊', options: [],
    rule: 'Na França, a ordem é: Bonjour, pedido, s\'il vous plaît, merci, au revoir. Entrar sem dizer Bonjour já soa mal-educado. Para pedir: je voudrais, est-ce que je pourrais, vous pourriez… Com desconhecido, sempre vous.',
  },
  {
    id: 'country-words', label: 'França × Quebec', icon: '🍁', options: [],
    rule: 'A mesma palavra muda de sentido do outro lado do Atlântico, e algumas ofendem. No Quebec: blonde = namorada, chum = namorado, déjeuner = café da manhã, bienvenue = de nada. Os palavrões de lá vêm da igreja: tabarnak, câlice.',
  },
]

/** A pair of words that one sound tells apart, with the IPA of each. */
const sound = (text: string, pt: string, right: string, wrong: string, note: string): RuleSentence =>
  pair(text, pt, `${right} /${frenchIpa(right, 'france')}/`, `${wrong} /${frenchIpa(wrong, 'france')}/`, note)

export const FRENCH_RULE_SENTENCES: Record<FrenchRuleTopic, RuleSentence[]> = {
  gender: [
    s('____ mer est calme ce matin.', 'la', 'O mar está calmo hoje de manhã.', 'la mer = o mar. Não confunda com la mère, a mãe: o som é o mesmo.'), s('J\'ai mal à ____ dent du fond.', 'la', 'O meu dente de trás está doendo.', 'la dent é feminino.'),
    s('On se retrouve après ____ fin du film.', 'la', 'A gente se encontra depois do fim do filme.', 'la fin é feminino.'), s('Coupe ____ tomate en deux.', 'la', 'Corte o tomate em dois.', 'la tomate é feminino.'),
    s('Il faut protéger ____ planète.', 'la', 'É preciso proteger o planeta.', 'la planète é feminino.'), s('On traverse ____ pont à pied.', 'le', 'A gente atravessa a ponte a pé.', 'le pont é masculino.'),
    s('____ voyage dure trois heures.', 'le', 'A viagem dura três horas.', 'Tudo em -age costuma ser masculino.'), s('Le minibus est dans ____ garage.', 'le', 'O micro-ônibus está na garagem.', 'le garage: -age é masculino.'),
    s('J\'adore ____ couleur de ta robe.', 'la', 'Adoro a cor do seu vestido.', '-eur que não é pessoa: feminino.'), s('Je ne supporte pas ____ chaleur.', 'la', 'Não suporto o calor.', 'la chaleur, la valeur, la saveur: femininas.'),
    s('Le chat dort sur ____ lit.', 'le', 'O gato dorme na cama.', 'le lit = a cama.'), s('Tu connais ____ méthode ?', 'la', 'Você conhece o método?', 'la méthode, la période: femininas.'),
    s('Il a eu ____ courage de parler.', 'le', 'Ele teve a coragem de falar.', 'le courage: -age é masculino.'), s('Regarde ____ nuage au-dessus de la tour.', 'le', 'Olhe a nuvem em cima da torre.', 'le nuage é masculino.'),
  ],
  articles: [
    choose('Où est ____ hôtel ?', 'l\'', ['le', 'la'], 'Onde fica o hotel?', 'h mudo: l\'hôtel.'), choose('Je vais ____ marché.', 'au', ['à le', 'à la'], 'Vou ao mercado.', 'à + le = au, sempre.'),
    choose('Il va ____ gare à pied.', 'à la', ['au', 'à'], 'Ele vai à estação a pé.', 'Com feminino, nada se junta: à la.'), choose('Je parle ____ enfants.', 'aux', ['à les', 'au'], 'Falo com as crianças.', 'à + les = aux.'),
    choose('C\'est la voiture ____ voisin.', 'du', ['de le', 'de la'], 'É o carro do vizinho.', 'de + le = du, sempre.'), choose('La porte ____ hôtel est fermée.', 'de l\'', ['du', 'de la'], 'A porta do hotel está fechada.', 'Antes de vogal ou h mudo: de l\'.'),
    choose('J\'aime ____ café noir.', 'le', [NOTHING, 'du'], 'Gosto de café preto.', 'Para gosto, o artigo é obrigatório: j\'aime le café.'), choose('Elle adore ____ chiens.', 'les', [NOTHING, 'des'], 'Ela adora cachorros.', 'Gosto geral no plural: les.'),
    choose('Les photos ____ enfants sont belles.', 'des', ['de les', 'du'], 'As fotos das crianças são bonitas.', 'de + les = des.'), choose('____ héros du film s\'appelle Léo.', 'le', ['l\'', 'la'], 'O herói do filme se chama Léo.', 'Alguns h bloqueiam a junção: le héros, le homard, le hasard.'),
    choose('Mon train arrive ____ midi.', 'à', ['au', 'à le'], 'O meu trem chega ao meio-dia.', 'midi e minuit não levam artigo.'), choose('____ France est belle au printemps.', 'la', [NOTHING, 'le'], 'A França é bonita na primavera.', 'País leva artigo: la France, le Brésil.'),
  ],
  partitive: [
    choose('Je mange ____ pain le matin.', 'du', ['le', 'de'], 'Como pão de manhã.', 'Um pouco de pão, sem dizer quanto: du pain.'), choose('Tu veux ____ salade ?', 'de la', ['de', 'du'], 'Você quer salada?', 'Feminino: de la.'),
    choose('Je bois ____ eau.', 'de l\'', ['du', 'de la'], 'Bebo água.', 'Antes de vogal: de l\'eau.'), choose('Il achète ____ fruits au marché.', 'des', ['de', 'du'], 'Ele compra frutas no mercado.', 'Plural: des.'),
    choose('Je ne mange pas ____ viande.', 'de', ['de la', 'la'], 'Não como carne.', 'Depois de pas: só de.'), choose('Il y a beaucoup ____ touristes ici.', 'de', ['des', 'les'], 'Tem muitos turistas aqui.', 'beaucoup de, trop de, un peu de: sempre de.'),
    choose('Je voudrais un kilo ____ pommes.', 'de', ['des', 'du'], 'Queria um quilo de maçãs.', 'Quantidade + de.'), choose('Je n\'ai pas ____ argent.', 'd\'', ['de l\'', 'du'], 'Não tenho dinheiro.', 'pas + vogal: pas d\'argent.'),
    choose('Tu as ____ chance !', 'de la', ['de', 'du'], 'Você tem sorte!', 'Vale para ideias também: de la chance, du courage.'), choose('On met ____ huile dans la salade.', 'de l\'', ['du', 'de la'], 'A gente põe azeite na salada.', 'l\'huile: h mudo.'),
    choose('Il reste ____ fromage ?', 'du', ['de', 'de la'], 'Sobrou queijo?', 'le fromage → du fromage.'), choose('C\'est trop ____ travail pour moi.', 'de', ['du', 'des'], 'É trabalho demais para mim.', 'trop de + substantivo.'),
  ],
  plural: [
    number('Tu veux des ____ ?', 'gâteaux', 'gâteaus', 'Você quer bolos?', '-eau → -eaux.'), number('Il y a deux ____ dans le champ.', 'chevaux', 'chevals', 'Tem dois cavalos no campo.', '-al → -aux.'),
    number('Les ____ sont fermés le lundi.', 'musées', 'musée', 'Os museus fecham na segunda-feira.', 'O -s não tem som: quem avisa é o les.'), number('J\'ai mal aux ____.', 'bras', 'brases', 'Os meus braços estão doendo.', 'Terminou em -s: não muda.'),
    number('Je lis les ____ tous les matins.', 'journaux', 'journals', 'Leio os jornais todas as manhãs.', 'journal → journaux.'), number('Les enfants aiment les ____.', 'jeux', 'jeus', 'As crianças gostam dos jogos.', '-eu → -eux.'),
    number('Elle a les ____ bleus.', 'yeux', 'œils', 'Ela tem os olhos azuis.', 'un œil, des yeux: irregular.'), number('Deux ____, s\'il vous plaît.', 'cafés', 'café', 'Dois cafés, por favor.', 'Com deux, leva -s na escrita.'),
    number('Bonjour, ____ et messieurs !', 'mesdames', 'madames', 'Bom dia, senhoras e senhores!', 'madame → mesdames, monsieur → messieurs.'), number('Il a trois ____ au Canada.', 'cousins', 'cousin', 'Ele tem três primos no Canadá.'),
    number('Les ____ sont chers ici.', 'prix', 'prixes', 'Os preços são altos aqui.', 'Terminou em -x: não muda.'), number('Tu as mal aux ____ ?', 'genoux', 'genous', 'Os seus joelhos estão doendo?', 'genou, bijou, chou, caillou: + x. Os outros em -ou, + s.'),
  ],
  'cest-ilest': [
    choose('____ un ami de Lyon.', 'C\'est', ['Il est', 'Il a'], 'É um amigo de Lyon.', 'Com artigo: c\'est.'), choose('Voilà Marie. ____ médecin.', 'Elle est', ['C\'est', 'Elle a'], 'Esta é a Marie. Ela é médica.', 'Profissão sem artigo: elle est.'),
    choose('Regarde la mer, ____ magnifique !', 'c\'est', ['il est', 'est'], 'Olhe o mar, é magnífico!', 'Opinião sobre a cena toda: c\'est + adjetivo.'), choose('Qui est-ce ? ____ ma sœur.', 'C\'est', ['Elle est', 'Est'], 'Quem é? É a minha irmã.', 'Com mon, ma, mes: c\'est.'),
    choose('Mon frère ? ____ très grand.', 'Il est', ['C\'est', 'Il a'], 'O meu irmão? Ele é muito alto.', 'Descrição da pessoa: il est.'), choose('____ des touristes brésiliens.', 'Ce sont', ['Ils sont', 'Il y a être'], 'São turistas brasileiros.', 'No plural: ce sont. Na fala, também c\'est.'),
    choose('____ cinq heures.', 'Il est', ['C\'est', 'Ils sont'], 'São cinco horas.', 'Hora é sempre il est, no singular.'), choose('Allô, ____ Paul.', 'c\'est', ['il est', 'je'], 'Alô, é o Paul.', 'Com nome: c\'est.'),
    choose('Le dîner est prêt et ____ bon !', 'c\'est', ['il a', 'est'], 'O jantar está pronto e está bom!', 'Comida, música, paisagem: c\'est bon, c\'est beau.'), choose('Leurs voisins ? ____ gentils.', 'Ils sont', ['Ce sont', 'C\'est'], 'Os vizinhos deles? São gentis.', 'Adjetivo sobre pessoas conhecidas: ils sont.'),
    choose('____ moi, ouvre la porte !', 'C\'est', ['Je suis', 'Il est'], 'Sou eu, abra a porta!', '"Sou eu" = c\'est moi.'),
  ],
  possessive: [
    choose('Où est ____ valise ?', 'ma', ['mon', 'la ma'], 'Onde está a minha mala?', 'Sem artigo antes: ma valise.'), choose('C\'est ____ amie Julie.', 'mon', ['ma', 'mes'], 'É a minha amiga Julie.', 'Feminino antes de vogal: mon amie.'),
    choose('Paul cherche ____ clés.', 'ses', ['son', 'leurs'], 'O Paul está procurando as chaves dele.', 'Um dono, várias coisas: ses.'), choose('Julie aime ____ frère.', 'son', ['sa', 'ses'], 'A Julie ama o irmão dela.', 'Combina com frère, não com Julie.'),
    choose('Ils vendent ____ maison.', 'leur', ['sa', 'leurs'], 'Eles estão vendendo a casa deles.', 'Vários donos, uma coisa: leur.'), choose('Les voisins promènent ____ chiens.', 'leurs', ['leur', 'ses'], 'Os vizinhos passeiam com os cachorros deles.', 'Vários donos, várias coisas: leurs.'),
    choose('Vous avez ____ passeport, madame ?', 'votre', ['ton', 'vos'], 'A senhora está com o seu passaporte?', 'Com vous: votre.'), choose('Tu me prêtes ____ parapluie ?', 'ton', ['ta', 'votre'], 'Você me empresta o seu guarda-chuva?', 'Com tu e coisa masculina: ton.'),
    choose('____ enfants sont à l\'école.', 'Nos', ['Notre', 'Les nos'], 'Os nossos filhos estão na escola.', 'notre no singular, nos no plural.'), choose('Cette valise, c\'est ____.', 'la mienne', ['la ma', 'mienne'], 'Esta mala é a minha.', 'Sozinho leva artigo: le mien, la mienne.'),
    choose('Ce sac est ____ moi.', 'à', ['de', 'pour'], 'Esta bolsa é minha.', 'être à moi = ser meu: o jeito mais simples.'), choose('J\'aime ____ idée !', 'ton', ['ta', 'tes'], 'Gosto da sua ideia!', 'idée é feminino, mas começa com vogal: ton idée.'),
  ],
  question: [
    choose('____ tu viens ce soir ?', 'Est-ce que', ['Que', 'Fais-tu'], 'Você vem hoje à noite?', 'Pergunta de sim ou não: est-ce que + frase normal.'), choose('____ tu fais ce week-end ?', 'Qu\'est-ce que', ['Quoi', 'Quel'], 'O que você vai fazer neste fim de semana?', '"O que" no começo: qu\'est-ce que.'),
    choose('____ heure est-il ?', 'Quelle', ['Quel', 'Que'], 'Que horas são?', 'heure é feminino: quelle.'), choose('Tu fais ____ demain ?', 'quoi', ['que', 'quel'], 'Você vai fazer o quê amanhã?', 'No fim ou no meio da frase falada: quoi.'),
    choose('____ est ton prénom ?', 'Quel', ['Quelle', 'Quoi'], 'Qual é o seu nome?', 'prénom é masculino: quel.'), choose('____ tu habites ?', 'Où est-ce que', ['Où est que', 'Est-ce que où'], 'Onde você mora?', 'Palavra da pergunta + est-ce que.'),
    choose('____ ça coûte ?', 'Combien', ['Quel', 'Comment'], 'Quanto custa?', 'combien = quanto.'), choose('____ langues parlez-vous ?', 'Quelles', ['Quels', 'Quelle'], 'Que línguas o senhor fala?', 'langues: feminino plural.'),
    choose('____ est-ce qui a téléphoné ?', 'Qui', ['Que', 'Quel'], 'Quem telefonou?', 'Pessoa: qui.'), choose('Il y a une banque ici ? Non, ____.', 'il n\'y en a pas', ['non a', 'il y a pas une'], 'Tem um banco aqui? Não, não tem.', 'A resposta completa: il n\'y en a pas.'),
    choose('Tu ne viens pas ? ____, j\'arrive !', 'Si', ['Oui', 'Aussi'], 'Você não vem? Venho sim, já vou!', 'Para dizer sim a uma pergunta negativa: si.'), choose('____ tu pleures ?', 'Pourquoi', ['Parce que', 'Pour que'], 'Por que você está chorando?', 'pourquoi pergunta, parce que responde.'),
  ],
  'avoir-faim': [
    choose('J\'____ faim.', 'ai', ['suis', 'fais'], 'Estou com fome.', 'avoir faim, nunca être.'), choose('Elle ____ vingt ans.', 'a', ['est', 'fait'], 'Ela tem vinte anos.', 'Idade com avoir, e ans não pode faltar.'),
    choose('Il ____ froid ce matin.', 'fait', ['est', 'a'], 'Está frio hoje de manhã.', 'Clima: il fait froid, il fait chaud, il fait beau.'), choose('Les enfants ____ peur du noir.', 'ont', ['sont', 'font'], 'As crianças têm medo do escuro.', 'avoir peur de.'),
    choose('Tu ____ raison.', 'as', ['es', 'fais'], 'Você tem razão.', 'avoir raison; o contrário é avoir tort.'), choose('J\'ai besoin ____ aide.', 'd\'', ['à', 'une'], 'Preciso de ajuda.', 'avoir besoin de.'),
    choose('Je ____ bien, merci.', 'vais', ['suis', 'fais'], 'Estou bem, obrigado.', 'Saúde: aller. Je vais bien, ça va.'), choose('Nous ____ sommeil.', 'avons', ['sommes', 'faisons'], 'Estamos com sono.', 'avoir sommeil. Mas "estou cansado" é je suis fatigué.'),
    choose('J\'ai envie ____ dormir.', 'de', ['à', 'pour'], 'Estou com vontade de dormir.', 'avoir envie de + verbo.'), choose('J\'ai mal ____ tête.', 'à la', ['de', 'dans'], 'Estou com dor de cabeça.', 'avoir mal à + parte do corpo: à la tête, au dos, aux pieds.'),
    choose('Vous ____ quel âge ?', 'avez', ['êtes', 'faites'], 'Quantos anos vocês têm?', 'Idade com avoir.'), choose('Je ____ fatigué.', 'suis', ['ai', 'fais'], 'Estou cansado.', 'fatigué é adjetivo: com être.'),
  ],
  prepositions: [
    choose('J\'habite ____ Paris.', 'à', ['en', 'au'], 'Moro em Paris.', 'Cidade: à.'), choose('Nous allons ____ France.', 'en', ['à', 'au'], 'Vamos à França.', 'País feminino: en, para ir e para estar.'),
    choose('Il est né ____ Brésil.', 'au', ['en', 'à'], 'Ele nasceu no Brasil.', 'País masculino: au.'), choose('Elle travaille ____ États-Unis.', 'aux', ['en', 'au'], 'Ela trabalha nos Estados Unidos.', 'País no plural: aux.'),
    choose('Je dîne ____ Marie ce soir.', 'chez', ['à', 'en'], 'Hoje janto na casa da Marie.', 'Casa de alguém: chez, sem maison.'), choose('Je vais ____ médecin demain.', 'chez le', ['au', 'à le'], 'Vou ao médico amanhã.', 'Profissional: chez le médecin, chez le coiffeur.'),
    choose('On y va ____ pied ?', 'à', ['de', 'en'], 'Vamos a pé?', 'à pied, à vélo, à cheval.'), choose('Ils voyagent ____ voiture.', 'en', ['de', 'par'], 'Eles viajam de carro.', 'Dentro de um veículo: en voiture, en train, en avion.'),
    choose('Je viens ____ Portugal.', 'du', ['de', 'de la'], 'Venho de Portugal.', 'Origem, país masculino: du. Feminino: de France.'), choose('Le chat est ____ la table.', 'sous', ['sur de', 'dessous'], 'O gato está embaixo da mesa.', 'sous + coisa; dessous sozinho.'),
    choose('Le train part ____ Lyon à huit heures.', 'pour', ['par', 'à'], 'O trem parte para Lyon às oito horas.', 'partir pour + destino.'), choose('Merci ____ votre aide.', 'pour', ['par', 'à'], 'Obrigado pela sua ajuda.', 'merci pour + coisa; merci de + verbo.'),
    choose('Je pense ____ toi.', 'à', ['en', 'sur'], 'Penso em você.', 'penser à.'),
  ],
  adjectives: [
    choose('C\'est un ____ hôtel.', 'bel', ['beau', 'belle'], 'É um hotel bonito.', 'beau → bel antes de vogal.'), choose('Il a une ____ voiture.', 'nouvelle', ['nouveau', 'nouvel'], 'Ele tem um carro novo.', 'voiture é feminino.'),
    choose('Je voudrais une voiture ____.', 'blanche', ['blanc', 'blanque'], 'Queria um carro branco.', 'blanc → blanche; cor vem depois.'), choose('C\'est un ____ ami de mon père.', 'vieil', ['vieux', 'vieille'], 'É um velho amigo do meu pai.', 'vieux → vieil antes de vogal.'),
    choose('J\'ai passé une ____ journée.', 'bonne', ['bon', 'bien'], 'Tive um bom dia.', 'bon → bonne. bien é advérbio.'), choose('Elle est très ____.', 'gentille', ['gentil', 'gentile'], 'Ela é muito gentil.', '-il → -ille.'),
    choose('Ma sœur est ____.', 'sportive', ['sportif', 'sportife'], 'A minha irmã é esportista.', '-if → -ive.'), choose('Ces maisons sont ____.', 'anciennes', ['anciens', 'ancienne'], 'Estas casas são antigas.', 'maisons: feminino plural.'),
    choose('Nous cherchons ____.', 'un petit restaurant', ['un restaurant petit', 'une petite restaurant'], 'Estamos procurando um restaurante pequeno.', 'petit, grand, bon, beau: antes.'), choose('Il porte ____.', 'une chemise bleue', ['une bleue chemise', 'une chemise bleu'], 'Ele está de camisa azul.', 'Cor: depois, e combina.'),
    choose('Elle est ____ de son fils.', 'fière', ['fier', 'fierre'], 'Ela tem orgulho do filho dela.', '-er → -ère.'), choose('La mer est ____ ce matin.', 'dangereuse', ['dangereux', 'dangereuxe'], 'O mar está perigoso hoje de manhã.', '-eux → -euse; e mer é feminino.'),
  ],
  reflexive: [
    choose('Je ____ Camille.', 'm\'appelle', ['appelle me', 'me appelle'], 'Eu me chamo Camille.', 'me antes do verbo, e m\' antes de vogal.'), choose('Tu ____ à quelle heure ?', 'te lèves', ['se lèves', 'lèves-te'], 'A que horas você se levanta?', 'tu → te, não se.'),
    choose('Nous ____ souvent.', 'nous promenons', ['se promenons', 'promenons-nous'], 'Nós passeamos com frequência.', 'nous nous: repete mesmo.'), choose('Elle ____ les dents.', 'se brosse', ['brosse ses', 'se brosser'], 'Ela escova os dentes.', 'Partes do corpo: se + verbo + les, sem possessivo.'),
    choose('Hier, je me ____ tôt.', 'suis levé', ['ai levé', 'lève'], 'Ontem me levantei cedo.', 'No passado, sempre être.'), choose('____, il est tard !', 'Dépêche-toi', ['Te dépêche', 'Dépêche-te'], 'Ande logo, está tarde!', 'Na ordem, vai para o fim e te vira toi.'),
    choose('Ils ____ au café.', 'se retrouvent', ['retrouvent-se', 'les retrouvent-ils'], 'Eles se encontram no café.', 'Um com o outro: se.'), choose('Je ne ____ pas de son nom.', 'me souviens', ['souviens me', 'se souviens'], 'Não me lembro do nome dele.', 'se souvenir de; ne antes do pronome.'),
    choose('Vous ____ bien ici ?', 'vous sentez', ['se sentez', 'sentez'], 'Vocês se sentem bem aqui?', 'vous vous: repete mesmo.'), choose('On ____ demain ?', 'se voit', ['nous voit', 'voit-se'], 'A gente se vê amanhã?', 'on usa se, como il.'),
    choose('Les enfants ____ à neuf heures.', 'se couchent', ['couchent', 'couchent-se'], 'As crianças se deitam às nove horas.', 'se coucher = deitar-se.'),
  ],
  comparative: [
    choose('Lyon est ____ grande que Nice.', 'plus', ['mais', 'plus de'], 'Lyon é maior que Nice.', 'plus… que; mais, em francês, é "mas".'), choose('Ce vin est ____ que l\'autre.', 'meilleur', ['plus bon', 'mieux'], 'Este vinho é melhor que o outro.', 'bon → meilleur, com coisa.'),
    choose('Elle chante ____ que moi.', 'mieux', ['meilleure', 'plus bien'], 'Ela canta melhor do que eu.', 'bien → mieux, com verbo.'), choose('Il est ____ fatigué que toi.', 'aussi', ['tant', 'autant'], 'Ele está tão cansado quanto você.', 'Com adjetivo: aussi… que.'),
    choose('J\'ai ____ travail que toi.', 'autant de', ['aussi', 'aussi de'], 'Tenho tanto trabalho quanto você.', 'Com substantivo: autant de… que.'), choose('C\'est ____ plage de l\'île.', 'la plus belle', ['la belle plus', 'plus la belle'], 'É a praia mais bonita da ilha.', 'le, la, les + plus + adjetivo.'),
    choose('Le bus est moins cher ____ le taxi.', 'que', ['du que', 'de'], 'O ônibus é mais barato que o táxi.', 'Só que: nada de "du que".'), choose('C\'est ____ jour de ma vie !', 'le meilleur', ['le mieux', 'le plus bon'], 'É o melhor dia da minha vida!', 'le plus + bon = le meilleur.'),
    choose('Je dors ____ qu\'avant.', 'moins', ['moins de', 'plus peu'], 'Durmo menos do que antes.', 'Com verbo: moins que, plus que, autant que.'), choose('Il y a ____ monde que hier.', 'plus de', ['plus', 'plus des'], 'Tem mais gente do que ontem.', 'Com substantivo: plus de.'),
    choose('Mon français est ____ qu\'avant : je progresse !', 'moins mauvais', ['moins mal', 'plus moins'], 'O meu francês está menos ruim do que antes: estou melhorando!', 'mauvais acompanha coisa; mal acompanha verbo.'),
  ],
  'tu-vous': [
    choose('Pardon madame, ____ l\'heure ?', 'vous avez', ['tu as', 'vous as'], 'Com licença, a senhora tem horas?', 'Desconhecido: vous.'), choose('Maman, ____ mes clés ?', 'tu as vu', ['vous avez vu', 'tu avez vu'], 'Mãe, você viu as minhas chaves?', 'Família: tu.'),
    choose('Un café, s\'il ____ plaît, monsieur.', 'vous', ['te', 'se'], 'Um café, por favor, senhor.', 'Na loja e no café: s\'il vous plaît.'), choose('Léa, passe-moi le sel, s\'il ____ plaît.', 'te', ['vous', 'toi'], 'Léa, me passe o sal, por favor.', 'Entre amigos: s\'il te plaît.'),
    choose('Paul et Léa, ____ faim ?', 'vous avez', ['tu as', 'tu avez'], 'Paul e Léa, vocês estão com fome?', 'Mais de uma pessoa: sempre vous.'), choose('Docteur, je ____ remercie.', 'vous', ['te', 'toi'], 'Doutor, eu lhe agradeço.', 'Médico: vous.'),
    choose('Monsieur, ____ votre billet !', 'n\'oubliez pas', ['n\'oublie pas', 'ne pas oubliez'], 'Senhor, não esqueça a sua passagem!', 'Ordem com vous: -ez.'), choose('Salut, comment tu ____ ?', 'vas', ['allez', 'va'], 'Oi, como você está?', 'Salut combina com tu.'),
    choose('On peut se ____ ?', 'tutoyer', ['tuer', 'vousvoyer'], 'A gente pode se tratar por "tu"?', 'tutoyer = usar tu; vouvoyer = usar vous.'), choose('Et ____, mademoiselle, que désirez-vous ?', 'vous', ['toi', 'tu'], 'E a senhorita, o que deseja?', 'desejar a desconhecido: vous.'),
    choose('Bonjour Madame Petit, comment ____ ?', 'allez-vous', ['vas-tu', 'allez-tu'], 'Bom dia, senhora Petit, como vai?', 'Vizinha mais velha: vous.'),
  ],
  time: [
    s('J\'habite ici ____ deux ans.', 'depuis', 'Moro aqui há dois anos.', 'Continua até hoje: depuis + presente.'), s('Il est parti ____ dix minutes.', 'il y a', 'Ele saiu há dez minutos.', 'Já passou: il y a.'),
    s('Le train part ____ cinq minutes, vite !', 'dans', 'O trem sai daqui a cinco minutos, rápido!', 'dans = daqui a.'), s('J\'ai dormi ____ tout le voyage.', 'pendant', 'Dormi durante a viagem inteira.', 'pendant = durante.'),
    s('Je t\'attends ____ midi !', 'depuis', 'Estou te esperando desde o meio-dia!', 'desde = depuis.'), s('Elle a lu ce livre ____ une nuit.', 'en', 'Ela leu este livro em uma noite.', 'O tempo que levou: en.'),
    s('On s\'est connus ____ longtemps.', 'il y a', 'A gente se conheceu há muito tempo.', 'Fato terminado no passado: il y a.'), s('Il pleut ____ ce matin.', 'depuis', 'Está chovendo desde hoje de manhã.', 'Ainda está chovendo: depuis.'),
    s('Mon anniversaire est ____ trois jours.', 'dans', 'O meu aniversário é daqui a três dias.', 'Futuro: dans.'), s('Ne parle pas ____ le film.', 'pendant', 'Não fale durante o filme.', 'pendant + acontecimento.'),
    s('Ils sont mariés ____ 2010.', 'depuis', 'Eles são casados desde 2010.', 'Ainda são: depuis.'),
  ],
  pronouns: [
    choose('Marie ? Je ____ connais bien.', 'la', ['lui', 'elle'], 'A Marie? Eu a conheço bem.', 'connaître quelqu\'un, sem à: la.'), choose('Je ____ téléphone ce soir, à Paul.', 'lui', ['le', 'à lui'], 'Telefono hoje à noite para o Paul.', 'téléphoner à: lui.'),
    choose('Ce livre, je ____ adore.', 'l\'', ['le', 'lui'], 'Este livro, eu adoro.', 'le e la viram l\' antes de vogal.'), choose('Tu viens avec ____ ?', 'moi', ['me', 'je'], 'Você vem comigo?', 'Depois de preposição: moi.'),
    choose('Les enfants dorment, ne ____ réveille pas.', 'les', ['leur', 'eux'], 'As crianças estão dormindo, não as acorde.', 'réveiller quelqu\'un: les.'), choose('Je ____ ai donné ton numéro, à tes parents.', 'leur', ['les', 'leurs'], 'Dei o seu número aos seus pais.', 'donner à: leur, sem -s.'),
    choose('Je ____ aime.', 't\'', ['te', 'toi'], 'Eu te amo.', 'te → t\' antes de vogal.'), choose('C\'est un cadeau pour ____.', 'eux', ['ils', 'leur'], 'É um presente para eles.', 'Depois de preposição: eux, elles.'),
    choose('____, je ne sais pas.', 'Moi', ['Me', 'Mon'], 'Eu não sei.', 'Para dar ênfase: moi, je…'), choose('Tu peux ____ aider ?', 'm\'', ['me', 'moi'], 'Você pode me ajudar?', 'O pronome vai antes do segundo verbo: tu peux m\'aider.'),
    choose('Le sel ? ____, s\'il te plaît.', 'Passe-le-moi', ['Me passe-le', 'Passe-moi-lui'], 'O sal? Passe para mim, por favor.', 'Na ordem, os pronomes vão depois: passe-le-moi.'),
  ],
  'y-en': [
    s('La plage ? On ____ va à pied.', 'y', 'A praia? A gente vai lá a pé.', 'y = lá.'), s('Des pommes ? J\'____ veux trois.', 'en', 'Maçãs? Quero três.', 'Quantidade: en não pode faltar.'),
    s('Il reste du café ? Non, il n\'y ____ a plus.', 'en', 'Sobrou café? Não, não tem mais.', 'il n\'y en a plus.'), s('Tu penses à ton voyage ? Oui, j\'____ pense souvent.', 'y', 'Você pensa na sua viagem? Sim, penso nela com frequência.', 'penser à → y.'),
    s('On ____ va ?', 'y', 'Vamos?', 'On y va ! é o "vamos!" de todo dia.'), s('Tu as besoin de ce livre ? Oui, j\'____ ai besoin.', 'en', 'Você precisa deste livro? Sim, preciso dele.', 'avoir besoin de → en.'),
    s('Je connais bien Nice, j\'____ habite.', 'y', 'Conheço bem Nice, eu moro lá.', 'habiter à → y.'), s('Il parle de son chien ? Il ____ parle tout le temps !', 'en', 'Ele fala do cachorro dele? Fala dele o tempo todo!', 'parler de → en.'),
    s('Je m\'____ vais, à demain !', 'en', 'Estou indo embora, até amanhã!', 's\'en aller = ir embora.'), s('Le gâteau est bon, prends-____ un peu.', 'en', 'O bolo está bom, pegue um pouco.', 'Com quantidade: en.'),
    s('Ça ____ est, j\'ai fini !', 'y', 'Pronto, terminei!', 'ça y est = pronto, consegui.'), s('J\'____ ai marre !', 'en', 'Estou farto!', 'en avoir marre = estar de saco cheio.'),
  ],
  relative: [
    s('C\'est la fille ____ travaille au musée.', 'qui', 'É a moça que trabalha no museu.', 'Ela faz a ação: qui.'), s('Le film ____ je regarde est drôle.', 'que', 'O filme que estou assistindo é engraçado.', 'je é quem faz a ação: que.'),
    s('Voilà la ville ____ je suis né.', 'où', 'Esta é a cidade onde nasci.', 'Lugar: où.'), s('C\'est le livre ____ je t\'ai parlé.', 'dont', 'É o livro de que te falei.', 'parler de → dont.'),
    s('Je me souviens du jour ____ on s\'est rencontrés.', 'où', 'Eu me lembro do dia em que a gente se conheceu.', 'Tempo também usa où: le jour où, l\'année où.'), s('Le bus ____ arrive va à la gare.', 'qui', 'O ônibus que está chegando vai para a estação.', 'O ônibus faz a ação: qui.'),
    s('Les amis ____ j\'invite sont brésiliens.', 'que', 'Os amigos que estou convidando são brasileiros.', 'que → qu\' antes de vogal, mas qui nunca encurta.'), s('C\'est l\'outil ____ j\'ai besoin.', 'dont', 'É a ferramenta de que preciso.', 'avoir besoin de → dont.'),
    s('Le restaurant ____ on mange est fermé.', 'où', 'O restaurante onde a gente come está fechado.', 'Lugar: où.'), s('J\'ai un ami ____ le père est pilote.', 'dont', 'Tenho um amigo cujo pai é piloto.', 'dont também é "cujo".'),
    s('Prends le gâteau ____ tu préfères.', 'que', 'Pegue o bolo que você preferir.', 'tu faz a ação: que.'), s('Celui ____ parle, c\'est mon oncle.', 'qui', 'Aquele que está falando é o meu tio.', 'celui qui = aquele que.'),
  ],
  'link-basic': [
    link('J\'ai une sœur ____ deux frères.', 'et', ['ou', 'mais'], 'Tenho uma irmã e dois irmãos.', 'O t de et nunca se pronuncia.'), link('Tu préfères le thé ____ le café ?', 'ou', ['où', 'et'], 'Você prefere chá ou café?', 'Sem acento: ou. Com acento, où = onde.'),
    link('Il est petit ____ très fort.', 'mais', ['donc', 'ou'], 'Ele é pequeno, mas muito forte.', 'mais = mas.'), link('Je reste ici ____ il pleut.', 'parce qu\'', ['pourquoi', 'parce que'], 'Fico aqui porque está chovendo.', 'Antes de vogal: parce qu\'il.'),
    link('Je suis malade, ____ je reste au lit.', 'donc', ['mais', 'parce que'], 'Estou doente, então fico na cama.', 'donc = portanto, então.'), link('Je n\'aime ni le vin ____ la bière.', 'ni', ['ou', 'et'], 'Não gosto nem de vinho nem de cerveja.', 'ni… ni = nem… nem.'),
    link('Il chante bien, et elle ____.', 'aussi', ['autant', 'encore'], 'Ele canta bem, e ela também.', 'aussi = também. Na negativa: non plus.'), link('Je ne danse pas. Moi ____ !', 'non plus', ['aussi', 'non'], 'Eu não danço. Eu também não!', 'também não = non plus.'),
    link('____ tu viens, je suis content.', 'Si', ['Quand même', 'Mais'], 'Se você vem, fico contente.', 'si = se. Só encurta com il e ils: s\'il.'), link('Je mange ____ j\'ai faim.', 'quand', ['où', 'mais'], 'Como quando estou com fome.', 'quand = quando.'),
  ],
  'link-sequence': [
    link('____, on visite le musée, et après on mange.', 'D\'abord', ['Enfin', 'Avant de'], 'Primeiro a gente visita o museu, e depois come.', 'd\'abord abre a lista.'), link('Lave-toi les mains ____ manger.', 'avant de', ['avant', 'avant que'], 'Lave as mãos antes de comer.', 'avant de + verbo; avant + substantivo.'),
    link('Prenez à droite, ____ tout droit.', 'puis', ['depuis', 'plus'], 'Vire à direita, depois siga em frente.', 'puis = depois, em seguida. depuis = desde.'), link('____ mangé, on fait la sieste.', 'Après avoir', ['Après de', 'Après'], 'Depois de comer, a gente tira um cochilo.', 'après + avoir + particípio.'),
    link('On a attendu deux heures, et ____ le bus est arrivé !', 'enfin', ['d\'abord', 'avant'], 'Esperamos duas horas, e finalmente o ônibus chegou!', 'enfin = finalmente.'), link('____ du film, tout le monde pleure.', 'À la fin', ['Finalement', 'Au bout'], 'No fim do filme, todo mundo chora.', 'à la fin de + coisa.'),
    link('Appelle-moi ____ tu arrives.', 'dès que', ['depuis que', 'avant que'], 'Me ligue assim que chegar.', 'dès que = assim que.'), link('Il lit ____ je cuisine.', 'pendant que', ['pendant', 'depuis'], 'Ele lê enquanto eu cozinho.', 'pendant + substantivo; pendant que + frase.'),
    link('On dîne, ____ on va au cinéma.', 'ensuite', ['avant de', 'depuis'], 'A gente janta e em seguida vai ao cinema.', 'ensuite = em seguida.'), link('Reste ici ____ je revienne.', 'jusqu\'à ce que', ['jusqu\'à', 'jusque'], 'Fique aqui até eu voltar.', 'jusqu\'à + hora ou lugar; jusqu\'à ce que + frase, com subjuntivo.'),
  ],
  'link-contrast': [
    link('Il pleut, et ____ il fait chaud.', 'pourtant', ['pour tant', 'parce que'], 'Está chovendo, e no entanto faz calor.', 'Parece "portanto", mas é "no entanto".'), link('On sort ____ il pleut.', 'même s\'', ['même', 'malgré'], 'A gente sai mesmo que chova.', 'même si + il = même s\'il, com indicativo.'),
    link('____ la pluie, la fête continue.', 'Malgré', ['Même si', 'Bien que'], 'Apesar da chuva, a festa continua.', 'malgré + substantivo.'), link('Prends le train ____ la voiture.', 'au lieu de', ['au lieu que', 'en place'], 'Pegue o trem em vez do carro.', 'au lieu de = em vez de.'),
    link('Il aime la mer, ____ moi, je préfère la montagne.', 'alors que', ['alors', 'pendant'], 'Ele gosta do mar, enquanto eu prefiro a montanha.', 'alors que compara.'), link('La chambre est petite ; ____, elle est propre.', 'par contre', ['par exemple', 'contre'], 'O quarto é pequeno; por outro lado, é limpo.', 'par contre = por outro lado.'),
    link('Ce n\'est pas cher, ____ c\'est gratuit !', 'au contraire,', ['par contre,', 'pourtant,'], 'Não é caro; pelo contrário, é de graça!', 'au contraire nega o que se disse.'), link('____ il soit tard, elle travaille.', 'Bien qu\'', ['Même qu\'', 'Malgré'], 'Embora seja tarde, ela está trabalhando.', 'bien que + subjuntivo.'),
    link('Il a promis de venir. ____, il n\'est pas là.', 'Cependant', ['Donc', 'Pendant'], 'Ele prometeu vir. No entanto, não está aqui.', 'cependant é mais escrito que pourtant.'), link('J\'adore ce sac, ____ il est trop cher.', 'mais', ['mas', 'plus'], 'Adoro esta bolsa, mas ela é cara demais.', 'mais = mas.'),
  ],
  'link-talk': [
    link('____, tu viens ou pas ?', 'Alors', ['Donc que', 'Lors'], 'E aí, você vem ou não?', 'alors no começo puxa a conversa.'), link('J\'ai raté le bus, ____ je suis venu à pied.', 'du coup', ['tout à coup', 'd\'un coup'], 'Perdi o ônibus, então vim a pé.', 'du coup é o "aí, então" da fala. tout à coup = de repente.'),
    link('Je pensais qu\'il était belge. ____, il est suisse.', 'En fait', ['Au fait', 'En effet'], 'Eu achava que ele era belga. Na verdade, é suíço.', 'en fait corrige; au fait muda de assunto.'), link('____, tu as appelé ta mère ?', 'Au fait', ['En fait', 'De fait'], 'A propósito, você ligou para a sua mãe?', 'au fait = a propósito.'),
    link('L\'hôtel est cher et, ____, il est loin.', 'en plus', ['plus', 'en plus de'], 'O hotel é caro e, além disso, fica longe.', 'en plus = ainda por cima.'), link('Tu peux dire bonjour, ____ !', 'quand même', ['même quand', 'aussi'], 'Você podia dizer bom dia, né!', 'quand même reclama com jeitinho.'),
    link('Il a plu, on s\'est perdus, on a eu froid… ____, un désastre !', 'Bref', ['Vite', 'Court'], 'Choveu, a gente se perdeu, passou frio… Resumindo, um desastre!', 'bref = resumindo.'), link('Il est très gentil. ____, il m\'a aidé hier.', 'D\'ailleurs', ['Ailleurs', 'Par ailleurs que'], 'Ele é muito gentil. Aliás, me ajudou ontem.', 'd\'ailleurs = aliás; ailleurs = em outro lugar.'),
    link('C\'est joli, ____ ?', 'non', ['pas', 'sinon'], 'É bonito, não é?', 'No fim da frase: non ? ou n\'est-ce pas ?'), link('____, je ne sais pas trop…', 'Ben', ['Bien', 'Bon à'], 'Bom, não sei bem…', 'ben (o som é "bã") ganha tempo; hein ? = hã?, né?'),
  ],
  'link-formal': [
    link('Le projet est intéressant ; ____, il coûte cher.', 'toutefois', ['toujours', 'tout à fait'], 'O projeto é interessante; no entanto, custa caro.', 'toutefois = no entanto, formal.'), link('Le musée est fermé ____ travaux.', 'en raison des', ['à raison de', 'parce que'], 'O museu está fechado em razão de obras.', 'en raison de = em razão de.'),
    link('Je vous écris ____ réserver une chambre.', 'afin de', ['afin que', 'fin de'], 'Escrevo a fim de reservar um quarto.', 'afin de + verbo.'), link('Le vol est annulé ; ____, nous restons ici.', 'par conséquent', ['par contre', 'par exemple'], 'O voo foi cancelado; por conseguinte, ficamos aqui.', 'par conséquent = por conseguinte.'),
    link('L\'hôtel est central ; ____, il offre le petit-déjeuner.', 'en outre', ['outre que', 'au contraire'], 'O hotel é central; além disso, oferece o café da manhã.', 'en outre = além disso, na escrita.'), link('Il a échoué ; ____, il continue.', 'néanmoins', ['au moins', 'donc'], 'Ele fracassou; ainda assim, continua.', 'néanmoins = não obstante.'),
    link('Le maire ____ sa famille étaient présents.', 'ainsi que', ['ainsi', 'aussi que'], 'O prefeito, bem como a sua família, estavam presentes.', 'ainsi que = bem como.'), link('____ votre demande, voici les prix.', 'Concernant', ['Concerné', 'Au sujet'], 'A respeito do seu pedido, aqui estão os preços.', 'concernant ou au sujet de.'),
    link('Veuillez agréer, Madame, mes ____ distinguées.', 'salutations', ['saluts', 'santés'], 'Atenciosamente.', 'O fecho de carta formal. Em e-mail do dia a dia: Cordialement.'), link('____ que vous êtes en retard, nous commençons.', 'Étant donné', ['Étant', 'Donné'], 'Dado que vocês estão atrasados, vamos começar.', 'étant donné que = dado que.'),
  ],
  pronunciation: [
    sound('Je voudrais du ____ avec du riz.', 'Queria peixe com arroz.', 'poisson', 'poison', 'poison = veneno. Dois s: som de s; um s entre vogais: som de z.'), sound('Merci ____ !', 'Muito obrigado!', 'beaucoup', 'beau cul', 'beau cul = bunda bonita. O final é "cu" de "bambu", com os lábios redondos: /ku/.'),
    sound('J\'ai mal au ____.', 'Estou com dor no pescoço.', 'cou', 'cul', 'cul = bunda (vulgar). cou tem o u do português.'), sound('On fait la ____ devant le musée.', 'A gente faz fila na frente do museu.', 'queue', 'cul', 'cul = bunda (vulgar). queue: boca de ô dizendo ê.'),
    sound('Je prends le ____ aux olives.', 'Vou querer o pato com azeitonas.', 'canard', 'connard', 'connard = babaca (palavrão). O começo é ca-, bem aberto.'), sound('____, ça va ?', 'Oi, tudo bem?', 'Salut', 'Salaud', 'salaud = canalha. No fim de salut, faça bico de u e diga i.'),
    sound('J\'habite dans cette ____.', 'Moro nesta rua.', 'rue', 'roue', 'roue = roda. rue: bico de u, dizendo i.'), sound('Le ____ est sur la table.', 'O vinho está na mesa.', 'vin', 'vent', 'vent = vento. vin: som de "ẽ" aberto, sorrindo.'),
    sound('Le chat est au-____ du lit.', 'O gato está em cima da cama.', 'dessus', 'dessous', 'dessous = embaixo. Uma vogal troca tudo.'), sound('Comme ____, une glace, s\'il vous plaît.', 'De sobremesa, um sorvete, por favor.', 'dessert', 'désert', 'désert = deserto. Dois s: som de s.'),
    sound('Elle a les ____ longs.', 'Ela tem o cabelo comprido.', 'cheveux', 'chevaux', 'chevaux = cavalos.'), sound('Il est encore ____.', 'Ele ainda é jovem.', 'jeune', 'jaune', 'jaune = amarelo.'),
    sound('C\'est très ____ !', 'É muito bom!', 'bon', 'beau', 'beau = bonito. bon é nasal: o ar sai pelo nariz.'), sound('J\'achète du ____ à la boulangerie.', 'Compro pão na padaria.', 'pain', 'pont', 'pont = ponte. pain: "ẽ" aberto, sorrindo.'),
    sound('Je mets du ____ sur le pain.', 'Ponho manteiga no pão.', 'beurre', 'bar', 'bar = bar. beurre: boca de ó dizendo é.'), sound('Je prends un ____ ce soir.', 'Hoje à noite vou tomar um banho de banheira.', 'bain', 'banc', 'banc = banco de praça.'),
    sound('Il fait froid, mets un ____.', 'Está frio, vista um suéter.', 'pull', 'poule', 'poule = galinha. pull: bico de u, dizendo i.'), sound('Ça coûte ____ euros.', 'Custa vinte euros.', 'vingt', 'vent', 'vent = vento.'),
    sound('Tu as ____ ?', 'Você está com medo?', 'peur', 'père', 'père = pai. peur: boca de ó dizendo é.'), sound('Je travaille ____ ce soir.', 'Trabalho sozinho hoje à noite.', 'seul', 'saoul', 'saoul = bêbado.'),
    sound('Ils ____ deux enfants.', 'Eles têm dois filhos.', 'ont', 'en', 'on, an e in são três nasais diferentes. ont: lábios redondos.'), sound('Mets la ____ au four.', 'Ponha a torta no forno.', 'tarte', 'tarde', 'tarde, de tarder, é demorar. O t final com som é seco, sem "tchi".'),
  ],
  'false-friends': [
    friend('J\'attends le bus.', 'attends', 'Estou esperando o ônibus.', 'esperar', 'atender', 'attendre = esperar. Atender o telefone = répondre.'), friend('Je n\'entends rien.', 'entends', 'Não estou ouvindo nada.', 'ouvir', 'entender', 'entendre = ouvir. Entender = comprendre.'),
    friend('Poussez la porte, s\'il vous plaît.', 'poussez', 'Empurre a porta, por favor.', 'empurrar', 'puxar', 'Está escrito nas portas! Puxar = tirer (Tirez).'), friend('Tirez la porte.', 'tirez', 'Puxe a porta.', 'puxar', 'tirar', 'Tirar = enlever ou sortir.'),
    friend('Ce pantalon est sale.', 'sale', 'Esta calça está suja.', 'sujo', 'com sal', 'sale = sujo. Salgado = salé.'), friend('Elle est grande, pourtant elle a peur.', 'pourtant', 'Ela é grande, no entanto tem medo.', 'no entanto', 'portanto', 'Portanto = donc.'),
    friend('Je reste à la maison.', 'reste', 'Fico em casa.', 'ficar', 'sobrar', 'rester = ficar.'), friend('J\'ai mal au dos.', 'dos', 'Estou com dor nas costas.', 'costas', 'dois', 'dos = costas. Dois = deux.'),
    friend('Quel est votre nom ?', 'nom', 'Qual é o seu sobrenome?', 'nome', 'não', 'nom = nome ou sobrenome; prénom = primeiro nome.'), friend('Mon chien a un bâton.', 'bâton', 'O meu cachorro está com um graveto.', 'bastão, graveto', 'batom', 'Batom = rouge à lèvres.'),
    friend('Il porte un costume gris.', 'costume', 'Ele está de terno cinza.', 'terno', 'hábito', 'Costume = habitude ou coutume.'), friend('Mon père a une ferme.', 'ferme', 'O meu pai tem uma fazenda.', 'fazenda', 'firma', 'Firma = entreprise.'),
    friend('Il fait le ménage le samedi.', 'ménage', 'Ele faz faxina aos sábados.', 'faxina', 'relação a três', 'Relação a três = ménage à trois; ménage sozinho é a limpeza da casa.'), friend('Embrasse ta mère pour moi !', 'embrasse', 'Dê um beijo na sua mãe por mim!', 'beijar', 'abraçar', 'Abraçar = prendre dans ses bras.'),
    friend('Le bébé est constipé.', 'constipé', 'O bebê está com prisão de ventre.', 'com prisão de ventre', 'resfriado', 'Resfriado = enrhumé.'), friend('Ma chambre est propre.', 'propre', 'O meu quarto está limpo.', 'limpo', 'próprio', 'Depois do substantivo, limpo; antes, próprio: ma propre chambre.'),
    friend('Je mets une veste, il fait froid.', 'veste', 'Vou pôr um paletó, está frio.', 'paletó, jaqueta', 'vestido', 'Vestido = robe.'), friend('Tu aimes ma robe ?', 'robe', 'Você gosta do meu vestido?', 'vestido', 'roupão', 'Roupão = peignoir ou robe de chambre.'),
    friend('Il y a un cafard dans la cuisine !', 'cafard', 'Tem uma barata na cozinha!', 'barata', 'café', 'avoir le cafard = estar na fossa.'), friend('La gare est loin.', 'gare', 'A estação é longe.', 'estação de trem', 'garagem', 'Garagem = garage.'),
    friend('Ils discutent au café.', 'discutent', 'Eles estão conversando no café.', 'conversar', 'brigar', 'Discutir, brigar = se disputer.'), friend('J\'ai lu ce roman.', 'roman', 'Li este romance.', 'romance (livro)', 'romano', 'Romano = romain.'),
    friend('Prends l\'assiette.', 'assiette', 'Pegue o prato.', 'prato', 'assento', 'Assento = siège.'), friend('Quel est le nombre de places ?', 'nombre', 'Qual é o número de lugares?', 'número, quantidade', 'nome', 'Nome = nom.'),
    friend('Elle a eu une bourse.', 'bourse', 'Ela ganhou uma bolsa de estudos.', 'bolsa de estudos', 'bolsa de mão', 'Bolsa de mão = sac.'), friend('Ne crie pas, le bébé dort !', 'crie', 'Não grite, o bebê está dormindo!', 'gritar', 'criar', 'Criar = créer; criar filhos = élever.'),
    friend('J\'ai mangé une glace.', 'glace', 'Tomei um sorvete.', 'sorvete', 'glacê', 'glace também é gelo e espelho.'), friend('Mon oncle est chauffeur.', 'chauffeur', 'O meu tio é motorista.', 'motorista', 'aquecedor', 'Aquecedor = chauffage.'),
    friend('Ça ne marche pas.', 'marche', 'Não está funcionando.', 'funcionar', 'marchar', 'marcher = andar e, para coisas, funcionar.'), friend('Je vais apporter le dessert.', 'apporter', 'Vou trazer a sobremesa.', 'trazer', 'aportar', 'apporter = trazer, levar uma coisa.'),
    friend('Où est l\'évier ?', 'évier', 'Onde fica a pia?', 'pia da cozinha', 'enviar', 'Enviar = envoyer. Pia do banheiro = lavabo.'), friend('Elle a subi une opération.', 'subi', 'Ela passou por uma operação.', 'passar por, sofrer', 'subir', 'Subir = monter.'),
  ],
  polite: [
    polite('À la boulangerie : ____', 'Bonjour, une baguette, s\'il vous plaît.', 'Une baguette.', 'Na padaria: Bom dia, uma baguete, por favor.', 'Sem Bonjour, o pedido já começa mal.'),
    polite('Au café : ____', 'Je voudrais un café, s\'il vous plaît.', 'Je veux un café.', 'No café: Eu queria um café, por favor.', 'je veux soa como criança mimada. Je voudrais é o caminho.'),
    polite('Dans la rue : ____', 'Excusez-moi, vous savez où est la gare ?', 'Où est la gare ?', 'Na rua: Com licença, o senhor sabe onde fica a estação?', 'excusez-moi ou pardon abre a conversa.'),
    polite('Pour appeler le serveur : ____', 'S\'il vous plaît !', 'Garçon !', 'Para chamar o garçom: Por favor!', 'Garçon ! é coisa de filme antigo; hoje ofende.'),
    polite('Tu n\'as pas bien entendu : ____', 'Pardon ?', 'Quoi ?', 'Você não ouviu bem: Como?', 'Quoi ? sozinho é seco. Entre amigos, hein ? passa.'),
    polite('À l\'hôtel : ____', 'Est-ce que je pourrais avoir une serviette ?', 'Donnez-moi une serviette.', 'No hotel: Eu poderia receber uma toalha?', 'O condicional (je pourrais) deixa o pedido macio.'),
    polite('Une dame te remercie : ____', 'Je vous en prie.', 'C\'est bon.', 'Uma senhora lhe agradece: De nada.', 'je vous en prie com vous; de rien, com amigos.'),
    polite('On te propose encore du gâteau : ____', 'Non merci, c\'était délicieux.', 'Non, je n\'en veux pas.', 'Oferecem mais bolo: Não, obrigado, estava delicioso.', 'Um non seco corta a conversa.'),
    polite('Tu veux descendre du métro : ____', 'Pardon, je descends ici.', 'Bougez !', 'Você quer descer do metrô: Com licença, desço aqui.', 'bougez = saiam da frente.'),
    polite('Tu sors du magasin : ____', 'Merci, bonne journée, au revoir !', 'Salut !', 'Você sai da loja: Obrigado, tenha um bom dia, até logo!', 'salut é só para amigos.'),
    polite('Tu n\'es pas d\'accord avec ton chef : ____', 'Je ne suis pas tout à fait d\'accord.', 'C\'est n\'importe quoi.', 'Você discorda do chefe: Não concordo totalmente.', 'n\'importe quoi = besteira.'),
    polite('Au téléphone : ____', 'Pourrais-je parler à Madame Roux ?', 'Je veux parler à Madame Roux.', 'Ao telefone: Eu poderia falar com a senhora Roux?', 'Também: Est-ce que je pourrais parler à…'),
    polite('Tu veux entendre encore une fois : ____', 'Vous pourriez répéter, s\'il vous plaît ?', 'Répétez.', 'Você quer ouvir de novo: O senhor poderia repetir, por favor?', 'Com desconhecido, vous e condicional.'),
    polite('Tu as assez mangé : ____', 'Merci, j\'ai très bien mangé.', 'Je suis plein.', 'Você já comeu bastante: Obrigado, comi muito bem.', 'je suis plein soa como "estou bêbado"; e pleine, para animal, é prenha.'),
    polite('Tu ne peux pas aller à la fête : ____', 'Je suis désolé, je ne peux pas venir.', 'Je ne viens pas, tant pis.', 'Você não pode ir à festa: Sinto muito, não posso ir.', 'tant pis = azar, paciência.'),
    polite('Tes voisins font du bruit : ____', 'Vous pourriez parler moins fort, s\'il vous plaît ?', 'Taisez-vous !', 'Os seus vizinhos fazem barulho: Vocês poderiam falar mais baixo, por favor?', 'taisez-vous = calem a boca.'),
    polite('Tu entres chez le dentiste : ____', 'Bonjour, messieurs dames.', 'Salut tout le monde !', 'Você entra no dentista: Bom dia a todos.', 'Na França, cumprimenta-se a sala de espera.'),
    polite('À la fin du repas : ____', 'L\'addition, s\'il vous plaît.', 'Je veux payer.', 'No fim da refeição: A conta, por favor.', 'Peça a conta: na França, o garçom não traz sem você pedir.'),
  ],
  'country-words': [
    choose('Au Québec, ma petite amie, c\'est ma ____.', 'blonde', ['brune', 'gosse'], 'No Quebec, a minha namorada é a minha blonde.', 'Mesmo morena! O namorado é mon chum. Na França, copine e copain.'), choose('Au Québec, on prend le ____ à midi.', 'dîner', ['déjeuner', 'souper'], 'No Quebec, o almoço é ao meio-dia.', 'Quebec, Bélgica e Suíça: déjeuner, dîner, souper. França: petit-déjeuner, déjeuner, dîner.'),
    choose('Au Québec, pour parler des enfants devant tout le monde, je dis « les ____ ».', 'enfants', ['gosses', 'bosses'], 'No Quebec, para falar das crianças na frente de todos, digo "les enfants".', 'gosses = crianças na França e testículos no Quebec.'), choose('Au Québec, on répond à merci : « ____ ! »', 'Bienvenue', ['Rien', 'Merci'], 'No Quebec, responde-se ao obrigado: "De nada!"', 'Na França, de rien ou je vous en prie; bienvenue lá é só "bem-vindo".'),
    choose('À Montréal, un ____, c\'est une voiture.', 'char', ['chat', 'charrette'], 'Em Montreal, um char é um carro.', 'Na França, char é tanque de guerra ou carro alegórico.'), choose('En France, le samedi, je fais du ____.', 'shopping', ['magasinage', 'magasin'], 'Na França, aos sábados eu faço compras.', 'No Quebec: magasiner, faire du magasinage.'),
    choose('Au Québec, je laisse la voiture au ____.', 'stationnement', ['parking', 'parcage'], 'No Quebec, deixo o carro no estacionamento.', 'França: parking. O Quebec evita palavras inglesas.'), choose('En Belgique et en Suisse, 70 se dit ____.', 'septante', ['soixante-dix', 'septente'], 'Na Bélgica e na Suíça, 70 é septante.', 'E 90 é nonante. Todos entendem soixante-dix.'),
    choose('Il fait -20 à Québec : mets ta ____ !', 'tuque', ['casquette', 'cruche'], 'Está fazendo -20 em Quebec: ponha o gorro!', 'França: bonnet.'), choose('Au Québec, je ____ la porte à clé.', 'barre', ['brûle', 'gare'], 'No Quebec, tranco a porta.', 'barrer la porte = trancar. França: fermer à clé.'),
    choose('Au Québec, j\'achète du lait au ____, même à minuit.', 'dépanneur', ['garagiste', 'dépanneuse'], 'No Quebec, compro leite na loja de conveniência, até à meia-noite.', 'Na França, dépanneur é o mecânico que socorre na estrada.'), choose('Au Québec, on se voit en fin de ____ !', 'semaine', ['week-end', 'mois de'], 'No Quebec, a gente se vê no fim de semana!', 'França: le week-end.'),
    choose('Au Québec, « ____ » est un gros mot : ne le répétez pas !', 'tabarnak', ['bonjour', 'tuque'], 'No Quebec, "tabarnak" é palavrão: não repita!', 'Vem de tabernacle. Os palavrões de lá saem da igreja: câlice, ostie.'),
  ],
}
