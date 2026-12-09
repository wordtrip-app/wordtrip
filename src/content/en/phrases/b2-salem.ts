import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Salem (B2): idioms and expressions, one long dialogue (a night walk about the witch trials) and the boss
// conversations (a debate about superstition and science and a complaint about a ghost tour). Original content
// written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const salemPhrases: Sense[] = [
  p("A witch hunt", "ə wɪtʃ hʌnt", "ə wɪtʃ hʌnt", {
    definition: "an unfair attempt to find and punish people because of their opinions or because others need someone to blame",
    definitionPt: "Tentativa injusta de achar e punir pessoas pelas opiniões delas ou porque os outros precisam de um culpado.",
    translationPt: "Uma caça às bruxas",
    example: { text: "Looking for one person to blame turned into a witch ____.", answer: "hunt", wrong: ["hint", "hunts", "hut"], pt: "Procurar uma pessoa para culpar virou uma caça às bruxas." },
    topics: ['communication', 'people'],
  }),
  p("Speak of the devil", "spiːk əv ðə ˈdevəl", "spiːk əv ðə ˈdevəl", {
    definition: "said when the person you are talking about appears",
    definitionPt: "Dito quando a pessoa de quem se está falando aparece.",
    translationPt: "Falando no diabo",
    example: { text: "Speak of the ____! We were just talking about you.", answer: "devil", wrong: ["devils", "level", "evil"], pt: "Falando no diabo! A gente estava falando de você." },
    topics: ['greetings'],
  }),
  p("Knock on wood", "nɑːk ɑːn wʊd", "nɒk ɒn wʊd", {
    definition: "said to avoid bad luck after talking about something good",
    definitionPt: "Dito para evitar azar depois de falar de algo bom.",
    translationPt: "Bate na madeira",
    example: { text: "I’ve never been sick on a trip, knock on ____.", answer: "wood", wrong: ["would", "wool", "woods"], pt: "Nunca fiquei doente numa viagem, bate na madeira." },
    topics: ['communication'],
  }),
  p("A skeleton in the closet", "ə ˈskelətən ɪn ðə ˈklɑːzɪt", "ə ˈskelɪtən ɪn ðə ˈklɒzɪt", {
    definition: "a shameful secret from the past",
    definitionPt: "Um segredo vergonhoso do passado.",
    translationPt: "Um esqueleto no armário",
    example: { text: "Every old family has a skeleton in the ____.", answer: "closet", wrong: ["closed", "closets", "clothes"], pt: "Toda família antiga tem um esqueleto no armário." },
    topics: ['family'],
  }),
  p("Give me the creeps", "ɡɪv mi ðə kriːps", "ɡɪv mi ðə kriːps", {
    definition: "make me feel nervous and a little afraid",
    definitionPt: "Me deixar nervoso e com um pouco de medo.",
    translationPt: "Me dar arrepios",
    example: { text: "Old dolls give me the ____.", answer: "creeps", wrong: ["creep", "crepes", "creaks"], pt: "Bonecas antigas me dão arrepios." },
    topics: ['feelings'],
  }),
  p("Scared stiff", "skerd stɪf", "skeəd stɪf", {
    definition: "so afraid that you cannot move",
    definitionPt: "Com tanto medo que não consegue se mexer.",
    translationPt: "Paralisado de medo",
    example: { text: "When the door opened by itself, I was scared ____.", answer: "stiff", wrong: ["staff", "stiffs", "still"], pt: "Quando a porta se abriu sozinha, fiquei paralisado de medo." },
    topics: ['feelings'],
  }),
  p("Jump to conclusions", "dʒʌmp tə kənˈkluːʒənz", "dʒʌmp tə kənˈkluːʒənz", {
    definition: "decide something too quickly, before you know all the facts",
    definitionPt: "Decidir algo rápido demais, antes de saber todos os fatos.",
    translationPt: "Tirar conclusões precipitadas",
    example: { text: "Don’t jump to ____; maybe it was just the wind.", answer: "conclusions", wrong: ["conclusion", "confusions", "collisions"], pt: "Não tire conclusões precipitadas; talvez tenha sido só o vento." },
    topics: ['communication'],
  }),
  p("A leap of faith", "ə liːp əv feɪθ", "ə liːp əv feɪθ", {
    definition: "believing in something even though you cannot prove it",
    definitionPt: "Acreditar em algo mesmo sem conseguir provar.",
    translationPt: "Um ato de fé",
    example: { text: "Believing in ghosts takes a leap of ____.", answer: "faith", wrong: ["face", "fate", "faiths"], pt: "Acreditar em fantasmas exige um ato de fé." },
    topics: ['communication', 'feelings'],
  }),
  p("Smoke and mirrors", "smoʊk ənd ˈmɪrɚz", "sməʊk ənd ˈmɪrəz", {
    definition: "tricks used to make something look better or more real than it is",
    definitionPt: "Truques usados para fazer algo parecer melhor ou mais real do que é.",
    translationPt: "Truque, ilusão",
    example: { text: "The ghost show was just smoke and ____.", answer: "mirrors", wrong: ["mirror", "minors", "meters"], pt: "O show de fantasmas era só truque." },
    topics: ['communication'],
  }),
  p("Point the finger", "pɔɪnt ðə ˈfɪŋɡɚ", "pɔɪnt ðə ˈfɪŋɡə", {
    definition: "say that someone is responsible for something bad",
    definitionPt: "Dizer que alguém é responsável por algo ruim.",
    translationPt: "Apontar o dedo, pôr a culpa",
    example: { text: "When the crops died, everyone pointed the ____ at the old woman.", answer: "finger", wrong: ["fingers", "figure", "linger"], pt: "Quando a colheita morreu, todo mundo pôs a culpa na velha." },
    topics: ['communication'],
  }),
  p("Out of thin air", "aʊt əv θɪn er", "aʊt əv θɪn eə", {
    definition: "suddenly and without any explanation, as if from nothing",
    definitionPt: "De repente e sem explicação, como se do nada.",
    translationPt: "Do nada",
    example: { text: "The magician made a coin appear out of thin ____.", answer: "air", wrong: ["hair", "are", "airs"], pt: "O mágico fez uma moeda aparecer do nada." },
    topics: ['communication'],
  }),
  p("Spill the beans", "spɪl ðə biːnz", "spɪl ðə biːnz", {
    definition: "tell a secret, often by accident",
    definitionPt: "Contar um segredo, muitas vezes sem querer.",
    translationPt: "Dar com a língua nos dentes",
    example: { text: "The actor spilled the ____: the ghost was a man with a sheet.", answer: "beans", wrong: ["bean", "beams", "bins"], pt: "O ator deu com a língua nos dentes: o fantasma era um homem com um lençol." },
    topics: ['communication'],
  }),
  p("A gut feeling", "ə ɡʌt ˈfiːlɪŋ", "ə ɡʌt ˈfiːlɪŋ", {
    definition: "a strong belief that you can’t explain with facts",
    definitionPt: "Uma forte sensação que você não consegue explicar com fatos.",
    translationPt: "Um pressentimento",
    example: { text: "I had a gut ____ that something was wrong.", answer: "feeling", wrong: ["filling", "feelings", "falling"], pt: "Tive o pressentimento de que algo estava errado." },
    topics: ['feelings'],
  }),
  p("Bad blood", "bæd blʌd", "bæd blʌd", {
    definition: "anger and hate between people because of things that happened in the past",
    definitionPt: "Raiva e ódio entre pessoas por coisas que aconteceram no passado.",
    translationPt: "Rixa antiga, ressentimento",
    example: { text: "There was bad ____ between the two families for years.", answer: "blood", wrong: ["blond", "flood", "bloods"], pt: "Houve uma rixa entre as duas famílias por anos." },
    topics: ['people', 'feelings'],
  }),
  p("Seeing is believing", "ˈsiːɪŋ ɪz bɪˈliːvɪŋ", "ˈsiːɪŋ ɪz bɪˈliːvɪŋ", {
    definition: "you will only accept something is true when you see it yourself",
    definitionPt: "Você só aceita que algo é verdade quando vê com os próprios olhos.",
    translationPt: "Ver para crer",
    example: { text: "A real ghost? Seeing is ____.", answer: "believing", wrong: ["believe", "relieving", "leaving"], pt: "Um fantasma de verdade? Ver para crer." },
    topics: ['communication'],
  }),
]

