import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Washington D.C. (B2): idioms and expressions, one long dialogue (a bike tour of the National Mall in cherry blossom
// season) and the boss conversations (a debate about term limits with an old senator and a complaint about his
// motorcade). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const washingtonPhrases: Sense[] = [
  p("Throw your hat in the ring", "θroʊ jɔːr hæt ɪn ðə rɪŋ", "θrəʊ jɔː hæt ɪn ðə rɪŋ", {
    definition: "announce that you will compete for something, especially in an election",
    definitionPt: "Anunciar que vai disputar algo, principalmente uma eleição.",
    translationPt: "Entrar na disputa, lançar-se candidato",
    example: { text: "The young mayor threw her ____ in the ring for the Senate.", answer: "hat", wrong: ["head", "hats", "cat"], pt: "A prefeita jovem se lançou candidata ao Senado." },
    topics: ['work'],
  }),
  p("Behind closed doors", "bɪˈhaɪnd kloʊzd dɔːrz", "bɪˈhaɪnd kləʊzd dɔːz", {
    definition: "in private, without the public knowing",
    definitionPt: "Em particular, sem o público saber.",
    translationPt: "A portas fechadas",
    example: { text: "The real decisions are made behind closed ____.", answer: "doors", wrong: ["door", "floors", "drawers"], pt: "As decisões de verdade são tomadas a portas fechadas." },
    topics: ['communication'],
  }),
  p("A hot potato", "ə hɑːt pəˈteɪtoʊ", "ə hɒt pəˈteɪtəʊ", {
    definition: "a problem or subject that is difficult and that nobody wants to deal with",
    definitionPt: "Um problema ou assunto difícil com que ninguém quer lidar.",
    translationPt: "Uma batata quente",
    example: { text: "The new tax is a political hot ____.", answer: "potato", wrong: ["potatoes", "tomato", "pot"], pt: "O imposto novo é uma batata quente política." },
    topics: ['communication'],
  }),
  p("Lame duck", "leɪm dʌk", "leɪm dʌk", {
    definition: "a politician who still has the job but little power, because someone else will soon take over",
    definitionPt: "Político que ainda está no cargo, mas com pouco poder, porque logo vai ser substituído.",
    translationPt: "Fim de mandato, político sem poder",
    example: { text: "After losing the election, the president is a lame ____ until January.", answer: "duck", wrong: ["dock", "ducks", "deck"], pt: "Depois de perder a eleição, o presidente fica de mãos atadas até janeiro." },
    topics: ['work'],
  }),
  p("Off the record", "ɔːf ðə ˈrekɚd", "ɒf ðə ˈrekɔːd", {
    definition: "said privately and not to be published or repeated",
    definitionPt: "Dito em particular, sem poder ser publicado nem repetido.",
    translationPt: "Em off, extraoficialmente",
    example: { text: "Can we speak off the ____ for a minute?", answer: "record", wrong: ["records", "report", "recorder"], pt: "Podemos falar em off por um minuto?" },
    topics: ['communication'],
  }),
  p("Under fire", "ˈʌndɚ faɪɚ", "ˈʌndə faɪə", {
    definition: "being strongly criticized",
    definitionPt: "Sendo muito criticado.",
    translationPt: "Sob ataque, na berlinda",
    example: { text: "The senator is under ____ for his comments.", answer: "fire", wrong: ["fair", "fires", "fur"], pt: "O senador está sendo muito criticado pelos comentários." },
    topics: ['communication'],
  }),
  p("Damage control", "ˈdæmɪdʒ kənˈtroʊl", "ˈdæmɪdʒ kənˈtrəʊl", {
    definition: "actions to make a bad situation less harmful, especially for someone’s image",
    definitionPt: "Ações para diminuir o estrago de uma situação ruim, principalmente para a imagem de alguém.",
    translationPt: "Contenção de danos",
    example: { text: "After the scandal, his team went into damage ____.", answer: "control", wrong: ["controls", "patrol", "contract"], pt: "Depois do escândalo, a equipe dele partiu para a contenção de danos." },
    topics: ['work'],
  }),
  p("Friends in high places", "frendz ɪn haɪ ˈpleɪsɪz", "frendz ɪn haɪ ˈpleɪsɪz", {
    definition: "people you know who have power and can help you",
    definitionPt: "Pessoas conhecidas que têm poder e podem ajudar você.",
    translationPt: "Amigos influentes, costas quentes",
    example: { text: "She got the job fast. She has friends in high ____.", answer: "places", wrong: ["place", "palaces", "spaces"], pt: "Ela conseguiu o emprego rápido. Ela tem amigos influentes." },
    topics: ['people'],
  }),
  p("Cover your tracks", "ˈkʌvɚ jɔːr træks", "ˈkʌvə jɔː træks", {
    definition: "hide what you did, so nobody can find out",
    definitionPt: "Esconder o que você fez para ninguém descobrir.",
    translationPt: "Apagar os rastros",
    example: { text: "He deleted the emails to cover his ____.", answer: "tracks", wrong: ["track", "trucks", "traces"], pt: "Ele apagou os e-mails para apagar os rastros." },
    topics: ['actions'],
  }),
  p("Sling mud", "slɪŋ mʌd", "slɪŋ mʌd", {
    definition: "say bad things, often untrue, about a rival to damage their reputation",
    definitionPt: "Falar mal de um rival, muitas vezes mentindo, para manchar a reputação dele.",
    translationPt: "Jogar lama, fazer campanha suja",
    example: { text: "Both candidates are slinging ____ on TV.", answer: "mud", wrong: ["mad", "mug", "muds"], pt: "Os dois candidatos estão jogando lama um no outro na TV." },
    topics: ['communication'],
  }),
  p("Win by a landslide", "wɪn baɪ ə ˈlændslaɪd", "wɪn baɪ ə ˈlændslaɪd", {
    definition: "win an election by a very large number of votes",
    definitionPt: "Ganhar uma eleição com uma quantidade enorme de votos.",
    translationPt: "Ganhar de lavada",
    example: { text: "She won by a ____: seventy percent of the votes.", answer: "landslide", wrong: ["landslides", "landside", "lifeline"], pt: "Ela ganhou de lavada: setenta por cento dos votos." },
    topics: ['work'],
  }),
  p("Too close to call", "tuː kloʊs tə kɔːl", "tuː kləʊs tə kɔːl", {
    definition: "so even that nobody can say yet who will win",
    definitionPt: "Tão equilibrado que ninguém pode dizer ainda quem vai ganhar.",
    translationPt: "Apertado demais para prever",
    example: { text: "At midnight, the election was still too close to ____.", answer: "call", wrong: ["cold", "calls", "coal"], pt: "À meia-noite, a eleição ainda estava apertada demais para prever." },
    topics: ['communication'],
  }),
  p("Muddy the waters", "ˈmʌdi ðə ˈwɔːtɚz", "ˈmʌdi ðə ˈwɔːtəz", {
    definition: "make a situation more confusing than it was",
    definitionPt: "Deixar uma situação mais confusa do que já era.",
    translationPt: "Embaralhar as coisas, confundir",
    example: { text: "Stop muddying the ____ with fake numbers.", answer: "waters", wrong: ["water", "matters", "walls"], pt: "Pare de embaralhar as coisas com números falsos." },
    topics: ['communication'],
  }),
  p("Grab the headlines", "ɡræb ðə ˈhedlaɪnz", "ɡræb ðə ˈhedlaɪnz", {
    definition: "get a lot of attention from newspapers and TV",
    definitionPt: "Chamar muita atenção dos jornais e da TV.",
    translationPt: "Virar manchete, ganhar as manchetes",
    example: { text: "Her speech will grab the ____ tomorrow.", answer: "headlines", wrong: ["headline", "deadlines", "headsets"], pt: "O discurso dela vai virar manchete amanhã." },
    topics: ['communication'],
  }),
  p("In the hot seat", "ɪn ðə hɑːt siːt", "ɪn ðə hɒt siːt", {
    definition: "in a position where you must answer difficult questions or take responsibility",
    definitionPt: "Numa posição em que você precisa responder perguntas difíceis ou assumir a responsabilidade.",
    translationPt: "Na berlinda, na cadeira elétrica",
    example: { text: "Today the minister is in the hot ____.", answer: "seat", wrong: ["sit", "seats", "sheet"], pt: "Hoje o ministro está na berlinda." },
    topics: ['work'],
  }),
]

