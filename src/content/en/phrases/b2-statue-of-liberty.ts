import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Statue of Liberty (B2): idioms and expressions, one long dialogue (the ferry to Liberty Island and Ellis Island with
// a guide) and the boss conversations (a debate about language and citizenship with an actor who plays an Ellis Island
// inspector, and a crown ticket that vanished from the system). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const libertyPhrases: Sense[] = [
  p("Land of opportunity", "lænd əv ˌɑːpərˈtuːnəti", "lænd əv ˌɒpəˈtjuːnəti", {
    definition: "a country where anyone can have a good life and succeed if they work hard",
    definitionPt: "Um país onde qualquer pessoa pode ter uma vida boa e vencer se trabalhar duro.",
    translationPt: "Terra das oportunidades",
    example: { text: "For my great-grandparents, America was the land of ____.", answer: "opportunity", wrong: ["opportunities", "opposition", "importunity"], pt: "Para os meus bisavós, os Estados Unidos eram a terra das oportunidades." },
    topics: ['places'],
  }),
  p("Start a new chapter", "stɑːrt ə nuː ˈtʃæptər", "stɑːt ə njuː ˈtʃæptə", {
    definition: "begin a new period in your life, usually after a big change",
    definitionPt: "Começar uma fase nova na vida, geralmente depois de uma grande mudança.",
    translationPt: "Começar um novo capítulo",
    example: { text: "Moving to New York, she started a new ____ in her life.", answer: "chapter", wrong: ["chapters", "charter", "captor"], pt: "Mudando para Nova York, ela começou um novo capítulo na vida." },
    topics: ['time'],
  }),
  p("Put down roots", "pʊt daʊn ruːts", "pʊt daʊn ruːts", {
    definition: "settle in a place and start to feel that it is your home",
    definitionPt: "Fixar-se num lugar e começar a sentir que ali é a sua casa.",
    translationPt: "Criar raízes",
    example: { text: "After years of moving, they finally put down ____ in Queens.", answer: "roots", wrong: ["root", "routes", "boots"], pt: "Depois de anos de mudança, eles finalmente criaram raízes no Queens." },
    topics: ['home'],
  }),
  p("Light at the end of the tunnel", "laɪt æt ði end əv ðə ˈtʌnəl", "laɪt æt ði end əv ðə ˈtʌnəl", {
    definition: "a sign that a long, difficult time is going to end soon",
    definitionPt: "Um sinal de que um período longo e difícil vai acabar logo.",
    translationPt: "Luz no fim do túnel",
    example: { text: "After two weeks at sea, the statue was the light at the end of the ____.", answer: "tunnel", wrong: ["tunnels", "funnel", "channel"], pt: "Depois de duas semanas no mar, a estátua era a luz no fim do túnel." },
    topics: ['feelings'],
  }),
  p("Rags to riches", "ræɡz tə ˈrɪtʃɪz", "ræɡz tə ˈrɪtʃɪz", {
    definition: "the story of someone who was very poor and became very rich",
    definitionPt: "A história de alguém que era muito pobre e ficou muito rico.",
    translationPt: "Da pobreza à riqueza",
    example: { text: "His life is a real rags-to-____ story.", answer: "riches", wrong: ["rich", "ridges", "witches"], pt: "A vida dele é uma verdadeira história de quem saiu da pobreza e ficou rico." },
    topics: ['money'],
  }),
  p("Pull yourself up by your bootstraps", "pʊl jɔːrˈself ʌp baɪ jɔːr ˈbuːtstræps", "pʊl jɔːˈself ʌp baɪ jɔː ˈbuːtstræps", {
    definition: "improve your situation by your own hard work, without help from others",
    definitionPt: "Melhorar a própria situação pelo seu trabalho duro, sem ajuda de ninguém.",
    translationPt: "Vencer pelo próprio esforço",
    example: { text: "Nobody helped him. He pulled himself up by his ____.", answer: "bootstraps", wrong: ["bootstrap", "bootlaces", "bookshops"], pt: "Ninguém o ajudou. Ele venceu pelo próprio esforço." },
    topics: ['work'],
  }),
  p("When in Rome, do as the Romans do", "wen ɪn roʊm duː æz ðə ˈroʊmənz duː", "wen ɪn rəʊm duː æz ðə ˈrəʊmənz duː", {
    definition: "when you are in a new place, follow the customs of the people who live there",
    definitionPt: "Num lugar novo, siga os costumes de quem mora lá.",
    translationPt: "Em Roma, como os romanos",
    example: { text: "Everyone here tips twenty percent. When in Rome, do as the ____ do.", answer: "Romans", wrong: ["Roman", "Romanians", "romance"], pt: "Todo mundo aqui dá vinte por cento de gorjeta. Em Roma, como os romanos." },
    topics: ['people'],
  }),
  p("Find your feet", "faɪnd jɔːr fiːt", "faɪnd jɔː fiːt", {
    definition: "become confident and comfortable in a new place or situation",
    definitionPt: "Ficar confiante e à vontade num lugar ou situação nova.",
    translationPt: "Se ambientar, pegar o jeito",
    example: { text: "It took me a few months to find my ____ in this city.", answer: "feet", wrong: ["foot", "feat", "seat"], pt: "Levei alguns meses para me ambientar nesta cidade." },
    topics: ['actions'],
  }),
  p("A beacon of hope", "ə ˈbiːkən əv hoʊp", "ə ˈbiːkən əv həʊp", {
    definition: "someone or something that gives people hope in a difficult time",
    definitionPt: "Alguém ou algo que dá esperança às pessoas num momento difícil.",
    translationPt: "Um farol de esperança",
    example: { text: "For millions of immigrants, the statue was a ____ of hope.", answer: "beacon", wrong: ["beacons", "bacon", "deacon"], pt: "Para milhões de imigrantes, a estátua era um farol de esperança." },
    topics: ['feelings'],
  }),
  p("Pass the torch", "pæs ðə tɔːrtʃ", "pɑːs ðə tɔːtʃ", {
    definition: "give your job, duty or knowledge to someone younger who will continue it",
    definitionPt: "Passar seu trabalho, dever ou conhecimento a alguém mais novo que vai continuá-lo.",
    translationPt: "Passar o bastão",
    example: { text: "Grandpa ran the bakery for fifty years, then passed the ____ to my mom.", answer: "torch", wrong: ["torches", "porch", "church"], pt: "O vovô tocou a padaria por cinquenta anos e depois passou o bastão para a minha mãe." },
    topics: ['work', 'family'],
  }),
  p("Keep the faith", "kiːp ðə feɪθ", "kiːp ðə feɪθ", {
    definition: "continue to believe that something good will happen",
    definitionPt: "Continuar acreditando que algo bom vai acontecer.",
    translationPt: "Não perder a fé",
    example: { text: "The visa will come. Keep the ____!", answer: "faith", wrong: ["faiths", "face", "fate"], pt: "O visto vai sair. Não perca a fé!" },
    topics: ['feelings'],
  }),
  p("Make a fresh start", "meɪk ə freʃ stɑːrt", "meɪk ə freʃ stɑːt", {
    definition: "begin again in a new way, forgetting past problems",
    definitionPt: "Recomeçar de um jeito novo, esquecendo os problemas do passado.",
    translationPt: "Recomeçar do zero",
    example: { text: "They sold everything to make a ____ start in America.", answer: "fresh", wrong: ["freshly", "flesh", "French"], pt: "Eles venderam tudo para recomeçar do zero nos Estados Unidos." },
    topics: ['actions'],
  }),
  p("The sky's the limit", "ðə skaɪz ðə ˈlɪmɪt", "ðə skaɪz ðə ˈlɪmɪt", {
    definition: "anyone can achieve anything; there is no end to what is possible",
    definitionPt: "Não há limite para o que alguém pode conseguir.",
    translationPt: "O céu é o limite",
    example: { text: "Study hard, and the sky’s the ____.", answer: "limit", wrong: ["limits", "summit", "minute"], pt: "Estude bastante, e o céu é o limite." },
    topics: ['work'],
  }),
  p("Welcome with open arms", "ˈwelkəm wɪð ˈoʊpən ɑːrmz", "ˈwelkəm wɪð ˈəʊpən ɑːmz", {
    definition: "receive someone in a very warm, friendly way",
    definitionPt: "Receber alguém de um jeito muito caloroso e amigável.",
    translationPt: "Receber de braços abertos",
    example: { text: "The neighbors welcomed us with open ____.", answer: "arms", wrong: ["arm", "alms", "harms"], pt: "Os vizinhos nos receberam de braços abertos." },
    topics: ['people'],
  }),
  p("Strike it rich", "straɪk ɪt rɪtʃ", "straɪk ɪt rɪtʃ", {
    definition: "suddenly make a lot of money, often by luck",
    definitionPt: "Ficar rico de repente.",
    translationPt: "Ficar rico de repente, tirar a sorte grande",
    example: { text: "Many came hoping to strike it ____, but most just found hard work.", answer: "rich", wrong: ["riches", "ridge", "reach"], pt: "Muitos vieram esperando ficar ricos de repente, mas a maioria só encontrou trabalho duro." },
    topics: ['money'],
  }),
]

