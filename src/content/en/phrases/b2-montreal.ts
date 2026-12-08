import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Montreal (B2): idioms and expressions, one long dialogue (a food and history walk) and the boss conversations (a
// debate about the limits of comedy and a complaint about a night at a comedy club). Original content written for
// WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const montrealPhrases: Sense[] = [
  p("Steal the show", "stiːl ðə ʃoʊ", "stiːl ðə ʃəʊ", {
    definition: "get more attention and praise than anyone else",
    definitionPt: "Receber mais atenção e elogios que todo mundo.",
    translationPt: "Roubar a cena",
    example: { text: "The acrobats always steal the ____.", answer: "show", wrong: ["shoe", "snow", "shows"], pt: "Os acrobatas sempre roubam a cena." },
    topics: ['hobbies'],
  }),
  p("Bring the house down", "brɪŋ ðə haʊs daʊn", "brɪŋ ðə haʊs daʊn", {
    definition: "make a whole audience laugh or clap a lot",
    definitionPt: "Fazer a plateia inteira rir ou aplaudir muito.",
    translationPt: "Fazer a plateia vir abaixo",
    example: { text: "Her last joke brought the house ____.", answer: "down", wrong: ["up", "dawn", "town"], pt: "A última piada dela fez a plateia vir abaixo." },
    topics: ['hobbies', 'feelings'],
  }),
  p("In stitches", "ɪn ˈstɪtʃɪz", "ɪn ˈstɪtʃɪz", {
    definition: "laughing a lot",
    definitionPt: "Rindo muito.",
    translationPt: "Morrendo de rir",
    example: { text: "The show had me in ____.", answer: "stitches", wrong: ["stitch", "switches", "itches"], pt: "O show me fez morrer de rir." },
    topics: ['feelings'],
  }),
  p("A tough crowd", "ə tʌf kraʊd", "ə tʌf kraʊd", {
    definition: "an audience that is hard to impress",
    definitionPt: "Uma plateia difícil de impressionar.",
    translationPt: "Uma plateia difícil",
    example: { text: "Nobody laughed. It was a tough ____.", answer: "crowd", wrong: ["cloud", "crow", "crowds"], pt: "Ninguém riu. Foi uma plateia difícil." },
    topics: ['people', 'hobbies'],
  }),
  p("No laughing matter", "noʊ ˈlæfɪŋ ˈmætɚ", "nəʊ ˈlɑːfɪŋ ˈmætə", {
    definition: "something serious that should not be joked about",
    definitionPt: "Algo sério com que não se deve brincar.",
    translationPt: "Coisa séria, não é brincadeira",
    example: { text: "Losing your job is no laughing ____.", answer: "matter", wrong: ["mater", "manner", "matters"], pt: "Perder o emprego não é brincadeira." },
    topics: ['communication'],
  }),
  p("Have the last laugh", "hæv ðə læst læf", "hæv ðə lɑːst lɑːf", {
    definition: "succeed in the end after people doubted you",
    definitionPt: "Vencer no final depois que duvidaram de você.",
    translationPt: "Rir por último",
    example: { text: "They mocked him, but he had the last ____.", answer: "laugh", wrong: ["love", "lap", "laughs"], pt: "Zombaram dele, mas ele riu por último." },
    topics: ['feelings'],
  }),
  p("Eat your words", "iːt jɔːr wɝːdz", "iːt jɔː wɜːdz", {
    definition: "admit that what you said was wrong",
    definitionPt: "Admitir que o que você disse estava errado.",
    translationPt: "Engolir o que disse",
    example: { text: "You said it was boring? You’ll eat your ____!", answer: "words", wrong: ["worlds", "swords", "word"], pt: "Você disse que era chato? Vai engolir o que disse!" },
    topics: ['communication'],
  }),
  p("Food for thought", "fuːd fɚ θɔːt", "fuːd fə θɔːt", {
    definition: "an idea that makes you think seriously",
    definitionPt: "Uma ideia que faz você pensar a sério.",
    translationPt: "Algo para refletir",
    example: { text: "Her speech gave us food for ____.", answer: "thought", wrong: ["though", "taught", "thoughts"], pt: "O discurso dela nos deu algo para refletir." },
    topics: ['communication'],
  }),
  p("My eyes are bigger than my stomach", "maɪ aɪz ɑːr ˈbɪɡɚ ðæn maɪ ˈstʌmək", "maɪ aɪz ɑː ˈbɪɡə ðæn maɪ ˈstʌmək", {
    definition: "I took more food than I can eat",
    definitionPt: "Peguei mais comida do que consigo comer.",
    translationPt: "Tenho o olho maior que a barriga",
    example: { text: "I ordered too much. My eyes are bigger than my ____.", answer: "stomach", wrong: ["stomachs", "storage", "statue"], pt: "Pedi demais. Tenho o olho maior que a barriga." },
    topics: ['food'],
  }),
  p("Save room for dessert", "seɪv ruːm fɚ dɪˈzɝːt", "seɪv ruːm fə dɪˈzɜːt", {
    definition: "don’t eat too much, so you can still eat the sweet part of the meal",
    definitionPt: "Não coma demais, para ainda conseguir comer a parte doce da refeição.",
    translationPt: "Guardar espaço para a sobremesa",
    example: { text: "Don’t eat all the fries; save room for ____.", answer: "dessert", wrong: ["desert", "deserts", "dancer"], pt: "Não coma todas as batatas; guarde espaço para a sobremesa." },
    topics: ['food'],
  }),
  p("A sweet tooth", "ə swiːt tuːθ", "ə swiːt tuːθ", {
    definition: "a love of sugary food",
    definitionPt: "Paixão por comida doce.",
    translationPt: "Formiguinha, gostar muito de doce",
    example: { text: "I can’t stop eating candy; I have a sweet ____.", answer: "tooth", wrong: ["truth", "teeth", "tool"], pt: "Não consigo parar de comer bala; sou formiguinha." },
    topics: ['food'],
  }),
  p("Take it with a grain of salt", "teɪk ɪt wɪð ə ɡreɪn əv sɔːlt", "teɪk ɪt wɪð ə ɡreɪn əv sɔːlt", {
    definition: "don’t believe something completely",
    definitionPt: "Não acredite totalmente em algo.",
    translationPt: "Dar um desconto, não levar ao pé da letra",
    example: { text: "Don’t believe everything he says; take it with a grain of ____.", answer: "salt", wrong: ["sand", "sault", "salts"], pt: "Não acredite em tudo o que ele diz; dê um desconto." },
    topics: ['communication'],
  }),
  p("Touch a nerve", "tʌtʃ ə nɝːv", "tʌtʃ ə nɜːv", {
    definition: "mention something that upsets someone",
    definitionPt: "Mencionar algo que deixa alguém chateado.",
    translationPt: "Tocar na ferida",
    example: { text: "Your question about the vote touched a ____.", answer: "nerve", wrong: ["nerd", "verve", "nerves"], pt: "A sua pergunta sobre a votação tocou na ferida." },
    topics: ['communication', 'feelings'],
  }),
  p("Cross the line", "krɔːs ðə laɪn", "krɒs ðə laɪn", {
    definition: "do something that is no longer acceptable",
    definitionPt: "Fazer algo que já não é aceitável.",
    translationPt: "Passar dos limites",
    example: { text: "That joke really crossed the ____.", answer: "line", wrong: ["lane", "lion", "lines"], pt: "Aquela piada passou mesmo dos limites." },
    topics: ['communication'],
  }),
  p("Laugh it off", "læf ɪt ɔːf", "lɑːf ɪt ɒf", {
    definition: "laugh about something bad to show that it does not upset you",
    definitionPt: "Rir de algo ruim para mostrar que não ficou chateado.",
    translationPt: "Levar na esportiva",
    example: { text: "It was embarrassing, but I laughed it ____.", answer: "off", wrong: ["of", "oft", "on"], pt: "Foi constrangedor, mas eu levei na esportiva." },
    topics: ['feelings'],
  }),
]

