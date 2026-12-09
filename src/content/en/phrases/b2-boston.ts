import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Boston (B2): idioms and expressions, one long dialogue (the Freedom Trail and a university campus with a student)
// and the boss conversations (a debate about whether university is worth the cost and a complaint about a rented
// room). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const bostonPhrases: Sense[] = [
  p("An ivory tower", "ən ˈaɪvəri ˈtaʊɚ", "ən ˈaɪvəri ˈtaʊə", {
    definition: "a place, often a university, where people live far from the problems of real life",
    definitionPt: "Lugar, muitas vezes a universidade, onde as pessoas vivem longe dos problemas da vida real.",
    translationPt: "Uma torre de marfim",
    example: { text: "Professors in their ivory ____ don’t know what jobs need.", answer: "tower", wrong: ["towel", "power", "towers"], pt: "Professores na torre de marfim não sabem do que os empregos precisam." },
    topics: ['work', 'places'],
  }),
  p("Hit the books", "hɪt ðə bʊks", "hɪt ðə bʊks", {
    definition: "start studying hard",
    definitionPt: "Começar a estudar sério.",
    translationPt: "Cair nos livros",
    example: { text: "Exams are next week, so I need to hit the ____.", answer: "books", wrong: ["book", "boots", "brooks"], pt: "As provas são semana que vem, então preciso cair nos livros." },
    topics: ['work'],
  }),
  p("Pass with flying colors", "pæs wɪð ˈflaɪɪŋ ˈkʌlɚz", "pɑːs wɪð ˈflaɪɪŋ ˈkʌləz", {
    definition: "succeed in a test very easily and with a high score",
    definitionPt: "Passar numa prova com facilidade e nota alta.",
    translationPt: "Passar com louvor",
    example: { text: "She passed the exam with flying ____.", answer: "colors", accepted: ["colours"], wrong: ["collars", "color", "callers"], pt: "Ela passou na prova com louvor." },
    topics: ['work'],
  }),
  p("Burn the midnight oil", "bɝːn ðə ˈmɪdnaɪt ɔɪl", "bɜːn ðə ˈmɪdnaɪt ɔɪl", {
    definition: "work or study until very late at night",
    definitionPt: "Trabalhar ou estudar até tarde da noite.",
    translationPt: "Virar a noite trabalhando ou estudando",
    example: { text: "Before finals, everyone burns the midnight ____.", answer: "oil", wrong: ["oils", "owl", "all"], pt: "Antes das provas finais, todo mundo vira a noite estudando." },
    topics: ['work', 'time'],
  }),
  p("Learn by heart", "lɝːn baɪ hɑːrt", "lɜːn baɪ hɑːt", {
    definition: "memorize something so you can say it without reading",
    definitionPt: "Decorar algo para conseguir dizer sem ler.",
    translationPt: "Decorar, saber de cor",
    example: { text: "Kids here learn the famous speech by ____.", answer: "heart", wrong: ["hard", "head", "hearts"], pt: "As crianças daqui decoram o discurso famoso." },
    topics: ['work'],
  }),
  p("The school of hard knocks", "ðə skuːl əv hɑːrd nɑːks", "ðə skuːl əv hɑːd nɒks", {
    definition: "learning from difficult experiences in life instead of in a classroom",
    definitionPt: "Aprender com experiências difíceis da vida, e não numa sala de aula.",
    translationPt: "A escola da vida",
    example: { text: "My father never went to college; he learned in the school of hard ____.", answer: "knocks", wrong: ["knots", "rocks", "knock"], pt: "O meu pai nunca fez faculdade; aprendeu na escola da vida." },
    topics: ['work', 'people'],
  }),
  p("A know-it-all", "ə ˈnoʊ ɪt ɔːl", "ə ˈnəʊ ɪt ɔːl", {
    definition: "a person who acts as if they know everything",
    definitionPt: "Pessoa que age como se soubesse tudo.",
    translationPt: "Um sabichão, um sabe-tudo",
    example: { text: "Nobody likes a know-it-____.", answer: "all", wrong: ["ill", "awe", "tall"], pt: "Ninguém gosta de um sabe-tudo." },
    topics: ['people'],
  }),
  p("Hit the wall", "hɪt ðə wɔːl", "hɪt ðə wɔːl", {
    definition: "suddenly have no more energy to continue",
    definitionPt: "De repente ficar sem energia para continuar.",
    translationPt: "Bater no limite, não aguentar mais",
    example: { text: "At kilometer 30 of the marathon, I hit the ____.", answer: "wall", wrong: ["well", "walls", "war"], pt: "No quilômetro 30 da maratona, eu bati no limite." },
    topics: ['sports', 'health'],
  }),
  p("Take a stand", "teɪk ə stænd", "teɪk ə stænd", {
    definition: "say clearly what you think about something and defend it",
    definitionPt: "Dizer claramente o que você pensa sobre algo e defender isso.",
    translationPt: "Tomar uma posição",
    example: { text: "The colonists decided to take a ____ against the tax.", answer: "stand", wrong: ["stance", "seat", "stands"], pt: "Os colonos decidiram tomar uma posição contra o imposto." },
    topics: ['communication'],
  }),
  p("A storm in a teacup", "ə stɔːrm ɪn ə ˈtiːkʌp", "ə stɔːm ɪn ə ˈtiːkʌp", {
    definition: "a lot of anger or worry about something small",
    definitionPt: "Muita raiva ou preocupação por algo pequeno.",
    translationPt: "Uma tempestade em copo d’água",
    example: { text: "The fight about the dishes was a storm in a ____.", answer: "teacup", wrong: ["teapot", "cupcake", "teacups"], pt: "A briga por causa da louça foi uma tempestade em copo d’água." },
    topics: ['feelings'],
  }),
  p("Learn the hard way", "lɝːn ðə hɑːrd weɪ", "lɜːn ðə hɑːd weɪ", {
    definition: "understand something by making a painful mistake",
    definitionPt: "Entender algo cometendo um erro doloroso.",
    translationPt: "Aprender na marra",
    example: { text: "I didn’t read the contract, and I learned the hard ____.", answer: "way", wrong: ["day", "ways", "weigh"], pt: "Não li o contrato e aprendi na marra." },
    topics: ['feelings'],
  }),
  p("Make the grade", "meɪk ðə ɡreɪd", "meɪk ðə ɡreɪd", {
    definition: "be good enough to succeed",
    definitionPt: "Ser bom o bastante para dar certo.",
    translationPt: "Estar à altura",
    example: { text: "Only a few applicants make the ____.", answer: "grade", wrong: ["grand", "grace", "grades"], pt: "Só alguns candidatos estão à altura." },
    topics: ['work'],
  }),
  p("Hit the ground running", "hɪt ðə ɡraʊnd ˈrʌnɪŋ", "hɪt ðə ɡraʊnd ˈrʌnɪŋ", {
    definition: "start something new with a lot of energy and success from the first day",
    definitionPt: "Começar algo novo com muita energia e sucesso desde o primeiro dia.",
    translationPt: "Começar com tudo",
    example: { text: "She started the job and hit the ground ____.", answer: "running", wrong: ["run", "raining", "ran"], pt: "Ela começou no emprego já com tudo." },
    topics: ['work'],
  }),
  p("A tall order", "ə tɔːl ˈɔːrdɚ", "ə tɔːl ˈɔːdə", {
    definition: "something very difficult to do",
    definitionPt: "Algo muito difícil de fazer.",
    translationPt: "Uma missão difícil",
    example: { text: "Four exams in two days? That’s a tall ____.", answer: "order", wrong: ["border", "orders", "older"], pt: "Quatro provas em dois dias? É uma missão difícil." },
    topics: ['work'],
  }),
  p("Rule of thumb", "ruːl əv θʌm", "ruːl əv θʌm", {
    definition: "a simple, practical way of doing or judging something, based on experience",
    definitionPt: "Jeito simples e prático de fazer ou avaliar algo, com base na experiência.",
    translationPt: "Regra prática",
    example: { text: "As a rule of ____, study one hour for every hour of class.", answer: "thumb", wrong: ["thump", "thumbs", "tongue"], pt: "Como regra prática, estude uma hora para cada hora de aula." },
    topics: ['communication'],
  }),
]

