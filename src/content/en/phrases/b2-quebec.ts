import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Quebec (B2): idioms and expressions, one long dialogue (a winter walk through the old town and the carnival) and
// the boss conversations (a debate about cities with too many tourists and a complaint about a night in an ice
// hotel). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const quebecPhrases: Sense[] = [
  p("Stand the test of time", "stænd ðə test əv taɪm", "stænd ðə test əv taɪm", {
    definition: "stay good, strong or popular for many years",
    definitionPt: "Continuar bom, forte ou popular por muito tempo.",
    translationPt: "Resistir ao tempo",
    example: { text: "These old walls have stood the test of ____.", answer: "time", wrong: ["times", "tide", "team"], pt: "Estas muralhas antigas resistiram ao tempo." },
    topics: ['time'],
  }),
  p("History repeats itself", "ˈhɪstəri rɪˈpiːts ɪtˈself", "ˈhɪstəri rɪˈpiːts ɪtˈself", {
    definition: "the same kind of events happen again and again over the years",
    definitionPt: "O mesmo tipo de acontecimento volta a acontecer ao longo dos anos.",
    translationPt: "A história se repete",
    example: { text: "First soldiers, now tourists. History repeats ____!", answer: "itself", wrong: ["himself", "itselves", "herself"], pt: "Primeiro soldados, agora turistas. A história se repete!" },
    topics: ['time'],
  }),
  p("Off the beaten track", "ɔːf ðə ˈbiːtən træk", "ɒf ðə ˈbiːtən træk", {
    definition: "in a quiet place that not many visitors know",
    definitionPt: "Num lugar tranquilo que pouca gente de fora conhece.",
    translationPt: "Fora do roteiro turístico",
    example: { text: "Let’s find a café off the beaten ____.", answer: "track", accepted: ["path"], wrong: ["truck", "trick", "tracks"], pt: "Vamos achar um café fora do roteiro turístico." },
    topics: ['places'],
  }),
  p("Behind the times", "bɪˈhaɪnd ðə taɪmz", "bɪˈhaɪnd ðə taɪmz", {
    definition: "old-fashioned; not modern",
    definitionPt: "Antiquado; nada moderno.",
    translationPt: "Parado no tempo, desatualizado",
    example: { text: "No credit cards? This shop is behind the ____.", answer: "times", wrong: ["timer", "tides", "dimes"], pt: "Não aceita cartão? Esta loja está parada no tempo." },
    topics: ['time', 'descriptions'],
  }),
  p("Chilled to the bone", "tʃɪld tə ðə boʊn", "tʃɪld tə ðə bəʊn", {
    definition: "extremely cold, all through your body",
    definitionPt: "Com muito frio, no corpo inteiro.",
    translationPt: "Congelado até os ossos",
    example: { text: "After the sleigh ride, I was chilled to the ____.", answer: "bone", wrong: ["bones", "bowl", "phone"], pt: "Depois do passeio de trenó, eu estava congelado até os ossos." },
    topics: ['health', 'nature'],
  }),
  p("Hold the fort", "hoʊld ðə fɔːrt", "həʊld ðə fɔːt", {
    definition: "take care of things while someone is away",
    definitionPt: "Cuidar das coisas enquanto alguém está fora.",
    translationPt: "Segurar as pontas, tomar conta",
    example: { text: "Can you hold the ____ while I get coffee?", answer: "fort", wrong: ["fork", "port", "forts"], pt: "Você pode segurar as pontas enquanto eu pego um café?" },
    topics: ['work'],
  }),
  p("Stand your ground", "stænd jɔːr ɡraʊnd", "stænd jɔː ɡraʊnd", {
    definition: "refuse to change your opinion or move back when someone pushes you",
    definitionPt: "Não mudar de opinião nem recuar quando alguém pressiona.",
    translationPt: "Manter a posição, não recuar",
    example: { text: "He shouted, but I stood my ____.", answer: "ground", wrong: ["round", "grounds", "growl"], pt: "Ele gritou, mas eu não recuei." },
    topics: ['communication'],
  }),
  p("Water under the bridge", "ˈwɔːtɚ ˈʌndɚ ðə brɪdʒ", "ˈwɔːtə ˈʌndə ðə brɪdʒ", {
    definition: "something bad from the past that is no longer important",
    definitionPt: "Algo ruim do passado que já não importa.",
    translationPt: "Página virada, águas passadas",
    example: { text: "We fought last year, but it’s water under the ____.", answer: "bridge", wrong: ["bride", "fridge", "bridges"], pt: "Brigamos no ano passado, mas são águas passadas." },
    topics: ['feelings'],
  }),
  p("Bury the hatchet", "ˈberi ðə ˈhætʃɪt", "ˈberi ðə ˈhætʃɪt", {
    definition: "stop arguing and become friends again",
    definitionPt: "Parar de brigar e voltar a ser amigos.",
    translationPt: "Fazer as pazes",
    example: { text: "The two old enemies finally buried the ____.", answer: "hatchet", wrong: ["hatchets", "jacket", "hatch"], pt: "Os dois velhos inimigos finalmente fizeram as pazes." },
    topics: ['people', 'feelings'],
  }),
  p("Snowed under", "snoʊd ˈʌndɚ", "snəʊd ˈʌndə", {
    definition: "having too much work to do",
    definitionPt: "Com trabalho demais para fazer.",
    translationPt: "Atolado (de trabalho)",
    example: { text: "During the carnival, we’re snowed ____ with work.", answer: "under", wrong: ["over", "below", "into"], pt: "Durante o carnaval, a gente fica atolado de trabalho." },
    topics: ['work'],
  }),
  p("Left out in the cold", "left aʊt ɪn ðə koʊld", "left aʊt ɪn ðə kəʊld", {
    definition: "ignored or not included by a group",
    definitionPt: "Ignorado ou deixado de fora por um grupo.",
    translationPt: "Deixado de lado, excluído",
    example: { text: "The tours are only in French and English, so other visitors are left out in the ____.", answer: "cold", wrong: ["code", "gold", "colds"], pt: "Os passeios são só em francês e inglês, então os outros visitantes ficam de fora." },
    topics: ['feelings', 'people'],
  }),
  p("Old habits die hard", "oʊld ˈhæbɪts daɪ hɑːrd", "əʊld ˈhæbɪts daɪ hɑːd", {
    definition: "it is difficult to stop doing something you have done for a long time",
    definitionPt: "É difícil parar de fazer algo que você faz há muito tempo.",
    translationPt: "O costume é difícil de largar",
    example: { text: "My grandfather still pays in cash. Old habits die ____.", answer: "hard", wrong: ["heart", "hardly", "card"], pt: "O meu avô ainda paga em dinheiro. Costume antigo é difícil de largar." },
    topics: ['people'],
  }),
  p("A blast from the past", "ə blæst frəm ðə pæst", "ə blɑːst frəm ðə pɑːst", {
    definition: "something that makes you remember an earlier time",
    definitionPt: "Algo que faz você se lembrar de uma época antiga.",
    translationPt: "Uma volta ao passado",
    example: { text: "That old song is a blast from the ____!", answer: "past", wrong: ["passed", "paste", "fast"], pt: "Essa música antiga é uma volta ao passado!" },
    topics: ['time', 'feelings'],
  }),
  p("Rome wasn’t built in a day", "roʊm ˈwɑːzənt bɪlt ɪn ə deɪ", "rəʊm ˈwɒzənt bɪlt ɪn ə deɪ", {
    definition: "important things take a long time to do well",
    definitionPt: "Coisas importantes levam tempo para ficar boas.",
    translationPt: "Roma não foi feita em um dia",
    example: { text: "Be patient with your English. Rome wasn’t built in a ____.", answer: "day", wrong: ["date", "days", "way"], pt: "Tenha paciência com o seu inglês. Roma não foi feita em um dia." },
    topics: ['time'],
  }),
  p("Make yourself at home", "meɪk jɚˈself ət hoʊm", "meɪk jɔːˈself ət həʊm", {
    definition: "relax and feel comfortable in my house or place",
    definitionPt: "Relaxe e fique à vontade na minha casa ou no meu lugar.",
    translationPt: "Fique à vontade",
    example: { text: "Come in, take off your boots and make yourself at ____.", answer: "home", wrong: ["hole", "house", "homes"], pt: "Entre, tire as botas e fique à vontade." },
    topics: ['home', 'greetings'],
  }),
]

