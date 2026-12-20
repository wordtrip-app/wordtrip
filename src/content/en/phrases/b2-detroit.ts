import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Detroit (B2): idioms and expressions, one long dialogue (a walk from the Motown studio to the riverfront) and the boss
// conversations (a debate about robots and jobs and a complaint about a used van). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const detroitPhrases: Sense[] = [
  p("The Motor City", "ðə ˈmoʊtɚ ˈsɪti", "ðə ˈməʊtə ˈsɪti", {
    definition: "a famous nickname for Detroit",
    definitionPt: "Um apelido famoso de Detroit.",
    translationPt: "A Cidade do Motor",
    example: { text: "They call Detroit the Motor ____.", answer: "City", accepted: ["city"], wrong: ["Town", "Cities", "Kitty"], pt: "Chamam Detroit de Cidade do Motor." },
    topics: ['places'],
  }),
  p("Get the ball rolling", "ɡet ðə bɔːl ˈroʊlɪŋ", "ɡet ðə bɔːl ˈrəʊlɪŋ", {
    definition: "start an activity or a process",
    definitionPt: "Dar início a uma atividade ou a um processo.",
    translationPt: "Dar o pontapé inicial",
    example: { text: "Let’s get the ball ____ on the new project.", answer: "rolling", wrong: ["rolled", "running", "falling"], pt: "Vamos dar o pontapé inicial no projeto novo." },
    topics: ['actions', 'work'],
  }),
  p("Back on track", "bæk ɑːn træk", "bæk ɒn træk", {
    definition: "going well again after problems",
    definitionPt: "Indo bem de novo depois de problemas.",
    translationPt: "De volta aos trilhos",
    example: { text: "The city is finally back on ____.", answer: "track", wrong: ["truck", "tracks", "trick"], pt: "A cidade finalmente voltou aos trilhos." },
    topics: ['communication'],
  }),
  p("Hit the brakes", "hɪt ðə breɪks", "hɪt ðə breɪks", {
    definition: "stop or slow down something quickly",
    definitionPt: "Parar ou desacelerar algo rapidamente.",
    translationPt: "Pisar no freio",
    example: { text: "We need to hit the ____ on this plan.", answer: "brakes", wrong: ["breaks", "brake", "bikes"], pt: "Precisamos pisar no freio neste plano." },
    topics: ['actions', 'transport'],
  }),
  p("In the driver’s seat", "ɪn ðə ˈdraɪvɚz siːt", "ɪn ðə ˈdraɪvəz siːt", {
    definition: "in control of a situation",
    definitionPt: "No controle de uma situação.",
    translationPt: "No controle, com a faca e o queijo na mão",
    example: { text: "Now the buyer is in the driver’s ____.", answer: "seat", wrong: ["sit", "set", "sheet"], pt: "Agora quem está no controle é o comprador." },
    topics: ['communication'],
  }),
  p("Run out of gas", "rʌn aʊt əv ɡæs", "rʌn aʊt əv ɡæs", {
    definition: "lose your energy or enthusiasm",
    definitionPt: "Perder a energia ou o entusiasmo.",
    translationPt: "Ficar sem gás, perder o pique",
    example: { text: "I ran out of ____ after lunch.", answer: "gas", wrong: ["glass", "gasp", "guess"], pt: "Fiquei sem gás depois do almoço." },
    topics: ['feelings'],
  }),
  p("Kick the tires", "kɪk ðə taɪɚz", "kɪk ðə taɪəz", {
    definition: "check something quickly before you buy it",
    definitionPt: "Dar uma conferida rápida em algo antes de comprar.",
    translationPt: "Dar uma olhada antes de comprar",
    example: { text: "We just want to kick the ____ today.", answer: "tires", wrong: ["tries", "times", "tigers"], pt: "Hoje só queremos dar uma olhada." },
    topics: ['money', 'transport'],
  }),
  p("Under the hood", "ˈʌndɚ ðə hʊd", "ˈʌndə ðə hʊd", {
    definition: "in the hidden parts that make something work",
    definitionPt: "Nas partes escondidas que fazem algo funcionar.",
    translationPt: "Por dentro, debaixo do capô",
    example: { text: "Let’s look under the ____.", answer: "hood", wrong: ["hook", "hoot", "hold"], pt: "Vamos olhar debaixo do capô." },
    topics: ['transport'],
  }),
  p("Shift into high gear", "ʃɪft ˈɪntuː haɪ ɡɪr", "ʃɪft ˈɪntuː haɪ ɡɪə", {
    definition: "start working faster and harder",
    definitionPt: "Começar a trabalhar mais rápido e com mais força.",
    translationPt: "Acelerar o ritmo",
    example: { text: "The factory shifted into high ____.", answer: "gear", wrong: ["year", "gaze", "grade"], pt: "A fábrica acelerou o ritmo." },
    topics: ['work'],
  }),
  p("Too good to be true", "tuː ɡʊd tə bi truː", "tuː ɡʊd tə bi truː", {
    definition: "so attractive that it is probably a trick",
    definitionPt: "Tão atraente que provavelmente é uma armadilha.",
    translationPt: "Bom demais para ser verdade",
    example: { text: "That price is too good to be ____.", answer: "true", wrong: ["truth", "through", "tree"], pt: "Esse preço é bom demais para ser verdade." },
    topics: ['money', 'communication'],
  }),
  p("Hit rock bottom", "hɪt rɑːk ˈbɑːtəm", "hɪt rɒk ˈbɒtəm", {
    definition: "reach the worst possible point",
    definitionPt: "Chegar ao pior ponto possível.",
    translationPt: "Chegar ao fundo do poço",
    example: { text: "In 2013, the city hit rock ____.", answer: "bottom", wrong: ["button", "bottle", "bottoms"], pt: "Em 2013, a cidade chegou ao fundo do poço." },
    topics: ['feelings'],
  }),
  p("Bounce back", "baʊns bæk", "baʊns bæk", {
    definition: "recover after a difficult time",
    definitionPt: "Se recuperar depois de uma fase difícil.",
    translationPt: "Dar a volta por cima, se recuperar",
    example: { text: "Detroit always bounces ____.", answer: "back", wrong: ["bake", "black", "pack"], pt: "Detroit sempre dá a volta por cima." },
    topics: ['feelings'],
  }),
  p("Pull the plug", "pʊl ðə plʌɡ", "pʊl ðə plʌɡ", {
    definition: "stop a project, often by cutting its money",
    definitionPt: "Encerrar um projeto, muitas vezes cortando o dinheiro.",
    translationPt: "Cancelar, puxar o plugue",
    example: { text: "The company pulled the ____ on the factory.", answer: "plug", wrong: ["plum", "plot", "pug"], pt: "A empresa cancelou a fábrica." },
    topics: ['work'],
  }),
  p("Elbow grease", "ˈelboʊ ɡriːs", "ˈelbəʊ ɡriːs", {
    definition: "hard physical effort, especially for cleaning or fixing",
    definitionPt: "Esforço físico pesado, principalmente para limpar ou consertar.",
    translationPt: "Esforço braçal, muque",
    example: { text: "This old car just needs some elbow ____.", answer: "grease", wrong: ["geese", "grace", "greed"], pt: "Este carro velho só precisa de um pouco de muque." },
    topics: ['work', 'actions'],
  }),
  p("Take it for a spin", "teɪk ɪt fɔːr ə spɪn", "teɪk ɪt fɔːr ə spɪn", {
    definition: "drive a vehicle for a short time to try it",
    definitionPt: "Dirigir um veículo por pouco tempo para testar.",
    translationPt: "Dar uma voltinha (para testar)",
    example: { text: "Can I take it for a ____?", answer: "spin", wrong: ["spine", "span", "spill"], pt: "Posso dar uma voltinha com ele?" },
    topics: ['transport'],
  }),
  p("Time will tell", "taɪm wɪl tel", "taɪm wɪl tel", {
    definition: "we will know the answer in the future",
    definitionPt: "Vamos saber a resposta no futuro.",
    translationPt: "Só o tempo dirá",
    example: { text: "Will the plan work? Time will ____.", answer: "tell", wrong: ["tale", "toll", "tall"], pt: "O plano vai dar certo? Só o tempo dirá." },
    topics: ['time', 'communication'],
  }),
]

