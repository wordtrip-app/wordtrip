import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Central Park (B2): idioms and expressions, one long dialogue (a walk with a park conservancy volunteer) and the boss
// conversations (a debate about the horse carriages with an old coachman, and his horse eating your picnic). Original
// content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const centralParkPhrases: Sense[] = [
  p("Take a breather", "teɪk ə ˈbriːðər", "teɪk ə ˈbriːðə", {
    definition: "stop for a short rest",
    definitionPt: "Parar para um descanso curto.",
    translationPt: "Dar uma pausa, tomar fôlego",
    example: { text: "We walked for three hours. Let’s sit down and take a ____.", answer: "breather", wrong: ["breath", "breathe", "brother"], pt: "A gente andou três horas. Vamos sentar e dar uma pausa." },
    topics: ['actions'],
  }),
  p("A walk in the park", "ə wɔːk ɪn ðə pɑːrk", "ə wɔːk ɪn ðə pɑːk", {
    definition: "something very easy to do",
    definitionPt: "Algo muito fácil de fazer.",
    translationPt: "Moleza, fácil demais",
    example: { text: "Don’t worry, the test is a walk in the ____.", answer: "park", wrong: ["parks", "bark", "part"], pt: "Não se preocupe, a prova é moleza." },
    topics: ['descriptions'],
  }),
  p("Stop and smell the roses", "stɑːp ənd smel ðə ˈroʊzɪz", "stɒp ənd smel ðə ˈrəʊzɪz", {
    definition: "slow down and enjoy the good, simple things in life",
    definitionPt: "Ir mais devagar e aproveitar as coisas boas e simples da vida.",
    translationPt: "Parar para curtir a vida",
    example: { text: "You work too much. Stop and smell the ____.", answer: "roses", wrong: ["rose", "rows", "noses"], pt: "Você trabalha demais. Pare para curtir a vida." },
    topics: ['feelings'],
  }),
  p("Fresh as a daisy", "freʃ æz ə ˈdeɪzi", "freʃ æz ə ˈdeɪzi", {
    definition: "full of energy and not tired at all",
    definitionPt: "Cheio de energia e nada cansado.",
    translationPt: "Novinho em folha",
    example: { text: "After a nap, I feel fresh as a ____.", answer: "daisy", wrong: ["daisies", "dizzy", "lazy"], pt: "Depois de um cochilo, eu me sinto novinho em folha." },
    topics: ['feelings', 'health'],
  }),
  p("Out of the woods", "aʊt əv ðə wʊdz", "aʊt əv ðə wʊdz", {
    definition: "no longer in danger or in a difficult situation",
    definitionPt: "Fora de perigo ou de uma situação difícil.",
    translationPt: "Fora de perigo",
    example: { text: "He’s better, but he’s not out of the ____ yet.", answer: "woods", wrong: ["wood", "words", "weeds"], pt: "Ele está melhor, mas ainda não está fora de perigo." },
    topics: ['health'],
  }),
  p("Can't see the forest for the trees", "kænt siː ðə ˈfɔːrɪst fər ðə triːz", "kɑːnt siː ðə ˈfɒrɪst fə ðə triːz", {
    definition: "pay so much attention to small details that you don’t understand the big picture",
    definitionPt: "Prestar tanta atenção aos detalhes que não se entende o quadro geral.",
    translationPt: "Não enxergar o todo",
    example: { text: "You’re worried about small details. You can’t see the forest for the ____.", answer: "trees", wrong: ["tree", "trays", "threes"], pt: "Você está preocupado com detalhezinhos. Não está enxergando o todo." },
    note: "No inglês britânico, diz-se “can’t see the wood for the trees”.",
    topics: ['communication'],
  }),
  p("Turn over a new leaf", "tɝːn ˈoʊvər ə nuː liːf", "tɜːn ˈəʊvər ə njuː liːf", {
    definition: "start to behave in a better way",
    definitionPt: "Começar a se comportar de um jeito melhor.",
    translationPt: "Virar a página, mudar de vida",
    example: { text: "This year, I’m going to turn over a new ____ and exercise every day.", answer: "leaf", wrong: ["leave", "life", "leaves"], pt: "Este ano, vou mudar de vida e fazer exercício todo dia." },
    topics: ['actions'],
  }),
  p("A bird's-eye view", "ə ˈbɝːdz aɪ vjuː", "ə ˈbɜːdz aɪ vjuː", {
    definition: "what you see when you look down at something from a high place",
    definitionPt: "O que se vê olhando algo de cima, de um lugar alto.",
    translationPt: "Uma vista do alto",
    example: { text: "From the castle, you get a bird’s-eye ____ of the park.", answer: "view", wrong: ["views", "eye", "vow"], pt: "Do castelo, você tem uma vista do alto do parque." },
    topics: ['places'],
  }),
  p("The grass is always greener on the other side", "ðə ɡræs ɪz ˈɔːlweɪz ˈɡriːnər ɑːn ði ˈʌðər saɪd", "ðə ɡrɑːs ɪz ˈɔːlweɪz ˈɡriːnər ɒn ði ˈʌðə saɪd", {
    definition: "other people’s lives always seem better than yours, even when they are not",
    definitionPt: "A vida dos outros sempre parece melhor que a sua, mesmo quando não é.",
    translationPt: "A grama do vizinho é sempre mais verde",
    example: { text: "He changes jobs every year. The grass is always ____ on the other side.", answer: "greener", wrong: ["green", "greenest", "grainer"], pt: "Ele muda de emprego todo ano. A grama do vizinho é sempre mais verde." },
    topics: ['feelings'],
  }),
  p("Go nuts", "ɡoʊ nʌts", "ɡəʊ nʌts", {
    definition: "become very excited, happy or angry",
    definitionPt: "Ficar muito animado, feliz ou bravo.",
    translationPt: "Ficar louco, pirar",
    example: { text: "The kids went ____ when they saw the snow.", answer: "nuts", wrong: ["nut", "nets", "notes"], pt: "As crianças piraram quando viram a neve." },
    topics: ['feelings'],
  }),
  p("Squirrel away", "ˈskwɝːəl əˈweɪ", "ˈskwɪrəl əˈweɪ", {
    definition: "keep money or things in a safe or secret place to use later",
    definitionPt: "Guardar dinheiro ou coisas num lugar seguro ou secreto para usar depois.",
    translationPt: "Guardar, fazer um pé-de-meia",
    example: { text: "She squirrels ____ some money every month.", answer: "away", wrong: ["way", "out", "off"], pt: "Ela guarda um dinheirinho todo mês." },
    topics: ['money'],
  }),
  p("Happy as a lark", "ˈhæpi æz ə lɑːrk", "ˈhæpi æz ə lɑːk", {
    definition: "very happy and cheerful",
    definitionPt: "Muito feliz e animado.",
    translationPt: "Feliz da vida",
    example: { text: "Grandpa is happy as a ____ in his garden.", answer: "lark", wrong: ["larks", "dark", "lake"], pt: "O vovô fica feliz da vida no jardim dele." },
    topics: ['feelings'],
  }),
  p("Let your hair down", "let jɔːr her daʊn", "let jɔː heə daʊn", {
    definition: "relax and enjoy yourself without worrying about what others think",
    definitionPt: "Relaxar e se divertir sem se preocupar com o que os outros pensam.",
    translationPt: "Soltar-se, relaxar",
    example: { text: "It’s the weekend! Let your ____ down.", answer: "hair", wrong: ["hairs", "hare", "here"], pt: "É fim de semana! Solte-se." },
    topics: ['feelings', 'hobbies'],
  }),
  p("Get some fresh air", "ɡet sʌm freʃ er", "ɡet sʌm freʃ eə", {
    definition: "go outside, especially after being inside for a long time",
    definitionPt: "Sair para fora, principalmente depois de muito tempo num lugar fechado.",
    translationPt: "Tomar um ar",
    example: { text: "You’ve been inside all day. Go out and get some fresh ____.", answer: "air", wrong: ["airs", "hair", "area"], pt: "Você ficou dentro de casa o dia todo. Saia e vá tomar um ar." },
    topics: ['health'],
  }),
  p("Recharge your batteries", "riːˈtʃɑːrdʒ jɔːr ˈbætəriz", "riːˈtʃɑːdʒ jɔː ˈbætəriz", {
    definition: "rest so that you get your energy back",
    definitionPt: "Descansar para recuperar a energia.",
    translationPt: "Recarregar as energias",
    example: { text: "A week in the mountains will recharge your ____.", answer: "batteries", wrong: ["battery", "bakeries", "buttons"], pt: "Uma semana nas montanhas vai recarregar as suas energias." },
    topics: ['health'],
  }),
]

