import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Wall Street (B2): idioms and expressions, one long dialogue (a walk with a retired trader) and the boss conversations
// (a debate with an overconfident stockbroker about putting everything in one stock, and getting your money back after
// his "can't lose" stock crashed). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const wallStreetPhrases: Sense[] = [
  p("Buy low, sell high", "baɪ loʊ sel haɪ", "baɪ ləʊ sel haɪ", {
    definition: "the basic rule of investing: buy when prices are down and sell when they are up",
    definitionPt: "A regra básica de investir: comprar quando os preços estão baixos e vender quando estão em alta.",
    translationPt: "Compre na baixa, venda na alta",
    example: { text: "The secret is simple: buy low, sell ____.", answer: "high", wrong: ["higher", "height", "hide"], pt: "O segredo é simples: compre na baixa, venda na alta." },
    topics: ['money'],
  }),
  p("Don't put all your eggs in one basket", "doʊnt pʊt ɔːl jɔːr eɡz ɪn wʌn ˈbæskɪt", "dəʊnt pʊt ɔːl jɔːr eɡz ɪn wʌn ˈbɑːskɪt", {
    definition: "don’t risk everything on one single plan or investment",
    definitionPt: "Não arrisque tudo num único plano ou investimento.",
    translationPt: "Não coloque todos os ovos na mesma cesta",
    example: { text: "Diversify! Don’t put all your eggs in one ____.", answer: "basket", wrong: ["baskets", "bucket", "casket"], pt: "Diversifique! Não coloque todos os ovos na mesma cesta." },
    topics: ['money'],
  }),
  p("Make a killing", "meɪk ə ˈkɪlɪŋ", "meɪk ə ˈkɪlɪŋ", {
    definition: "earn a lot of money very quickly",
    definitionPt: "Ganhar muito dinheiro muito rápido.",
    translationPt: "Ganhar uma fortuna",
    example: { text: "She made a ____ when she sold her shares.", answer: "killing", wrong: ["kill", "killer", "billing"], pt: "Ela ganhou uma fortuna quando vendeu as ações." },
    topics: ['money'],
  }),
  p("Cash cow", "kæʃ kaʊ", "kæʃ kaʊ", {
    definition: "a product or business that makes a lot of money with little effort",
    definitionPt: "Um produto ou negócio que dá muito dinheiro com pouco esforço.",
    translationPt: "Galinha dos ovos de ouro",
    example: { text: "That old product is the company’s cash ____.", answer: "cow", wrong: ["cows", "car", "cab"], pt: "Aquele produto antigo é a galinha dos ovos de ouro da empresa." },
    topics: ['money', 'work'],
  }),
  p("Go belly up", "ɡoʊ ˈbeli ʌp", "ɡəʊ ˈbeli ʌp", {
    definition: "(of a business) fail and close because it has no money",
    definitionPt: "(negócio) fracassar e fechar por falta de dinheiro.",
    translationPt: "Quebrar, ir à falência",
    example: { text: "The startup went ____ up after one year.", answer: "belly", wrong: ["bell", "belt", "bully"], pt: "A startup quebrou depois de um ano." },
    topics: ['money', 'work'],
  }),
  p("In the red", "ɪn ðə red", "ɪn ðə red", {
    definition: "losing money or owing money",
    definitionPt: "Perdendo dinheiro ou devendo dinheiro.",
    translationPt: "No vermelho",
    example: { text: "The company is in the ____ again this year.", answer: "red", wrong: ["read", "rid", "bed"], pt: "A empresa está no vermelho de novo este ano." },
    topics: ['money'],
  }),
  p("In the black", "ɪn ðə blæk", "ɪn ðə blæk", {
    definition: "making a profit; not owing money",
    definitionPt: "Dando lucro; sem dever dinheiro.",
    translationPt: "No azul",
    example: { text: "After two bad years, the store is finally in the ____.", answer: "black", wrong: ["back", "block", "blank"], pt: "Depois de dois anos ruins, a loja finalmente está no azul." },
    note: "Em inglês, o lucro é preto (black), e não azul.",
    topics: ['money'],
  }),
  p("Money doesn't grow on trees", "ˈmʌni ˈdʌzənt ɡroʊ ɑːn triːz", "ˈmʌni ˈdʌzənt ɡrəʊ ɒn triːz", {
    definition: "money is limited and hard to get, so don’t waste it",
    definitionPt: "Dinheiro é limitado e difícil de ganhar, então não o desperdice.",
    translationPt: "Dinheiro não dá em árvore",
    example: { text: "Turn off the lights! Money doesn’t grow on ____.", answer: "trees", wrong: ["tree", "trays", "streets"], pt: "Apague as luzes! Dinheiro não dá em árvore." },
    topics: ['money'],
  }),
  p("Cut your losses", "kʌt jɔːr ˈlɔːsɪz", "kʌt jɔː ˈlɒsɪz", {
    definition: "stop doing something that is failing before you lose even more",
    definitionPt: "Parar de fazer algo que está dando errado antes de perder ainda mais.",
    translationPt: "Parar antes que o prejuízo aumente",
    example: { text: "The shop isn’t working. It’s time to cut your ____.", answer: "losses", wrong: ["loss", "lessons", "bosses"], pt: "A loja não está dando certo. É hora de parar antes que o prejuízo aumente." },
    topics: ['money', 'actions'],
  }),
  p("Break the bank", "breɪk ðə bæŋk", "breɪk ðə bæŋk", {
    definition: "cost too much; use all the money you have",
    definitionPt: "Custar caro demais; gastar todo o dinheiro que você tem.",
    translationPt: "Custar uma fortuna",
    example: { text: "A cheap pizza won’t break the ____.", answer: "bank", wrong: ["banks", "bench", "back"], pt: "Uma pizza barata não vai custar uma fortuna." },
    topics: ['money'],
  }),
  p("A fool and his money are soon parted", "ə fuːl ənd hɪz ˈmʌni ɑːr suːn ˈpɑːrtɪd", "ə fuːl ənd hɪz ˈmʌni ɑː suːn ˈpɑːtɪd", {
    definition: "people who aren’t careful with money lose it quickly",
    definitionPt: "Quem não é cuidadoso com dinheiro o perde rápido.",
    translationPt: "Dinheiro na mão de bobo dura pouco",
    example: { text: "He bought a gold toilet. A fool and his money are soon ____.", answer: "parted", wrong: ["parting", "party", "partied"], pt: "Ele comprou uma privada de ouro. Dinheiro na mão de bobo dura pouco." },
    topics: ['money'],
  }),
  p("Bet the farm", "bet ðə fɑːrm", "bet ðə fɑːm", {
    definition: "risk everything you have on one thing",
    definitionPt: "Arriscar tudo o que você tem numa coisa só.",
    translationPt: "Apostar tudo",
    example: { text: "Don’t bet the ____ on one stock.", answer: "farm", wrong: ["farms", "firm", "form"], pt: "Não aposte tudo numa ação só." },
    topics: ['money'],
  }),
  p("Get-rich-quick scheme", "ɡet rɪtʃ kwɪk skiːm", "ɡet rɪtʃ kwɪk skiːm", {
    definition: "a plan that promises a lot of money fast, but is usually a trick",
    definitionPt: "Um plano que promete muito dinheiro rápido, mas geralmente é golpe.",
    translationPt: "Esquema de enriquecimento rápido",
    example: { text: "Twenty percent a month? That’s a get-rich-quick ____.", answer: "scheme", wrong: ["schemes", "scream", "theme"], pt: "Vinte por cento ao mês? Isso é esquema de enriquecimento rápido." },
    topics: ['money'],
  }),
  p("Golden handshake", "ˈɡoʊldən ˈhændʃeɪk", "ˈɡəʊldən ˈhændʃeɪk", {
    definition: "a big payment that a company gives someone when they leave their job",
    definitionPt: "Um pagamento grande que a empresa dá a alguém quando ele sai do emprego.",
    translationPt: "Indenização gorda na saída",
    example: { text: "When he retired, the bank gave him a golden ____.", answer: "handshake", wrong: ["handshakes", "handbag", "milkshake"], pt: "Quando ele se aposentou, o banco deu a ele uma indenização gorda." },
    topics: ['money', 'work'],
  }),
  p("Throw good money after bad", "θroʊ ɡʊd ˈmʌni ˈæftər bæd", "θrəʊ ɡʊd ˈmʌni ˈɑːftə bæd", {
    definition: "keep spending money on something that has already failed",
    definitionPt: "Continuar gastando dinheiro em algo que já deu errado.",
    translationPt: "Jogar dinheiro fora",
    example: { text: "Don’t fix that old car again. You’re throwing good money after ____.", answer: "bad", wrong: ["badly", "bed", "bat"], pt: "Não conserte aquele carro velho de novo. Você está jogando dinheiro fora." },
    topics: ['money'],
  }),
]

