import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Philadelphia (B2): idioms and expressions, one long dialogue (a tour of Independence Hall and the Liberty Bell) and
// the boss conversations (a debate about the voting age and a complaint about an impounded motorhome). Original
// content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const philadelphiaPhrases: Sense[] = [
  p("Put your John Hancock on it", "pʊt jɔːr dʒɑːn ˈhænkɑːk ɑːn ɪt", "pʊt jɔː dʒɒn ˈhænkɒk ɒn ɪt", {
    definition: "sign a document with your name",
    definitionPt: "Assinar um documento com o seu nome.",
    translationPt: "Pôr a sua assinatura",
    example: { text: "Here’s the contract. Just put your John ____ on it.", answer: "Hancock", wrong: ["Hancocks", "Henderson", "Hammock"], pt: "Aqui está o contrato. É só pôr a sua assinatura." },
    note: "John Hancock foi o primeiro a assinar a Declaração de Independência, com uma assinatura enorme.",
    topics: ['communication'],
  }),
  p("Sign on the dotted line", "saɪn ɑːn ðə ˈdɑːtɪd laɪn", "saɪn ɒn ðə ˈdɒtɪd laɪn", {
    definition: "formally agree to something by signing a contract",
    definitionPt: "Aceitar algo formalmente, assinando um contrato.",
    translationPt: "Assinar embaixo, fechar o acordo",
    example: { text: "Read it all before you sign on the dotted ____.", answer: "line", wrong: ["lane", "lines", "link"], pt: "Leia tudo antes de assinar embaixo." },
    topics: ['work'],
  }),
  p("Ring a bell", "rɪŋ ə bel", "rɪŋ ə bel", {
    definition: "sound familiar; remind you of something",
    definitionPt: "Soar familiar; lembrar alguma coisa.",
    translationPt: "Não me é estranho, lembra alguma coisa",
    example: { text: "Poor Richard? Hmm, the name rings a ____.", answer: "bell", wrong: ["ball", "belt", "bells"], pt: "Poor Richard? Hmm, o nome não me é estranho." },
    topics: ['communication'],
  }),
  p("Saved by the bell", "seɪvd baɪ ðə bel", "seɪvd baɪ ðə bel", {
    definition: "rescued from a difficult situation at the last moment",
    definitionPt: "Salvo de uma situação difícil no último instante.",
    translationPt: "Salvo pelo gongo",
    example: { text: "The guide asked me a question, and then the tour ended. ____ by the bell!", answer: "Saved", wrong: ["Safe", "Saving", "Shaved"], pt: "O guia me fez uma pergunta, e aí o passeio acabou. Salvo pelo gongo!" },
    topics: ['feelings'],
  }),
  p("A penny saved is a penny earned", "ə ˈpeni seɪvd ɪz ə ˈpeni ɝːnd", "ə ˈpeni seɪvd ɪz ə ˈpeni ɜːnd", {
    definition: "keeping money you have is as good as making new money",
    definitionPt: "Guardar o dinheiro que você tem vale tanto quanto ganhar dinheiro novo.",
    translationPt: "Dinheiro poupado é dinheiro ganho",
    example: { text: "Don’t buy another coffee. A penny saved is a penny ____.", answer: "earned", wrong: ["learned", "earn", "yearned"], pt: "Não compre outro café. Dinheiro poupado é dinheiro ganho." },
    topics: ['money'],
  }),
  p("Early to bed, early to rise", "ˈɝːli tə bed ˈɝːli tə raɪz", "ˈɜːli tə bed ˈɜːli tə raɪz", {
    definition: "going to sleep and getting up early is good for your health and your work",
    definitionPt: "Dormir e acordar cedo faz bem à saúde e ao trabalho.",
    translationPt: "Deus ajuda quem cedo madruga",
    example: { text: "My grandma lives by Franklin’s rule: early to bed, early to ____.", answer: "rise", wrong: ["rice", "raise", "rose"], pt: "A minha avó segue a regra do Franklin: Deus ajuda quem cedo madruga." },
    topics: ['time', 'health'],
  }),
  p("Go down in history", "ɡoʊ daʊn ɪn ˈhɪstəri", "ɡəʊ daʊn ɪn ˈhɪstəri", {
    definition: "be remembered for a long time because it is important",
    definitionPt: "Ser lembrado por muito tempo por ser importante.",
    translationPt: "Entrar para a história",
    example: { text: "That summer in Philadelphia went down in ____.", answer: "history", wrong: ["histories", "mystery", "story"], pt: "Aquele verão na Filadélfia entrou para a história." },
    topics: ['time'],
  }),
  p("Take the law into your own hands", "teɪk ðə lɔː ˈɪntuː jɔːr oʊn hændz", "teɪk ðə lɔː ˈɪntuː jɔːr əʊn hændz", {
    definition: "punish someone yourself instead of asking the police or a court",
    definitionPt: "Punir alguém por conta própria em vez de chamar a polícia ou a justiça.",
    translationPt: "Fazer justiça com as próprias mãos",
    example: { text: "Call the police. Don’t take the law into your own ____.", answer: "hands", wrong: ["hand", "heads", "lands"], pt: "Chame a polícia. Não faça justiça com as próprias mãos." },
    topics: ['actions'],
  }),
  p("Lay down the law", "leɪ daʊn ðə lɔː", "leɪ daʊn ðə lɔː", {
    definition: "tell people firmly what they must and mustn’t do",
    definitionPt: "Dizer com firmeza o que os outros podem e não podem fazer.",
    translationPt: "Impor as regras, botar ordem",
    example: { text: "Mom laid down the ____: no phones at dinner.", answer: "law", wrong: ["low", "laws", "lawn"], pt: "A mãe impôs a regra: nada de celular no jantar." },
    topics: ['family', 'communication'],
  }),
  p("Go the distance", "ɡoʊ ðə ˈdɪstəns", "ɡəʊ ðə ˈdɪstəns", {
    definition: "continue until the end of something difficult",
    definitionPt: "Continuar até o fim de algo difícil.",
    translationPt: "Ir até o fim, aguentar até o final",
    example: { text: "Like Rocky, I want to go the ____ and finish the marathon.", answer: "distance", wrong: ["distant", "distances", "instance"], pt: "Como o Rocky, quero ir até o fim e terminar a maratona." },
    topics: ['sports'],
  }),
  p("Join forces", "dʒɔɪn ˈfɔːrsɪz", "dʒɔɪn ˈfɔːsɪz", {
    definition: "work together to reach the same goal",
    definitionPt: "Trabalhar juntos para alcançar o mesmo objetivo.",
    translationPt: "Unir forças",
    example: { text: "The two neighborhoods joined ____ to save the park.", answer: "forces", wrong: ["force", "horses", "faces"], pt: "Os dois bairros uniram forças para salvar o parque." },
    topics: ['people'],
  }),
  p("Fight tooth and nail", "faɪt tuːθ ənd neɪl", "faɪt tuːθ ənd neɪl", {
    definition: "try very hard to get or keep something",
    definitionPt: "Esforçar-se muito para conseguir ou manter algo.",
    translationPt: "Lutar com unhas e dentes",
    example: { text: "The neighbors fought tooth and ____ to stop the new highway.", answer: "nail", wrong: ["nails", "mail", "tail"], pt: "Os vizinhos lutaram com unhas e dentes para impedir a nova rodovia." },
    topics: ['actions'],
  }),
  p("In good faith", "ɪn ɡʊd feɪθ", "ɪn ɡʊd feɪθ", {
    definition: "honestly, with the intention of doing the right thing",
    definitionPt: "Com honestidade, com a intenção de fazer a coisa certa.",
    translationPt: "De boa-fé",
    example: { text: "I paid in good ____, so I want my money back.", answer: "faith", wrong: ["face", "fate", "faiths"], pt: "Eu paguei de boa-fé, então quero o meu dinheiro de volta." },
    topics: ['communication', 'money'],
  }),
  p("Strength in numbers", "streŋθ ɪn ˈnʌmbɚz", "streŋθ ɪn ˈnʌmbəz", {
    definition: "a group of people is more powerful than one person alone",
    definitionPt: "Um grupo de pessoas tem mais força que uma pessoa sozinha.",
    translationPt: "A união faz a força",
    example: { text: "Let’s complain together. There’s strength in ____.", answer: "numbers", wrong: ["number", "members", "lumbers"], pt: "Vamos reclamar juntos. A união faz a força." },
    topics: ['people'],
  }),
  p("Have a say", "hæv ə seɪ", "hæv ə seɪ", {
    definition: "have the right to give your opinion and influence a decision",
    definitionPt: "Ter o direito de dar opinião e influenciar uma decisão.",
    translationPt: "Ter voz, ter direito de opinar",
    example: { text: "Everyone should have a ____ in how the city spends its money.", answer: "say", wrong: ["said", "saw", "sea"], pt: "Todo mundo deveria ter voz em como a cidade gasta o dinheiro." },
    topics: ['communication'],
  }),
]