const dlg1: Sense = dialogue("central-park-walk-with-a-volunteer", "A walk in Central Park with a volunteer", {
  cefr: 'B2',
  summaryPt: "Com uma voluntária do parque: os números dos postes, quem cuida do parque, lagos artificiais, os olmos do Mall, o bosque e os passarinhos, a folhagem, o barco a remo, o carrossel, os corredores e um esquilo",
  topics: ['nature', 'places'],
  dialogue: {
    scene: "A volunteer from the group that takes care of Central Park shows you her favorite corners of the park.",
    scenePt: "Uma voluntária do grupo que cuida do Central Park mostra para você os cantos favoritos dela no parque.",
    partner: { name: "Hannah, a Central Park volunteer", icon: "🌳" },
    turns: [
      { speaker: 'them', text: "Welcome to Central Park! I’m Hannah, a volunteer. Ready for a walk?", pt: "Bem-vindo ao Central Park! Eu sou a Hannah, voluntária. Pronto para uma caminhada?" },
      { speaker: 'you', text: "Ready! But this park is enormous. How do people not get lost?", pt: "Pronto! Mas este parque é enorme. Como as pessoas não se perdem?", wrong: ["Ready! But this park is enormous. How people don’t get lost?", "Ready! But this park is enormous. How do people not gets lost?", "Ready! But this park is enormous. How do people not get lose?"] },
      { speaker: 'them', text: "Easy trick: look at the posts with lights on top.", pt: "Truque fácil: olhe os postes com luz em cima." },
      { speaker: 'you', text: "Oh, I read about that! Each ____ has a number that shows where you are.", answer: "lamppost", wrong: ["lampposts", "lampshade", "postman"], pt: "Ah, li sobre isso! Cada poste de luz tem um número que mostra onde você está." },
      { speaker: 'them', text: "Exactly. The first numbers tell you the nearest street. And do you know who takes care of all this?", pt: "Exatamente. Os primeiros números dizem a rua mais próxima. E você sabe quem cuida de tudo isso?" },
      { speaker: 'you', text: "I think the ____ takes care of the park’s trees and lawns.", answer: "conservancy", wrong: ["conservatory", "conversation", "conservative"], pt: "Acho que a entidade de conservação cuida das árvores e dos gramados do parque." },
      { speaker: 'them', text: "Right, that’s us. And here’s a secret: nothing here is natural.", pt: "Isso, somos nós. E aqui vai um segredo: nada aqui é natural." },
      { speaker: 'you', text: "So, believe it or not, all the lakes in the park are ____!", answer: "man-made", wrong: ["man-make", "handmade", "made-up"], pt: "Então, acredite se quiser, todos os lagos do parque são artificiais!" },
      { speaker: 'them', text: "Yes! The rocks are real, but the designers moved tons of earth.", pt: "Sim! As pedras são de verdade, mas os projetistas mudaram toneladas de terra de lugar." },
      { speaker: 'you', text: "Wow. So every hill and lake here is ____; nothing is natural.", answer: "landscaped", wrong: ["landscapes", "landslide", "escaped"], pt: "Uau. Então cada morro e lago aqui tem paisagismo; nada é natural." },
      { speaker: 'them', text: "That’s right. But fifty years ago, it looked terrible.", pt: "Isso mesmo. Mas cinquenta anos atrás, estava horrível." },
      { speaker: 'you', text: "I saw photos. In the 1970s, the park was dirty and ____.", answer: "overgrown", wrong: ["overgrew", "overflown", "outgrown"], pt: "Eu vi fotos. Nos anos 1970, o parque estava sujo e tomado pelo mato." },
      { speaker: 'them', text: "Now look at this walk, the Mall. See these tall trees?", pt: "Agora olhe esta alameda, o Mall. Está vendo essas árvores altas?" },
      { speaker: 'you', text: "Beautiful! Old American ____ line the Mall like a green roof.", answer: "elms", wrong: ["elm", "elks", "helms"], pt: "Lindo! Olmos americanos antigos ladeiam o Mall como um teto verde." },
      { speaker: 'them', text: "Lovely, right? Let’s go into the Ramble now. It’s like a small forest.", pt: "Lindo, né? Vamos entrar no Ramble agora. É como uma pequena floresta." },
      { speaker: 'you', text: "I love it here. The paths ____ through the woods.", answer: "meander", wrong: ["meanders", "meaning", "mender"], pt: "Adoro aqui. Os caminhos serpenteiam pelo bosque." },
      { speaker: 'them', text: "Listen! Can you hear the birds?", pt: "Escute! Está ouvindo os passarinhos?" },
      { speaker: 'you', text: "Yes! The birds were ____ when we arrived this morning, too.", answer: "chirping", wrong: ["chirped", "chipping", "chirp"], pt: "Sim! Os passarinhos estavam piando quando a gente chegou hoje de manhã também." },
      { speaker: 'them', text: "More than two hundred kinds of birds visit the park. And in the fall, it’s even prettier.", pt: "Mais de duzentas espécies de aves visitam o parque. E no outono fica ainda mais bonito." },
      { speaker: 'you', text: "I know. In October, the park’s ____ turns red and gold.", answer: "foliage", wrong: ["foliages", "folio", "follower"], pt: "Eu sei. Em outubro, a folhagem do parque fica vermelha e dourada." },
      { speaker: 'them', text: "Here’s the lake. Do you want to row?", pt: "Aqui está o lago. Quer remar?" },
      { speaker: 'you', text: "Again? Yesterday we rented a ____ for an hour on the lake, and we went in circles!", answer: "rowboat", wrong: ["rowboats", "robot", "row"], pt: "De novo? Ontem a gente alugou um barco a remo por uma hora no lago, e a gente andou em círculos!" },
      { speaker: 'them', text: "Ha! Then let’s go see the carousel instead.", pt: "Ha! Então vamos ver o carrossel." },
      { speaker: 'you', text: "Good idea. The old ____ has fifty-seven wooden horses, right?", answer: "carousel", wrong: ["carousels", "casserole", "caravan"], pt: "Boa ideia. O carrossel antigo tem cinquenta e sete cavalinhos de madeira, né?" },
      { speaker: 'them', text: "Yes! Now, see all those runners?", pt: "Sim! Agora, está vendo todos aqueles corredores?" },
      { speaker: 'you', text: "So many! Hundreds of ____ run around the reservoir every morning.", answer: "joggers", wrong: ["jogger", "jugglers", "jockeys"], pt: "Quantos! Centenas de corredores dão a volta no reservatório toda manhã." },
      { speaker: 'them', text: "I’m one of them. Do you want to sit for a minute?", pt: "Eu sou um deles. Quer sentar um minuto?" },
      { speaker: 'you', text: "Sure. I love to sit on a bench and ____.", answer: "people-watch", wrong: ["people-watched", "people-watches", "watch-people"], pt: "Claro. Adoro sentar num banco e ver gente passar." },
      { speaker: 'them', text: "Me too! Are you hungry? There are food carts everywhere.", pt: "Eu também! Está com fome? Tem carrinho de comida em todo canto." },
      { speaker: 'you', text: "I already ate. I bought a hot ____ from a cart at the entrance.", answer: "pretzel", wrong: ["pretzels", "pressure", "pencil"], pt: "Já comi. Comprei um pretzel quentinho num carrinho na entrada." },
      { speaker: 'them', text: "Good choice. Oh, look at that!", pt: "Boa escolha. Ah, olha aquilo!" },
      { speaker: 'you', text: "Ha! A squirrel ____ up the tree with a nut.", answer: "scampered", wrong: ["scamper", "scampi", "stamped"], pt: "Ha! Um esquilo subiu correndo a árvore com uma noz." },
    ],
  },
})

