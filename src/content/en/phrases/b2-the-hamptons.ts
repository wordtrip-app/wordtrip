import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// The Hamptons (B2): idioms and expressions, one long dialogue (a charity gala in a beach estate) and the boss
// conversations (a debate about who owns the beach and a complaint about a summer rental that looked nothing like the
// photos). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const hamptonsPhrases: Sense[] = [
  p("Born with a silver spoon in your mouth", "bɔːrn wɪð ə ˈsɪlvɚ spuːn ɪn jɔːr maʊθ", "bɔːn wɪð ə ˈsɪlvə spuːn ɪn jɔː maʊθ", {
    definition: "born into a very rich family",
    definitionPt: "Nascido numa família muito rica.",
    translationPt: "Nascido em berço de ouro",
    example: { text: "He never worked; he was born with a silver ____ in his mouth.", answer: "spoon", wrong: ["spoons", "spool", "moon"], pt: "Ele nunca trabalhou; nasceu em berço de ouro." },
    topics: ['money', 'family'],
  }),
  p("Keep up with the Joneses", "kiːp ʌp wɪð ðə ˈdʒoʊnzɪz", "kiːp ʌp wɪð ðə ˈdʒəʊnzɪz", {
    definition: "try to have the same expensive things as your neighbors",
    definitionPt: "Tentar ter as mesmas coisas caras que os vizinhos.",
    translationPt: "Querer ter o que o vizinho tem",
    example: { text: "They bought a boat just to keep up with the ____.", answer: "Joneses", wrong: ["Jones", "Joneys", "Johnsons"], pt: "Eles compraram um barco só para não ficar atrás dos vizinhos." },
    topics: ['money', 'people'],
  }),
  p("Money talks", "ˈmʌni tɔːks", "ˈmʌni tɔːks", {
    definition: "people with a lot of money have power and influence",
    definitionPt: "Quem tem muito dinheiro tem poder e influência.",
    translationPt: "O dinheiro fala mais alto",
    example: { text: "In this town, money ____.", answer: "talks", wrong: ["talk", "walks", "takes"], pt: "Nesta cidade, o dinheiro fala mais alto." },
    topics: ['money'],
  }),
  p("Live the high life", "lɪv ðə haɪ laɪf", "lɪv ðə haɪ laɪf", {
    definition: "live in a rich, exciting way, with expensive things",
    definitionPt: "Viver de um jeito rico e animado, com coisas caras.",
    translationPt: "Viver no luxo, levar vida de rico",
    example: { text: "After they won the lottery, they lived the high ____.", answer: "life", wrong: ["live", "light", "lift"], pt: "Depois que ganharam na loteria, passaram a viver no luxo." },
    topics: ['money', 'hobbies'],
  }),
  p("Rub shoulders with", "rʌb ˈʃoʊldɚz wɪð", "rʌb ˈʃəʊldəz wɪð", {
    definition: "spend time with famous or important people",
    definitionPt: "Conviver com gente famosa ou importante.",
    translationPt: "Conviver com, circular entre",
    example: { text: "At the gala, I rubbed ____ with movie stars.", answer: "shoulders", wrong: ["shoulder", "soldiers", "boulders"], pt: "Na festa de gala, eu circulei entre estrelas de cinema." },
    topics: ['people'],
  }),
  p("Have money to burn", "hæv ˈmʌni tə bɝːn", "hæv ˈmʌni tə bɜːn", {
    definition: "have so much money that you can spend it on anything",
    definitionPt: "Ter tanto dinheiro que dá para gastar com qualquer coisa.",
    translationPt: "Ter dinheiro saindo pelo ladrão",
    example: { text: "They buy a new car every year. They have money to ____.", answer: "burn", wrong: ["born", "burns", "barn"], pt: "Eles compram um carro novo todo ano. Têm dinheiro saindo pelo ladrão." },
    topics: ['money'],
  }),
  p("In the lap of luxury", "ɪn ðə læp əv ˈlʌkʃəri", "ɪn ðə læp əv ˈlʌkʃəri", {
    definition: "in very comfortable and expensive conditions",
    definitionPt: "Em condições muito confortáveis e caras.",
    translationPt: "No maior luxo",
    example: { text: "For one night, we lived in the lap of ____.", answer: "luxury", wrong: ["luxurious", "luxuries", "lottery"], pt: "Por uma noite, vivemos no maior luxo." },
    topics: ['money', 'descriptions'],
  }),
  p("Fit for a king", "fɪt fɔːr ə kɪŋ", "fɪt fɔːr ə kɪŋ", {
    definition: "excellent, good enough for a very important person",
    definitionPt: "Excelente, bom o bastante para uma pessoa muito importante.",
    translationPt: "Digno de um rei",
    example: { text: "The breakfast at the hotel was fit for a ____.", answer: "king", wrong: ["kin", "kings", "kind"], pt: "O café da manhã do hotel era digno de um rei." },
    topics: ['descriptions', 'food'],
  }),
  p("Champagne taste on a beer budget", "ʃæmˈpeɪn teɪst ɑːn ə bɪr ˈbʌdʒɪt", "ʃæmˈpeɪn teɪst ɒn ə bɪə ˈbʌdʒɪt", {
    definition: "liking expensive things but not having much money",
    definitionPt: "Gostar de coisas caras sem ter muito dinheiro.",
    translationPt: "Gosto de rico e bolso de pobre",
    example: { text: "I have champagne taste on a beer ____.", answer: "budget", wrong: ["budge", "budgets", "bucket"], pt: "Eu tenho gosto de rico e bolso de pobre." },
    topics: ['money'],
  }),
  p("Splash out", "splæʃ aʊt", "splæʃ aʊt", {
    definition: "spend a lot of money on something special",
    definitionPt: "Gastar muito dinheiro com algo especial.",
    translationPt: "Esbanjar, caprichar no gasto",
    example: { text: "Let’s splash ____ on a nice dinner tonight.", answer: "out", wrong: ["off", "up", "outs"], pt: "Vamos caprichar num jantar bacana hoje." },
    topics: ['money'],
  }),
  p("The cream of the crop", "ðə kriːm əv ðə krɑːp", "ðə kriːm əv ðə krɒp", {
    definition: "the best people or things in a group",
    definitionPt: "As melhores pessoas ou coisas de um grupo.",
    translationPt: "A nata, a fina flor",
    example: { text: "Only the cream of the ____ gets invited to this party.", answer: "crop", wrong: ["crops", "cop", "drop"], pt: "Só a nata é convidada para esta festa." },
    topics: ['people'],
  }),
  p("No day at the beach", "noʊ deɪ æt ðə biːtʃ", "nəʊ deɪ æt ðə biːtʃ", {
    definition: "not easy or pleasant at all",
    definitionPt: "Nada fácil nem agradável.",
    translationPt: "Nada de moleza, nada fácil",
    example: { text: "Working as a waiter here in July is no day at the ____.", answer: "beach", wrong: ["bench", "beaches", "peach"], pt: "Trabalhar de garçom aqui em julho não é moleza." },
    topics: ['work'],
  }),
  p("Rolling in it", "ˈroʊlɪŋ ɪn ɪt", "ˈrəʊlɪŋ ɪn ɪt", {
    definition: "very rich",
    definitionPt: "Muito rico.",
    translationPt: "Nadando em dinheiro",
    example: { text: "Look at their yacht. They’re ____ in it.", answer: "rolling", wrong: ["rolled", "rowing", "ruling"], pt: "Olha o iate deles. Estão nadando em dinheiro." },
    topics: ['money'],
  }),
  p("Put on airs", "pʊt ɑːn erz", "pʊt ɒn eəz", {
    definition: "act as if you are more important or richer than you really are",
    definitionPt: "Agir como se fosse mais importante ou mais rico do que é.",
    translationPt: "Dar-se ares, se achar",
    example: { text: "Since she moved here, she puts on ____.", answer: "airs", wrong: ["air", "hairs", "heirs"], pt: "Desde que se mudou para cá, ela se acha." },
    topics: ['people'],
  }),
  p("Turn your nose up at", "tɝːn jɔːr noʊz ʌp æt", "tɜːn jɔː nəʊz ʌp æt", {
    definition: "refuse something because you think it isn’t good enough for you",
    definitionPt: "Recusar algo por achar que não está à sua altura.",
    translationPt: "Torcer o nariz para",
    example: { text: "Don’t turn your ____ up at the food truck; it’s great.", answer: "nose", wrong: ["noses", "noise", "knows"], pt: "Não torça o nariz para o food truck; ele é ótimo." },
    topics: ['feelings'],
  }),
]

