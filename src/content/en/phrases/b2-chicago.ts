import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Chicago (B2): idioms and expressions, one long dialogue (an architecture boat tour) and the boss conversations
// (a friendly but heated pizza debate and a town hall about potholes and trains). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const chicagoPhrases: Sense[] = [
  p("The Windy City", "ðə ˈwɪndi ˈsɪti", "ðə ˈwɪndi ˈsɪti", {
    definition: "a famous nickname for Chicago",
    definitionPt: "Um apelido famoso de Chicago.",
    translationPt: "A Cidade dos Ventos",
    example: { text: "They call it the Windy ____.", answer: "City", accepted: ["city"], wrong: ["Town", "Cities", "Sitty"], pt: "Chamam de Cidade dos Ventos." },
    topics: ['places'],
  }),
  p("Rise from the ashes", "raɪz frəm ði ˈæʃɪz", "raɪz frəm ði ˈæʃɪz", {
    definition: "become strong again after being destroyed",
    definitionPt: "Voltar a ser forte depois de ter sido destruído.",
    translationPt: "Renascer das cinzas",
    example: { text: "After the fire, the city rose from the ____.", answer: "ashes", wrong: ["ash", "aches", "axes"], pt: "Depois do incêndio, a cidade renasceu das cinzas." },
    topics: ['places', 'communication'],
  }),
  p("To each their own", "tə iːtʃ ðer oʊn", "tə iːtʃ ðeər əʊn", {
    definition: "everyone has the right to like different things",
    definitionPt: "Cada um tem o direito de gostar de coisas diferentes.",
    translationPt: "Cada um com o seu gosto",
    example: { text: "You like ketchup? Well, to each their ____.", answer: "own", wrong: ["one", "owner", "owns"], pt: "Você gosta de ketchup? Bom, cada um com o seu gosto." },
    topics: ['communication'],
  }),
  p("Hands down", "hændz daʊn", "hændz daʊn", {
    definition: "without any doubt; easily",
    definitionPt: "Sem nenhuma dúvida; com folga.",
    translationPt: "Disparado, sem dúvida",
    example: { text: "This is hands ____ the best pizza.", answer: "down", wrong: ["up", "dawn", "town"], pt: "Esta é disparado a melhor pizza." },
    topics: ['communication'],
  }),
  p("Over my dead body!", "ˈoʊvɚ maɪ ded ˈbɑːdi", "ˈəʊvə maɪ ded ˈbɒdi", {
    definition: "I will never allow that",
    definitionPt: "Eu nunca vou permitir isso.",
    translationPt: "Só por cima do meu cadáver!",
    example: { text: "Ketchup on a hot dog? Over my dead ____!", answer: "body", wrong: ["bones", "bodies", "buddy"], pt: "Ketchup no cachorro-quente? Só por cima do meu cadáver!" },
    topics: ['communication'],
  }),
  p("Talk is cheap", "tɔːk ɪz tʃiːp", "tɔːk ɪz tʃiːp", {
    definition: "it’s easy to promise things; doing them is what matters",
    definitionPt: "É fácil prometer; o que importa é fazer.",
    translationPt: "Falar é fácil",
    example: { text: "Talk is ____; show me results.", answer: "cheap", wrong: ["chip", "sheep", "cheaper"], pt: "Falar é fácil; me mostre resultados." },
    topics: ['communication'],
  }),
  p("Walk the walk", "wɔːk ðə wɔːk", "wɔːk ðə wɔːk", {
    definition: "do what you say you will do, not only talk about it",
    definitionPt: "Fazer o que você diz que vai fazer, não só falar.",
    translationPt: "Fazer o que se fala",
    example: { text: "You talk the talk, but can you walk the ____?", answer: "walk", wrong: ["work", "wall", "walks"], pt: "Você fala bonito, mas consegue fazer o que fala?" },
    topics: ['communication'],
  }),
  p("Make or break", "meɪk ɔːr breɪk", "meɪk ɔː breɪk", {
    definition: "something that will cause either great success or complete failure",
    definitionPt: "Algo que vai causar ou um grande sucesso ou um fracasso total.",
    translationPt: "Tudo ou nada, decisivo",
    example: { text: "This winter is make or ____ for the trains.", answer: "break", wrong: ["brake", "bake", "breaks"], pt: "Este inverno é decisivo para os trens." },
    topics: ['communication'],
  }),
  p("Kick the can down the road", "kɪk ðə kæn daʊn ðə roʊd", "kɪk ðə kæn daʊn ðə rəʊd", {
    definition: "delay dealing with a problem, so it stays for later",
    definitionPt: "Adiar a solução de um problema, deixando para depois.",
    translationPt: "Empurrar com a barriga",
    example: { text: "Stop kicking the can down the ____.", answer: "road", wrong: ["rod", "roads", "load"], pt: "Pare de empurrar com a barriga." },
    topics: ['communication'],
  }),
  p("A piece of the pie", "ə piːs əv ðə paɪ", "ə piːs əv ðə paɪ", {
    definition: "a share of the money or the benefits",
    definitionPt: "Uma parte do dinheiro ou dos benefícios.",
    translationPt: "Uma fatia do bolo",
    example: { text: "Every ward wants a piece of the ____.", answer: "pie", wrong: ["pea", "pies", "pipe"], pt: "Todo distrito quer uma fatia do bolo." },
    topics: ['money'],
  }),
  p("The proof is in the pudding", "ðə pruːf ɪz ɪn ðə ˈpʊdɪŋ", "ðə pruːf ɪz ɪn ðə ˈpʊdɪŋ", {
    definition: "you can only judge something after you try it",
    definitionPt: "Só dá para julgar algo depois de experimentar.",
    translationPt: "Só experimentando para saber",
    example: { text: "Don’t trust the ads. The proof is in the ____.", answer: "pudding", wrong: ["padding", "putting", "puddings"], pt: "Não confie nos anúncios. Só experimentando para saber." },
    topics: ['communication', 'food'],
  }),
  p("Don’t knock it till you’ve tried it", "doʊnt nɑːk ɪt tɪl juv traɪd ɪt", "dəʊnt nɒk ɪt tɪl juːv traɪd ɪt", {
    definition: "don’t criticize something before you experience it",
    definitionPt: "Não critique algo antes de experimentar.",
    translationPt: "Não critique antes de provar",
    example: { text: "Don’t knock it till you’ve ____ it.", answer: "tried", wrong: ["tired", "try", "tied"], pt: "Não critique antes de provar." },
    topics: ['communication', 'food'],
  }),
  p("Stick your neck out", "stɪk jʊr nek aʊt", "stɪk jɔː nek aʊt", {
    definition: "take a risk by saying or doing something others might not like",
    definitionPt: "Correr um risco dizendo ou fazendo algo que os outros podem não gostar.",
    translationPt: "Arriscar o pescoço",
    example: { text: "No politician wants to stick their ____ out for the trains.", answer: "neck", wrong: ["nick", "necks", "deck"], pt: "Nenhum político quer arriscar o pescoço pelos trens." },
    topics: ['communication'],
  }),
  p("Read between the lines", "riːd bɪˈtwiːn ðə laɪnz", "riːd bɪˈtwiːn ðə laɪnz", {
    definition: "understand the hidden meaning of what someone says",
    definitionPt: "Entender o sentido escondido do que alguém diz.",
    translationPt: "Ler nas entrelinhas",
    example: { text: "Read between the ____: he has no plan.", answer: "lines", wrong: ["lions", "lanes", "line"], pt: "Leia nas entrelinhas: ele não tem plano nenhum." },
    topics: ['communication'],
  }),
  p("You’ve got my vote", "juv ɡɑːt maɪ voʊt", "juːv ɡɒt maɪ vəʊt", {
    definition: "I support you or your idea",
    definitionPt: "Eu apoio você ou a sua ideia.",
    translationPt: "Você tem o meu voto",
    example: { text: "Fix the trains, and you’ve got my ____.", answer: "vote", wrong: ["boat", "note", "votes"], pt: "Conserte os trens, e você tem o meu voto." },
    topics: ['communication'],
  }),
]

