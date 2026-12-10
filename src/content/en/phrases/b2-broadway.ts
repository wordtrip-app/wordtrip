import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Broadway (B2): idioms and expressions, one long dialogue (a backstage tour with a stagehand) and the boss
// conversations (a debate about ticket prices with a box office manager who used to be an actress, and a seat behind a
// pole on a night when the star was replaced). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const broadwayPhrases: Sense[] = [
  p("In the spotlight", "ɪn ðə ˈspɑːtlaɪt", "ɪn ðə ˈspɒtlaɪt", {
    definition: "receiving a lot of attention from the public or the media",
    definitionPt: "Recebendo muita atenção do público ou da imprensa.",
    translationPt: "Sob os holofotes, em evidência",
    example: { text: "After the award, the young actress was in the ____.", answer: "spotlight", wrong: ["spotlights", "spotless", "flashlight"], pt: "Depois do prêmio, a jovem atriz ficou sob os holofotes." },
    topics: ['people'],
  }),
  p("Behind the scenes", "bɪˈhaɪnd ðə siːnz", "bɪˈhaɪnd ðə siːnz", {
    definition: "in private, where the public can’t see the work that is happening",
    definitionPt: "Em particular, onde o público não vê o trabalho que acontece.",
    translationPt: "Nos bastidores",
    example: { text: "Hundreds of people work behind the ____.", answer: "scenes", wrong: ["scene", "seams", "screens"], pt: "Centenas de pessoas trabalham nos bastidores." },
    topics: ['work'],
  }),
  p("Get your big break", "ɡet jɔːr bɪɡ breɪk", "ɡet jɔː bɪɡ breɪk", {
    definition: "get the important chance that starts your success",
    definitionPt: "Conseguir a chance importante que dá início ao seu sucesso.",
    translationPt: "Ter a grande chance",
    example: { text: "She waited ten years for her big ____.", answer: "break", wrong: ["brake", "breaks", "bread"], pt: "Ela esperou dez anos pela grande chance." },
    topics: ['work'],
  }),
  p("A tough act to follow", "ə tʌf ækt tə ˈfɑːloʊ", "ə tʌf ækt tə ˈfɒləʊ", {
    definition: "someone or something so good that it is hard for the next person or thing to be as good",
    definitionPt: "Alguém ou algo tão bom que é difícil para o próximo ser igual.",
    translationPt: "Difícil de superar",
    example: { text: "Last year’s show was amazing. It’s a tough act to ____.", answer: "follow", wrong: ["fellow", "follows", "swallow"], pt: "O espetáculo do ano passado foi incrível. Vai ser difícil de superar." },
    topics: ['descriptions'],
  }),
  p("Hit the right note", "hɪt ðə raɪt noʊt", "hɪt ðə raɪt nəʊt", {
    definition: "say or do something in exactly the right way for the situation",
    definitionPt: "Dizer ou fazer algo exatamente do jeito certo para a situação.",
    translationPt: "Acertar o tom",
    example: { text: "Your speech hit the right ____: funny but serious.", answer: "note", wrong: ["notes", "nose", "vote"], pt: "O seu discurso acertou o tom: engraçado, mas sério." },
    topics: ['communication'],
  }),
  p("Waiting in the wings", "ˈweɪtɪŋ ɪn ðə wɪŋz", "ˈweɪtɪŋ ɪn ðə wɪŋz", {
    definition: "ready to take someone’s place or to act when the moment comes",
    definitionPt: "Pronto para ocupar o lugar de alguém ou agir quando chegar a hora.",
    translationPt: "Esperando a sua vez",
    example: { text: "The old manager is leaving, and his assistant is waiting in the ____.", answer: "wings", wrong: ["wing", "winds", "kings"], pt: "O velho gerente está saindo, e o assistente dele está esperando a vez dele." },
    note: "“Wings” são as coxias, as laterais escondidas do palco.",
    topics: ['work'],
  }),
  p("Ham it up", "hæm ɪt ʌp", "hæm ɪt ʌp", {
    definition: "act in a silly, exaggerated way to be funny or get attention",
    definitionPt: "Agir de um jeito bobo e exagerado para ser engraçado ou chamar atenção.",
    translationPt: "Fazer palhaçada, exagerar de propósito",
    example: { text: "My uncle loves to ____ it up for the camera.", answer: "ham", wrong: ["harm", "hum", "jam"], pt: "O meu tio adora fazer palhaçada para a câmera." },
    topics: ['actions'],
  }),
  p("Take center stage", "teɪk ˈsentər steɪdʒ", "teɪk ˈsentə steɪdʒ", {
    definition: "become the most important person or subject",
    definitionPt: "Virar a pessoa ou o assunto mais importante.",
    translationPt: "Ser o centro das atenções",
    example: { text: "Climate change took center ____ at the meeting.", answer: "stage", wrong: ["stages", "state", "page"], pt: "A mudança climática foi o centro das atenções na reunião." },
    topics: ['communication'],
  }),
  p("Strike a chord", "straɪk ə kɔːrd", "straɪk ə kɔːd", {
    definition: "make people feel something because it is familiar or important to them",
    definitionPt: "Fazer as pessoas sentirem algo por ser familiar ou importante para elas.",
    translationPt: "Tocar fundo, mexer com as pessoas",
    example: { text: "The song struck a ____ with many immigrants.", answer: "chord", wrong: ["cord", "chords", "choir"], pt: "A música tocou fundo em muitos imigrantes." },
    topics: ['feelings'],
  }),
  p("Face the music", "feɪs ðə ˈmjuːzɪk", "feɪs ðə ˈmjuːzɪk", {
    definition: "accept the bad results of something you did",
    definitionPt: "Aceitar as consequências ruins de algo que você fez.",
    translationPt: "Encarar as consequências",
    example: { text: "You broke the window. Now you have to face the ____.", answer: "music", wrong: ["musical", "muse", "magic"], pt: "Você quebrou a janela. Agora tem que encarar as consequências." },
    topics: ['actions'],
  }),
  p("Make a song and dance about", "meɪk ə sɔːŋ ənd dæns əˈbaʊt", "meɪk ə sɒŋ ənd dɑːns əˈbaʊt", {
    definition: "complain or make a fuss about something unimportant",
    definitionPt: "Reclamar ou fazer um escândalo por algo sem importância.",
    translationPt: "Fazer tempestade em copo d’água",
    example: { text: "It’s a small mistake. Don’t make a song and ____ about it.", answer: "dance", wrong: ["dancer", "dense", "chance"], pt: "É um errinho. Não faça tempestade em copo d’água." },
    topics: ['communication'],
  }),
  p("It's curtains for", "ɪts ˈkɝːtənz fɔːr", "ɪts ˈkɜːtənz fɔː", {
    definition: "this is the end for someone or something",
    definitionPt: "É o fim para alguém ou algo.",
    translationPt: "É o fim para",
    example: { text: "If the reviews are bad, it’s ____ for the show.", answer: "curtains", wrong: ["curtain", "certains", "captains"], pt: "Se as críticas forem ruins, é o fim para o espetáculo." },
    topics: ['time'],
  }),
  p("Stage fright", "steɪdʒ fraɪt", "steɪdʒ fraɪt", {
    definition: "nervousness before or during a performance in front of an audience",
    definitionPt: "Nervosismo antes ou durante uma apresentação na frente do público.",
    translationPt: "Medo de palco",
    example: { text: "Even famous singers get stage ____.", answer: "fright", wrong: ["flight", "fight", "frights"], pt: "Até cantores famosos têm medo de palco." },
    topics: ['feelings'],
  }),
  p("Knock 'em dead", "nɑːk əm ded", "nɒk əm ded", {
    definition: "said to wish someone luck before a performance: impress them a lot",
    definitionPt: "Diz-se para desejar sorte antes de uma apresentação: impressione muito.",
    translationPt: "Arrasa!",
    example: { text: "Good luck tonight! Knock ’em ____!", answer: "dead", wrong: ["died", "death", "deaf"], pt: "Boa sorte hoje à noite! Arrasa!" },
    note: "Gente de teatro também diz “Break a leg!” para desejar sorte.",
    topics: ['greetings'],
  }),
  p("Go off without a hitch", "ɡoʊ ɔːf wɪˈðaʊt ə hɪtʃ", "ɡəʊ ɒf wɪˈðaʊt ə hɪtʃ", {
    definition: "happen exactly as planned, with no problems",
    definitionPt: "Acontecer exatamente como planejado, sem problemas.",
    translationPt: "Correr sem nenhum problema",
    example: { text: "The wedding went off without a ____.", answer: "hitch", wrong: ["hitches", "itch", "pitch"], pt: "O casamento correu sem nenhum problema." },
    topics: ['actions'],
  }),
]