const dlg1: Sense = dialogue("the-hamptons-charity-gala", "A charity gala in the Hamptons", {
  cefr: 'B2',
  summaryPt: "Com uma socialite numa festa beneficente: a guarita, o linho branco, a mansão de um magnata, o leilão, um filantropo, fofocas e um penetra",
  topics: ['people', 'money'],
  dialogue: {
    scene: "A friend got you an invitation to a charity gala in a beach estate. A socialite takes you around the party.",
    scenePt: "Um amigo conseguiu um convite para você numa festa beneficente de gala numa mansão de praia. Uma socialite mostra a festa para você.",
    partner: { name: "Bitsy, a socialite at the gala", icon: "🥂" },
    turns: [
      { speaker: 'them', text: "Darling, welcome! Is this your first time in the Hamptons?", pt: "Querido, bem-vindo! É a sua primeira vez nos Hamptons?" },
      { speaker: 'you', text: "Yes! I’ve heard the Hamptons are a summer ____ for New Yorkers.", answer: "getaway", wrong: ["getaways", "gateway", "giveaway"], pt: "Sim! Ouvi dizer que os Hamptons são o refúgio de verão dos nova-iorquinos." },
      { speaker: 'them', text: "Exactly. Did you have trouble getting in?", pt: "Exatamente. Teve dificuldade para entrar?" },
      { speaker: 'you', text: "A little. We waited at the ____ for twenty minutes!", answer: "gatehouse", wrong: ["gatehouses", "greenhouse", "warehouse"], pt: "Um pouco. Esperamos na guarita por vinte minutos!" },
      { speaker: 'them', text: "The guards are careful. You never know who might sneak in.", pt: "Os seguranças são cuidadosos. Nunca se sabe quem pode entrar escondido." },
      { speaker: 'you', text: "Don’t worry, I’m invited! And look, everyone at the party wore white ____, just like the invitation said.", answer: "linen", wrong: ["linens", "lemon", "lining"], pt: "Pode ficar tranquila, eu fui convidado! E olha, todo mundo na festa usou linho branco, como o convite pedia." },
      { speaker: 'them', text: "Of course. White linen is the rule. Have you seen the house?", pt: "Claro. Linho branco é a regra. Já viu a casa?" },
      { speaker: 'you', text: "Not yet. The ____ has a pool, a tennis court and its own beach, right?", answer: "estate", wrong: ["estates", "state", "estimate"], pt: "Ainda não. A propriedade tem piscina, quadra de tênis e praia própria, né?" },
      { speaker: 'them', text: "And a guesthouse bigger than most apartments. The owner made his money with ships.", pt: "E uma casa de hóspedes maior que a maioria dos apartamentos. O dono fez fortuna com navios." },
      { speaker: 'you', text: "So a shipping ____ owns this huge house? Amazing.", answer: "tycoon", wrong: ["tycoons", "typhoon", "raccoon"], pt: "Então um magnata dos navios é dono desta casa enorme? Incrível." },
      { speaker: 'them', text: "Yes, and tonight he’s raising money for the children’s hospital.", pt: "Sim, e hoje ele está arrecadando dinheiro para o hospital infantil." },
      { speaker: 'you', text: "How nice. The charity ____ starts at eight, right?", answer: "gala", wrong: ["galas", "gale", "gallery"], pt: "Que bacana. A festa beneficente de gala começa às oito, né?" },
      { speaker: 'them', text: "It started already, darling. And the auction is about to begin.", pt: "Já começou, querido. E o leilão está para começar." },
      { speaker: 'you', text: "Really? My friend said the ____ raises money for the animal shelter.", answer: "auction", wrong: ["auctions", "action", "caution"], pt: "É mesmo? O meu amigo disse que o leilão arrecada dinheiro para o abrigo de animais." },
      { speaker: 'them', text: "That was last year. Oh, look, someone is offering a fortune for that painting!", pt: "Isso foi no ano passado. Ah, olha, alguém está oferecendo uma fortuna por aquele quadro!" },
      { speaker: 'you', text: "Wow! A billionaire ____ two million dollars for the painting!", answer: "bid", wrong: ["bade", "bidden", "bit"], pt: "Uau! Um bilionário deu um lance de dois milhões de dólares pelo quadro!" },
      { speaker: 'them', text: "That’s Mr. Kessler. He gives money to everything in town.", pt: "É o senhor Kessler. Ele dá dinheiro para tudo na cidade." },
      { speaker: 'you', text: "A local ____ paid for the new library. Was it him?", answer: "philanthropist", wrong: ["philanthropy", "philosopher", "anthropologist"], pt: "Um filantropo da região pagou a biblioteca nova. Foi ele?" },
      { speaker: 'them', text: "Yes! Now come closer. I have some gossip for you.", pt: "Foi! Agora chegue mais perto. Tenho uma fofoca para você." },
      { speaker: 'you', text: "I love it! I heard some juicy ____ at the party already.", answer: "gossip", wrong: ["gossips", "gospel", "gossiping"], pt: "Adoro! Já ouvi uma fofoca quentinha na festa." },
      { speaker: 'them', text: "The man in the pink shirt? He tells everyone he had lunch with the governor.", pt: "O homem de camisa rosa? Ele conta para todo mundo que almoçou com o governador." },
      { speaker: 'you', text: "Ha! I heard him. He’s ____ again: “When I had lunch with the governor...”", answer: "name-dropping", wrong: ["name-dropped", "name-calling", "dropping names"], pt: "Ha! Eu ouvi. Ele está se exibindo de novo: “Quando eu almocei com o governador...”" },
      { speaker: 'them', text: "Exactly! And the woman next to him came without an invitation.", pt: "Exatamente! E a mulher do lado dele veio sem convite." },
      { speaker: 'you', text: "No way! I heard two college students ____ the party last year, too.", answer: "gatecrashed", wrong: ["gatecrash", "gate-crashing", "crashed"], pt: "Não acredito! Ouvi dizer que dois universitários entraram de penetra na festa no ano passado também." },
      { speaker: 'them', text: "Shh! Here comes the butler with more champagne.", pt: "Psiu! Lá vem o mordomo com mais champanhe." },
      { speaker: 'you', text: "Thank you! The house was ____ decorated for the party. It’s beautiful.", answer: "lavishly", wrong: ["lavish", "lovingly", "lately"], pt: "Obrigado! A casa foi decorada com luxo para a festa. Está linda." },
      { speaker: 'them', text: "Darling, you fit right in!", pt: "Querido, você combina direitinho com o lugar!" },
      { speaker: 'you', text: "Ha! Not really. I came in a motorhome. But for one night, I’m living in the lap of ____.", answer: "luxury", wrong: ["luxurious", "luxuries", "lottery"], pt: "Ha! Nem tanto. Eu vim de motorhome. Mas por uma noite, estou vivendo no maior luxo." },
    ],
  },
})