export const centralParkDialogues: Sense[] = [dlg1]

const seamus = { name: "Seamus, o cocheiro das charretes", icon: "🐴" }

const boss1: Dialogue = {
  scene: "Seamus has driven a horse carriage in Central Park for forty years, and his horse is called Murphy. He wants you to take a ride, but you think horses shouldn’t work in city traffic. He wants to debate.",
  scenePt: "O Seamus conduz uma charrete no Central Park há quarenta anos, e o cavalo dele se chama Murphy. Ele quer que você faça um passeio, mas você acha que cavalos não deveriam trabalhar no trânsito da cidade. Ele quer debater.",
  partner: seamus,
  turns: [
    { speaker: 'them', text: "Ah, a tourist! A ride in my carriage? Fifty minutes of pure old New York.", pt: "Ah, um turista! Um passeio na minha charrete? Cinquenta minutos da Nova York antiga de verdade." },
    { speaker: 'you', text: "No, thanks. I don’t think horses should work in city traffic.", pt: "Não, obrigado. Não acho que cavalos deveriam trabalhar no trânsito da cidade.", wrong: ["No, thanks. I don’t think horses should to work in city traffic.", "No, thanks. I not think horses should work in city traffic.", "No, thanks. I don’t think horses should working in the city traffics."] },
    { speaker: 'them', text: "Nonsense! Horses have pulled carriages here for a hundred and fifty years. It’s tradition!", pt: "Bobagem! Cavalos puxam charretes aqui há cento e cinquenta anos. É tradição!" },
    { speaker: 'you', text: "But it’s ninety degrees today. I’m ____ in this sun. Imagine the horse!", answer: "wilting", wrong: ["wilted", "wilt", "willing"], pt: "Mas está fazendo mais de trinta graus hoje. Estou murchando neste sol. Imagine o cavalo!" },
    { speaker: 'them', text: "My horse, Murphy, has a fan in his stable and five weeks of vacation a year!", pt: "O meu cavalo, o Murphy, tem ventilador no estábulo e cinco semanas de férias por ano!" },
    { speaker: 'you', text: "Lucky Murphy. But the park is a green ____ in the middle of the city, and the streets around it are full of cars.", answer: "oasis", wrong: ["oases", "basis", "office"], pt: "Sortudo, o Murphy. Mas o parque é um oásis verde no meio da cidade, e as ruas em volta estão cheias de carros." },
    { speaker: 'them', text: "So what? Tourists love the carriages. They want something romantic.", pt: "E daí? Os turistas adoram as charretes. Eles querem algo romântico." },
    { speaker: 'you', text: "They can have romance without horses. There are more ____ than horse carriages now.", answer: "pedicabs", wrong: ["pedicab", "pedestals", "peddlers"], pt: "Eles podem ter romance sem cavalos. Agora há mais bicitáxis do que charretes." },
    { speaker: 'them', text: "Pedicabs! Those guys charge you two hundred dollars for ten minutes!", pt: "Bicitáxis! Aqueles caras cobram duzentos dólares por dez minutos!" },
    { speaker: 'you', text: "Some do. But yesterday we took a ____ to the other side of the park for a fair price.", answer: "pedicab", wrong: ["pedicabs", "pelican", "medical"], pt: "Alguns cobram. Mas ontem a gente pegou um bicitáxi até o outro lado do parque por um preço justo." },
    { speaker: 'them', text: "Bah. The park was designed for carriages, you know. Look at the curvy roads!", pt: "Ah. O parque foi projetado para charretes, sabia? Olhe as ruas cheias de curvas!" },
    { speaker: 'you', text: "True. In 1858, the designers wanted a ____ park in the city, with carriages and horses.", answer: "bucolic", wrong: ["bubonic", "bucket", "colic"], pt: "É verdade. Em 1858, os projetistas queriam um parque campestre na cidade, com charretes e cavalos." },
    { speaker: 'them', text: "Exactly! So the carriages belong here.", pt: "Exatamente! Então as charretes pertencem a este lugar." },
    { speaker: 'you', text: "In 1858, yes. But today the park is a ____ green space, longer than four kilometers, and most people walk or bike.", answer: "sprawling", wrong: ["sprawled", "sprinkling", "crawling"], pt: "Em 1858, sim. Mas hoje o parque é um espaço verde extenso, com mais de quatro quilômetros, e a maioria das pessoas anda a pé ou de bicicleta." },
    { speaker: 'them', text: "Walking, walking. Old people can’t walk four kilometers!", pt: "Andar, andar. Os idosos não conseguem andar quatro quilômetros!" },
    { speaker: 'you', text: "Then they can go slowly. My grandma and I strolled ____ through the park after breakfast.", answer: "leisurely", wrong: ["leisure", "lonely", "legally"], pt: "Então eles podem ir devagar. Eu e a minha avó passeamos sem pressa pelo parque depois do café da manhã." },
    { speaker: 'them', text: "Hmph. And what about me? Forty years with horses. What job can I do?", pt: "Hum. E eu? Quarenta anos com cavalos. Que trabalho eu posso fazer?" },
    { speaker: 'you', text: "You know the park better than anyone. You could give walking tours or drive an electric carriage.", pt: "Você conhece o parque melhor que ninguém. Poderia fazer passeios a pé ou dirigir uma charrete elétrica.", wrong: ["You know the park better than anyone. You could giving walking tours or drive an electric carriage.", "You know the park more better than anyone. You could give walking tours or driving an electric carriage.", "You know the park better than anyone. You can to give walking tours or drive a electric carriage."] },
    { speaker: 'them', text: "An electric carriage? Like a golf cart with a fake horse?", pt: "Charrete elétrica? Tipo um carrinho de golfe com um cavalo de mentira?" },
    { speaker: 'you', text: "Why not? Turn over a new ____! And Murphy can retire on a farm.", answer: "leaf", wrong: ["leave", "life", "leaves"], pt: "Por que não? Vire a página! E o Murphy pode se aposentar num sítio." },
    { speaker: 'them', text: "Murphy on a farm… eating grass all day…", pt: "O Murphy num sítio… comendo grama o dia inteiro…" },
    { speaker: 'you', text: "Exactly. He’d be happy as a ____.", answer: "lark", wrong: ["larks", "dark", "lake"], pt: "Exatamente. Ele ficaria feliz da vida." },
    { speaker: 'them', text: "Ha! You’re a tough one. Maybe I’ll think about it. But today, Murphy works.", pt: "Ha! Você é duro na queda. Talvez eu pense no assunto. Mas hoje o Murphy trabalha." },
  ],
}

