import type { Lesson, SchoolItem } from '../lessons.ts'

// The ten lessons of the Autoescola in the French course: same ids and shape as the English ones
// (`en` is the word in the language studied). They start from absolute zero and point at what a
// Brazilian gets wrong first: letters that are written and not said, tu × vous, genders that change
// (le lait, la voiture) and the numbers from 70 to 99.

/** What the voice reads for the letters that it would otherwise read as a word, or in another way. */
export const FRENCH_LETTER_SPEECH: Record<string, string> = { E: 'e', Y: 'i grec', W: 'double v', H: 'hache' }

/** The names of the letters: the same in France and in Quebec. */
export const FRENCH_LETTERS: Record<string, string> = {
  A: 'a', B: 'be', C: 'se', D: 'de', E: 'ə', F: 'ɛf', G: 'ʒe', H: 'aʃ', I: 'i', J: 'ʒi', K: 'ka', L: 'ɛl', M: 'ɛm', N: 'ɛn', O: 'o', P: 'pe', Q: 'ky', R: 'ɛʁ', S: 'ɛs',
  T: 'te', U: 'y', V: 've', W: 'dubləve', X: 'iks', Y: 'iɡʁɛk', Z: 'zɛd',
}

const i = (en: string, pt: string, emoji: string): SchoolItem => ({ en, pt, emoji })

