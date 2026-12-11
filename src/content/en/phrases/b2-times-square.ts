import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Times Square (B2): idioms and expressions, one long dialogue (a New Yorker remembers New Year's Eve in the square)
// and the boss conversations (a debate about the screens that never turn off with a street performer, and his price
// for a photo). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const timesSquarePhrases: Sense[] = [
  p("The city that never sleeps", "ðə ˈsɪti ðæt ˈnevər sliːps", "ðə ˈsɪti ðæt ˈnevə sliːps", {
    definition: "a nickname for New York, where there is always something open and someone awake",
    definitionPt: "Um apelido de Nova York, onde sempre tem algo aberto e alguém acordado.",
    translationPt: "A cidade que nunca dorme",
    example: { text: "New York is the city that never ____.", answer: "sleeps", wrong: ["sleep", "slept", "sweeps"], pt: "Nova York é a cidade que nunca dorme." },
    topics: ['places'],
  }),
  p("Paint the town red", "peɪnt ðə taʊn red", "peɪnt ðə taʊn red", {
    definition: "go out and celebrate in a wild, noisy way",
    definitionPt: "Sair para comemorar de um jeito animado e barulhento.",
    translationPt: "Cair na farra",
    example: { text: "It’s our last night in New York. Let’s paint the town ____!", answer: "red", wrong: ["read", "rid", "bread"], pt: "É a nossa última noite em Nova York. Vamos cair na farra!" },
    topics: ['hobbies'],
  }),
  p("Ring in the New Year", "rɪŋ ɪn ðə nuː jɪr", "rɪŋ ɪn ðə njuː jɪə", {
    definition: "celebrate the moment when the new year starts",
    definitionPt: "Comemorar o momento em que o ano novo começa.",
    translationPt: "Comemorar a chegada do Ano-Novo",
    example: { text: "Let’s ____ in the New Year together!", answer: "ring", wrong: ["rings", "bring", "rang"], pt: "Vamos comemorar a chegada do Ano-Novo juntos!" },
    topics: ['time', 'hobbies'],
  }),
  p("In a New York minute", "ɪn ə nuː jɔːrk ˈmɪnɪt", "ɪn ə njuː jɔːk ˈmɪnɪt", {
    definition: "very quickly, without thinking twice",
    definitionPt: "Muito rápido, sem pensar duas vezes.",
    translationPt: "Num piscar de olhos",
    example: { text: "If I got a job here, I’d move in a New York ____!", answer: "minute", wrong: ["minutes", "minuet", "mitten"], pt: "Se eu arrumasse emprego aqui, me mudaria num piscar de olhos!" },
    topics: ['time'],
  }),
  p("The place to be", "ðə pleɪs tə biː", "ðə pleɪs tə biː", {
    definition: "the most popular or exciting location at a certain time",
    definitionPt: "O lugar mais popular ou empolgante num certo momento.",
    translationPt: "O lugar onde tudo acontece",
    example: { text: "On New Year’s Eve, Times Square is the ____ to be.", answer: "place", wrong: ["places", "plays", "pace"], pt: "No Réveillon, a Times Square é o lugar onde tudo acontece." },
    topics: ['places'],
  }),
  p("A sea of people", "ə siː əv ˈpiːpəl", "ə siː əv ˈpiːpəl", {
    definition: "a huge crowd that looks like it has no end",
    definitionPt: "Uma multidão enorme que parece não ter fim.",
    translationPt: "Um mar de gente",
    example: { text: "From the hotel window, we saw a ____ of people.", answer: "sea", wrong: ["see", "seat", "sees"], pt: "Da janela do hotel, a gente viu um mar de gente." },
    topics: ['people'],
  }),
  p("Packed like sardines", "pækt laɪk sɑːrˈdiːnz", "pækt laɪk sɑːˈdiːnz", {
    definition: "pressed very close together in a small space, with no room to move",
    definitionPt: "Muito apertados num espaço pequeno, sem lugar para se mexer.",
    translationPt: "Apertados como sardinha em lata",
    example: { text: "On the subway, we were packed like ____.", answer: "sardines", wrong: ["sardine", "sandwiches", "sardinas"], pt: "No metrô, a gente estava apertado como sardinha em lata." },
    topics: ['transport'],
  }),
  p("Every second counts", "ˈevri ˈsekənd kaʊnts", "ˈevri ˈsekənd kaʊnts", {
    definition: "time is very important now, so don’t waste any of it",
    definitionPt: "O tempo é muito importante agora, então não desperdice nada.",
    translationPt: "Cada segundo vale",
    example: { text: "Hurry up! Every second ____.", answer: "counts", wrong: ["count", "coins", "courts"], pt: "Anda logo! Cada segundo vale." },
    topics: ['time'],
  }),
  p("Lit up like a Christmas tree", "lɪt ʌp laɪk ə ˈkrɪsməs triː", "lɪt ʌp laɪk ə ˈkrɪsməs triː", {
    definition: "full of bright lights; also, very excited and happy",
    definitionPt: "Cheio de luzes fortes; também, muito animado e feliz.",
    translationPt: "Iluminado como árvore de Natal",
    example: { text: "At night, the whole square is lit up like a Christmas ____.", answer: "tree", wrong: ["trees", "three", "treat"], pt: "À noite, a praça inteira fica iluminada como árvore de Natal." },
    topics: ['descriptions'],
  }),
  p("All eyes on", "ɔːl aɪz ɑːn", "ɔːl aɪz ɒn", {
    definition: "everyone is watching someone or something",
    definitionPt: "Todo mundo está olhando para alguém ou algo.",
    translationPt: "Todos os olhares em",
    example: { text: "When the ball started to come down, all ____ were on it.", answer: "eyes", wrong: ["eye", "ayes", "ears"], pt: "Quando a bola começou a descer, todos os olhares estavam nela." },
    topics: ['actions'],
  }),
  p("Out of this world", "aʊt əv ðɪs wɝːld", "aʊt əv ðɪs wɜːld", {
    definition: "extremely good or impressive",
    definitionPt: "Extremamente bom ou impressionante.",
    translationPt: "Fora de série, de outro mundo",
    example: { text: "The view at night is out of this ____.", answer: "world", wrong: ["worlds", "word", "whirl"], pt: "A vista à noite é de outro mundo." },
    topics: ['descriptions'],
  }),
  p("Pull out all the stops", "pʊl aʊt ɔːl ðə stɑːps", "pʊl aʊt ɔːl ðə stɒps", {
    definition: "do everything you can to make something a success",
    definitionPt: "Fazer tudo o que puder para algo dar certo.",
    translationPt: "Não economizar esforços",
    example: { text: "For New Year’s Eve, the city pulls out all the ____.", answer: "stops", wrong: ["stop", "steps", "shops"], pt: "No Réveillon, a cidade não economiza esforços." },
    topics: ['actions'],
  }),
  p("Have a blast", "hæv ə blæst", "hæv ə blɑːst", {
    definition: "have a lot of fun",
    definitionPt: "Se divertir muito.",
    translationPt: "Se divertir à beça",
    example: { text: "We had a ____ last night!", answer: "blast", wrong: ["blasts", "last", "boast"], pt: "A gente se divertiu à beça ontem à noite!" },
    topics: ['hobbies', 'feelings'],
  }),
  p("Party animal", "ˈpɑːrti ˈænɪməl", "ˈpɑːti ˈænɪməl", {
    definition: "a person who loves going to parties and celebrating",
    definitionPt: "Uma pessoa que adora festas e comemorações.",
    translationPt: "Baladeiro, festeiro",
    example: { text: "My cousin is a real party ____.", answer: "animal", wrong: ["animals", "annual", "anima"], pt: "O meu primo é um verdadeiro baladeiro." },
    topics: ['people'],
  }),
  p("Night owl", "naɪt aʊl", "naɪt aʊl", {
    definition: "a person who likes to stay awake and active late at night",
    definitionPt: "Uma pessoa que gosta de ficar acordada e ativa até tarde da noite.",
    translationPt: "Notívago, coruja",
    example: { text: "I’m a night ____; I love the city after midnight.", answer: "owl", wrong: ["owls", "own", "bowl"], pt: "Sou uma coruja; adoro a cidade depois da meia-noite." },
    topics: ['people', 'time'],
  }),
]

