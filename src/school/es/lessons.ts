import type { Lesson, SchoolItem } from '../lessons.ts'

// The ten lessons of the Autoescola in the Spanish course: same ids and shape as the English ones
// (`en` is the word in the language studied). They point at what a Brazilian gets wrong first:
// false friends (rojo, apellido, vaso), genders that change (la leche) and ser × estar.

/** The names of the letters: [Latin America, Spain], or one for both. */
export const LETTER_NAMES: Record<string, [string, string?]> = {
  A: ['a'], B: ['be'], C: ['ce'], D: ['de'], E: ['e'], F: ['efe'], G: ['ge'], H: ['hache'], I: ['i'], J: ['jota'], K: ['ka'], L: ['ele'], M: ['eme'],
  N: ['ene'], Ñ: ['eñe'], O: ['o'], P: ['pe'], Q: ['cu'], R: ['erre'], S: ['ese'], T: ['te'], U: ['u'], V: ['ve corta', 'uve'], W: ['doble ve', 'uve doble'],
  X: ['equis'], Y: ['ye'], Z: ['zeta'],
}

const i = (en: string, pt: string, emoji: string): SchoolItem => ({ en, pt, emoji })

export const SPANISH_LESSONS: Lesson[] = [
  {
    id: 'alphabet', title: 'Alfabeto', icon: '🔤',
    intro: 'O nome das 27 letras em espanhol, com o ñ, para soletrar seu nome e entender quando alguém soletra.',
    items: Object.keys(LETTER_NAMES).map((l) => ({ en: l, pt: l, emoji: '🔤' })),
  },
  {
    id: 'greetings', title: 'Cumprimentos', icon: '👋',
    intro: 'Como cumprimentar, agradecer, pedir licença e se despedir.',
    items: [
      i('hola', 'oi, olá', '👋'), i('buenos días', 'bom dia', '🌅'), i('buenas tardes', 'boa tarde', '🌤️'), i('buenas noches', 'boa noite', '🌙'),
      i('adiós', 'adeus, tchau', '🚪'), i('hasta luego', 'até logo', '🔜'), i('hasta mañana', 'até amanhã', '➡️'), i('por favor', 'por favor', '🙏'),
      i('gracias', 'obrigado(a)', '😊'), i('de nada', 'de nada', '🤗'), i('perdón', 'desculpe', '😔'), i('con permiso', 'com licença (para passar)', '🙇'),
      i('sí', 'sim', '👍'), i('no', 'não', '👎'), i('¿cómo estás?', 'como você está?', '🙂'), i('muy bien', 'muito bem', '😄'),
      i('mucho gusto', 'muito prazer', '🤝'), i('me llamo…', 'eu me chamo…', '📛'), i('¿cómo te llamas?', 'como você se chama?', '❓'), i('soy de Brasil', 'sou do Brasil', '🇧🇷'),
    ],
  },
  {
    id: 'numbers', title: 'Números', icon: '🔢',
    intro: 'De zero a vinte e as dezenas até cem.',
    items: ([['cero', '0'], ['uno', '1'], ['dos', '2'], ['tres', '3'], ['cuatro', '4'], ['cinco', '5'], ['seis', '6'], ['siete', '7'], ['ocho', '8'],
      ['nueve', '9'], ['diez', '10'], ['once', '11'], ['doce', '12'], ['trece', '13'], ['catorce', '14'], ['quince', '15'], ['dieciséis', '16'], ['diecisiete', '17'],
      ['dieciocho', '18'], ['diecinueve', '19'], ['veinte', '20'], ['treinta', '30'], ['cuarenta', '40'], ['cincuenta', '50'], ['sesenta', '60'], ['setenta', '70'],
      ['ochenta', '80'], ['noventa', '90'], ['cien', '100']] as const).map(([es, n]) => i(es, n, '🔢')),
  },
  {
    id: 'to-be', title: 'Pronomes, ser e estar', icon: '🧍',
    intro: 'Eu, você, ele, ela… e os dois verbos que já existem em português: ser (o que é) e estar (como ou onde está).',
    items: [
      i('yo', 'eu', '🙋'), i('tú', 'você, tu', '👉'), i('usted', 'o senhor, a senhora', '🎩'), i('él', 'ele', '👨'), i('ella', 'ela', '👩'),
      i('nosotros', 'nós', '👫'), i('ustedes', 'vocês', '👥'), i('ellos', 'eles', '👨‍👩‍👧'), i('yo soy', 'eu sou', '🙋'), i('tú eres', 'você é', '👉'),
      i('él es', 'ele é', '👨'), i('nosotros somos', 'nós somos', '👫'), i('ellos son', 'eles são', '👨‍👩‍👧'), i('yo estoy', 'eu estou', '📍'), i('tú estás', 'você está', '👉'),
      i('ella está', 'ela está', '👩'), i('nosotros estamos', 'nós estamos', '👫'), i('ellos están', 'eles estão', '👨‍👩‍👧'),
    ],
  },
  {
    id: 'colors', title: 'Cores', icon: '🎨',
    intro: 'As cores básicas. Cuidado com rojo, que é vermelho, e com morado, que é roxo.',
    items: [
      i('rojo', 'vermelho', '🔴'), i('azul', 'azul', '🔵'), i('verde', 'verde', '🟢'), i('amarillo', 'amarelo', '🟡'), i('negro', 'preto', '⚫'), i('blanco', 'branco', '⚪'),
      i('naranja', 'laranja', '🟠'), i('morado', 'roxo', '🟣'), i('marrón', 'marrom', '🟤'), i('rosa', 'rosa', '🩷'), i('gris', 'cinza', '🩶'),
    ],
  },
  {
    id: 'family', title: 'Família e pessoas', icon: '👨‍👩‍👧‍👦',
    intro: 'As pessoas mais próximas de você.',
    items: [
      i('la madre', 'a mãe', '👩'), i('el padre', 'o pai', '👨'), i('el hermano', 'o irmão', '👦'), i('la hermana', 'a irmã', '👧'), i('el hijo', 'o filho', '🧒'),
      i('la hija', 'a filha', '👧'), i('el esposo', 'o marido', '🤵'), i('la esposa', 'a esposa', '👰'), i('la abuela', 'a avó', '👵'), i('el abuelo', 'o avô', '👴'),
      i('el bebé', 'o bebê', '👶'), i('el amigo', 'o amigo', '🧑‍🤝‍🧑'), i('el hombre', 'o homem', '👨'), i('la mujer', 'a mulher', '👩'), i('el niño', 'o menino, a criança', '🧒'),
    ],
  },
  {
    id: 'home', title: 'Casa e objetos', icon: '🏠',
    intro: 'Coisas que você vê todos os dias.',
    items: [
      i('la casa', 'a casa', '🏠'), i('la puerta', 'a porta', '🚪'), i('la ventana', 'a janela', '🪟'), i('la cama', 'a cama', '🛏️'), i('la mesa', 'a mesa', '🍽️'),
      i('la silla', 'a cadeira', '💺'), i('el teléfono', 'o telefone', '📱'), i('el libro', 'o livro', '📖'), i('el auto', 'o carro', '🚗'), i('la llave', 'a chave', '🔑'),
      i('la bolsa', 'a sacola, a bolsa', '👜'), i('la computadora', 'o computador', '💻'), i('el dinero', 'o dinheiro', '💵'), i('el reloj', 'o relógio', '🕰️'), i('los zapatos', 'os sapatos', '👟'),
    ],
  },
  {
    id: 'food', title: 'Comida e bebida', icon: '🍽️',
    intro: 'Para pedir no restaurante e no mercado. Repare nos gêneros que mudam: la leche.',
    items: [
      i('el agua', 'a água', '💧'), i('el café', 'o café', '☕'), i('la leche', 'o leite', '🥛'), i('el jugo', 'o suco', '🧃'), i('la cerveza', 'a cerveja', '🍺'),
      i('el pan', 'o pão', '🍞'), i('el huevo', 'o ovo', '🥚'), i('el arroz', 'o arroz', '🍚'), i('los frijoles', 'o feijão', '🫘'), i('la carne', 'a carne', '🥩'),
      i('el pollo', 'o frango', '🍗'), i('el pescado', 'o peixe (no prato)', '🐟'), i('la manzana', 'a maçã', '🍎'), i('el plátano', 'a banana', '🍌'), i('el queso', 'o queijo', '🧀'),
    ],
  },
  {
    id: 'time', title: 'Dias e meses', icon: '📅',
    intro: 'Os dias da semana (nada de "segunda-feira": lunes!), os meses e palavras de tempo.',
    items: [
      i('lunes', 'segunda-feira', '📅'), i('martes', 'terça-feira', '📅'), i('miércoles', 'quarta-feira', '📅'), i('jueves', 'quinta-feira', '📅'), i('viernes', 'sexta-feira', '🎉'),
      i('sábado', 'sábado', '🏖️'), i('domingo', 'domingo', '☀️'), i('enero', 'janeiro', '🗓️'), i('febrero', 'fevereiro', '🗓️'), i('marzo', 'março', '🗓️'), i('abril', 'abril', '🗓️'),
      i('mayo', 'maio', '🗓️'), i('junio', 'junho', '🗓️'), i('julio', 'julho', '🗓️'), i('agosto', 'agosto', '🗓️'), i('septiembre', 'setembro', '🗓️'), i('octubre', 'outubro', '🗓️'),
      i('noviembre', 'novembro', '🗓️'), i('diciembre', 'dezembro', '🎄'), i('hoy', 'hoje', '📍'), i('mañana', 'amanhã', '➡️'), i('ayer', 'ontem', '⬅️'),
    ],
  },
  {
    id: 'questions', title: 'Perguntas básicas', icon: '❓',
    intro: 'As palavras para fazer perguntas. Por escrito, a pergunta abre com ¿ e a palavra leva acento.',
    items: [
      i('¿qué?', 'o quê?', '❓'), i('¿dónde?', 'onde?', '📍'), i('¿quién?', 'quem?', '🧑'), i('¿cuándo?', 'quando?', '⏰'), i('¿por qué?', 'por quê?', '🤔'), i('¿cómo?', 'como?', '🛠️'),
      i('¿cuánto?', 'quanto?', '💲'), i('¿cuántos?', 'quantos?', '🔢'), i('¿cuál?', 'qual?', '🔀'), i('¿dónde está el baño?', 'onde fica o banheiro?', '🚻'),
      i('¿cuánto cuesta?', 'quanto custa?', '🏷️'), i('¿qué hora es?', 'que horas são?', '🕒'), i('¿hablas portugués?', 'você fala português?', '🗣️'), i('no entiendo', 'eu não entendo', '🤷'),
    ],
  },
]
