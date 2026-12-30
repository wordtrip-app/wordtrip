import { phase70 } from '../../phases/70-cape-cod.ts'
import { phrase } from '../../../helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// St Ives (B2): the words of Cape Cod, told here.

export const stIves: Stop = {
  from: phase70,
  arrival: 'Areia clara, barcos coloridos e gaivotas ladras de comida. St Ives fica na ponta da Inglaterra, onde a terra acaba e começa o vocabulário do mar: pesca, tempestades e faróis.',
  words: {
    'en:phr:happy-as-a-clam': explained(phrase('Happy as Larry', 'ˈhæpi əz ˈlæri', 'ˈhæpi əz ˈlæri', {
      cefr: 'B2', topics: ['feelings'],
      definition: 'very happy and with nothing to worry about',
      definitionPt: 'muito feliz e sem nenhuma preocupação',
      translationPt: 'feliz da vida',
      example: { text: 'With a plate of fish and chips, my dad is happy as ____.', answer: 'Larry', wrong: ['Harry', 'Barry', 'Garry'], pt: 'Com um prato de peixe com batata frita, o meu pai fica feliz da vida.' },
    }), 'Reino Unido: **happy as Larry**. EUA: **happy as a clam**. Ninguém sabe ao certo quem foi o Larry.'),
  },
  sentences: {
    'overfish:v:1': { 0: ['Big boats ____ the mackerel until almost none were left.', 'overfished', 'Os barcos grandes pescaram cavala demais, até quase não sobrar nenhuma.'] },
    'harpoon:v:1': { 1: ['Today, nobody ____ whales here.', 'harpoons', 'Hoje, ninguém arpoa baleias aqui.'] },
    'flood:v:1': { 0: ['In America, farmers ____ the fields to pick the cranberries.', 'flood', 'Nos Estados Unidos, os agricultores inundam os campos para colher os cranberries.'] },
    'rake:v:1': { 0: ['At low tide, we ____ cockles from the sand.', 'raked', 'Na maré baixa, tiramos berbigões da areia com o ancinho.'] },
    'scallop:n:1': { 0: ['I ordered fried ____ with chips.', 'scallops', 'Pedi vieiras fritas com batata frita.'] },
    'plankton:n:1': { 1: ['Huge sharks come here in summer because of the ____.', 'plankton', 'Tubarões enormes vêm para cá no verão por causa do plâncton.'] },
    'marsh:n:1': { 0: ['We walked on a wooden path across the salt ____.', 'marsh', 'Andamos por um caminho de madeira pelo pântano salgado.'] },
    'bog:n:1': { 0: ['The path across the moor goes around the ____.', 'bog', 'O caminho pela charneca contorna o brejo.'], 2: ['A sheep got stuck in the ____ near the old mine.', 'bog', 'Uma ovelha ficou presa no brejo perto da mina antiga.'] },
    'cranberry:n:1': { 0: ['____ float, so farmers pick them from the water.', 'Cranberries', 'Os cranberries boiam, então os agricultores os colhem da água.'], 2: ['We eat ____ sauce with turkey at Christmas.', 'cranberry', 'Comemos molho de cranberry com peru no Natal.'] },
    'harvest:n:1': { 0: ['The apple ____ starts in September.', 'harvest', 'A colheita da maçã começa em setembro.'] },
    'sandbar:n:1': { 0: ['Many ships sank on the ____ near the bay.', 'sandbars', 'Muitos navios afundaram nos bancos de areia perto da baía.'] },
    'riptide:n:1': { 1: ['The red flag means there’s a ____ today.', 'riptide', 'A bandeira vermelha quer dizer que hoje tem correnteza de retorno.'] },
    'offshore:adj:1': { 0: ['An ____ wind farm makes power for thousands of homes.', 'offshore', 'Um parque eólico no mar produz energia para milhares de casas.'] },
    'migratory:adj:1': { 2: ['The ____ route of the whales passes near the coast.', 'migratory', 'A rota migratória das baleias passa perto da costa.'] },
    'dwindling:adj:1': { 0: ['Fishermen worry about the ____ number of mackerel.', 'dwindling', 'Os pescadores se preocupam com o número cada vez menor de cavalas.'] },
    'abundant:adj:1': { 0: ['Pilchards were so ____ that boys shouted from the cliffs.', 'abundant', 'As sardinhas eram tão abundantes que os meninos gritavam do alto dos penhascos.'], 2: ['The coast has ____ wildlife.', 'abundant', 'O litoral tem vida selvagem abundante.'] },
    'scarce:adj:1': { 0: ['Today, mackerel is ____, and the fish is expensive.', 'scarce', 'Hoje, a cavala é escassa, e o peixe é caro.'] },
    'seasonally:adv:1': { 0: ['Most restaurants here open ____, from April to October.', 'seasonally', 'A maioria dos restaurantes daqui abre na temporada, de abril a outubro.'] },
    'abundantly:adv:1': { 0: ['Wild blackberries grow ____ near the cliffs.', 'abundantly', 'As amoras silvestres crescem em abundância perto dos penhascos.'] },
  },
  phrases: {

  },
  talks: {
    'cape-cod-whale-watching-trip': {
      with: 'Morwenna, uma bióloga no barco de passeio',
      scene: ['You join a wildlife boat trip in the bay. A marine biologist explains everything on the way.', 'Você entra num barco de passeio para ver animais na baía. Uma bióloga marinha explica tudo no caminho.'],
      title: ['A wildlife boat trip', 'Com uma bióloga num barco de passeio: gaivotas, boias, plâncton, o jato de uma jubarte, uma baleia presa em cordas e um chapéu que voou para o mar'],
      2: ['Ha! Welcome to St Ives. Look at the harbour as we leave.', 'Ha! Bem-vindo a St Ives. Olhe para o porto enquanto saímos.'],
      4: ['Each buoy marks a lobster pot on the bottom.', 'Cada boia marca uma armadilha de lagosta no fundo.'],
      6: ['Look, a basking shark! It’s bigger than a car. Why do they come here? Any idea?', 'Olhe, um tubarão-frade! É maior que um carro. Por que eles vêm para cá? Tem ideia?'],
      7: ['Food! Huge sharks come here in summer because of the ____.', 'Comida! Tubarões enormes vêm para cá no verão por causa do plâncton.'],
      8: ['Exactly. They have no interest in you. And sometimes a humpback passes, on its way across the ocean.', 'Exatamente. Eles não têm interesse em você. E às vezes passa uma jubarte, a caminho do outro lado do oceano.'],
      9: ['Right, because humpback whales are ____ animals.', 'Certo, porque as jubartes são animais migratórios.'],
      12: ['That’s a humpback! We only see a few each year. Wait, where did she go?', 'É uma jubarte! Só vemos algumas por ano. Espere, para onde ela foi?'],
      23: ['What a day! I was happy as ____ out there, even without my sandwich.', 'Que dia! Fiquei feliz da vida lá fora, mesmo sem o meu sanduíche.', 'Larry', ['Harry', 'Barry', 'Garry']],
    },
    boss0: {
      scene: ['Jago Tregenza looked after a lighthouse for forty years, and he still fishes every morning. He says there are too many seals now, that they eat all the fish, and that the government should reduce them. He wants to debate it with you.', 'Jago Tregenza cuidou de um farol por quarenta anos e ainda pesca toda manhã. Ele diz que agora há focas demais, que elas comem todos os peixes e que o governo deveria diminuir o número delas. Ele quer debater isso com você.'],
      0: ['See those seals on the rocks? Dozens of them, laughing at me. When I was a boy, there were three. And they were polite.', 'Está vendo aquelas focas nas pedras? Dezenas, rindo de mim. Quando eu era menino, eram três. E eram educadas.'],
      2: ['Good news? They eat my fish! They tear my nets!', 'Boa notícia? Elas comem os meus peixes! Rasgam as minhas redes!'],
      3: ['I know. But people love them. In July, tourists ____ the beaches, and the first photo is always a seal.', 'Eu sei. Mas as pessoas adoram. Em julho, os turistas lotam as praias, e a primeira foto é sempre de uma foca.', 'flood', ['moor', 'shuck', 'rake']],
      4: ['People! They should try fishing. The government should reduce the seals. Simple.', 'As pessoas! Elas que tentem pescar. O governo deveria diminuir o número de focas. Simples.'],
      5: ['Wait. The fish were already disappearing. Big boats ____ the mackerel until almost none were left.', 'Espere. Os peixes já estavam sumindo. Os barcos grandes pescaram cavala demais, até quase não sobrar nenhuma.'],
      6: ['Those were boats from other places, not us!', 'Eram barcos de outros lugares, não os nossos!'],
      9: ['Today, mackerel is ____, and the fish is expensive. I understand your problem.', 'Hoje, a cavala é escassa, e o peixe é caro. Eu entendo o seu problema.'],
      10: ['Finally. Fishermen worry about the dwindling number of mackerel every day. I wrote a poem about it.', 'Até que enfim. Os pescadores se preocupam todo dia com o número cada vez menor de cavalas. Escrevi um poema sobre isso.'],
      12: ['Tourists! They don’t know anything about the sea. I wrote a poem about you, too. It isn’t kind.', 'Turistas! Não sabem nada do mar. Escrevi um poema sobre você também. Não é gentil.'],
      13: ['Maybe. But the town lives on tourists now. Most restaurants here open seasonally, from April to October.', 'Talvez. Mas a cidade agora vive dos turistas. A maioria dos restaurantes daqui abre na temporada, de abril a outubro.', '', ['Maybe. But the town lives of tourists now. Most restaurants here opens seasonal, since April to October.', 'Maybe. But the town is living from tourists. Most of restaurants here open in season, of April until October.', 'Maybe. But town lives for tourists now. The most restaurants here open seasonally, from April at October.']],
      14: ['Hmm. They do buy a lot of crab sandwiches.', 'Hum. Eles compram mesmo muito sanduíche de caranguejo.'],
      18: ['Fine. I still don’t like seals. But I’ll change the last line of your poem.', 'Está bem. Continuo não gostando de focas. Mas vou mudar o último verso do seu poema.'],
      19: ['Thank you, Mr Tregenza. The town weathered the ____ before; it will again.', 'Obrigado, senhor Tregenza. A cidade já superou a tempestade antes; vai superar de novo.'],
    },
    boss1: {
      scene: ['Jago also runs cheap boat trips to the lighthouse on his old boat. You went yesterday, and it didn’t go well. Today you go back to the harbour to talk to him.', 'O Jago também faz passeios baratos até o farol no barco velho dele. Você foi ontem, e não deu certo. Hoje você volta ao porto para falar com ele.'],
      0: ['You again. Did you enjoy the whales yesterday?', 'Você de novo. Gostou das baleias ontem?'],
      2: ['The whales were shy yesterday. I would be too, with that shirt of yours.', 'As baleias estavam tímidas ontem. Eu também ficaria, com essa sua camisa.'],
      4: ['Of course! She’s sixty years old and never complains. Learn from her.', 'Claro! Ela tem sessenta anos e nunca reclama. Aprenda com ela.'],
      8: ['A little wind. "The gale is a song for the brave." That’s mine.', 'Um ventinho. "O vendaval é uma canção para os corajosos." Esse verso é meu.'],
      10: ['You looked a bit green, yes. It’s in the second verse.', 'Você estava meio verde, é verdade. Está na segunda estrofe.'],
      12: ['My nephew Denzil? He’s new. I’ll talk to him: shape up or ship out!', 'O meu sobrinho Denzil? Ele é novo. Vou falar com ele: ou melhora ou vai embora!'],
      16: ['Bah. Full refund. And tomorrow, a free trip on my cousin’s new boat. Big, dry, and the seals love it.', 'Bah. Reembolso total. E amanhã, um passeio de graça no barco novo da minha prima. Grande, seco, e as focas adoram.'],
      18: ['Fine. Fried scallops for my favourite complainer. I’ll read you the poem while you eat.', 'Está bem. Vieiras fritas para o meu reclamão preferido. Eu leio o poema enquanto você come.'],
      19: ['Perfect. I ordered fried ____ with chips last time, and they were amazing.', 'Perfeito. Pedi vieiras fritas com batata frita da última vez, e estavam incríveis.'],
    },
  },
}
