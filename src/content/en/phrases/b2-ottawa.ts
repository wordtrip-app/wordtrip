import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Ottawa (B2): idioms and expressions, one long dialogue (a Parliament tour, skating on the canal and the tulips) and
// the boss conversations (a debate about learning two languages and a complaint at a government office). Original
// content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const ottawaPhrases: Sense[] = [
  p("Cut through the red tape", "kʌt θruː ðə red teɪp", "kʌt θruː ðə red teɪp", {
    definition: "get around slow official rules to get something done faster",
    definitionPt: "Driblar regras oficiais lentas para resolver algo mais rápido.",
    translationPt: "Driblar a burocracia",
    example: { text: "She knows how to cut through the red ____.", answer: "tape", wrong: ["tap", "type", "tale"], pt: "Ela sabe driblar a burocracia." },
    topics: ['work'],
  }),
  p("Jump through hoops", "dʒʌmp θruː huːps", "dʒʌmp θruː huːps", {
    definition: "do many difficult things that others demand before you get something",
    definitionPt: "Fazer muitas coisas difíceis que os outros exigem antes de conseguir algo.",
    translationPt: "Passar por um monte de exigências",
    example: { text: "We had to jump through ____ to get the visa.", answer: "hoops", wrong: ["hopes", "hoots", "loops"], pt: "Tivemos que passar por um monte de exigências para conseguir o visto." },
    topics: ['work'],
  }),
  p("The buck stops here", "ðə bʌk stɑːps hɪr", "ðə bʌk stɒps hɪə", {
    definition: "I take full responsibility",
    definitionPt: "Eu assumo toda a responsabilidade.",
    translationPt: "A responsabilidade é minha",
    example: { text: "I’m the boss, so the buck stops ____.", answer: "here", wrong: ["hear", "her", "hare"], pt: "Eu sou o chefe, então a responsabilidade é minha." },
    topics: ['work', 'communication'],
  }),
  p("On hold", "ɑːn hoʊld", "ɒn həʊld", {
    definition: "waiting, or stopped for a time",
    definitionPt: "Esperando, ou parado por um tempo.",
    translationPt: "Em espera, parado",
    example: { text: "My application has been on ____ for weeks.", answer: "hold", wrong: ["hole", "hood", "holds"], pt: "O meu pedido está parado há semanas." },
    topics: ['time', 'work'],
  }),
  p("In a nutshell", "ɪn ə ˈnʌtʃel", "ɪn ə ˈnʌtʃel", {
    definition: "in a few words",
    definitionPt: "Em poucas palavras.",
    translationPt: "Resumindo, em poucas palavras",
    example: { text: "In a ____, the system is slow but fair.", answer: "nutshell", wrong: ["nutcase", "seashell", "nutshells"], pt: "Resumindo, o sistema é lento, mas justo." },
    topics: ['communication'],
  }),
  p("Lost in translation", "lɔːst ɪn trænsˈleɪʃən", "lɒst ɪn trænzˈleɪʃən", {
    definition: "said when the meaning disappears after changing languages",
    definitionPt: "Diz-se quando o sentido se perde ao mudar de língua.",
    translationPt: "Perdido na tradução",
    example: { text: "The joke got ____ in translation.", answer: "lost", wrong: ["last", "lose", "loss"], pt: "A piada se perdeu na tradução." },
    topics: ['communication'],
  }),
  p("Speak your mind", "spiːk jɔːr maɪnd", "spiːk jɔː maɪnd", {
    definition: "say exactly what you think",
    definitionPt: "Dizer exatamente o que pensa.",
    translationPt: "Dizer o que pensa",
    example: { text: "In this office, you can speak your ____.", answer: "mind", wrong: ["mine", "mild", "minds"], pt: "Nesta repartição, você pode dizer o que pensa." },
    topics: ['communication'],
  }),
  p("Toe the line", "toʊ ðə laɪn", "təʊ ðə laɪn", {
    definition: "follow the rules or do what you are told",
    definitionPt: "Seguir as regras ou fazer o que mandam.",
    translationPt: "Andar na linha",
    example: { text: "New workers have to toe the ____.", answer: "line", wrong: ["lane", "lion", "lines"], pt: "Os funcionários novos têm que andar na linha." },
    topics: ['work'],
  }),
  p("Bite your tongue", "baɪt jɔːr tʌŋ", "baɪt jɔː tʌŋ", {
    definition: "stop yourself from saying something",
    definitionPt: "Segurar-se para não dizer algo.",
    translationPt: "Morder a língua",
    example: { text: "I wanted to complain, but I bit my ____.", answer: "tongue", wrong: ["tone", "tongs", "tongues"], pt: "Eu queria reclamar, mas mordi a língua." },
    topics: ['communication', 'feelings'],
  }),
  p("By the book", "baɪ ðə bʊk", "baɪ ðə bʊk", {
    definition: "exactly following the rules",
    definitionPt: "Seguindo as regras à risca.",
    translationPt: "Ao pé da letra, seguindo as regras",
    example: { text: "He does everything by the ____.", answer: "book", wrong: ["look", "books", "boot"], pt: "Ele faz tudo ao pé da letra." },
    topics: ['work'],
  }),
  p("At the eleventh hour", "ət ði ɪˈlevənθ aʊɚ", "ət ði ɪˈlevənθ aʊə", {
    definition: "at the last possible moment",
    definitionPt: "No último momento possível.",
    translationPt: "No último minuto",
    example: { text: "They approved my visa at the eleventh ____.", answer: "hour", wrong: ["our", "hours", "flour"], pt: "Eles aprovaram o meu visto no último minuto." },
    topics: ['time'],
  }),
  p("On the same page", "ɑːn ðə seɪm peɪdʒ", "ɒn ðə seɪm peɪdʒ", {
    definition: "agreeing about something",
    definitionPt: "De acordo sobre algo.",
    translationPt: "Em sintonia, de acordo",
    example: { text: "Let’s make sure we’re on the same ____.", answer: "page", wrong: ["path", "pace", "pages"], pt: "Vamos garantir que estamos em sintonia." },
    topics: ['communication', 'work'],
  }),
  p("Tongue-tied", "ˈtʌŋtaɪd", "ˈtʌŋtaɪd", {
    definition: "unable to speak because you are nervous",
    definitionPt: "Sem conseguir falar por estar nervoso.",
    translationPt: "Sem palavras, travado",
    example: { text: "I get tongue-____ when I speak French.", answer: "tied", wrong: ["tide", "tired", "tight"], pt: "Eu travo quando falo francês." },
    topics: ['communication', 'feelings'],
  }),
  p("All ears", "ɔːl ɪrz", "ɔːl ɪəz", {
    definition: "listening carefully and with interest",
    definitionPt: "Escutando com atenção e interesse.",
    translationPt: "Sou todo ouvidos",
    example: { text: "Tell me everything; I’m all ____.", answer: "ears", wrong: ["years", "eyes", "hears"], pt: "Me conta tudo; sou todo ouvidos." },
    topics: ['communication'],
  }),
  p("Back to the drawing board", "bæk tə ðə ˈdrɔːɪŋ bɔːrd", "bæk tə ðə ˈdrɔːɪŋ bɔːd", {
    definition: "time to start again with a new plan because the first one failed",
    definitionPt: "Hora de recomeçar com um plano novo porque o primeiro falhou.",
    translationPt: "Voltar à prancheta",
    example: { text: "They rejected our plan, so it’s back to the drawing ____.", answer: "board", wrong: ["bored", "bird", "boards"], pt: "Eles rejeitaram o nosso plano, então é voltar à prancheta." },
    topics: ['work'],
  }),
]