const dlg1: Sense = dialogue("detroit-motown-to-the-riverfront", "From Motown to the riverfront", {
  cefr: 'B2',
  summaryPt: "Um passeio com uma moradora: a linha de montagem, o estúdio da Motown, casas vazias, hortas urbanas e a fronteira com o Canadá",
  topics: ['places', 'music'],
  dialogue: {
    scene: "A local friend shows you her city, from the famous music studio to the river, and tells you how Detroit fell and rose again.",
    scenePt: "Uma amiga daqui mostra a cidade dela, do estúdio de música famoso até o rio, e conta como Detroit caiu e se levantou de novo.",
    partner: { name: "Keisha, a Detroit local", icon: "🎶" },
    turns: [
      { speaker: 'them', text: "Welcome to Detroit! Do you know its nickname?", pt: "Bem-vindo a Detroit! Sabe o apelido da cidade?" },
      { speaker: 'you', text: "Of course! They call Detroit the Motor ____.", answer: "City", accepted: ["city"], wrong: ["Town", "Cities", "Kitty"], pt: "Claro! Chamam Detroit de Cidade do Motor." },
      { speaker: 'them', text: "Right. Cars changed this city, and the whole world.", pt: "Isso. Os carros mudaram esta cidade, e o mundo inteiro." },
      { speaker: 'you', text: "I know. Ford introduced the moving ____ line in 1913.", answer: "assembly", wrong: ["assemble", "ascent", "assemblies"], pt: "Eu sei. A Ford criou a linha de montagem móvel em 1913." },
      { speaker: 'them', text: "Then music came too. Here we are: the little house where Motown started.", pt: "Depois veio a música também. Chegamos: a casinha onde a Motown começou." },
      { speaker: 'you', text: "Wow. Motown is ____ part of American history.", answer: "undeniably", wrong: ["undeniable", "unbelievably", "understandably"], pt: "Uau. A Motown é inegavelmente parte da história americana." },
      { speaker: 'them', text: "Listen to this song. Can you feel it?", pt: "Escuta esta música. Consegue sentir?" },
      { speaker: 'you', text: "Yes! That bass line has a great ____.", answer: "groove", wrong: ["grove", "grooves", "glove"], pt: "Sim! Aquela linha de baixo tem um balanço ótimo." },
      { speaker: 'them', text: "Now look at this street. Many houses here are empty.", pt: "Agora olha esta rua. Muitas casas aqui estão vazias." },
      { speaker: 'you', text: "I read that there are thousands of ____ lots in the city.", answer: "vacant", wrong: ["vacation", "vacancy", "vagrant"], pt: "Li que há milhares de terrenos vagos na cidade." },
      { speaker: 'them', text: "Yes. In 1950, almost two million people lived here. Today, about six hundred and forty thousand.", pt: "Sim. Em 1950, quase dois milhões de pessoas moravam aqui. Hoje, umas seiscentas e quarenta mil." },
      { speaker: 'you', text: "So Detroit’s population ____ for sixty years.", answer: "shrank", accepted: ["shrunk"], wrong: ["shrink", "shrinking", "shrieked"], pt: "Então a população de Detroit encolheu durante sessenta anos." },
      { speaker: 'them', text: "And then the city ran out of money.", pt: "E aí a cidade ficou sem dinheiro." },
      { speaker: 'you', text: "Right. In 2013, Detroit filed for ____.", answer: "bankruptcy", wrong: ["bankrupt", "bankrupts", "bankruptcies"], pt: "É. Em 2013, Detroit pediu falência." },
      { speaker: 'them', text: "It was hard. But look at this garden!", pt: "Foi difícil. Mas olha esta horta!" },
      { speaker: 'you', text: "Beautiful! Volunteers are fighting ____ with gardens and murals.", answer: "blight", wrong: ["bright", "flight", "blights"], pt: "Linda! Voluntários estão combatendo a degradação com hortas e murais." },
      { speaker: 'them', text: "Exactly. And downtown is full of new restaurants and hotels.", pt: "Exatamente. E o centro está cheio de restaurantes e hotéis novos." },
      { speaker: 'you', text: "The city made an amazing ____ after 2013.", answer: "comeback", wrong: ["comedown", "callback", "comebacks"], pt: "A cidade deu uma volta por cima incrível depois de 2013." },
      { speaker: 'them', text: "See that big old building? It was empty for years.", pt: "Está vendo aquele prédio grande e antigo? Ficou vazio por anos." },
      { speaker: 'you', text: "The train station! Ford ____ the old train station and opened it again in 2024.", answer: "refurbished", wrong: ["refurbish", "refunded", "refreshed"], pt: "A estação de trem! A Ford reformou a antiga estação de trem e a reabriu em 2024." },
      { speaker: 'them', text: "Now, the river. Guess which country is on the other side?", pt: "Agora, o rio. Adivinha qual país fica do outro lado?" },
      { speaker: 'you', text: "Canada! The bridge is one of the busiest border ____ in North America.", answer: "crossings", wrong: ["crossing", "crosses", "closings"], pt: "O Canadá! A ponte é uma das passagens de fronteira mais movimentadas da América do Norte." },
      { speaker: 'them', text: "And here’s a fun fact: that Canadian city, Windsor, is south of Detroit.", pt: "E uma curiosidade: aquela cidade canadense, Windsor, fica ao sul de Detroit." },
      { speaker: 'you', text: "Funny! What a city. Detroit always bounces ____!", answer: "back", wrong: ["bake", "black", "pack"], pt: "Engraçado! Que cidade. Detroit sempre dá a volta por cima!" },
      { speaker: 'them', text: "That’s us! Now, let’s get a famous local hot dog.", pt: "Somos nós! Agora, vamos comer um cachorro-quente famoso daqui." },
    ],
  },
})