const dlg1: Sense = dialogue("montreal-food-and-history-walk", "A food and history walk", {
  cefr: 'B2',
  summaryPt: "Com um amigo que adora comer: bagels de madrugada, carne defumada, poutine, escadas em caracol, a basílica e o referendo de 1995",
  topics: ['food', 'places'],
  dialogue: {
    scene: "A friend who loves food shows you his city, from a bagel shop at dawn to a plate of poutine, with some history between bites.",
    scenePt: "Um amigo que adora comer mostra a cidade dele, de uma padaria de bagels de madrugada até um prato de poutine, com um pouco de história entre uma mordida e outra.",
    partner: { name: "Étienne, a Montreal foodie", icon: "🥯" },
    turns: [
      { speaker: 'them', text: "Six in the morning, and the bagel shop is already full! Smell that.", pt: "Seis da manhã, e a padaria de bagels já está cheia! Sente esse cheiro." },
      { speaker: 'you', text: "Amazing. Here, each ____ is boiled in honey water, right?", answer: "bagel", wrong: ["bagels", "beagle", "bugle"], pt: "Incrível. Aqui, cada bagel é cozido em água com mel, né?" },
      { speaker: 'them', text: "Yes, and then baked in a wood oven. Try one, still hot.", pt: "Sim, e depois assado num forno a lenha. Prova um, ainda quente." },
      { speaker: 'you', text: "Mmm! Montreal bagels are sweet and ____.", answer: "chewy", wrong: ["chewing", "cheery", "chewed"], pt: "Hmm! Os bagels de Montreal são doces e borrachudos." },
      { speaker: 'them', text: "Lunch is at the famous deli. Ready?", pt: "O almoço é na delicatéssen famosa. Pronto?" },
      { speaker: 'you', text: "Wow, we ate a famous ____ meat sandwich. Best lunch ever!", answer: "smoked", wrong: ["smoking", "smocked", "stoked"], pt: "Uau, comemos um sanduíche famoso de carne defumada. Melhor almoço da vida!" },
      { speaker: 'them', text: "And now, the most Quebec dish of all.", pt: "E agora, o prato mais quebequense de todos." },
      { speaker: 'you', text: "I know this one! Poutine is fries with cheese and ____.", answer: "gravy", wrong: ["gravity", "grave", "groovy"], pt: "Esse eu conheço! A poutine é batata frita com queijo e molho de carne." },
      { speaker: 'them', text: "Listen when you bite the cheese.", pt: "Escuta quando você morder o queijo." },
      { speaker: 'you', text: "Ha! Fresh cheese ____ squeak when you bite them!", answer: "curds", wrong: ["curls", "cards", "curd"], pt: "Ha! O queijo coalho fresco range quando você morde!" },
      { speaker: 'them', text: "Let’s walk it off. Look at the houses on this street.", pt: "Vamos caminhar para gastar. Olha as casas desta rua." },
      { speaker: 'you', text: "Cool! That house has a ____ staircase outside.", answer: "spiral", wrong: ["spinal", "spiraled", "spirit"], pt: "Legal! Aquela casa tem uma escada em caracol do lado de fora." },
      { speaker: 'them', text: "They’re everywhere here. Dangerous in winter! This is the Plateau.", pt: "Tem em todo lugar aqui. Perigosas no inverno! Este é o Plateau." },
      { speaker: 'you', text: "The Plateau is a ____ neighborhood full of artists, right?", answer: "bohemian", wrong: ["Bohemia", "bohemians", "botanical"], pt: "O Plateau é um bairro boêmio cheio de artistas, né?" },
      { speaker: 'them', text: "Yes. Now, the old town and the basilica. Listen, someone is playing!", pt: "Sim. Agora, a cidade velha e a basílica. Escuta, alguém está tocando!" },
      { speaker: 'you', text: "Beautiful. The ____ in the basilica has thousands of pipes!", answer: "organ", wrong: ["orphan", "organs", "oregano"], pt: "Lindo. O órgão da basílica tem milhares de tubos!" },
      { speaker: 'them', text: "You know, everything here is in French. We fight to keep it that way.", pt: "Sabe, tudo aqui é em francês. A gente luta para continuar assim." },
      { speaker: 'you', text: "I understand. Language is a big part of your ____.", answer: "identity", wrong: ["identify", "identical", "entity"], pt: "Entendo. A língua é uma grande parte da identidade de vocês." },
      { speaker: 'them', text: "In 1995, the province almost became a country.", pt: "Em 1995, a província quase virou um país." },
      { speaker: 'you', text: "I read that the 1995 ____ was decided by about one percent.", answer: "referendum", wrong: ["reference", "referee", "referendums"], pt: "Li que o referendo de 1995 foi decidido por cerca de um por cento." },
      { speaker: 'them', text: "My uncles stopped talking to each other for months.", pt: "Os meus tios ficaram meses sem se falar." },
      { speaker: 'you', text: "Wow. So the vote ____ families and friends.", answer: "polarized", wrong: ["polarize", "pollinated", "popularized"], pt: "Nossa. Então a votação dividiu famílias e amigos." },
      { speaker: 'them', text: "Yes. But on hockey nights, we all cheer for the same team.", pt: "Sim. Mas em noite de hóquei, todo mundo torce para o mesmo time." },
      { speaker: 'you', text: "I know! Hockey ____ the whole city.", answer: "unites", wrong: ["unite", "united", "unties"], pt: "Eu sei! O hóquei une a cidade inteira." },
      { speaker: 'them', text: "So, are you hungry again? There’s a great pastry shop here.", pt: "E aí, com fome de novo? Tem uma confeitaria ótima aqui." },
      { speaker: 'you', text: "No way. After the food tour, I was ____.", answer: "stuffed", wrong: ["stiffed", "stuffy", "staffed"], pt: "Nem pensar. Depois do passeio gastronômico, eu estava empanturrado." },
      { speaker: 'them', text: "Ha! You ordered two poutines at lunch!", pt: "Ha! Você pediu duas poutines no almoço!" },
      { speaker: 'you', text: "I ordered too much. My eyes are bigger than my ____.", answer: "stomach", wrong: ["stomachs", "storage", "statue"], pt: "Pedi demais. Tenho o olho maior que a barriga." },
      { speaker: 'them', text: "Then let’s go up the mountain and burn some calories!", pt: "Então vamos subir a montanha e queimar umas calorias!" },
    ],
  },
})