const dlg1: Sense = dialogue("quebec-winter-walk-old-town", "A winter walk in the old town", {
  cefr: 'B2',
  summaryPt: "Com uma guia da cidade, no meio do carnaval de inverno: funicular, muralhas, o campo de batalha de 1759, trenó, puxa-puxa de bordo e um lustre de gelo",
  topics: ['places', 'hobbies'],
  dialogue: {
    scene: "It’s carnival time and minus twenty degrees. A local guide walks you around the old town, from the cliff to the ice palace.",
    scenePt: "É época de carnaval e faz vinte graus abaixo de zero. Uma guia da cidade leva você para conhecer a cidade velha, do penhasco ao palácio de gelo.",
    partner: { name: "Chloé, a guide in the old town", icon: "🧣" },
    turns: [
      { speaker: 'them', text: "Welcome! Are you ready for minus twenty?", pt: "Bem-vindo! Pronto para vinte abaixo de zero?" },
      { speaker: 'you', text: "I think so. I ____ my clothes: a T-shirt, a sweater and a coat.", answer: "layered", wrong: ["layers", "played", "laid"], pt: "Acho que sim. Vesti as roupas em camadas: camiseta, suéter e casaco." },
      { speaker: 'them', text: "Smart. We start in the lower town. Stairs or the little train?", pt: "Esperto. Começamos na cidade baixa. Escada ou o trenzinho?" },
      { speaker: 'you', text: "Let’s take the ____ up to the old town.", answer: "funicular", wrong: ["funeral", "particular", "funiculars"], pt: "Vamos pegar o funicular para subir até a cidade velha." },
      { speaker: 'them', text: "Here we are. Those walls are almost four hundred years old.", pt: "Chegamos. Aquelas muralhas têm quase quatrocentos anos." },
      { speaker: 'you', text: "So this is the only ____ city north of Mexico!", answer: "fortified", wrong: ["fortify", "fortunate", "fortieth"], pt: "Então esta é a única cidade murada ao norte do México!" },
      { speaker: 'them', text: "Exactly. Now look at that hotel on the cliff.", pt: "Exatamente. Agora olha aquele hotel no penhasco." },
      { speaker: 'you', text: "Wow! It has green roofs and dozens of ____.", answer: "turrets", wrong: ["turret", "carrots", "torrents"], pt: "Uau! Tem telhados verdes e dezenas de torrezinhas." },
      { speaker: 'them', text: "Behind it is the Plains of Abraham, where the big battle happened.", pt: "Atrás dele fica a Planície de Abraão, onde aconteceu a grande batalha." },
      { speaker: 'you', text: "And today the old ____ is a park for picnics?", answer: "battlefield", wrong: ["battlefields", "bottlefield", "battleship"], pt: "E hoje o antigo campo de batalha é um parque para piqueniques?" },
      { speaker: 'them', text: "Yes, and for skiing in winter. The British won in only fifteen minutes.", pt: "Sim, e para esquiar no inverno. Os britânicos venceram em só quinze minutos." },
      { speaker: 'you', text: "Fifteen minutes! And after the war, France ____ Canada to Britain.", answer: "ceded", wrong: ["seeded", "cede", "ceased"], pt: "Quinze minutos! E depois da guerra, a França cedeu o Canadá à Grã-Bretanha." },
      { speaker: 'them', text: "Right. But the language stayed. Now, the best part: the carnival!", pt: "Isso. Mas a língua ficou. Agora, a melhor parte: o carnaval!" },
      { speaker: 'you', text: "This winter ____ has snow sculptures and night parades. Amazing!", answer: "carnival", wrong: ["cardinal", "carnivals", "cannibal"], pt: "Este carnaval de inverno tem esculturas de neve e desfiles à noite. Incrível!" },
      { speaker: 'them', text: "Want to ride through the park? There are horses waiting.", pt: "Quer passear pelo parque? Tem cavalos esperando." },
      { speaker: 'you', text: "Yes! We rode a horse-drawn ____ through the park. Magical!", answer: "sleigh", wrong: ["slay", "sleighs", "sledge"], pt: "Sim! Andamos num trenó puxado a cavalo pelo parque. Mágico!" },
      { speaker: 'them', text: "Your nose is red. Are you OK?", pt: "O seu nariz está vermelho. Tudo bem?" },
      { speaker: 'you', text: "Not really. My fingers are so ____ that I can’t use my phone.", answer: "numb", wrong: ["numbs", "dumb", "number"], pt: "Não muito. Os meus dedos estão tão dormentes que não consigo usar o celular." },
      { speaker: 'them', text: "Then you need sugar! Watch the man with the hot syrup.", pt: "Então você precisa de açúcar! Olha o homem com o xarope quente." },
      { speaker: 'you', text: "Oh, the man is pouring hot syrup on the snow to make ____!", answer: "taffy", wrong: ["toffee", "taffies", "daffy"], pt: "Ah, o homem está despejando xarope quente na neve para fazer puxa-puxa!" },
      { speaker: 'them', text: "Take a stick and roll it. Fast, before it gets hard!", pt: "Pega um palito e enrola. Rápido, antes que endureça!" },
      { speaker: 'you', text: "Mmm! Maple ____ sticks to your teeth, but it’s delicious.", answer: "taffy", wrong: ["toffee", "taffies", "daffy"], pt: "Hmm! O puxa-puxa de bordo gruda nos dentes, mas é uma delícia." },
      { speaker: 'them', text: "Last stop: the ice hotel. Everything inside is ice.", pt: "Última parada: o hotel de gelo. Tudo lá dentro é gelo." },
      { speaker: 'you', text: "Look up! In the ice hotel, even the ____ is made of ice.", answer: "chandelier", wrong: ["chandler", "chancellor", "chandeliers"], pt: "Olha para cima! No hotel de gelo, até o lustre é feito de gelo." },
      { speaker: 'them', text: "Artists rebuild it every winter. It takes weeks.", pt: "Os artistas reconstroem tudo a cada inverno. Leva semanas." },
      { speaker: 'you', text: "Incredible. These old walls have stood the test of ____, and this hotel melts every spring!", answer: "time", wrong: ["times", "tide", "team"], pt: "Incrível. Estas muralhas antigas resistiram ao tempo, e este hotel derrete a cada primavera!" },
      { speaker: 'them', text: "That’s Quebec. Now, let’s get a hot chocolate.", pt: "Isso é Quebec. Agora, vamos tomar um chocolate quente." },
      { speaker: 'you', text: "Please! After the sleigh ride, I was chilled to the ____.", answer: "bone", wrong: ["bones", "bowl", "phone"], pt: "Por favor! Depois do passeio de trenó, eu estava congelado até os ossos." },
    ],
  },
})