export const detroitDialogues: Sense[] = [dlg1]

const hank = { name: "Duane, o vendedor de carros usados", icon: "🚗" }

const boss1: Dialogue = {
  scene: "At Duane’s used car lot, the TV shows a new factory full of robots. Duane worked on an assembly line for twenty years, and he has strong opinions.",
  scenePt: "Na revenda de carros usados do Duane, a TV mostra uma fábrica nova cheia de robôs. O Duane trabalhou numa linha de montagem por vinte anos e tem opiniões fortes.",
  partner: hank,
  turns: [
    { speaker: 'them', text: "Did you see the news? Another plant is replacing people with robots!", pt: "Viu o noticiário? Mais uma fábrica trocando gente por robô!" },
    { speaker: 'you', text: "I know. Many factory jobs disappeared because of ____.", answer: "automation", wrong: ["automatic", "automaton", "animation"], pt: "Eu sei. Muitos empregos nas fábricas sumiram por causa da automação." },
    { speaker: 'them', text: "Exactly! A robot took my old job at the plant.", pt: "Exatamente! Um robô pegou o meu antigo emprego na fábrica." },
    { speaker: 'you', text: "Sure, but the new robots work very ____.", answer: "efficiently", wrong: ["efficient", "efficiency", "sufficiently"], pt: "Claro, mas os robôs novos trabalham de forma muito eficiente." },
    { speaker: 'them', text: "Efficient for the owners! Not for the families.", pt: "Eficiente para os donos! Não para as famílias." },
    { speaker: 'you', text: "That’s true. My uncle was ____ for two years after the plant closed.", answer: "unemployed", wrong: ["employed", "unemployment", "unexplored"], pt: "É verdade. O meu tio ficou desempregado por dois anos depois que a fábrica fechou." },
    { speaker: 'them', text: "See? And the companies send work to other countries too.", pt: "Viu? E as empresas mandam trabalho para outros países também." },
    { speaker: 'you', text: "Yes. My uncle’s company ____ the parts to Mexico.", answer: "outsourced", wrong: ["outsource", "outsold", "outsmarted"], pt: "Sim. A empresa do meu tio terceirizou as peças para o México." },
    { speaker: 'them', text: "And the union couldn’t stop it!", pt: "E o sindicato não conseguiu impedir!" },
    { speaker: 'you', text: "The ____ fights for better pay, but it can’t stop technology.", answer: "union", wrong: ["onion", "unit", "unions"], pt: "O sindicato luta por salários melhores, mas não consegue parar a tecnologia." },
    { speaker: 'them', text: "Then let’s tax every imported car!", pt: "Então vamos taxar todo carro importado!" },
    { speaker: 'you', text: "I don’t know. Higher ____ will hurt both countries.", answer: "tariffs", wrong: ["tariff", "terrifies", "traffic"], pt: "Não sei. Tarifas mais altas vão prejudicar os dois países." },
    { speaker: 'them', text: "So the government should help the companies, like in 2009.", pt: "Então o governo deveria ajudar as empresas, como em 2009." },
    { speaker: 'you', text: "Maybe. Not everyone agrees with a ____ for big companies.", answer: "bailout", wrong: ["blackout", "bailouts", "layout"], pt: "Talvez. Nem todo mundo concorda com resgate para empresas grandes." },
    { speaker: 'them', text: "That money saved this town! You don’t know what it was like.", pt: "Aquele dinheiro salvou esta cidade! Você não sabe como foi." },
    { speaker: 'you', text: "You’re right. Many families faced real ____ after the plant closed.", answer: "hardship", wrong: ["hardware", "hardness", "harshness"], pt: "Você tem razão. Muitas famílias passaram por dificuldades de verdade depois que a fábrica fechou." },
    { speaker: 'them', text: "So we agree: people matter more than robots.", pt: "Então concordamos: gente importa mais que robô." },
    { speaker: 'you', text: "Yes. And workers should be free to ____ if they want, even in robot factories.", answer: "unionize", wrong: ["unionized", "union", "utilize"], pt: "Sim. E os trabalhadores deveriam ser livres para se sindicalizar se quiserem, até nas fábricas de robôs." },
    { speaker: 'them', text: "Now you sound like my old union boss! But this city is still dying.", pt: "Agora você parece o meu antigo chefe do sindicato! Mas esta cidade ainda está morrendo." },
    { speaker: 'you', text: "Dying? Look around! Downtown has a ____ restaurant scene now.", answer: "thriving", wrong: ["thirsty", "driving", "thrilling"], pt: "Morrendo? Olha em volta! O centro tem uma cena de restaurantes em alta agora." },
    { speaker: 'them', text: "Restaurants, sure. But will there be good jobs in twenty years?", pt: "Restaurantes, tudo bem. Mas vai ter emprego bom daqui a vinte anos?" },
    { speaker: 'you', text: "Nobody knows. Will the plan work? Time will ____.", answer: "tell", wrong: ["tale", "toll", "tall"], pt: "Ninguém sabe. O plano vai dar certo? Só o tempo dirá." },
    { speaker: 'them', text: "Ha! You argue well, kid. OK, enough politics. Let’s talk about cars.", pt: "Ha! Você discute bem, garoto. Tá, chega de política. Vamos falar de carros." },
  ],
}

