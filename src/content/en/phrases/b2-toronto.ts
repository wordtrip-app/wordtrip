import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Toronto (B2): idioms and expressions, one long dialogue (the tower's edge walk and a food tour) and the boss
// conversations (a hockey debate and a complaint about a rented room). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const torontoPhrases: Sense[] = [
  p("Melting pot", "ˈmeltɪŋ pɑːt", "ˈmeltɪŋ pɒt", {
    definition: "a place where many cultures mix together",
    definitionPt: "Um lugar onde muitas culturas se misturam.",
    translationPt: "Caldeirão de culturas",
    example: { text: "Toronto is a real melting ____.", answer: "pot", wrong: ["pod", "pit", "plot"], pt: "Toronto é um verdadeiro caldeirão de culturas." },
    topics: ['people', 'places'],
  }),
  p("The best of both worlds", "ðə best əv boʊθ wɝːldz", "ðə best əv bəʊθ wɜːldz", {
    definition: "the advantages of two different things at the same time",
    definitionPt: "As vantagens de duas coisas diferentes ao mesmo tempo.",
    translationPt: "O melhor dos dois mundos",
    example: { text: "Downtown life and a lake beach: the best of both ____.", answer: "worlds", wrong: ["words", "world", "whirls"], pt: "Vida no centro e praia no lago: o melhor dos dois mundos." },
    topics: ['communication'],
  }),
  p("Take the plunge", "teɪk ðə plʌndʒ", "teɪk ðə plʌndʒ", {
    definition: "finally decide to do something risky or difficult",
    definitionPt: "Finalmente decidir fazer algo arriscado ou difícil.",
    translationPt: "Criar coragem e ir",
    example: { text: "OK, I’ll take the ____!", answer: "plunge", wrong: ["plug", "lunge", "plunger"], pt: "Tá, vou criar coragem e ir!" },
    topics: ['actions', 'feelings'],
  }),
  p("Face your fears", "feɪs jɔːr fɪrz", "feɪs jɔː fɪəz", {
    definition: "deal with the things that scare you",
    definitionPt: "Lidar com as coisas que dão medo em você.",
    translationPt: "Enfrentar os seus medos",
    example: { text: "Sometimes you have to face your ____.", answer: "fears", wrong: ["fares", "fairs", "fear"], pt: "Às vezes você tem que enfrentar os seus medos." },
    topics: ['feelings'],
  }),
  p("Butterflies in my stomach", "ˈbʌtɚflaɪz ɪn maɪ ˈstʌmək", "ˈbʌtəflaɪz ɪn maɪ ˈstʌmək", {
    definition: "a nervous feeling before something important",
    definitionPt: "Um nervosismo antes de algo importante.",
    translationPt: "Frio na barriga",
    example: { text: "I have butterflies in my ____.", answer: "stomach", wrong: ["stomachs", "storage", "statue"], pt: "Estou com frio na barriga." },
    topics: ['feelings'],
  }),
  p("My heart was in my mouth", "maɪ hɑːrt wəz ɪn maɪ maʊθ", "maɪ hɑːt wəz ɪn maɪ maʊθ", {
    definition: "I felt very scared or nervous",
    definitionPt: "Fiquei com muito medo ou muito nervoso.",
    translationPt: "Fiquei com o coração na boca",
    example: { text: "On the edge, my heart was in my ____.", answer: "mouth", wrong: ["month", "mouse", "mouths"], pt: "Na borda, fiquei com o coração na boca." },
    topics: ['feelings'],
  }),
  p("Sore loser", "sɔːr ˈluːzɚ", "sɔː ˈluːzə", {
    definition: "someone who gets angry when they lose",
    definitionPt: "Alguém que fica bravo quando perde.",
    translationPt: "Mau perdedor",
    example: { text: "Don’t be a sore ____; shake their hand.", answer: "loser", wrong: ["looser", "losing", "lover"], pt: "Não seja mau perdedor; aperte a mão deles." },
    topics: ['sports', 'people'],
  }),
  p("Wait till next year", "weɪt tɪl nekst jɪr", "weɪt tɪl nekst jɪə", {
    definition: "said by fans who hope for better luck in the next season",
    definitionPt: "O que os torcedores dizem quando esperam ter mais sorte na próxima temporada.",
    translationPt: "Ano que vem é nosso",
    example: { text: "We lost again? Wait till next ____!", answer: "year", wrong: ["ear", "yearn", "years"], pt: "Perdemos de novo? Ano que vem é nosso!" },
    topics: ['sports', 'time'],
  }),
  p("Drop the ball", "drɑːp ðə bɔːl", "drɒp ðə bɔːl", {
    definition: "make a mistake by not doing something you should",
    definitionPt: "Errar por não fazer algo que deveria.",
    translationPt: "Pisar na bola",
    example: { text: "The city dropped the ____ on housing.", answer: "ball", wrong: ["bell", "bowl", "balls"], pt: "A cidade pisou na bola com a moradia." },
    topics: ['work', 'communication'],
  }),
  p("A long shot", "ə lɔːŋ ʃɑːt", "ə lɒŋ ʃɒt", {
    definition: "something that has little chance of success",
    definitionPt: "Algo com pouca chance de dar certo.",
    translationPt: "Uma chance remota",
    example: { text: "Winning the cup this year? It’s a long ____.", answer: "shot", wrong: ["shoot", "shop", "shots"], pt: "Ganhar a taça este ano? É uma chance remota." },
    topics: ['sports', 'communication'],
  }),
  p("Jump the gun", "dʒʌmp ðə ɡʌn", "dʒʌmp ðə ɡʌn", {
    definition: "do something too soon, before the right time",
    definitionPt: "Fazer algo cedo demais, antes da hora certa.",
    translationPt: "Se precipitar",
    example: { text: "Don’t jump the ____; the season just started.", answer: "gun", wrong: ["gum", "gym", "guns"], pt: "Não se precipite; a temporada acabou de começar." },
    topics: ['actions', 'time'],
  }),
  p("Feel at home", "fiːl ət hoʊm", "fiːl ət həʊm", {
    definition: "feel relaxed and comfortable in a place",
    definitionPt: "Ficar relaxado e à vontade num lugar.",
    translationPt: "Sentir-se em casa",
    example: { text: "With friends like you, I feel at ____.", answer: "home", wrong: ["house", "hum", "hole"], pt: "Com amigos como você, eu me sinto em casa." },
    topics: ['feelings', 'home'],
  }),
  p("Fit in", "fɪt ɪn", "fɪt ɪn", {
    definition: "be accepted as part of a group",
    definitionPt: "Ser aceito como parte de um grupo.",
    translationPt: "Se enturmar, se encaixar",
    example: { text: "It took me a year to fit ____ here.", answer: "in", wrong: ["on", "inn", "at"], pt: "Levei um ano para me enturmar aqui." },
    topics: ['people', 'feelings'],
  }),
  p("When in Rome", "wen ɪn roʊm", "wen ɪn rəʊm", {
    definition: "follow the customs of the place you are visiting",
    definitionPt: "Siga os costumes do lugar que você está visitando.",
    translationPt: "Em Roma, como os romanos",
    example: { text: "Everybody says sorry here. When in ____!", answer: "Rome", wrong: ["Room", "Roam", "Rose"], pt: "Todo mundo pede desculpas aqui. Em Roma, como os romanos!" },
    topics: ['people', 'communication'],
  }),
  p("Home away from home", "hoʊm əˈweɪ frəm hoʊm", "həʊm əˈweɪ frəm həʊm", {
    definition: "a place where you feel as comfortable as in your own house",
    definitionPt: "Um lugar onde você se sente tão à vontade quanto na sua casa.",
    translationPt: "Uma segunda casa",
    example: { text: "This café is my home ____ from home.", answer: "away", wrong: ["way", "aware", "always"], pt: "Este café é a minha segunda casa." },
    topics: ['home', 'feelings'],
  }),
]