const dlg1: Sense = dialogue("boston-freedom-trail-and-campus", "The Freedom Trail and the campus", {
  cefr: 'B2',
  summaryPt: "Com uma estudante que faz passeios: a linha vermelha da Trilha da Liberdade, a Festa do Chá de 1773, a maratona, o campus, mensalidades e provas",
  topics: ['places', 'work'],
  dialogue: {
    scene: "A university student who gives tours on weekends walks with you along the Freedom Trail and then across the river to her campus.",
    scenePt: "Uma universitária que guia passeios nos fins de semana caminha com você pela Trilha da Liberdade e depois atravessa o rio até o campus dela.",
    partner: { name: "Maya, a student and tour guide", icon: "📚" },
    turns: [
      { speaker: 'them', text: "Welcome to the Freedom Trail! Just follow the red line on the ground.", pt: "Bem-vindo à Trilha da Liberdade! É só seguir a linha vermelha no chão." },
      { speaker: 'you', text: "So the red line on the street connects places of ____.", answer: "liberty", wrong: ["library", "liberties", "loyalty"], pt: "Então a linha vermelha na rua liga lugares da liberdade." },
      { speaker: 'them', text: "Exactly. Our first story is about tea. In 1773, the harbor became a teapot!", pt: "Exatamente. A primeira história é sobre chá. Em 1773, o porto virou um bule!" },
      { speaker: 'you', text: "I know this one! Angry ____ threw the tea into the harbor.", answer: "colonists", wrong: ["colonist", "columnists", "colonies"], pt: "Essa eu conheço! Colonos furiosos jogaram o chá no porto." },
      { speaker: 'them', text: "Right. Why were they so angry?", pt: "Isso. Por que eles estavam tão bravos?" },
      { speaker: 'you', text: "Because Britain ____ the colonists’ tea, paper and sugar.", answer: "taxed", wrong: ["taxes", "texted", "taxied"], pt: "Porque a Grã-Bretanha cobrava imposto do chá, do papel e do açúcar dos colonos." },
      { speaker: 'them', text: "And they couldn’t vote in the British parliament.", pt: "E eles não podiam votar no parlamento britânico." },
      { speaker: 'you', text: "No wonder the colonists called the new taxes ____.", answer: "tyranny", wrong: ["tyrant", "tiramisu", "tyrannies"], pt: "Não é à toa que os colonos chamaram os impostos novos de tirania." },
      { speaker: 'them', text: "This church is famous too. Two lanterns were hung in the tower as a signal.", pt: "Esta igreja também é famosa. Duas lanternas foram penduradas na torre como sinal." },
      { speaker: 'you', text: "And then a ____ rode at midnight to warn the towns, right?", answer: "patriot", wrong: ["patriots", "patrol", "pilot"], pt: "E aí um patriota cavalgou à meia-noite para avisar as cidades, né?" },
      { speaker: 'them', text: "You know your history! Kids here learn that poem by heart.", pt: "Você sabe história! As crianças daqui decoram esse poema." },
      { speaker: 'you', text: "Just like kids here learn the famous speech by ____.", answer: "heart", wrong: ["hard", "head", "hearts"], pt: "Assim como as crianças daqui decoram o discurso famoso." },
      { speaker: 'them', text: "Now, across the river to my campus. In April, this street is full of runners.", pt: "Agora, atravessando o rio até o meu campus. Em abril, esta rua fica cheia de corredores." },
      { speaker: 'you', text: "Yes! The city’s ____ is the oldest in the world.", answer: "marathon", wrong: ["marathons", "Marathi", "mattress"], pt: "Sim! A maratona da cidade é a mais antiga do mundo." },
      { speaker: 'them', text: "I ran it last year. At kilometer 30, I wanted to die.", pt: "Eu corri no ano passado. No quilômetro 30, eu queria morrer." },
      { speaker: 'you', text: "I understand. At kilometer 30 of the marathon, I’d hit the ____ too.", answer: "wall", wrong: ["well", "walls", "war"], pt: "Entendo. No quilômetro 30 da maratona, eu também bateria no limite." },
      { speaker: 'them', text: "Here we are. Red brick, old trees, and very tired students.", pt: "Chegamos. Tijolo vermelho, árvores antigas e estudantes muito cansados." },
      { speaker: 'you', text: "It’s beautiful. It’s one of the most ____ universities in the world.", answer: "prestigious", wrong: ["prestige", "precious", "presidential"], pt: "É lindo. É uma das universidades de maior prestígio do mundo." },
      { speaker: 'them', text: "And one of the most expensive. Guess how much a year costs.", pt: "E uma das mais caras. Adivinha quanto custa um ano." },
      { speaker: 'you', text: "I read that ____ at a private university costs more than a house.", answer: "tuition", wrong: ["intuition", "tution", "tuitions"], pt: "Li que a anuidade de uma universidade particular custa mais que uma casa." },
      { speaker: 'them', text: "Almost! Luckily, I don’t pay it.", pt: "Quase! Por sorte, eu não pago." },
      { speaker: 'you', text: "Wow! So you got a full ____ to study here?", answer: "scholarship", wrong: ["scholar", "scholarships", "sponsorship"], pt: "Uau! Então você ganhou uma bolsa integral para estudar aqui?" },
      { speaker: 'them', text: "Yes. But I have to keep my grades high. Exams are next week.", pt: "Sim. Mas preciso manter as notas altas. As provas são semana que vem." },
      { speaker: 'you', text: "Look at the library. The students are ____ in the library already.", answer: "cramming", wrong: ["crammed", "cramping", "clamming"], pt: "Olha a biblioteca. Os alunos já estão estudando às pressas na biblioteca." },
      { speaker: 'them', text: "And I should be there too! Thanks for the walk.", pt: "E eu também devia estar lá! Obrigada pelo passeio." },
      { speaker: 'you', text: "Thank you! Exams are next week, so you need to hit the ____. Good luck!", answer: "books", wrong: ["book", "boots", "brooks"], pt: "Obrigado a você! As provas são semana que vem, então você precisa cair nos livros. Boa sorte!" },
    ],
  },
})