const boss2: Dialogue = {
  scene: "Last week, you bought a small used van from Duane for short trips. Today it broke down. You go back to his lot to complain.",
  scenePt: "Na semana passada, você comprou uma vanzinha usada do Duane para passeios curtos. Hoje ela quebrou. Você volta à revenda dele para reclamar.",
  partner: hank,
  turns: [
    { speaker: 'them', text: "Hey, my favorite customer! How’s the van?", pt: "Ei, o meu cliente favorito! Como está a van?" },
    { speaker: 'you', text: "Terrible. The ____ broke two days after I bought the car.", answer: "transmission", wrong: ["transition", "transmissions", "translation"], pt: "Péssima. O câmbio quebrou dois dias depois que eu comprei o carro." },
    { speaker: 'them', text: "Bad luck. Cars break sometimes.", pt: "Que azar. Carro quebra às vezes." },
    { speaker: 'you', text: "But you said the car was ____!", answer: "flawless", wrong: ["flawed", "fearless", "lawless"], pt: "Mas você disse que o carro estava impecável!" },
    { speaker: 'them', text: "It looked flawless to me!", pt: "Para mim, parecia impecável!" },
    { speaker: 'you', text: "And my mechanic says someone ____ with the odometer on this car.", answer: "tampered", wrong: ["tamper", "tempered", "tampers"], pt: "E o meu mecânico diz que alguém adulterou o hodômetro deste carro." },
    { speaker: 'them', text: "What? Not me! I never do that!", pt: "O quê? Eu não! Eu nunca faço isso!" },
    { speaker: 'you', text: "Then why does it show only thirty thousand miles? You ____ us about the car’s history.", answer: "deceived", wrong: ["deceive", "received", "decided"], pt: "Então por que marca só trinta mil milhas? Você nos enganou sobre o histórico do carro." },
    { speaker: 'them', text: "Hey, watch your words! I run an honest business.", pt: "Ei, cuidado com o que diz! O meu negócio é honesto." },
    { speaker: 'you', text: "Honest? He ____ me a leather seat package I didn’t need.", answer: "upsold", wrong: ["upset", "upsell", "unsold"], pt: "Honesto? Ele me empurrou um pacote de bancos de couro de que eu não precisava." },
    { speaker: 'them', text: "Kevin? He’s just enthusiastic.", pt: "O Kevin? Ele só é animado." },
    { speaker: 'you', text: "Your salesman was so ____ that we almost left.", answer: "pushy", wrong: ["pushed", "pushing", "bushy"], pt: "O seu vendedor era tão insistente que quase fomos embora." },
    { speaker: 'them', text: "OK, but the van itself is solid.", pt: "Tá, mas a van em si é firme." },
    { speaker: 'you', text: "Solid? Look! This ____ is held on with tape!", answer: "bumper", wrong: ["bumpers", "jumper", "bummer"], pt: "Firme? Olha! Este para-choque está preso com fita adesiva!" },
    { speaker: 'them', text: "That’s... a design choice.", pt: "Isso é... uma escolha de design." },
    { speaker: 'you', text: "Come on. That price was too good to be ____.", answer: "true", wrong: ["truth", "through", "tree"], pt: "Ah, vai. Aquele preço era bom demais para ser verdade." },
    { speaker: 'them', text: "Hey, it’s not that bad!", pt: "Ei, não é tão ruim assim!" },
    { speaker: 'you', text: "Honestly, this old van will end up in the ____.", answer: "junkyard", wrong: ["vineyard", "junkyards", "courtyard"], pt: "Sinceramente, esta van velha vai acabar no ferro-velho." },
    { speaker: 'them', text: "OK, OK. What do you want?", pt: "Tá, tá. O que você quer?" },
    { speaker: 'you', text: "My friends told me: you shouldn’t trust a ____ car lot. Prove them wrong.", answer: "shady", wrong: ["shadow", "shaded", "shiny"], pt: "Os meus amigos me disseram: não se deve confiar numa revenda suspeita. Prove que estão errados." },
    { speaker: 'them', text: "Shady?! Me? Fine. I’ll fix the transmission for free.", pt: "Suspeita?! Eu? Tá bom. Conserto o câmbio de graça." },
    { speaker: 'you', text: "Thank you. And check them too. I think the brakes are ____!", answer: "faulty", wrong: ["faultless", "fault", "salty"], pt: "Obrigado. E confira os freios também. Acho que os freios estão com defeito!" },
    { speaker: 'them', text: "Deal. Come back tomorrow, and you can test it.", pt: "Fechado. Volte amanhã e você pode testar." },
    { speaker: 'you', text: "OK. Tomorrow, can I take it for a ____ with you?", answer: "spin", wrong: ["spine", "span", "spill"], pt: "Tá. Amanhã, posso dar uma voltinha com ela junto com você?" },
    { speaker: 'them', text: "Sure. And no Kevin. Promise.", pt: "Claro. E sem o Kevin. Prometo." },
  ],
}

export const detroitBosses: Dialogue[] = [boss1, boss2]
