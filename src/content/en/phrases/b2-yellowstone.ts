import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Yellowstone (B2): idioms and expressions, one long dialogue (a walk through the geyser basin with a ranger)
// and the boss conversations (a debate with a rancher about the wolves and a double-booked campground spot).
// Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const yellowstonePhrases: Sense[] = [
  p("Cry wolf", "kraɪ wʊlf", "kraɪ wʊlf", {
    definition: "ask for help when you don’t need it, so people stop believing you",
    definitionPt: "Pedir socorro sem precisar, até as pessoas pararem de acreditar em você.",
    translationPt: "Dar alarme falso",
    example: { text: "If you cry ____ too often, nobody listens.", answer: "wolf", wrong: ["wool", "wolves", "golf"], pt: "Se você der alarme falso com frequência, ninguém escuta." },
    topics: ['communication'],
  }),
  p("A wolf in sheep’s clothing", "ə wʊlf ɪn ʃiːps ˈkloʊðɪŋ", "ə wʊlf ɪn ʃiːps ˈkləʊðɪŋ", {
    definition: "a dangerous person who pretends to be kind or harmless",
    definitionPt: "Uma pessoa perigosa que finge ser boazinha ou inofensiva.",
    translationPt: "Um lobo em pele de cordeiro",
    example: { text: "Be careful with him; he’s a wolf in sheep’s ____.", answer: "clothing", wrong: ["clothes", "cloth", "closing"], pt: "Cuidado com ele; ele é um lobo em pele de cordeiro." },
    topics: ['people', 'communication'],
  }),
  p("Let off steam", "let ɔːf stiːm", "let ɒf stiːm", {
    definition: "do something to release strong feelings or energy",
    definitionPt: "Fazer algo para liberar sentimentos fortes ou energia.",
    translationPt: "Desabafar, extravasar",
    example: { text: "I need to let off ____ after that argument.", answer: "steam", wrong: ["stream", "steal", "team"], pt: "Preciso desabafar depois daquela discussão." },
    topics: ['feelings'],
  }),
  p("Blow your top", "bloʊ jʊr tɑːp", "bləʊ jɔː tɒp", {
    definition: "suddenly become very angry",
    definitionPt: "Ficar muito bravo de repente.",
    translationPt: "Explodir de raiva, perder as estribeiras",
    example: { text: "Please don’t blow your ____; let’s talk.", answer: "top", wrong: ["tap", "tip", "stop"], pt: "Por favor, não perca as estribeiras; vamos conversar." },
    topics: ['feelings'],
  }),
  p("Like clockwork", "laɪk ˈklɑːkwɝːk", "laɪk ˈklɒkwɜːk", {
    definition: "exactly as planned, at regular times",
    definitionPt: "Exatamente como planejado, em horários regulares.",
    translationPt: "Como um relógio",
    example: { text: "Old Faithful erupts like ____.", answer: "clockwork", wrong: ["clockwise", "framework", "clocks"], pt: "O Old Faithful entra em erupção como um relógio." },
    topics: ['time'],
  }),
  p("In hot water", "ɪn hɑːt ˈwɔːtɚ", "ɪn hɒt ˈwɔːtə", {
    definition: "in trouble because you did something wrong",
    definitionPt: "Em apuros por ter feito algo errado.",
    translationPt: "Em maus lençóis",
    example: { text: "If you walk off the boardwalk, you’ll be in hot ____.", answer: "water", wrong: ["waiter", "weather", "waters"], pt: "Se você sair da passarela, vai ficar em maus lençóis." },
    topics: ['communication'],
  }),
  p("At the top of the food chain", "æt ðə tɑːp əv ðə fuːd tʃeɪn", "æt ðə tɒp əv ðə fuːd tʃeɪn", {
    definition: "the most powerful; not hunted by any other animal",
    definitionPt: "O mais poderoso; nenhum outro animal o caça.",
    translationPt: "No topo da cadeia alimentar",
    example: { text: "Wolves are at the top of the food ____.", answer: "chain", wrong: ["chair", "change", "chains"], pt: "Os lobos estão no topo da cadeia alimentar." },
    topics: ['animals', 'nature'],
  }),
  p("That’s easy for you to say", "ðæts ˈiːzi fɚ ju tə seɪ", "ðæts ˈiːzi fə ju tə seɪ", {
    definition: "you don’t have my problem, so it’s easy for you to give that opinion",
    definitionPt: "Você não tem o meu problema, então é fácil dar essa opinião.",
    translationPt: "Falar é fácil",
    example: { text: "That’s easy for you to ____; you don’t have cows.", answer: "say", wrong: ["see", "stay", "says"], pt: "Falar é fácil; você não tem vacas." },
    topics: ['communication'],
  }),
  p("Put yourself in my shoes", "pʊt jɚˈself ɪn maɪ ʃuːz", "pʊt jɔːˈself ɪn maɪ ʃuːz", {
    definition: "imagine you are in my situation",
    definitionPt: "Imagine que você está na minha situação.",
    translationPt: "Se coloque no meu lugar",
    example: { text: "Put yourself in my ____: what would you do?", answer: "shoes", wrong: ["shows", "shoe", "shores"], pt: "Se coloque no meu lugar: o que você faria?" },
    topics: ['communication', 'feelings'],
  }),
  p("A ticking time bomb", "ə ˈtɪkɪŋ taɪm bɑːm", "ə ˈtɪkɪŋ taɪm bɒm", {
    definition: "a situation that will probably become a disaster soon",
    definitionPt: "Uma situação que provavelmente vai virar um desastre em breve.",
    translationPt: "Uma bomba-relógio",
    example: { text: "Some say the volcano is a ticking time ____.", answer: "bomb", wrong: ["bone", "boom", "bombs"], pt: "Tem gente que diz que o vulcão é uma bomba-relógio." },
    topics: ['communication', 'nature'],
  }),
  p("A double standard", "ə ˈdʌbəl ˈstændɚd", "ə ˈdʌbəl ˈstændəd", {
    definition: "a rule that is applied in different ways to different people",
    definitionPt: "Uma regra aplicada de jeitos diferentes para pessoas diferentes.",
    translationPt: "Dois pesos e duas medidas",
    example: { text: "Hunting wolves outside the park but not inside is a double ____.", answer: "standard", wrong: ["standards", "stand", "standing"], pt: "Caçar lobos fora do parque mas não dentro é usar dois pesos e duas medidas." },
    topics: ['communication'],
  }),
  p("Leave someone high and dry", "liːv ˈsʌmwʌn haɪ ənd draɪ", "liːv ˈsʌmwʌn haɪ ənd draɪ", {
    definition: "leave someone in a difficult situation without help",
    definitionPt: "Deixar alguém numa situação difícil sem ajuda.",
    translationPt: "Deixar alguém na mão",
    example: { text: "You left us high and ____ at nine p.m.!", answer: "dry", wrong: ["try", "dye", "dried"], pt: "Vocês nos deixaram na mão às nove da noite!" },
    topics: ['communication'],
  }),
  p("Bend over backwards", "bend ˈoʊvɚ ˈbækwɚdz", "bend ˈəʊvə ˈbækwədz", {
    definition: "try extremely hard to help or please someone",
    definitionPt: "Se esforçar muito para ajudar ou agradar alguém.",
    translationPt: "Fazer das tripas coração",
    example: { text: "We bent over ____ to find you a spot.", answer: "backwards", wrong: ["backward", "afterwards", "upwards"], pt: "Fizemos das tripas coração para achar uma vaga para vocês." },
    topics: ['communication', 'work'],
  }),
  p("Fair and square", "fer ənd skwer", "feər ənd skweə", {
    definition: "honestly, following all the rules",
    definitionPt: "Honestamente, seguindo todas as regras.",
    translationPt: "De forma justa, dentro das regras",
    example: { text: "I booked fair and ____, six months ago.", answer: "square", wrong: ["squared", "spare", "squire"], pt: "Reservei dentro das regras, seis meses atrás." },
    topics: ['communication'],
  }),
  p("No hard feelings", "noʊ hɑːrd ˈfiːlɪŋz", "nəʊ hɑːd ˈfiːlɪŋz", {
    definition: "I’m not angry with you after our disagreement",
    definitionPt: "Não estou bravo com você depois da nossa discordância.",
    translationPt: "Sem ressentimentos",
    example: { text: "No hard ____. See you tomorrow.", answer: "feelings", wrong: ["fillings", "feeling", "findings"], pt: "Sem ressentimentos. Até amanhã." },
    topics: ['feelings', 'communication'],
  }),
]

