import { phase47 } from '../../phases/47-yosemite.ts'
import { senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Monte Quênia (B1): the words of Yosemite, told here.

const card = senseAt('B1')

export const monteQuenia: Stop = {
  from: phase47,
  arrival: 'Neve bem perto da linha do Equador: só vendo para acreditar. O Monte Quênia tem pontas de granito, vales cortados pelo gelo e plantas gigantes que parecem de outro planeta. O vocabulário de hoje é de montanha, acampamento, animais e frio.',
  words: {
    'en:chipmunk:n:1': explained(card('hyrax', 'noun', 'ˈhaɪræks', 'ˈhaɪræks', {
      definition: 'a small furry African animal that looks like a big guinea pig and lives among rocks',
      definitionPt: 'animalzinho peludo da África, parecido com um porquinho-da-índia grande, que vive entre pedras',
      translationPt: 'hírax',
      examples: [
        x('A ____ stole a biscuit from my plate!', 'hyrax', 'Um hírax roubou um biscoito do meu prato!', 's'),
        x('The ____ sits on the rocks in the sun.', 'hyrax', 'O hírax fica sentado nas pedras, no sol.', 'p'),
        x('Don’t feed the ____: it will never leave.', 'hyrax', 'Não dê comida ao hírax: ele nunca mais vai embora.', 'i'),
      ],
      synonyms: [], topics: ['animals', 'nature'],
    }), 'Fala-se "**HAI**-réks". Apesar do tamanho, é parente distante do elefante.'),
    'en:raccoon:n:1': explained(card('mongoose', 'noun', 'ˈmɑːnɡuːs', 'ˈmɒŋɡuːs', {
      definition: 'a small, quick animal with a long body and tail that can kill snakes',
      definitionPt: 'animal pequeno e rápido, de corpo e rabo compridos, que consegue matar cobras',
      translationPt: 'mangusto',
      examples: [
        x('A ____ opened our bag and ate all the bread.', 'mongoose', 'Um mangusto abriu a nossa bolsa e comeu todo o pão.', 's'),
        x('The ____ is faster than the snake.', 'mongoose', 'O mangusto é mais rápido do que a cobra.', 'p'),
        x('Something is in the kitchen! It’s a ____!', 'mongoose', 'Tem alguma coisa na cozinha! É um mangusto!', 'p'),
      ],
      synonyms: [], topics: ['animals', 'nature'],
    }), 'Não tem nada a ver com **goose** (ganso). O plural é **mongooses**, e não "mongeese".'),
    'en:cougar:n:1': explained(card('jackal', 'noun', 'ˈdʒækəl', 'ˈdʒækəl', {
      definition: 'a wild animal like a small thin dog, from Africa and Asia',
      definitionPt: 'animal selvagem parecido com um cachorro magro, da África e da Ásia',
      translationPt: 'chacal',
      examples: [
        x('____ are shy; people almost never see them here.', 'Jackals', 'Os chacais são tímidos; quase ninguém os vê aqui.', 'p'),
        x('A guide saw a ____ near the trail last week.', 'jackal', 'Um guia viu um chacal perto da trilha na semana passada.', 's'),
        x('If you see a ____, don’t give it food.', 'jackal', 'Se vir um chacal, não dê comida a ele.', 'p'),
      ],
      synonyms: [], topics: ['animals', 'nature'],
    }), 'Fala-se "**DJÉ**-col", com a força no começo, ao contrário do português.'),
    'en:sequoia:n:1': explained(card('lobelia', 'noun', 'loʊˈbiːliə', 'ləʊˈbiːliə', {
      definition: 'a plant with a tall column of small blue flowers; on Mount Kenya, it grows taller than a person',
      definitionPt: 'planta com uma coluna alta de florzinhas azuis; no Monte Quênia, passa da altura de uma pessoa',
      translationPt: 'lobélia',
      examples: [
        x('This giant ____ is taller than my father.', 'lobelia', 'Esta lobélia gigante é mais alta do que o meu pai.', 'p'),
        x('The ____ closes its leaves at night, against the cold.', 'lobelia', 'A lobélia fecha as folhas à noite, por causa do frio.', 'p'),
        x('We walked through a field of giant ____.', 'lobelias', 'Andamos por um campo de lobélias gigantes.', 's'),
      ],
      synonyms: [], topics: ['nature'],
    }), 'Nos jardins ingleses, a **lobelia** é uma florzinha de vaso. No Monte Quênia, ela é gigante.'),
  },
  sentences: {
    'hibernate:v:1': { 2: ['The little animal ____ for four months.', 'hibernated', 'O bichinho hibernou por quatro meses.'] },
    'forage:v:1': { 0: ['At night, wild pigs ____ for food near the campsites.', 'forage', 'De noite, os porcos selvagens procuram comida perto dos acampamentos.'] },
    'cascade:v:1': { 2: ['Look! The stream is ____ down the mountain.', 'cascading', 'Olha! O riacho está descendo em cascata pela montanha.'] },
    'hoist:v:1': { 1: ['We ____ our food bag high into a tree, away from the animals.', 'hoisted', 'Içamos a bolsa de comida bem alto numa árvore, longe dos animais.'] },
    'scale:v:1': { 0: ['In 1899, a team ____ Mount Kenya for the first time.', 'scaled', 'Em 1899, uma equipe escalou o Monte Quênia pela primeira vez.'] },
    'meadow:n:1': { 0: ['Antelopes eat grass in the ____ every evening.', 'meadow', 'Os antílopes comem capim na campina toda tarde.'] },
    'deer:n:1': { 1: ['In cold countries, many ____ live in the forests.', 'deer', 'Nos países frios, muitos cervos vivem nas florestas.'] },
    'climber:n:1': { 0: ['____ from all over the world come to Mount Kenya.', 'Climbers', 'Escaladores do mundo todo vêm ao Monte Quênia.'] },
    'pinecone:n:1': { 0: ['Some very big trees have very small ____.', 'pinecones', 'Algumas árvores bem grandes têm pinhas bem pequenas.'] },
    'glacial:adj:1': { 0: ['This is a ____ valley, cut by ice.', 'glacial', 'Este é um vale glacial, cortado pelo gelo.'] },
    'mighty:adj:1': { 0: ['The ____ mountain is more than five thousand metres high.', 'mighty', 'A montanha poderosa tem mais de cinco mil metros de altura.'], 2: ['The top is a ____ wall of granite.', 'mighty', 'O topo é uma parede poderosa de granito.'] },
  },
  phrases: {

  },
  talks: {
    'yosemite-campfire': {
      with: 'Tom, o vizinho de camping canadense',
      11: ['Of course. In Canada, you always say it: lock your food; this is bear ____.', 'Claro. No Canadá vocês sempre dizem: tranque a comida; aqui é terra de urso.'],
    },
    'yosemite-meadow': {
      with: 'Njeri, a guia de natureza',
      scene: ['Early in the morning, a nature guide takes a small group for a walk at the foot of the mountain.', 'De manhã cedo, uma guia de natureza leva um pequeno grupo para um passeio ao pé da montanha.'],
      title: ['A walk in the meadow', 'Passeio na campina com uma guia: flores silvestres, antílopes, pica-pau e plantas gigantes'],
      3: ['Oh! Antelopes eat grass in the ____ every evening, and in the morning too!', 'Ah! Os antílopes comem capim na campina toda tarde, e de manhã também!'],
      5: ['Is it true? In cold countries, many ____ live in the forests. Here you have antelopes and buffalo!', 'É verdade: nos países frios, muitos cervos vivem nas florestas. Aqui vocês têm antílopes e búfalos!'],
      8: ['Right! And this giant here only grows on a few mountains in Africa.', 'Isso! E esta gigante aqui só cresce em algumas montanhas da África.'],
      9: ['Wow! This giant ____ is taller than my father.', 'Uau! Esta lobélia gigante é mais alta do que o meu pai.', 'lobelia', ['owl', 'stump', 'meadow']],
      10: ['And at night it closes its leaves. Now touch this tree... careful, it’s sticky.', 'E de noite ela fecha as folhas. Agora toque nesta árvore... cuidado, é grudenta.'],
    },
    'yosemite-ranger-station': {
      with: 'Kamau, o guarda-parque',
      scene: ['Before a long hike, you stop at the gate of the national park to ask about the trail.', 'Antes de uma longa caminhada, você para no portão do parque nacional para perguntar sobre a trilha.'],
      title: ['At the park gate', 'No portão do parque: a trilha da cachoeira, gelo de manhã e a regra de não deixar rastros'],

    },
    boss0: {
      scene: ['Wanjiru, a mountain guide, takes you to the bottom of a rock wall on Mount Kenya.', 'A Wanjiru, guia de montanha, leva você ao pé de um paredão do Monte Quênia.'],
      0: ['This is the wall. Breathe slowly. We are at four thousand metres. Look up.', 'Este é o paredão. Respire devagar. Estamos a quatro mil metros. Olhe para cima.'],
      1: ['Wow! The top is a ____ wall of granite.', 'Uau! O topo é uma parede poderosa de granito.', 'mighty', ['frosty', 'muddy', 'sideways']],
      2: ['Yes. Hard and cold. People come from everywhere to climb it.', 'É. Dura e fria. Vem gente de todo lugar para escalar.'],
      3: ['I know. ____ from all over the world come to Mount Kenya.', 'Eu sei. Escaladores do mundo todo vêm ao Monte Quênia.'],
      4: ['My grandfather carried bags for them. Do you know when the first team got to the top?', 'O meu avô carregava bagagem para eles. Você sabe quando a primeira equipe chegou ao topo?'],
      5: ['Yes. In 1899, a team ____ Mount Kenya for the first time.', 'Sei. Em 1899, uma equipe escalou o Monte Quênia pela primeira vez.'],
      12: ['Good. (She nods once.) Now, look up there, on the big rock.', 'Bom. (Ela acena com a cabeça, uma vez.) Agora olhe lá para cima, na pedra grande.'],
      14: ['A black eagle. It lives here. Don’t panic, but you’re three metres high now.', 'Uma águia-negra. Ela mora aqui. Não se assuste, mas você já está a três metros de altura.'],
      16: ['Ha. Now move to the right, without going up.', 'Há. Agora vá para a direita, sem subir.'],
      18: ['Good. Now come down with the rope.', 'Bom. Agora desça com a corda.'],
      20: ['You did it. How do you feel?', 'Você conseguiu. Como se sente?'],
    },
    boss1: {
      scene: ['Wanjiru teaches you the rules of the mountain while the water boils for tea.', 'A Wanjiru ensina as regras da montanha enquanto a água do chá ferve.'],
      0: ['Rule number one: food. Animals smell everything. In your friend’s country, who comes to dinner?', 'Regra número um: comida. Os bichos sentem o cheiro de tudo. No país do seu amigo, quem aparece para jantar?'],
      1: ['____! They can smell food from very far away.', 'Os ursos! Eles sentem cheiro de comida de muito longe.', 'Bears', ['Owls', 'Antelopes', 'Woodpeckers']],
      2: ['We have no bears here. But we have others. What happens near the tents at night?', 'Aqui não temos ursos. Mas temos outros. O que acontece perto das barracas à noite?'],
      3: ['At night, wild pigs ____ for food near the campsites.', 'De noite, os porcos selvagens procuram comida perto dos acampamentos.'],
      4: ['Right. They are awake all year. And your friend’s bears, in winter?', 'Certo. Eles passam o ano acordados. E os ursos do seu amigo, no inverno?'],
      6: ['Three months in bed. I would like that. Last week, somebody visited my kitchen...', 'Três meses na cama. Eu ia gostar. Semana passada, alguém visitou a minha cozinha...'],
      7: ['A ____ opened our bag and ate all the bread, too!', 'Um mangusto abriu a nossa bolsa e comeu todo o pão também!', 'mongoose', ['woodpecker', 'stump', 'owl']],
      8: ['They are clever. And the little one on the rocks, with no tail?', 'São espertos. E o pequeno das pedras, sem rabo?'],
      9: ['Oh, that one! A ____ stole a biscuit from my plate!', 'Ah, esse! Um hírax roubou um biscoito do meu prato!', 'hyrax', ['log', 'mongoose', 'pinecone']],
      10: ['It’s small, but its cousin is the elephant. And the thin one, like a dog?', 'É pequeno, mas é primo do elefante. E o magro, parecido com cachorro?'],
      11: ['____ are shy; people almost never see them here.', 'Os chacais são tímidos; quase ninguém os vê aqui.', 'Jackals', ['Climbers', 'Icicles', 'Logs']],
      12: ['Right. But what do you do if you see one?', 'Certo. Mas o que você faz se vir um?'],
      13: ['If you see a ____, don’t give it food.', 'Se vir um chacal, não dê comida a ele.', 'jackal', ['summit', 'dome', 'log']],
      14: ['Good. And why can’t we make a campfire today?', 'Bom. E por que não podemos fazer fogueira hoje?'],
      16: ['Yes. The mountain needs a hundred years to forget a fire.', 'É. A montanha leva cem anos para esquecer um incêndio.'],
      18: ['And the last rule?', 'E a última regra?'],
    },
    boss2: {
      scene: ['At four thousand metres, Wanjiru waits with you in a small cabin. Outside, it is snowing on the Equator.', 'A quatro mil metros, a Wanjiru espera com você numa cabaninha. Lá fora, está nevando na linha do Equador.'],
      0: ['Snow on the Equator. People never believe me. It snowed a lot last night.', 'Neve na linha do Equador. Ninguém acredita em mim. Nevou muito esta noite.'],
      4: ['So we don’t go to the top tomorrow. Do you know why?', 'Então não vamos ao topo amanhã. Sabe por quê?'],
      8: ['Good. This cabin is older than me. Look outside.', 'Bom. Esta cabana é mais velha do que eu. Olhe lá fora.'],
      10: ['Here it is winter every night and summer every day. Did you see the grass this morning?', 'Aqui é inverno toda noite e verão todo dia. Você viu o capim hoje de manhã?'],
      12: ['At ten o’clock, everything was water again. And in your friend’s country?', 'Às dez horas, já era tudo água de novo. E no país do seu amigo?'],
      14: ['Our river also gets loud. You can hear it from the bottom of the valley.', 'O nosso rio também fica barulhento. Dá para ouvir lá do fundo do vale.'],
      17: ['Yes. This is a ____ valley, cut by ice.', 'Sei. Este é um vale glacial, cortado pelo gelo.'],
      18: ['(She nods twice.) When I was a girl, the ice was much bigger. Shall we go outside and look?', '(Ela acena com a cabeça, duas vezes.) Quando eu era menina, o gelo era bem maior. Vamos lá fora ver?'],
    },
  },
}