const dlg1: Sense = dialogue("broadway-backstage-tour", "A backstage tour on Broadway", {
  cefr: 'B2',
  summaryPt: "Com um contrarregra nos bastidores: a porta dos artistas, os objetos de cena, o camarim da estrela, o fosso da orquestra, a abertura, a substituta, o elenco de apoio, a coreógrafa, um caco improvisado e os aplausos de pé",
  topics: ['hobbies', 'work'],
  dialogue: {
    scene: "The morning after you saw a musical, a stagehand gives you a tour behind the stage of the same theater.",
    scenePt: "Na manhã depois de você ver um musical, um contrarregra faz um tour com você por trás do palco do mesmo teatro.",
    partner: { name: "Leo, a Broadway stagehand", icon: "🎭" },
    turns: [
      { speaker: 'them', text: "Good morning! Come in through here. This is the actors’ entrance.", pt: "Bom dia! Entre por aqui. Esta é a entrada dos atores." },
      { speaker: 'you', text: "I know this door! Last night, after the show, we waited at the ____ for autographs.", answer: "stage door", wrong: ["stage doors", "stair door", "stage dour"], pt: "Eu conheço esta porta! Ontem à noite, depois do espetáculo, a gente esperou na porta dos artistas para pegar autógrafos." },
      { speaker: 'them', text: "Ha! Did you get any?", pt: "Ha! Conseguiu algum?" },
      { speaker: 'you', text: "Two! And we loved the show. It was so much fun.", pt: "Dois! E a gente adorou o espetáculo. Foi muito divertido.", wrong: ["Two! And we loved the show. It was so much funny.", "Two! And we loved the show. It was very much fun.", "Two! And we loved the show. It was so many fun."] },
      { speaker: 'them', text: "Glad to hear it. Now, look at this long table. Cups, letters, swords, flowers…", pt: "Que bom. Agora, olhe esta mesa comprida. Xícaras, cartas, espadas, flores…" },
      { speaker: 'you', text: "So all the ____ are on a table behind the stage!", answer: "props", wrong: ["prop", "drops", "crops"], pt: "Então todos os objetos de cena ficam numa mesa atrás do palco!" },
      { speaker: 'them', text: "Every object has its place. If one is missing, the scene is in trouble.", pt: "Cada objeto tem o seu lugar. Se um faltar, a cena fica em apuros." },
      { speaker: 'you', text: "And you change the scenery too? I couldn’t see anyone last night.", pt: "E vocês mudam o cenário também? Não vi ninguém ontem à noite.", wrong: ["And you change the scenery too? I couldn’t saw anyone last night.", "And you change the scenery too? I could not see nobody last night.", "And you changes the scenery too? I couldn’t see anyone last night."] },
      { speaker: 'them', text: "That’s the idea! We wear black.", pt: "Essa é a ideia! A gente se veste de preto." },
      { speaker: 'you', text: "I get it. The ____ move the furniture in the dark.", answer: "stagehands", wrong: ["stagehand", "stage hands", "standstills"], pt: "Entendi. Os contrarregras mudam os móveis no escuro." },
      { speaker: 'them', text: "Exactly. Now, this door with the gold star…", pt: "Exatamente. Agora, esta porta com a estrela dourada…" },
      { speaker: 'you', text: "Wow, the star has a ____ with her name on the door.", answer: "dressing room", wrong: ["dressing rooms", "dining room", "dressed room"], pt: "Uau, a estrela tem um camarim com o nome dela na porta." },
      { speaker: 'them', text: "Yes, but she wasn’t here last night. She was sick.", pt: "Sim, mas ela não estava aqui ontem à noite. Ela estava doente." },
      { speaker: 'you', text: "Oh! So the star was sick, so her ____ played the role? She was amazing!", answer: "understudy", wrong: ["understudies", "understood", "undertaker"], pt: "Ah! Então a estrela estava doente, e a substituta fez o papel? Ela estava incrível!" },
      { speaker: 'them', text: "She was. She knows every song and every step.", pt: "Estava. Ela sabe cada música e cada passo." },
      { speaker: 'you', text: "Yes, the understudy sang ____. Nobody noticed the difference.", answer: "flawlessly", wrong: ["flawless", "lawlessly", "flatly"], pt: "Sim, a substituta cantou impecavelmente. Ninguém notou a diferença." },
      { speaker: 'them', text: "Normally, she sings in the group, with the other dancers.", pt: "Normalmente, ela canta no grupo, com os outros dançarinos." },
      { speaker: 'you', text: "So she sings in the ____ and dances in every scene. That’s a lot of work!", answer: "ensemble", wrong: ["ensembles", "assemble", "resemble"], pt: "Então ela canta no elenco de apoio e dança em todas as cenas. É muito trabalho!" },
      { speaker: 'them', text: "And the rehearsals are hard. Our dance teacher is very strict.", pt: "E os ensaios são puxados. A nossa professora de dança é muito exigente." },
      { speaker: 'you', text: "I heard the ____ made the dancers repeat the step fifty times!", answer: "choreographer", wrong: ["choreographers", "choreography", "photographer"], pt: "Ouvi dizer que a coreógrafa fez os dançarinos repetirem o passo cinquenta vezes!" },
      { speaker: 'them', text: "Ha! Sometimes a hundred. Now look down here, in front of the stage.", pt: "Ha! Às vezes cem. Agora olhe aqui embaixo, na frente do palco." },
      { speaker: 'you', text: "I see! The musicians play in the ____, under the stage.", answer: "orchestra pit", wrong: ["orchestra pits", "orchestra seat", "orchard pit"], pt: "Entendi! Os músicos tocam no fosso da orquestra, embaixo do palco." },
      { speaker: 'them', text: "Twenty-two musicians in that little space. They start the whole show.", pt: "Vinte e dois músicos naquele espacinho. São eles que começam o espetáculo." },
      { speaker: 'you', text: "Right. Last night, the lights went down, and the orchestra played the ____.", answer: "overture", wrong: ["overtures", "overtime", "adventure"], pt: "Isso. Ontem à noite, as luzes se apagaram, e a orquestra tocou a abertura." },
      { speaker: 'them', text: "Did you notice anything strange in the second act?", pt: "Você notou algo estranho no segundo ato?" },
      { speaker: 'you', text: "Yes! An actor dropped a ____ in the middle of the scene.", answer: "prop", wrong: ["props", "drop", "crop"], pt: "Sim! Um ator derrubou um objeto de cena no meio da cena." },
      { speaker: 'them', text: "And then?", pt: "E aí?" },
      { speaker: 'you', text: "Then the actor forgot his line and ____ a joke. Everyone laughed!", answer: "ad-libbed", wrong: ["ad-lib", "ad-libs", "add-lipped"], pt: "Aí o ator esqueceu a fala e improvisou uma piada. Todo mundo riu!" },
      { speaker: 'them', text: "Ha! That joke wasn’t in the script. And the end?", pt: "Ha! Aquela piada não estava no roteiro. E o final?" },
      { speaker: 'you', text: "Wonderful. At the end, the cast got a ____.", answer: "standing ovation", wrong: ["standing ovations", "sitting ovation", "standing oration"], pt: "Maravilhoso. No final, o elenco foi aplaudido de pé." },
      { speaker: 'them', text: "Every night. It never gets old.", pt: "Toda noite. Nunca cansa." },
      { speaker: 'you', text: "I can imagine. We took photos during the ____.", answer: "curtain call", wrong: ["curtain calls", "certain call", "curtain wall"], pt: "Imagino. A gente tirou fotos durante o agradecimento final." },
    ],
  },
})