const dlg1: Sense = dialogue("chicago-architecture-boat-tour", "An architecture boat tour", {
  cefr: 'B2',
  summaryPt: "Num barco pelo rio: o grande incêndio, vigas de aço, ponte levadiça, o trem elevado e bares clandestinos",
  topics: ['places', 'transport'],
  dialogue: {
    scene: "You take a boat tour on the river to see the city’s famous buildings. The guide tells the story of the city, and you make plans for the night.",
    scenePt: "Você faz um passeio de barco pelo rio para ver os prédios famosos da cidade. O guia conta a história da cidade, e você faz planos para a noite.",
    partner: { name: "Marcus, the boat tour guide", icon: "⛴️" },
    turns: [
      { speaker: 'them', text: "Welcome aboard the architecture tour!", pt: "Bem-vindos a bordo do passeio de arquitetura!" },
      { speaker: 'you', text: "Thanks! It’s so windy. They call it the Windy ____, right?", answer: "City", accepted: ["city"], wrong: ["Town", "Cities", "Sitty"], pt: "Obrigado! Está ventando muito. Chamam de Cidade dos Ventos, né?" },
      { speaker: 'them', text: "Yes! Some say the name came from politicians who talked too much. Oh! Your hat!", pt: "Sim! Tem gente que diz que o nome veio dos políticos que falavam demais. Ah! O seu chapéu!" },
      { speaker: 'you', text: "No! A ____ of wind took my hat into the river!", answer: "gust", wrong: ["guest", "dust", "gusts"], pt: "Não! Uma rajada de vento levou o meu chapéu para o rio!" },
      { speaker: 'them', text: "Sorry, it’s gone. Anyway, look around. Do you know why most buildings here are so new?", pt: "Sinto muito, já era. Enfim, olhem em volta. Sabem por que a maioria dos prédios aqui é tão nova?" },
      { speaker: 'you', text: "Yes. In 1871, a huge fire ____ the city.", answer: "engulfed", wrong: ["engulf", "ingested", "enrolled"], pt: "Sei. Em 1871, um incêndio enorme tomou conta da cidade." },
      { speaker: 'them', text: "Exactly. And then the city rebuilt everything.", pt: "Exatamente. E depois a cidade reconstruiu tudo." },
      { speaker: 'you', text: "After the fire, the city rose from the ____.", answer: "ashes", wrong: ["ash", "aches", "axes"], pt: "Depois do incêndio, a cidade renasceu das cinzas." },
      { speaker: 'them', text: "And with a new technology that changed the world.", pt: "E com uma tecnologia nova que mudou o mundo." },
      { speaker: 'you', text: "Steel! Steel ____ hold up the tallest buildings.", answer: "girders", wrong: ["girdles", "girder", "guiders"], pt: "Aço! Vigas de aço sustentam os prédios mais altos." },
      { speaker: 'them', text: "Right. Here’s a fun fact: this river flows backwards.", pt: "Isso. Uma curiosidade: este rio corre ao contrário." },
      { speaker: 'you', text: "I read about it. Engineers ____ the river so it flows away from the lake.", answer: "rerouted", wrong: ["rooted", "reroute", "rerun"], pt: "Li sobre isso. Os engenheiros desviaram o rio para ele correr para longe do lago." },
      { speaker: 'them', text: "Now we have to stop for a moment...", pt: "Agora vamos ter que parar um pouco..." },
      { speaker: 'you', text: "Look! The ____ is going up for a sailboat.", answer: "drawbridge", wrong: ["drawbridges", "footbridge", "drawback"], pt: "Olha! A ponte levadiça está subindo para um veleiro." },
      { speaker: 'them', text: "And up there, crossing the bridge, the famous train.", pt: "E lá em cima, atravessando a ponte, o trem famoso." },
      { speaker: 'you', text: "The ____ train runs above the streets downtown, right?", answer: "elevated", wrong: ["elevator", "elated", "elevating"], pt: "O trem elevado passa por cima das ruas do centro, né?" },
      { speaker: 'them', text: "Yes. People who live next to it get used to the noise.", pt: "Sim. Quem mora do lado se acostuma com o barulho." },
      { speaker: 'you', text: "My hotel is next to it. The windows ____ every time the train passes.", answer: "rattle", wrong: ["rattled", "battle", "rustle"], pt: "O meu hotel fica do lado. As janelas chacoalham toda vez que o trem passa." },
      { speaker: 'them', text: "Ha! After the tour, take a walk along the river.", pt: "Ha! Depois do passeio, deem uma caminhada pela beira do rio." },
      { speaker: 'you', text: "Good idea. The ____ is full of cafés and boats.", answer: "riverwalk", wrong: ["riverbed", "boardwalk", "sidewalk"], pt: "Boa ideia. O calçadão do rio é cheio de cafés e barcos." },
      { speaker: 'them', text: "And tonight? I know a secret bar behind a bookshelf.", pt: "E hoje à noite? Conheço um bar secreto atrás de uma estante." },
      { speaker: 'you', text: "Cool! To enter the ____, you need a password, right?", answer: "speakeasy", wrong: ["speaker", "speakers", "speakeasies"], pt: "Legal! Para entrar no bar clandestino, você precisa de uma senha, né?" },
      { speaker: 'them', text: "Right, just like during Prohibition.", pt: "Isso, igualzinho à época da Lei Seca." },
      { speaker: 'you', text: "____ controlled the city in the 1920s, I know.", answer: "Gangsters", accepted: ["gangsters"], wrong: ["Gangster", "Youngsters", "Monsters"], pt: "Os gângsteres controlavam a cidade nos anos 1920, eu sei." },
      { speaker: 'them', text: "And after the bar, some music?", pt: "E depois do bar, um pouco de música?" },
      { speaker: 'you', text: "Last night, we saw a blues band at a small ____ downtown. Tonight, jazz!", answer: "venue", wrong: ["avenue", "menu", "venues"], pt: "Ontem à noite, vimos uma banda de blues numa casa de shows pequena no centro. Hoje, jazz!" },
    ],
  },
})