const dlg1: Sense = dialogue("toronto-tower-and-food-tour", "Up the tower and around the world", {
  cefr: 'B2',
  summaryPt: "Com um amigo daqui: o mirante da torre, o piso de vidro, a caminhada na borda e um passeio pelas cozinhas do mundo",
  topics: ['places', 'food'],
  dialogue: {
    scene: "A local friend takes you up the city’s famous tower, where you can walk outside on the edge. Then you go around the world without leaving the city.",
    scenePt: "Um amigo daqui leva você ao alto da torre famosa da cidade, onde dá para andar do lado de fora, na borda. Depois vocês dão a volta ao mundo sem sair da cidade.",
    partner: { name: "Arjun, a Toronto local", icon: "🗼" },
    turns: [
      { speaker: 'them', text: "There it is! Five hundred and fifty-three meters tall.", pt: "Lá está ela! Quinhentos e cinquenta e três metros de altura." },
      { speaker: 'you', text: "Wow. The CN Tower is the city’s most famous ____.", answer: "landmark", wrong: ["landmass", "landmarks", "bookmark"], pt: "Uau. A CN Tower é o marco mais famoso da cidade." },
      { speaker: 'them', text: "Let’s go up. The elevator takes less than a minute.", pt: "Vamos subir. O elevador leva menos de um minuto." },
      { speaker: 'you', text: "My ears! OK, we took the elevator to the ____ deck. Now what?", answer: "observation", wrong: ["obsession", "observations", "reservation"], pt: "Os meus ouvidos! Tá, subimos de elevador até o mirante. E agora?" },
      { speaker: 'them', text: "Now, the glass floor. Look down!", pt: "Agora, o piso de vidro. Olha para baixo!" },
      { speaker: 'you', text: "No, thanks. I get ____ when I look down.", answer: "vertigo", wrong: ["vertical", "vortex", "vertex"], pt: "Não, obrigado. Eu tenho vertigem quando olho para baixo." },
      { speaker: 'them', text: "Come on, it’s thick glass. A whole hippo could stand on it.", pt: "Vai, é um vidro grosso. Um hipopótamo inteiro poderia ficar em cima." },
      { speaker: 'you', text: "OK... I ____ down through the glass floor. Wow, the cars look like ants!", answer: "peered", wrong: ["peer", "poured", "paired"], pt: "Tá... Olhei atentamente para baixo pelo piso de vidro. Uau, os carros parecem formigas!" },
      { speaker: 'them', text: "Now for the best part: the EdgeWalk. We walk outside, on the roof of the restaurant.", pt: "Agora a melhor parte: o EdgeWalk. A gente anda do lado de fora, no teto do restaurante." },
      { speaker: 'you', text: "Outside?! I have butterflies in my ____!", answer: "stomach", wrong: ["stomachs", "storage", "statue"], pt: "Do lado de fora?! Estou com frio na barriga!" },
      { speaker: 'them', text: "Relax. You’re attached to a safety line the whole time.", pt: "Relaxa. Você fica preso a uma linha de segurança o tempo todo." },
      { speaker: 'you', text: "Right. They ____ us to a rail before the walk. I can feel the rope.", answer: "tethered", wrong: ["tether", "gathered", "feathered"], pt: "Certo. Eles nos prenderam num trilho antes da caminhada. Estou sentindo a corda." },
      { speaker: 'them', text: "Ready? The guide says we can lean back over the city.", pt: "Pronto? O guia disse que dá para se inclinar para trás sobre a cidade." },
      { speaker: 'you', text: "OK, I’ll take the ____!", answer: "plunge", wrong: ["plug", "lunge", "plunger"], pt: "Tá, vou criar coragem e ir!" },
      { speaker: 'them', text: "And...?", pt: "E aí...?" },
      { speaker: 'you', text: "I did it! On the EdgeWalk, I ____ back over the city!", answer: "leaned", wrong: ["lean", "learned", "loaned"], pt: "Consegui! No EdgeWalk, eu me inclinei para trás sobre a cidade!" },
      { speaker: 'them', text: "Proud of you! Now let’s eat. Almost half of the people here were born in another country.", pt: "Que orgulho! Agora vamos comer. Quase metade das pessoas daqui nasceu em outro país." },
      { speaker: 'you', text: "That’s why you can find almost every ____ in the world here.", answer: "cuisine", wrong: ["cousin", "cuisines", "quizzing"], pt: "É por isso que dá para achar quase todas as culinárias do mundo aqui." },
      { speaker: 'them', text: "Exactly. Chinese, Indian, Jamaican, Greek, Korean...", pt: "Exatamente. Chinesa, indiana, jamaicana, grega, coreana..." },
      { speaker: 'you', text: "Toronto is a real melting ____.", answer: "pot", wrong: ["pod", "pit", "plot"], pt: "Toronto é um verdadeiro caldeirão de culturas." },
      { speaker: 'them', text: "You hear it everywhere, too.", pt: "Dá para ouvir em todo lugar, também." },
      { speaker: 'you', text: "True! I ____ five languages on the streetcar this morning.", answer: "overheard", wrong: ["overhead", "overhear", "overheated"], pt: "É verdade! Ouvi cinco línguas no bonde hoje de manhã." },
      { speaker: 'them', text: "And people get along. Mostly.", pt: "E as pessoas se dão bem. Quase sempre." },
      { speaker: 'you', text: "More than two hundred cultures ____ in this city. That’s amazing.", answer: "coexist", wrong: ["coexists", "coax", "consist"], pt: "Mais de duzentas culturas convivem nesta cidade. Isso é incrível." },
      { speaker: 'them', text: "Last stop: Little Portugal, for custard tarts.", pt: "Última parada: a Little Portugal, para comer pastel de nata." },
      { speaker: 'you', text: "Little Portugal is a busy ____ in the west end, right?", answer: "enclave", wrong: ["enclose", "conclave", "enclaves"], pt: "A Little Portugal é um reduto movimentado na zona oeste, né?" },
      { speaker: 'them', text: "Yes! And they speak Portuguese in every bakery.", pt: "Sim! E falam português em todas as padarias." },
      { speaker: 'you', text: "Pastries and Portuguese! With friends like you, I feel at ____.", answer: "home", wrong: ["house", "hum", "hole"], pt: "Pastel de nata e português! Com amigos como você, eu me sinto em casa." },
    ],
  },
})

