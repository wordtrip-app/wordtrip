import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Brooklyn (B2): idioms and expressions, one long dialogue (a street art walk in Bushwick) and the boss conversations
// (a debate about gentrification with an old pizza maker and haggling at the Sunday flea market). Original content
// written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const brooklynPhrases: Sense[] = [
  p("I have a bridge to sell you", "aɪ hæv ə brɪdʒ tə sel juː", "aɪ hæv ə brɪdʒ tə sel juː", {
    definition: "said to someone who believes something that is obviously false",
    definitionPt: "Diz-se a quem acredita em algo obviamente falso.",
    translationPt: "Se você acredita nisso, acredita em qualquer coisa",
    example: { text: "If you believe that, I have a ____ to sell you.", answer: "bridge", wrong: ["bride", "bridges", "fridge"], pt: "Se você acredita nisso, acredita em qualquer coisa." },
    note: "A versão completa é “I have a bridge in Brooklyn to sell you”: a ponte do Brooklyn, que ninguém pode vender.",
    topics: ['communication'],
  }),
  p("Cross that bridge when you come to it", "krɔːs ðæt brɪdʒ wen juː kʌm tuː ɪt", "krɒs ðæt brɪdʒ wen juː kʌm tuː ɪt", {
    definition: "deal with a problem only when it actually happens, not before",
    definitionPt: "Lidar com um problema só quando ele acontecer de verdade, não antes.",
    translationPt: "Deixar para resolver quando chegar a hora",
    example: { text: "The rent might go up next year? We’ll ____ that bridge when we come to it.", answer: "cross", wrong: ["across", "crush", "crosses"], pt: "O aluguel pode subir no ano que vem? A gente resolve quando chegar a hora." },
    topics: ['actions'],
  }),
  p("Burn your bridges", "bɝːn jɔːr ˈbrɪdʒɪz", "bɜːn jɔː ˈbrɪdʒɪz", {
    definition: "do something that makes it impossible to go back to a person, a job or a situation",
    definitionPt: "Fazer algo que torna impossível voltar para uma pessoa, um emprego ou uma situação.",
    translationPt: "Queimar as pontes, fechar as portas",
    example: { text: "Be nice when you quit. Don’t burn your ____.", answer: "bridges", wrong: ["bridge", "britches", "ridges"], pt: "Seja educado quando pedir demissão. Não feche as portas." },
    topics: ['work', 'people'],
  }),
  p("Street smart", "striːt smɑːrt", "striːt smɑːt", {
    definition: "good at dealing with difficult or dangerous situations in a big city",
    definitionPt: "Esperto para lidar com situações difíceis ou perigosas numa cidade grande.",
    translationPt: "Malandro, esperto da rua",
    example: { text: "Grandma grew up here; she’s very street ____.", answer: "smart", wrong: ["smarts", "start", "smell"], pt: "A vovó cresceu aqui; ela é muito esperta." },
    topics: ['descriptions', 'people'],
  }),
  p("Hustle and bustle", "ˈhʌsəl ənd ˈbʌsəl", "ˈhʌsəl ənd ˈbʌsəl", {
    definition: "a lot of noise, people and activity",
    definitionPt: "Muito barulho, gente e movimento.",
    translationPt: "Agito, correria",
    example: { text: "I love the hustle and ____ of the city.", answer: "bustle", wrong: ["bustles", "bottle", "muscle"], pt: "Eu adoro a correria da cidade." },
    topics: ['places'],
  }),
  p("Pay your dues", "peɪ jɔːr duːz", "peɪ jɔː djuːz", {
    definition: "work hard in a low position for a long time before you succeed",
    definitionPt: "Trabalhar duro numa posição baixa por muito tempo antes de vencer.",
    translationPt: "Ralar muito antes de chegar lá",
    example: { text: "She played in tiny bars for years. She paid her ____.", answer: "dues", wrong: ["due", "dews", "debts"], pt: "Ela tocou em barzinhos por anos. Ralou muito antes de chegar lá." },
    topics: ['work'],
  }),
  p("Ahead of the curve", "əˈhed əv ðə kɝːv", "əˈhed əv ðə kɜːv", {
    definition: "more modern or advanced than others",
    definitionPt: "Mais moderno ou avançado que os outros.",
    translationPt: "À frente do seu tempo",
    example: { text: "This neighborhood was always ahead of the ____.", answer: "curve", wrong: ["curb", "curves", "curl"], pt: "Este bairro sempre esteve à frente do seu tempo." },
    topics: ['descriptions'],
  }),
  p("Old school", "oʊld skuːl", "əʊld skuːl", {
    definition: "traditional, in an old style that people still like",
    definitionPt: "Tradicional, num estilo antigo de que as pessoas ainda gostam.",
    translationPt: "Das antigas, à moda antiga",
    example: { text: "The barbershop is totally old ____.", answer: "school", wrong: ["schools", "scale", "stool"], pt: "A barbearia é totalmente das antigas." },
    topics: ['descriptions'],
  }),
  p("A hole in the wall", "ə hoʊl ɪn ðə wɔːl", "ə həʊl ɪn ðə wɔːl", {
    definition: "a small, simple place, often with very good food",
    definitionPt: "Um lugar pequeno e simples, muitas vezes com comida muito boa.",
    translationPt: "Um lugarzinho simples, um pé-sujo",
    example: { text: "The best pizza is in a little hole in the ____.", answer: "wall", wrong: ["walls", "well", "hall"], pt: "A melhor pizza fica num pé-sujo pequenininho." },
    topics: ['places', 'food'],
  }),
  p("A dime a dozen", "ə daɪm ə ˈdʌzən", "ə daɪm ə ˈdʌzən", {
    definition: "very common, so not special or valuable",
    definitionPt: "Muito comum, então nada especial nem valioso.",
    translationPt: "Tem aos montes, é o que mais tem",
    example: { text: "Coffee shops here are a dime a ____.", answer: "dozen", wrong: ["dozens", "dose", "cousin"], pt: "Cafeteria aqui é o que mais tem." },
    topics: ['descriptions'],
  }),
  p("From scratch", "frʌm skrætʃ", "frɒm skrætʃ", {
    definition: "from the beginning, without using anything already prepared",
    definitionPt: "Desde o começo, sem usar nada já pronto.",
    translationPt: "Do zero",
    example: { text: "They make the dough from ____ every morning.", answer: "scratch", wrong: ["scratches", "stretch", "sketch"], pt: "Eles fazem a massa do zero toda manhã." },
    topics: ['food', 'actions'],
  }),
  p("The real deal", "ðə ˈriːəl diːl", "ðə ˈrɪəl diːl", {
    definition: "genuine and very good, not a copy",
    definitionPt: "Autêntico e muito bom, não uma imitação.",
    translationPt: "O verdadeiro, o legítimo",
    example: { text: "This bagel is the real ____.", answer: "deal", wrong: ["deals", "meal", "dear"], pt: "Este bagel é o legítimo." },
    topics: ['descriptions'],
  }),
  p("Get your foot in the door", "ɡet jɔːr fʊt ɪn ðə dɔːr", "ɡet jɔː fʊt ɪn ðə dɔː", {
    definition: "get a first small chance in a company or a profession",
    definitionPt: "Conseguir uma primeira chance pequena numa empresa ou profissão.",
    translationPt: "Pôr o pé na porta, dar o primeiro passo",
    example: { text: "An internship is a good way to get your foot in the ____.", answer: "door", wrong: ["doors", "floor", "dour"], pt: "Um estágio é um bom jeito de pôr o pé na porta." },
    topics: ['work'],
  }),
  p("Off the beaten path", "ɔːf ðə ˈbiːtən pæθ", "ɒf ðə ˈbiːtən pɑːθ", {
    definition: "far from the places where most tourists go",
    definitionPt: "Longe dos lugares aonde a maioria dos turistas vai.",
    translationPt: "Fora do roteiro turístico",
    example: { text: "We found a great café off the beaten ____.", answer: "path", wrong: ["paths", "pass", "bath"], pt: "Achamos um café ótimo fora do roteiro turístico." },
    note: "No inglês britânico, é mais comum “off the beaten track”.",
    topics: ['places'],
  }),
  p("Make ends meet", "meɪk endz miːt", "meɪk endz miːt", {
    definition: "have just enough money to pay for the things you need",
    definitionPt: "Ter o dinheiro justo para pagar o que precisa.",
    translationPt: "Fechar as contas no fim do mês",
    example: { text: "With two jobs, she can barely make ends ____.", answer: "meet", wrong: ["meat", "met", "meets"], pt: "Com dois empregos, ela mal consegue fechar as contas." },
    topics: ['money'],
  }),
]

