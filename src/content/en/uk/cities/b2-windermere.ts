import { phase56 } from '../../phases/56-lake-louise.ts'
import { senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Windermere (B2): the words of Lago Louise, told here.

const card = senseAt('B2')

export const windermere: Stop = {
  from: phase56,
  arrival: 'O maior lago da Inglaterra acorda coberto de névoa, com barquinhos parados e montanhas de espelho para baixo. Depois do passeio, chá com scone, e aí começa o perigo. O vocabulário de hoje é de lago, hotel e reclamação educada.',
  words: {
    'en:teahouse:n:1': explained(card('tearoom', 'noun', 'ˈtirum', 'ˈtiːruːm', {
      definition: 'a small restaurant that serves tea, cakes and light meals',
      definitionPt: 'restaurante pequeno que serve chá, bolos e refeições leves',
      translationPt: 'salão de chá',
      examples: [
        x('The ____ is at the top of a steep path.', 'tearoom', 'O salão de chá fica no alto de uma trilha íngreme.', 'p'),
        x('We had tea and soup at the old ____.', 'tearoom', 'Tomamos chá e sopa no velho salão de chá.', 's'),
        x('Milk arrives at the ____ on a little horse.', 'tearoom', 'O leite chega ao salão de chá num cavalinho.', 'p'),
      ],
      synonyms: [], topics: ['food', 'places'],
    }), 'No Reino Unido, o lugar do chá da tarde é o **tearoom** (também **tea room**). **Teahouse** lembra mais as casas de chá da Ásia e das trilhas do Canadá.'),
  },
  sentences: {
    'capsize:v:1': { 0: ['Our canoe ____ near the shore, and we fell into the cold water.', 'capsized', 'A nossa canoa virou perto da margem, e caímos na água fria.'] },
    'glimmer:v:1': { 0: ['The first light of the sun ____ on the lake.', 'glimmered', 'A primeira luz do sol brilhou no lago.'] },
    'tint:v:1': { 0: ['Tiny plants ____ the water green in summer.', 'tint', 'Plantas minúsculas tingem a água de verde no verão.'] },
    'savor:v:1': { 0: ['We ____ our tea and the view from the tearoom.', 'savoured', 'Saboreamos o chá e a vista do salão.'] },
    'silt:n:1': { 0: ['After the rain, ____ makes the lake brown.', 'silt', 'Depois da chuva, os sedimentos deixam o lago marrom.'], 1: ['The river carries ____ from the hills.', 'silt', 'O rio traz sedimentos das colinas.'] },
    'chateau:n:1': { 0: ['In France, the ____ by the lake looks like a castle.', 'chateau', 'Na França, o château à beira do lago parece um castelo.'] },
    'pika:n:1': { 0: ['In Canada, a ____ squeaked from the rocks.', 'pika', 'No Canadá, um pika guinchou nas pedras.'] },
    'marmot:n:1': { 0: ['In the Alps, a ____ whistled to warn the others.', 'marmot', 'Nos Alpes, uma marmota assobiou para avisar as outras.'] },
    'compensation:n:1': { 2: ['Fifty pounds is not enough ____.', 'compensation', 'Cinquenta libras não é compensação suficiente.'] },
    'guarantee:n:1': { 0: ['There’s no ____ that you’ll see the sun here.', 'guarantee', 'Não há garantia de que você vá ver o sol aqui.'] },
    'lottery:n:1': { 1: ['I won the ____ for a table at the tearoom!', 'lottery', 'Ganhei o sorteio de uma mesa no salão de chá!'] },
    'rental:n:1': { 0: ['A canoe ____ costs more than thirty pounds an hour.', 'rental', 'O aluguel de uma canoa custa mais de trinta libras por hora.'] },
    'goodwill:n:1': { 0: ['As a gesture of ____, they gave us breakfast for free.', 'goodwill', 'Como gesto de boa vontade, eles nos deram o café da manhã.'] },
    'moraine:n:1': { 1: ['A glacier left this ____ at the end of the valley.', 'moraine', 'Uma geleira deixou esta morena no fim do vale.'] },
    'scone:n:1': { 0: ['I had a warm ____ with jam at the tearoom.', 'scone', 'Comi um scone quentinho com geleia no salão de chá.'] },
    'elitist:adj:1': { 0: ['Charging fifty pounds to park is ____.', 'elitist', 'Cobrar cinquenta libras para estacionar é elitista.'] },
    'genuinely:adv:1': { 1: ['I was ____ surprised by the size of the lake.', 'genuinely', 'Fiquei realmente surpreso com o tamanho do lago.'] },
  },
  phrases: {
    'a-sight-for-sore-eyes': ['Algo que você fica muito feliz de ver.', 'After the steep climb, the tearoom was a sight for sore ____.', 'Depois da subida íngreme, o salão de chá foi uma alegria para os olhos.'],
    'a-drop-in-the-ocean': ['Uma quantia tão pequena que quase não faz diferença.', 'Fifty pounds is a drop in the ____.', 'Cinquenta libras é uma gota no oceano.'],
  },
  talks: {
    'lake-louise-sunrise-teahouse': {
      with: 'Jess, uma amiga das trilhas',
      scene: ['You wake your friend very early to see Windermere at sunrise. Then you hire a canoe and walk up to a tearoom in the hills.', 'Você acorda a sua amiga bem cedo para ver o nascer do sol em Windermere. Depois vocês alugam uma canoa e sobem a pé até um salão de chá nas colinas.'],
      title: ['A sunrise canoe and the tearoom', 'Nascer do sol no lago, canoa que quase vira e trilha em ziguezague até o salão de chá'],
      4: ['And the hills at the end... they’re turning pink!', 'E as colinas lá no fundo... estão ficando cor-de-rosa!'],
      5: ['Did you see? The first light of the sun ____ on the lake.', 'Você viu? A primeira luz do sol brilhou no lago.'],
      6: ['Why is the water so brown on this side? It rained last night, but still...', 'Por que a água está tão marrom deste lado? Choveu ontem à noite, mas mesmo assim...'],
      7: ['It’s natural! After the rain, ____ makes the lake brown.', 'É natural! Depois da chuva, os sedimentos deixam o lago marrom.'],
      9: ['Tiny pieces of rock. Long ago, there was ice here, and glaciers ____ rocks into fine powder.', 'Pedacinhos minúsculos de rocha. Há muito tempo havia gelo aqui, e as geleiras moem as rochas até virar pó fino.'],
      11: ['OK, but a canoe ____ costs more than thirty pounds an hour.', 'Tá, mas o aluguel de uma canoa custa mais de trinta libras por hora.'],
      18: ['Now the walk up to the tearoom. Is it hard?', 'Agora a caminhada até o salão de chá. É difícil?'],
      23: ['After that climb, the tearoom is a sight for sore ____.', 'Depois dessa subida, o salão de chá é uma alegria para os olhos.'],
      26: ['Have you ever walked in mountains like these, but in other countries?', 'Você já andou em montanhas assim, mas em outros países?'],
      27: ['Yes! In Canada, a ____ squeaked from the rocks! It looks like a tiny rabbit.', 'Já! No Canadá, um pika guinchou nas pedras! Parece um coelhinho minúsculo.'],
      28: ['Ha! And in Europe?', 'Ha! E na Europa?'],
      29: ['In the Alps, a ____ whistled to warn the others. I jumped!', 'Nos Alpes, uma marmota assobiou para avisar as outras. Dei um pulo!'],
    },
    boss0: {
      scene: ['You paid a fortune for a lake-view room at Lady Philippa’s hotel, above her famous tearoom, but your window faces the car park. You go down to talk to her.', 'Você pagou uma fortuna por um quarto com vista para o lago no hotel da Lady Philippa, em cima do famoso salão de chá, mas a sua janela dá para o estacionamento. Você desce para falar com ela.'],
      0: ['Good evening, dear. What interesting shoes. How can I help you?', 'Boa noite, querido. Que sapatos interessantes. Como posso ajudar?'],
      2: ['How strange. It says here that you have a lake view.', 'Que estranho. Aqui diz que você tem vista para o lago.'],
      4: ['If you open the window and look to the left, dear, you can see the lake. My guests are usually taller.', 'Se abrir a janela e olhar para a esquerda, querido, dá para ver o lago. Os meus hóspedes costumam ser mais altos.'],
      6: ['A partial lake view. It is on our website, in very pretty letters.', 'Uma vista parcial. Está no nosso site, em letras muito bonitas.'],
      8: ['The photos are only there to inspire people, you know.', 'As fotos estão lá só para inspirar as pessoas, sabe.'],
      10: ['Oh dear. Somebody hasn’t had their tea.', 'Ai, ai. Alguém ainda não tomou o seu chá.'],
      18: ['We are genuinely sorry. As sorry as one can be before dinner.', 'Sentimos muito mesmo. Tanto quanto se pode sentir antes do jantar.'],
      20: ['We can offer you a free breakfast tomorrow. With jam.', 'Podemos oferecer um café da manhã grátis amanhã. Com geleia.'],
      22: ['How direct. I’m afraid breakfast is all I can offer tonight.', 'Que direto. Receio que o café da manhã seja tudo o que posso oferecer hoje.'],
      24: ['I am the owner, dear. There is nobody above me... Very well. What exactly do you want?', 'Eu sou a dona, querido. Não há ninguém acima de mim... Muito bem. O que exatamente você quer?'],
      26: ['Fine. A lake-view room will be free tomorrow, and tonight is a gift from the house.', 'Está bem. Amanhã vaga um quarto com vista para o lago, e a noite de hoje é por conta da casa.'],
      27: ['Thank you, Lady Philippa. A little ____ solves many problems.', 'Obrigado, Lady Philippa. Um pouco de boa vontade resolve muitos problemas.'],
    },
    boss1: {
      scene: ['In summer, private cars can’t drive to the small lake nearby any more: visitors must take a shuttle bus. Over tea, Lady Philippa says she wants the cars back for her guests. You disagree.', 'No verão, os carros particulares não podem mais ir até o laguinho ali perto: os visitantes precisam pegar um ônibus. Durante o chá, a Lady Philippa diz que quer os carros de volta para os hóspedes dela. Você discorda.'],
      0: ['You put the cream before the jam. How very interesting. Now, this bus. My guests complain every single day.', 'Você passou o creme antes da geleia. Que interessante. Agora, esse ônibus. Os meus hóspedes reclamam todo santo dia.'],
      2: ['So you agree the rule is a mistake. How sensible of you.', 'Então você concorda que a regra é um erro. Que sensato.'],
      4: ['One does exaggerate, dear.', 'A gente exagera, querido.'],
      10: ['My guests are used to better things.', 'Os meus hóspedes estão acostumados com coisa melhor.'],
      12: ['Are you calling me elitist? Over my own scones?', 'Está me chamando de elitista? Comendo os meus próprios scones?'],
      13: ['Not you. But charging fifty pounds to park is ____.', 'Você não. Mas cobrar cinquenta libras para estacionar é elitista.'],
      20: ['So what do you propose? Do sit straight, dear.', 'Então o que você propõe? Sente-se direito, querido.'],
      22: ['Hmm. Or I could have my own little bus. With curtains.', 'Hum. Ou eu poderia ter o meu próprio onibusinho. Com cortinas.'],
      24: ['Point taken. I’ll write to the council tomorrow. And next time, dear: jam first.', 'Entendido. Amanhã escrevo ao conselho. E, da próxima vez, querido: primeiro a geleia.'],
    },
  },
}