const dlg1: Sense = dialogue("salem-night-walk-witch-trials", "A night walk about the witch trials", {
  cefr: 'B2',
  summaryPt: "Com uma guia de capa preta, à noite: as acusações de 1692, os julgamentos, o cemitério antigo, uma casa que range e as lojas de tarô e poções",
  topics: ['places', 'communication'],
  dialogue: {
    scene: "It’s October, and a guide in a black cape takes your group through the town at night to tell the true story of 1692.",
    scenePt: "É outubro, e uma guia de capa preta leva o seu grupo pela cidade à noite para contar a história verdadeira de 1692.",
    partner: { name: "Abigail, a guide in a black cape", icon: "🕯️" },
    turns: [
      { speaker: 'them', text: "Good evening. Tonight, no fake ghosts: only the true story. It started with a few sick girls.", pt: "Boa noite. Hoje, nada de fantasmas de mentira: só a história verdadeira. Começou com algumas meninas doentes." },
      { speaker: 'you', text: "I read that in 1692, a group of girls ____ their neighbors of witchcraft.", answer: "accused", wrong: ["accuse", "amused", "excused"], pt: "Li que, em 1692, um grupo de meninas acusou os vizinhos de bruxaria." },
      { speaker: 'them', text: "Yes. And then the whole village was afraid.", pt: "Sim. E aí a vila inteira ficou com medo." },
      { speaker: 'you', text: "I see. Fear turned into mass ____.", answer: "hysteria", wrong: ["history", "hysterical", "hysterias"], pt: "Entendo. O medo virou histeria coletiva." },
      { speaker: 'them', text: "In a few months, the jails were full.", pt: "Em poucos meses, as cadeias estavam lotadas." },
      { speaker: 'you', text: "How many? More than 150 people were ____ accused, right?", answer: "falsely", wrong: ["false", "fairly", "falsehood"], pt: "Quantas? Mais de 150 pessoas foram acusadas injustamente, né?" },
      { speaker: 'them', text: "Right. And the judges accepted very strange evidence.", pt: "Isso. E os juízes aceitavam provas muito estranhas." },
      { speaker: 'you', text: "Like dreams? The judges believed the girls’ ____ about ghosts.", answer: "testimony", wrong: ["testament", "testimonies", "ceremony"], pt: "Tipo sonhos? Os juízes acreditaram no depoimento das meninas sobre fantasmas." },
      { speaker: 'them', text: "Exactly. Who do you think they accused first?", pt: "Exatamente. Quem você acha que eles acusaram primeiro?" },
      { speaker: 'you', text: "Let me guess. Poor old women became the village’s ____.", answer: "scapegoats", wrong: ["scapegoat", "escapes", "landscapes"], pt: "Deixe-me adivinhar. Mulheres velhas e pobres viraram o bode expiatório da vila." },
      { speaker: 'them', text: "Sadly, yes. Here is the memorial. Twenty names.", pt: "Infelizmente, sim. Aqui está o memorial. Vinte nomes." },
      { speaker: 'you', text: "It’s terrible. Twenty people were ____ without real proof.", answer: "executed", wrong: ["execute", "exited", "excited"], pt: "É terrível. Vinte pessoas foram executadas sem provas de verdade." },
      { speaker: 'them', text: "Next to it is the old graveyard. Watch your step.", pt: "Do lado fica o cemitério antigo. Cuidado onde pisa." },
      { speaker: 'you', text: "Wow. Some ____ in the old graveyard are 300 years old!", answer: "tombstones", wrong: ["tombstone", "milestones", "gemstones"], pt: "Uau. Algumas lápides do cemitério antigo têm 300 anos!" },
      { speaker: 'them', text: "Listen... Do you hear anything?", pt: "Escuta... Você ouve alguma coisa?" },
      { speaker: 'you', text: "Nothing. The graveyard was ____ quiet tonight.", answer: "eerily", wrong: ["eerie", "early", "easily"], pt: "Nada. O cemitério estava num silêncio sinistro hoje à noite." },
      { speaker: 'them', text: "Now, the judge’s house. They say his spirit still walks inside.", pt: "Agora, a casa do juiz. Dizem que o espírito dele ainda anda lá dentro." },
      { speaker: 'you', text: "Did you hear that? The old door ____ open by itself!", answer: "creaked", wrong: ["creak", "cracked", "croaked"], pt: "Você ouviu isso? A porta velha se abriu rangendo sozinha!" },
      { speaker: 'them', text: "Ha! It’s the wind. It always does that.", pt: "Ha! É o vento. Ela sempre faz isso." },
      { speaker: 'you', text: "OK, you’re right. Don’t jump to ____; maybe it was just the wind.", answer: "conclusions", wrong: ["conclusion", "confusions", "collisions"], pt: "Tá, você tem razão. Não tire conclusões precipitadas; talvez tenha sido só o vento." },
      { speaker: 'them', text: "Last stop: Main Street. Today, the witches sell souvenirs.", pt: "Última parada: a rua principal. Hoje, as bruxas vendem lembranças." },
      { speaker: 'you', text: "Every shop on this street offers ____ readings!", answer: "tarot", wrong: ["tarots", "carrot", "terror"], pt: "Toda loja desta rua oferece leitura de tarô!" },
      { speaker: 'them', text: "And candles, crystals, books...", pt: "E velas, cristais, livros..." },
      { speaker: 'you', text: "And this shop sells love ____ in tiny bottles. Funny!", answer: "potions", wrong: ["potion", "portions", "lotions"], pt: "E esta loja vende poções do amor em vidrinhos. Engraçado!" },
      { speaker: 'them', text: "Strange, isn’t it? A tragedy became a business.", pt: "Estranho, né? Uma tragédia virou negócio." },
      { speaker: 'you', text: "Yes. Looking for one person to blame turned into a witch ____, and now it’s a party.", answer: "hunt", wrong: ["hint", "hunts", "hut"], pt: "Sim. Procurar uma pessoa para culpar virou uma caça às bruxas, e agora é uma festa." },
    ],
  },
})

