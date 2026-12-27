import type { Lesson, SchoolItem } from '../lessons.ts'

// The ten lessons of the Autoescola in the Italian course: same ids and shape as the English ones
// (`en` is the word in the language studied). They start from absolute zero and point at what a
// Brazilian gets wrong first: c and g before e and i, double letters, tu × Lei, the articles (il,
// lo, l', la) and the words that change gender (il latte, la macchina).

/** The names of the letters, for the voice and for the card. J, K, W, X and Y only appear in foreign words. */
export const ITALIAN_LETTER_SPEECH: Record<string, string> = {
  A: 'a', B: 'bi', C: 'ci', D: 'di', E: 'e', F: 'effe', G: 'gi', H: 'acca', I: 'i', J: 'i lunga', K: 'cappa', L: 'elle', M: 'emme', N: 'enne', O: 'o', P: 'pi', Q: 'cu', R: 'erre', S: 'esse',
  T: 'ti', U: 'u', V: 'vu', W: 'doppia vu', X: 'ics', Y: 'ipsilon', Z: 'zeta',
}

export const ITALIAN_LETTERS: Record<string, string> = {
  A: 'a', B: 'bi', C: 'tʃi', D: 'di', E: 'e', F: 'ˈɛffe', G: 'dʒi', H: 'ˈakka', I: 'i', J: 'i ˈlunɡa', K: 'ˈkappa', L: 'ˈɛlle', M: 'ˈɛmme', N: 'ˈɛnne', O: 'ɔ', P: 'pi', Q: 'ku', R: 'ˈɛrre', S: 'ˈɛsse',
  T: 'ti', U: 'u', V: 'vu', W: 'ˈdoppja vu', X: 'iks', Y: 'ˈipsilon', Z: 'ˈdzɛta',
}

const i = (en: string, pt: string, emoji: string): SchoolItem => ({ en, pt, emoji })