const dlg1: Sense = dialogue("philadelphia-independence-hall", "A tour of Independence Hall", {
  cefr: 'B2',
  summaryPt: "Com uma guarda-parque no Independence Hall: a Declaração, as penas e o pergaminho, os delegados da Constituição, o Sino da Liberdade rachado e onde comer o melhor sanduíche de carne",
  topics: ['places', 'communication'],
  dialogue: {
    scene: "You join a free tour of Independence Hall, the building where the United States was born. A park ranger leads the group.",
    scenePt: "Você entra num passeio grátis pelo Independence Hall, o prédio onde os Estados Unidos nasceram. Uma guarda-parque conduz o grupo.",
    partner: { name: "Keisha, a park ranger at Independence Hall", icon: "🏛️" },
    turns: [
      { speaker: 'them', text: "Welcome to the Assembly Room! Do you know what happened here?", pt: "Bem-vindo à Sala da Assembleia! Você sabe o que aconteceu aqui?" },
      { speaker: 'you', text: "Yes! The colonies ____ their independence on July 4, 1776.", answer: "proclaimed", wrong: ["proclaim", "complained", "programmed"], pt: "Sim! As colônias proclamaram a independência em 4 de julho de 1776." },
      { speaker: 'them', text: "Exactly. And who wrote the Declaration?", pt: "Exatamente. E quem escreveu a Declaração?" },
      { speaker: 'you', text: "Thomas Jefferson ____ the Declaration in just seventeen days.", answer: "drafted", wrong: ["draft", "drifted", "grafted"], pt: "Thomas Jefferson redigiu a Declaração em apenas dezessete dias." },
      { speaker: 'them', text: "Right. Here’s a copy from that time. Can you read the first lines?", pt: "Isso. Aqui está uma cópia da época. Consegue ler as primeiras linhas?" },
      { speaker: 'you', text: "Not really. Some words on the old parchment were ____.", answer: "illegible", wrong: ["eligible", "legible", "illegal"], pt: "Não muito. Algumas palavras do pergaminho velho estavam ilegíveis." },
      { speaker: 'them', text: "The ink is very old. Do you know what they wrote with?", pt: "A tinta é muito velha. Sabe com o que eles escreviam?" },
      { speaker: 'you', text: "Yes. The Declaration was signed with a ____ and ink.", answer: "quill", wrong: ["quilt", "quills", "quail"], pt: "Sei. A Declaração foi assinada com pena e tinta." },
      { speaker: 'them', text: "Eleven years later, in this same room, they wrote the Constitution.", pt: "Onze anos depois, nesta mesma sala, eles escreveram a Constituição." },
      { speaker: 'you', text: "I read about it. Fifty-five ____ met in the hot summer of 1787.", answer: "delegates", wrong: ["delegate", "delicates", "debates"], pt: "Eu li sobre isso. Cinquenta e cinco delegados se reuniram no verão quente de 1787." },
      { speaker: 'them', text: "And they kept the windows closed, so nobody outside could hear them!", pt: "E eles mantiveram as janelas fechadas, para ninguém lá fora ouvir!" },
      { speaker: 'you', text: "In that heat? The delegates ____ behind closed windows all summer.", answer: "deliberated", wrong: ["deliberate", "delivered", "liberated"], pt: "Naquele calor? Os delegados deliberaram de janelas fechadas o verão inteiro." },
      { speaker: 'them', text: "Do you know how the Constitution begins?", pt: "Sabe como a Constituição começa?" },
      { speaker: 'you', text: "Of course. The ____ of the Constitution begins with “We the People.”", answer: "preamble", wrong: ["preambles", "prelude", "pamphlet"], pt: "Claro. O preâmbulo da Constituição começa com “Nós, o Povo”." },
      { speaker: 'them', text: "Very good! But it didn’t become law right away.", pt: "Muito bem! Mas ela não virou lei na hora." },
      { speaker: 'you', text: "I know. Nine states had to ____ the Constitution before it became law.", answer: "ratify", wrong: ["ratified", "rectify", "notify"], pt: "Eu sei. Nove estados tinham de ratificar a Constituição antes de ela virar lei." },
      { speaker: 'them', text: "Now let’s cross the street to see the Liberty Bell.", pt: "Agora vamos atravessar a rua para ver o Sino da Liberdade." },
      { speaker: 'you', text: "It’s smaller than I thought. And look: the Liberty Bell is ____ and can’t ring anymore.", answer: "cracked", wrong: ["crack", "crackled", "racked"], pt: "É menor do que eu pensava. E olha: o Sino da Liberdade está rachado e não pode mais tocar." },
      { speaker: 'them', text: "Right. Can you see the words at the top?", pt: "Isso. Está vendo as palavras lá em cima?" },
      { speaker: 'you', text: "Yes. A line from the Bible is ____ on the Liberty Bell.", answer: "inscribed", wrong: ["inscribe", "described", "subscribed"], pt: "Sim. Uma frase da Bíblia está gravada no Sino da Liberdade." },
      { speaker: 'them', text: "It says, “Proclaim liberty throughout all the land.” People who fought slavery used it as their symbol.", pt: "Diz: “Proclamai a liberdade por toda a terra.” Quem lutava contra a escravidão usava o sino como símbolo." },
      { speaker: 'you', text: "Beautiful. The Liberty Bell became a symbol of ____ for everyone.", answer: "freedom", wrong: ["freedoms", "free", "kingdom"], pt: "Que bonito. O Sino da Liberdade virou um símbolo de liberdade para todos." },
      { speaker: 'them', text: "Thank you for coming! Any last questions?", pt: "Obrigada por virem! Alguma última pergunta?" },
      { speaker: 'you', text: "Just one: where’s the best cheesesteak? You can’t leave Philly without trying a ____.", answer: "cheesesteak", wrong: ["cheesesteaks", "cheesecake", "steakhouse"], pt: "Só uma: onde fica o melhor sanduíche de carne com queijo? Não dá para sair da Filadélfia sem provar um." },
    ],
  },
})

