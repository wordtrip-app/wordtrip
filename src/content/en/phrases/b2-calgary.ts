import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Calgary (B2): idioms and expressions, one long dialogue (a day at the rodeo festival) and the boss
// conversations (a debate about animal welfare at the rodeo and a complaint about defective cowboy boots).
// Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const calgaryPhrases: Sense[] = [
  p("Hold your horses!", "hoʊld jʊr ˈhɔːrsɪz", "həʊld jɔː ˈhɔːsɪz", {
    definition: "wait a moment; don’t be in such a hurry",
    definitionPt: "Espere um pouco; não tenha tanta pressa.",
    translationPt: "Calma aí!",
    example: { text: "Hold your ____! The show starts at seven.", answer: "horses", wrong: ["houses", "horse", "hoses"], pt: "Calma aí! O show começa às sete." },
    topics: ['communication', 'time'],
  }),
  p("Take the bull by the horns", "teɪk ðə bʊl baɪ ðə hɔːrnz", "teɪk ðə bʊl baɪ ðə hɔːnz", {
    definition: "deal with a difficult problem directly and bravely",
    definitionPt: "Enfrentar um problema difícil de frente e com coragem.",
    translationPt: "Pegar o touro à unha",
    example: { text: "You have to take the bull by the ____.", answer: "horns", wrong: ["horses", "thorns", "horn"], pt: "Você tem que pegar o touro à unha." },
    topics: ['communication'],
  }),
  p("Straight from the horse’s mouth", "streɪt frəm ðə ˈhɔːrsɪz maʊθ", "streɪt frəm ðə ˈhɔːsɪz maʊθ", {
    definition: "directly from the person who knows the facts",
    definitionPt: "Direto da pessoa que conhece os fatos.",
    translationPt: "Direto da fonte",
    example: { text: "I heard it straight from the horse’s ____.", answer: "mouth", wrong: ["mouse", "month", "mouths"], pt: "Ouvi direto da fonte." },
    topics: ['communication'],
  }),
  p("Get back on the horse", "ɡet bæk ɑːn ðə hɔːrs", "ɡet bæk ɒn ðə hɔːs", {
    definition: "try again after a failure or an accident",
    definitionPt: "Tentar de novo depois de um fracasso ou de um acidente.",
    translationPt: "Levantar e tentar de novo",
    example: { text: "If you fall, you get back on the ____.", answer: "horse", wrong: ["house", "hose", "horses"], pt: "Se você cair, levanta e tenta de novo." },
    topics: ['communication', 'feelings'],
  }),
  p("Ride it out", "raɪd ɪt aʊt", "raɪd ɪt aʊt", {
    definition: "continue through a difficult time until it ends",
    definitionPt: "Aguentar um período difícil até ele acabar.",
    translationPt: "Aguentar firme até passar",
    example: { text: "It’s a hard winter, but we’ll ride it ____.", answer: "out", wrong: ["off", "up", "over"], pt: "É um inverno difícil, mas vamos aguentar firme até passar." },
    topics: ['communication', 'feelings'],
  }),
  p("That’s a stretch", "ðæts ə stretʃ", "ðæts ə stretʃ", {
    definition: "that is hard to believe; it exaggerates the truth",
    definitionPt: "Isso é difícil de acreditar; exagera a verdade.",
    translationPt: "Aí já é forçar a barra",
    example: { text: "Calling it a sport is a ____.", answer: "stretch", wrong: ["sketch", "stitch", "stress"], pt: "Chamar isso de esporte é forçar a barra." },
    topics: ['communication'],
  }),
  p("I beg to differ", "aɪ beɡ tə ˈdɪfɚ", "aɪ beɡ tə ˈdɪfə", {
    definition: "a polite way to say “I don’t agree”",
    definitionPt: "Um jeito educado de dizer “não concordo”.",
    translationPt: "Discordo, com todo o respeito",
    example: { text: "I beg to ____.", answer: "differ", wrong: ["defer", "different", "offer"], pt: "Discordo, com todo o respeito." },
    topics: ['communication'],
  }),
  p("A double-edged sword", "ə ˌdʌbəl ˈedʒd sɔːrd", "ə ˌdʌbəl ˈedʒd sɔːd", {
    definition: "something that has both good and bad results",
    definitionPt: "Algo que tem resultados bons e ruins ao mesmo tempo.",
    translationPt: "Uma faca de dois gumes",
    example: { text: "Tourism is a double-edged ____.", answer: "sword", wrong: ["word", "swords", "sward"], pt: "O turismo é uma faca de dois gumes." },
    topics: ['communication'],
  }),
  p("It’s not black and white", "ɪts nɑːt blæk ənd waɪt", "ɪts nɒt blæk ənd waɪt", {
    definition: "the situation is complicated; there isn’t one simple answer",
    definitionPt: "A situação é complicada; não há uma resposta simples.",
    translationPt: "Não é tão simples assim",
    example: { text: "It’s not black and ____.", answer: "white", wrong: ["wide", "while", "whit"], pt: "Não é tão simples assim." },
    topics: ['communication'],
  }),
  p("Stick to your guns", "stɪk tə jʊr ɡʌnz", "stɪk tə jɔː ɡʌnz", {
    definition: "keep your opinion even when others disagree",
    definitionPt: "Manter a sua opinião mesmo quando os outros discordam.",
    translationPt: "Manter a posição, não arredar o pé",
    example: { text: "Stick to your ____ if you know you’re right.", answer: "guns", wrong: ["gums", "gun", "guts"], pt: "Mantenha a sua posição se você sabe que está certo." },
    topics: ['communication'],
  }),
  p("Fall apart at the seams", "fɔːl əˈpɑːrt æt ðə siːmz", "fɔːl əˈpɑːt æt ðə siːmz", {
    definition: "break into pieces; stop working completely",
    definitionPt: "Desmanchar em pedaços; parar de funcionar por completo.",
    translationPt: "Cair aos pedaços",
    example: { text: "My boots are falling apart at the ____.", answer: "seams", wrong: ["seems", "seats", "seam"], pt: "As minhas botas estão caindo aos pedaços." },
    topics: ['clothes'],
  }),
  p("Built to last", "bɪlt tə læst", "bɪlt tə lɑːst", {
    definition: "made very well, so it will work for a long time",
    definitionPt: "Muito bem feito, para funcionar por muito tempo.",
    translationPt: "Feito para durar",
    example: { text: "Real cowboy boots are built to ____.", answer: "last", wrong: ["lost", "lust", "least"], pt: "Botas de caubói de verdade são feitas para durar." },
    topics: ['clothes', 'descriptions'],
  }),
  p("You’ve got to be kidding me!", "juv ˈɡɑːt tə bi ˈkɪdɪŋ mi", "juːv ˈɡɒt tə bi ˈkɪdɪŋ mi", {
    definition: "I can’t believe this; it’s ridiculous",
    definitionPt: "Não acredito nisso; é ridículo.",
    translationPt: "Só pode ser brincadeira!",
    example: { text: "Fifty dollars for repairs? You’ve got to be ____ me!", answer: "kidding", wrong: ["kidnapping", "killing", "kicking"], pt: "Cinquenta dólares pelo conserto? Só pode ser brincadeira!" },
    topics: ['communication', 'feelings'],
  }),
  p("I want my money back", "aɪ wɑːnt maɪ ˈmʌni bæk", "aɪ wɒnt maɪ ˈmʌni bæk", {
    definition: "I want a full refund",
    definitionPt: "Quero o reembolso total.",
    translationPt: "Quero o meu dinheiro de volta",
    example: { text: "I don’t want repairs. I want my money ____.", answer: "back", wrong: ["bag", "black", "pack"], pt: "Não quero conserto. Quero o meu dinheiro de volta." },
    topics: ['money', 'communication'],
  }),
  p("Hang on for dear life", "hæŋ ɑːn fɚ dɪr laɪf", "hæŋ ɒn fə dɪə laɪf", {
    definition: "hold something very tightly because you are afraid of falling",
    definitionPt: "Segurar algo com muita força por medo de cair.",
    translationPt: "Segurar com unhas e dentes",
    example: { text: "The rider hung on for dear ____.", answer: "life", wrong: ["live", "lift", "wife"], pt: "O peão se segurou com unhas e dentes." },
    topics: ['sports', 'feelings'],
  }),
]