const dlg1: Sense = dialogue("ottawa-parliament-and-canal", "Parliament, skates and tulips", {
  cefr: 'B2',
  summaryPt: "Com uma estudante bilíngue: o Parlamento, o Senado, a tradução simultânea, a patinação no canal e as tulipas da Holanda",
  topics: ['places', 'communication'],
  dialogue: {
    scene: "A bilingual student shows you the capital: the Parliament buildings, the frozen canal where people skate, and the story of the city’s famous tulips.",
    scenePt: "Uma estudante bilíngue mostra a capital: os prédios do Parlamento, o canal congelado onde as pessoas patinam e a história das famosas tulipas da cidade.",
    partner: { name: "Chloé, a bilingual student", icon: "🍁" },
    turns: [
      { speaker: 'them', text: "Bonjour, hello! So, how was the tour?", pt: "Bonjour, olá! E aí, como foi a visita?" },
      { speaker: 'you', text: "Great! We took a free tour of ____. The library is beautiful!", answer: "Parliament", accepted: ["parliament"], wrong: ["Parlament", "Parliaments", "Apartment"], pt: "Ótima! Fizemos uma visita grátis ao Parlamento. A biblioteca é linda!" },
      { speaker: 'them', text: "Did you see the red room, too?", pt: "Você viu a sala vermelha também?" },
      { speaker: 'you', text: "Yes. In Canada, nobody votes for the ____, right?", answer: "Senate", accepted: ["senate"], wrong: ["Senator", "Sentence", "Senates"], pt: "Vi. No Canadá, ninguém vota para o Senado, né?" },
      { speaker: 'them', text: "Right. The prime minister chooses the senators.", pt: "Isso. O primeiro-ministro escolhe os senadores." },
      { speaker: 'you', text: "Our guide said the prime minister ____ three new senators last month.", answer: "appointed", wrong: ["appoint", "anointed", "disappointed"], pt: "O nosso guia disse que o primeiro-ministro nomeou três senadores novos no mês passado." },
      { speaker: 'them', text: "And in the green room, they argue every day.", pt: "E na sala verde eles discutem todo dia." },
      { speaker: 'you', text: "We watched a ____ from the public gallery. It was loud!", answer: "debate", wrong: ["debit", "debates", "decade"], pt: "Assistimos a um debate da galeria do público. Foi barulhento!" },
      { speaker: 'them', text: "Did you understand it? Half of it was in French.", pt: "Você entendeu? Metade foi em francês." },
      { speaker: 'you', text: "Yes! An ____ translated the debate into French, and into English for me.", answer: "interpreter", wrong: ["interrupter", "interpreters", "interior"], pt: "Sim! Um intérprete traduziu o debate para o francês, e para o inglês para mim." },
      { speaker: 'them', text: "Here, everything is in both languages.", pt: "Aqui, tudo é nas duas línguas." },
      { speaker: 'you', text: "I noticed. Every sign has a French ____.", answer: "translation", wrong: ["transaction", "transition", "translations"], pt: "Percebi. Toda placa tem uma tradução em francês." },
      { speaker: 'them', text: "Since 1969. That’s when the law changed.", pt: "Desde 1969. Foi quando a lei mudou." },
      { speaker: 'you', text: "So new ____ made both languages official in 1969.", answer: "legislation", wrong: ["legislator", "litigation", "legislations"], pt: "Então uma nova legislação tornou as duas línguas oficiais em 1969." },
      { speaker: 'them', text: "Exactly. That’s why I study both. I want to work for the government.", pt: "Exatamente. É por isso que estudo as duas. Quero trabalhar para o governo." },
      { speaker: 'you', text: "Government jobs require ____ in both languages, right?", answer: "fluency", wrong: ["fluent", "frequency", "fluently"], pt: "Os empregos públicos exigem fluência nas duas línguas, né?" },
      { speaker: 'them', text: "Yes. Now, the canal! Put on your skates.", pt: "Sim. Agora, o canal! Põe os patins." },
      { speaker: 'you', text: "Wow! Thousands of ____ are on the canal today.", answer: "skaters", wrong: ["skates", "skater", "scatters"], pt: "Uau! Milhares de patinadores estão no canal hoje." },
      { speaker: 'them', text: "It’s almost eight kilometers long. Some people skate to work!", pt: "Tem quase oito quilômetros. Tem gente que vai patinando para o trabalho!" },
      { speaker: 'you', text: "I’m tired already. Let’s drink ____ hot chocolate on the ice.", answer: "sugary", wrong: ["sugars", "sulky", "sugarless"], pt: "Já estou cansado. Vamos tomar um chocolate quente açucarado no gelo." },
      { speaker: 'them', text: "And a fried pastry shaped like a beaver tail. What topping did you get?", pt: "E um doce frito em forma de rabo de castor. Que cobertura você pediu?" },
      { speaker: 'you', text: "I ordered the pastry with ____ and sugar. Delicious!", answer: "cinnamon", wrong: ["cinema", "cinnamons", "synonym"], pt: "Pedi o doce com canela e açúcar. Delicioso!" },
      { speaker: 'them', text: "Come back in May. The city is full of flowers.", pt: "Volte em maio. A cidade fica cheia de flores." },
      { speaker: 'you', text: "I know! A million tulips ____ here every May.", answer: "bloom", wrong: ["blooms", "blame", "boom"], pt: "Eu sei! Um milhão de tulipas florescem aqui todo mês de maio." },
      { speaker: 'them', text: "They started as a gift from the Netherlands after the war.", pt: "Elas começaram como um presente da Holanda depois da guerra." },
      { speaker: 'you', text: "Right. The Dutch sent tulips as a sign of ____.", answer: "gratitude", wrong: ["attitude", "gratuity", "latitude"], pt: "Certo. Os holandeses mandaram tulipas como sinal de gratidão." },
      { speaker: 'them', text: "Do you know why they were grateful?", pt: "Você sabe por que eles eram gratos?" },
      { speaker: 'you', text: "Yes. Canadian soldiers helped ____ the Netherlands in 1945.", answer: "liberate", wrong: ["liberated", "librarian", "lubricate"], pt: "Sei. Soldados canadenses ajudaram a libertar a Holanda em 1945." },
      { speaker: 'them', text: "Exactly. Merci for listening to my history lesson!", pt: "Exatamente. Merci por escutar a minha aula de história!" },
    ],
  },
})