const dlg1: Sense = dialogue("statue-of-liberty-ferry-and-ellis-island", "The ferry to Liberty Island and Ellis Island", {
  cefr: 'B2',
  summaryPt: "Com uma guia no ferry: o pedestal e a coroa, o cobre que ficou verde, a tocha, a tábua e o poema, e em Ellis Island o porão do navio, o inspetor, a quarentena, a lista de passageiros e a cidadania",
  topics: ['places', 'people'],
  dialogue: {
    scene: "A guide takes your group on the ferry to Liberty Island and then to Ellis Island, where millions of immigrants arrived in America.",
    scenePt: "Uma guia leva o seu grupo no ferry até a Ilha da Liberdade e depois até Ellis Island, onde milhões de imigrantes chegaram aos Estados Unidos.",
    partner: { name: "Rosa, a guide at Liberty Island", icon: "🗽" },
    turns: [
      { speaker: 'them', text: "Good morning, everyone! The ferry leaves in five minutes. Look, there she is!", pt: "Bom dia, pessoal! O ferry sai em cinco minutos. Olha, lá está ela!" },
      { speaker: 'you', text: "She’s huge! Did France pay for everything?", pt: "Ela é enorme! A França pagou por tudo?", wrong: ["She’s huge! Did France paid for everything?", "She’s huge! France did pay for all thing?", "She’s huge! Did France pay for every things?"] },
      { speaker: 'them', text: "Not everything. The statue was a gift, but the base was not.", pt: "Não tudo. A estátua foi um presente, mas a base, não." },
      { speaker: 'you', text: "Right, I read that Americans paid for the ____, and France paid for the statue.", answer: "pedestal", wrong: ["pedestals", "pedal", "petal"], pt: "Isso, li que os americanos pagaram o pedestal, e a França pagou a estátua." },
      { speaker: 'them', text: "Exactly. And why is she green? Any ideas?", pt: "Exatamente. E por que ela é verde? Alguma ideia?" },
      { speaker: 'you', text: "I know this one! The statue’s skin is made of thin ____.", answer: "copper", wrong: ["coppers", "copier", "chopper"], pt: "Essa eu sei! A pele da estátua é feita de cobre fino." },
      { speaker: 'them', text: "Very good. And what happened to the copper?", pt: "Muito bem. E o que aconteceu com o cobre?" },
      { speaker: 'you', text: "The air and the rain changed it. The copper ____ and turned green.", answer: "oxidized", accepted: ["oxidised"], wrong: ["oxidize", "oxygen", "organized"], pt: "O ar e a chuva mudaram o cobre. O cobre oxidou e ficou verde." },
      { speaker: 'them', text: "That’s right. And the green layer is good news, not bad.", pt: "Isso mesmo. E a camada verde é uma notícia boa, não ruim." },
      { speaker: 'you', text: "Because the green color is a ____ that protects the copper, right?", answer: "patina", wrong: ["patinas", "platina", "pattern"], pt: "Porque a cor verde é uma pátina que protege o cobre, né?" },
      { speaker: 'them', text: "You studied! Now, look up. What is she holding in her right hand?", pt: "Você estudou! Agora, olhe para cima. O que ela está segurando na mão direita?" },
      { speaker: 'you', text: "The torch. The torch ____ freedom lighting the way.", answer: "symbolizes", accepted: ["symbolises"], wrong: ["symbolize", "symbols", "sympathizes"], pt: "A tocha. A tocha simboliza a liberdade iluminando o caminho." },
      { speaker: 'them', text: "Beautiful. And in her left hand?", pt: "Lindo. E na mão esquerda?" },
      { speaker: 'you', text: "In her left hand, the statue holds a ____ with a date.", answer: "tablet", wrong: ["tablets", "table", "tabloid"], pt: "Na mão esquerda, a estátua segura uma tábua com uma data." },
      { speaker: 'them', text: "July 4, 1776. Now, who wants to go up to the crown?", pt: "4 de julho de 1776. Agora, quem quer subir até a coroa?" },
      { speaker: 'you', text: "Me! We’ll ____ get tickets for the crown. They sell out fast.", answer: "hopefully", wrong: ["hopeful", "helpfully", "happily"], pt: "Eu! Tomara que a gente consiga ingressos para a coroa. Eles esgotam rápido." },
      { speaker: 'them', text: "Good luck! Now, let’s take the ferry to Ellis Island. Twelve million people came through here.", pt: "Boa sorte! Agora, vamos pegar o ferry para Ellis Island. Doze milhões de pessoas passaram por aqui." },
      { speaker: 'you', text: "Wow. Ellis Island was the ____ to America for millions.", answer: "gateway", wrong: ["gateways", "getaway", "gangway"], pt: "Uau. Ellis Island era a porta de entrada para os Estados Unidos para milhões." },
      { speaker: 'them', text: "Yes. And most of them didn’t travel in nice cabins.", pt: "Sim. E a maioria não viajou em cabines bonitas." },
      { speaker: 'you', text: "I know. Most immigrants traveled in ____, under the deck.", answer: "steerage", wrong: ["storage", "steering", "stowage"], pt: "Eu sei. A maioria dos imigrantes viajou no porão, embaixo do convés." },
      { speaker: 'them', text: "Then they came into this Great Hall and stood in long lines.", pt: "Depois eles entravam neste Grande Salão e ficavam em filas longas." },
      { speaker: 'you', text: "And an ____ asked each immigrant twenty-nine questions, right?", answer: "inspector", wrong: ["inspectors", "inspection", "instructor"], pt: "E um inspetor fazia vinte e nove perguntas a cada imigrante, né?" },
      { speaker: 'them', text: "Right. Name, job, money, family. And doctors checked everyone’s eyes.", pt: "Isso. Nome, profissão, dinheiro, família. E médicos examinavam os olhos de todo mundo." },
      { speaker: 'you', text: "And sick passengers stayed in ____ at the island hospital.", answer: "quarantine", wrong: ["quarantines", "quarter", "guarantee"], pt: "E os passageiros doentes ficavam de quarentena no hospital da ilha." },
      { speaker: 'them', text: "Sometimes for weeks. Here are the old ship records, if you want to search.", pt: "Às vezes por semanas. Aqui estão os registros antigos dos navios, se quiser pesquisar." },
      { speaker: 'you', text: "Look! We found my great-grandfather’s name on the ship’s ____!", answer: "manifest", wrong: ["manifests", "manifesto", "manuscript"], pt: "Olha! Achamos o nome do meu bisavô na lista de passageiros do navio!" },
      { speaker: 'them', text: "How wonderful! And what happened to him after Ellis Island?", pt: "Que maravilha! E o que aconteceu com ele depois de Ellis Island?" },
      { speaker: 'you', text: "He arrived ____ and became a famous chef.", answer: "penniless", wrong: ["pennies", "pointless", "priceless"], pt: "Ele chegou sem um tostão e virou um chef famoso." },
      { speaker: 'them', text: "That’s a true American story. And your family stayed here?", pt: "Essa é uma história americana de verdade. E a sua família ficou aqui?" },
      { speaker: 'you', text: "Some did. My grandfather was ____ in 1952.", answer: "naturalized", accepted: ["naturalised"], wrong: ["naturalize", "neutralized", "normalized"], pt: "Alguns ficaram. O meu avô se naturalizou em 1952." },
    ],
  },
})