const dlg1: Sense = dialogue("calgary-day-at-the-rodeo", "A day at the rodeo festival", {
  cefr: 'B2',
  summaryPt: "Panquecas na rua, chapéu de caubói, montaria em touro, corridas de carroça e o vento chinook",
  topics: ['sports', 'animals'],
  dialogue: {
    scene: "It’s July, and a friend from Calgary takes you to the big rodeo festival. You spend the whole day there, from breakfast to the night races.",
    scenePt: "É julho, e uma amiga de Calgary te leva ao grande festival de rodeio. Vocês passam o dia todo lá, do café da manhã às corridas da noite.",
    partner: { name: "Ella, your Calgary host", icon: "🥞" },
    turns: [
      { speaker: 'them', text: "Welcome to the festival! First things first: breakfast.", pt: "Bem-vindo ao festival! Primeiro o mais importante: café da manhã." },
      { speaker: 'you', text: "Look! A man in a cowboy hat is flipping ____ in the street!", answer: "pancakes", wrong: ["pancake", "cupcakes", "pans"], pt: "Olha! Um homem de chapéu de caubói está virando panquecas na rua!" },
      { speaker: 'them', text: "They’re free! Grab a plate. And you need a hat, you know.", pt: "São de graça! Pega um prato. E você precisa de um chapéu, sabia?" },
      { speaker: 'you', text: "I know. Everyone in town wears a ____ in July.", answer: "stetson", wrong: ["stepson", "stetsons", "stepdad"], pt: "Eu sei. Todo mundo na cidade usa chapéu de caubói em julho." },
      { speaker: 'them', text: "Now run! The bull riding is about to start!", pt: "Agora corre! A montaria em touro vai começar!" },
      { speaker: 'you', text: "Hold your ____! The show starts at seven.", answer: "horses", wrong: ["houses", "horse", "hoses"], pt: "Calma aí! O show começa às sete." },
      { speaker: 'them', text: "Oh, right. Let’s walk around first, then.", pt: "Ah, é. Então vamos dar uma volta primeiro." },
      { speaker: 'you', text: "Great! There’s a giant Ferris wheel at the ____.", answer: "fairground", wrong: ["playground", "fairgrounds", "background"], pt: "Ótimo! Tem uma roda-gigante enorme na área da feira." },
      { speaker: 'them', text: "Seven o’clock! Come on, our seats are in the front row.", pt: "Sete horas! Vamos, os nossos lugares são na primeira fila." },
      { speaker: 'you', text: "Wow, the ____ is full of people in cowboy hats.", answer: "arena", wrong: ["area", "arenas", "aroma"], pt: "Uau, a arena está cheia de gente de chapéu de caubói." },
      { speaker: 'them', text: "The first rider is ready. Do you know the rules?", pt: "O primeiro peão está pronto. Você conhece as regras?" },
      { speaker: 'you', text: "He has to stay on the ____ for eight seconds, right?", answer: "bull", wrong: ["ball", "bell", "bulls"], pt: "Ele tem que ficar em cima do touro por oito segundos, né?" },
      { speaker: 'them', text: "Right. Here he goes!", pt: "Isso. Lá vai ele!" },
      { speaker: 'you', text: "Look, the bull is ____ like crazy!", answer: "bucking", wrong: ["backing", "buckling", "buck"], pt: "Olha, o touro está pinoteando feito louco!" },
      { speaker: 'them', text: "He’s holding on with only one hand!", pt: "Ele está se segurando com uma mão só!" },
      { speaker: 'you', text: "Wow! He hung on for dear ____!", answer: "life", wrong: ["live", "lift", "wife"], pt: "Uau! Ele se segurou com unhas e dentes!" },
      { speaker: 'them', text: "Oh no, the next one fell. He’s OK, he’s walking. What’s that noise?", pt: "Ah, não, o próximo caiu. Ele está bem, está andando. Que barulho é esse?" },
      { speaker: 'you', text: "The cowboy’s ____ make a sound when he walks.", answer: "spurs", wrong: ["spears", "spur", "spores"], pt: "As esporas do caubói fazem barulho quando ele anda." },
      { speaker: 'them', text: "He’ll ride again tomorrow. Cowboys never give up.", pt: "Ele vai montar de novo amanhã. Caubói nunca desiste." },
      { speaker: 'you', text: "Of course. If you fall, you get back on the ____.", answer: "horse", wrong: ["house", "hose", "horses"], pt: "Claro. Se você cair, levanta e tenta de novo." },
      { speaker: 'them', text: "And now my favorite part: the chuckwagon races!", pt: "E agora a minha parte favorita: as corridas de carroça!" },
      { speaker: 'you', text: "Incredible! Four horses pull each ____ around the track.", answer: "chuckwagon", wrong: ["chuckwagons", "wagon", "checkwagon"], pt: "Incrível! Quatro cavalos puxam cada carroça pela pista." },
      { speaker: 'them', text: "It’s fast and a bit dangerous for the horses.", pt: "É rápido e um pouco perigoso para os cavalos." },
      { speaker: 'you', text: "I read that a ____ checks every horse before the race.", answer: "veterinarian", accepted: ["vet"], wrong: ["vegetarian", "veteran", "librarian"], pt: "Li que um veterinário examina todo cavalo antes da corrida." },
      { speaker: 'them', text: "Yes. By the way, do you know how crazy our weather is? Last winter it was minus twenty, and the next day it was plus ten.", pt: "Sim. Aliás, sabe como o nosso tempo é maluco? No inverno passado fazia menos vinte, e no dia seguinte fazia mais dez." },
      { speaker: 'you', text: "I know! A ____ arrived, and the snow melted in a few hours, right?", answer: "chinook", wrong: ["chicken", "chinooks", "chino"], pt: "Eu sei! Um chinook chegou, e a neve derreteu em poucas horas, né?" },
      { speaker: 'them', text: "Exactly. But when it’s really cold, nobody walks outside downtown.", pt: "Exatamente. Mas quando faz frio de verdade, ninguém anda na rua no centro." },
      { speaker: 'you', text: "I heard. In winter, people walk downtown on the ____.", answer: "skywalk", wrong: ["sidewalk", "skyline", "catwalk"], pt: "Ouvi dizer. No inverno, as pessoas andam pelo centro pela passarela suspensa." },
    ],
  },
})