const dlg1: Sense = dialogue("brooklyn-street-art-walk", "A street art walk in Bushwick", {
  cefr: 'B2',
  summaryPt: "Com uma artista de rua em Bushwick: estêncil nos muros, lofts e gentrificação, um fanzine, brechó e feira, um toca-discos, kombucha e a pista de skate debaixo da ponte",
  topics: ['hobbies', 'places'],
  dialogue: {
    scene: "A street artist shows you the murals of Bushwick, an old factory neighborhood in Brooklyn, and her favorite places around it.",
    scenePt: "Uma artista de rua mostra para você os murais de Bushwick, um antigo bairro de fábricas no Brooklyn, e os lugares favoritos dela por ali.",
    partner: { name: "Jasmine, a street artist in Bushwick", icon: "🎨" },
    turns: [
      { speaker: 'them', text: "Hey! Welcome to Bushwick. Ten years ago, no tourist came here.", pt: "Oi! Bem-vindo a Bushwick. Dez anos atrás, nenhum turista vinha para cá." },
      { speaker: 'you', text: "And now it’s famous. I read that Bushwick is an ____ neighborhood.", answer: "up-and-coming", wrong: ["upcoming", "up-and-down", "oncoming"], pt: "E agora é famoso. Li que Bushwick é um bairro em ascensão." },
      { speaker: 'them', text: "Ha, it already came! Look at these walls.", pt: "Ha, já ascendeu! Olha esses muros." },
      { speaker: 'you', text: "Amazing! This bird wasn’t here yesterday. Someone ____ a bird on the wall overnight!", answer: "stenciled", accepted: ["stencilled"], wrong: ["stencil", "stapled", "pencilled"], pt: "Incrível! Este pássaro não estava aqui ontem. Alguém pintou um pássaro de estêncil no muro durante a noite!" },
      { speaker: 'them', text: "That was me. Spray paint and a piece of cardboard. Do you know what these old factories are now?", pt: "Fui eu. Tinta spray e um pedaço de papelão. Sabe o que essas fábricas antigas são agora?" },
      { speaker: 'you', text: "Apartments? I heard artists live in ____ by the river.", answer: "lofts", wrong: ["loft", "lifts", "lots"], pt: "Apartamentos? Ouvi dizer que os artistas moram em lofts perto do rio." },
      { speaker: 'them', text: "They used to. Now rents are crazy, and many artists had to leave.", pt: "Moravam. Agora o aluguel está uma loucura, e muitos artistas tiveram de sair." },
      { speaker: 'you', text: "I know. Gentrification is changing the whole neighborhood.", pt: "Eu sei. A gentrificação está mudando o bairro inteiro.", wrong: ["I know. The gentrification is changing all the neighborhood.", "I know. Gentrification are changing the whole neighborhood.", "I know. Gentrification is changing the neighborhood whole."] },
      { speaker: 'them', text: "Exactly. My friends and I make a little magazine about it. Here, take one.", pt: "Exatamente. Eu e uns amigos fazemos uma revistinha sobre isso. Toma, leva uma." },
      { speaker: 'you', text: "Thanks! We made a ____ about the neighborhood at school, too.", answer: "zine", wrong: ["zines", "zone", "scene"], pt: "Obrigado! A gente fez um fanzine sobre o bairro na escola também." },
      { speaker: 'them', text: "Cool! Are you hungry?", pt: "Que legal! Está com fome?" },
      { speaker: 'you', text: "Starving! Well, there’s a ____ on every corner, right?", answer: "pizzeria", wrong: ["pizzerias", "pizza", "pizzazz"], pt: "Morrendo de fome! Bom, tem uma pizzaria em cada esquina, né?" },
      { speaker: 'them', text: "Almost. But first, come into this shop. Everything is used and cheap.", pt: "Quase. Mas antes, entra nesta loja. Tudo é usado e barato." },
      { speaker: 'you', text: "I love these places! I found this jacket at a ____ for five dollars.", answer: "thrift store", wrong: ["thrift stores", "gift store", "thrift shore"], pt: "Adoro esses lugares! Achei esta jaqueta num brechó por cinco dólares." },
      { speaker: 'them', text: "Nice! And on Sundays, there’s a flea market down the street.", pt: "Boa! E aos domingos, tem uma feira de antiguidades descendo a rua." },
      { speaker: 'you', text: "Perfect. On Sunday, I’m ____ the flea market for old records.", answer: "scouting", wrong: ["scout", "shouting", "scooting"], pt: "Perfeito. No domingo, vou garimpar a feira atrás de discos antigos." },
      { speaker: 'them', text: "Records? Then you need something to play them on.", pt: "Discos? Então você precisa de algo para tocá-los." },
      { speaker: 'you', text: "I have one! I bought an old ____ at the flea market in Philadelphia.", answer: "turntable", wrong: ["turntables", "timetable", "turnstile"], pt: "Eu tenho! Comprei um toca-discos antigo na feira da Filadélfia." },
      { speaker: 'them', text: "Ha! Now, before pizza, a drink. Do you like fermented tea?", pt: "Ha! Agora, antes da pizza, uma bebida. Você gosta de chá fermentado?" },
      { speaker: 'you', text: "I do! I tried ginger ____ for the first time yesterday.", answer: "kombucha", wrong: ["kombuchas", "kimchi", "kahlua"], pt: "Gosto! Provei kombucha de gengibre pela primeira vez ontem." },
      { speaker: 'them', text: "This café makes its own. Everything here is made in small batches.", pt: "Este café faz a própria. Tudo aqui é feito em pequenas quantidades." },
      { speaker: 'you', text: "I can tell. The shop sells ____ cheese and bread, too.", answer: "artisanal", wrong: ["artisan", "artificial", "arsenal"], pt: "Dá para ver. A loja vende queijo e pão artesanais também." },
      { speaker: 'them', text: "Of course. And from here, we can walk to the bridge.", pt: "Claro. E daqui dá para ir a pé até a ponte." },
      { speaker: 'you', text: "On foot? Brooklyn is very ____.", answer: "walkable", wrong: ["walking", "workable", "walked"], pt: "A pé? O Brooklyn é muito bom de andar a pé." },
      { speaker: 'them', text: "Very! And under the bridge, there’s a skate park.", pt: "Muito! E debaixo da ponte tem uma pista de skate." },
      { speaker: 'you', text: "I saw it. Kids ____ under the bridge every afternoon, right?", answer: "skateboard", wrong: ["skateboards", "skateboarded", "scoreboard"], pt: "Eu vi. A molecada anda de skate debaixo da ponte toda tarde, né?" },
    ],
  },
})