export const torontoDialogues: Sense[] = [dlg1]

const mike = { name: "Mike, o fã de hóquei e dono do apartamento", icon: "🏒" }

const boss1: Dialogue = {
  scene: "You rent a room in Mike’s apartment. Tonight there’s a big hockey game, and Mike, a fan of the city’s team for forty years, wants to talk about it.",
  scenePt: "Você aluga um quarto no apartamento do Mike. Hoje tem um jogo grande de hóquei, e o Mike, torcedor do time da cidade há quarenta anos, quer conversar sobre isso.",
  partner: mike,
  turns: [
    { speaker: 'them', text: "Big game tonight! You’re a Leafs fan now, right?", pt: "Jogão hoje! Agora você torce pelos Leafs, né?" },
    { speaker: 'you', text: "Sorry, Mike. Like everyone, I love the ____ in a final.", answer: "underdog", wrong: ["undergo", "underdogs", "bulldog"], pt: "Desculpa, Mike. Como todo mundo, eu torço pelo azarão numa final." },
    { speaker: 'them', text: "We ARE the underdog! We haven’t won the cup in almost sixty years!", pt: "NÓS somos o azarão! Não ganhamos a taça há quase sessenta anos!" },
    { speaker: 'you', text: "I know. The team last won the ____ in 1967.", answer: "championship", wrong: ["champion", "championships", "companionship"], pt: "Eu sei. O time ganhou o título pela última vez em 1967." },
    { speaker: 'them', text: "That’s the curse. Nothing else explains it.", pt: "É a maldição. Nada mais explica." },
    { speaker: 'you', text: "Curse? The team is ____; it hasn’t improved in years.", answer: "stagnant", wrong: ["stagnate", "stagnation", "pregnant"], pt: "Maldição? O time está estagnado; não melhora há anos." },
    { speaker: 'them', text: "How dare you! In my own living room!", pt: "Como ousa! Na minha própria sala!" },
    { speaker: 'you', text: "Sorry, I didn’t mean to ____ you.", answer: "offend", wrong: ["offended", "offense", "defend"], pt: "Desculpe, não quis ofender você." },
    { speaker: 'them', text: "Fine. Look at the crowd on TV. Every seat is sold.", pt: "Tá bom. Olha a torcida na TV. Todos os lugares vendidos." },
    { speaker: 'you', text: "Half of them jumped on the ____ when the team started winning last month.", answer: "bandwagon", wrong: ["bandstand", "wagon", "bandwagons"], pt: "Metade deles entrou na onda quando o time começou a ganhar no mês passado." },
    { speaker: 'them', text: "Not me. I’ve watched every game since I was six.", pt: "Eu não. Assisto a todos os jogos desde os seis anos." },
    { speaker: 'you', text: "You’re like my uncle. He is a ____ fan; he never misses a game.", answer: "diehard", wrong: ["diehards", "dying", "dire"], pt: "Você é igual ao meu tio. Ele é torcedor de carteirinha; nunca perde um jogo." },
    { speaker: 'them', text: "And the worst fans are in Montreal!", pt: "E os piores torcedores estão em Montreal!" },
    { speaker: 'you', text: "Ha! The ____ between Toronto and Montreal is very old.", answer: "rivalry", wrong: ["revelry", "rivalries", "rival"], pt: "Ha! A rivalidade entre Toronto e Montreal é muito antiga." },
    { speaker: 'them', text: "They won twenty-four cups. Pure luck.", pt: "Eles ganharam vinte e quatro taças. Pura sorte." },
    { speaker: 'you', text: "Luck? Montreal ____ hockey for decades.", answer: "dominated", wrong: ["dominate", "nominated", "domesticated"], pt: "Sorte? Montreal dominou o hóquei por décadas." },
    { speaker: 'them', text: "OK, OK. But our fans are the best in the world.", pt: "Tá, tá. Mas a nossa torcida é a melhor do mundo." },
    { speaker: 'you', text: "That’s true. Hockey fans here are incredibly ____.", answer: "devoted", wrong: ["devoured", "divided", "voted"], pt: "Isso é verdade. Os torcedores de hóquei daqui são incrivelmente fiéis." },
    { speaker: 'them', text: "I paid six hundred dollars for a ticket last week.", pt: "Paguei seiscentos dólares num ingresso semana passada." },
    { speaker: 'you', text: "Six hundred? Fans are ____ for tickets again.", answer: "overpaying", wrong: ["overplaying", "overpaid", "repaying"], pt: "Seiscentos? Os torcedores estão pagando caro demais pelos ingressos de novo." },
    { speaker: 'them', text: "Worth every cent. So, will we win the cup this year?", pt: "Valeu cada centavo. E aí, vamos ganhar a taça este ano?" },
    { speaker: 'you', text: "Honestly? It’s a long ____.", answer: "shot", wrong: ["shoot", "shop", "shots"], pt: "Sinceramente? É uma chance remota." },
    { speaker: 'them', text: "We’re winning two to zero! We’re going all the way!", pt: "Estamos ganhando de dois a zero! Vamos até o fim!" },
    { speaker: 'you', text: "Don’t jump the ____; the season just started.", answer: "gun", wrong: ["gum", "gym", "guns"], pt: "Não se precipite; a temporada acabou de começar." },
    { speaker: 'them', text: "Ha! You just don’t like to see us win. Sore loser!", pt: "Ha! Você só não gosta de ver a gente ganhar. Mau perdedor!" },
    { speaker: 'you', text: "Me? I’m not a sore ____. I don’t even have a team!", answer: "loser", wrong: ["looser", "losing", "lover"], pt: "Eu? Não sou mau perdedor. Eu nem tenho time!" },
    { speaker: 'them', text: "Fair enough. You argue with respect. Grab a snack and watch with me.", pt: "Justo. Você discute com respeito. Pega um petisco e assiste comigo." },
  ],
}