const dlg1: Sense = dialogue("yellowstone-geyser-basin", "A walk through the geyser basin", {
  cefr: 'B2',
  summaryPt: "Com uma guarda-parque: piscinas escaldantes, bactérias coloridas, lama borbulhando, o Old Faithful e o supervulcão",
  topics: ['nature'],
  dialogue: {
    scene: "A ranger leads a small group along the boardwalk through the geyser basin. You ask questions and wait for the famous geyser to erupt.",
    scenePt: "Uma guarda-parque guia um grupinho pela passarela da bacia dos gêiseres. Você faz perguntas e espera o gêiser famoso entrar em erupção.",
    partner: { name: "Rosa, the park ranger", icon: "🌋" },
    turns: [
      { speaker: 'them', text: "Welcome to the geyser basin! Rule number one: stay on the boardwalk.", pt: "Bem-vindos à bacia dos gêiseres! Regra número um: fiquem na passarela." },
      { speaker: 'you', text: "Of course. The water in the pools is ____, right?", answer: "scalding", wrong: ["scolding", "scaling", "scalded"], pt: "Claro. A água das piscinas está escaldante, né?" },
      { speaker: 'them', text: "Yes, close to boiling. And every year, some people ignore the signs.", pt: "Sim, quase fervendo. E todo ano tem gente que ignora as placas." },
      { speaker: 'you', text: "Well, if they walk off the boardwalk, they’ll be in hot ____!", answer: "water", wrong: ["waiter", "weather", "waters"], pt: "Bom, se saírem da passarela, vão ficar em maus lençóis!" },
      { speaker: 'them', text: "Ha, literally! Now look at this pool. Blue in the middle, orange at the edges.", pt: "Ha, literalmente! Agora olhem esta piscina. Azul no meio, laranja nas bordas." },
      { speaker: 'you', text: "The orange colors come from ____ that love heat, right?", answer: "bacteria", wrong: ["batteries", "cafeteria", "bacterium"], pt: "As cores laranja vêm de bactérias que adoram calor, né?" },
      { speaker: 'them', text: "Exactly. And the white rock all around?", pt: "Exatamente. E a rocha branca em volta?" },
      { speaker: 'you', text: "The water is full of ____, so it leaves white rock behind.", answer: "minerals", wrong: ["mineral", "materials", "miners"], pt: "A água é cheia de minerais, então deixa rocha branca para trás." },
      { speaker: 'them', text: "Great. Now, take a deep breath here...", pt: "Ótimo. Agora, respirem fundo aqui..." },
      { speaker: 'you', text: "Yuck! The ____ smells terrible, but it’s fascinating.", answer: "mudpot", wrong: ["mudpots", "mudflat", "jackpot"], pt: "Eca! O poço de lama cheira mal, mas é fascinante." },
      { speaker: 'them', text: "Look at it moving.", pt: "Olhem como se mexe." },
      { speaker: 'you', text: "The mud is ____ like soup.", answer: "bubbling", wrong: ["bubble", "babbling", "bumbling"], pt: "A lama está borbulhando feito sopa." },
      { speaker: 'them', text: "Some pools here are dangerous for another reason, not only heat.", pt: "Algumas piscinas daqui são perigosas por outro motivo, não só o calor." },
      { speaker: 'you', text: "I read that some pools are as ____ as lemon juice.", answer: "acidic", wrong: ["acid", "acidly", "aquatic"], pt: "Li que algumas piscinas são tão ácidas quanto suco de limão." },
      { speaker: 'them', text: "Right. And now, the star of the show: Old Faithful.", pt: "Isso. E agora, a estrela do show: o Old Faithful." },
      { speaker: 'you', text: "I heard Old Faithful erupts like ____.", answer: "clockwork", wrong: ["clockwise", "framework", "clocks"], pt: "Ouvi dizer que o Old Faithful entra em erupção como um relógio." },
      { speaker: 'them', text: "Almost. About every hour and a half. And it’s almost time...", pt: "Quase. Mais ou menos a cada hora e meia. E está quase na hora..." },
      { speaker: 'you', text: "Listen! The vent is ____. Something is happening!", answer: "hissing", wrong: ["hiss", "kissing", "missing"], pt: "Escute! A fumarola está chiando. Alguma coisa está acontecendo!" },
      { speaker: 'them', text: "Here it comes!", pt: "Lá vem!" },
      { speaker: 'you', text: "Wow! Look, the water is ____ out!", answer: "gushing", wrong: ["rushing", "gush", "pushing"], pt: "Uau! Olha, a água está jorrando!" },
      { speaker: 'them', text: "Amazing, right? Do you know why all this happens here?", pt: "Incrível, né? Sabem por que tudo isso acontece aqui?" },
      { speaker: 'you', text: "Because the whole park sits on a ____.", answer: "supervolcano", wrong: ["supervolcanoes", "volcanic", "supernova"], pt: "Porque o parque inteiro fica em cima de um supervulcão." },
      { speaker: 'them', text: "Correct. And what heats the water?", pt: "Correto. E o que aquece a água?" },
      { speaker: 'you', text: "There’s ____ only a few kilometers below us.", answer: "magma", wrong: ["magnet", "mamba", "dogma"], pt: "Há magma a poucos quilômetros abaixo de nós." },
      { speaker: 'them', text: "Some visitors get scared. They ask me if it will explode tomorrow.", pt: "Alguns visitantes ficam com medo. Me perguntam se vai explodir amanhã." },
      { speaker: 'you', text: "I understand. Some say the volcano is a ticking time ____.", answer: "bomb", wrong: ["bone", "boom", "bombs"], pt: "Entendo. Tem gente que diz que o vulcão é uma bomba-relógio." },
      { speaker: 'them', text: "And what do scientists say?", pt: "E o que dizem os cientistas?" },
      { speaker: 'you', text: "Some people say the supervolcano is ____ for an eruption, but scientists disagree.", answer: "overdue", wrong: ["overdone", "overdo", "undue"], pt: "Tem gente que diz que o supervulcão já passou da hora de entrar em erupção, mas os cientistas discordam." },
      { speaker: 'them', text: "Well done! Oh, look, a bison is walking toward the boardwalk!", pt: "Muito bem! Ah, olhem, um bisão está vindo na direção da passarela!" },
      { speaker: 'you', text: "I know the rule: stay twenty-five meters away from every ____.", answer: "bison", wrong: ["basin", "bisect", "bacon"], pt: "Eu sei a regra: fique a vinte e cinco metros de todo bisão." },
    ],
  },
})