const dlg1: Sense = dialogue("washington-bike-tour-of-the-mall", "A bike tour of the National Mall", {
  cefr: 'B2',
  summaryPt: "De bicicleta pelo National Mall com um guia: o Capitólio e a rotunda, o obelisco, as cerejeiras, uma passeata, a comitiva do presidente, o memorial de Lincoln e a história de Watergate",
  topics: ['places', 'transport'],
  dialogue: {
    scene: "It’s cherry blossom season, and you join a bike tour that goes from the Capitol to the Lincoln Memorial and the White House.",
    scenePt: "É época das cerejeiras em flor, e você entra num passeio de bicicleta que vai do Capitólio ao Memorial de Lincoln e à Casa Branca.",
    partner: { name: "Luis, a bike tour guide on the National Mall", icon: "🚲" },
    turns: [
      { speaker: 'them', text: "Ready to ride? We start here at the Capitol and go all the way to Lincoln.", pt: "Pronto para pedalar? Começamos aqui no Capitólio e vamos até o Lincoln." },
      { speaker: 'you', text: "Ready! We took a free tour of the ____ this morning, so now I want to see the rest.", answer: "Capitol", accepted: ["capitol"], wrong: ["capital", "Capitols", "capsule"], pt: "Pronto! Fizemos um passeio grátis pelo Capitólio hoje de manhã, então agora quero ver o resto." },
      { speaker: 'them', text: "Then you saw the big round room under the dome.", pt: "Então você viu a sala grande e redonda debaixo da cúpula." },
      { speaker: 'you', text: "Yes! We waited in the ____ for our guide. The ceiling is amazing.", answer: "rotunda", wrong: ["rotundas", "rotary", "tundra"], pt: "Sim! Esperamos o nosso guia na rotunda. O teto é incrível." },
      { speaker: 'them', text: "Now look straight ahead. What’s that tall white thing?", pt: "Agora olha lá na frente. O que é aquela coisa branca e alta?" },
      { speaker: 'you', text: "Easy. The Washington Monument is a giant white ____.", answer: "obelisk", wrong: ["obelisks", "basilisk", "oblong"], pt: "Fácil. O Monumento a Washington é um obelisco branco gigante." },
      { speaker: 'them', text: "Right. And look at all the pink trees around the water!", pt: "Isso. E olha todas essas árvores cor-de-rosa em volta da água!" },
      { speaker: 'you', text: "So beautiful. I read that Japan gave the city thousands of ____ trees in 1912.", answer: "cherry blossom", wrong: ["cherry blossoms", "cheery blossom", "cherry bottom"], pt: "Que lindo. Li que o Japão deu à cidade milhares de cerejeiras em 1912." },
      { speaker: 'them', text: "Careful, a big group with signs is coming. It’s a march for the climate.", pt: "Cuidado, um grupo grande com cartazes está vindo. É uma passeata pelo clima." },
      { speaker: 'you', text: "I see them. Thousands of ____ marched to the Capitol last week, too.", answer: "protesters", wrong: ["protester", "protectors", "professors"], pt: "Estou vendo. Milhares de manifestantes marcharam até o Capitólio na semana passada também." },
      { speaker: 'them', text: "That happens all the time here. Wait, the police are stopping everyone.", pt: "Isso acontece o tempo todo aqui. Espera, a polícia está parando todo mundo." },
      { speaker: 'you', text: "Look at all those black cars! The president’s ____ is passing; the street is closed.", answer: "motorcade", wrong: ["motorcades", "motorbike", "masquerade"], pt: "Olha todos esses carros pretos! A comitiva do presidente está passando; a rua está fechada." },
      { speaker: 'them', text: "Lucky you! Now let’s ride to the end of the Mall.", pt: "Que sorte a sua! Agora vamos pedalar até o fim do Mall." },
      { speaker: 'you', text: "Wow, Lincoln is huge. The Lincoln ____ is beautiful at night, right? Can we come back later?", answer: "Memorial", accepted: ["memorial"], wrong: ["memorials", "memory", "material"], pt: "Uau, o Lincoln é enorme. O Memorial de Lincoln é lindo à noite, né? Podemos voltar mais tarde?" },
      { speaker: 'them', text: "Sure. And over there, by the river, is the Watergate building.", pt: "Claro. E lá, perto do rio, fica o prédio Watergate." },
      { speaker: 'you', text: "Oh! The Watergate ____ happened in this city. A president lost his job.", answer: "scandal", wrong: ["scandals", "sandal", "candle"], pt: "Ah! O escândalo de Watergate aconteceu nesta cidade. Um presidente perdeu o cargo." },
      { speaker: 'them', text: "Exactly. Do you remember how it ended?", pt: "Exatamente. Lembra como acabou?" },
      { speaker: 'you', text: "Yes. Richard Nixon ____ in 1974 after a big scandal.", answer: "resigned", wrong: ["resign", "designed", "reigned"], pt: "Lembro. Richard Nixon renunciou em 1974 depois de um grande escândalo." },
      { speaker: 'them', text: "And two young reporters at a newspaper discovered everything.", pt: "E dois repórteres jovens de um jornal descobriram tudo." },
      { speaker: 'you', text: "Right. Two ____ discovered the scandal, and they became famous.", answer: "journalists", wrong: ["journalist", "journals", "jurists"], pt: "Isso. Dois jornalistas descobriram o escândalo e ficaram famosos." },
      { speaker: 'them', text: "They had a secret source inside the government.", pt: "Eles tinham uma fonte secreta dentro do governo." },
      { speaker: 'you', text: "I know. A ____ told the newspapers about the secret plan.", answer: "whistleblower", wrong: ["whistleblowers", "whistle", "glassblower"], pt: "Eu sei. Um denunciante contou aos jornais sobre o plano secreto." },
      { speaker: 'them', text: "Last stop: the White House. You can’t go in, but you can wave.", pt: "Última parada: a Casa Branca. Não dá para entrar, mas dá para acenar." },
      { speaker: 'you', text: "Hello, Mr. President! The ____ election happens every four years, so maybe I’ll wave to someone new next time.", answer: "presidential", wrong: ["president", "presidents", "residential"], pt: "Olá, senhor presidente! A eleição presidencial acontece a cada quatro anos, então talvez eu acene para outra pessoa da próxima vez." },
    ],
  },
})