export const broadwayDialogues: Sense[] = [dlg1]

const vivienne = { name: "Vivienne, a gerente da bilheteria", icon: "🎟️" }

const boss1: Dialogue = {
  scene: "Vivienne was a Broadway actress for thirty years. Now she runs the box office and thinks the tickets are worth every cent. You think theater is getting too expensive for normal people. She loves a good debate.",
  scenePt: "A Vivienne foi atriz da Broadway por trinta anos. Agora ela cuida da bilheteria e acha que os ingressos valem cada centavo. Você acha que o teatro está ficando caro demais para pessoas comuns. Ela adora um bom debate.",
  partner: vivienne,
  turns: [
    { speaker: 'them', text: "Two hundred and fifty dollars, darling. That’s the price of magic.", pt: "Duzentos e cinquenta dólares, querido. Esse é o preço da magia." },
    { speaker: 'you', text: "Magic shouldn’t cost a week’s salary. Most families can’t pay that.", pt: "Magia não deveria custar o salário de uma semana. A maioria das famílias não consegue pagar isso.", wrong: ["Magic shouldn’t to cost a week’s salary. Most families can’t pay that.", "Magic shouldn’t cost a week salary. Most of families can’t pay that.", "Magic don’t should cost a week’s salary. Most families can’t paying that."] },
    { speaker: 'them', text: "Broadway is expensive to make! Costumes, sets, forty actors…", pt: "A Broadway é cara de fazer! Figurinos, cenários, quarenta atores…" },
    { speaker: 'you', text: "I know, I know. But last night the sword was just a plastic ____!", answer: "prop", wrong: ["props", "drop", "crop"], pt: "Eu sei, eu sei. Mas ontem à noite a espada era só um objeto de cena de plástico!" },
    { speaker: 'them', text: "Ha! Props are cheap. Stars are not. People pay to see famous faces.", pt: "Ha! Objetos de cena são baratos. Estrelas, não. As pessoas pagam para ver rostos famosos." },
    { speaker: 'you', text: "Sure, the new play has a ____ cast. But students can’t pay to see it.", answer: "star-studded", wrong: ["star-struck", "studded", "star-shaped"], pt: "Claro, a peça nova tem um elenco cheio de estrelas. Mas estudantes não conseguem pagar para ver." },
    { speaker: 'them', text: "Students can try the ticket lottery!", pt: "Estudantes podem tentar o sorteio de ingressos!" },
    { speaker: 'you', text: "The lottery? “Tonight’s show is ____, but you can try the lottery.” I heard that five times, and I never won.", answer: "sold-out", wrong: ["sold", "sell-out", "sold-off"], pt: "O sorteio? “O espetáculo de hoje está esgotado, mas você pode tentar o sorteio.” Ouvi isso cinco vezes e nunca ganhei." },
    { speaker: 'them', text: "Then come to an afternoon show. They’re cheaper.", pt: "Então venha numa sessão da tarde. São mais baratas." },
    { speaker: 'you', text: "True, tickets for the Wednesday ____ are cheaper. But people work on Wednesdays.", answer: "matinee", wrong: ["matinees", "martini", "marine"], pt: "É verdade, os ingressos da matinê de quarta são mais baratos. Mas as pessoas trabalham na quarta." },
    { speaker: 'them', text: "If you really love theater, you find a way!", pt: "Quem ama teatro de verdade dá um jeito!" },
    { speaker: 'you', text: "Some people do. But tickets are ____ expensive now, and the audience is getting older and richer.", answer: "breathtakingly", wrong: ["breathtaking", "breathlessly", "breathingly"], pt: "Alguns dão. Mas os ingressos estão caros de tirar o fôlego, e a plateia está ficando mais velha e mais rica." },
    { speaker: 'them', text: "Hmph. When I was an actress, we performed for anyone with a dollar.", pt: "Hum. Quando eu era atriz, a gente se apresentava para qualquer um com um dólar." },
    { speaker: 'you', text: "That’s my point! Theater should be for everyone, not only for tourists with credit cards.", pt: "É isso que eu digo! O teatro deveria ser para todo mundo, não só para turistas com cartão de crédito.", wrong: ["That’s my point! Theater should be for everyone, not only for tourists with credits cards.", "That’s my point! Theater should to be for everyone, not only for tourists with credit cards.", "That’s my point! Theater should be for everybody, not only to tourists with credit card."] },
    { speaker: 'them', text: "So what’s your solution, Mr. Smart?", pt: "E qual é a sua solução, Sr. Espertinho?" },
    { speaker: 'you', text: "Keep some cheap seats every night. We sat in the last row of the ____, and the view was fine.", answer: "mezzanine", wrong: ["mezzanines", "magazine", "medicine"], pt: "Guarde alguns lugares baratos toda noite. A gente sentou na última fileira do mezanino, e a vista estava ótima." },
    { speaker: 'them', text: "The last row! You could barely see the faces!", pt: "A última fileira! Mal dava para ver os rostos!" },
    { speaker: 'you', text: "Maybe, but the final song is ____ beautiful from every seat.", answer: "hauntingly", wrong: ["haunting", "hunting", "hauntedly"], pt: "Talvez, mas a música final é de uma beleza que não sai da cabeça de qualquer lugar." },
    { speaker: 'them', text: "Hmm. And how do we pay the actors?", pt: "Hum. E como a gente paga os atores?" },
    { speaker: 'you', text: "If more young people come, the show runs for years. That’s how it becomes the most ____ show in Broadway history.", answer: "long-running", wrong: ["long-run", "long-ranged", "running-long"], pt: "Se mais jovens vierem, o espetáculo fica anos em cartaz. É assim que ele vira o espetáculo há mais tempo em cartaz na história da Broadway." },
    { speaker: 'them', text: "Ha! You should be a producer. Fine, I’ll talk to the owners about cheaper seats.", pt: "Ha! Você deveria ser produtor. Tá bom, vou falar com os donos sobre lugares mais baratos." },
    { speaker: 'you', text: "Bravo, Vivienne! You hit the right ____.", answer: "note", wrong: ["notes", "nose", "vote"], pt: "Bravo, Vivienne! Você acertou o tom." },
    { speaker: 'them', text: "Darling, I always do.", pt: "Querido, eu sempre acerto." },
  ],
}