const dlg1: Sense = dialogue("times-square-new-years-eve", "New Year's Eve in Times Square", {
  cefr: 'B2',
  summaryPt: "Com uma nova-iorquina que passou o Réveillon na praça: os telões, o cruzamento, a espera pela bola, o confete com desejos, a multidão, a atração principal, a meia-noite, a limpeza e as promessas de Ano-Novo",
  topics: ['hobbies', 'time'],
  dialogue: {
    scene: "On a bench in Times Square, a New Yorker tells you about the night she spent New Year’s Eve right here.",
    scenePt: "Num banco da Times Square, uma nova-iorquina conta para você da noite em que passou o Réveillon bem aqui.",
    partner: { name: "Tasha, a New Yorker", icon: "🎉" },
    turns: [
      { speaker: 'them', text: "First time in Times Square? You look a little lost.", pt: "Primeira vez na Times Square? Você parece meio perdido." },
      { speaker: 'you', text: "A little! Last night we stood in the middle of the street and ____ at the lights.", answer: "gawked", wrong: ["gawk", "walked", "gawky"], pt: "Um pouco! Ontem à noite a gente ficou parado no meio da rua olhando as luzes de boca aberta." },
      { speaker: 'them', text: "Ha! Everybody does that the first time.", pt: "Ha! Todo mundo faz isso na primeira vez." },
      { speaker: 'you', text: "It’s amazing. The giant screens ____ all night long.", answer: "flash", wrong: ["flashes", "flush", "flesh"], pt: "É incrível. Os telões gigantes piscam a noite inteira." },
      { speaker: 'them', text: "And this is the center of it all. Do you know where we are, exactly?", pt: "E aqui é o centro de tudo. Sabe onde a gente está, exatamente?" },
      { speaker: 'you', text: "I read about it. Times Square is the ____ of Broadway and Seventh Avenue.", answer: "intersection", wrong: ["intersections", "interception", "interaction"], pt: "Li sobre isso. A Times Square é o cruzamento da Broadway com a Sétima Avenida." },
      { speaker: 'them', text: "Right. I spent New Year’s Eve right here, three years ago.", pt: "Isso. Passei o Réveillon bem aqui, três anos atrás." },
      { speaker: 'you', text: "Really? I heard people waited for hours to see the ____.", answer: "ball drop", wrong: ["ball drops", "bull drop", "ball shop"], pt: "Sério? Ouvi dizer que as pessoas esperaram horas para ver a descida da bola." },
      { speaker: 'them', text: "Ten hours! No bathroom, no food. Just cold and music.", pt: "Dez horas! Sem banheiro, sem comida. Só frio e música." },
      { speaker: 'you', text: "Ten hours? Was it full?", pt: "Dez horas? Estava cheio?", wrong: ["Ten hours? It was full?", "Ten hours? Was full?", "Ten hours? Were it full?"] },
      { speaker: 'them', text: "Full? You couldn’t move your arms.", pt: "Cheio? Não dava para mexer os braços." },
      { speaker: 'you', text: "I can imagine. On New Year’s Eve, the square is ____.", answer: "jam-packed", wrong: ["jam-pack", "jam-backed", "jet-packed"], pt: "Imagino. No Réveillon, a praça fica lotada." },
      { speaker: 'them', text: "And there were concerts on a big stage while we waited.", pt: "E tinha shows num palco grande enquanto a gente esperava." },
      { speaker: 'you', text: "Who sang? Was it someone famous?", pt: "Quem cantou? Era alguém famoso?", wrong: ["Who did sang? Was it someone famous?", "Who sang? It was someone famous?", "Who sang? Was it somebody fame?"] },
      { speaker: 'them', text: "Very famous. The last singer was the big name of the night.", pt: "Muito famoso. O último cantor era o grande nome da noite." },
      { speaker: 'you', text: "Oh, so this year’s ____ was a famous pop singer?", answer: "headliner", wrong: ["headliners", "headline", "deadliner"], pt: "Ah, então a atração principal deste ano foi um cantor pop famoso?" },
      { speaker: 'them', text: "Yes! And people got wilder and wilder.", pt: "Sim! E o pessoal foi ficando cada vez mais animado." },
      { speaker: 'you', text: "I bet the crowd was ____ before the countdown.", answer: "raucous", wrong: ["raucously", "ruckus", "cautious"], pt: "Aposto que a multidão estava barulhenta antes da contagem regressiva." },
      { speaker: 'them', text: "So loud! And then… ten, nine, eight…", pt: "Muito barulho! E aí… dez, nove, oito…" },
      { speaker: 'you', text: "And the ball drops at exactly ____.", answer: "midnight", wrong: ["midnights", "midday", "midnite"], pt: "E a bola desce exatamente à meia-noite." },
      { speaker: 'them', text: "Exactly. Then everybody screamed and kissed.", pt: "Exatamente. Aí todo mundo gritou e se beijou." },
      { speaker: 'you', text: "I saw it on TV. The crowd cheered ____ at midnight.", answer: "deafeningly", wrong: ["deafening", "defiantly", "deafly"], pt: "Eu vi na TV. A multidão gritou de forma ensurdecedora à meia-noite." },
      { speaker: 'them', text: "And then the paper! Millions of little papers.", pt: "E aí os papéis! Milhões de papeizinhos." },
      { speaker: 'you', text: "I know! People write their wishes on the ____ before New Year’s Eve.", answer: "confetti", wrong: ["confettis", "spaghetti", "confection"], pt: "Eu sei! As pessoas escrevem os seus desejos no papel picado antes do Réveillon." },
      { speaker: 'them', text: "I wrote mine: “Learn to cook.” And at one o’clock, the cleaners arrived.", pt: "Eu escrevi o meu: “Aprender a cozinhar.” E à uma da manhã, chegou o pessoal da limpeza." },
      { speaker: 'you', text: "Wow. So the workers are ____ cleaning the square after the party.", answer: "frantically", wrong: ["frantic", "fanatically", "frankly"], pt: "Uau. Então os funcionários limpam a praça freneticamente depois da festa." },
      { speaker: 'them', text: "In a few hours, everything was clean. Amazing. So, did you make a wish this year?", pt: "Em poucas horas, estava tudo limpo. Incrível. E você, fez um pedido este ano?" },
      { speaker: 'you', text: "Yes. My New Year’s ____ is to speak English every day.", answer: "resolution", wrong: ["resolutions", "revolution", "solution"], pt: "Fiz. A minha promessa de Ano-Novo é falar inglês todo dia." },
      { speaker: 'them', text: "Ha! You’re doing great already. Come back for New Year’s!", pt: "Ha! Você já está indo muito bem. Volte no Réveillon!" },
      { speaker: 'you', text: "Maybe! Let’s ____ in the New Year together!", answer: "ring", wrong: ["rings", "bring", "rang"], pt: "Quem sabe! Vamos comemorar a chegada do Ano-Novo juntos!" },
    ],
  },
})

