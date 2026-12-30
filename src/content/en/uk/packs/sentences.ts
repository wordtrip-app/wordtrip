import type { Tense } from '../../../types.ts'

// The sentences and definitions of the other shop packs that name something American, told again for
// the 🎡 British trip. Everyday words and dollars change by themselves (see index.ts).

/** By sense id (without "en:"): [text, answer, Portuguese, tense?]. */
export const PACK_SENTENCES: Record<string, [string, string, string, Tense?]> = {
  'recruiter:n:1': ['A ____ called me about a job in Manchester.', 'recruiter', 'Um recrutador me ligou sobre uma vaga em Manchester.', 'past simple'],
  'frequent-flyer:n:1': ['With my ____ miles, I got a free ticket to Edinburgh.', 'frequent flyer', 'Com minhas milhas de passageiro frequente, ganhei uma passagem para Edimburgo.', 'past simple'],
  'red-eye:n:1': ['I took the ____ from New York and went straight to work in London.', 'red-eye', 'Peguei o voo da madrugada de Nova York e fui direto trabalhar em Londres.', 'past simple'],
  'close-the-deal:expr:1': ['She flew to Belfast to ____ in person.', 'close the deal', 'Ela voou até Belfast para fechar o negócio pessoalmente.', 'past simple'],
  'hit-me-up:expr:1': ['If you\'re ever in Bristol, ____.', 'hit me up', 'Se um dia vier a Bristol, me chama.', 'imperative'],
  'bus-station:n:1': ['The coach to Leeds leaves from the main ____.', 'bus station', 'O ônibus para Leeds sai da rodoviária principal.', 'present simple'],
  'day-trip:n:1': ['From Bath, you can take a ____ to Stonehenge.', 'day trip', 'De Bath dá para fazer um bate-volta a Stonehenge.', 'modal verb'],
  'road-trip:n:1': ['Our ____ from Cornwall to the north of Scotland took three weeks.', 'road trip', 'Nossa viagem de carro da Cornualha ao norte da Escócia levou três semanas.', 'past simple'],
  'alibi:n:1': ['His ____ was simple: he was on a ferry to Dublin.', 'alibi', 'O álibi dele era simples: estava numa balsa para Dublin.', 'past simple'],
  'flagship-store:n:1': ['The brand\'s ____ in Oxford Street has three floors.', 'flagship store', 'A loja principal da marca na Oxford Street tem três andares.', 'present simple'],
  'big-cheese:expr:1': ['Be nice. The ____ from London is visiting today.', 'big cheese', 'Sejam simpáticos. O chefão de Londres vem hoje.', 'present continuous'],
  'judaism:n:1': ['The museum tells the story of ____ in London.', 'Judaism', 'O museu conta a história do judaísmo em Londres.', 'present simple'],
  'peanut-butter:n:1': ['My son eats ____ on toast every morning.', 'peanut butter', 'Meu filho come torrada com pasta de amendoim toda manhã.', 'present simple'],
  'pound:n:1': ['At this market, you can still buy apples by the ____.', 'pound', 'Nesta feira, ainda dá para comprar maçãs por libra.', 'modal verb'],
  'ounce:n:1': ['He ordered an eight-____ steak.', 'ounce', 'Ele pediu um bife de oito onças.', 'past simple'],
  'over-the-counter:adj:1': ['You can buy some ____ medicine at the supermarket.', 'over-the-counter', 'Dá para comprar alguns remédios sem receita no supermercado.', 'modal verb'],
  'fraud-alert:n:1': ['I got a ____ when I bought petrol in France.', 'fraud alert', 'Recebi um alerta de fraude quando abasteci na França.', 'past simple'],
  'store-directory:n:1': ['Check the ____. The bookshop must be on the second floor.', 'store directory', 'Olhe o mapa das lojas. A livraria deve estar no segundo andar.', 'imperative'],
  'stocking:n:1': ['There was chocolate in my ____ this morning!', 'stocking', 'Tinha chocolate na minha meia de Natal hoje de manhã!', 'past simple'],
  'ketchup:n:1': ['Do you want ____ on your chips?', 'ketchup', 'Você quer ketchup na batata frita?', 'present simple'],
  'air-fryer:n:1': ['We make chips in the ____ because it uses no oil.', 'air fryer', 'Fazemos batata frita na air fryer porque não usa óleo.', 'present simple'],
  'pot:n:1': ['Put a big ____ of water on the cooker for the pasta.', 'pot', 'Põe uma panela grande de água no fogão para o macarrão.', 'imperative'],
  'frying-pan:n:1': ['There\'s only room for one ____ on the motorhome cooker.', 'frying pan', 'Só cabe uma frigideira no fogão do motorhome.', 'present simple'],
  'step-up-to-the-plate:expr:1': ['When the manager fell ill, someone had to ____.', 'step up to the plate', 'Quando o gerente ficou doente, alguém teve que assumir.', 'modal verb'],
  'impulse-buy:n:1': ['The chocolate near the checkout is a classic ____.', 'impulse buy', 'O chocolate perto do caixa é uma compra por impulso clássica.', 'present simple'],
  'six-pack:n:1': ['He bought a ____ of lemonade for the party.', 'six-pack', 'Ele comprou um pacote de seis refrigerantes de limão para a festa.', 'past simple'],
  'vending-machine:n:1': ['I got some crisps from the ____ in the lobby.', 'vending machine', 'Peguei uma batatinha na máquina do saguão.', 'past simple'],
  'karma:n:1': ['He jumped the queue and then got a flat tyre. That\'s ____!', 'karma', 'Ele furou a fila e depois o pneu dele furou. É o carma!', 'past simple'],
  'snowman:n:1': ['Let\'s build a ____ in the garden!', 'snowman', 'Vamos fazer um boneco de neve no jardim!', 'imperative'],
  'civil-war:n:1': ['The king lost the English ____, and later his head.', 'Civil War', 'O rei perdeu a Guerra Civil Inglesa e, depois, a cabeça.', 'past simple'],
  'influencer:n:1': ['An ____ posted about the restaurant, and now there\'s a long queue.', 'influencer', 'Uma influenciadora postou sobre o restaurante, e agora tem uma fila enorme.', 'present simple'],
  'recycling:n:1': ['Put the bottles in the ____ bin, not in with the rubbish.', 'recycling', 'Coloque as garrafas na lixeira de recicláveis, não no lixo comum.', 'imperative'],
  'fur:n:1': ['There is dog ____ all over my black trousers!', 'fur', 'Tem pelo de cachorro na minha calça preta toda!', 'present simple'],
  'tailor:n:1': ['The trousers were too long, so the ____ fixed them.', 'tailor', 'A calça estava comprida demais, então o alfaiate ajustou.', 'past simple'],
  'dress-code:n:1': ['The club has a strict ____: no trainers.', 'dress code', 'A balada tem um código de roupa rígido: nada de tênis.', 'present simple'],
}

/** [English, Portuguese]. */
export const PACK_DEFINITIONS: Record<string, [string, string]> = {
  'jeans:n:1': ['trousers made of strong blue cotton', 'calças feitas de algodão azul resistente'],
  'shorts:n:1': ['trousers that end above the knees', 'calças que terminam acima do joelho'],
  'cab:n:1': ['another word for a taxi, like the black ones in London', 'outra palavra para táxi, como os pretos de Londres'],
  'grand:n:1': ['an informal word for a thousand pounds', 'palavra informal para mil libras'],
  'exchange-rate:n:1': ['how much of one money you get for another, like reais for pounds', 'quanto de uma moeda você recebe por outra, como reais por libras'],
}

/** Portuguese translations of the card that name dollars or the USA. */
export const PACK_TRANSLATIONS: Record<string, string> = {
  'grand:n:1': 'mil (libras), "pau"',
  'valentine-s-day:n:1': 'Dia dos Namorados (14 de fevereiro)',
}