export const salemDialogues: Sense[] = [dlg1]

const zora = { name: "Madame Zora, a cartomante", icon: "🔮" }

const boss1: Dialogue = {
  scene: "Madame Zora reads tarot cards in a small shop full of candles. She believes the stars decide everything, and she wants to debate it with you.",
  scenePt: "A Madame Zora lê cartas de tarô numa lojinha cheia de velas. Ela acredita que os astros decidem tudo e quer debater isso com você.",
  partner: zora,
  turns: [
    { speaker: 'them', text: "Come in, traveler. I knew you were coming. The cards told me.", pt: "Entre, viajante. Eu sabia que você vinha. As cartas me contaram." },
    { speaker: 'you', text: "Really? I’m ____ about fortune tellers.", answer: "skeptical", wrong: ["skeptic", "spectacle", "sceptre"], pt: "Sério? Eu sou cético em relação a cartomantes." },
    { speaker: 'them', text: "Of course you are. You’re a Taurus, right? Stubborn.", pt: "Claro que é. Você é de Touro, né? Teimoso." },
    { speaker: 'you', text: "No. And ____ isn’t science, but millions of people follow it.", answer: "astrology", wrong: ["astronomy", "astrologer", "anthology"], pt: "Não. E a astrologia não é ciência, mas milhões de pessoas a seguem." },
    { speaker: 'them', text: "Science doesn’t explain everything! Yesterday a woman found her lost ring after my reading.", pt: "A ciência não explica tudo! Ontem uma mulher achou o anel perdido depois da minha leitura." },
    { speaker: 'you', text: "That’s nice, but it’s not magic; it’s just a ____.", answer: "coincidence", wrong: ["coincidences", "confidence", "convenience"], pt: "Que bom, mas não é mágica; é só uma coincidência." },
    { speaker: 'them', text: "And my magic tea cured a man’s headache!", pt: "E o meu chá mágico curou a dor de cabeça de um homem!" },
    { speaker: 'you', text: "Your magic tea is just a ____. It works because he believes in it.", answer: "placebo", wrong: ["placebos", "plateau", "gazebo"], pt: "O seu chá mágico é só um placebo. Funciona porque ele acredita nele." },
    { speaker: 'them', text: "Then what’s the harm? People feel better!", pt: "Então qual é o problema? As pessoas se sentem melhor!" },
    { speaker: 'you', text: "The harm is money. Tourists can be ____; they pay for anything.", answer: "gullible", wrong: ["gallant", "gullibly", "edible"], pt: "O problema é o dinheiro. Turistas podem ser ingênuos; pagam por qualquer coisa." },
    { speaker: 'them', text: "I give them hope! What’s wrong with a little superstition?", pt: "Eu dou esperança a eles! Qual é o mal de um pouco de superstição?" },
    { speaker: 'you', text: "This town is the answer. In 1692, ____ was stronger than reason, and twenty people died.", answer: "superstition", wrong: ["supervision", "superstitious", "suspicion"], pt: "Esta cidade é a resposta. Em 1692, a superstição foi mais forte que a razão, e vinte pessoas morreram." },
    { speaker: 'them', text: "That was different! They were cruel people.", pt: "Aquilo foi diferente! Eram pessoas cruéis." },
    { speaker: 'you', text: "They were scared people. It’s hard to think ____ when you’re scared.", answer: "rationally", wrong: ["rational", "nationally", "rationale"], pt: "Eram pessoas com medo. É difícil pensar racionalmente quando se está com medo." },
    { speaker: 'them', text: "Hmm. So you believe in nothing?", pt: "Hmm. Então você não acredita em nada?" },
    { speaker: 'you', text: "I believe in facts. A real ghost? Seeing is ____.", answer: "believing", wrong: ["believe", "relieving", "leaving"], pt: "Eu acredito em fatos. Um fantasma de verdade? Ver para crer." },
    { speaker: 'them', text: "Then let me read your cards, just for fun. Free.", pt: "Então deixe-me ler as suas cartas, só por diversão. De graça." },
    { speaker: 'you', text: "Just for fun, OK. Believing in ghosts takes a leap of ____, but cards are fun.", answer: "faith", wrong: ["face", "fate", "faiths"], pt: "Só por diversão, tá. Acreditar em fantasmas exige um ato de fé, mas cartas são divertidas." },
    { speaker: 'them', text: "Ah... the cards say you will win this debate. And you just did.", pt: "Ah... as cartas dizem que você vai ganhar este debate. E acabou de ganhar." },
    { speaker: 'you', text: "Ha! Her prediction was ____ accurate!", answer: "eerily", wrong: ["eerie", "early", "easily"], pt: "Ha! A previsão dela foi assustadoramente certeira!" },
  ],
}