export const ITALIAN_LESSONS: Lesson[] = [
  {
    id: 'alphabet', title: 'Alfabeto', icon: '🔤',
    intro: 'O nome das letras em italiano. O alfabeto tem 21; J, K, W, X e Y só aparecem em palavras estrangeiras. Cuidado com o C ("tchi"), o G ("dji") e o H ("acca"), que nunca soa.',
    items: Object.keys(ITALIAN_LETTERS).map((l) => ({ en: l, pt: l, emoji: '🔤' })),
  },
  {
    id: 'greetings', title: 'Cumprimentos', icon: '👋',
    intro: 'Como cumprimentar, agradecer, pedir licença e se despedir. Ciao é só para quem você trata por tu; com desconhecidos, buongiorno e arrivederci.',
    items: [
      i('ciao', 'oi; tchau (com amigos)', '👋'), i('buongiorno', 'bom dia, boa tarde', '🌅'), i('buonasera', 'boa noite (ao chegar)', '🌆'), i('buonanotte', 'boa noite (ao ir dormir)', '🌙'),
      i('arrivederci', 'até logo (formal)', '🚪'), i('a presto', 'até breve', '🔜'), i('a domani', 'até amanhã', '➡️'), i('per favore', 'por favor', '🙏'),
      i('grazie', 'obrigado(a)', '😊'), i('prego', 'de nada; pois não', '🤗'), i('scusa', 'desculpa (com amigos)', '😔'), i('mi scusi', 'desculpe, com licença (formal)', '🙇'),
      i('sì', 'sim', '👍'), i('no', 'não', '👎'), i('come stai?', 'como você está?', '🙂'), i('sto bene', 'estou bem', '😄'),
      i('piacere', 'prazer em conhecer', '🤝'), i('mi chiamo…', 'eu me chamo…', '📛'), i('come ti chiami?', 'como você se chama?', '❓'), i('vengo dal Brasile', 'eu venho do Brasil', '🇧🇷'),
    ],
  },
  {
    id: 'numbers', title: 'Números', icon: '🔢',
    intro: 'De zero a vinte e as dezenas até cem. Dois pares que enganam: sei (6) e sette (7), sessanta (60) e settanta (70).',
    items: ([['zero', '0'], ['uno', '1'], ['due', '2'], ['tre', '3'], ['quattro', '4'], ['cinque', '5'], ['sei', '6'], ['sette', '7'], ['otto', '8'],
      ['nove', '9'], ['dieci', '10'], ['undici', '11'], ['dodici', '12'], ['tredici', '13'], ['quattordici', '14'], ['quindici', '15'], ['sedici', '16'], ['diciassette', '17'],
      ['diciotto', '18'], ['diciannove', '19'], ['venti', '20'], ['trenta', '30'], ['quaranta', '40'], ['cinquanta', '50'], ['sessanta', '60'], ['settanta', '70'],
      ['ottanta', '80'], ['novanta', '90'], ['cento', '100']] as const).map(([it, n]) => i(it, n, '🔢')),
  },
  {
    id: 'to-be', title: 'Pronomes, essere e avere', icon: '🧍',
    intro: 'Eu, você, ele, ela… e os dois verbos mais usados: essere (ser) e avere (ter). Como em português, o pronome pode sumir: sono, sei, ho, hai. O h de ho, hai, ha não soa.',
    items: [
      i('io', 'eu', '🙋'), i('tu', 'você, tu (com amigos)', '👉'), i('lui', 'ele', '👨'), i('lei', 'ela', '👩'), i('Lei, signora', 'a senhora (formal)', '🎩'),
      i('noi', 'nós, a gente', '🧑‍🤝‍🧑'), i('voi', 'vocês', '👥'), i('loro', 'eles, elas', '👨‍👨‍👦'),
      i('io sono', 'eu sou', '🙋'), i('tu sei', 'você é', '👉'), i('lei è', 'ela é', '👩'), i('noi siamo', 'nós somos', '🧑‍🤝‍🧑'), i('voi siete', 'vocês são', '👥'), i('loro sono', 'eles são', '👨‍👨‍👦'),
      i('io ho', 'eu tenho', '🙋'), i('tu hai', 'você tem', '👉'), i('lui ha', 'ele tem', '👨'), i('noi abbiamo', 'nós temos', '🧑‍🤝‍🧑'), i('voi avete', 'vocês têm', '👥'), i('loro hanno', 'eles têm', '👨‍👨‍👦'),
    ],
  },
  {
    id: 'colors', title: 'Cores', icon: '🎨',
    intro: 'As cores básicas. As que terminam em -o mudam (rosso, rossa); as em -e só mudam no plural (verde, verdi); blu, rosa e viola nunca mudam.',
    items: [
      i('rosso', 'vermelho', '🔴'), i('blu', 'azul', '🔵'), i('verde', 'verde', '🟢'), i('giallo', 'amarelo', '🟡'), i('nero', 'preto', '⚫'), i('bianco', 'branco', '⚪'),
      i('arancione', 'laranja', '🟠'), i('viola', 'roxo', '🟣'), i('marrone', 'marrom', '🟤'), i('rosa', 'rosa', '🩷'), i('grigio', 'cinza', '🩶'),
    ],
  },
  {
    id: 'family', title: 'Família e pessoas', icon: '👨‍👩‍👧‍👦',
    intro: 'As pessoas mais próximas de você. Cuidado: i genitori são os pais; i parenti são todos os parentes.',
    items: [
      i('la madre', 'a mãe', '👩'), i('il padre', 'o pai', '👨'), i('il fratello', 'o irmão', '👦'), i('la sorella', 'a irmã', '👧'), i('il figlio', 'o filho', '🧒'),
      i('la figlia', 'a filha', '👧'), i('il marito', 'o marido', '🤵'), i('la moglie', 'a esposa', '👰'), i('la nonna', 'a avó', '👵'), i('il nonno', 'o avô', '👴'),
      i('i genitori', 'os pais (pai e mãe)', '👪'), i("l'amico", 'o amigo', '🧑‍🤝‍🧑'), i("l'uomo", 'o homem', '👨'), i('la donna', 'a mulher', '👩'), i('il bambino', 'o menino, a criança', '👶'),
    ],
  },
  {
    id: 'home', title: 'Casa e objetos', icon: '🏠',
    intro: 'Coisas que você vê todos os dias. Aprenda cada uma já com o artigo: il é o normal, lo vem antes de z e de s + consoante, e l\' antes de vogal.',
    items: [
      i('la casa', 'a casa', '🏠'), i('la porta', 'a porta', '🚪'), i('la finestra', 'a janela', '🪟'), i('il letto', 'a cama', '🛏️'), i('il tavolo', 'a mesa', '🍽️'),
      i('la sedia', 'a cadeira', '💺'), i('il telefono', 'o telefone', '📱'), i('il libro', 'o livro', '📖'), i('la macchina', 'o carro', '🚗'), i('la chiave', 'a chave', '🔑'),
      i('lo zaino', 'a mochila', '🎒'), i('lo specchio', 'o espelho', '🪞'), i('i soldi', 'o dinheiro', '💵'), i("l'orologio", 'o relógio', '⌚'), i('le scarpe', 'os sapatos', '👟'),
    ],
  },
  {
    id: 'food', title: 'Comida e bebida', icon: '🍽️',
    intro: 'Para pedir no restaurante e no mercado. Capriche nas letras dobradas: latte, formaggio, pollo, mela com um l só.',
    items: [
      i("l'acqua", 'a água', '💧'), i('il caffè', 'o café', '☕'), i('il latte', 'o leite', '🥛'), i('il succo', 'o suco', '🧃'), i('la birra', 'a cerveja', '🍺'),
      i('il pane', 'o pão', '🍞'), i("l'uovo", 'o ovo', '🥚'), i('il riso', 'o arroz', '🍚'), i('i fagioli', 'o feijão', '🫘'), i('la carne', 'a carne', '🥩'),
      i('il pollo', 'o frango', '🍗'), i('il pesce', 'o peixe', '🐟'), i('la mela', 'a maçã', '🍎'), i('la banana', 'a banana', '🍌'), i('il formaggio', 'o queijo', '🧀'),
    ],
  },
  {
    id: 'time', title: 'Dias e meses', icon: '📅',
    intro: 'Os dias da semana (nada de "segunda-feira": lunedì!), os meses e palavras de tempo. De lunedì a venerdì, a força da voz vai no -dì.',
    items: [
      i('lunedì', 'segunda-feira', '📅'), i('martedì', 'terça-feira', '📅'), i('mercoledì', 'quarta-feira', '📅'), i('giovedì', 'quinta-feira', '📅'), i('venerdì', 'sexta-feira', '🎉'),
      i('sabato', 'sábado', '🏖️'), i('domenica', 'domingo', '☀️'), i('gennaio', 'janeiro', '🗓️'), i('febbraio', 'fevereiro', '🗓️'), i('marzo', 'março', '🗓️'), i('aprile', 'abril', '🗓️'),
      i('maggio', 'maio', '🗓️'), i('giugno', 'junho', '🗓️'), i('luglio', 'julho', '🗓️'), i('agosto', 'agosto', '🗓️'), i('settembre', 'setembro', '🗓️'), i('ottobre', 'outubro', '🗓️'),
      i('novembre', 'novembro', '🗓️'), i('dicembre', 'dezembro', '🎄'), i('oggi', 'hoje', '📍'), i('domani', 'amanhã', '➡️'), i('ieri', 'ontem', '⬅️'),
    ],
  },
  {
    id: 'questions', title: 'Perguntas básicas', icon: '❓',
    intro: 'As palavras para fazer perguntas. Não precisa mudar a ordem da frase: basta subir a voz no fim (Parli portoghese?).',
    items: [
      i('che cosa?', 'o quê?', '❓'), i('dove?', 'onde?', '📍'), i('chi?', 'quem?', '🧑'), i('quando?', 'quando?', '⏰'), i('perché?', 'por quê?', '🤔'), i('come?', 'como?', '🛠️'),
      i('quanto?', 'quanto?', '💲'), i('quale?', 'qual?', '🔀'), i("che cos'è?", 'o que é isto?', '🔎'), i("dov'è il bagno?", 'onde fica o banheiro?', '🚻'),
      i('quanto costa?', 'quanto custa?', '🏷️'), i('che ore sono?', 'que horas são?', '🕒'), i('parla portoghese?', 'o senhor fala português?', '🗣️'), i('non capisco', 'eu não entendo', '🤷'),
    ],
  },
]