export const brooklynDialogues: Sense[] = [dlg1]

const marco = { name: "Marco, o dono da pizzaria há 40 anos", icon: "🍕" }

const boss1: Dialogue = {
  scene: "Marco has made pizza on the same corner for forty years. He’s angry about the new cafés, the high rents and the neighbors who had to leave. He wants to debate gentrification with you.",
  scenePt: "O Marco faz pizza na mesma esquina há quarenta anos. Ele está bravo com os cafés novos, os aluguéis altos e os vizinhos que tiveram de ir embora. Ele quer debater a gentrificação com você.",
  partner: marco,
  turns: [
    { speaker: 'them', text: "Look at this street! Kombucha, yoga, eight-dollar coffee. Forty years I’m here, and I don’t know anybody anymore.", pt: "Olha esta rua! Kombucha, ioga, café de oito dólares. Quarenta anos aqui, e não conheço mais ninguém." },
    { speaker: 'you', text: "I understand. Many families left because of ____.", answer: "gentrification", wrong: ["gentrify", "gentility", "generation"], pt: "Entendo. Muitas famílias foram embora por causa da gentrificação." },
    { speaker: 'them', text: "The Rossis, the Garcias, all gone. Their landlord raised the rent again last month.", pt: "Os Rossi, os Garcia, todos foram embora. O senhorio deles aumentou o aluguel de novo no mês passado." },
    { speaker: 'you', text: "Another ____ for them? That’s the third this year!", answer: "rent hike", wrong: ["rent hikes", "rent bike", "rent hide"], pt: "Mais um aumento do aluguel para eles? É o terceiro neste ano!" },
    { speaker: 'them', text: "And the new people don’t even eat pizza. They eat salads!", pt: "E o pessoal novo nem come pizza. Eles comem salada!" },
    { speaker: 'you', text: "But you said the building was ____ when you moved in, right?", answer: "run-down", wrong: ["rundown", "run-off", "broken-down"], pt: "Mas você disse que o prédio estava caindo aos pedaços quando você se mudou, não foi?" },
    { speaker: 'them', text: "OK, it was ugly. Broken windows, no lights at night.", pt: "Tá, era feio. Janela quebrada, sem luz à noite." },
    { speaker: 'you', text: "And look now: artists ____ the old factory district. The streets are safer.", answer: "revitalized", accepted: ["revitalised"], wrong: ["revitalize", "realized", "revised"], pt: "E olha agora: os artistas revitalizaram o antigo bairro das fábricas. As ruas estão mais seguras." },
    { speaker: 'them', text: "Safer, yes. But my old customers can’t pay the rent.", pt: "Mais seguras, sim. Mas os meus clientes antigos não conseguem pagar o aluguel." },
    { speaker: 'you', text: "That’s the real problem. A neighborhood can get better without pushing out the people who made it special.", pt: "Esse é o problema de verdade. Um bairro pode melhorar sem expulsar as pessoas que o tornaram especial.", wrong: ["That’s the real problem. A neighborhood can get better without push out the people who made it special.", "This is the true problem. A neighborhood can to get better without pushing out the people that made it specially.", "That’s the real problem. A neighborhood can get better without pushing out the people who maked it special."] },
    { speaker: 'them', text: "You talk like a politician. So what can we do?", pt: "Você fala igual a um político. Então, o que a gente pode fazer?" },
    { speaker: 'you', text: "Start a ____ campaign against the rent hikes. The neighbors will help.", answer: "grassroots", wrong: ["grassroot", "glass roots", "grass-fed"], pt: "Comece uma campanha comunitária contra os aumentos do aluguel. Os vizinhos vão ajudar." },
    { speaker: 'them', text: "A campaign? I make pizza, not politics.", pt: "Campanha? Eu faço pizza, não política." },
    { speaker: 'you', text: "You don’t have to do it alone. Down the street, the neighbors ____ bought the building.", answer: "collectively", wrong: ["collective", "correctly", "selectively"], pt: "Você não precisa fazer isso sozinho. Descendo a rua, os vizinhos compraram o prédio juntos." },
    { speaker: 'them', text: "I heard about that. They own it together now.", pt: "Ouvi falar disso. Agora o prédio é deles, juntos." },
    { speaker: 'you', text: "And many new people say, “I prefer ____ shops to big chains.” That’s you!", answer: "family-owned", wrong: ["family-own", "self-owned", "family-sized"], pt: "E muita gente nova diz: “Prefiro lojas de família a grandes redes.” Esse é você!" },
    { speaker: 'them', text: "Ha! Maybe I need a sign: “Since 1985.”", pt: "Ha! Talvez eu precise de uma placa: “Desde 1985.”" },
    { speaker: 'you', text: "Yes! Your pizza is the real ____. Tell everybody.", answer: "deal", wrong: ["deals", "meal", "dear"], pt: "Isso! A sua pizza é a legítima. Conte para todo mundo." },
    { speaker: 'them', text: "And maybe a pizza with no gluten. For the salad people.", pt: "E talvez uma pizza sem glúten. Para o pessoal da salada." },
    { speaker: 'you', text: "Good idea. And tell them you make the dough from ____ every morning.", answer: "scratch", wrong: ["scratches", "stretch", "sketch"], pt: "Boa ideia. E conte que você faz a massa do zero toda manhã." },
    { speaker: 'them', text: "Every morning at five! OK, you win. Have a slice, on the house.", pt: "Toda manhã às cinco! Tá bom, você venceu. Pegue uma fatia, é por conta da casa." },
  ],
}

