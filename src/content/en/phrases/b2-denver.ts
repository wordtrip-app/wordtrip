import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Denver (B2): idioms and expressions, one long dialogue (altitude, a fourteener and a brewery) and the boss
// conversations (a gentrification debate with a developer and a noisy rental next to his construction site).
// Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const denverPhrases: Sense[] = [
  p("Take it slow", "teɪk ɪt sloʊ", "teɪk ɪt sləʊ", {
    definition: "do something calmly, without hurrying",
    definitionPt: "Fazer algo com calma, sem pressa.",
    translationPt: "Ir com calma",
    example: { text: "Take it ____ on your first day at altitude.", answer: "slow", wrong: ["slowly", "low", "show"], pt: "Vá com calma no seu primeiro dia na altitude." },
    topics: ['health'],
  }),
  p("On cloud nine", "ɑːn klaʊd naɪn", "ɒn klaʊd naɪn", {
    definition: "extremely happy",
    definitionPt: "Extremamente feliz.",
    translationPt: "Nas nuvens",
    example: { text: "I was on cloud ____ at the summit.", answer: "nine", wrong: ["mine", "nice", "night"], pt: "Eu estava nas nuvens no cume." },
    topics: ['feelings'],
  }),
  p("Have your head in the clouds", "hæv jʊr hed ɪn ðə klaʊdz", "hæv jɔː hed ɪn ðə klaʊdz", {
    definition: "have ideas that are not realistic",
    definitionPt: "Ter ideias que não são realistas.",
    translationPt: "Viver no mundo da lua",
    example: { text: "You have your head in the ____.", answer: "clouds", wrong: ["clowns", "cloud", "crowds"], pt: "Você vive no mundo da lua." },
    topics: ['communication'],
  }),
  p("Priced out", "praɪst aʊt", "praɪst aʊt", {
    definition: "forced to leave because things became too expensive",
    definitionPt: "Obrigado a sair porque tudo ficou caro demais.",
    translationPt: "Expulso pelos preços",
    example: { text: "Teachers are being priced ____ of the city.", answer: "out", wrong: ["off", "up", "away"], pt: "Os professores estão sendo expulsos da cidade pelos preços." },
    topics: ['money'],
  }),
  p("The writing is on the wall", "ðə ˈraɪtɪŋ ɪz ɑːn ðə wɔːl", "ðə ˈraɪtɪŋ ɪz ɒn ðə wɔːl", {
    definition: "there are clear signs that something bad will happen",
    definitionPt: "Há sinais claros de que algo ruim vai acontecer.",
    translationPt: "Os sinais estão aí",
    example: { text: "The writing is on the ____ for the old shops.", answer: "wall", wrong: ["well", "walls", "hall"], pt: "Os sinais estão aí para as lojas antigas." },
    topics: ['communication'],
  }),
  p("Progress comes at a price", "ˈprɑːɡres kʌmz æt ə praɪs", "ˈprəʊɡres kʌmz æt ə praɪs", {
    definition: "improvements also bring costs or losses",
    definitionPt: "Melhorias também trazem custos ou perdas.",
    translationPt: "O progresso tem um preço",
    example: { text: "Change is good, but progress comes at a ____.", answer: "price", wrong: ["prize", "place", "prices"], pt: "Mudança é bom, mas o progresso tem um preço." },
    topics: ['communication', 'money'],
  }),
  p("Not in my backyard", "nɑːt ɪn maɪ ˌbækˈjɑːrd", "nɒt ɪn maɪ ˌbækˈjɑːd", {
    definition: "said by people who accept a project, but not near their own home",
    definitionPt: "Dito por quem aceita um projeto, mas não perto da própria casa.",
    translationPt: "Aqui perto de casa, não",
    example: { text: "Everyone wants cheap housing, but it’s always “not in my ____”.", answer: "backyard", wrong: ["backpack", "barnyard", "background"], pt: "Todo mundo quer moradia barata, mas sempre “aqui perto de casa, não”." },
    topics: ['home', 'communication'],
  }),
  p("Bite off more than you can chew", "baɪt ɔːf mɔːr ðən ju kən tʃuː", "baɪt ɒf mɔː ðən ju kən tʃuː", {
    definition: "try to do something too difficult for you",
    definitionPt: "Tentar fazer algo difícil demais para você.",
    translationPt: "Dar o passo maior que a perna",
    example: { text: "Don’t bite off more than you can ____ on your first hike.", answer: "chew", wrong: ["choose", "show", "chow"], pt: "Não dê o passo maior que a perna na sua primeira trilha." },
    topics: ['communication'],
  }),
  p("Pace yourself", "peɪs jɚˈself", "peɪs jɔːˈself", {
    definition: "do something at a steady speed, so you have energy until the end",
    definitionPt: "Fazer algo num ritmo constante, para ter energia até o fim.",
    translationPt: "Dosar o ritmo",
    example: { text: "____ yourself; the trail is long.", answer: "Pace", accepted: ["pace"], wrong: ["Place", "Face", "Paste"], pt: "Dose o ritmo; a trilha é longa." },
    topics: ['sports', 'health'],
  }),
  p("I’ll drink to that!", "aɪl drɪŋk tə ðæt", "aɪl drɪŋk tə ðæt", {
    definition: "I agree completely",
    definitionPt: "Concordo plenamente.",
    translationPt: "Um brinde a isso!",
    example: { text: "A quieter room and a discount? I’ll ____ to that!", answer: "drink", wrong: ["drank", "think", "drunk"], pt: "Um quarto mais silencioso e um desconto? Um brinde a isso!" },
    topics: ['communication', 'food'],
  }),
  p("An acquired taste", "ən əˈkwaɪɚd teɪst", "ən əˈkwaɪəd teɪst", {
    definition: "something you only start to like after trying it many times",
    definitionPt: "Algo que você só começa a gostar depois de provar muitas vezes.",
    translationPt: "Um gosto que se aprende a gostar",
    example: { text: "Dark beer is an acquired ____.", answer: "taste", wrong: ["test", "toast", "tastes"], pt: "Cerveja escura é um gosto que se aprende a gostar." },
    topics: ['food'],
  }),
  p("The city is losing its soul", "ðə ˈsɪti ɪz ˈluːzɪŋ ɪts soʊl", "ðə ˈsɪti ɪz ˈluːzɪŋ ɪts səʊl", {
    definition: "the city is losing what made it special",
    definitionPt: "A cidade está perdendo o que a tornava especial.",
    translationPt: "A cidade está perdendo a alma",
    example: { text: "With every old bar that closes, the city is losing its ____.", answer: "soul", wrong: ["sole", "soil", "seal"], pt: "A cada bar antigo que fecha, a cidade está perdendo a alma." },
    topics: ['places', 'feelings'],
  }),
  p("Turn a blind eye", "tɝːn ə blaɪnd aɪ", "tɜːn ə blaɪnd aɪ", {
    definition: "pretend not to see something wrong",
    definitionPt: "Fingir não ver algo errado.",
    translationPt: "Fazer vista grossa",
    example: { text: "The city turns a blind ____ to the evictions.", answer: "eye", wrong: ["eyes", "aye", "ear"], pt: "A cidade faz vista grossa para os despejos." },
    topics: ['communication'],
  }),
  p("Sky-high prices", "ˌskaɪˈhaɪ ˈpraɪsɪz", "ˌskaɪˈhaɪ ˈpraɪsɪz", {
    definition: "prices that are extremely expensive",
    definitionPt: "Preços extremamente caros.",
    translationPt: "Preços nas alturas",
    example: { text: "With these sky-____ prices, I expect silence.", answer: "high", wrong: ["hi", "height", "higher"], pt: "Com esses preços nas alturas, eu espero silêncio." },
    topics: ['money'],
  }),
  p("Keep your feet on the ground", "kiːp jʊr fiːt ɑːn ðə ɡraʊnd", "kiːp jɔː fiːt ɒn ðə ɡraʊnd", {
    definition: "stay realistic and sensible",
    definitionPt: "Continuar realista e sensato.",
    translationPt: "Manter os pés no chão",
    example: { text: "Even on the summit, keep your feet on the ____.", answer: "ground", wrong: ["grand", "round", "grounds"], pt: "Mesmo no cume, mantenha os pés no chão." },
    topics: ['communication'],
  }),
]