export const bostonDialogues: Sense[] = [dlg1]

const bradford = { name: "Professor Bradford, o professor aposentado", icon: "🧑‍🏫" }

const boss1: Dialogue = {
  scene: "Professor Bradford taught at a famous university for forty years. He believes everyone must go to a top university, and he wants to debate it with you over coffee.",
  scenePt: "O Professor Bradford deu aula numa universidade famosa por quarenta anos. Ele acha que todo mundo precisa fazer uma universidade de ponta e quer debater isso com você num café.",
  partner: bradford,
  turns: [
    { speaker: 'them', text: "Young traveler! Tell me, where did you study? A good university, I hope.", pt: "Jovem viajante! Me diga, onde você estudou? Numa boa universidade, espero." },
    { speaker: 'you', text: "Not a famous one. And I ask myself: is a university degree still ____?", answer: "worthwhile", wrong: ["worthy", "worthless", "meanwhile"], pt: "Não numa famosa. E eu me pergunto: um diploma universitário ainda vale a pena?" },
    { speaker: 'them', text: "Nonsense! A degree from a top school opens every door.", pt: "Bobagem! Um diploma de uma escola de ponta abre todas as portas." },
    { speaker: 'you', text: "Maybe. But many students finish college with a huge ____.", answer: "debt", wrong: ["debit", "dept", "doubt"], pt: "Talvez. Mas muitos estudantes terminam a faculdade com uma dívida enorme." },
    { speaker: 'them', text: "It’s an investment! You pay it back with a good salary.", pt: "É um investimento! Você paga de volta com um bom salário." },
    { speaker: 'you', text: "My friend took out a ____ to pay for college. He still pays it at forty.", answer: "loan", wrong: ["lawn", "loans", "lane"], pt: "Um amigo meu fez um empréstimo para pagar a faculdade. Ainda paga aos quarenta." },
    { speaker: 'them', text: "Then he chose the wrong subject.", pt: "Então ele escolheu a matéria errada." },
    { speaker: 'you', text: "He ____ in history at a college here, like you!", answer: "majored", wrong: ["major", "matured", "measured"], pt: "Ele se formou em história numa faculdade daqui, igual a você!" },
    { speaker: 'them', text: "Hmm. Well, history is very important.", pt: "Hmm. Bem, história é muito importante." },
    { speaker: 'you', text: "I agree. But some famous billionaires are college ____.", answer: "dropouts", wrong: ["dropout", "droplets", "drop-ins"], pt: "Concordo. Mas alguns bilionários famosos largaram a faculdade." },
    { speaker: 'them', text: "Exceptions! The best universities choose the best minds. That’s fair.", pt: "Exceções! As melhores universidades escolhem as melhores cabeças. Isso é justo." },
    { speaker: 'you', text: "Is it? If only rich kids get in, it isn’t a ____.", answer: "meritocracy", wrong: ["democracy", "mediocrity", "aristocracy"], pt: "Será? Se só os filhos dos ricos entram, não é uma meritocracia." },
    { speaker: 'them', text: "We give scholarships to poor students!", pt: "A gente dá bolsas para alunos pobres!" },
    { speaker: 'you', text: "That’s true, and it’s great. But people pay for the ____ of the name, not the classes.", answer: "prestige", wrong: ["prestigious", "presence", "pressure"], pt: "É verdade, e é ótimo. Mas as pessoas pagam pelo prestígio do nome, não pelas aulas." },
    { speaker: 'them', text: "Our classes are excellent! Our faculty includes Nobel Prize winners.", pt: "As nossas aulas são excelentes! O nosso corpo docente tem ganhadores do Nobel." },
    { speaker: 'you', text: "Sure. But professors in their ivory ____ don’t know what jobs need.", answer: "tower", wrong: ["towel", "power", "towers"], pt: "Claro. Mas professores na torre de marfim não sabem do que os empregos precisam." },
    { speaker: 'them', text: "Ouch. And where did YOU learn, then?", pt: "Ai. E onde VOCÊ aprendeu, então?" },
    { speaker: 'you', text: "Like my father. He never went to college; he learned in the school of hard ____.", answer: "knocks", wrong: ["knots", "rocks", "knock"], pt: "Igual ao meu pai. Ele nunca fez faculdade; aprendeu na escola da vida." },
    { speaker: 'them', text: "Ha! Well, you argue like one of my best students.", pt: "Ha! Bom, você argumenta como um dos meus melhores alunos." },
    { speaker: 'you', text: "Thank you. Nobody likes a know-it-____, so I’ll say it: you made good points too.", answer: "all", wrong: ["ill", "awe", "tall"], pt: "Obrigado. Ninguém gosta de um sabe-tudo, então vou dizer: você também teve bons argumentos." },
    { speaker: 'them', text: "Very diplomatic. You may continue your trip!", pt: "Muito diplomático. Pode seguir viagem!" },
  ],
}