const boss2: Dialogue = {
  scene: "On Sundays, Marco sells old records and record players at the flea market. You want his old turntable, but his price is very high. Time to haggle.",
  scenePt: "Aos domingos, o Marco vende discos e toca-discos antigos na feira. Você quer o toca-discos velho dele, mas o preço está muito alto. Hora de pechinchar.",
  partner: marco,
  turns: [
    { speaker: 'them', text: "Hey, it’s you! Welcome to my Sunday job. Looking for something?", pt: "Ei, é você! Bem-vindo ao meu trabalho de domingo. Procurando alguma coisa?" },
    { speaker: 'you', text: "Yes. I’m ____ the flea market for old records and something to play them on.", answer: "scouting", wrong: ["scout", "shouting", "scooting"], pt: "Sim. Estou garimpando a feira atrás de discos antigos e de algo para tocá-los." },
    { speaker: 'them', text: "Then look at this beauty. A 1975 turntable. Two hundred dollars.", pt: "Então olha esta beleza. Um toca-discos de 1975. Duzentos dólares." },
    { speaker: 'you', text: "Two hundred? My grandpa’s ____ still works, and he paid twenty for it.", answer: "turntable", wrong: ["turntables", "timetable", "turnstile"], pt: "Duzentos? O toca-discos do meu avô ainda funciona, e ele pagou vinte." },
    { speaker: 'them', text: "That was a long time ago! This is vintage.", pt: "Isso foi há muito tempo! Este é vintage." },
    { speaker: 'you', text: "Vintage, maybe, but the cover is cracked and one of the buttons is missing.", pt: "Vintage, talvez, mas a tampa está trincada e está faltando um dos botões.", wrong: ["Vintage, maybe, but the cover is cracked and is missing one of buttons.", "Vintage, maybe, but the cover are cracked and one of the button is missing.", "Vintage, can be, but the cover is cracking and missing one of the buttons."] },
    { speaker: 'them', text: "Details! One hundred eighty.", pt: "Detalhes! Cento e oitenta." },
    { speaker: 'you', text: "Come on, Marco. Used turntables are a dime a ____ in this market.", answer: "dozen", wrong: ["dozens", "dose", "cousin"], pt: "Qual é, Marco. Toca-discos usado é o que mais tem nesta feira." },
    { speaker: 'them', text: "Not this one! It belonged to a famous DJ.", pt: "Este não! Ele foi de um DJ famoso." },
    { speaker: 'you', text: "Ha! If you believe that, I have a ____ to sell you.", answer: "bridge", wrong: ["bride", "bridges", "fridge"], pt: "Ha! Se você acredita nisso, acredita em qualquer coisa." },
    { speaker: 'them', text: "OK, OK. One hundred fifty, and I give you a record for free.", pt: "Tá, tá. Cento e cinquenta, e eu dou um disco de brinde." },
    { speaker: 'you', text: "One hundred. A friend gave me a ____ of his favorite songs, and I only need something to play it.", answer: "mixtape", wrong: ["mixtapes", "mixer", "mistake"], pt: "Cem. Um amigo me deu uma coletânea das músicas favoritas dele, e eu só preciso de algo para tocar." },
    { speaker: 'them', text: "A hundred? I have to pay my bills too, my friend!", pt: "Cem? Eu também tenho contas para pagar, meu amigo!" },
    { speaker: 'you', text: "I know. With two jobs, you can barely make ends ____.", answer: "meet", wrong: ["meat", "met", "meets"], pt: "Eu sei. Com dois empregos, você mal consegue fechar as contas." },
    { speaker: 'them', text: "Exactly! Pizza all week, records on Sunday.", pt: "Exatamente! Pizza a semana toda, discos no domingo." },
    { speaker: 'you', text: "I respect that. Everyone in this city is ____.", answer: "hustling", wrong: ["hustled", "hassling", "bustling"], pt: "Eu respeito isso. Todo mundo nesta cidade está se virando." },
    { speaker: 'them', text: "OK. One hundred thirty. Final price.", pt: "Tá. Cento e trinta. Preço final." },
    { speaker: 'you', text: "One hundred twenty. It’s hard to live ____ in New York, you know.", answer: "affordably", wrong: ["affordable", "afford", "avoidably"], pt: "Cento e vinte. É difícil viver gastando pouco em Nova York, você sabe." },
    { speaker: 'them', text: "Ha! Deal. You haggle like a real Brooklynite.", pt: "Ha! Fechado. Você pechincha como um verdadeiro morador do Brooklyn." },
    { speaker: 'you', text: "Thanks, Marco. I learned from the best. You’re very street ____.", answer: "smart", wrong: ["smarts", "start", "smell"], pt: "Valeu, Marco. Aprendi com o melhor. Você é muito esperto." },
    { speaker: 'them', text: "Ha! Come by the pizzeria later. The first slice is on me.", pt: "Ha! Passe na pizzaria mais tarde. A primeira fatia é por minha conta." },
  ],
}

export const brooklynBosses: Dialogue[] = [boss1, boss2]