const dlg1: Sense = dialogue("denver-altitude-fourteener", "Altitude, a fourteener and a brewery", {
  cefr: 'B2',
  summaryPt: "Com uma amiga de Denver: enjoo da altitude, subida a uma montanha de mais de 4 mil metros e cervejas artesanais",
  topics: ['health', 'sports'],
  dialogue: {
    scene: "A friend who lives in Denver helps you get used to the altitude, takes you up a very high mountain and then to her favorite brewery.",
    scenePt: "Uma amiga que mora em Denver te ajuda a se acostumar com a altitude, te leva a uma montanha bem alta e depois à cervejaria favorita dela.",
    partner: { name: "Dani, a friend from Denver", icon: "🏔️" },
    turns: [
      { speaker: 'them', text: "Welcome to Denver! How are you feeling?", pt: "Bem-vindo a Denver! Como você está se sentindo?" },
      { speaker: 'you', text: "A bit strange. I felt ____ on the first night because of the altitude.", answer: "nauseous", accepted: ["sick"], wrong: ["nervous", "noxious", "nausea"], pt: "Meio estranho. Fiquei enjoado na primeira noite por causa da altitude." },
      { speaker: 'them', text: "That’s normal. The city is really high.", pt: "Isso é normal. A cidade é bem alta." },
      { speaker: 'you', text: "I know. Denver’s ____ is exactly one mile.", answer: "elevation", wrong: ["elevator", "evaluation", "elegance"], pt: "Eu sei. A altitude de Denver é exatamente uma milha." },
      { speaker: 'them', text: "Let’s climb a mountain tomorrow!", pt: "Vamos subir uma montanha amanhã!" },
      { speaker: 'you', text: "Tomorrow? Most people ____ to the altitude in two or three days.", answer: "acclimate", wrong: ["accumulate", "climate", "acclaim"], pt: "Amanhã? A maioria das pessoas se aclimata à altitude em dois ou três dias." },
      { speaker: 'them', text: "Fine, let’s go on Thursday. It’s a big one, over four thousand meters.", pt: "Tá, vamos na quinta. É uma das grandes, com mais de quatro mil metros." },
      { speaker: 'you', text: "Wow. You need a lot of stamina to climb a ____.", answer: "fourteener", wrong: ["fourteen", "foreigner", "frontier"], pt: "Uau. Você precisa de muito fôlego para subir uma montanha de mais de 4.270 metros." },
      { speaker: 'them', text: "And water. Bring three liters.", pt: "E água. Leve três litros." },
      { speaker: 'you', text: "Right. At high altitude, you ____ faster.", answer: "dehydrate", wrong: ["hydrate", "dehydrated", "decorate"], pt: "Certo. Em altitude alta, você desidrata mais rápido." },
      { speaker: 'them', text: "Thursday, 5 a.m.... Hey, don’t run!", pt: "Quinta, 5 da manhã... Ei, não corre!" },
      { speaker: 'you', text: "Sorry. ____ yourself; the trail is long. I know.", answer: "Pace", accepted: ["pace"], wrong: ["Place", "Face", "Paste"], pt: "Desculpa. Dose o ritmo; a trilha é longa. Eu sei." },
      { speaker: 'them', text: "How are you doing? You look tired.", pt: "Como você está? Parece cansado." },
      { speaker: 'you', text: "Everyone is ____ on the last part of the trail, me too!", answer: "gasping", wrong: ["grasping", "gasp", "clasping"], pt: "Todo mundo está ofegante na última parte da trilha, eu também!" },
      { speaker: 'them', text: "Ten more minutes... We made it!", pt: "Mais dez minutos... Conseguimos!" },
      { speaker: 'you', text: "We arrived ____ at the summit, but we made it!", answer: "breathless", wrong: ["breathing", "brainless", "restless"], pt: "Chegamos sem fôlego ao cume, mas conseguimos!" },
      { speaker: 'them', text: "So? How do you feel up here?", pt: "E aí? Como você se sente aqui em cima?" },
      { speaker: 'you', text: "Incredible. I’m on cloud ____!", answer: "nine", wrong: ["mine", "nice", "night"], pt: "Incrível. Estou nas nuvens!" },
      { speaker: 'them', text: "Me too. But look at those dark clouds. Storms come every afternoon.", pt: "Eu também. Mas olha aquelas nuvens escuras. Tem tempestade toda tarde." },
      { speaker: 'you', text: "Let’s go now. The ____ is harder on your knees than the climb anyway.", answer: "descent", wrong: ["decent", "dissent", "descend"], pt: "Vamos agora. A descida é mais pesada para os joelhos que a subida, de qualquer jeito." },
      { speaker: 'them', text: "That night... “Welcome to my favorite taproom! What do you want?”", pt: "Naquela noite... “Bem-vindo ao meu bar de cervejaria favorito! O que você quer?”" },
      { speaker: 'you', text: "I don’t know. Can I ____ that one before I order?", answer: "sample", accepted: ["try"], wrong: ["simple", "samples", "stamp"], pt: "Não sei. Posso provar aquela antes de pedir?" },
      { speaker: 'them', text: "Sure. That’s their famous IPA.", pt: "Claro. É a IPA famosa deles." },
      { speaker: 'you', text: "Ugh! This IPA is very ____.", answer: "hoppy", wrong: ["happy", "hobby", "hopping"], pt: "Argh! Esta IPA é bem lupulada." },
      { speaker: 'them', text: "Then try the honey one.", pt: "Então prova a de mel." },
      { speaker: 'you', text: "Mmm, much better. This beer is ____ and sweet.", answer: "malty", wrong: ["salty", "melty", "molten"], pt: "Hum, bem melhor. Esta cerveja é maltada e doce." },
      { speaker: 'them', text: "Great, I’ll order two big glasses!", pt: "Ótimo, vou pedir dois copos grandes!" },
      { speaker: 'you', text: "Only one for me. At altitude, one ____ feels like two.", answer: "pint", wrong: ["paint", "pints", "point"], pt: "Só um para mim. Na altitude, um copo parece dois." },
    ],
  },
})