const boss2: Dialogue = {
  scene: "You finally bought tickets for a famous musical, but your seat is behind a big pole, and the star was replaced without any warning. At intermission, you go to the box office. Vivienne is there.",
  scenePt: "Você finalmente comprou ingressos para um musical famoso, mas o seu lugar fica atrás de uma pilastra grande, e a estrela foi substituída sem nenhum aviso. No intervalo, você vai até a bilheteria. A Vivienne está lá.",
  partner: vivienne,
  turns: [
    { speaker: 'them', text: "Back again, darling? The second act starts in ten minutes. What’s the problem?", pt: "De volta, querido? O segundo ato começa em dez minutos. Qual é o problema?" },
    { speaker: 'you', text: "There’s a huge pole in front of my seat. I can only see half of the stage.", pt: "Tem uma pilastra enorme na frente do meu lugar. Só consigo ver metade do palco.", wrong: ["There’s a huge pole in front of my seat. I only can see half of the stage.", "There’s a huge pole in front my seat. I can only to see half of the stage.", "There are a huge pole in front of my seat. I can only see the half of stage."] },
    { speaker: 'them', text: "Ah, seat K12. Partial view. It was written on your ticket. In very small letters.", pt: "Ah, poltrona K12. Visão parcial. Estava escrito no seu ingresso. Em letras bem pequenas." },
    { speaker: 'you', text: "Very small indeed! And that’s not all. The star was sick, so her ____ played the role.", answer: "understudy", wrong: ["understudies", "understood", "undertaker"], pt: "Bem pequenas mesmo! E não é só isso. A estrela estava doente, então a substituta fez o papel." },
    { speaker: 'them', text: "That happens. Our understudies are excellent.", pt: "Isso acontece. As nossas substitutas são excelentes." },
    { speaker: 'you', text: "She is excellent. The understudy sang ____ in the first act.", answer: "flawlessly", wrong: ["flawless", "lawlessly", "flatly"], pt: "Ela é excelente. A substituta cantou impecavelmente no primeiro ato." },
    { speaker: 'them', text: "Then what’s the problem?", pt: "Então qual é o problema?" },
    { speaker: 'you', text: "Nobody told us. I read the actors’ names in the ____ and saw a different name!", answer: "playbill", wrong: ["playbills", "playground", "paybill"], pt: "Ninguém nos avisou. Li o nome dos atores no programa e vi outro nome!" },
    { speaker: 'them', text: "There was a little paper inside it. That’s normal on Broadway.", pt: "Tinha um papelzinho dentro. Isso é normal na Broadway." },
    { speaker: 'you', text: "Normal or not, I paid two hundred dollars to look at a pole. I’d like different seats, please.", pt: "Normal ou não, paguei duzentos dólares para olhar uma pilastra. Eu queria outros lugares, por favor.", wrong: ["Normal or not, I paid two hundred dollars for look at a pole. I’d like different seats, please.", "Normal or not, I payed two hundreds dollars to look at a pole. I’d like different seats, please.", "Normal or not, I paid two hundred dollars to look at a pole. I’d like to different seats, please."] },
    { speaker: 'them', text: "Darling, every seat is taken. This show has been full since it opened.", pt: "Querido, todos os lugares estão ocupados. Este espetáculo está lotado desde a estreia." },
    { speaker: 'you', text: "Really? Every night of the first month was a ____, but this show is two years old.", answer: "sellout", wrong: ["sell-off", "sellouts", "seller"], pt: "Sério? Todas as noites do primeiro mês tiveram ingressos esgotados, mas este espetáculo tem dois anos." },
    { speaker: 'them', text: "OK, OK. Maybe there are a few seats for tomorrow’s matinee.", pt: "Tá, tá. Talvez tenha alguns lugares para a matinê de amanhã." },
    { speaker: 'you', text: "Tomorrow we leave. But we bought drinks during the ____, and I saw empty seats upstairs.", answer: "intermission", wrong: ["intermissions", "interruption", "admission"], pt: "Amanhã a gente vai embora. Mas a gente comprou bebidas durante o intervalo, e eu vi lugares vazios lá em cima." },
    { speaker: 'them', text: "Empty seats upstairs… in the front row?", pt: "Lugares vazios lá em cima… na primeira fileira?" },
    { speaker: 'you', text: "Yes! Seats in the front ____ have the best view of the dancing.", answer: "mezzanine", wrong: ["mezzanines", "magazine", "medicine"], pt: "Sim! Os lugares na frente do mezanino têm a melhor vista das danças." },
    { speaker: 'them', text: "Those are our best seats, darling! Are you going to make a scene?", pt: "Esses são os nossos melhores lugares, querido! Você vai fazer um escândalo?" },
    { speaker: 'you', text: "No, no scene. Bad actors ____ when they’re nervous, and I’m very calm.", answer: "overact", wrong: ["overacting", "overate", "overall"], pt: "Não, nada de escândalo. Os atores ruins exageram quando estão nervosos, e eu estou muito calmo." },
    { speaker: 'them', text: "Ha! Calm and dramatic at the same time. Fine. Two seats in the front mezzanine for the second act.", pt: "Ha! Calmo e dramático ao mesmo tempo. Tá bom. Dois lugares na frente do mezanino para o segundo ato." },
    { speaker: 'you', text: "Thank you! And after the show, I’ll wait at the ____ for autographs. I want to meet the understudy.", answer: "stage door", wrong: ["stage doors", "stair door", "stage dour"], pt: "Obrigado! E depois do espetáculo vou esperar na porta dos artistas para pegar autógrafos. Quero conhecer a substituta." },
    { speaker: 'them', text: "Good idea. Remember her name. She’s going to be a star.", pt: "Boa ideia. Guarde o nome dela. Ela vai ser uma estrela." },
    { speaker: 'you', text: "I think so too. She has a ____ voice.", answer: "mesmerizing", accepted: ["mesmerising"], wrong: ["mesmerized", "memorizing", "measuring"], pt: "Também acho. Ela tem uma voz encantadora." },
    { speaker: 'them', text: "Go, go! The lights are going down. Enjoy the second act!", pt: "Vai, vai! As luzes estão se apagando. Aproveite o segundo ato!" },
  ],
}

export const broadwayBosses: Dialogue[] = [boss1, boss2]