export const libertyDialogues: Sense[] = [dlg1]

const walsh = { name: "Inspetor Walsh, o ator de Ellis Island", icon: "📋" }

const boss1: Dialogue = {
  scene: "At Ellis Island, an actor dressed as an old immigration inspector plays a game with visitors. Today, Walsh stays in character and says newcomers should speak perfect English before they get citizenship. You disagree.",
  scenePt: "Em Ellis Island, um ator vestido de inspetor de imigração antigo faz um jogo com os visitantes. Hoje, o Walsh não sai do personagem e diz que os recém-chegados deveriam falar inglês perfeito antes de ganhar a cidadania. Você discorda.",
  partner: walsh,
  turns: [
    { speaker: 'them', text: "Next! Name, country, and say something in English. Perfect English, or back on the boat!", pt: "Próximo! Nome, país, e diga alguma coisa em inglês. Inglês perfeito, ou volta para o barco!" },
    { speaker: 'you', text: "Perfect English? Most people who came here didn’t speak any English at all.", pt: "Inglês perfeito? A maioria das pessoas que veio para cá não falava nada de inglês.", wrong: ["Perfect English? Most of people who came here didn’t spoke any English at all.", "Perfect English? Most people who came here doesn’t speak any English at all.", "Perfect English? The most people who came here didn’t speak nothing of English."] },
    { speaker: 'them', text: "That was a mistake! How can you be a citizen if you can’t talk to your neighbors?", pt: "Isso foi um erro! Como alguém pode ser cidadão se não consegue falar com os vizinhos?" },
    { speaker: 'you', text: "Language comes with time. She got her ____ after a test and an interview, and she learned English for it.", answer: "citizenship", wrong: ["citizen", "censorship", "citizenry"], pt: "A língua vem com o tempo. Ela ganhou a cidadania depois de uma prova e de uma entrevista, e aprendeu inglês para isso." },
    { speaker: 'them', text: "Hmph. But many people never learn. They live in their little neighborhoods forever.", pt: "Hum. Mas muita gente nunca aprende. Eles vivem nos seus bairrinhos para sempre." },
    { speaker: 'you', text: "Their kids learn, though. My great-grandmother ____ never to go hungry again, and her children went to college.", answer: "vowed", wrong: ["vow", "voted", "bowed"], pt: "Mas os filhos deles aprendem. A minha bisavó jurou nunca mais passar fome, e os filhos dela fizeram faculdade." },
    { speaker: 'them', text: "Children are different. I’m talking about the adults.", pt: "Criança é diferente. Estou falando dos adultos." },
    { speaker: 'you', text: "Adults work twelve hours a day. They started ____, washing dishes in restaurants.", answer: "humbly", wrong: ["humble", "humbled", "hungrily"], pt: "Os adultos trabalham doze horas por dia. Eles começaram com humildade, lavando pratos em restaurantes." },
    { speaker: 'them', text: "And without English, they stay washing dishes forever!", pt: "E sem inglês, ficam lavando prato para sempre!" },
    { speaker: 'you', text: "Not always. And speaking other languages is useful. Even this island needed ____ interpreters.", answer: "multilingual", wrong: ["multiple", "multicultural", "bilingually"], pt: "Nem sempre. E falar outras línguas é útil. Até esta ilha precisava de intérpretes que falassem várias línguas." },
    { speaker: 'them', text: "Interpreters, yes. Fine. But a country needs one language!", pt: "Intérpretes, sim. Tudo bem. Mas um país precisa de uma língua só!" },
    { speaker: 'you', text: "New York has two hundred languages, and it works. More than a third of New Yorkers are ____.", answer: "foreign-born", wrong: ["foreign-borne", "foreigners", "first-born"], pt: "Nova York tem duzentas línguas, e funciona. Mais de um terço dos nova-iorquinos nasceu em outro país." },
    { speaker: 'them', text: "A third? Really?", pt: "Um terço? Sério?" },
    { speaker: 'you', text: "Really. And almost half of Americans can trace their ____ to Ellis Island. Maybe you too!", answer: "ancestry", wrong: ["ancestor", "anxiety", "ancestral"], pt: "Sério. E quase metade dos americanos tem antepassados que passaram por Ellis Island. Talvez você também!" },
    { speaker: 'them', text: "Ha! My grandfather came from Ireland with one suitcase. He spoke Gaelic.", pt: "Ha! O meu avô veio da Irlanda com uma mala. Ele falava gaélico." },
    { speaker: 'you', text: "See? Many Irish ____ left during the famine, and they built this city.", answer: "emigrants", wrong: ["emigrant", "emigrates", "eminents"], pt: "Viu? Muitos emigrantes irlandeses saíram durante a fome, e eles construíram esta cidade." },
    { speaker: 'them', text: "They did. With their hands, not with perfect English.", pt: "Construíram. Com as mãos, não com inglês perfeito." },
    { speaker: 'you', text: "Exactly. People shouldn’t need perfect English to belong. They need time, classes and a fair chance.", pt: "Exatamente. As pessoas não deveriam precisar de inglês perfeito para pertencer. Precisam de tempo, aulas e uma chance justa.", wrong: ["Exactly. People shouldn’t to need perfect English to belong. They need time, classes and a fair chance.", "Exactly. People don’t should need perfect English for belong. They need time, classes and a chance fair.", "Exactly. People shouldn’t need a perfect English to belonging. They need the time, classes and a fair chance."] },
    { speaker: 'them', text: "Hmm. You argue well. For an immigrant.", pt: "Hum. Você argumenta bem. Para um imigrante." },
    { speaker: 'you', text: "Thank you. Hopefully, someday everyone will welcome newcomers with open ____.", answer: "arms", wrong: ["arm", "alms", "harms"], pt: "Obrigado. Tomara que, um dia, todo mundo receba os recém-chegados de braços abertos." },
    { speaker: 'them', text: "Ha! Stamp! You may enter America. Welcome!", pt: "Ha! Carimbo! Pode entrar nos Estados Unidos. Bem-vindo!" },
  ],
}