export const timesSquareDialogues: Sense[] = [dlg1]

const rico = { name: "Rico, o artista de rua da Times Square", icon: "🎤" }

const boss1: Dialogue = {
  scene: "Rico has sung and danced in Times Square for twenty years. For him, the giant screens are the magic of New York. You think the ads that never turn off are too much. He wants to debate.",
  scenePt: "O Rico canta e dança na Times Square há vinte anos. Para ele, os telões gigantes são a magia de Nova York. Você acha que os anúncios que nunca apagam são exagero. Ele quer debater.",
  partner: rico,
  turns: [
    { speaker: 'them', text: "Look at this! Thousands of lights! This is the most beautiful place on Earth!", pt: "Olha só! Milhares de luzes! Este é o lugar mais bonito da Terra!" },
    { speaker: 'you', text: "Beautiful? I think some of it is too much. Some people find the ads ____ and ugly.", answer: "garish", wrong: ["garnish", "gaudily", "garlic"], pt: "Bonito? Acho que um pouco é exagero. Algumas pessoas acham os anúncios berrantes e feios." },
    { speaker: 'them', text: "Ugly! These lights are famous all over the world!", pt: "Feios! Estas luzes são famosas no mundo inteiro!" },
    { speaker: 'you', text: "Famous, yes. But the screens are ____ bright, even at noon.", answer: "blindingly", wrong: ["blinding", "blandly", "blindly"], pt: "Famosas, sim. Mas os telões são fortes de cegar, mesmo ao meio-dia." },
    { speaker: 'them', text: "That’s the point! People come for that.", pt: "A ideia é essa! As pessoas vêm por causa disso." },
    { speaker: 'you', text: "I know. Tourists come for the ____ and the lights. I came for that too.", answer: "glitz", wrong: ["glitter", "glitch", "blitz"], pt: "Eu sei. Os turistas vêm pelo brilho e pelas luzes. Eu também vim por isso." },
    { speaker: 'them', text: "So you agree with me!", pt: "Então você concorda comigo!" },
    { speaker: 'you', text: "Partly. But they’re on all night, and that wastes a lot of energy.", pt: "Em parte. Mas eles ficam ligados a noite toda, e isso gasta muita energia.", wrong: ["Partly. But they’re on all the night, and that waste a lot of energy.", "Partly. But they on all night, and that wastes a lot of energies.", "Partly. But they’re on all night, and that is wasting much energy."] },
    { speaker: 'them', text: "New York never stops, my friend. Never!", pt: "Nova York nunca para, meu amigo. Nunca!" },
    { speaker: 'you', text: "I know, it’s the city that never ____. But the people who live here need to sleep.", answer: "sleeps", wrong: ["sleep", "slept", "sweeps"], pt: "Eu sei, é a cidade que nunca dorme. Mas as pessoas que moram aqui precisam dormir." },
    { speaker: 'them', text: "Then they can buy curtains!", pt: "Então elas que comprem cortinas!" },
    { speaker: 'you', text: "Ha! But it’s not only the lights. The car horns honk ____.", answer: "incessantly", wrong: ["incessant", "innocently", "intensely"], pt: "Ha! Mas não são só as luzes. As buzinas tocam sem parar." },
    { speaker: 'them', text: "That’s the music of the city! I love it.", pt: "Essa é a música da cidade! Eu adoro." },
    { speaker: 'you', text: "Honestly, me too. I love the ____ of the city at night.", answer: "hubbub", wrong: ["hubby", "hubcap", "bubble"], pt: "Sinceramente, eu também. Adoro o burburinho da cidade à noite." },
    { speaker: 'them', text: "See? You’re a real New Yorker!", pt: "Viu? Você é um nova-iorquino de verdade!" },
    { speaker: 'you', text: "Maybe. But many New Yorkers say Times Square is a ____.", answer: "tourist trap", wrong: ["tourist traps", "tourist trip", "tourism trap"], pt: "Talvez. Mas muitos nova-iorquinos dizem que a Times Square é um pega-turista." },
    { speaker: 'them', text: "Bah! They just don’t like crowds.", pt: "Ah! Eles só não gostam de multidão." },
    { speaker: 'you', text: "Here’s an idea: turn off the ads at one in the morning, except on New Year’s Eve.", pt: "Tenho uma ideia: desligar os anúncios à uma da manhã, menos no Réveillon.", wrong: ["Here’s an idea: turn off the ads in one in the morning, except on New Year’s Eve.", "Here’s an idea: turning off the ads at one in the morning, except the New Year’s Eve.", "Here’s one idea: turn the ads off at the one of the morning, except on New Year’s Eve."] },
    { speaker: 'them', text: "Hmm. And the square would still be magic until one?", pt: "Hum. E a praça continuaria mágica até a uma?" },
    { speaker: 'you', text: "Of course. Everything in Times Square is ____. It doesn’t need to shine all night.", answer: "larger-than-life", wrong: ["larger-than-light", "large-than-life", "longer-than-life"], pt: "Claro. Tudo na Times Square é grandioso. Não precisa brilhar a noite toda." },
    { speaker: 'them', text: "Ha! OK, OK. Maybe the lights can sleep a little. But not me!", pt: "Ha! Tá, tá. Talvez as luzes possam dormir um pouco. Mas eu não!" },
  ],
}