const boss2: Dialogue = {
  scene: "Madame Zora also sells a \"real haunted house tour\". You paid sixty dollars for it last night, and it was a disaster. You go back to her shop.",
  scenePt: "A Madame Zora também vende um \"passeio por uma casa mal-assombrada de verdade\". Você pagou sessenta dólares ontem à noite, e foi um desastre. Você volta à loja dela.",
  partner: zora,
  turns: [
    { speaker: 'them', text: "Ah, my favorite skeptic! Did the spirits visit you last night?", pt: "Ah, o meu cético favorito! Os espíritos visitaram você ontem à noite?" },
    { speaker: 'you', text: "Your ad ____ promises \"real magic\". There was nothing real.", answer: "falsely", wrong: ["false", "fairly", "falsehood"], pt: "O seu anúncio promete falsamente \"magia de verdade\". Não tinha nada de verdade." },
    { speaker: 'them', text: "Nothing? Did you go to the attic?", pt: "Nada? Você foi ao sótão?" },
    { speaker: 'you', text: "Yes. A ____ doll was sitting on the bed. With a price tag.", answer: "creepy", wrong: ["creeping", "crispy", "cheap"], pt: "Fui. Uma boneca sinistra estava sentada na cama. Com etiqueta de preço." },
    { speaker: 'them', text: "Spirits like dolls.", pt: "Espíritos gostam de bonecas." },
    { speaker: 'you', text: "And then the lights went off ____ during the tour.", answer: "mysteriously", wrong: ["mysterious", "miserably", "mystery"], pt: "E aí as luzes se apagaram misteriosamente durante o passeio." },
    { speaker: 'them', text: "You see! Paranormal activity!", pt: "Viu só! Atividade paranormal!" },
    { speaker: 'you', text: "No. We didn’t see anything ____, only a man with a switch.", answer: "paranormal", wrong: ["paramedic", "normal", "parental"], pt: "Não. Não vimos nada paranormal, só um homem com um interruptor." },
    { speaker: 'them', text: "That man is a... medium. He helps the spirits.", pt: "Aquele homem é um... médium. Ele ajuda os espíritos." },
    { speaker: 'you', text: "He told us everything. The actor spilled the ____: the ghost was a man with a sheet.", answer: "beans", wrong: ["bean", "beams", "bins"], pt: "Ele contou tudo. O ator deu com a língua nos dentes: o fantasma era um homem com um lençol." },
    { speaker: 'them', text: "Oh no. Kevin talks too much.", pt: "Ah, não. O Kevin fala demais." },
    { speaker: 'you', text: "So the ghost show was just smoke and ____.", answer: "mirrors", wrong: ["mirror", "minors", "meters"], pt: "Então o show de fantasmas era só truque." },
    { speaker: 'them', text: "It’s entertainment! Everybody knows that.", pt: "É entretenimento! Todo mundo sabe disso." },
    { speaker: 'you', text: "Then the ad should say \"show\", not \"real\". That’s a serious ____ to make, I know, but it’s true.", answer: "accusation", wrong: ["accusations", "occupation", "accusative"], pt: "Então o anúncio deveria dizer \"show\", não \"de verdade\". É uma acusação séria, eu sei, mas é verdade." },
    { speaker: 'them', text: "Hmm. What do you want?", pt: "Hmm. O que você quer?" },
    { speaker: 'you', text: "Half my money back. Or I’ll tell everyone the ghost photo was a ____.", answer: "hoax", wrong: ["hoaxes", "hooks", "hex"], pt: "Metade do meu dinheiro de volta. Ou vou contar para todo mundo que a foto do fantasma era uma farsa." },
    { speaker: 'them', text: "No, no! Here: thirty dollars. And a free love potion.", pt: "Não, não! Tome: trinta dólares. E uma poção do amor grátis." },
    { speaker: 'you', text: "Thanks. But the \"luck ____\" is just water and sugar, right?", answer: "potion", wrong: ["potions", "portion", "lotion"], pt: "Obrigado. Mas a \"poção da sorte\" é só água e açúcar, né?" },
    { speaker: 'them', text: "Shh! Don’t tell anyone. Our secret?", pt: "Shh! Não conte para ninguém. Nosso segredo?" },
    { speaker: 'you', text: "Fine. I won’t spill the beans. Every old family has a skeleton in the ____.", answer: "closet", wrong: ["closed", "closets", "clothes"], pt: "Tá bom. Não vou abrir a boca. Toda família antiga tem um esqueleto no armário." },
  ],
}

export const salemBosses: Dialogue[] = [boss1, boss2]