const dlg1: Sense = dialogue("wall-street-walk-with-a-retired-trader", "A walk on Wall Street with a retired trader", {
  cefr: 'B2',
  summaryPt: "Com um operador aposentado: o pregão de antigamente, o letreiro de cotações, as ações que sobem e descem, o touro e o urso, a recessão de 2008, o nervosismo, o pé-de-meia, diversificar, um financista famoso e a inflação do café",
  topics: ['money', 'places'],
  dialogue: {
    scene: "A retired trader who worked on Wall Street for forty years walks with you around the Stock Exchange and tells you his stories.",
    scenePt: "Um operador aposentado que trabalhou quarenta anos em Wall Street caminha com você em volta da Bolsa e conta as histórias dele.",
    partner: { name: "Sal, a retired Wall Street trader", icon: "📈" },
    turns: [
      { speaker: 'them', text: "So you want to see the real Wall Street? I worked here for forty years.", pt: "Então você quer ver a Wall Street de verdade? Trabalhei aqui por quarenta anos." },
      { speaker: 'you', text: "Yes, please! Is that the Stock Exchange, the building with the big columns?", pt: "Sim, por favor! Aquela é a Bolsa de Valores, o prédio com as colunas grandes?", wrong: ["Yes, please! Is that the Stock Exchange, the building with the columns bigs?", "Yes, please! That is the Stock Exchange, the building with the big columns?", "Yes, please! Is that the Stock Exchange, the building of the big columns?"] },
      { speaker: 'them', text: "That’s it. When I started, it was crazy inside.", pt: "Isso mesmo. Quando eu comecei, lá dentro era uma loucura." },
      { speaker: 'you', text: "I saw old photos. The ____ was full of people shouting and waving papers.", answer: "trading floor", wrong: ["trading floors", "trade flower", "trading door"], pt: "Eu vi fotos antigas. O pregão era cheio de gente gritando e balançando papéis." },
      { speaker: 'them', text: "That was me, shouting! Buy! Sell!", pt: "Era eu, gritando! Compra! Vende!" },
      { speaker: 'you', text: "Right. In the past, ____ shouted orders on the floor of the exchange.", answer: "traders", wrong: ["trader", "trailers", "treaters"], pt: "Isso. Antigamente, os operadores gritavam ordens no pregão da bolsa." },
      { speaker: 'them', text: "Now it’s all computers. Quiet like a library.", pt: "Agora é tudo computador. Silencioso como uma biblioteca." },
      { speaker: 'you', text: "But the ____ on the building shows stock prices all day.", answer: "ticker", wrong: ["tickers", "ticket", "tinker"], pt: "Mas o letreiro do prédio mostra os preços das ações o dia todo." },
      { speaker: 'them', text: "Look at those numbers. Green, red, green, red.", pt: "Olhe esses números. Verde, vermelho, verde, vermelho." },
      { speaker: 'you', text: "Wow, stock prices ____ every second!", answer: "fluctuate", wrong: ["fluctuated", "flutter", "fluctuation"], pt: "Uau, os preços das ações oscilam a cada segundo!" },
      { speaker: 'them', text: "And the tech companies are the craziest.", pt: "E as empresas de tecnologia são as mais malucas." },
      { speaker: 'you', text: "I know. Tech ____ go up and down very fast.", answer: "stocks", wrong: ["stock", "stacks", "socks"], pt: "Eu sei. As ações de tecnologia sobem e descem muito rápido." },
      { speaker: 'them', text: "Now come and see the famous bronze bull.", pt: "Agora venha ver o famoso touro de bronze." },
      { speaker: 'you', text: "The Charging Bull! Investors are ____ about tech stocks this year, like the bull.", answer: "bullish", wrong: ["bully", "bullet", "bushy"], pt: "O Charging Bull! Os investidores estão otimistas com as ações de tecnologia neste ano, como o touro." },
      { speaker: 'them', text: "Ha, exactly. The bull pushes prices up. And the opposite animal is a bear.", pt: "Ha, exatamente. O touro empurra os preços para cima. E o animal oposto é o urso." },
      { speaker: 'you', text: "Like a bear, many experts are ____ about the housing market.", answer: "bearish", wrong: ["beary", "bearable", "boorish"], pt: "Como um urso, muitos especialistas estão pessimistas com o mercado imobiliário." },
      { speaker: 'them', text: "Smart. I’ve seen a lot of bad times here.", pt: "Esperto. Eu vi muitos tempos ruins aqui." },
      { speaker: 'you', text: "Like the crisis? Millions of people lost their homes in the 2008 ____.", answer: "recession", wrong: ["recess", "reception", "procession"], pt: "Como a crise? Milhões de pessoas perderam a casa na recessão de 2008." },
      { speaker: 'them', text: "Terrible days. Grown men cried on the street.", pt: "Dias terríveis. Homens feitos choravam na rua." },
      { speaker: 'you', text: "It must be stressful. Trading is a ____ job; you can lose millions in a minute.", answer: "high-stakes", wrong: ["high-steaks", "high-stake", "highest-stakes"], pt: "Deve ser estressante. Operar na bolsa é um trabalho de alto risco; dá para perder milhões num minuto." },
      { speaker: 'them', text: "And when the news was bad, nobody could sleep.", pt: "E quando a notícia era ruim, ninguém dormia." },
      { speaker: 'you', text: "I believe it. Investors were ____ after the bad news.", answer: "jittery", wrong: ["jitter", "glittery", "jolly"], pt: "Eu acredito. Os investidores ficavam nervosos depois da notícia ruim." },
      { speaker: 'them', text: "So, young friend, do you save money?", pt: "E então, meu jovem, você guarda dinheiro?" },
      { speaker: 'you', text: "A little. My parents saved a small ____ for their retirement, and I’m starting one too.", answer: "nest egg", wrong: ["nest eggs", "next egg", "nest edge"], pt: "Um pouco. Os meus pais juntaram um pequeno pé-de-meia para a aposentadoria, e eu estou começando o meu." },
      { speaker: 'them', text: "Good. And what do you invest in?", pt: "Ótimo. E você investe em quê?" },
      { speaker: 'you', text: "A bit of everything. Smart investors always ____.", answer: "diversify", wrong: ["diversity", "diverse", "divorce"], pt: "Um pouco de tudo. Investidores espertos sempre diversificam." },
      { speaker: 'them', text: "Ha! You don’t need me. One more stop: that old building was a famous banker’s office.", pt: "Ha! Você não precisa de mim. Mais uma parada: aquele prédio antigo era o escritório de um banqueiro famoso." },
      { speaker: 'you', text: "I read about him. A famous ____ lent money to the government in 1907.", answer: "financier", wrong: ["financiers", "finance", "fiancé"], pt: "Li sobre ele. Um financista famoso emprestou dinheiro ao governo em 1907." },
      { speaker: 'them', text: "That’s right. Now, coffee? My treat. Prices are crazy these days, though.", pt: "Isso mesmo. Agora, um café? Eu pago. Mas os preços estão uma loucura hoje em dia." },
      { speaker: 'you', text: "I know. With high ____, a coffee costs more every month.", answer: "inflation", wrong: ["inflations", "infection", "inflammation"], pt: "Eu sei. Com a inflação alta, o café custa mais todo mês." },
    ],
  },
})