export const yellowstoneDialogues: Sense[] = [dlg1]

const earl = { name: "Clyde, o fazendeiro de Montana", icon: "🦬" }

const boss1: Dialogue = {
  scene: "At a diner near the park, an old rancher sits next to you. When he sees your wolf T-shirt, he starts a discussion.",
  scenePt: "Numa lanchonete perto do parque, um fazendeiro velho senta do seu lado. Quando vê a sua camiseta de lobo, começa uma discussão.",
  partner: earl,
  turns: [
    { speaker: 'them', text: "Nice shirt. You city folks love wolves. I don’t. They killed three of my calves last spring.", pt: "Bela camiseta. Vocês da cidade adoram lobos. Eu não. Eles mataram três bezerros meus na primavera passada." },
    { speaker: 'you', text: "I’m sorry. I know wolves killed some ____ near the park.", answer: "livestock", wrong: ["lifestyle", "livestocks", "stock"], pt: "Sinto muito. Sei que os lobos mataram alguns animais de criação perto do parque." },
    { speaker: 'them', text: "So why did they bring them back? The park had no wolves for seventy years.", pt: "Então por que trouxeram eles de volta? O parque ficou setenta anos sem lobos." },
    { speaker: 'you', text: "Because hunters ____ the last wolves in the park in the 1920s, and the ecosystem suffered.", answer: "poached", wrong: ["poured", "punched", "approached"], pt: "Porque caçadores mataram ilegalmente os últimos lobos do parque nos anos 1920, e o ecossistema sofreu." },
    { speaker: 'them', text: "Suffered how? The park was fine without them.", pt: "Sofreu como? O parque estava ótimo sem eles." },
    { speaker: 'you', text: "Not really. Without wolves, the elk ____ the valleys.", answer: "overgrazed", wrong: ["overgrown", "overrated", "overgraze"], pt: "Não estava. Sem lobos, os alces pastaram em excesso nos vales." },
    { speaker: 'them', text: "So? More elk is good for hunters.", pt: "E daí? Mais alce é bom para os caçadores." },
    { speaker: 'you', text: "But elk ____ the young trees by the river.", answer: "trample", wrong: ["tremble", "trampled", "sample"], pt: "Mas os alces pisoteiam as árvores novas perto do rio." },
    { speaker: 'them', text: "Trees! You care more about trees than about my cows.", pt: "Árvores! Você se importa mais com árvores do que com as minhas vacas." },
    { speaker: 'you', text: "I care about both. But the willows ____ after the wolves returned, and the beavers came back too.", answer: "rebounded", wrong: ["rebound", "rebuilt", "resounded"], pt: "Eu me importo com os dois. Mas os salgueiros se recuperaram depois que os lobos voltaram, e os castores voltaram também." },
    { speaker: 'them', text: "Willows and beavers don’t pay my bills.", pt: "Salgueiro e castor não pagam as minhas contas." },
    { speaker: 'you', text: "I know. But every animal has a role in the ____.", answer: "ecosystem", wrong: ["economy", "ecosystems", "ecology"], pt: "Eu sei. Mas todo animal tem um papel no ecossistema." },
    { speaker: 'them', text: "That’s easy for you to say. You don’t lose money.", pt: "Falar é fácil. Você não perde dinheiro." },
    { speaker: 'you', text: "You’re right. Losing ten cows is ____ for a small farm.", answer: "catastrophic", wrong: ["catastrophe", "cathartic", "acrobatic"], pt: "Você tem razão. Perder dez vacas é catastrófico para uma fazenda pequena." },
    { speaker: 'them', text: "Exactly. And the wolves don’t stay in the park.", pt: "Exatamente. E os lobos não ficam no parque." },
    { speaker: 'you', text: "____, some wolves leave the park. Animals don’t know where the boundary is.", answer: "Inevitably", accepted: ["inevitably"], wrong: ["Invariably", "Inevitable", "Incredibly"], pt: "Inevitavelmente, alguns lobos saem do parque. Os animais não sabem onde fica a divisa." },
    { speaker: 'them', text: "So what should I do? Just watch them eat my calves?", pt: "Então o que eu faço? Fico só olhando eles comerem os meus bezerros?" },
    { speaker: 'you', text: "No. There are other ways. The state pays farmers for lost ____, right?", answer: "livestock", wrong: ["lifestyle", "livestocks", "stock"], pt: "Não. Há outros caminhos. O estado paga os fazendeiros pelo gado perdido, não paga?" },
    { speaker: 'them', text: "It pays late, and it doesn’t pay enough.", pt: "Paga atrasado, e não paga o suficiente." },
    { speaker: 'you', text: "Then let’s fix the payments. Wolves ____ keep elk numbers down, and that helps everyone.", answer: "naturally", wrong: ["natural", "nationally", "neutrally"], pt: "Então vamos consertar os pagamentos. Os lobos naturalmente mantêm o número de alces baixo, e isso ajuda todo mundo." },
    { speaker: 'them', text: "Hmm. And when a wolf comes near my ranch?", pt: "Hmm. E quando um lobo chegar perto do meu rancho?" },
    { speaker: 'you', text: "Call the rangers. But don’t cry ____ every time you see one far away.", answer: "wolf", wrong: ["wool", "wolves", "golf"], pt: "Chame os guardas. Mas não dê alarme falso toda vez que vir um de longe." },
    { speaker: 'them', text: "Ha! Fair enough. Better payments, good dogs, and the rangers on the phone. I can live with that.", pt: "Ha! Justo. Pagamentos melhores, bons cães e os guardas no telefone. Dá para viver com isso." },
  ],
}