export const montrealDialogues: Sense[] = [dlg1]

const sylvie = { name: "Sylvie, a dona do clube de comédia", icon: "🎤" }

const boss1: Dialogue = {
  scene: "Sylvie owns a small comedy club during the city’s comedy festival. Last night, a comedian made fun of your accent, and today Sylvie wants to debate the limits of comedy.",
  scenePt: "A Sylvie é dona de um pequeno clube de comédia durante o festival de humor da cidade. Ontem à noite, um comediante zombou do seu sotaque, e hoje a Sylvie quer debater os limites do humor.",
  partner: sylvie,
  turns: [
    { speaker: 'them', text: "Welcome back! Rule number one in my club: comedy has no limits. You can joke about anything!", pt: "Bem-vindo de volta! Regra número um no meu clube: o humor não tem limites. Dá para fazer piada com tudo!" },
    { speaker: 'you', text: "Anything? Last night, the comedian ____ my accent in front of everyone.", answer: "mocked", wrong: ["mock", "masked", "knocked"], pt: "Com tudo? Ontem à noite, o comediante zombou do meu sotaque na frente de todo mundo." },
    { speaker: 'them', text: "That’s comedy! You should laugh it off.", pt: "Isso é comédia! Você devia levar na esportiva." },
    { speaker: 'you', text: "It was embarrassing, but I laughed it ____. Still, it wasn’t nice.", answer: "off", wrong: ["of", "oft", "on"], pt: "Foi constrangedor, mas eu levei na esportiva. Mesmo assim, não foi legal." },
    { speaker: 'them', text: "Tourists are so sensitive!", pt: "Turista é tão sensível!" },
    { speaker: 'you', text: "Maybe. But please, don’t ____ people who are learning a language.", answer: "mock", wrong: ["mocks", "mark", "knock"], pt: "Talvez. Mas, por favor, não debochem de quem está aprendendo uma língua." },
    { speaker: 'them', text: "Comedy is supposed to make people uncomfortable.", pt: "O humor é feito para deixar as pessoas desconfortáveis." },
    { speaker: 'you', text: "Sure. And jokes about politics ____ the audience.", answer: "polarize", wrong: ["polarized", "pollute", "popularize"], pt: "Claro. E piadas sobre política dividem a plateia." },
    { speaker: 'them', text: "Good! Half laugh, half get angry. That’s art!", pt: "Ótimo! Metade ri, metade fica brava. Isso é arte!" },
    { speaker: 'you', text: "But some topics are serious. Losing your job is no laughing ____.", answer: "matter", wrong: ["mater", "manner", "matters"], pt: "Mas alguns assuntos são sérios. Perder o emprego não é brincadeira." },
    { speaker: 'them', text: "Give me an example of a bad joke.", pt: "Me dê um exemplo de piada ruim." },
    { speaker: 'you', text: "Last week, someone joked about a woman’s body. That joke really crossed the ____.", answer: "line", wrong: ["lane", "lion", "lines"], pt: "Semana passada, alguém fez piada com o corpo de uma mulher. Aquela piada passou mesmo dos limites." },
    { speaker: 'them', text: "Hmm. OK, the audience didn’t like that one either.", pt: "Hmm. Tá, a plateia também não gostou daquela." },
    { speaker: 'you', text: "And the audience fights back. Every comedy club has a ____.", answer: "heckler", wrong: ["hacker", "heckle", "hecklers"], pt: "E a plateia revida. Todo clube de comédia tem um provocador." },
    { speaker: 'them', text: "Don’t remind me. Last night was terrible.", pt: "Nem me lembre. Ontem à noite foi terrível." },
    { speaker: 'you', text: "I saw it. A drunk man ____ the comedian all night.", answer: "heckled", wrong: ["heckle", "tackled", "hackled"], pt: "Eu vi. Um bêbado ficou provocando o comediante a noite inteira." },
    { speaker: 'them', text: "And she destroyed him with one line! Wasn’t that funny?", pt: "E ela acabou com ele numa frase só! Não foi engraçado?" },
    { speaker: 'you', text: "Very. But about my accent... She said it ____, but I was hurt.", answer: "jokingly", wrong: ["joking", "jokes", "chokingly"], pt: "Muito. Mas sobre o meu sotaque... Ela disse de brincadeira, mas eu fiquei magoado." },
    { speaker: 'them', text: "Don’t take jokes so seriously!", pt: "Não leve piada tão a sério!" },
    { speaker: 'you', text: "OK, I can take it with a grain of ____. But laughing with someone is different from laughing at them.", answer: "salt", wrong: ["sand", "sault", "salts"], pt: "Tá, posso dar um desconto. Mas rir com alguém é diferente de rir de alguém." },
    { speaker: 'them', text: "With, not at... Hmm. That’s food for thought.", pt: "Com, e não de... Hmm. Isso dá o que pensar." },
    { speaker: 'you', text: "The best comedians make everyone laugh together. That’s how you bring the house ____.", answer: "down", wrong: ["up", "dawn", "town"], pt: "Os melhores comediantes fazem todo mundo rir junto. É assim que se faz a plateia vir abaixo." },
    { speaker: 'them', text: "OK, you win. No more accent jokes tonight. And guess what? You’re on stage at ten!", pt: "Tá, você venceu. Nada de piada de sotaque hoje. E sabe o quê? Você sobe no palco às dez!" },
    { speaker: 'you', text: "Me? On stage? Fine... Then I’ll have the last ____!", answer: "laugh", wrong: ["love", "lap", "laughs"], pt: "Eu? No palco? Tá bom... Então eu é que vou rir por último!" },
  ],
}