export const hamptonsDialogues: Sense[] = [dlg1]

const chad = { name: "Preston Whitmore, o corretor de imóveis de luxo", icon: "🏡" }

const boss1: Dialogue = {
  scene: "Preston sells and rents beach houses to very rich people. He thinks the beach in front of his clients’ houses should be private, without tourists. He wants to debate it with you.",
  scenePt: "O Preston vende e aluga casas de praia para gente muito rica. Ele acha que a praia na frente das casas dos clientes dele devia ser particular, sem turistas. Ele quer debater isso com você.",
  partner: chad,
  turns: [
    { speaker: 'them', text: "See that beach? My clients pay twenty million dollars for a house there. The sand in front should be theirs, not for tourists.", pt: "Está vendo aquela praia? Os meus clientes pagam vinte milhões de dólares por uma casa ali. A areia da frente devia ser deles, não dos turistas." },
    { speaker: 'you', text: "But the Hamptons are a summer ____ for New Yorkers, not only for your clients.", answer: "getaway", wrong: ["getaways", "gateway", "giveaway"], pt: "Mas os Hamptons são o refúgio de verão dos nova-iorquinos, não só dos seus clientes." },
    { speaker: 'them', text: "Regular New Yorkers can go to Coney Island.", pt: "Os nova-iorquinos comuns podem ir para Coney Island." },
    { speaker: 'you', text: "That’s not fair. Honestly, some of the neighbors are very ____.", answer: "snobbish", wrong: ["snobby", "sheepish", "selfish"], pt: "Isso não é justo. Sinceramente, alguns vizinhos são muito esnobes." },
    { speaker: 'them', text: "Snobbish? They just like privacy. That’s why they live behind gates.", pt: "Esnobes? Eles só gostam de privacidade. É por isso que moram atrás de portões." },
    { speaker: 'you', text: "Fine, they live in a ____ community. But the beach isn’t part of the community.", answer: "gated", wrong: ["gate", "dated", "gathered"], pt: "Tudo bem, eles moram num condomínio fechado. Mas a praia não faz parte do condomínio." },
    { speaker: 'them', text: "It’s right in front of their homes!", pt: "Ela fica bem na frente das casas deles!" },
    { speaker: 'you', text: "The ocean doesn’t belong to anyone. In many countries, beaches are public by law, even in front of mansions.", pt: "O mar não pertence a ninguém. Em muitos países, as praias são públicas por lei, mesmo na frente de mansões.", wrong: ["The ocean don’t belong to nobody. In many countries, beaches are publics by law, even on front of mansions.", "The ocean doesn’t belongs to anyone. In much countries, the beaches is public for law, even in front mansions.", "Ocean doesn’t belong of anyone. In many countries, beaches are public by the law, also in front of mansions."] },
    { speaker: 'them', text: "But tourists leave trash, make noise, build sandcastles...", pt: "Mas os turistas deixam lixo, fazem barulho, constroem castelos de areia..." },
    { speaker: 'you', text: "On the beach? The kids built a huge ____, and your clients complained?", answer: "sandcastle", wrong: ["sandcastles", "sand castle", "sandal"], pt: "Na praia? As crianças fizeram um castelo de areia enorme, e os seus clientes reclamaram?" },
    { speaker: 'them', text: "Well... one client did. He’s a very important man.", pt: "Bem... um cliente reclamou. Ele é um homem muito importante." },
    { speaker: 'you', text: "I know, in this town, money ____. But a law is a law.", answer: "talks", wrong: ["talk", "walks", "takes"], pt: "Eu sei, nesta cidade, o dinheiro fala mais alto. Mas lei é lei." },
    { speaker: 'them', text: "My clients are not just rich. They have taste!", pt: "Os meus clientes não são só ricos. Eles têm bom gosto!" },
    { speaker: 'you', text: "Taste? One of them showed me his house. Their gold bathroom is a bit ____, don’t you think?", answer: "ostentatious", wrong: ["ostentation", "ostensible", "obnoxious"], pt: "Bom gosto? Um deles me mostrou a casa. O banheiro dourado deles é meio exibido, não acha?" },
    { speaker: 'them', text: "Ha! That one is new money.", pt: "Ha! Aquele é rico novo." },
    { speaker: 'you', text: "And they spend ____ on parties every summer. They can share a little sand.", answer: "lavishly", wrong: ["lavish", "lovingly", "lately"], pt: "E eles gastam sem economizar com festas todo verão. Podem dividir um pouco de areia." },
    { speaker: 'them', text: "Hmm. So what do you suggest?", pt: "Hmm. Então o que você sugere?" },
    { speaker: 'you', text: "Easy: every house has a perfectly ____ lawn. Keep the lawns private and the beach public.", answer: "manicured", wrong: ["manicure", "manufactured", "mannered"], pt: "Fácil: toda casa tem um gramado perfeitamente aparado. O gramado fica particular, e a praia, pública." },
    { speaker: 'them', text: "You’re tough. Fine, I’ll talk to my clients. Some of them, anyway.", pt: "Você é durão. Tá bom, vou falar com os meus clientes. Com alguns, pelo menos." },
    { speaker: 'you', text: "Thank you, Preston. And next time, don’t turn your ____ up at the tourists.", answer: "nose", wrong: ["noses", "noise", "knows"], pt: "Obrigado, Preston. E da próxima vez, não torça o nariz para os turistas." },
    { speaker: 'them', text: "Ha! Deal. Enjoy the beach. The public part.", pt: "Ha! Fechado. Aproveite a praia. A parte pública." },
  ],
}