const boss2: Dialogue = {
  scene: "It’s January, and your rented room in Mike’s apartment has problems. You decide to talk to him about them, calmly but firmly.",
  scenePt: "É janeiro, e o quarto que você aluga no apartamento do Mike tem problemas. Você decide conversar com ele sobre isso, com calma mas com firmeza.",
  partner: mike,
  turns: [
    { speaker: 'them', text: "Hey, roommate! How’s the room?", pt: "E aí, colega de apartamento! Como está o quarto?" },
    { speaker: 'you', text: "Not great. The ____ said the apartment had a lake view.", answer: "listing", wrong: ["lasting", "listening", "listings"], pt: "Não muito bem. O anúncio dizia que o apartamento tinha vista para o lago." },
    { speaker: 'them', text: "It does! Just open the window and look left.", pt: "Tem! É só abrir a janela e olhar para a esquerda." },
    { speaker: 'you', text: "And the listing said the bedroom was ____. It’s smaller than my bathroom at home!", answer: "spacious", wrong: ["specious", "spicy", "spaces"], pt: "E o anúncio dizia que o quarto era espaçoso. É menor que o meu banheiro lá em casa!" },
    { speaker: 'them', text: "It’s spacious for Toronto!", pt: "É espaçoso para Toronto!" },
    { speaker: 'you', text: "I really think I ____ for this tiny apartment.", answer: "overpaid", wrong: ["overplayed", "overpay", "prepaid"], pt: "Acho mesmo que paguei caro demais por este apartamento minúsculo." },
    { speaker: 'them', text: "Hey, you saw other places before you chose mine.", pt: "Ei, você viu outros lugares antes de escolher o meu." },
    { speaker: 'you', text: "Your ____ showed us six apartments in one day, and they were all worse.", answer: "realtor", wrong: ["retailer", "realtors", "reactor"], pt: "O seu corretor nos mostrou seis apartamentos num dia só, e todos eram piores." },
    { speaker: 'them', text: "So mine is the best! What’s the problem?", pt: "Então o meu é o melhor! Qual é o problema?" },
    { speaker: 'you', text: "The heat doesn’t work. With the ____, it feels like minus thirty in my room.", answer: "windchill", wrong: ["windmill", "windshield", "windfall"], pt: "O aquecimento não funciona. Com o vento, a sensação térmica no meu quarto é de trinta graus negativos." },
    { speaker: 'them', text: "Wear a sweater! That’s what Canadians do.", pt: "Põe um suéter! É o que os canadenses fazem." },
    { speaker: 'you', text: "And the building ____ says no pets, but your dog barks all night.", answer: "bylaw", wrong: ["byline", "bylaws", "bygone"], pt: "E o regulamento do prédio diz que não pode ter animais, mas o seu cachorro late a noite inteira." },
    { speaker: 'them', text: "Rex is family! If you keep complaining, maybe you should find another place.", pt: "O Rex é da família! Se continuar reclamando, talvez seja melhor procurar outro lugar." },
    { speaker: 'you', text: "Excuse me? You can’t start an ____ without a reason.", answer: "eviction", wrong: ["evacuation", "conviction", "evictions"], pt: "Como é? Você não pode começar um despejo sem motivo." },
    { speaker: 'them', text: "OK, OK, I was joking. So what do you want?", pt: "Tá, tá, era brincadeira. Então o que você quer?" },
    { speaker: 'you', text: "____ one problem at a time. First, the heat.", answer: "Tackle", accepted: ["tackle"], wrong: ["Tickle", "Tackles", "Track"], pt: "Enfrente um problema de cada vez. Primeiro, o aquecimento." },
    { speaker: 'them', text: "Fine. I’ll call a repairman today. Anything else?", pt: "Tá bom. Ligo para um técnico hoje. Mais alguma coisa?" },
    { speaker: 'you', text: "No. I don’t like to complain, but I felt ____ during my first winter here.", answer: "homesick", wrong: ["homeless", "seasick", "homesickness"], pt: "Não. Não gosto de reclamar, mas senti saudade de casa no meu primeiro inverno aqui." },
    { speaker: 'them', text: "Aw, kid. Come watch the game with me tonight. You’re part of the family now.", pt: "Ah, garoto. Vem assistir ao jogo comigo hoje. Agora você é da família." },
    { speaker: 'you', text: "Thanks, Mike. Maybe this place can be my home ____ from home.", answer: "away", wrong: ["way", "aware", "always"], pt: "Valeu, Mike. Talvez este lugar possa ser a minha segunda casa." },
    { speaker: 'them', text: "And the rent stays the same, right?", pt: "E o aluguel continua o mesmo, né?" },
    { speaker: 'you', text: "Lower it a little, and you get the best of both ____: a happy tenant and a hockey buddy.", answer: "worlds", wrong: ["words", "world", "whirls"], pt: "Abaixe um pouco, e você tem o melhor dos dois mundos: um inquilino feliz e um parceiro de hóquei." },
    { speaker: 'them', text: "Ha! Deal. Five percent off, and the heat gets fixed today.", pt: "Ha! Fechado. Cinco por cento de desconto, e o aquecimento é consertado hoje." },
  ],
}

export const torontoBosses: Dialogue[] = [boss1, boss2]
