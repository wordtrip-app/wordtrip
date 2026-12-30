import { phase51 } from '../../phases/51-anchorage.ts'
import { senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Shetland (B2): the words of Anchorage, told here.

const card = senseAt('B2')

export const shetland: Stop = {
  from: phase51,
  arrival: 'As ilhas mais ao norte do Reino Unido têm mais ovelhas que gente, pôneis do tamanho de um cachorro grande e, no fim de janeiro, uma multidão de vikings com tochas. O vocabulário de hoje é de avião pequeno, conta errada e reclamação.',
  words: {
    'en:deductible:n:1': explained(card('excess', 'noun', 'ɪkˈsɛs', 'ɪkˈses', {
      definition: 'the part of the cost that you pay before the insurance pays the rest',
      definitionPt: 'parte do custo que você paga antes de o seguro pagar o resto',
      translationPt: 'franquia (do seguro)',
      examples: [
        x('The ____ on this hire car is one thousand pounds.', 'excess', 'A franquia deste carro alugado é de mil libras.', 'p'),
        x('I paid the ____, and the insurance paid the rest.', 'excess', 'Paguei a franquia, e o seguro pagou o resto.', 's'),
        x('With full cover, there is no ____.', 'excess', 'Com cobertura total, não há franquia.', 'p'),
      ],
      synonyms: ['deductible'], topics: ['money', 'transport'],
    }), 'Reino Unido: **excess**. EUA: **deductible**. A mesma palavra também quer dizer “excesso”.'),
    'en:windshield:n:1': explained(card('bonnet', 'noun', 'ˈbɑnət', 'ˈbɒnɪt', {
      definition: 'the metal part that covers the engine at the front of a car',
      definitionPt: 'parte de metal que cobre o motor na frente do carro',
      translationPt: 'capô',
      examples: [
        x('A stone from a lorry hit the ____.', 'bonnet', 'Uma pedra de um caminhão bateu no capô.', 's'),
        x('The ____ is covered in ice every morning.', 'bonnet', 'O capô fica coberto de gelo toda manhã.', 'p'),
        x('Open the ____ and check the oil.', 'bonnet', 'Abra o capô e confira o óleo.', 'i'),
      ],
      synonyms: ['hood'], topics: ['transport'],
    }), 'Reino Unido: **bonnet**. EUA: **hood**. Antigamente, *bonnet* era um chapéu amarrado no queixo.'),
    'en:sled:n:1': explained(card('sledge', 'noun', 'slɛdʒ', 'sledʒ', {
      definition: 'a vehicle that moves over snow, pulled by dogs or horses',
      definitionPt: 'veículo que desliza na neve, puxado por cães ou cavalos',
      translationPt: 'trenó',
      examples: [
        x('Sixteen dogs pull each ____ in the big race.', 'sledge', 'Dezesseis cães puxam cada trenó na grande corrida.', 'p'),
        x('I fell off the ____ on the first curve.', 'sledge', 'Caí do trenó na primeira curva.', 's'),
        x('Hold on to the ____ with both hands!', 'sledge', 'Segure-se no trenó com as duas mãos!', 'i'),
      ],
      synonyms: ['sled'], topics: ['transport', 'sports'],
    }), 'Reino Unido: **sledge**. EUA: **sled**. O trenó do Papai Noel é **sleigh** nos dois.'),
    'en:homesteader:n:1': explained(card('crofter', 'noun', 'ˈkrɔftɚ', 'ˈkrɒftə', {
      definition: 'a person who has a small farm in Scotland',
      definitionPt: 'pessoa que tem uma fazendinha na Escócia',
      translationPt: 'pequeno agricultor',
      examples: [
        x('The first ____ built their houses with their own hands.', 'crofters', 'Os primeiros agricultores construíram as casas com as próprias mãos.', 's'),
        x('This farm still belongs to the family of a ____ from 1935.', 'crofter', 'Esta fazenda ainda pertence à família de um agricultor de 1935.', 'p'),
        x('Life was hard for a ____ in the long island winter.', 'crofter', 'A vida era dura para um agricultor no longo inverno da ilha.', 's'),
      ],
      synonyms: [], topics: ['work', 'people'],
    }), 'Palavra escocesa: **crofter** trabalha num **croft**, um pedaço pequeno de terra. Nos EUA, quem ganhava terra para plantar era o **homesteader**.'),
  },
  sentences: {
    'relocate:v:1': { 0: ['My cousin ____ to Shetland for a job in the oil industry.', 'relocated', 'O meu primo se mudou para as Shetland por um emprego na indústria do petróleo.'] },
    'commemorate:v:1': { 0: ['This stone ____ the fishermen who died in the storm of 1881.', 'commemorates', 'Esta pedra homenageia os pescadores que morreram na tempestade de 1881.'], 2: ['A new statue will ____ the first island pilots.', 'commemorate', 'Uma estátua nova vai homenagear os primeiros pilotos das ilhas.'] },
    'mush:v:1': { 0: ['In Alaska, teams ____ more than 1,500 kilometres every March.', 'mush', 'No Alasca, as equipes conduzem trenós por mais de 1.500 quilômetros todo mês de março.'] },
    'outnumber:v:1': { 0: ['In Shetland, sheep ____ people.', 'outnumber', 'Nas Shetland, há mais ovelhas do que gente.'], 2: ['Here, boats ____ cars in some villages.', 'outnumber', 'Aqui, há mais barcos do que carros em algumas vilas.'] },
    'floatplane:n:1': { 0: ['In Canada, a ____ can take you to a lake with no roads.', 'floatplane', 'No Canadá, um hidroavião pode levar você a um lago sem estradas.'] },
    'layover:n:1': { 0: ['We have a six-hour ____ in Aberdeen.', 'layover', 'Temos uma escala de seis horas em Aberdeen.'], 2: ['Many small planes make a ____ here.', 'layover', 'Muitos aviões pequenos fazem escala aqui.'] },
    'musher:n:1': { 0: ['The ____ talks to every dog by name.', 'musher', 'O condutor do trenó fala com cada cão pelo nome.'] },
    'daylight:n:1': { 0: ['In June, Shetland has almost nineteen hours of ____.', 'daylight', 'Em junho, as Shetland têm quase dezenove horas de luz do dia.'], 2: ['In December, there are only about six hours of ____.', 'daylight', 'Em dezembro, há só umas seis horas de luz do dia.'] },
    'solstice:n:1': { 0: ['On the summer ____, people play golf at midnight.', 'solstice', 'No solstício de verão, as pessoas jogam golfe à meia-noite.'] },
    'pipeline:n:1': { 0: ['The ____ carries oil from the North Sea to the island.', 'pipeline', 'O oleoduto leva petróleo do mar do Norte até a ilha.'] },
    'tremor:n:1': { 1: ['Iceland has thousands of tiny ____ every year.', 'tremors', 'A Islândia tem milhares de pequenos tremores todo ano.'] },
    'surcharge:n:1': { 0: ['There’s a fifty-pound ____ for drivers under twenty-five.', 'surcharge', 'Há uma sobretaxa de cinquenta libras para motoristas com menos de vinte e cinco anos.'] },
    'itinerary:n:1': { 0: ['Our ____ includes Orkney, Fair Isle and Aberdeen.', 'itinerary', 'O nosso roteiro inclui Orkney, Fair Isle e Aberdeen.'] },
    'artifact:n:1': { 0: ['The museum has ____ made from whale bone and silver.', 'artefacts', 'O museu tem artefatos feitos de osso de baleia e prata.'] },
    'dent:n:1': { 1: ['A pony kicked the car and left a big ____!', 'dent', 'Um pônei deu um coice no carro e deixou um amassado enorme!'] },
    'runway:n:1': { 0: ['Our plane is waiting on the ____ because of the wind.', 'runway', 'O nosso avião está esperando na pista por causa do vento.'], 1: ['At the south of the island, the ____ crosses the main road.', 'runway', 'No sul da ilha, a pista cruza a estrada principal.'] },
    'turbulence:n:1': { 0: ['The small plane hit some ____ over the sea.', 'turbulence', 'O aviãozinho pegou turbulência sobre o mar.'] },
    'resilient:adj:1': { 0: ['Islanders are ____: storms, dark winters, nothing stops them.', 'resilient', 'Os ilhéus são resistentes: tempestades, invernos escuros, nada os detém.'], 1: ['The village was ____ and rebuilt everything after the storm.', 'resilient', 'A vila foi resistente e reconstruiu tudo depois da tempestade.'], 2: ['Shetland ponies are incredibly ____ in the cold.', 'resilient', 'Os pôneis de Shetland são incrivelmente resistentes ao frio.'] },
    'indigenous:adj:1': { 0: ['Australia has hundreds of ____ languages.', 'indigenous', 'A Austrália tem centenas de línguas indígenas.'] },
    'unpredictable:adj:1': { 0: ['The weather in Shetland is completely ____.', 'unpredictable', 'O tempo nas Shetland é totalmente imprevisível.'], 1: ['Ponies look calm, but they are ____.', 'unpredictable', 'Os pôneis parecem calmos, mas são imprevisíveis.'] },
    'tremendous:adj:1': { 0: ['The storm of 1881 had ____ power.', 'tremendous', 'A tempestade de 1881 teve uma força tremenda.'] },
    'unreasonable:adj:1': { 0: ['Three hundred pounds for a tiny scratch is ____.', 'unreasonable', 'Trezentos libras por um arranhãozinho é um absurdo.'] },
    'airborne:adj:1': { 0: ['In thirty seconds, we were ____.', 'airborne', 'Em trinta segundos, já estávamos no ar.'] },
    'sparsely:adv:1': { 0: ['The north of the island is beautiful but ____ populated.', 'sparsely', 'O norte da ilha é lindo, mas pouco povoado.'] },
    'roughly:adv:1': { 0: ['____ a third of the islanders live in Lerwick.', 'Roughly', 'Cerca de um terço dos ilhéus mora em Lerwick.'], 1: ['The repair cost ____ two hundred pounds.', 'roughly', 'O conserto custou mais ou menos duzentas libras.'] },
    'allegedly:adv:1': { 2: ['The pony ____ walked into the hospital and ate the plants!', 'allegedly', 'Dizem que o pônei entrou no hospital e comeu as plantas!'] },
  },
  phrases: {
    'that-s-a-rip-off': ['Esse preço é alto demais; estão te enganando.', 'Twenty pounds for a coffee? That’s a ____!', 'Vinte libras por um café? Isso é um roubo!'],
    'meet-me-halfway': ['Vamos os dois ceder um pouco para chegar a um acordo.', 'I won’t pay three hundred pounds. Can you meet me ____?', 'Não vou pagar trezentas libras. Podemos chegar a um meio-termo?'],
    'take-it-or-leave-it': ['Esta é a minha oferta final, e não vou mudar.', 'One hundred pounds, no more. Take it or ____ it.', 'Cem libras, nem um a mais. É pegar ou largar.'],
    'cut-corners': ['Fazer algo malfeito ou barato para economizar tempo ou dinheiro.', 'A good island pilot never cuts ____ on safety.', 'Um bom piloto de ilha nunca economiza na segurança.'],
    'the-land-of-the-midnight-sun': ['Lugar tão ao norte que, no verão, o sol continua no céu tarde da noite.', 'In June, the north of Norway is the land of the ____ sun.', 'Em junho, o norte da Noruega é a terra do sol da meia-noite.'],
  },
  talks: {
    'anchorage-floatplane': {
      with: 'Nina, a piloto da ilha',
      scene: ['An island pilot is taking you in her tiny plane from the main island of Shetland to a farm, where a friend trains dogs for races on the beach.', 'Uma piloto leva você no aviãozinho dela, da ilha principal das Shetland até uma fazenda onde um amigo treina cães para corridas na praia.'],
      title: ['A tiny plane to the dog farm', 'Voo num aviãozinho até uma fazenda de cães de corrida: medo, turbulência e huskies'],
      0: ['Welcome aboard! Eight seats, and one of them is mine. Have you ever flown in a small plane?', 'Boas-vindas a bordo! São oito lugares, e um é meu. Já voou num avião pequeno?'],
      1: ['Never. I read that in Canada, a ____ can take you to a lake with no roads. This one has wheels, right?', 'Nunca. Li que, no Canadá, um hidroavião pode levar você a um lago sem estradas. Este tem rodas, né?'],
      2: ['Yes, wheels. Did you see our old planes?', 'Tem, sim. Você viu os nossos aviões antigos?'],
      3: ['Yes, yesterday the pilot showed us the old planes in the ____.', 'Vi, ontem o piloto nos mostrou os aviões antigos no hangar.'],
      7: ['Wow! In thirty seconds, we were ____!', 'Nossa! Em trinta segundos, já estávamos no ar!'],
      8: ['Hold on, it may get bumpy over the water.', 'Segure firme, pode balançar um pouco sobre a água.'],
      9: ['Whoa! The small plane hit some ____ over the sea!', 'Opa! O aviãozinho pegou turbulência sobre o mar!'],
      11: ['Almost nothing. The north of the island is beautiful but ____ populated.', 'Quase nada. O norte da ilha é lindo, mas pouco povoado.'],
      12: ['Here we are, next to the beach! Meet Tom; he trains the dogs.', 'Chegamos, do lado da praia! Este é o Tom; ele treina os cães.'],
      17: ['Yes: hold on to the ____ with both hands! And it has wheels!', 'Sim: segurar-se no trenó com as duas mãos! E ele tem rodas!', 'sledge', ['itinerary', 'invoice', 'hangar']],
      19: ['Of course! In Alaska, teams ____ more than 1,500 kilometres every March.', 'Claro! No Alasca, as equipes conduzem trenós por mais de 1.500 quilômetros todo mês de março.'],
    },
    boss0: {
      scene: ['It’s four in the afternoon. You return your hire car at the airport in Shetland. Magnus, the manager, is already dressed as a Viking for the festival, and he hands you a bill twice as big as the price you booked.', 'São quatro da tarde. Você devolve o carro alugado no aeroporto das Shetland. O Magnus, o gerente, já está vestido de viking para o festival e entrega uma conta com o dobro do preço que você reservou.'],
      0: ['ARRRGH! Welcome, traveller! Here is your bill. Five hundred and eighty pounds.', 'ARRRGH! Boas-vindas, viajante! Aqui está a sua conta. Quinhentas e oitenta libras.'],
      4: ['A Viking charges for every mark. Rules are rules.', 'Um viking cobra por cada marca. Regras são regras.'],
      7: ['Come on. Three hundred pounds for a tiny scratch is ____.', 'Ah, por favor. Trezentos libras por um arranhãozinho é um absurdo.'],
      10: ['And there is also a hole in the bonnet!', 'E tem também um buraco no capô!'],
      11: ['That part is true. A stone from a lorry hit the ____ on the main road.', 'Essa parte é verdade. Uma pedra de um caminhão bateu no capô na estrada principal.', 'bonnet', ['invoice', 'hangar', 'solstice']],
      13: ['Wait, and you say the ____ on this hire car is one thousand pounds?', 'Espere, e você diz que a franquia deste carro alugado é de mil libras?', 'excess', ['tremor', 'runway', 'daylight']],
      14: ['Correct. Also, there’s a forty-pound fee for using the airport location.', 'Correto. Além disso, há uma taxa de quarenta libras por usar a loja do aeroporto.'],
      16: ['I don’t make the prices. I only burn the ships.', 'Eu não faço os preços. Só queimo os barcos.'],
      18: ['(He takes off his helmet.) I am the manager. Look, what do you suggest?', '(Ele tira o capacete.) O gerente sou eu. Olhe, o que você sugere?'],
      19: ['I won’t pay three hundred pounds. Can you meet me ____? I pay for the bonnet, you forget the door.', 'Não vou pagar trezentas libras. Dá para chegarmos a um meio-termo? Eu pago o capô, você esquece a porta.'],
      20: ['Hmm. I can forget the door if you pay for the bonnet and the airport fee.', 'Hum. Posso esquecer a porta se você pagar o capô e a taxa do aeroporto.'],
      22: ['All right, all right. No late fee. And you come to the festival tonight. Deal?', 'Está bem, está bem. Sem taxa de atraso. E você vem ao festival hoje à noite. Fechado?'],
      23: ['I pay for the bonnet, you cancel the door and the late fee, and I get a torch? Fair ____. Deal!', 'Eu pago o capô, você cancela a porta e a taxa de atraso, e eu ganho uma tocha? É justo. Fechado!'],
    },
    boss1: {
      scene: ['The day after the festival, Magnus is at the airport gate, very tired. He announces that your flight to Aberdeen is full. You and your family have no seats.', 'No dia seguinte ao festival, o Magnus está no portão do aeroporto, com muito sono. Ele anuncia que o seu voo para Aberdeen está lotado. Você e a sua família ficaram sem lugar.'],
      0: ['I’m sorry, there are no more seats on this flight. And please, speak quietly. The festival ended at eight this morning.', 'Sinto muito, não há mais lugares neste voo. E, por favor, fale baixo. O festival acabou às oito da manhã.'],
      3: ['But this changes everything. Our ____ includes Orkney, Fair Isle and Aberdeen.', 'Mas isso muda tudo. O nosso roteiro inclui Orkney, Fair Isle e Aberdeen.'],
      6: ['We can offer a voucher for two hundred pounds.', 'Podemos oferecer um vale de duzentas libras.'],
      9: ['We have a six-hour ____ in Aberdeen already, and the kids are exhausted.', 'Já temos uma escala de seis horas em Aberdeen, e as crianças estão exaustas.'],
      10: ['Everybody is tired. I was a Viking for sixteen hours.', 'Todo mundo está cansado. Fui viking por dezesseis horas.'],
      16: ['Fine. Hotel, dinner, and three hundred pounds each. And our bags stay on the plane.', 'Tá bem. Hotel, jantar e trezentas libras para cada um. E as malas ficam no avião.'],
    },
  },
}