export const denverDialogues: Sense[] = [dlg1]

const chad = { name: "Chad, o incorporador imobiliário", icon: "🏗️" }

const boss1: Dialogue = {
  scene: "At a neighborhood meeting, Chad presents his plan: three luxury towers where old houses stand today. You raise your hand.",
  scenePt: "Numa reunião do bairro, o Chad apresenta o plano dele: três torres de luxo onde hoje ficam casas antigas. Você levanta a mão.",
  partner: chad,
  turns: [
    { speaker: 'them', text: "Our new towers will bring life to this neighborhood!", pt: "As nossas torres novas vão trazer vida a este bairro!" },
    { speaker: 'you', text: "But your company will ____ ten houses for the new tower.", answer: "demolish", wrong: ["demolished", "diminish", "abolish"], pt: "Mas a sua empresa vai demolir dez casas para a torre nova." },
    { speaker: 'them', text: "Old houses. Nobody wants them.", pt: "Casas velhas. Ninguém quer." },
    { speaker: 'you', text: "People live in them! Last year, the owner of the next block ____ the old tenants to build condos.", answer: "evicted", wrong: ["evict", "elected", "evoked"], pt: "Tem gente morando nelas! No ano passado, o dono do quarteirão vizinho despejou os inquilinos antigos para construir apartamentos." },
    { speaker: 'them', text: "That’s the market.", pt: "É o mercado." },
    { speaker: 'you', text: "The market? Rents ____ after the new stadium opened.", answer: "skyrocketed", wrong: ["skyrocket", "skyrockets", "skydived"], pt: "O mercado? Os aluguéis dispararam depois que o estádio novo abriu." },
    { speaker: 'them', text: "Prices go up when a place becomes popular.", pt: "Os preços sobem quando um lugar fica popular." },
    { speaker: 'you', text: "And high rents ____ the people who built the neighborhood.", answer: "displace", wrong: ["displays", "replace", "displaced"], pt: "E aluguéis altos expulsam as pessoas que construíram o bairro." },
    { speaker: 'them', text: "They can move to cheaper areas.", pt: "Elas podem se mudar para áreas mais baratas." },
    { speaker: 'you', text: "That’s what happened. The old families moved to the ____, two hours away.", answer: "outskirts", wrong: ["outsiders", "outskirt", "skirts"], pt: "Foi o que aconteceu. As famílias antigas se mudaram para a periferia, a duas horas daqui." },
    { speaker: 'them', text: "And they drive in. What’s the problem?", pt: "E vêm de carro. Qual é o problema?" },
    { speaker: 'you', text: "Urban ____ eats farmland every year, and commutes get longer.", answer: "sprawl", wrong: ["spawn", "scrawl", "sprawls"], pt: "A expansão urbana desordenada engole terras agrícolas todo ano, e os trajetos ficam mais longos." },
    { speaker: 'them', text: "OK, but new people want to live here.", pt: "Tá, mas gente nova quer morar aqui." },
    { speaker: 'you', text: "I know. The ____ of tech workers changed the city.", answer: "influx", wrong: ["influence", "inflation", "reflux"], pt: "Eu sei. A chegada em massa de profissionais de tecnologia mudou a cidade." },
    { speaker: 'them', text: "Change is good. Progress comes at a price.", pt: "Mudança é bom. O progresso tem um preço." },
    { speaker: 'you', text: "But who pays it? High rents hurt poor families ____.", answer: "disproportionately", wrong: ["proportionately", "disproportionate", "disappointingly"], pt: "Mas quem paga? Aluguéis altos prejudicam desproporcionalmente as famílias pobres." },
    { speaker: 'them', text: "We bring jobs, cafés, nice shops...", pt: "Trazemos empregos, cafés, lojas bonitas..." },
    { speaker: 'you', text: "The neighborhood is full of ____ shops now, but nobody here can afford them.", answer: "upscale", wrong: ["upscaled", "outscale", "upstate"], pt: "O bairro está cheio de lojas sofisticadas agora, mas ninguém daqui pode pagar." },
    { speaker: 'them', text: "So what do you want? No new buildings at all?", pt: "Então o que você quer? Nenhum prédio novo?" },
    { speaker: 'you', text: "No. But affordable ____ is the city’s biggest problem.", answer: "housing", wrong: ["houses", "hosing", "household"], pt: "Não. Mas moradia acessível é o maior problema da cidade." },
    { speaker: 'them', text: "And what does that have to do with my towers?", pt: "E o que isso tem a ver com as minhas torres?" },
    { speaker: 'you', text: "Build cheap apartments too. A city should be ____ for rich and poor.", answer: "inclusive", wrong: ["exclusive", "inclusion", "conclusive"], pt: "Construa apartamentos baratos também. Uma cidade deveria ser inclusiva para ricos e pobres." },
    { speaker: 'them', text: "That costs money...", pt: "Isso custa dinheiro..." },
    { speaker: 'you', text: "The city needs a ____ plan for housing, not just towers.", answer: "long-term", wrong: ["lifelong", "long-time", "short-term"], pt: "A cidade precisa de um plano de longo prazo para moradia, não só de torres." },
    { speaker: 'them', text: "Hmm. Twenty percent of the apartments at lower prices... Maybe.", pt: "Hmm. Vinte por cento dos apartamentos a preço mais baixo... Talvez." },
    { speaker: 'you', text: "Good, because without that, the writing is on the ____ for this neighborhood.", answer: "wall", wrong: ["well", "walls", "hall"], pt: "Ótimo, porque sem isso, os sinais estão aí para este bairro." },
  ],
}