const boss2: Dialogue = {
  scene: "You rented a room in Professor Bradford’s old house near the campus. After three nights, you go downstairs to complain.",
  scenePt: "Você alugou um quarto na casa antiga do Professor Bradford, perto do campus. Depois de três noites, você desce para reclamar.",
  partner: bradford,
  turns: [
    { speaker: 'them', text: "Good morning! Did you sleep well in the famous blue room?", pt: "Bom dia! Dormiu bem no famoso quarto azul?" },
    { speaker: 'you', text: "Not really. It’s like a tiny ____ room, and the heater doesn’t work.", answer: "dorm", wrong: ["dome", "dorms", "storm"], pt: "Não muito. Parece um quartinho de alojamento, e o aquecedor não funciona." },
    { speaker: 'them', text: "The heater is from 1920. You need to kick it twice.", pt: "O aquecedor é de 1920. Você precisa chutar duas vezes." },
    { speaker: 'you', text: "I kicked it. Nothing. And your website said \"luxury room near campus\".", pt: "Eu chutei. Nada. E o seu site dizia \"quarto de luxo perto do campus\".", wrong: ["I kick it. Nothing. And your website say \"luxury room close campus\".", "I kicked. Nothing. And your website was saying \"room luxury near of campus\".", "I have kicked it yesterday. Nothing. And your site said \"luxurious room next campus\"."] },
    { speaker: 'them', text: "It IS near campus. Four minutes!", pt: "Ele É perto do campus. Quatro minutos!" },
    { speaker: 'you', text: "And the students next door ____ all night for the history exam, in the kitchen!", answer: "crammed", wrong: ["cram", "cramped", "clammed"], pt: "E os estudantes do lado estudaram a noite inteira para a prova de história, na cozinha!" },
    { speaker: 'them', text: "It’s finals week! Before finals, everyone burns the midnight oil.", pt: "É semana de provas! Antes das provas finais, todo mundo vira a noite estudando." },
    { speaker: 'you', text: "I know everyone burns the midnight ____, but I’m on vacation!", answer: "oil", wrong: ["oils", "owl", "all"], pt: "Sei que todo mundo vira a noite estudando, mas eu estou de férias!" },
    { speaker: 'them', text: "Let me explain the history of this house first. It was built in—", pt: "Deixe-me explicar a história desta casa primeiro. Ela foi construída em—" },
    { speaker: 'you', text: "Please don’t ____ me again. I just need heat.", answer: "lecture", wrong: ["lectured", "lecturer", "letter"], pt: "Por favor, não me dê sermão de novo. Só preciso de aquecimento." },
    { speaker: 'them', text: "Fine, fine. I’ll call the repairman. It’s a small problem.", pt: "Tá, tá. Vou chamar o técnico. É um problema pequeno." },
    { speaker: 'you', text: "It isn’t a storm in a ____. It was five degrees in my room!", answer: "teacup", wrong: ["teapot", "cupcake", "teacups"], pt: "Não é uma tempestade em copo d’água. Fazia cinco graus no meu quarto!" },
    { speaker: 'them', text: "Five? Oh dear. What do you suggest?", pt: "Cinco? Nossa. O que você sugere?" },
    { speaker: 'you', text: "As a rule of ____, a guest who can’t sleep shouldn’t pay full price.", answer: "thumb", wrong: ["thump", "thumbs", "tongue"], pt: "Como regra prática, um hóspede que não consegue dormir não devia pagar o preço cheio." },
    { speaker: 'them', text: "Hmm. Refunds are complicated...", pt: "Hmm. Reembolso é complicado..." },
    { speaker: 'you', text: "Then I’ll take a ____: I’ll write the review today.", answer: "stand", wrong: ["stance", "seat", "stands"], pt: "Então vou tomar uma posição: escrevo a avaliação hoje." },
    { speaker: 'them', text: "No, no! Two nights free, a new heater today, and I’ll ask the students to be quiet.", pt: "Não, não! Duas noites grátis, um aquecedor novo hoje e vou pedir silêncio aos estudantes." },
    { speaker: 'you', text: "Thank you. I didn’t read the reviews before, and I learned the hard ____.", answer: "way", wrong: ["day", "ways", "weigh"], pt: "Obrigado. Não li as avaliações antes e aprendi na marra." },
    { speaker: 'them', text: "Ha! You’re a fast learner. Coffee?", pt: "Ha! Você aprende rápido. Café?" },
    { speaker: 'you', text: "Yes, please. Hot coffee, in a warm room!", pt: "Sim, por favor. Café quente, num quarto quentinho!", wrong: ["Yes, please. Coffee hot, in a room warm!", "Yes, pleased. Hot coffee, on a warm room!", "Yes, please. A hot coffee, in a heat room!"] },
  ],
}

export const bostonBosses: Dialogue[] = [boss1, boss2]