export const chicagoDialogues: Sense[] = [dlg1]

const sal = { name: "Sal, o pizzaiolo e candidato a vereador", icon: "🍕" }

const boss1: Dialogue = {
  scene: "You go into Sal’s famous pizzeria. Sal is proud of his deep pizza, and you like to tease him. The discussion gets heated, but it’s all in good fun.",
  scenePt: "Você entra na pizzaria famosa do Sal. O Sal tem orgulho da pizza alta dele, e você gosta de provocar. A discussão esquenta, mas é tudo de brincadeira.",
  partner: sal,
  turns: [
    { speaker: 'them', text: "Welcome to Sal’s! The best deep-dish in the city. One large?", pt: "Bem-vindo ao Sal’s! A melhor pizza de massa alta da cidade. Uma grande?" },
    { speaker: 'you', text: "It looks delicious, but tell me: is ____ pizza really pizza?", answer: "deep-dish", wrong: ["deep-fried", "deep dishes", "dishy"], pt: "Parece deliciosa, mas me diz: pizza de massa alta é pizza de verdade?" },
    { speaker: 'them', text: "What?! Of course it is!", pt: "O quê?! Claro que é!" },
    { speaker: 'you', text: "There’s almost a kilo of ____ in this pizza!", answer: "mozzarella", wrong: ["marinara", "mortadella", "mozzarellas"], pt: "Tem quase um quilo de muçarela nesta pizza!" },
    { speaker: 'them', text: "That’s the point!", pt: "Essa é a graça!" },
    { speaker: 'you', text: "Come on, that’s not a pizza; it’s a ____!", answer: "casserole", wrong: ["carousel", "casseroles", "cassette"], pt: "Ah, vai, isso não é pizza; é um ensopado de forno!" },
    { speaker: 'them', text: "Outrageous! You tourists...", pt: "Que absurdo! Vocês turistas..." },
    { speaker: 'you', text: "And look: they put the ____ under the cheese!", answer: "toppings", wrong: ["topping", "tapings", "toppers"], pt: "E olha: eles puseram a cobertura embaixo do queijo!" },
    { speaker: 'them', text: "Because it bakes for forty-five minutes! The cheese on top would burn.", pt: "Porque assa por quarenta e cinco minutos! O queijo por cima queimaria." },
    { speaker: 'you', text: "I still think that ____, the thin crust is better.", answer: "objectively", wrong: ["objective", "obviously", "subjectively"], pt: "Continuo achando que, objetivamente, a massa fina é melhor." },
    { speaker: 'them', text: "Objectively? Taste is never objective!", pt: "Objetivamente? Gosto nunca é objetivo!" },
    { speaker: 'you', text: "OK, fair. Taste is ____ different for everyone.", answer: "subjectively", wrong: ["subjective", "objectively", "successively"], pt: "Tá, justo. O gosto é subjetivamente diferente para cada um." },
    { speaker: 'them', text: "And you’re from Brazil! What do you know about pizza?", pt: "E você é do Brasil! O que você entende de pizza?" },
    { speaker: 'you', text: "A lot! And thin-crust pizza is ____ here. Locals eat it all the time.", answer: "underrated", wrong: ["overrated", "underpaid", "undertaken"], pt: "Muita coisa! E a pizza de massa fina é subestimada aqui. Os moradores comem o tempo todo." },
    { speaker: 'them', text: "Well... that’s true. Most of us eat thin crust at home.", pt: "Bom... é verdade. A maioria de nós come massa fina em casa." },
    { speaker: 'you', text: "See? But you’re ____; you own a pizza restaurant!", answer: "biased", wrong: ["based", "baked", "basted"], pt: "Viu? Mas você é parcial; é dono de uma pizzaria!" },
    { speaker: 'them', text: "Ha! Fine. Next question: hot dogs. Ketchup or no ketchup?", pt: "Ha! Tá bom. Próxima pergunta: cachorro-quente. Com ou sem ketchup?" },
    { speaker: 'you', text: "Real fans only put ____ on their hot dogs, never ketchup.", answer: "mustard", wrong: ["mustache", "custard", "mustards"], pt: "Os fãs de verdade só põem mostarda no cachorro-quente, nunca ketchup." },
    { speaker: 'them', text: "Finally, something we agree on!", pt: "Finalmente, uma coisa em que concordamos!" },
    { speaker: 'you', text: "And a local hot dog has bright green ____, right?", answer: "relish", wrong: ["radish", "relief", "rubbish"], pt: "E o cachorro-quente local tem picles moído verde-vivo, né?" },
    { speaker: 'them', text: "Right! Now, just try one slice before you judge.", pt: "Isso! Agora, prova só uma fatia antes de julgar." },
    { speaker: 'you', text: "OK, OK. Don’t knock it till you’ve ____ it.", answer: "tried", wrong: ["tired", "try", "tied"], pt: "Tá, tá. Não critique antes de provar." },
    { speaker: 'them', text: "So? What do you think?", pt: "E aí? O que achou?" },
    { speaker: 'you', text: "Hmm... The crust is ____ and buttery. I like it!", answer: "flaky", wrong: ["flaxy", "flakes", "freaky"], pt: "Hmm... A massa é folhada e amanteigada. Gostei!" },
    { speaker: 'them', text: "So, is it the best pizza in the world?", pt: "E então, é a melhor pizza do mundo?" },
    { speaker: 'you', text: "This is hands ____ the best... casserole I’ve ever eaten!", answer: "down", wrong: ["up", "dawn", "town"], pt: "Esta é disparado o melhor... ensopado de forno que eu já comi!" },
    { speaker: 'them', text: "Ha! Get out of my restaurant! Just kidding. Dessert is on me.", pt: "Ha! Fora do meu restaurante! Brincadeira. A sobremesa é por minha conta." },
  ],
}