const boss2: Dialogue = {
  scene: "During his show, Rico pulled you out of the crowd to dance with him and took a photo with you. Now he says the photo costs twenty dollars. Time to negotiate.",
  scenePt: "Durante o show, o Rico tirou você do meio da multidão para dançar com ele e tirou uma foto com você. Agora ele diz que a foto custa vinte dólares. Hora de negociar.",
  partner: rico,
  turns: [
    { speaker: 'them', text: "What a dancer! OK, my friend, the photo is twenty dollars.", pt: "Que dançarino! Tá bom, meu amigo, a foto custa vinte dólares." },
    { speaker: 'you', text: "Twenty? I didn’t ask for a photo. You ____ me to come up to the stage!", answer: "beckoned", wrong: ["beckon", "bracketed", "reckoned"], pt: "Vinte? Eu não pedi foto. Você acenou me chamando para subir ao palco!" },
    { speaker: 'them', text: "And you came! That’s a contract.", pt: "E você veio! Isso é um contrato." },
    { speaker: 'you', text: "A contract? To get here, I ____ through the crowd to see the street show.", answer: "jostled", wrong: ["jostle", "joggled", "hustled"], pt: "Contrato? Para chegar aqui, me acotovelei na multidão para ver o show de rua." },
    { speaker: 'them', text: "And it was worth it, right?", pt: "E valeu a pena, né?" },
    { speaker: 'you', text: "Not really. Someone ____ me, and I dropped my hot dog.", answer: "shoved", wrong: ["shove", "showed", "shaved"], pt: "Não muito. Alguém me empurrou, e eu deixei cair o meu cachorro-quente." },
    { speaker: 'them', text: "Ha! I’m sorry about the hot dog. But art is not free.", pt: "Ha! Sinto muito pelo cachorro-quente. Mas arte não é de graça." },
    { speaker: 'you', text: "I agree. Yesterday, we gave the ____ five dollars, and he was very happy.", answer: "street performer", wrong: ["street performers", "street performance", "street reformer"], pt: "Concordo. Ontem a gente deu cinco dólares para o artista de rua, e ele ficou muito feliz." },
    { speaker: 'them', text: "Five dollars is for amateurs. I’m a professional!", pt: "Cinco dólares é para amador. Eu sou profissional!" },
    { speaker: 'you', text: "Then be professional. And you also ____ our family picture this morning.", answer: "photobombed", wrong: ["photobomb", "photographed", "photocopied"], pt: "Então seja profissional. E você também invadiu a nossa foto de família hoje de manhã." },
    { speaker: 'them', text: "That was me? Ha! Free bonus.", pt: "Aquele era eu? Ha! Brinde grátis." },
    { speaker: 'you', text: "Everybody here wants money. A ____ shouted, “Water! One dollar!” and a man sold me a selfie stick.", answer: "hawker", wrong: ["hawkers", "hacker", "walker"], pt: "Todo mundo aqui quer dinheiro. Um ambulante gritou “Água! Um dólar!”, e um homem me vendeu um pau de selfie." },
    { speaker: 'them', text: "That’s Times Square, my friend. OK, fifteen.", pt: "Isso é a Times Square, meu amigo. Tá, quinze." },
    { speaker: 'you', text: "Five. Even a friendly ____ asked us for only a dollar.", answer: "panhandler", wrong: ["panhandlers", "panhandle", "handler"], pt: "Cinco. Até um pedinte simpático só nos pediu um dólar." },
    { speaker: 'them', text: "A dollar! I sing, I dance, I make you famous!", pt: "Um dólar! Eu canto, eu danço, eu te deixo famoso!" },
    { speaker: 'you', text: "Famous? Her ____ almost hit me in the face during the photo.", answer: "selfie stick", wrong: ["selfie sticks", "selfish stick", "self stick"], pt: "Famoso? O pau de selfie dela quase acertou a minha cara durante a foto." },
    { speaker: 'them', text: "That was my assistant. OK, OK. Ten dollars, final price.", pt: "Aquela era a minha assistente. Tá, tá. Dez dólares, preço final." },
    { speaker: 'you', text: "Eight, and I keep my wallet in my front pocket. There are ____ in crowded places.", answer: "pickpockets", wrong: ["pickpocket", "pickpocketed", "pinpoints"], pt: "Oito, e eu guardo a carteira no bolso da frente. Tem batedor de carteira nos lugares cheios." },
    { speaker: 'them', text: "Ha! Smart tourist. Eight dollars. Deal.", pt: "Ha! Turista esperto. Oito dólares. Fechado." },
    { speaker: 'you', text: "Deal. And honestly, at night the whole square is lit up like a Christmas ____. Your show fits right in.", answer: "tree", wrong: ["trees", "three", "treat"], pt: "Fechado. E, sinceramente, à noite a praça inteira fica iluminada como árvore de Natal. O seu show combina direitinho." },
    { speaker: 'them', text: "Thank you! Come back tomorrow. Same corner, same price!", pt: "Obrigado! Volte amanhã. Mesma esquina, mesmo preço!" },
  ],
}

export const timesSquareBosses: Dialogue[] = [boss1, boss2]