export const washingtonDialogues: Sense[] = [dlg1]

const bob = { name: "Senador Bob Harlan, há 36 anos no cargo", icon: "🎙️" }

const boss1: Dialogue = {
  scene: "Senator Bob Harlan has been in the Senate for thirty-six years, and he is running again. Some people want term limits, a maximum number of years for each politician. He hates the idea and wants to debate it with you.",
  scenePt: "O senador Bob Harlan está no Senado há trinta e seis anos e vai se candidatar de novo. Tem gente que quer limitar os mandatos, com um número máximo de anos para cada político. Ele odeia a ideia e quer debater isso com você.",
  partner: bob,
  turns: [
    { speaker: 'them', text: "Thirty-six years in the Senate, and I’m running again! Some people want term limits. Nonsense! What do you think?", pt: "Trinta e seis anos no Senado, e vou me candidatar de novo! Tem gente que quer limite de mandatos. Bobagem! O que você acha?" },
    { speaker: 'you', text: "I think new people bring new ideas. There are three ____ for your seat this year, and they’re all young.", answer: "candidates", wrong: ["candidate", "candies", "candles"], pt: "Acho que gente nova traz ideias novas. Há três candidatos à sua vaga neste ano, e todos são jovens." },
    { speaker: 'them', text: "Young! They don’t know how Washington works.", pt: "Jovens! Eles não sabem como Washington funciona." },
    { speaker: 'you', text: "Maybe that’s good. And the latest ____ shows the senator is losing. That senator is you.", answer: "poll", wrong: ["pole", "polls", "pool"], pt: "Talvez isso seja bom. E a última pesquisa mostra que o senador está perdendo. Esse senador é você." },
    { speaker: 'them', text: "Polls are wrong all the time. I have experience!", pt: "Pesquisa erra o tempo todo. Eu tenho experiência!" },
    { speaker: 'you', text: "Experience is important. But a ____ for the oil companies took the senator to dinner last week. Again, that’s you.", answer: "lobbyist", wrong: ["lobbyists", "lobster", "hobbyist"], pt: "Experiência é importante. Mas um lobista das petrolíferas levou o senador para jantar na semana passada. De novo, é você." },
    { speaker: 'them', text: "That was just a friendly dinner!", pt: "Foi só um jantar entre amigos!" },
    { speaker: 'you', text: "Politicians must be ____ to the voters, not to their dinner friends.", answer: "accountable", wrong: ["countable", "accounted", "acceptable"], pt: "Os políticos precisam prestar contas aos eleitores, não aos amigos de jantar." },
    { speaker: 'them', text: "I am! People vote for me every six years.", pt: "E eu presto! O povo vota em mim a cada seis anos." },
    { speaker: 'you', text: "That’s true, but it’s very hard to win against someone with so much money and so many friends.", pt: "É verdade, mas é muito difícil ganhar de alguém com tanto dinheiro e tantos amigos.", wrong: ["That’s true, but it’s very hard win against someone with so many money and so much friends.", "Is true, but it’s very difficult to win of someone with so much money and so many friend.", "That’s truth, but it’s very hard to winning against somebody with such money and such friends."] },
    { speaker: 'them', text: "Well, I do have a lot of friends. Good friends!", pt: "Bom, eu tenho muitos amigos mesmo. Bons amigos!" },
    { speaker: 'you', text: "Yes. People say his ____ friends got him the job. They mean you.", answer: "influential", wrong: ["influence", "influenza", "inflatable"], pt: "Pois é. Dizem que os amigos influentes dele arrumaram o cargo para ele. Estão falando de você." },
    { speaker: 'them', text: "Rumors! And only the other party wants term limits, just to get rid of me.", pt: "Boatos! E só o outro partido quer limite de mandatos, só para se livrar de mim." },
    { speaker: 'you', text: "Not only them. In the House, the bill passed with ____ support.", answer: "bipartisan", wrong: ["partisan", "bipolar", "artisan"], pt: "Não só eles. Na Câmara, o projeto passou com apoio dos dois partidos." },
    { speaker: 'them', text: "Bah. And that debate on TV last night was a circus.", pt: "Ah. E aquele debate na TV ontem à noite foi um circo." },
    { speaker: 'you', text: "I agree. The debate on TV was very ____. Everybody was shouting and nobody was listening.", answer: "partisan", wrong: ["bipartisan", "parisian", "partial"], pt: "Concordo. O debate na TV foi muito faccioso. Todo mundo gritava e ninguém escutava." },
    { speaker: 'them', text: "So you think I should go home and play golf?", pt: "Então você acha que eu devia ir para casa jogar golfe?" },
    { speaker: 'you', text: "Before the Senate, you ____ the state for eight years. That’s a lot of power for one person.", answer: "governed", wrong: ["govern", "governor", "covered"], pt: "Antes do Senado, você governou o estado por oito anos. É muito poder para uma pessoa só." },
    { speaker: 'them', text: "Hmm. You argue well. Maybe this will be my last campaign.", pt: "Hmm. Você argumenta bem. Talvez esta seja a minha última campanha." },
    { speaker: 'you', text: "Thank you, senator. And you answered the hard question ____.", answer: "diplomatically", wrong: ["diplomatic", "dramatically", "democratically"], pt: "Obrigado, senador. E você respondeu à pergunta difícil com diplomacia." },
    { speaker: 'them', text: "Thirty-six years of practice! You may go on.", pt: "Trinta e seis anos de prática! Pode seguir viagem." },
  ],
}