export const quebecDialogues: Sense[] = [dlg1]

const marcel = { name: "Marcel, o guia vestido de soldado", icon: "💂" }

const boss1: Dialogue = {
  scene: "Marcel guides tours of the walls dressed as a French soldier from 1759. He thinks the old town has too many tourists and wants to close the gates to cruise ships. He wants to debate it with you.",
  scenePt: "O Marcel guia passeios pelas muralhas vestido de soldado francês de 1759. Ele acha que a cidade velha tem turistas demais e quer fechar os portões para os navios de cruzeiro. Ele quer debater isso com você.",
  partner: marcel,
  turns: [
    { speaker: 'them', text: "Halt! Another tourist. You know, in 1759 we fought invaders. Today they come with cameras.", pt: "Alto lá! Mais um turista. Sabe, em 1759 a gente lutava contra invasores. Hoje eles vêm com câmeras." },
    { speaker: 'you', text: "Ha! First soldiers, now tourists. History repeats ____!", answer: "itself", wrong: ["himself", "itselves", "herself"], pt: "Ha! Primeiro soldados, agora turistas. A história se repete!" },
    { speaker: 'them', text: "Exactly! Three cruise ships arrived this morning. Ten thousand people in these little streets!", pt: "Exatamente! Três navios de cruzeiro chegaram hoje de manhã. Dez mil pessoas nestas ruazinhas!" },
    { speaker: 'you', text: "I see. Every summer, there’s an ____ of cruise ships.", answer: "invasion", wrong: ["invitation", "evasion", "invasions"], pt: "Entendo. Todo verão, tem uma invasão de navios de cruzeiro." },
    { speaker: 'them', text: "So we should close the gates, like the old garrison did!", pt: "Então a gente devia fechar os portões, como fazia a antiga guarnição!" },
    { speaker: 'you', text: "But tourists pay your salary. Why should we ____ our streets to locals only?", answer: "cede", wrong: ["seed", "cedes", "seize"], pt: "Mas os turistas pagam o seu salário. Por que deveríamos entregar as nossas ruas só aos moradores?" },
    { speaker: 'them', text: "Bah! Look at this street. Plastic moose, T-shirts, maple candy at ten dollars!", pt: "Bah! Olha esta rua. Alce de plástico, camisetas, bala de bordo a dez dólares!" },
    { speaker: 'you', text: "OK, I agree: this street is too ____; let’s find a local café.", answer: "touristy", wrong: ["tourist", "toasty", "touristic"], pt: "Tá, concordo: esta rua é turística demais; vamos achar um café de moradores." },
    { speaker: 'them', text: "And my neighbors left. Every apartment is a hotel now!", pt: "E os meus vizinhos foram embora. Todo apartamento virou hotel!" },
    { speaker: 'you', text: "That’s a real problem. It looks ____, but the rent is very expensive.", answer: "quaint", wrong: ["quaintly", "quiet", "quite"], pt: "Isso é um problema de verdade. Parece pitoresco, mas o aluguel é caríssimo." },
    { speaker: 'them', text: "So you agree with me! Close the gates!", pt: "Então você concorda comigo! Fechem os portões!" },
    { speaker: 'you', text: "No. A city needs visitors. These old walls have stood the test of ____ because people care about them.", answer: "time", wrong: ["times", "tide", "team"], pt: "Não. Uma cidade precisa de visitantes. Estas muralhas antigas resistiram ao tempo porque as pessoas se importam com elas." },
    { speaker: 'them', text: "Care? They take a selfie and leave in two hours!", pt: "Se importam? Eles tiram uma selfie e vão embora em duas horas!" },
    { speaker: 'you', text: "Then show them more. Take them to a café off the beaten ____.", answer: "track", accepted: ["path"], wrong: ["truck", "trick", "tracks"], pt: "Então mostre mais para eles. Leve-os a um café fora do roteiro turístico." },
    { speaker: 'them', text: "Hmm. And tell them real history, not just \"take a photo here\".", pt: "Hmm. E contar história de verdade, não só \"tire uma foto aqui\"." },
    { speaker: 'you', text: "Yes! Tell them the British ____ of 1759 changed Canada forever.", answer: "conquest", wrong: ["conquer", "contest", "conquests"], pt: "Isso! Conte que a conquista britânica de 1759 mudou o Canadá para sempre." },
    { speaker: 'them', text: "And limit the ships to one a day?", pt: "E limitar os navios a um por dia?" },
    { speaker: 'you', text: "Maybe. But don’t close the gates. A man shouted at me about it yesterday, but I stood my ____.", answer: "ground", wrong: ["round", "grounds", "growl"], pt: "Talvez. Mas não fechem os portões. Um homem gritou comigo por causa disso ontem, mas eu não recuei." },
    { speaker: 'them', text: "You fight like a soldier! Fine. The gates stay open.", pt: "Você luta como um soldado! Tá bom. Os portões ficam abertos." },
    { speaker: 'you', text: "Great. So we’re like two old enemies who finally buried the ____.", answer: "hatchet", wrong: ["hatchets", "jacket", "hatch"], pt: "Ótimo. Então somos como dois velhos inimigos que finalmente fizeram as pazes." },
    { speaker: 'them', text: "Friends. Now, march! The wall tour starts in five minutes.", pt: "Amigos. Agora, marche! O passeio pelas muralhas começa em cinco minutos." },
    { speaker: 'you', text: "Yes, sir! Can we walk along the ____ at sunset?", answer: "rampart", wrong: ["rampant", "ramp", "ramparts"], pt: "Sim, senhor! Podemos caminhar pela muralha ao pôr do sol?" },
  ],
}