export const calgaryDialogues: Sense[] = [dlg1]

const wade = { name: "Wade, o organizador do rodeio", icon: "🤠" }

const boss1: Dialogue = {
  scene: "After the show, you meet Wade, one of the rodeo organizers. He asks what you thought, and you tell him the truth: some parts worried you.",
  scenePt: "Depois do show, você encontra o Wade, um dos organizadores do rodeio. Ele pergunta o que você achou, e você diz a verdade: algumas partes te preocuparam.",
  partner: wade,
  turns: [
    { speaker: 'them', text: "So, what did you think? Everybody loves the rodeo!", pt: "E aí, o que achou? Todo mundo adora o rodeio!" },
    { speaker: 'you', text: "I enjoyed parts of it. But some people believe rodeos ____ animals for entertainment.", answer: "exploit", wrong: ["explore", "explode", "exploits"], pt: "Gostei de algumas partes. Mas algumas pessoas acham que os rodeios exploram animais para entretenimento." },
    { speaker: 'them', text: "Exploit? These animals live better than most farm animals!", pt: "Explorar? Esses animais vivem melhor que a maioria dos animais de fazenda!" },
    { speaker: 'you', text: "Maybe. But the noise of the crowd is ____ for the animals.", answer: "stressful", wrong: ["stressed", "successful", "stressing"], pt: "Talvez. Mas o barulho da multidão é estressante para os animais." },
    { speaker: 'them', text: "They’re used to it.", pt: "Eles estão acostumados." },
    { speaker: 'you', text: "And the chuckwagon races ____ both horses and drivers.", answer: "endanger", wrong: ["endangered", "engender", "anger"], pt: "E as corridas de carroça põem em perigo tanto os cavalos quanto os condutores." },
    { speaker: 'them', text: "Accidents are rare.", pt: "Acidentes são raros." },
    { speaker: 'you', text: "Not so rare. Last year, two horses died ____ in the races.", answer: "needlessly", wrong: ["needless", "endlessly", "heedlessly"], pt: "Nem tanto. No ano passado, dois cavalos morreram desnecessariamente nas corridas." },
    { speaker: 'them', text: "That was terrible, I admit. But this is our tradition, for more than a hundred years!", pt: "Aquilo foi terrível, admito. Mas é a nossa tradição, há mais de cem anos!" },
    { speaker: 'you', text: "I understand, but tradition doesn’t justify ____.", answer: "cruelty", wrong: ["cruel", "crudity", "curiosity"], pt: "Entendo, mas tradição não justifica crueldade." },
    { speaker: 'them', text: "Cruelty? Nobody hurts these animals on purpose.", pt: "Crueldade? Ninguém machuca esses animais de propósito." },
    { speaker: 'you', text: "Not on purpose. But how can you ____ hurting animals for a show?", answer: "justify", wrong: ["justice", "justified", "testify"], pt: "De propósito, não. Mas como você pode justificar machucar animais por um show?" },
    { speaker: 'them', text: "Rodeo is ranch life. Real cowboys do this work every day.", pt: "Rodeio é a vida na fazenda. Caubóis de verdade fazem esse trabalho todo dia." },
    { speaker: 'you', text: "Calling it ranch work is a ____. Real ranch work doesn’t need eight thousand spectators.", answer: "stretch", wrong: ["sketch", "stitch", "stress"], pt: "Chamar isso de trabalho de fazenda é forçar a barra. O trabalho de verdade não precisa de oito mil espectadores." },
    { speaker: 'them', text: "So what do you want? To ban everything?", pt: "Então o que você quer? Proibir tudo?" },
    { speaker: 'you', text: "Not everything. But I’m asking: should the city ____ the chuckwagon races?", answer: "abolish", wrong: ["polish", "abolished", "establish"], pt: "Tudo não. Mas eu pergunto: a cidade deveria acabar com as corridas de carroça?" },
    { speaker: 'them', text: "Never! Without the races, people will stop coming.", pt: "Nunca! Sem as corridas, as pessoas vão parar de vir." },
    { speaker: 'you', text: "I beg to ____. People come for the music, the food and the fair too.", answer: "differ", wrong: ["defer", "different", "offer"], pt: "Discordo, com todo o respeito. As pessoas vêm também pela música, pela comida e pela feira." },
    { speaker: 'them', text: "Look, we have vets, new rules, inspections...", pt: "Olha, temos veterinários, regras novas, fiscalização..." },
    { speaker: 'you', text: "That’s good. Stricter ____ protect the animals.", answer: "regulations", accepted: ["rules"], wrong: ["regulation", "relations", "regulators"], pt: "Isso é bom. Normas mais rígidas protegem os animais." },
    { speaker: 'them', text: "So you agree with me!", pt: "Então você concorda comigo!" },
    { speaker: 'you', text: "Partly. It’s not black and ____.", answer: "white", wrong: ["wide", "while", "whit"], pt: "Em parte. Não é tão simples assim." },
    { speaker: 'them', text: "Then what’s your idea?", pt: "Então qual é a sua ideia?" },
    { speaker: 'you', text: "Is there a ____ way to do a rodeo? Let’s find it together.", answer: "humane", wrong: ["human", "humid", "humble"], pt: "Existe um jeito de fazer rodeio sem sofrimento? Vamos encontrá-lo juntos." },
    { speaker: 'them', text: "Hmm. Fewer races, more rest for the horses... It could work.", pt: "Hmm. Menos corridas, mais descanso para os cavalos... Pode funcionar." },
    { speaker: 'you', text: "Exactly. The ____ of the horses comes first.", answer: "welfare", wrong: ["warfare", "farewell", "welfares"], pt: "Exatamente. O bem-estar dos cavalos vem em primeiro lugar." },
    { speaker: 'them', text: "OK. The rodeo is a double-edged sword, I know. I’ll take your idea to the board.", pt: "Tá. O rodeio é uma faca de dois gumes, eu sei. Vou levar a sua ideia para a diretoria." },
  ],
}