export const philadelphiaDialogues: Sense[] = [dlg1]

const frank = { name: "Frank, o guia vestido de Benjamin Franklin", icon: "🪁" }

const boss1: Dialogue = {
  scene: "Frank gives walking tours dressed as Benjamin Franklin, with a wig and little round glasses. He never leaves the character. Today he says sixteen-year-olds are too young to vote, and he wants to debate it with you.",
  scenePt: "O Frank faz passeios a pé vestido de Benjamin Franklin, de peruca e oculinhos redondos. Ele nunca sai do personagem. Hoje ele diz que jovens de dezesseis anos são novos demais para votar e quer debater isso com você.",
  partner: frank,
  turns: [
    { speaker: 'them', text: "Good day, traveler! Tell me: should sixteen-year-olds vote? I say no!", pt: "Bom dia, viajante! Diga: jovens de dezesseis anos deviam votar? Eu digo que não!" },
    { speaker: 'you', text: "Why not? In a ____, every vote counts.", answer: "democracy", wrong: ["democrat", "democracies", "bureaucracy"], pt: "Por que não? Numa democracia, todo voto conta." },
    { speaker: 'them', text: "Sixteen? They can’t even drive well! In my day, only men with land could vote.", pt: "Dezesseis? Eles mal sabem dirigir! No meu tempo, só homens com terra votavam." },
    { speaker: 'you', text: "That wasn’t fair. Today, a ____ country has free elections for everyone.", answer: "democratic", wrong: ["democracy", "dramatic", "democrat"], pt: "Isso não era justo. Hoje, um país democrático tem eleições livres para todos." },
    { speaker: 'them', text: "For everyone, yes. But young people don’t pay taxes!", pt: "Para todos, sim. Mas os jovens não pagam impostos!" },
    { speaker: 'you', text: "Many teenagers work and pay taxes. You remember: the colonists shouted, “No taxation without ____!”", answer: "representation", wrong: ["representative", "presentation", "reputation"], pt: "Muitos adolescentes trabalham e pagam impostos. Lembra: os colonos gritavam “Nada de impostos sem representação!”" },
    { speaker: 'them', text: "Ha! You know your history. But teenagers don’t read the news.", pt: "Ha! Você conhece a sua história. Mas adolescente não lê notícia." },
    { speaker: 'you', text: "Some don’t, but many adults don’t either. That’s not a good reason to stop anyone from voting.", pt: "Alguns não leem, mas muitos adultos também não. Isso não é um bom motivo para impedir alguém de votar.", wrong: ["Some don’t, but many adults don’t too. That’s not a good reason for stop anyone to vote.", "Some not read, but many adults also not. This is not good reason to stop someone of voting.", "Some doesn’t, but much adults doesn’t either. That’s not a good reason to stop anyone vote."] },
    { speaker: 'them', text: "Hmm. And their opinions change every week!", pt: "Hmm. E a opinião deles muda toda semana!" },
    { speaker: 'you', text: "So what? The ____ protects freedom of speech, and young people have opinions too.", answer: "constitution", wrong: ["constitutions", "institution", "constellation"], pt: "E daí? A Constituição protege a liberdade de expressão, e os jovens também têm opinião." },
    { speaker: 'them', text: "Opinions about video games, maybe.", pt: "Opinião sobre videogame, talvez." },
    { speaker: 'you', text: "And about their schools, buses and parks. Everyone should have a ____ in how the city spends its money.", answer: "say", wrong: ["said", "saw", "sea"], pt: "E sobre as escolas, os ônibus e os parques. Todo mundo deveria ter voz em como a cidade gasta o dinheiro." },
    { speaker: 'them', text: "The city’s money. Hmm, you’re a clever one.", pt: "O dinheiro da cidade. Hmm, você é esperto." },
    { speaker: 'you', text: "Look at last year: the two neighborhoods joined ____ to save the park, and most of the volunteers were students.", answer: "forces", wrong: ["force", "horses", "faces"], pt: "Veja o ano passado: os dois bairros uniram forças para salvar o parque, e a maioria dos voluntários era estudante." },
    { speaker: 'them', text: "Students? I didn’t know that.", pt: "Estudantes? Eu não sabia disso." },
    { speaker: 'you', text: "Yes. Neighbors are ____ the city for a new park now, and the kids collect the signatures.", answer: "petitioning", wrong: ["petition", "partitioning", "positioning"], pt: "Sim. Os vizinhos estão fazendo um abaixo-assinado à prefeitura por um parque novo agora, e as crianças recolhem as assinaturas." },
    { speaker: 'them', text: "Well, let’s not argue forever. What’s your final point?", pt: "Bem, não vamos discutir para sempre. Qual é o seu último argumento?" },
    { speaker: 'you', text: "Freedom of thought is an ____ right, and voting is how we use it.", answer: "inalienable", wrong: ["unavailable", "alienated", "undeniable"], pt: "A liberdade de pensamento é um direito inalienável, e votar é como a gente usa esse direito." },
    { speaker: 'them', text: "Beautiful! You speak like a Founding Father.", pt: "Que bonito! Você fala como um Pai Fundador." },
    { speaker: 'you', text: "Thank you! I learned from the best: Franklin spoke ____ in Paris for the American cause.", answer: "eloquently", wrong: ["elegantly", "eloquent", "frequently"], pt: "Obrigado! Aprendi com o melhor: Franklin falou com eloquência em Paris pela causa americana." },
    { speaker: 'them', text: "Flattery works on me. I still say eighteen, but I’ll think about it. You may pass!", pt: "Elogio funciona comigo. Continuo dizendo dezoito, mas vou pensar. Pode passar!" },
  ],
}