const boss2: Dialogue = {
  scene: "It’s nine at night. You arrive at Clyde’s campground near the park entrance with your motorhome, but someone else is in your spot.",
  scenePt: "São nove da noite. Você chega de motorhome ao camping do Clyde, perto da entrada do parque, mas tem outra pessoa na sua vaga.",
  partner: earl,
  turns: [
    { speaker: 'them', text: "Evening! You again! The wolf fan. What can I do for you?", pt: "Boa noite! Você de novo! O fã dos lobos. Em que posso ajudar?" },
    { speaker: 'you', text: "We booked a spot at the ____ six months ago. Spot number 12.", answer: "campground", wrong: ["campsites", "playground", "background"], pt: "Reservamos uma vaga no camping seis meses atrás. Vaga número 12." },
    { speaker: 'them', text: "Number 12... Oh. That spot is taken.", pt: "Número 12... Ih. Essa vaga está ocupada." },
    { speaker: 'you', text: "Taken? We paid for it. Our spot has a full ____: water, power and sewer.", answer: "hookup", wrong: ["hiccup", "lookup", "hookups"], pt: "Ocupada? Nós pagamos por ela. A nossa vaga tem ligação completa: água, luz e esgoto." },
    { speaker: 'them', text: "Another family arrived early, and my nephew gave them your spot. Sorry.", pt: "Outra família chegou cedo, e o meu sobrinho deu a sua vaga para eles. Desculpa." },
    { speaker: 'you', text: "Sorry isn’t enough. You left us high and ____ at nine p.m.!", answer: "dry", wrong: ["try", "dye", "dried"], pt: "Desculpa não basta. Vocês nos deixaram na mão às nove da noite!" },
    { speaker: 'them', text: "I can put you in the overflow lot for tonight.", pt: "Posso pôr vocês na área extra hoje." },
    { speaker: 'you', text: "The ____ lot is a field with no hookups.", answer: "overflow", wrong: ["overflown", "overload", "overflows"], pt: "A área extra é um terreno sem ligações." },
    { speaker: 'them', text: "It’s just one night.", pt: "É só uma noite." },
    { speaker: 'you', text: "We have food in the fridge! The ____ needs water and electricity every night.", answer: "motorhome", wrong: ["motorbike", "motorhomes", "mobile"], pt: "Temos comida na geladeira! O motorhome precisa de água e eletricidade toda noite." },
    { speaker: 'them', text: "It’s July. Predictably, everything is full.", pt: "É julho. Como era de se esperar, está tudo lotado." },
    { speaker: 'you', text: "Maybe someone will cancel. Last year, we got a spot because of a ____.", answer: "cancellation", wrong: ["calculation", "consolation", "cancellations"], pt: "Talvez alguém cancele. No ano passado, conseguimos uma vaga por causa de um cancelamento." },
    { speaker: 'them', text: "Nobody cancels in July.", pt: "Ninguém cancela em julho." },
    { speaker: 'you', text: "Then it’s your problem, not mine. I booked fair and ____, six months ago.", answer: "square", wrong: ["squared", "spare", "squire"], pt: "Então o problema é seu, não meu. Reservei dentro das regras, seis meses atrás." },
    { speaker: 'them', text: "I know, I know. But what can I do?", pt: "Eu sei, eu sei. Mas o que eu posso fazer?" },
    { speaker: 'you', text: "Put yourself in my ____: three kids, a hot night and no electricity!", answer: "shoes", wrong: ["shows", "shoe", "shores"], pt: "Se coloque no meu lugar: três crianças, uma noite quente e sem eletricidade!" },
    { speaker: 'them', text: "Look, my nephew made a mistake, and I’m trying to help you.", pt: "Olha, o meu sobrinho errou, e eu estou tentando te ajudar." },
    { speaker: 'you', text: "And my deposit? Your website says the deposit is ____. So you keep my money and I get a field?", answer: "nonrefundable", wrong: ["refundable", "non-returnable", "unreasonable"], pt: "E o meu sinal? O seu site diz que o sinal não é reembolsável. Então você fica com o meu dinheiro e eu fico com um terreno?" },
    { speaker: 'them', text: "OK, OK. Tonight the overflow lot, and tomorrow morning your real spot.", pt: "Tá, tá. Hoje a área extra, e amanhã cedo a sua vaga de verdade." },
    { speaker: 'you', text: "Fine. But can you ____ the price for two nights instead of three?", answer: "prorate", wrong: ["probate", "protest", "prorated"], pt: "Tá bem. Mas pode calcular o preço proporcional a duas noites em vez de três?" },
    { speaker: 'them', text: "Prorate? Hmm... the first night is the busiest.", pt: "Proporcional? Hmm... a primeira noite é a mais concorrida." },
    { speaker: 'you', text: "____, I want my spot back tomorrow, and I don’t want to pay for a field.", answer: "Naturally", accepted: ["naturally"], wrong: ["Nationally", "Natural", "Neutrally"], pt: "É claro que eu quero a minha vaga de volta amanhã, e não quero pagar por um terreno." },
    { speaker: 'them', text: "Alright. Two nights, and the first one is free. No hard feelings?", pt: "Tá certo. Duas noites, e a primeira é de graça. Sem ressentimentos?" },
    { speaker: 'you', text: "No hard ____. See you tomorrow, Clyde.", answer: "feelings", wrong: ["fillings", "feeling", "findings"], pt: "Sem ressentimentos. Até amanhã, Clyde." },
  ],
}

export const yellowstoneBosses: Dialogue[] = [boss1, boss2]