const boss2: Dialogue = {
  scene: "Yesterday, the police closed the street for the senator’s cars, and your motorhome was stuck for two hours. You missed the Capitol tour you had tickets for. Today you find the senator at a café.",
  scenePt: "Ontem, a polícia fechou a rua para os carros do senador, e o seu motorhome ficou preso por duas horas. Você perdeu o passeio pelo Capitólio para o qual tinha ingresso. Hoje você encontra o senador num café.",
  partner: bob,
  turns: [
    { speaker: 'them', text: "You again! What is it this time?", pt: "Você de novo! O que foi desta vez?" },
    { speaker: 'you', text: "Yesterday, we waited two hours for your ____ to go by. My motorhome couldn’t move.", answer: "motorcade", wrong: ["motorcades", "motorbike", "masquerade"], pt: "Ontem, esperamos duas horas a sua comitiva passar. O meu motorhome não conseguia sair do lugar." },
    { speaker: 'them', text: "Security, my friend. I’m a very important man.", pt: "Segurança, meu amigo. Sou um homem muito importante." },
    { speaker: 'you', text: "Because of that, I missed my tour of the Capitol. I had tickets for ten o’clock.", pt: "Por causa disso, perdi o meu passeio pelo Capitólio. Eu tinha ingresso para as dez horas.", wrong: ["Because that, I lost my tour in the Capitol. I had tickets to ten hours.", "For cause of that, I missed my tour of Capitol. I have had tickets for the ten o’clock.", "Because of this, I was missing my tour of the Capitol. I had ticket at ten o’clocks."] },
    { speaker: 'them', text: "Not my problem. Call my office.", pt: "Não é problema meu. Ligue para o meu gabinete." },
    { speaker: 'you', text: "I did. A ____ for the senator said he was sick. But you were in the motorcade!", answer: "spokesperson", wrong: ["spokespeople", "salesperson", "sportsperson"], pt: "Eu liguei. Um porta-voz do senador disse que ele estava doente. Mas você estava na comitiva!" },
    { speaker: 'them', text: "Ah... well... I felt better in the afternoon.", pt: "Ah... bem... Eu melhorei à tarde." },
    { speaker: 'you', text: "Really? Someone ____ the report to the newspapers: you were playing golf.", answer: "leaked", wrong: ["leak", "licked", "linked"], pt: "Sério? Alguém vazou o relatório para os jornais: você estava jogando golfe." },
    { speaker: 'them', text: "Golf is a kind of medicine!", pt: "Golfe é um tipo de remédio!" },
    { speaker: 'you', text: "Careful, senator. Tomorrow’s ____ will be about the senator who lied about being sick.", answer: "headline", wrong: ["headlines", "deadline", "headland"], pt: "Cuidado, senador. A manchete de amanhã vai ser sobre o senador que mentiu que estava doente." },
    { speaker: 'them', text: "You wouldn’t call a reporter!", pt: "Você não ligaria para um repórter!" },
    { speaker: 'you', text: "Well, my cousin is a ____ at a local paper. Just saying.", answer: "journalist", wrong: ["journalists", "journal", "jeweler"], pt: "Bom, o meu primo é jornalista num jornal local. Só comentando." },
    { speaker: 'them', text: "OK, OK. Let’s talk. What do you want?", pt: "Tá, tá. Vamos conversar. O que você quer?" },
    { speaker: 'you', text: "First, can we speak off the ____ for a minute?", answer: "record", wrong: ["records", "report", "recorder"], pt: "Primeiro, podemos falar em off por um minuto?" },
    { speaker: 'them', text: "Of course. Off the record. And one of my interns can give your group a private tour tomorrow.", pt: "Claro. Em off. E um dos meus estagiários pode fazer um passeio particular com o seu grupo amanhã." },
    { speaker: 'you', text: "Great. Every summer, thousands of ____ come to work in Congress, so I’m sure you have one free.", answer: "interns", wrong: ["intern", "internals", "inmates"], pt: "Ótimo. Todo verão, milhares de estagiários vêm trabalhar no Congresso, então com certeza você tem um livre." },
    { speaker: 'them', text: "Ha! Anything else?", pt: "Ha! Mais alguma coisa?" },
    { speaker: 'you', text: "Yes. I want to look up at the painting on the ceiling of the ____. I missed it yesterday.", answer: "rotunda", wrong: ["rotundas", "rotary", "tundra"], pt: "Sim. Quero olhar para cima, para a pintura no teto da rotunda. Perdi ontem." },
    { speaker: 'them', text: "Done. And lunch in the Senate dining room. Deal?", pt: "Feito. E almoço no restaurante do Senado. Fechado?" },
    { speaker: 'you', text: "Deal. Your answer was very ____, senator.", answer: "diplomatic", wrong: ["diplomatically", "diplomat", "dramatic"], pt: "Fechado. A sua resposta foi muito diplomática, senador." },
    { speaker: 'them', text: "Thirty-six years of practice, my friend!", pt: "Trinta e seis anos de prática, meu amigo!" },
  ],
}

export const washingtonBosses: Dialogue[] = [boss1, boss2]