export const ottawaDialogues: Sense[] = [dlg1]

const gerard = { name: "Gérard, o servidor público bilíngue", icon: "🏛️" }

const boss1: Dialogue = {
  scene: "While you wait at a government office, Gérard, a bilingual civil servant who loves languages, starts a friendly debate: should every child be forced to learn two languages?",
  scenePt: "Enquanto você espera numa repartição pública, o Gérard, um servidor bilíngue apaixonado por línguas, puxa um debate amigável: toda criança deveria ser obrigada a aprender duas línguas?",
  partner: gerard,
  turns: [
    { speaker: 'them', text: "Bonjour! You know, I think every child in the world should learn two languages. By law!", pt: "Bonjour! Sabe, eu acho que toda criança do mundo deveria aprender duas línguas. Por lei!" },
    { speaker: 'you', text: "By law? Should a second language be ____?", answer: "compulsory", wrong: ["compulsive", "complimentary", "computer"], pt: "Por lei? Uma segunda língua deveria ser obrigatória?" },
    { speaker: 'them', text: "Of course! It opens the mind.", pt: "Claro! Abre a cabeça." },
    { speaker: 'you', text: "Maybe. But French was ____ at my school, and I loved it because I chose it.", answer: "optional", wrong: ["optimal", "option", "optical"], pt: "Talvez. Mas o francês era opcional na minha escola, e eu adorava porque fui eu que escolhi." },
    { speaker: 'them', text: "Choice is nice, but most people never choose.", pt: "Escolher é bom, mas a maioria nunca escolhe." },
    { speaker: 'you', text: "True. Most people in my town are ____.", answer: "monolingual", wrong: ["monologue", "monotonous", "bilingual"], pt: "É verdade. A maioria das pessoas da minha cidade é monolíngue." },
    { speaker: 'them', text: "See? That’s a problem! Here, it’s different.", pt: "Viu? Isso é um problema! Aqui é diferente." },
    { speaker: 'you', text: "I know. ____ workers must speak both languages here.", answer: "Federal", accepted: ["federal"], wrong: ["Feudal", "Fertile", "Federals"], pt: "Eu sei. Os servidores federais precisam falar as duas línguas aqui." },
    { speaker: 'them', text: "Because it’s the law! Laws work.", pt: "Porque é lei! Leis funcionam." },
    { speaker: 'you', text: "Not always. You can’t ____ good manners, and you can’t make kids love a language by law.", answer: "legislate", wrong: ["legislation", "legitimate", "delegate"], pt: "Nem sempre. Não dá para criar uma lei de boas maneiras, e não dá para fazer criança amar uma língua por lei." },
    { speaker: 'them', text: "Hmm. So what works, then?", pt: "Hmm. Então o que funciona?" },
    { speaker: 'you', text: "Motivation. Practice every day, and ____ will come. But only if kids want to practice.", answer: "fluency", wrong: ["fluent", "frequency", "fluently"], pt: "Motivação. Pratique todo dia, e a fluência vai vir. Mas só se a criança quiser praticar." },
    { speaker: 'them', text: "And which French should they learn? The real one, from France!", pt: "E que francês elas deveriam aprender? O de verdade, da França!" },
    { speaker: 'you', text: "Careful! The French ____ in Quebec is different from France’s, but it’s just as real.", answer: "dialect", wrong: ["dialogue", "dial", "dialects"], pt: "Cuidado! O dialeto francês de Quebec é diferente do da França, mas é tão verdadeiro quanto." },
    { speaker: 'them', text: "Oh là là, don’t start that debate here!", pt: "Oh là là, não comece esse debate aqui!" },
    { speaker: 'you', text: "Too late! The ____ about the Senate never ends, and neither does this one.", answer: "debate", wrong: ["debit", "debates", "decade"], pt: "Tarde demais! O debate sobre o Senado nunca acaba, e este também não." },
    { speaker: 'them', text: "Ha! OK, a compromise: a second language is required until age twelve, then it’s optional.", pt: "Ha! Tá, um meio-termo: segunda língua obrigatória até os doze anos, depois opcional." },
    { speaker: 'you', text: "Interesting. Will they ____ the rule before the election?", answer: "amend", wrong: ["amends", "attend", "append"], pt: "Interessante. Será que eles vão alterar a regra antes da eleição?" },
    { speaker: 'them', text: "If I were the minister of education, yes!", pt: "Se eu fosse o ministro da educação, sim!" },
    { speaker: 'you', text: "Well, nobody can ____ that two languages are useful.", answer: "deny", wrong: ["defy", "denied", "delay"], pt: "Bom, ninguém pode negar que duas línguas são úteis." },
    { speaker: 'them', text: "So, what’s your final answer?", pt: "Então, qual é a sua resposta final?" },
    { speaker: 'you', text: "In a ____: good teachers, and kids who choose to learn.", answer: "nutshell", wrong: ["nutcase", "seashell", "nutshells"], pt: "Resumindo: bons professores, e crianças que escolhem aprender." },
    { speaker: 'them', text: "Bien dit! Well said. You don’t agree with me, but you’re honest.", pt: "Bien dit! Bem dito. Você não concorda comigo, mas é honesto." },
    { speaker: 'you', text: "Thanks. And you said that in this office, you can speak your ____!", answer: "mind", wrong: ["mine", "mild", "minds"], pt: "Obrigado. E você disse que nesta repartição dá para dizer o que pensa!" },
    { speaker: 'them', text: "Touché! Now, take a number, please.", pt: "Touché! Agora, pegue uma senha, por favor." },
  ],
}