const boss2: Dialogue = {
  scene: "Preston rented you a “charming summer house with an ocean view” for one week. It was nothing like the photos. Today you go to his office to talk about the money.",
  scenePt: "O Preston alugou para você uma “charmosa casa de veraneio com vista para o mar” por uma semana. Não era nada como nas fotos. Hoje você vai ao escritório dele conversar sobre o dinheiro.",
  partner: chad,
  turns: [
    { speaker: 'them', text: "So, did you enjoy the lovely house I found for you?", pt: "E aí, gostou da casa linda que eu encontrei para você?" },
    { speaker: 'you', text: "Not really. We rented a ____ for a week, and it was nothing like the photos.", answer: "summer house", wrong: ["summer houses", "summer home's", "simmer house"], pt: "Não muito. Alugamos uma casa de veraneio por uma semana, e não era nada como nas fotos." },
    { speaker: 'them', text: "What? It’s a charming little place!", pt: "Como assim? É um lugarzinho charmoso!" },
    { speaker: 'you', text: "It wasn’t a house. The owners rent the ____ to tourists in summer, and that’s what we got.", answer: "guesthouse", wrong: ["guesthouses", "greenhouse", "guest-host"], pt: "Não era uma casa. Os donos alugam a casa de hóspedes para turistas no verão, e foi isso que a gente pegou." },
    { speaker: 'them', text: "A guesthouse is a house!", pt: "Casa de hóspedes é casa!" },
    { speaker: 'you', text: "Your ad said “ocean view.” The only ocean view was from the roof.", pt: "O seu anúncio dizia “vista para o mar”. A única vista para o mar era do telhado.", wrong: ["Your ad was saying “ocean view.” The only view of ocean was of the roof.", "Your ad said “ocean view.” The unique ocean view was in the roof.", "Your ad says “ocean view.” Only ocean view were from the roof."] },
    { speaker: 'them', text: "Technically, it’s still a view.", pt: "Tecnicamente, continua sendo uma vista." },
    { speaker: 'you', text: "And we could never park. Five fancy cars were parked in the ____ every night.", answer: "driveway", wrong: ["driveways", "drive-in", "doorway"], pt: "E a gente nunca conseguia estacionar. Cinco carros chiques ficavam estacionados na entrada toda noite." },
    { speaker: 'them', text: "The owners have guests sometimes.", pt: "Os donos recebem visitas de vez em quando." },
    { speaker: 'you', text: "Sometimes? Every night! And a gardener ____ the hedges every morning at six.", answer: "trims", wrong: ["trim", "trimmed", "tries"], pt: "De vez em quando? Toda noite! E um jardineiro apara as cercas vivas toda manhã às seis." },
    { speaker: 'them', text: "The hedges must look perfect. It’s the Hamptons.", pt: "As cercas vivas precisam estar perfeitas. Aqui é os Hamptons." },
    { speaker: 'you', text: "And then someone is ____ the lawn at seven in the morning! We couldn’t sleep.", answer: "mowing", wrong: ["mowed", "moving", "mopping"], pt: "E depois alguém está cortando a grama às sete da manhã! A gente não conseguia dormir." },
    { speaker: 'them', text: "OK, it’s not the quietest place. What do you want?", pt: "Tá, não é o lugar mais silencioso. O que você quer?" },
    { speaker: 'you', text: "Look, I have champagne taste on a beer ____. I want half of my money back.", answer: "budget", wrong: ["budge", "budgets", "bucket"], pt: "Olha, eu tenho gosto de rico e bolso de pobre. Quero metade do meu dinheiro de volta." },
    { speaker: 'them', text: "Half? Impossible! The owner never gives money back.", pt: "Metade? Impossível! O dono nunca devolve dinheiro." },
    { speaker: 'you', text: "Preston, we ____ on the first night and ate sandwiches all week. We need that money.", answer: "overspent", wrong: ["overspend", "overspended", "overslept"], pt: "Preston, a gente gastou demais na primeira noite e comeu sanduíche a semana inteira. Precisamos desse dinheiro." },
    { speaker: 'them', text: "Sandwiches in the Hamptons? That’s terrible. OK, thirty percent.", pt: "Sanduíche nos Hamptons? Que horror. Tá, trinta por cento." },
    { speaker: 'you', text: "Forty percent. And we want to watch a ____ match on Sunday, as your guests.", answer: "polo", wrong: ["pole", "pollo", "polos"], pt: "Quarenta por cento. E queremos ver uma partida de polo no domingo, como seus convidados." },
    { speaker: 'them', text: "Deal! You negotiate like a billionaire.", pt: "Fechado! Você negocia como um bilionário." },
    { speaker: 'you', text: "Thanks. I learned from the people here. Look at their yachts. They’re ____ in it.", answer: "rolling", wrong: ["rolled", "rowing", "ruling"], pt: "Obrigado. Aprendi com o pessoal daqui. Olha os iates deles. Estão nadando em dinheiro." },
    { speaker: 'them', text: "Ha! See you at the polo, my friend.", pt: "Ha! Até o polo, meu amigo." },
  ],
}

export const hamptonsBosses: Dialogue[] = [boss1, boss2]
