import { phrase, sense, senseAt } from '../../helpers.ts'
import type { Sense } from '../../types.ts'
import { x } from '../examples/helpers.ts'
import { why } from '../explanations/helpers.ts'

// The words that only the 🎡 British trip teaches: where the two countries use different words, the
// British one is a card of its own (new id), with the American word as its synonym.

const a2 = senseAt('A2')
const explained = (s: Sense, text: string): Sense => ({ ...s, explanation: why(text) })

/** By the id of the American card it stands in for. */
export const BRITISH_CARDS: Record<string, Sense> = {
  'en:rent:v:1': explained(sense('hire', 'verb', 'haɪɚ', 'haɪə', {
    n: 2,
    definition: 'to pay to use something, such as a bike or a car, for a short time',
    definitionPt: 'pagar para usar algo, como uma bicicleta ou um carro, por pouco tempo',
    translationPt: 'alugar (por pouco tempo)',
    examples: [
      x('We can ____ bikes in the centre of town.', 'hire', 'Podemos alugar bicicletas no centro da cidade.', 'm'),
      x('Many tourists ____ cars at the airport.', 'hire', 'Muitos turistas alugam carros no aeroporto.', 'p'),
      x('We ____ a boat for the day last summer.', 'hired', 'Alugamos um barco por um dia no verão passado.', 's'),
    ],
    synonyms: ['rent'], topics: ['money', 'transport'],
  }), 'Reino Unido: **hire** a car, a bike, por pouco tempo. EUA: **rent**. Para casa e apartamento, os dois usam **rent**.'),

  'en:apartment:n:1': explained(sense('flat', 'noun', 'flæt', 'flæt', {
    definition: 'a home on one floor of a bigger building',
    definitionPt: 'uma casa em um dos andares de um prédio maior',
    translationPt: 'apartamento',
    examples: [
      x('Our ____ is on the third floor.', 'flat', 'Nosso apartamento fica no terceiro andar.', 'p'),
      x('We live in a small ____.', 'flat', 'Moramos num apartamento pequeno.', 'p'),
      x('The ____ here have a sea view.', 'flats', 'Os apartamentos daqui têm vista para o mar.', 'p'),
    ],
    synonyms: ['apartment'], topics: ['home', 'places'],
  }), 'Reino Unido: **flat**. EUA: **apartment**. Também é adjetivo: **flat** é plano, e **a flat tyre** é um pneu furado.'),

  'en:elevator:n:1': explained(sense('lift', 'noun', 'lɪft', 'lɪft', {
    n: 2,
    definition: 'a machine that carries people up and down in a building',
    definitionPt: 'máquina que leva pessoas para cima e para baixo num prédio',
    translationPt: 'elevador',
    examples: [
      x('The ____ is broken today, so we use the stairs.', 'lift', 'O elevador está quebrado hoje, então usamos a escada.', 'p'),
      x('Take the ____ to the tenth floor.', 'lift', 'Pegue o elevador até o décimo andar.', 'i'),
      x('The building has four ____.', 'lifts', 'O prédio tem quatro elevadores.', 'p'),
    ],
    synonyms: ['elevator'], topics: ['places'],
  }), 'Reino Unido: **lift**. EUA: **elevator**. Dar carona a alguém também usa essa palavra: **give someone a lift**.'),

  'en:line:n:1': explained(sense('queue', 'noun', 'kjuː', 'kjuː', {
    definition: 'a number of people who stand one behind the other and wait',
    definitionPt: 'várias pessoas em pé, uma atrás da outra, esperando',
    translationPt: 'fila',
    examples: [
      x('Please join the ____.', 'queue', 'Por favor, entre na fila.', 'i'),
      x('The ____ for the boat is very long.', 'queue', 'A fila do barco está muito comprida.', 'p'),
      x('There were long ____ at the border.', 'queues', 'Tinha filas longas na fronteira.', 's'),
    ],
    synonyms: ['line'], topics: ['places', 'transport'],
  }), 'Reino Unido: **queue**. EUA: **line**. Só o **q** se fala: soa como a letra Q em inglês, "kiú".'),

  'en:sweater:n:1': explained(a2('jumper', 'noun', 'ˈdʒʌmpɚ', 'ˈdʒʌmpə', {
    definition: 'a warm piece of clothing with long sleeves that you pull over your head',
    definitionPt: 'peça de roupa quente, de manga comprida, que se veste pela cabeça',
    translationPt: 'suéter, blusa de frio',
    examples: [
      x('She is wearing a red ____.', 'jumper', 'Ela está usando um suéter vermelho.', 'c'),
      x('Take a ____: it’s cold in the evening.', 'jumper', 'Leve uma blusa de frio: faz frio à noite.', 'i'),
      x('This wool ____ is very warm.', 'jumper', 'Este suéter de lã é bem quentinho.', 'p'),
    ],
    synonyms: ['sweater'], topics: ['clothes'],
  }), 'Reino Unido: **jumper**. EUA: **sweater**. Nos EUA, **jumper** é um vestido sem mangas, usado por cima da blusa.'),

  'en:flashlight:n:1': explained(a2('torch', 'noun', 'tɔːrtʃ', 'tɔːtʃ', {
    n: 2,
    definition: 'a small electric light that you carry in your hand',
    definitionPt: 'uma luz elétrica pequena que se leva na mão',
    translationPt: 'lanterna',
    examples: [
      x('Can I borrow your ____? I can’t find my boots in the dark.', 'torch', 'Me empresta a sua lanterna? Não acho as minhas botas no escuro.', 'm'),
      x('There is a ____ in the glove box.', 'torch', 'Tem uma lanterna no porta-luvas.', 'p'),
      x('We walked back to the tent with a ____.', 'torch', 'Voltamos para a barraca com uma lanterna.', 's'),
    ],
    synonyms: ['flashlight'], topics: ['nature'],
  }), 'Reino Unido: **torch**. EUA: **flashlight**, porque lá **torch** é a tocha com fogo.'),

  'en:line-up:v:1': explained(a2('queue', 'verb', 'kjuː', 'kjuː', {
    definition: 'to stand in a line and wait for your turn',
    definitionPt: 'ficar numa fila esperando a sua vez',
    translationPt: 'fazer fila',
    examples: [
      x('People ____ quietly for the bus here.', 'queue', 'As pessoas fazem fila em silêncio para o ônibus aqui.', 'p'),
      x('We ____ for an hour to buy the tickets.', 'queued', 'Fizemos fila por uma hora para comprar os ingressos.', 's'),
      x('Please ____ behind the yellow line.', 'queue', 'Por favor, façam fila atrás da linha amarela.', 'i'),
    ],
    synonyms: ['line up'], topics: ['actions', 'transport'],
  }), 'Reino Unido: **queue** ou **queue up**. EUA: **line up**. Furar fila é **jump the queue**.'),

  'en:subway:n:1': explained(a2('underground', 'noun', 'ˈʌndɚɡraʊnd', 'ˈʌndəɡraʊnd', {
    definition: 'an electric train that runs under the streets of a city',
    definitionPt: 'um trem elétrico que anda por baixo das ruas de uma cidade',
    translationPt: 'metrô',
    examples: [
      x('In London, the ____ is the fastest way to get around.', 'underground', 'Em Londres, o metrô é o jeito mais rápido de circular.', 'p'),
      x('Let’s take the ____ to the museum.', 'underground', 'Vamos de metrô para o museu.', 'i'),
      x('The ____ was full of people going to work.', 'underground', 'O metrô estava cheio de gente indo para o trabalho.', 's'),
    ],
    synonyms: ['subway', 'metro'], topics: ['transport'],
  }), 'Reino Unido: **underground**; o de Londres tem o apelido **the Tube**. EUA: **subway**. No Reino Unido, **subway** é a passagem de pedestres por baixo da rua.'),

  'en:trash:n:1': explained(a2('rubbish', 'noun', 'ˈrʌbɪʃ', 'ˈrʌbɪʃ', {
    definition: 'things that you throw away because you do not want them',
    definitionPt: 'coisas que você joga fora porque não quer mais',
    translationPt: 'lixo',
    examples: [
      x('Please take out the ____ tonight.', 'rubbish', 'Por favor, leve o lixo para fora hoje à noite.', 'i'),
      x('Don’t throw ____ on the beach.', 'rubbish', 'Não jogue lixo na praia.', 'i'),
      x('The ____ lorry comes on Tuesdays.', 'rubbish', 'O caminhão de lixo passa às terças.', 'p'),
    ],
    synonyms: ['trash', 'garbage'], topics: ['home'],
  }), 'Reino Unido: **rubbish**. EUA: **trash** ou **garbage**. Numa conversa, **That’s rubbish!** é "Que bobagem!".'),

  'en:shrimp:n:1': explained(a2('prawn', 'noun', 'prɔːn', 'prɔːn', {
    definition: 'a small sea animal with a thin shell and ten legs, eaten as food',
    definitionPt: 'animal marinho pequeno, de casca fina e dez patas, usado como comida',
    translationPt: 'camarão',
    examples: [
      x('I will have the rice with ____.', 'prawns', 'Vou querer o arroz com camarão.', 'f'),
      x('These ____ are big and fresh.', 'prawns', 'Estes camarões são grandes e frescos.', 'p'),
      x('My son doesn’t like ____.', 'prawns', 'Meu filho não gosta de camarão.', 'p'),
    ],
    synonyms: ['shrimp'], topics: ['food', 'animals'],
  }), 'Reino Unido: **prawn**, e no prato quase sempre no plural, **prawns**. EUA: **shrimp**, que não muda no plural.'),

  'en:to-go:expr:1': explained(a2('to take away', 'expression', 'tə ˌteɪk əˈweɪ', 'tə ˌteɪk əˈweɪ', {
    definition: 'used about food or drinks that you buy in a restaurant to eat somewhere else',
    definitionPt: 'usado para comida ou bebida comprada num restaurante para comer em outro lugar',
    translationPt: 'para viagem',
    examples: [
      x('Can I have two coffees ____?', 'to take away', 'Pode me ver dois cafés para viagem?', 'm'),
      x('Is that to eat here or ____?', 'to take away', 'É para comer aqui ou para viagem?', 'p'),
      x('We ordered fish and chips ____.', 'to take away', 'Pedimos peixe com batata frita para viagem.', 's'),
    ],
    synonyms: ['to go'], topics: ['food'],
  }), 'Reino Unido: **to take away**. EUA: **to go**. O restaurante que vende assim, e a própria comida, é **a takeaway**.'),

  'en:in-line:expr:1': explained(a2('in a queue', 'expression', 'ɪn ə ˈkjuː', 'ɪn ə ˈkjuː', {
    definition: 'standing one behind the other, waiting',
    definitionPt: 'em pé um atrás do outro, esperando',
    translationPt: 'na fila, em fila',
    examples: [
      x('Ten lorries are waiting ____ to enter the port.', 'in a queue', 'Dez caminhões estão esperando na fila para entrar no porto.', 'c'),
      x('We stood ____ for an hour to get in.', 'in a queue', 'Ficamos uma hora na fila para entrar.', 's'),
      x('Please wait ____ outside the shop.', 'in a queue', 'Por favor, esperem em fila do lado de fora da loja.', 'i'),
    ],
    synonyms: ['in line'], topics: ['transport'],
  }), 'Reino Unido: **in a queue**, com o **a**. EUA: **in line**, sem ele.'),

  'en:phr:can-i-get-the-check-please': explained(phrase('Can I have the bill, please?', 'kæn aɪ hæv ðə bɪl pliːz', 'kən aɪ hæv ðə bɪl pliːz', {
    cefr: 'A2',
    definition: 'a polite way to ask to pay in a restaurant',
    definitionPt: 'Você terminou o jantar e quer pagar.',
    translationPt: 'Pode trazer a conta, por favor?',
    example: { text: 'We’re done, thank you. Can I have the ____, please?', answer: 'bill', accepted: ['check'], wrong: ['account', 'count', 'note'], pt: 'Terminamos, obrigado. Pode trazer a conta, por favor?' },
    topics: ['food', 'money'],
  }), 'Reino Unido: **the bill**. EUA: **the check**. **Can I have** é o jeito mais comum de pedir algo à mesa.'),

  'en:phr:i-m-here-on-vacation': explained(phrase('I’m here on holiday', 'aɪm hɪr ɑːn ˈhɑːlədeɪ', 'aɪm hɪə ɒn ˈhɒlɪdeɪ', {
    cefr: 'A2',
    definition: 'what you answer when an immigration officer asks why you are visiting',
    definitionPt: 'Na imigração, o oficial pergunta o motivo da sua viagem.',
    translationPt: 'Estou aqui de férias',
    example: { text: '“What’s the purpose of your visit?” “I’m here on ____.”', answer: 'holiday', accepted: ['vacation', 'business'], wrong: ['holidays', 'travel', 'tourism'], pt: '“Qual o motivo da sua visita?” “Estou aqui de férias.”' },
    topics: ['transport', 'communication'],
  }), 'Reino Unido: **on holiday**, no singular, mesmo que sejam várias semanas. EUA: **on vacation**.'),
}