const boss2: Dialogue = {
  scene: "Marcel also sells nights in the ice hotel. He booked yours, and it was a very cold night. Now you go back to complain.",
  scenePt: "O Marcel também vende noites no hotel de gelo. Ele reservou a sua, e foi uma noite muito fria. Agora você volta para reclamar.",
  partner: marcel,
  turns: [
    { speaker: 'them', text: "Good morning! So, how was your magical night in the ice hotel?", pt: "Bom dia! E aí, como foi a sua noite mágica no hotel de gelo?" },
    { speaker: 'you', text: "Magical? After an hour inside, my toes were ____.", answer: "numb", wrong: ["numbs", "dumb", "number"], pt: "Mágica? Depois de uma hora lá dentro, os meus dedos do pé estavam dormentes." },
    { speaker: 'them', text: "It’s an ice hotel! Did you use the sleeping bag?", pt: "É um hotel de gelo! Você usou o saco de dormir?" },
    { speaker: 'you', text: "Yes. But the bag was thin, and the wind came through the door. It was ____ cold.", answer: "bitterly", wrong: ["bitter", "better", "butterly"], pt: "Usei. Mas o saco era fino, e o vento entrava pela porta. Estava um frio de rachar." },
    { speaker: 'them', text: "The door is a curtain. That’s the design.", pt: "A porta é uma cortina. É o design." },
    { speaker: 'you', text: "Your website said, \"Make yourself at ____.\" My house has a door!", answer: "home", wrong: ["hole", "house", "homes"], pt: "O seu site dizia: \"Fique à vontade\". A minha casa tem porta!" },
    { speaker: 'them', text: "Ha! Fair point. What else?", pt: "Ha! Faz sentido. Que mais?" },
    { speaker: 'you', text: "At 3 a.m., the other guests ____ around the fire to keep warm. Me too.", answer: "huddled", wrong: ["huddle", "hurdled", "cuddled"], pt: "Às 3 da manhã, os outros hóspedes se amontoaram em volta do fogo para se aquecer. Eu também." },
    { speaker: 'them', text: "The fire is outside, in the hot tub area.", pt: "O fogo fica lá fora, na área da banheira quente." },
    { speaker: 'you', text: "And the hot tub was closed! Nobody answered at the desk.", pt: "E a banheira estava fechada! Ninguém atendeu na recepção.", wrong: ["And the hot tub was close! Nobody answered on the desk.", "And the hot bath was closing! Nobody answers the desk.", "And the tub hot was closed! Anybody answered at the desk."] },
    { speaker: 'them', text: "Sorry, our staff is small. During the carnival, we’re snowed under with work.", pt: "Desculpe, a nossa equipe é pequena. Durante o carnaval, a gente fica atolado de trabalho." },
    { speaker: 'you', text: "I understand you’re snowed ____ with work, but someone has to hold the fort at night.", answer: "under", wrong: ["over", "below", "into"], pt: "Entendo que vocês estejam atolados de trabalho, mas alguém tem que segurar as pontas à noite." },
    { speaker: 'them', text: "Hmm. You’re right. One person should hold the fort at night.", pt: "Hmm. Você tem razão. Uma pessoa devia segurar as pontas à noite." },
    { speaker: 'you', text: "Thank you. Also, the tour said the ice chandelier lights up at night. It didn’t.", pt: "Obrigado. E o passeio dizia que o lustre de gelo acende à noite. Não acendeu.", wrong: ["Thanks you. Also, the tour said the chandelier of ice light up in night. It doesn’t.", "Thank. Also, the tour told the ice chandelier lights at the night. It didn’t it.", "Thank you. Also, the tour say the ice chandelier is lighting the night. It not."] },
    { speaker: 'them', text: "A light was broken. OK, OK. What do you want?", pt: "Uma lâmpada estava quebrada. Tá, tá. O que você quer?" },
    { speaker: 'you', text: "Half my money back. Your colleague shouted at me this morning, but I stood my ____.", answer: "ground", wrong: ["round", "grounds", "growl"], pt: "Metade do meu dinheiro de volta. O seu colega gritou comigo hoje de manhã, mas eu não recuei." },
    { speaker: 'them', text: "He shouted? I’m sorry. Fine: half your money back, and a free night in a normal hotel.", pt: "Ele gritou? Desculpe. Tá bom: metade do dinheiro de volta e uma noite grátis num hotel normal." },
    { speaker: 'you', text: "Thank you. Now I need something hot. People here ____ their coffee with maple syrup, right?", answer: "sweeten", wrong: ["sweeter", "sweaten", "sweetens"], pt: "Obrigado. Agora preciso de algo quente. Aqui as pessoas adoçam o café com xarope de bordo, né?" },
    { speaker: 'them', text: "Of course. Coffee is on me. No hard feelings?", pt: "Claro. O café é por minha conta. Sem ressentimentos?" },
    { speaker: 'you', text: "No. It was a bad night, but it’s water under the ____.", answer: "bridge", wrong: ["bride", "fridge", "bridges"], pt: "Não. Foi uma noite ruim, mas são águas passadas." },
  ],
}

export const quebecBosses: Dialogue[] = [boss1, boss2]