const boss2: Dialogue = {
  scene: "You rented a short-stay apartment from Chad. Next door, his company is tearing down a building, starting at seven every morning.",
  scenePt: "Você alugou um apartamento por temporada do Chad. Do lado, a empresa dele está demolindo um prédio, a partir das sete da manhã todo dia.",
  partner: chad,
  turns: [
    { speaker: 'them', text: "Good morning! Enjoying the apartment?", pt: "Bom dia! Curtindo o apartamento?" },
    { speaker: 'you', text: "Not really. They are ____ the building next to our apartment!", answer: "demolishing", wrong: ["demolish", "diminishing", "polishing"], pt: "Nem um pouco. Estão demolindo o prédio ao lado do nosso apartamento!" },
    { speaker: 'them', text: "Ah, the construction. It’s only during the day.", pt: "Ah, a obra. É só durante o dia." },
    { speaker: 'you', text: "It starts at seven. We couldn’t sleep ____ with the drilling outside.", answer: "comfortably", wrong: ["comfortable", "comforting", "conformably"], pt: "Começa às sete. Não conseguimos dormir confortavelmente com a britadeira lá fora." },
    { speaker: 'them', text: "But the windows are very good.", pt: "Mas as janelas são muito boas." },
    { speaker: 'you', text: "The website said the windows were ____.", answer: "soundproof", wrong: ["waterproof", "soundtrack", "foolproof"], pt: "O site dizia que as janelas eram à prova de som." },
    { speaker: 'them', text: "They are... mostly.", pt: "E são... quase." },
    { speaker: 'you', text: "And the construction noise was ____ louder this morning.", answer: "noticeably", wrong: ["notary", "noticeable", "notoriously"], pt: "E o barulho da obra estava visivelmente mais alto hoje de manhã." },
    { speaker: 'them', text: "It’s only for a few more weeks.", pt: "É só por mais algumas semanas." },
    { speaker: 'you', text: "There’s dust everywhere, too. My son is ____ at night; I think it’s the dust.", answer: "wheezing", wrong: ["sneezing", "wheeling", "wheeze"], pt: "Tem poeira por todo lado também. O meu filho está com chiado à noite; acho que é a poeira." },
    { speaker: 'them', text: "Oh. I’m sorry to hear that.", pt: "Ah. Sinto muito." },
    { speaker: 'you', text: "And this morning I felt ____ when I stood up, after two nights without sleep.", answer: "lightheaded", accepted: ["dizzy"], wrong: ["lighthearted", "headless", "lighted"], pt: "E hoje de manhã fiquei zonzo quando me levantei, depois de duas noites sem dormir." },
    { speaker: 'them', text: "Look, when the tower is ready, this area will be amazing!", pt: "Olha, quando a torre ficar pronta, esta área vai ficar incrível!" },
    { speaker: 'you', text: "Maybe, but you have your head in the ____. Right now it’s a nightmare.", answer: "clouds", wrong: ["clowns", "cloud", "crowds"], pt: "Talvez, mas você vive no mundo da lua. Agora é um pesadelo." },
    { speaker: 'them', text: "Other guests don’t complain.", pt: "Os outros hóspedes não reclamam." },
    { speaker: 'you', text: "I doubt it. You can’t turn a blind ____ to this.", answer: "eye", wrong: ["eyes", "aye", "ear"], pt: "Duvido. Você não pode fazer vista grossa para isso." },
    { speaker: 'them', text: "So what do you want?", pt: "Então o que você quer?" },
    { speaker: 'you', text: "A discount. With these sky-____ prices, I expect silence.", answer: "high", wrong: ["hi", "height", "higher"], pt: "Um desconto. Com esses preços nas alturas, eu espero silêncio." },
    { speaker: 'them', text: "Ten percent?", pt: "Dez por cento?" },
    { speaker: 'you', text: "Ten? Our room isn’t ____ at all, and it faces the site.", answer: "soundproof", wrong: ["waterproof", "soundtrack", "foolproof"], pt: "Dez? O nosso quarto não é nada à prova de som, e dá de frente para a obra." },
    { speaker: 'them', text: "OK. Twenty-five percent, one free night, and an apartment on the quiet side of the building.", pt: "Tá. Vinte e cinco por cento, uma noite grátis e um apartamento no lado silencioso do prédio." },
    { speaker: 'you', text: "A quieter room and a discount? I’ll ____ to that!", answer: "drink", wrong: ["drank", "think", "drunk"], pt: "Um quarto mais silencioso e um desconto? Um brinde a isso!" },
  ],
}

export const denverBosses: Dialogue[] = [boss1, boss2]