export const FRENCH_LESSONS: Lesson[] = [
  {
    id: 'alphabet', title: 'Alfabeto', icon: '🔤',
    intro: 'O nome das 26 letras em francês. Cuidado com as trocas: o G se chama "jê" e o J, "ji"; o E soa "ê" bem fechado, com os lábios em bico; e o U é aquele "i" com boca de "u".',
    items: Object.keys(FRENCH_LETTERS).map((l) => ({ en: l, pt: l, emoji: '🔤' })),
  },
  {
    id: 'greetings', title: 'Cumprimentos', icon: '👋',
    intro: 'Como cumprimentar, agradecer, pedir licença e se despedir. Na França, todo contato começa com bonjour, até na padaria.',
    items: [
      i('bonjour', 'bom dia, boa tarde, olá', '🌅'), i('salut', 'oi (entre amigos)', '👋'), i('bonsoir', 'boa noite (ao chegar)', '🌆'), i('bonne nuit', 'boa noite (ao ir dormir)', '🌙'),
      i('au revoir', 'tchau, até logo', '🚪'), i('à bientôt', 'até breve', '🔜'), i('à demain', 'até amanhã', '➡️'), i("s'il vous plaît", 'por favor', '🙏'),
      i('merci', 'obrigado(a)', '😊'), i('de rien', 'de nada', '🤗'), i('pardon', 'desculpe', '😔'), i('excusez-moi', 'com licença', '🙇'),
      i('oui', 'sim', '👍'), i('non', 'não', '👎'), i('ça va ?', 'tudo bem?', '🙂'), i('ça va bien', 'tudo bem, estou bem', '😄'),
      i('enchanté', 'prazer em conhecer', '🤝'), i("je m'appelle…", 'eu me chamo…', '📛'), i('comment tu t\'appelles ?', 'como você se chama?', '❓'), i('je viens du Brésil', 'eu venho do Brasil', '🇧🇷'),
    ],
  },
  {
    id: 'numbers', title: 'Números', icon: '🔢',
    intro: 'De zero a vinte e as dezenas até cem. De 70 a 99, o francês faz contas: 70 é "sessenta-dez", 80 é "quatro-vintes" e 90, "quatro-vinte-dez".',
    items: ([['zéro', '0'], ['un', '1'], ['deux', '2'], ['trois', '3'], ['quatre', '4'], ['cinq', '5'], ['six', '6'], ['sept', '7'], ['huit', '8'],
      ['neuf', '9'], ['dix', '10'], ['onze', '11'], ['douze', '12'], ['treize', '13'], ['quatorze', '14'], ['quinze', '15'], ['seize', '16'], ['dix-sept', '17'],
      ['dix-huit', '18'], ['dix-neuf', '19'], ['vingt', '20'], ['trente', '30'], ['quarante', '40'], ['cinquante', '50'], ['soixante', '60'], ['soixante-dix', '70'],
      ['quatre-vingts', '80'], ['quatre-vingt-dix', '90'], ['cent', '100']] as const).map(([fr, n]) => i(fr, n, '🔢')),
  },
  {
    id: 'to-be', title: 'Pronomes, être e avoir', icon: '🧍',
    intro: 'Eu, você, ele, ela… e os dois verbos mais usados: être (ser e estar, um verbo só) e avoir (ter). O pronome nunca some: em francês não se diz só "sou".',
    items: [
      i('je', 'eu', '🙋'), i('tu', 'você, tu (com amigos)', '👉'), i('il', 'ele', '👨'), i('elle', 'ela', '👩'), i('on', 'a gente', '👫'),
      i('nous', 'nós', '🧑‍🤝‍🧑'), i('vous', 'vocês; o senhor, a senhora', '🎩'), i('ils', 'eles', '👨‍👨‍👦'), i('elles', 'elas', '👩‍👩‍👧'),
      i('je suis', 'eu sou, eu estou', '🙋'), i('tu es', 'você é, você está', '👉'), i('elle est', 'ela é, ela está', '👩'), i('nous sommes', 'nós somos, nós estamos', '🧑‍🤝‍🧑'),
      i('vous êtes', 'vocês são, vocês estão', '🎩'), i('ils sont', 'eles são, eles estão', '👨‍👨‍👦'), i("j'ai", 'eu tenho', '🙋'), i('tu as', 'você tem', '👉'),
      i('il a', 'ele tem', '👨'), i('nous avons', 'nós temos', '🧑‍🤝‍🧑'), i('vous avez', 'vocês têm', '🎩'), i('ils ont', 'eles têm', '👨‍👨‍👦'),
    ],
  },
  {
    id: 'colors', title: 'Cores', icon: '🎨',
    intro: 'As cores básicas. Quase todas mudam no feminino: vert, verte; blanc, blanche.',
    items: [
      i('rouge', 'vermelho', '🔴'), i('bleu', 'azul', '🔵'), i('vert', 'verde', '🟢'), i('jaune', 'amarelo', '🟡'), i('noir', 'preto', '⚫'), i('blanc', 'branco', '⚪'),
      i('orange', 'laranja', '🟠'), i('violet', 'roxo', '🟣'), i('marron', 'marrom', '🟤'), i('rose', 'rosa', '🩷'), i('gris', 'cinza', '🩶'),
    ],
  },
  {
    id: 'family', title: 'Família e pessoas', icon: '👨‍👩‍👧‍👦',
    intro: 'As pessoas mais próximas de você. Cuidado: fils é filho (o l não soa, o s sim) e fille é filha e também menina.',
    items: [
      i('la mère', 'a mãe', '👩'), i('le père', 'o pai', '👨'), i('le frère', 'o irmão', '👦'), i('la sœur', 'a irmã', '👧'), i('le fils', 'o filho', '🧒'),
      i('la fille', 'a filha, a menina', '👧'), i('le mari', 'o marido', '🤵'), i('la femme', 'a mulher, a esposa', '👰'), i('la grand-mère', 'a avó', '👵'), i('le grand-père', 'o avô', '👴'),
      i('le bébé', 'o bebê', '👶'), i("l'ami", 'o amigo', '🧑‍🤝‍🧑'), i("l'homme", 'o homem', '👨'), i("l'enfant", 'a criança', '🧒'), i('le garçon', 'o menino', '👦'),
    ],
  },
  {
    id: 'home', title: 'Casa e objetos', icon: '🏠',
    intro: 'Coisas que você vê todos os dias. Aprenda cada uma já com o artigo: ele diz o gênero, que nem sempre é o do português.',
    items: [
      i('la maison', 'a casa', '🏠'), i('la porte', 'a porta', '🚪'), i('la fenêtre', 'a janela', '🪟'), i('le lit', 'a cama', '🛏️'), i('la table', 'a mesa', '🍽️'),
      i('la chaise', 'a cadeira', '💺'), i('le téléphone', 'o telefone', '📱'), i('le livre', 'o livro', '📖'), i('la voiture', 'o carro', '🚗'), i('la clé', 'a chave', '🔑'),
      i('le sac', 'a bolsa, a sacola', '👜'), i("l'ordinateur", 'o computador', '💻'), i("l'argent", 'o dinheiro', '💵'), i('la montre', 'o relógio (de pulso)', '⌚'), i('les chaussures', 'os sapatos', '👟'),
    ],
  },
  {
    id: 'food', title: 'Comida e bebida', icon: '🍽️',
    intro: 'Para pedir no restaurante e no mercado. Repare nos gêneros que mudam: le lait, le fromage, la bière.',
    items: [
      i("l'eau", 'a água', '💧'), i('le café', 'o café', '☕'), i('le lait', 'o leite', '🥛'), i('le jus', 'o suco', '🧃'), i('la bière', 'a cerveja', '🍺'),
      i('le pain', 'o pão', '🍞'), i("l'œuf", 'o ovo', '🥚'), i('le riz', 'o arroz', '🍚'), i('les haricots', 'o feijão', '🫘'), i('la viande', 'a carne', '🥩'),
      i('le poulet', 'o frango', '🍗'), i('le poisson', 'o peixe', '🐟'), i('la pomme', 'a maçã', '🍎'), i('la banane', 'a banana', '🍌'), i('le fromage', 'o queijo', '🧀'),
    ],
  },
  {
    id: 'time', title: 'Dias e meses', icon: '📅',
    intro: 'Os dias da semana (nada de "segunda-feira": lundi!), os meses e palavras de tempo.',
    items: [
      i('lundi', 'segunda-feira', '📅'), i('mardi', 'terça-feira', '📅'), i('mercredi', 'quarta-feira', '📅'), i('jeudi', 'quinta-feira', '📅'), i('vendredi', 'sexta-feira', '🎉'),
      i('samedi', 'sábado', '🏖️'), i('dimanche', 'domingo', '☀️'), i('janvier', 'janeiro', '🗓️'), i('février', 'fevereiro', '🗓️'), i('mars', 'março', '🗓️'), i('avril', 'abril', '🗓️'),
      i('mai', 'maio', '🗓️'), i('juin', 'junho', '🗓️'), i('juillet', 'julho', '🗓️'), i('août', 'agosto', '🗓️'), i('septembre', 'setembro', '🗓️'), i('octobre', 'outubro', '🗓️'),
      i('novembre', 'novembro', '🗓️'), i('décembre', 'dezembro', '🎄'), i("aujourd'hui", 'hoje', '📍'), i('demain', 'amanhã', '➡️'), i('hier', 'ontem', '⬅️'),
    ],
  },
  {
    id: 'questions', title: 'Perguntas básicas', icon: '❓',
    intro: 'As palavras para fazer perguntas. O jeito mais fácil é o da conversa: a frase normal com a voz subindo no fim (Tu parles portugais ?).',
    items: [
      i('quoi ?', 'o quê?', '❓'), i('où ?', 'onde?', '📍'), i('qui ?', 'quem?', '🧑'), i('quand ?', 'quando?', '⏰'), i('pourquoi ?', 'por quê?', '🤔'), i('comment ?', 'como?', '🛠️'),
      i('combien ?', 'quanto? quantos?', '💲'), i('quel ?', 'qual?', '🔀'), i("qu'est-ce que c'est ?", 'o que é isto?', '🔎'), i('où sont les toilettes ?', 'onde fica o banheiro?', '🚻'),
      i('ça coûte combien ?', 'quanto custa?', '🏷️'), i('quelle heure est-il ?', 'que horas são?', '🕒'), i('vous parlez portugais ?', 'o senhor fala português?', '🗣️'), i('je ne comprends pas', 'eu não entendo', '🤷'),
    ],
  },
]