export const wallStreetDialogues: Sense[] = [dlg1]

const gordon = { name: "Gordon Price, o corretor da bolsa", icon: "💼" }

const boss1: Dialogue = {
  scene: "Gordon Price is a stockbroker in a shiny suit who never stops smiling. He wants you to put all your savings into one hot stock. You think that’s a terrible idea, and he loves to argue.",
  scenePt: "O Gordon Price é um corretor de terno brilhante que nunca para de sorrir. Ele quer que você coloque todas as suas economias numa única ação da moda. Você acha uma péssima ideia, e ele adora discutir.",
  partner: gordon,
  turns: [
    { speaker: 'them', text: "Kid! I’ve got a stock that can’t lose. Robots in space! Put everything in it. Everything!", pt: "Garoto! Tenho uma ação que não tem como perder. Robôs no espaço! Coloque tudo nela. Tudo!" },
    { speaker: 'you', text: "Everything? That sounds like a terrible idea.", pt: "Tudo? Isso parece uma péssima ideia.", wrong: ["Everything? That sounds a terrible idea like.", "Everything? That sound like a terrible idea.", "Everything? That sounds like terrible idea."] },
    { speaker: 'them', text: "Terrible? It went up three hundred percent this year!", pt: "Péssima? Ela subiu trezentos por cento este ano!" },
    { speaker: 'you', text: "That’s the problem. It’s very ____; it can lose half its value in a month.", answer: "volatile", wrong: ["volatility", "valuable", "voluble"], pt: "Esse é o problema. Ela é muito volátil; pode perder metade do valor em um mês." },
    { speaker: 'them', text: "Ha! Big risk, big reward. That’s Wall Street.", pt: "Ha! Risco grande, prêmio grande. Isso é Wall Street." },
    { speaker: 'you', text: "Maybe for you. I’d rather ____ my investments: stocks, bonds and a little gold.", answer: "diversify", wrong: ["diverse", "diversity", "divorce"], pt: "Talvez para você. Prefiro diversificar os meus investimentos: ações, títulos e um pouco de ouro." },
    { speaker: 'them', text: "Bonds! Bonds are for grandmas!", pt: "Títulos! Título é coisa de vovó!" },
    { speaker: 'you', text: "My grandma is doing fine. She lives on the ____ from her old stocks.", answer: "dividends", wrong: ["dividend", "divisions", "devices"], pt: "A minha avó está muito bem. Ela vive dos dividendos das ações antigas dela." },
    { speaker: 'them', text: "But this company is the future! Robots! Space!", pt: "Mas esta empresa é o futuro! Robôs! Espaço!" },
    { speaker: 'you', text: "Is it making money? I read that the company isn’t ____ yet, but its stock is expensive.", answer: "profitable", wrong: ["profitably", "profit", "portable"], pt: "Ela dá dinheiro? Li que a empresa ainda não dá lucro, mas a ação dela é cara." },
    { speaker: 'them', text: "Profit comes later! Everyone is buying it.", pt: "O lucro vem depois! Todo mundo está comprando." },
    { speaker: 'you', text: "That’s what worries me. Some experts think tech stocks are ____, and I agree.", answer: "overvalued", wrong: ["overvalue", "undervalued", "overflowed"], pt: "É isso que me preocupa. Alguns especialistas acham que as ações de tecnologia estão supervalorizadas, e eu concordo." },
    { speaker: 'them', text: "Experts! Experts know nothing. I made a killing last year.", pt: "Especialistas! Especialistas não sabem nada. Eu ganhei uma fortuna no ano passado." },
    { speaker: 'you', text: "Good for you. But my uncle lost his whole ____ in one bad investment.", answer: "nest egg", wrong: ["nest eggs", "next egg", "nest edge"], pt: "Que bom para você. Mas o meu tio perdeu o pé-de-meia inteiro num investimento ruim." },
    { speaker: 'them', text: "Your uncle didn’t have me as his broker!", pt: "O seu tio não me tinha como corretor!" },
    { speaker: 'you', text: "That’s exactly what his broker told him, too.", pt: "Foi exatamente isso que o corretor dele disse também.", wrong: ["That’s exactly what his broker said him, too.", "That’s exactly that his broker told him, too.", "That’s exactly what his broker told to him, too."] },
    { speaker: 'them', text: "Ha! Fine, fine. So what would you do with ten thousand dollars?", pt: "Ha! Tá, tá. Então o que você faria com dez mil dólares?" },
    { speaker: 'you', text: "Do what my grandmother does. She invests ____ and never panics.", answer: "prudently", wrong: ["prudent", "proudly", "prudence"], pt: "Faria como a minha avó. Ela investe com prudência e nunca entra em pânico." },
    { speaker: 'them', text: "Boring!", pt: "Que chato!" },
    { speaker: 'you', text: "Boring is fine. And remember: don’t put all your eggs in one ____.", answer: "basket", wrong: ["baskets", "bucket", "casket"], pt: "Chato está ótimo. E lembre-se: não coloque todos os ovos na mesma cesta." },
    { speaker: 'them', text: "Ha! You sound like my mother.", pt: "Ha! Você fala igual à minha mãe." },
    { speaker: 'you', text: "Your mother is right. A fool and his money are soon ____.", answer: "parted", wrong: ["parting", "party", "partied"], pt: "A sua mãe tem razão. Dinheiro na mão de bobo dura pouco." },
    { speaker: 'them', text: "OK, kid, you win this round. But when my stock goes to the moon, don’t cry!", pt: "Tá bom, garoto, você ganhou esta rodada. Mas quando a minha ação for para a lua, não chore!" },
  ],
}