const boss2: Dialogue = {
  scene: "Your visa expires soon, and your request to stay longer is stuck. You finally get to Gérard’s window after four hours in line.",
  scenePt: "O seu visto vence logo, e o seu pedido para ficar mais tempo está travado. Você finalmente chega ao guichê do Gérard depois de quatro horas na fila.",
  partner: gerard,
  turns: [
    { speaker: 'them', text: "Next! Bonjour, hello. How can I help you?", pt: "Próximo! Bonjour, olá. Como posso ajudar?" },
    { speaker: 'you', text: "Hello. I sent my visa ____ in March, and I’m still waiting.", answer: "application", wrong: ["appliance", "applications", "applicant"], pt: "Olá. Mandei o meu pedido de visto em março e ainda estou esperando." },
    { speaker: 'them', text: "Let me see... There is a huge backlog. We are still processing it.", pt: "Deixe-me ver... Há um acúmulo enorme. Ainda estamos analisando." },
    { speaker: 'you', text: "Still? It took six months to ____ my friend’s visa. I can’t wait that long!", answer: "process", wrong: ["proceed", "progress", "processed"], pt: "Ainda? Levaram seis meses para processar o visto do meu amigo. Não posso esperar tanto!" },
    { speaker: 'them', text: "Ah, wait. Your form was rejected.", pt: "Ah, espere. O seu formulário foi recusado." },
    { speaker: 'you', text: "What? They ____ my form because of one missing signature?", answer: "rejected", wrong: ["reject", "ejected", "respected"], pt: "O quê? Recusaram o meu formulário por causa de uma assinatura faltando?" },
    { speaker: 'them', text: "Rules are rules. Also, your birth certificate needs an official translation.", pt: "Regras são regras. Além disso, a sua certidão de nascimento precisa de uma tradução oficial." },
    { speaker: 'you', text: "But a translator ____ my birth certificate last year!", answer: "certified", wrong: ["certify", "certain", "clarified"], pt: "Mas um tradutor certificou a minha certidão de nascimento no ano passado!" },
    { speaker: 'them', text: "Last year is too old. You need a new one. Notarized.", pt: "O do ano passado é antigo demais. Precisa de um novo. Autenticado." },
    { speaker: 'you', text: "Do I have to ____ this form too?", answer: "notarize", wrong: ["notarized", "notice", "memorize"], pt: "Preciso autenticar este formulário também?" },
    { speaker: 'them', text: "Yes. And two photos. And the renewal form.", pt: "Sim. E duas fotos. E o formulário de renovação." },
    { speaker: 'you', text: "Sorry, but the ____ here drives me crazy.", answer: "bureaucracy", wrong: ["bureaucrat", "democracy", "bureaucracies"], pt: "Desculpe, mas a burocracia daqui me deixa louco." },
    { speaker: 'them', text: "I’m only doing my job, monsieur.", pt: "Só estou fazendo o meu trabalho, monsieur." },
    { speaker: 'you', text: "I know. But I came at nine. I was ____, but the office opened late.", answer: "punctual", wrong: ["punctured", "punctuation", "practical"], pt: "Eu sei. Mas cheguei às nove. Eu fui pontual, mas a repartição abriu atrasada." },
    { speaker: 'them', text: "We had an important meeting.", pt: "Tivemos uma reunião importante." },
    { speaker: 'you', text: "And waiting four hours was ____.", answer: "infuriating", wrong: ["infatuating", "informative", "infuriated"], pt: "E esperar quatro horas foi enfurecedor." },
    { speaker: 'them', text: "I understand. Please stay calm.", pt: "Entendo. Por favor, fique calmo." },
    { speaker: 'you', text: "OK. Just tell me: when will they ____ my application?", answer: "approve", wrong: ["improve", "approved", "prove"], pt: "Tá. Só me diga: quando eles vão aprovar o meu pedido?" },
    { speaker: 'them', text: "Usually in six weeks. But... your visa expires on Friday!", pt: "Normalmente em seis semanas. Mas... o seu visto vence na sexta!" },
    { speaker: 'you', text: "I know! The ____ is Friday at noon!", answer: "deadline", wrong: ["headline", "deadlines", "dateline"], pt: "Eu sei! O prazo é sexta ao meio-dia!" },
    { speaker: 'them', text: "Hmm. I can put an urgent note on your file.", pt: "Hmm. Posso colocar uma nota de urgência no seu processo." },
    { speaker: 'you', text: "Please! My application has been on ____ for weeks.", answer: "hold", wrong: ["hole", "hood", "holds"], pt: "Por favor! O meu pedido está parado há semanas." },
    { speaker: 'them', text: "Done. You’ll have an answer tomorrow. Just this once.", pt: "Pronto. Você vai ter uma resposta amanhã. Só desta vez." },
    { speaker: 'you', text: "Wow. You really know how to cut through the red ____! Merci, Gérard!", answer: "tape", wrong: ["tap", "type", "tale"], pt: "Uau. Você sabe mesmo driblar a burocracia! Merci, Gérard!" },
    { speaker: 'them', text: "De rien. Now, please fill in this form. In both languages.", pt: "De rien. Agora, por favor, preencha este formulário. Nas duas línguas." },
  ],
}

export const ottawaBosses: Dialogue[] = [boss1, boss2]
