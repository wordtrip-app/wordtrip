import { phase45 } from '../../phases/45-big-sur.ts'
import { senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Rota Jardim (B1): the words of Big Sur, told here.

const card = senseAt('B1')

export const rotaJardim: Stop = {
  from: phase45,
  arrival: 'A estrada mais bonita do sul: de um lado as montanhas, do outro o mar, e no meio florestas muito antigas e lagoas. O sinal do celular some, e ninguém sente falta. O vocabulário de hoje é de curva, floresta e silêncio.',
  words: {
    'en:redwood:n:1': explained(card('lay-by', 'noun', 'ˈleɪ baɪ', 'ˈleɪ baɪ', {
      definition: 'a place at the side of a road where you can stop your car for a short time',
      definitionPt: 'lugar na beira da estrada onde dá para parar o carro por pouco tempo',
      translationPt: 'recuo, acostamento largo para parar',
      examples: [
        x('There is a ____ every few miles on this road.', 'lay-by', 'Há um recuo a cada poucas milhas nesta estrada.', 'p'),
        x('We stopped in a ____ to check the tyres.', 'lay-by', 'Paramos num recuo para conferir os pneus.', 's'),
        x('A van is selling coffee in the ____.', 'lay-by', 'Uma van está vendendo café no recuo da estrada.', 'c'),
      ],
      synonyms: ['pull-off'], topics: ['transport'],
    }), 'Reino Unido: **lay-by**. Nos EUA, o mais comum é **pull-off** ou **turnout**. Plural: **lay-bys**.'),
    'en:hawk:n:1': explained(card('petrol station', 'noun', 'ˈpetrəl ˌsteɪʃən', 'ˈpetrəl ˌsteɪʃən', {
      definition: 'a place where you buy fuel for your car',
      definitionPt: 'lugar onde você compra combustível para o carro',
      translationPt: 'posto de gasolina',
      examples: [
        x('The nearest ____ is twenty miles away.', 'petrol station', 'O posto mais próximo fica a vinte milhas daqui.', 'p'),
        x('We bought water and maps at the ____.', 'petrol station', 'Compramos água e mapas no posto de gasolina.', 's'),
        x('Turn left after the ____.', 'petrol station', 'Vire à esquerda depois do posto.', 'm'),
      ],
      synonyms: ['gas station', 'filling station'], topics: ['transport'],
    }), 'Reino Unido: **petrol** e **petrol station**. EUA: **gas** e **gas station**. No inglês britânico, **gas** é só o gás do fogão.'),
  },
  sentences: {
    'unplug:v:1': { 0: ['People come to the Garden Route to ____ from the world.', 'unplug', 'As pessoas vêm à Rota Jardim para se desligar do mundo.'] },
    'stargaze:v:1': { 0: ['With no city lights, the Garden Route is perfect to ____.', 'stargaze', 'Sem as luzes da cidade, a Rota Jardim é perfeita para observar as estrelas.'] },
    'curve:n:1': { 0: ['In the mountains, the N2 has a ____ every few hundred metres.', 'curve', 'Na serra, a N2 tem uma curva a cada poucas centenas de metros.'] },
    'landslide:n:1': { 1: ['After big storms, there is sometimes a ____ on the N2.', 'landslide', 'Depois de tempestades fortes, às vezes há um deslizamento na N2.'] },
    'fern:n:1': { 0: ['Big ____ grow under the old trees.', 'ferns', 'Samambaias grandes crescem debaixo das árvores antigas.'] },
    'eagle:n:1': { 0: ['The fish ____ is a symbol of Zambia and Namibia.', 'eagle', 'A águia-pescadora é um símbolo da Zâmbia e da Namíbia.'] },
    'poet:n:1': { 0: ['Many writers and ____ come to the Garden Route to find silence.', 'poets', 'Muitos escritores e poetas vêm para a Rota Jardim em busca de silêncio.'] },
    'shoreline:n:1': { 0: ['The road follows the ____ for many miles.', 'shoreline', 'A estrada acompanha o litoral por muitas milhas.'] },
    'reception:n:1': { 0: ['There is no cell phone ____ in most of the Garden Route.', 'reception', 'Não tem sinal de celular na maior parte da Rota Jardim.'] },
    'firewood:n:1': { 0: ['The campsite sells ____ for eighty rand a bag.', 'firewood', 'O camping vende lenha a oitenta rands o saco.'] },
    'backpacker:n:1': { 0: ['Many young ____ travel along the N2 by bus.', 'backpackers', 'Muitos mochileiros jovens viajam de ônibus pela N2.'] },
    'tranquil:adj:1': { 2: ['After Johannesburg, the Garden Route feels very ____.', 'tranquil', 'Depois de Joanesburgo, a Rota Jardim parece muito tranquila.'] },
    'inland:adv:1': { 0: ['We drove a few miles ____ to find a petrol station.', 'inland', 'Dirigimos alguns quilômetros para o interior para achar um posto.'] },
    'northward:adv:1': { 0: ['We are driving ____, over the mountains, to the desert.', 'northward', 'Estamos indo para o norte, por cima das montanhas, até o deserto.'], 1: ['In autumn, the whales swim ____ from Antarctica.', 'northward', 'No outono, as baleias nadam para o norte, vindas da Antártida.'] },
  },
  phrases: {
    'peace-and-quiet': ['Um momento ou lugar calmo, sem barulho.', 'I came to the Garden Route for some peace and ____.', 'Vim para a Rota Jardim em busca de paz e sossego.'],
  },
  talks: {
    'big-sur-general-store': {
      with: 'Rosie, a dona da vendinha',
      scene: ['You stop at the only little shop on the road for many miles.', 'Você para na única vendinha da estrada por muitas milhas.'],
      1: ['Yes, please. Is there Wi-Fi? There is no cell phone ____ in most of the Garden Route.', 'Sim, por favor. Tem Wi-Fi? Não tem sinal de celular na maior parte da Rota Jardim.'],
      2: ['Sorry, no Wi-Fi. That’s the Garden Route, my dear.', 'Desculpe, não tem Wi-Fi. A Rota Jardim é assim, meu bem.'],
      5: ['I know. People come to the Garden Route to ____ from the world.', 'Eu sei. As pessoas vêm à Rota Jardim para se desligar do mundo.'],
      8: ['Try the one up the hill. Do you need petrol? There’s no petrol station here.', 'Tente o de cima do morro. Precisa de gasolina? Aqui não tem posto.'],
      9: ['No, thanks. Yesterday we drove a few miles ____ to find a petrol station.', 'Não, obrigado. Ontem dirigimos alguns quilômetros para o interior para achar um posto.'],
      11: ['Do you have wood for tonight? The campsite sells ____ for eighty rand a bag.', 'Tem lenha para hoje à noite? O camping vende lenha a oitenta rands o saco.'],
    },
    'big-sur-campsite': {
      with: 'Themba, o guarda-florestal',
      4: ['Sure. And at night you’ll hear noises from the big oak tree. The first owner of this farm planted it.', 'Claro. E à noite você vai ouvir barulhos vindos do carvalho grande. Foi o primeiro dono desta fazenda que plantou.'],
    },
    'big-sur-secret-beach': {
      with: 'Ana, uma fotógrafa',

    },
    boss0: {
      scene: ['A woman on a noisy red motorbike stops next to your motorhome at the traffic light, and laughs.', 'Uma mulher numa moto vermelha barulhenta para ao lado do seu motorhome no sinal, e ri.'],
      0: ['Nice snail! I’m Zanele. I’ll give you thirty seconds before I start. It won’t help. Afraid of this road?', 'Bela lesma! Eu sou a Zanele. Vou te dar trinta segundos antes de eu sair. Não vai adiantar. Está com medo desta estrada?'],
      2: ['Slowly! I have never heard that word. (On the radio) Where are you now?', 'Devagar! Nunca ouvi essa palavra. (No rádio) Onde você está agora?'],
      3: ['Still behind you! In the mountains, the N2 has a ____ every few hundred metres.', 'Ainda atrás de você! Na serra, a N2 tem uma curva a cada poucas centenas de metros.'],
      4: ['That’s the good part! Hey, what was that noise?', 'Essa é a parte boa! Ei, que barulho foi esse?'],
      5: ['Phew! I ____ to avoid a deer on the road! No, wait, it was an antelope.', 'Ufa! Desviei para não bater num veado na estrada! Não, espera, era um antílope.'],
      6: ['Not bad for a snail. But the road is still wet from the rain.', 'Nada mal para uma lesma. Mas a estrada ainda está molhada da chuva.'],
      8: ['Hands on the wheel! And don’t look to your right. It’s a long way down.', 'Mãos no volante! E não olhe para a direita. É uma queda e tanto.'],
      10: ['I told you not to look! Soon the mountains go straight into the sea.', 'Eu disse para não olhar! Daqui a pouco as montanhas entram direto no mar.'],
      12: ['Beautiful, right? And see those rocks near the road? Last year, I waited here for hours.', 'Lindo, né? E está vendo aquelas pedras perto da estrada? No ano passado, fiquei horas esperando aqui.'],
      14: ['Months for you. I went around. And what does that yellow sign say?', 'Meses para você. Eu dei a volta. E o que diz aquela placa amarela?'],
      16: ['Good, you can read. I’m already at the top, and I’m bored. The view is famous, by the way.', 'Bom, você sabe ler. Eu já estou no topo, e entediada. A vista é famosa, aliás.'],
      18: ['(Outside) I finished my coffee. And I drank yours. Look at that sea!', '(Do lado de fora) Eu terminei o meu café. E tomei o seu. Olhe esse mar!'],
      20: ['Fine, you’re slow, but you see everything. I like that. My grandfather lives on the other side. Which way do we go?', 'Tá bom, você é lento, mas vê tudo. Gostei. O meu avô mora do outro lado. Para onde a gente vai?'],
      21: ['North! We are driving ____, over the mountains, to the desert. And this time, you go behind me!', 'Para o norte! Estamos indo para o norte, por cima das montanhas, até o deserto. E desta vez você vai atrás de mim!'],
    },
    boss1: {
      scene: ['Zanele turns off her motorbike at the door of a very old forest. For the first time, she speaks quietly.', 'Zanele desliga a moto na entrada de uma floresta muito antiga. Pela primeira vez, ela fala baixo.'],
      0: ['No engines here. Even I walk. So, where did you leave the snail?', 'Aqui, nada de motor. Até eu ando a pé. E então, onde deixou a lesma?'],
      1: ['On the road! There is a ____ every few miles on this road.', 'Na estrada! Há um recuo a cada poucas milhas nesta estrada.', 'lay-by', ['trunk', 'moss', 'fern']],
      2: ['A lay-by! I have never stopped in one. Did you check anything there?', 'Um recuo! Eu nunca parei em um. Você conferiu alguma coisa lá?'],
      3: ['Of course. We stopped in a ____ to check the tyres.', 'Claro. Paramos num recuo para conferir os pneus.', 'lay-by', ['trunk', 'moss', 'fern']],
      4: ['So boring. So correct. Now look at this giant. It’s about eight hundred years old.', 'Tão chato. Tão certinho. Agora olhe este gigante. Tem uns oitocentos anos.'],
      6: ['Seven, if your son helps. Now, quiet. I never shout in here.', 'Sete, se o seu filho ajudar. Agora, silêncio. Aqui dentro eu nunca grito.'],
      8: ['Exactly. My ears need this after the bike. What do you hear?', 'Exatamente. Os meus ouvidos precisam disso depois da moto. O que você está ouvindo?'],
      11: ['Yes! Big ____ grow under the old trees.', 'Sim! Samambaias grandes crescem debaixo das árvores antigas.'],
      14: ['Don’t step on it. I fell there in front of twenty tourists. The sun almost never gets in here.', 'Não pise nisso. Eu caí ali na frente de vinte turistas. O sol quase nunca entra aqui.'],
      16: ['Shh! Look up. That one is faster than my bike.', 'Psiu! Olhe para cima. Aquela ali é mais rápida que a minha moto.'],
      18: ['She always wins. You know, I come here alone every Sunday. My friends think it’s strange.', 'Ela sempre ganha. Sabe, eu venho aqui sozinha todo domingo. Os meus amigos acham estranho.'],
      19: ['It isn’t strange. Writers come here for ____ and inspiration. Do you write, Zanele?', 'Não é estranho. Escritores vêm aqui em busca de solidão e inspiração. Você escreve, Zanele?'],
    },
    boss2: {
      scene: ['At night, Zanele takes you to her grandfather’s little cabin in the hills. There is no electricity, only a fire.', 'À noite, Zanele leva você à cabaninha do avô, no alto da serra. Não há eletricidade, só uma fogueira.'],
      0: ['My grandfather is asleep. He goes to bed with the chickens. No phone, no light, no neighbours.', 'O meu avô está dormindo. Ele se deita com as galinhas. Sem telefone, sem luz, sem vizinhos.'],
      1: ['So the story is true: an old ____ lives alone in a cabin in the hills!', 'Então a história é verdade: um velho eremita mora sozinho numa cabana na serra!'],
      2: ['He says the hermit is me. And yes, before you ask again... I write poems. Tell nobody.', 'Ele diz que a eremita sou eu. E sim, antes que você pergunte de novo... eu escrevo poemas. Não conte a ninguém.'],
      3: ['I knew it! Many writers and ____ come to the Garden Route to find silence.', 'Eu sabia! Muitos escritores e poetas vêm para a Rota Jardim em busca de silêncio.'],
      4: ['Silence, and a fast motorbike. Look, I write everything by hand.', 'Silêncio e uma moto rápida. Olhe, eu escrevo tudo à mão.'],
      6: ['Show me! ... Wow. Did you write this while you were driving?', 'Mostre! ... Nossa. Você escreveu isso dirigindo?'],
      8: ['Much better than you. So, how do you feel here, without your phone?', 'Muito melhor que você. E então, como se sente aqui, sem o celular?'],
      10: ['Good. And I will teach you what I do before a race. Close your eyes. Breathe in...', 'Bom. E eu vou te ensinar o que faço antes de uma corrida. Feche os olhos. Inspire...'],
      12: ['Yes. Now you are almost brave. Come outside, it’s dark.', 'Isso. Agora você está quase corajoso. Venha para fora, está escuro.'],
      13: ['Wow! With no city lights, the Garden Route is perfect to ____.', 'Uau! Sem as luzes da cidade, a Rota Jardim é perfeita para observar as estrelas.'],
      16: ['I wished for a slower friend. Oh, look, I already have one! You don’t want to leave, do you?', 'Pedi um amigo mais lento. Ah, olha, já tenho um! Você não quer ir embora, quer?'],
      18: ['Then stay. But tomorrow, at six, we race back. Thirty seconds, remember?', 'Então fique. Mas amanhã, às seis, a gente volta apostando corrida. Trinta segundos, lembra?'],
      19: ['No race! I came to the Garden Route for some peace and ____, and I found it.', 'Nada de corrida! Eu vim para a Rota Jardim em busca de paz e sossego, e encontrei.'],
    },
  },
}