const boss2: Dialogue = {
  scene: "Yesterday, Frank told your group that you could park the motorhome anywhere near the tour. When you came back four hours later, it was gone. Today you go to his corner to talk to him.",
  scenePt: "Ontem, o Frank disse ao seu grupo que dava para estacionar o motorhome em qualquer lugar perto do passeio. Quando você voltou, quatro horas depois, ele tinha sumido. Hoje você vai até a esquina dele para conversar.",
  partner: frank,
  turns: [
    { speaker: 'them', text: "Ah, my favorite traveler! Back for another tour?", pt: "Ah, o meu viajante favorito! Voltou para mais um passeio?" },
    { speaker: 'you', text: "No, Frank. While I was on your tour, the city ____ my motorhome for parking in a bus lane.", answer: "impounded", wrong: ["impound", "compounded", "impounding"], pt: "Não, Frank. Enquanto eu estava no seu passeio, a prefeitura levou o meu motorhome para o pátio por estacionar na faixa de ônibus." },
    { speaker: 'them', text: "Impossible! I told you that street was fine.", pt: "Impossível! Eu disse que aquela rua estava liberada." },
    { speaker: 'you', text: "It wasn’t. And I got a ticket for a parking ____, too.", answer: "violation", wrong: ["violations", "violin", "vacation"], pt: "Não estava. E eu ainda levei uma multa por infração de estacionamento." },
    { speaker: 'them', text: "Did you feed the meter, at least?", pt: "Pelo menos você pôs moeda no parquímetro?" },
    { speaker: 'you', text: "I tried. But the ____ only took coins, and I only had cards.", answer: "meter", wrong: ["meters", "matter", "motor"], pt: "Eu tentei. Mas o parquímetro só aceitava moedas, e eu só tinha cartão." },
    { speaker: 'them', text: "Coins! A penny saved is a penny earned, my friend.", pt: "Moedas! Dinheiro poupado é dinheiro ganho, meu amigo." },
    { speaker: 'you', text: "Very funny. You said the parking was free. I paid in good ____, so I want my money back.", answer: "faith", wrong: ["face", "fate", "faiths"], pt: "Muito engraçado. Você disse que o estacionamento era livre. Eu paguei de boa-fé, então quero o meu dinheiro de volta." },
    { speaker: 'them', text: "Your money back? The tour was wonderful! You saw the Liberty Bell!", pt: "O seu dinheiro de volta? O passeio foi maravilhoso! Você viu o Sino da Liberdade!" },
    { speaker: 'you', text: "The tour was great, but it lasted four hours instead of one. Your website promises a one-hour walk.", pt: "O passeio foi ótimo, mas durou quatro horas em vez de uma. O seu site promete uma caminhada de uma hora.", wrong: ["The tour was great, but it lasted four hours instead one. Your website promise a walk of one hour.", "The tour was great, but it took four hours in place of one. Your site is promising one hour walk.", "The tour were great, but lasted four hours instead of one. Your website promises an one-hour walk."] },
    { speaker: 'them', text: "History takes time! And I had to stop for a cheesesteak. I was hungry.", pt: "História leva tempo! E eu tive de parar para um sanduíche. Estava com fome." },
    { speaker: 'you', text: "I read your tour rules. A ____ in the contract says the tour ends after one hour.", answer: "clause", wrong: ["claws", "cause", "clauses"], pt: "Eu li as regras do passeio. Uma cláusula do contrato diz que o passeio acaba depois de uma hora." },
    { speaker: 'them', text: "Nobody reads the rules! So what do you want?", pt: "Ninguém lê as regras! Então, o que você quer?" },
    { speaker: 'you', text: "Half of the impound fee. If you say no, I’ll talk to the other tourists. There’s strength in ____.", answer: "numbers", wrong: ["number", "members", "lumbers"], pt: "Metade da taxa do pátio. Se você disser não, vou falar com os outros turistas. A união faz a força." },
    { speaker: 'them', text: "You wouldn’t! Fine, fine. Don’t take the law into your own hands.", pt: "Você não faria isso! Tá, tá. Não faça justiça com as próprias mãos." },
    { speaker: 'you', text: "I won’t. I just want a fair deal. Here’s the agreement. Just put your John ____ on it.", answer: "Hancock", wrong: ["Hancocks", "Henderson", "Hammock"], pt: "Não vou. Só quero um acordo justo. Aqui está o acordo. É só pôr a sua assinatura." },
    { speaker: 'them', text: "Ha! Hancock signed bigger than anyone. I’ll sign small. There.", pt: "Ha! O Hancock assinou maior que todo mundo. Eu vou assinar pequeno. Pronto." },
    { speaker: 'you', text: "Thank you, Frank. And next time, ____ your speech first, then practice it out loud. One hour, not four!", answer: "draft", wrong: ["drafts", "drift", "graft"], pt: "Obrigado, Frank. E da próxima vez, rascunhe o seu discurso primeiro, depois treine em voz alta. Uma hora, não quatro!" },
    { speaker: 'them', text: "Deal! Now, who wants a cheesesteak? My treat.", pt: "Fechado! Agora, quem quer um sanduíche de carne? Eu pago." },
    { speaker: 'you', text: "Me! I ordered a ____ with extra onions last time. Same again, please.", answer: "cheesesteak", wrong: ["cheesesteaks", "cheesecake", "steakhouse"], pt: "Eu! Pedi um sanduíche de carne com queijo com cebola extra da última vez. O mesmo, por favor." },
  ],
}

export const philadelphiaBosses: Dialogue[] = [boss1, boss2]