const boss2: Dialogue = {
  scene: "You’re having a picnic on the grass when Murphy, Seamus’s horse, escapes and eats half of your lunch. Seamus runs over to apologize. Time to negotiate.",
  scenePt: "Você está fazendo um piquenique na grama quando o Murphy, o cavalo do Seamus, escapa e come metade do seu almoço. O Seamus vem correndo pedir desculpas. Hora de negociar.",
  partner: seamus,
  turns: [
    { speaker: 'them', text: "Murphy! No! Oh no… I’m so sorry. Was that your lunch?", pt: "Murphy! Não! Ah, não… Me desculpe. Esse era o seu almoço?" },
    { speaker: 'you', text: "Yes! We had a ____ on the Great Lawn, and your horse ate half of it!", answer: "picnic", wrong: ["picnics", "panic", "pinch"], pt: "Sim! A gente fez um piquenique no Great Lawn, e o seu cavalo comeu metade!" },
    { speaker: 'them', text: "He loves sandwiches. And apples. And… is that a pretzel?", pt: "Ele adora sanduíche. E maçã. E… isso é um pretzel?" },
    { speaker: 'you', text: "It was. I bought a hot ____ from a cart at the entrance. Now look at it.", answer: "pretzel", wrong: ["pretzels", "pressure", "pencil"], pt: "Era. Comprei um pretzel quentinho num carrinho na entrada. Agora olha só." },
    { speaker: 'them', text: "I’m really sorry. How can I fix this?", pt: "Sinto muito mesmo. Como posso resolver isso?" },
    { speaker: 'you', text: "You can start by holding him. He’s still eating my strawberries!", pt: "Você pode começar segurando ele. Ele ainda está comendo os meus morangos!", wrong: ["You can start by hold him. He’s still eating my strawberries!", "You can starting holding him. He’s still eat my strawberries!", "You can start for holding him. He still eating my strawberries!"] },
    { speaker: 'them', text: "Murphy, come! There. He’s calm now. Where did he come from?", pt: "Murphy, vem! Pronto. Agora ele está calmo. De onde ele veio?" },
    { speaker: 'you', text: "Something ____ in the bushes behind us, and then this big head appeared!", answer: "rustled", wrong: ["rustle", "wrestled", "rusted"], pt: "Alguma coisa fez barulho nos arbustos atrás de nós, e aí apareceu esta cabeçona!" },
    { speaker: 'them', text: "He escaped while I was buying coffee. My fault.", pt: "Ele fugiu enquanto eu comprava café. Culpa minha." },
    { speaker: 'you', text: "What a day. First our frisbee disappeared into a ____, and now a horse ate our lunch!", answer: "thicket", wrong: ["thickets", "ticket", "thick"], pt: "Que dia. Primeiro o nosso frisbee sumiu numa moita, e agora um cavalo comeu o nosso almoço!" },
    { speaker: 'them', text: "Let me pay for your lunch. Twenty dollars?", pt: "Deixe eu pagar o seu almoço. Vinte dólares?" },
    { speaker: 'you', text: "Twenty? Today, even a ____ stole a piece of my sandwich. Everybody’s eating my lunch!", answer: "pigeon", wrong: ["pigeons", "pidgin", "person"], pt: "Vinte? Hoje até um pombo roubou um pedaço do meu sanduíche. Todo mundo está comendo o meu almoço!" },
    { speaker: 'them', text: "Ha! OK, what do you want?", pt: "Ha! Tá, o que você quer?" },
    { speaker: 'you', text: "I have a better idea than money: a free ride in your carriage.", pt: "Tenho uma ideia melhor que dinheiro: um passeio grátis na sua charrete.", wrong: ["I have a better idea that money: a free ride in your carriage.", "I have a more good idea than money: a free ride in your carriage.", "I have a better idea than money: a ride free in your carriage."] },
    { speaker: 'them', text: "But you hate the carriages! OK, OK. A short ride. Thirty minutes.", pt: "Mas você odeia as charretes! Tá, tá. Um passeio curto. Trinta minutos." },
    { speaker: 'you', text: "Fifty. My feet hurt. We ____ around the park all afternoon.", answer: "meandered", wrong: ["meander", "meaning", "mended"], pt: "Cinquenta. Os meus pés estão doendo. A gente andou sem rumo pelo parque a tarde toda." },
    { speaker: 'them', text: "Fine, fifty minutes. But we go slowly. Murphy just had a big lunch.", pt: "Tá bom, cinquenta minutos. Mas a gente vai devagar. O Murphy acabou de almoçar bem." },
    { speaker: 'you', text: "Perfect. Murphy and I can both take a ____.", answer: "breather", wrong: ["breath", "breathe", "brother"], pt: "Perfeito. Eu e o Murphy podemos dar uma pausa." },
    { speaker: 'them', text: "Ha! Where do you want to go?", pt: "Ha! Aonde você quer ir?" },
    { speaker: 'you', text: "To the castle. From there, you get a bird’s-eye ____ of the park.", answer: "view", wrong: ["views", "eye", "vow"], pt: "Até o castelo. De lá, você tem uma vista do alto do parque." },
    { speaker: 'them', text: "Good choice. And on the way, we pass the old stone bridge.", pt: "Boa escolha. E no caminho a gente passa pela ponte antiga de pedra." },
    { speaker: 'you', text: "I love that one. The old bridge is covered in ____.", answer: "ivy", wrong: ["ivory", "envy", "ivies"], pt: "Adoro aquela. A ponte antiga está coberta de hera." },
    { speaker: 'them', text: "Ha! You know the park. Climb in! Murphy, say sorry.", pt: "Ha! Você conhece o parque. Pode subir! Murphy, peça desculpas." },
    { speaker: 'you', text: "Apology accepted, Murphy. After this ride, I’ll feel fresh as a ____.", answer: "daisy", wrong: ["daisies", "dizzy", "lazy"], pt: "Desculpas aceitas, Murphy. Depois deste passeio, vou ficar novinho em folha." },
    { speaker: 'them', text: "That’s the spirit! Off we go!", pt: "É assim que se fala! Vamos lá!" },
  ],
}

export const centralParkBosses: Dialogue[] = [boss1, boss2]