const boss2: Dialogue = {
  scene: "Sal is running for alderman. At a town hall in your friend’s ward, he promises to fix every pothole. You stand up to ask about the trains.",
  scenePt: "O Sal é candidato a vereador. Numa reunião no distrito do seu amigo, ele promete tapar todos os buracos. Você se levanta para perguntar sobre os trens.",
  partner: sal,
  turns: [
    { speaker: 'them', text: "My plan is simple: I’ll fix every pothole in this ward! Vote Sal!", pt: "O meu plano é simples: vou tapar todos os buracos deste distrito! Vote no Sal!" },
    { speaker: 'you', text: "I agree, potholes are a ____ problem in this city.", answer: "chronic", wrong: ["chronicle", "chromic", "comic"], pt: "Concordo, os buracos são um problema crônico nesta cidade." },
    { speaker: 'them', text: "So I’ll repave every street!", pt: "Então vou recapear todas as ruas!" },
    { speaker: 'you', text: "They ____ my friend’s street, and it was full of holes again in March.", answer: "repaved", wrong: ["repaid", "repave", "paved"], pt: "Recapearam a rua do meu amigo, e em março ela estava cheia de buracos de novo." },
    { speaker: 'them', text: "Then we repave it again!", pt: "Então a gente recapeia de novo!" },
    { speaker: 'you', text: "Every year? That’s just kicking the can down the ____.", answer: "road", wrong: ["rod", "roads", "load"], pt: "Todo ano? Isso é só empurrar com a barriga." },
    { speaker: 'them', text: "OK, smart guy. What would you do?", pt: "Tá, espertinho. O que você faria?" },
    { speaker: 'you', text: "Public ____ is the fastest way downtown, but nobody invests in it.", answer: "transit", wrong: ["transition", "transits", "traffic"], pt: "O transporte público é o jeito mais rápido de ir ao centro, mas ninguém investe nele." },
    { speaker: 'them', text: "The trains? They’re fine.", pt: "Os trens? Estão ótimos." },
    { speaker: 'you', text: "They’re not. The trains are ____ late.", answer: "chronically", wrong: ["chronic", "chronologically", "comically"], pt: "Não estão. Os trens estão cronicamente atrasados." },
    { speaker: 'them', text: "So people should drive.", pt: "Então as pessoas que vão de carro." },
    { speaker: 'you', text: "That’s what happened. ____ fell when the trains became slow and dirty.", answer: "Ridership", accepted: ["ridership"], wrong: ["Readership", "Leadership", "Riders"], pt: "Foi o que aconteceu. O número de passageiros caiu quando os trens ficaram lentos e sujos." },
    { speaker: 'them', text: "Money is limited, you know.", pt: "O dinheiro é limitado, sabe." },
    { speaker: 'you', text: "I know. The city ____ the trains for years.", answer: "underfunded", wrong: ["underfund", "unfounded", "refunded"], pt: "Eu sei. A cidade deu verba insuficiente aos trens durante anos." },
    { speaker: 'them', text: "And in winter, people need snowplows, not trains!", pt: "E no inverno o povo precisa de limpa-neve, não de trem!" },
    { speaker: 'you', text: "Yes, the big trucks! Last winter, the ____ didn’t come to our street for two days.", answer: "snowplow", wrong: ["snowfall", "snowplows", "snowball"], pt: "Sim, os caminhões! No inverno passado, o limpa-neve não passou na nossa rua por dois dias." },
    { speaker: 'them', text: "So you want me to forget the potholes?", pt: "Então você quer que eu esqueça os buracos?" },
    { speaker: 'you', text: "No. Fix the roads, but we should ____ more money to public transit too.", answer: "allocate", wrong: ["allocated", "locate", "advocate"], pt: "Não. Conserte as ruas, mas deveríamos destinar mais dinheiro ao transporte público também." },
    { speaker: 'them', text: "The incumbent never did that.", pt: "O atual vereador nunca fez isso." },
    { speaker: 'you', text: "Then you can be different. But talk is ____; show me results.", answer: "cheap", wrong: ["chip", "sheep", "cheaper"], pt: "Então você pode ser diferente. Mas falar é fácil; me mostre resultados." },
    { speaker: 'them', text: "OK. Better trains will be the first point of my plan. Promise!", pt: "Tá. Trens melhores vão ser o primeiro ponto do meu plano. Prometo!" },
    { speaker: 'you', text: "Fix the trains, and you’ve got my ____.", answer: "vote", wrong: ["boat", "note", "votes"], pt: "Conserte os trens, e você tem o meu voto." },
  ],
}

export const chicagoBosses: Dialogue[] = [boss1, boss2]