const boss2: Dialogue = {
  scene: "You booked tickets to the crown months ago, but at the entrance, Walsh, now working at the ticket desk, can’t find your name in the system. You need to solve it before the last group goes up.",
  scenePt: "Você reservou ingressos para a coroa meses atrás, mas na entrada o Walsh, agora trabalhando no balcão de ingressos, não acha o seu nome no sistema. Você precisa resolver antes que o último grupo suba.",
  partner: walsh,
  turns: [
    { speaker: 'them', text: "You again! Crown tickets? Let me check… Sorry, your name isn’t here.", pt: "Você de novo! Ingressos para a coroa? Deixa eu ver… Desculpe, o seu nome não está aqui." },
    { speaker: 'you', text: "It must be there. I booked three months ago and paid online.", pt: "Tem que estar. Reservei três meses atrás e paguei pela internet.", wrong: ["It must be there. I booked since three months and paid online.", "It must to be there. I booked three months ago and payed online.", "It must be there. I have booked three months ago and paid online."] },
    { speaker: 'them', text: "The computer says no. You can visit the pedestal instead.", pt: "O computador diz que não. Você pode visitar o pedestal no lugar." },
    { speaker: 'you', text: "The pedestal is nice. There’s a small museum inside the ____. But I came for the crown!", answer: "pedestal", wrong: ["pedestals", "pedal", "petal"], pt: "O pedestal é bonito. Tem um pequeno museu dentro do pedestal. Mas eu vim pela coroa!" },
    { speaker: 'them', text: "Many people come for the crown. Only a few go up each day.", pt: "Muita gente vem pela coroa. Só alguns sobem por dia." },
    { speaker: 'you', text: "I know. The ____ has twenty-five windows, and I dreamed about it for years.", answer: "crown", wrong: ["crowns", "clown", "crowd"], pt: "Eu sei. A coroa tem vinte e cinco janelas, e eu sonhei com isso por anos." },
    { speaker: 'them', text: "I understand, but I need a confirmation number.", pt: "Eu entendo, mas preciso de um número de confirmação." },
    { speaker: 'you', text: "Here’s the email. The ticket system here is very ____.", answer: "bureaucratic", wrong: ["bureaucrat", "democratic", "aristocratic"], pt: "Aqui está o e-mail. O sistema de ingressos daqui é muito burocrático." },
    { speaker: 'them', text: "Hmm. The number is right, but the date is wrong. It says tomorrow.", pt: "Hum. O número está certo, mas a data está errada. Está escrito amanhã." },
    { speaker: 'you', text: "Tomorrow? We leave tonight. Please ____ me: why is the date wrong?", answer: "enlighten", wrong: ["enliven", "lighten", "enlist"], pt: "Amanhã? A gente vai embora hoje à noite. Por favor, me explique: por que a data está errada?" },
    { speaker: 'them', text: "The system changes dates sometimes. Only my manager can change it, and she’s on the other island.", pt: "Só a minha gerente pode mudar, e ela está na outra ilha." },
    { speaker: 'you', text: "Can you call her? I’ll wait. I’m ____ that we’ll find a solution.", answer: "hopeful", wrong: ["hopefully", "helpful", "hopeless"], pt: "Você pode ligar para ela? Eu espero. Tenho esperança de que a gente vai achar uma solução." },
    { speaker: 'them', text: "OK, OK. Ringing… She says maybe. If someone cancels.", pt: "Tá, tá. Chamando… Ela diz que talvez. Se alguém cancelar." },
    { speaker: 'you', text: "I’ll keep the ____. Somebody always cancels.", answer: "faith", wrong: ["faiths", "face", "fate"], pt: "Não vou perder a fé. Sempre tem alguém que cancela." },
    { speaker: 'them', text: "You’re lucky. A family of four just canceled. But the last group goes up in two minutes.", pt: "Você tem sorte. Uma família de quatro acabou de cancelar. Mas o último grupo sobe em dois minutos." },
    { speaker: 'you', text: "I’ll run! Thank you! I’ll be like my grandmother: she still talks ____ about her first teacher here.", answer: "gratefully", wrong: ["grateful", "gracefully", "greatly"], pt: "Vou correr! Obrigado! Vou ser como a minha avó: ela ainda fala com gratidão da primeira professora que teve aqui." },
    { speaker: 'them', text: "Go, go! And don’t forget: 162 steps, no elevator.", pt: "Vai, vai! E não esqueça: 162 degraus, sem elevador." },
    { speaker: 'you', text: "No problem. I’ll tell everybody: we climbed 162 steps to the ____!", answer: "crown", wrong: ["crowns", "clown", "crowd"], pt: "Sem problema. Vou contar para todo mundo: subimos 162 degraus até a coroa!" },
    { speaker: 'them', text: "Ha! And after all those steps, you’ll be very tired.", pt: "Ha! E depois de todos esses degraus, você vai estar muito cansado." },
    { speaker: 'you', text: "Tired, but happy. Tomorrow I’ll write: we reached the crown and smiled ____!", answer: "triumphantly", wrong: ["triumphant", "tremendously", "triumphs"], pt: "Cansado, mas feliz. Amanhã vou escrever: chegamos à coroa e sorrimos, triunfantes!" },
    { speaker: 'them', text: "Ha! Enjoy the view, my friend. You earned it.", pt: "Ha! Aproveite a vista, meu amigo. Você mereceu." },
  ],
}

export const libertyBosses: Dialogue[] = [boss1, boss2]