const boss2: Dialogue = {
  scene: "You paid for a festival show at Sylvie’s club, but the night went badly. The next day, you go back to talk to her about it.",
  scenePt: "Você pagou por um show do festival no clube da Sylvie, mas a noite foi ruim. No dia seguinte, você volta para conversar com ela.",
  partner: sylvie,
  turns: [
    { speaker: 'them', text: "Hey! So, did you enjoy the show last night?", pt: "Oi! E aí, gostou do show de ontem?" },
    { speaker: 'you', text: "Honestly? I sat behind a pillar. \"Great seat,\" I said ____, looking at the pillar.", answer: "sarcastically", wrong: ["sarcastic", "sarcasm", "scholastically"], pt: "Sinceramente? Fiquei atrás de uma coluna. \"Ótimo lugar\", eu disse com ironia, olhando para a coluna." },
    { speaker: 'them', text: "It’s an old building! The pillars are charming.", pt: "É um prédio antigo! As colunas são charmosas." },
    { speaker: 'you', text: "And the first comedian ____ something and left the stage after five minutes.", answer: "mumbled", wrong: ["mumble", "rumbled", "mingled"], pt: "E o primeiro comediante murmurou alguma coisa e saiu do palco depois de cinco minutos." },
    { speaker: 'them', text: "Poor guy. It was his first show, and nobody laughed.", pt: "Coitado. Era o primeiro show dele, e ninguém riu." },
    { speaker: 'you', text: "True. Nobody laughed. It was a tough ____.", answer: "crowd", wrong: ["cloud", "crow", "crowds"], pt: "É verdade. Ninguém riu. Foi uma plateia difícil." },
    { speaker: 'them', text: "That’s live comedy. Anything can happen.", pt: "Isso é comédia ao vivo. Tudo pode acontecer." },
    { speaker: 'you', text: "And the man next to me ____ the comedian all night. Nobody stopped him.", answer: "heckled", wrong: ["heckle", "tackled", "hackled"], pt: "E o homem do meu lado ficou provocando o comediante a noite inteira. Ninguém o impediu." },
    { speaker: 'them', text: "What could we do?", pt: "O que a gente podia fazer?" },
    { speaker: 'you', text: "Your security should ask the ____ to leave. That’s their job.", answer: "heckler", wrong: ["hacker", "heckle", "hecklers"], pt: "Os seus seguranças deveriam pedir para o provocador sair. Esse é o trabalho deles." },
    { speaker: 'them', text: "OK, OK. Anything else?", pt: "Tá, tá. Mais alguma coisa?" },
    { speaker: 'you', text: "Your poster said the festival has an ____ lineup: music, magic, circus. It was only comedy.", answer: "eclectic", wrong: ["electric", "ecstatic", "eccentric"], pt: "O seu cartaz dizia que o festival tem uma programação eclética: música, mágica, circo. Foi só comédia." },
    { speaker: 'them', text: "The magician was sick! Minor detail.", pt: "O mágico ficou doente! Detalhe." },
    { speaker: 'you', text: "Look, I love this city. Fix this, and I’ll remember this trip ____.", answer: "fondly", wrong: ["fondness", "friendly", "finely"], pt: "Olha, eu adoro esta cidade. Resolva isso, e vou me lembrar desta viagem com carinho." },
    { speaker: 'them', text: "Fine. Free tickets for tomorrow: front row, no pillar. The best comedians of the festival.", pt: "Tá bom. Ingressos grátis para amanhã: primeira fila, sem coluna. Os melhores comediantes do festival." },
    { speaker: 'you', text: "If they’re good, you’ll have me in ____.", answer: "stitches", wrong: ["stitch", "switches", "itches"], pt: "Se forem bons, você vai me fazer morrer de rir." },
    { speaker: 'them', text: "They will be. You said my club was boring? You’ll see!", pt: "Vão ser. Você disse que o meu clube era chato? Você vai ver!" },
    { speaker: 'you', text: "OK. And if tomorrow is great, you can tell me: you’ll eat your ____!", answer: "words", wrong: ["worlds", "swords", "word"], pt: "Tá. E se amanhã for ótimo, você pode me dizer: vai engolir o que disse!" },
    { speaker: 'them', text: "Deal! And a free poutine before the show.", pt: "Fechado! E uma poutine grátis antes do show." },
    { speaker: 'you', text: "Thanks, but a small one. I need to save room for ____.", answer: "dessert", wrong: ["desert", "deserts", "dancer"], pt: "Obrigado, mas uma pequena. Preciso guardar espaço para a sobremesa." },
    { speaker: 'them', text: "Ah, you like sweets?", pt: "Ah, você gosta de doce?" },
    { speaker: 'you', text: "I can’t stop eating candy; I have a sweet ____.", answer: "tooth", wrong: ["truth", "teeth", "tool"], pt: "Não consigo parar de comer bala; sou formiguinha." },
    { speaker: 'them', text: "Then you’ll love our maple sugar pie. On the house!", pt: "Então você vai adorar a nossa torta de açúcar de bordo. Por conta da casa!" },
  ],
}

export const montrealBosses: Dialogue[] = [boss1, boss2]