const boss2: Dialogue = {
  scene: "Wade also owns a western shop downtown, where you bought expensive cowboy boots three days ago. They’re already falling apart. You go back to the shop.",
  scenePt: "O Wade também é dono de uma loja country no centro, onde você comprou botas de caubói caras há três dias. Elas já estão caindo aos pedaços. Você volta à loja.",
  partner: wade,
  turns: [
    { speaker: 'them', text: "Howdy! Back so soon? How do you like your new boots?", pt: "E aí! De volta tão cedo? Está gostando das botas novas?" },
    { speaker: 'you', text: "Not much. The ____ of my boot came off after three days.", answer: "sole", wrong: ["soul", "soles", "sale"], pt: "Não muito. A sola da minha bota soltou depois de três dias." },
    { speaker: 'them', text: "Three days? Did you dance a lot at the festival?", pt: "Três dias? Você dançou muito no festival?" },
    { speaker: 'you', text: "A little. And look: the ____ came apart after one week. Well, after three days!", answer: "stitching", wrong: ["stitches", "switching", "itching"], pt: "Um pouco. E olha: a costura se soltou depois de uma semana. Quer dizer, depois de três dias!" },
    { speaker: 'them', text: "That’s normal wear.", pt: "Isso é desgaste normal." },
    { speaker: 'you', text: "Normal? These boots are ____; the sole is coming off.", answer: "defective", accepted: ["faulty"], wrong: ["detective", "effective", "defensive"], pt: "Normal? Estas botas estão com defeito; a sola está soltando." },
    { speaker: 'them', text: "Let me see... And the left one is fine, right?", pt: "Deixa eu ver... E a esquerda está boa, né?" },
    { speaker: 'you', text: "No. My left boot ____ every time I walk.", answer: "squeaks", wrong: ["speaks", "squeak", "squeals"], pt: "Não. A minha bota esquerda range toda vez que eu ando." },
    { speaker: 'them', text: "That’s the leather. It’s genuine leather, you know.", pt: "É o couro. É couro legítimo, sabia?" },
    { speaker: 'you', text: "Really? The label says “____ leather”, but it looks like plastic.", answer: "genuine", accepted: ["real"], wrong: ["genius", "generous", "gentle"], pt: "Sério? A etiqueta diz “couro legítimo”, mas parece plástico." },
    { speaker: 'them', text: "It’s real, I promise. Our shop is famous!", pt: "É de verdade, eu garanto. A nossa loja é famosa!" },
    { speaker: 'you', text: "I know. The shop ____ that its boots last forever.", answer: "boasts", wrong: ["boats", "boosts", "boast"], pt: "Eu sei. A loja se gaba de que as botas dela duram para sempre." },
    { speaker: 'them', text: "And they do, if you take care of them.", pt: "E duram, se você cuidar delas." },
    { speaker: 'you', text: "I did. Real cowboy boots are built to ____. These aren’t.", answer: "last", wrong: ["lost", "lust", "least"], pt: "Eu cuidei. Botas de caubói de verdade são feitas para durar. Estas não são." },
    { speaker: 'them', text: "Do you have the receipt?", pt: "Você tem a nota fiscal?" },
    { speaker: 'you', text: "Yes, here. And the boots have a one-year ____.", answer: "warranty", wrong: ["warrant", "variety", "warranties"], pt: "Sim, aqui. E as botas têm um ano de garantia." },
    { speaker: 'them', text: "The warranty covers the heel, not the sole. I can repair them for fifty dollars.", pt: "A garantia cobre o salto, não a sola. Posso consertar por cinquenta dólares." },
    { speaker: 'you', text: "Fifty dollars for repairs? You’ve got to be ____ me!", answer: "kidding", wrong: ["kidnapping", "killing", "kicking"], pt: "Cinquenta dólares pelo conserto? Só pode ser brincadeira!" },
    { speaker: 'them', text: "That’s a good price for a repair.", pt: "É um bom preço por um conserto." },
    { speaker: 'you', text: "I don’t want repairs. I want my money ____.", answer: "back", wrong: ["bag", "black", "pack"], pt: "Não quero conserto. Quero o meu dinheiro de volta." },
    { speaker: 'them', text: "Hey, calm down. You’re making a big deal out of nothing.", pt: "Ei, calma. Você está fazendo tempestade em copo d’água." },
    { speaker: 'you', text: "I’m not. I think the shop treats customers ____.", answer: "unfairly", wrong: ["unfair", "unfairness", "fairly"], pt: "Não estou. Acho que a loja trata os clientes injustamente." },
    { speaker: 'them', text: "OK, OK. I’ll give you a new pair, a better model, for free.", pt: "Tá, tá. Te dou um par novo, de um modelo melhor, de graça." },
    { speaker: 'you', text: "Thank you. Good leather boots are very ____. I hope these are.", answer: "durable", wrong: ["adorable", "durables", "curable"], pt: "Obrigado. Boas botas de couro são muito duráveis. Espero que estas sejam." },
    { speaker: 'them', text: "These will outlive both of us, partner!", pt: "Estas vão durar mais que nós dois, parceiro!" },
  ],
}

export const calgaryBosses: Dialogue[] = [boss1, boss2]