const boss2: Dialogue = {
  scene: "You bought a few shares of Gordon’s “can’t lose” stock after all. Yesterday, it crashed. You go to his office to get your money back.",
  scenePt: "No fim, você comprou algumas ações da empresa “que não podia cair” do Gordon. Ontem, ela despencou. Você vai ao escritório dele pegar o seu dinheiro de volta.",
  partner: gordon,
  turns: [
    { speaker: 'them', text: "Kid! Good to see you. Ah… you look angry.", pt: "Garoto! Que bom te ver. Ah… você parece bravo." },
    { speaker: 'you', text: "I am. You said the stock couldn’t lose. Yesterday it lost seventy percent.", pt: "Estou. Você disse que a ação não tinha como perder. Ontem ela perdeu setenta por cento.", wrong: ["I am. You said the stock can’t lost. Yesterday it lost seventy percent.", "I am. You said the stock couldn’t lose. Yesterday it losed seventy percent.", "I am. You told the stock couldn’t lose. Yesterday it lost seventy percents."] },
    { speaker: 'them', text: "The market goes up and down. That’s normal.", pt: "O mercado sobe e desce. É normal." },
    { speaker: 'you', text: "I know, stock prices ____ every second. But seventy percent?", answer: "fluctuate", wrong: ["fluctuated", "flutter", "fluctuation"], pt: "Eu sei, os preços das ações oscilam a cada segundo. Mas setenta por cento?" },
    { speaker: 'them', text: "Bad luck. Nobody could see it coming.", pt: "Azar. Ninguém tinha como prever." },
    { speaker: 'you', text: "Really? The news says the documents were ____!", answer: "fraudulent", wrong: ["fraud", "frequent", "fragrant"], pt: "Sério? O noticiário diz que os documentos eram fraudulentos!" },
    { speaker: 'them', text: "Rumors! Just rumors.", pt: "Boatos! Só boatos." },
    { speaker: 'you', text: "Not rumors. A financial ____ discovered the fraud.", answer: "watchdog", wrong: ["watchdogs", "watchtower", "hotdog"], pt: "Não são boatos. Um órgão fiscalizador financeiro descobriu a fraude." },
    { speaker: 'them', text: "OK, OK. But I didn’t know. I promise.", pt: "Tá, tá. Mas eu não sabia. Eu juro." },
    { speaker: 'you', text: "Then why did you sell? You ____ your shares before the price fell!", answer: "offloaded", wrong: ["offload", "overloaded", "offended"], pt: "Então por que você vendeu? Você se livrou das suas ações antes de o preço cair!" },
    { speaker: 'them', text: "That was… a coincidence. I needed cash for my boat.", pt: "Aquilo foi… coincidência. Eu precisava de dinheiro para o meu barco." },
    { speaker: 'you', text: "A boat? Remember when the ____ fined the bank for lying to clients? You could be next.", answer: "regulator", wrong: ["regulation", "regular", "refrigerator"], pt: "Um barco? Lembra quando o órgão regulador multou o banco por mentir aos clientes? Você pode ser o próximo." },
    { speaker: 'them', text: "Whoa, whoa. No need for that. Let’s talk like friends.", pt: "Opa, opa. Não precisa disso. Vamos conversar como amigos." },
    { speaker: 'you', text: "Fine. I want my money back, or at least most of it.", pt: "Tudo bem. Quero o meu dinheiro de volta, ou pelo menos a maior parte.", wrong: ["Fine. I want my money back, or at least the most of it.", "Fine. I want back my money, or at less most of it.", "Fine. I want my money return, or at least most of it."] },
    { speaker: 'them', text: "All of it? I can’t. The company has no money left.", pt: "Tudo? Não dá. A empresa não tem mais dinheiro." },
    { speaker: 'you', text: "I know. An ____ company can’t pay its workers. But you can pay me.", answer: "insolvent", wrong: ["insolent", "solvent", "insulted"], pt: "Eu sei. Uma empresa insolvente não consegue pagar os funcionários. Mas você consegue me pagar." },
    { speaker: 'them', text: "Ha! OK. Fifty percent, and we forget all this.", pt: "Ha! Tá. Cinquenta por cento, e a gente esquece tudo isso." },
    { speaker: 'you', text: "Eighty. You promised it couldn’t lose. It was a get-rich-quick ____.", answer: "scheme", wrong: ["schemes", "scream", "theme"], pt: "Oitenta. Você prometeu que não tinha como perder. Era um esquema de enriquecimento rápido." },
    { speaker: 'them', text: "Sixty-five?", pt: "Sessenta e cinco?" },
    { speaker: 'you', text: "Seventy-five, and I don’t call anyone. It’s time to cut your ____.", answer: "losses", wrong: ["loss", "lessons", "bosses"], pt: "Setenta e cinco, e eu não ligo para ninguém. É hora de parar antes que o prejuízo aumente." },
    { speaker: 'them', text: "You’re tough, kid. Seventy-five. Deal.", pt: "Você é duro, garoto. Setenta e cinco. Fechado." },
    { speaker: 'you', text: "Deal. Next time, I’ll be like my parents. Older people usually invest more ____.", answer: "conservatively", wrong: ["conservative", "conversationally", "conservation"], pt: "Fechado. Da próxima vez, vou ser como os meus pais. Os mais velhos costumam investir de forma mais conservadora." },
    { speaker: 'them', text: "Ha! Smart kid. You should work on Wall Street.", pt: "Ha! Garoto esperto. Você devia trabalhar em Wall Street." },
  ],
}

export const wallStreetBosses: Dialogue[] = [boss1, boss2]
