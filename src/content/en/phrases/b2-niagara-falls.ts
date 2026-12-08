import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Niagara Falls (B2): idioms and expressions, one long dialogue (a boat ride, the daredevil museum, the tourist strip
// and the wine country) and the boss conversations (a debate about dangerous stunts and a complaint about a jet boat
// ride). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const niagaraFallsPhrases: Sense[] = [
  p("Living on the edge", "ˈlɪvɪŋ ɑːn ði edʒ", "ˈlɪvɪŋ ɒn ði edʒ", {
    definition: "doing exciting and dangerous things",
    definitionPt: "Fazer coisas emocionantes e perigosas.",
    translationPt: "Viver no limite",
    example: { text: "He loves living on the ____.", answer: "edge", wrong: ["hedge", "age", "edges"], pt: "Ele adora viver no limite." },
    topics: ['actions', 'feelings'],
  }),
  p("A close call", "ə kloʊs kɔːl", "ə kləʊs kɔːl", {
    definition: "a situation where something bad almost happened",
    definitionPt: "Uma situação em que algo ruim quase aconteceu.",
    translationPt: "Foi por pouco",
    example: { text: "The boat almost hit the rocks. That was a close ____!", answer: "call", wrong: ["cold", "coal", "calls"], pt: "O barco quase bateu nas pedras. Foi por pouco!" },
    topics: ['communication'],
  }),
  p("Dodge a bullet", "dɑːdʒ ə ˈbʊlɪt", "dɒdʒ ə ˈbʊlɪt", {
    definition: "escape a bad situation just in time",
    definitionPt: "Escapar de uma situação ruim bem na hora.",
    translationPt: "Escapar de uma boa",
    example: { text: "We missed that storm. We really dodged a ____.", answer: "bullet", wrong: ["ballet", "bullets", "bulletin"], pt: "Escapamos daquela tempestade. Escapamos de uma boa." },
    topics: ['communication'],
  }),
  p("Make a splash", "meɪk ə splæʃ", "meɪk ə splæʃ", {
    definition: "do something that gets a lot of attention",
    definitionPt: "Fazer algo que chama muita atenção.",
    translationPt: "Causar sensação",
    example: { text: "The new show made a ____ in town.", answer: "splash", wrong: ["flash", "splat", "splashes"], pt: "O show novo causou sensação na cidade." },
    topics: ['communication'],
  }),
  p("Soaked to the bone", "soʊkt tə ðə boʊn", "səʊkt tə ðə bəʊn", {
    definition: "completely wet, all the way through your clothes",
    definitionPt: "Completamente molhado, com a roupa toda encharcada.",
    translationPt: "Molhado até os ossos",
    example: { text: "After the boat ride, we were soaked to the ____.", answer: "bone", wrong: ["bowl", "born", "bones"], pt: "Depois do passeio de barco, estávamos molhados até os ossos." },
    topics: ['descriptions', 'nature'],
  }),
  p("At your own risk", "ət jɔːr oʊn rɪsk", "ət jɔːr əʊn rɪsk", {
    definition: "you are responsible if something bad happens",
    definitionPt: "Você é o responsável se algo ruim acontecer.",
    translationPt: "Por sua conta e risco",
    example: { text: "Swim here at your own ____.", answer: "risk", wrong: ["rink", "wrist", "risks"], pt: "Nade aqui por sua conta e risco." },
    topics: ['communication'],
  }),
  p("Nerves of steel", "nɝːvz əv stiːl", "nɜːvz əv stiːl", {
    definition: "the ability to stay calm in a dangerous situation",
    definitionPt: "A capacidade de ficar calmo numa situação perigosa.",
    translationPt: "Nervos de aço",
    example: { text: "Tightrope walkers need nerves of ____.", answer: "steel", wrong: ["steal", "stale", "still"], pt: "Equilibristas precisam de nervos de aço." },
    topics: ['feelings', 'people'],
  }),
  p("Tie the knot", "taɪ ðə nɑːt", "taɪ ðə nɒt", {
    definition: "get married",
    definitionPt: "Casar.",
    translationPt: "Casar, juntar os trapinhos",
    example: { text: "They tied the ____ next to the falls.", answer: "knot", wrong: ["not", "nut", "knots"], pt: "Eles se casaram ao lado das cataratas." },
    topics: ['family'],
  }),
  p("Pop the question", "pɑːp ðə ˈkwestʃən", "pɒp ðə ˈkwestʃən", {
    definition: "ask someone to marry you",
    definitionPt: "Pedir alguém em casamento.",
    translationPt: "Fazer o pedido de casamento",
    example: { text: "He popped the ____ on the boat.", answer: "question", wrong: ["questions", "quest", "caution"], pt: "Ele fez o pedido de casamento no barco." },
    topics: ['family', 'communication'],
  }),
  p("Take my breath away", "teɪk maɪ breθ əˈweɪ", "teɪk maɪ breθ əˈweɪ", {
    definition: "be so beautiful or surprising that it amazes you",
    definitionPt: "Ser tão bonito ou surpreendente que deixa você maravilhado.",
    translationPt: "Me deixar sem fôlego",
    example: { text: "The falls took my breath ____.", answer: "away", wrong: ["way", "always", "aware"], pt: "As cataratas me deixaram sem fôlego." },
    topics: ['feelings', 'nature'],
  }),
  p("A tourist trap", "ə ˈtʊrɪst træp", "ə ˈtʊərɪst træp", {
    definition: "a place that charges visitors too much for things of low quality",
    definitionPt: "Um lugar que cobra caro demais dos visitantes por coisas de baixa qualidade.",
    translationPt: "Pega-turista",
    example: { text: "This street is a real tourist ____.", answer: "trap", wrong: ["track", "trip", "tap"], pt: "Esta rua é um verdadeiro pega-turista." },
    topics: ['places', 'money'],
  }),
  p("Learn the ropes", "lɝːn ðə roʊps", "lɜːn ðə rəʊps", {
    definition: "learn how to do a job or an activity",
    definitionPt: "Aprender a fazer um trabalho ou uma atividade.",
    translationPt: "Pegar o jeito, aprender o básico",
    example: { text: "It took me a month to learn the ____.", answer: "ropes", wrong: ["robes", "roses", "rope"], pt: "Levei um mês para pegar o jeito." },
    topics: ['work'],
  }),
  p("Leap of faith", "liːp əv feɪθ", "liːp əv feɪθ", {
    definition: "a decision to trust something you cannot be sure about",
    definitionPt: "Uma decisão de confiar em algo de que não se pode ter certeza.",
    translationPt: "Um salto no escuro, um ato de fé",
    example: { text: "Trusting the rope is a leap of ____.", answer: "faith", wrong: ["face", "fate", "fade"], pt: "Confiar na corda é um salto no escuro." },
    topics: ['feelings'],
  }),
  p("Give it a shot", "ɡɪv ɪt ə ʃɑːt", "ɡɪv ɪt ə ʃɒt", {
    definition: "try to do something",
    definitionPt: "Tentar fazer algo.",
    translationPt: "Tentar, arriscar",
    example: { text: "I’ve never tried icewine, but I’ll give it a ____.", answer: "shot", wrong: ["shoot", "short", "shut"], pt: "Nunca provei vinho do gelo, mas vou arriscar." },
    topics: ['actions'],
  }),
  p("Keep your head above water", "kiːp jɔːr hed əˈbʌv ˈwɑːtɚ", "kiːp jɔː hed əˈbʌv ˈwɔːtə", {
    definition: "manage to survive, especially when you have money problems",
    definitionPt: "Conseguir se manter, principalmente com problemas de dinheiro.",
    translationPt: "Manter a cabeça fora d’água",
    example: { text: "With these prices, it’s hard to keep my head above ____.", answer: "water", wrong: ["waiter", "wander", "waters"], pt: "Com esses preços, é difícil manter a cabeça fora d’água." },
    topics: ['money'],
  }),
]

const dlg1: Sense = dialogue("niagara-falls-boat-and-wine", "Under the falls and into wine country", {
  cefr: 'B2',
  summaryPt: "Com uma guia: o barco embaixo das cataratas, o museu dos aventureiros, a rua dos pega-turistas e o vinho do gelo",
  topics: ['places', 'nature'],
  dialogue: {
    scene: "A local guide takes you on a boat to the bottom of the falls, then shows you the town’s history, its colorful tourist street and the wine country nearby.",
    scenePt: "Uma guia daqui leva você de barco até o pé das cataratas e depois mostra a história da cidade, a rua turística colorida e a região dos vinhos ali perto.",
    partner: { name: "Grace, a local guide", icon: "🌈" },
    turns: [
      { speaker: 'them', text: "Here are your ponchos. Listen to that!", pt: "Aqui estão as capas de chuva. Escuta só isso!" },
      { speaker: 'you', text: "Wow! The falls make a ____ noise.", answer: "thunderous", wrong: ["thunderstorm", "thundered", "thirsty"], pt: "Uau! As cataratas fazem um barulho estrondoso." },
      { speaker: 'them', text: "Hold on. We’re getting close to the Horseshoe Falls.", pt: "Segure firme. Estamos chegando perto da queda em ferradura." },
      { speaker: 'you', text: "____ yourself; we’re going under the falls!", answer: "Brace", accepted: ["brace"], wrong: ["Bracelet", "Braces", "Raise"], pt: "Segure-se; vamos passar embaixo das cataratas!" },
      { speaker: 'them', text: "Ha! Are you OK?", pt: "Ha! Tudo bem?" },
      { speaker: 'you', text: "Not really. I ____ the rail when the boat got close to the falls.", answer: "clutched", wrong: ["clutch", "clashed", "clutches"], pt: "Mais ou menos. Agarrei o corrimão quando o barco chegou perto das cataratas." },
      { speaker: 'them', text: "Everyone does. Could you hear me back there?", pt: "Todo mundo faz isso. Você conseguia me ouvir lá atrás?" },
      { speaker: 'you', text: "No way. Under the falls, the noise was ____.", answer: "deafening", wrong: ["deafened", "defining", "deadening"], pt: "Nem pensar. Embaixo das cataratas, o barulho era ensurdecedor." },
      { speaker: 'them', text: "And the ponchos? Did they help?", pt: "E as capas? Ajudaram?" },
      { speaker: 'you', text: "Not much. We were ____ after the boat ride.", answer: "soaked", wrong: ["soaks", "sacked", "soaped"], pt: "Não muito. Ficamos encharcados depois do passeio de barco." },
      { speaker: 'them', text: "Now, the museum. See this old barrel? A teacher went over the falls in it in 1901.", pt: "Agora, o museu. Está vendo este barril velho? Uma professora desceu as cataratas nele em 1901." },
      { speaker: 'you', text: "I read about her. The first ____ to survive the falls was a 63-year-old teacher.", answer: "daredevil", wrong: ["devil", "daredevils", "daydream"], pt: "Li sobre ela. O primeiro aventureiro a sobreviver às cataratas foi uma professora de 63 anos." },
      { speaker: 'them', text: "Brave, right?", pt: "Corajosa, né?" },
      { speaker: 'you', text: "Brave? Going over the falls in a barrel is ____.", answer: "foolhardy", wrong: ["foolproof", "hardy", "foolhardiness"], pt: "Corajosa? Descer as cataratas num barril é imprudência." },
      { speaker: 'them', text: "Maybe. She did it to get rich, but she died poor.", pt: "Talvez. Ela fez isso para ficar rica, mas morreu pobre." },
      { speaker: 'you', text: "Sad. And the barrel ____ had a pillow inside, right?", answer: "reportedly", wrong: ["reported", "repeatedly", "respectively"], pt: "Triste. E, segundo dizem, o barril tinha um travesseiro dentro, né?" },
      { speaker: 'them', text: "Yes. And look at this photo from 1859.", pt: "Sim. E olha esta foto de 1859." },
      { speaker: 'you', text: "In 1859, a man crossed the gorge on a ____. Incredible!", answer: "tightrope", wrong: ["tightropes", "lifeboat", "tightness"], pt: "Em 1859, um homem atravessou o desfiladeiro numa corda bamba. Incrível!" },
      { speaker: 'them', text: "Today, nobody can do that without permission.", pt: "Hoje, ninguém pode fazer isso sem autorização." },
      { speaker: 'you', text: "Good. The law ____ stunts at the falls, right?", answer: "prohibits", wrong: ["prohibit", "exhibits", "promotes"], pt: "Ótimo. A lei proíbe acrobacias nas cataratas, né?" },
      { speaker: 'them', text: "Right. Now, the famous tourist street: wax museums, haunted houses, games...", pt: "Isso. Agora, a famosa rua turística: museus de cera, casas mal-assombradas, jogos..." },
      { speaker: 'you', text: "Wow, the street near the falls is full of ____ signs.", answer: "gaudy", wrong: ["goody", "gaudier", "godly"], pt: "Uau, a rua perto das cataratas é cheia de placas espalhafatosas." },
      { speaker: 'them', text: "And a hot dog costs twelve dollars!", pt: "E um cachorro-quente custa doze dólares!" },
      { speaker: 'you', text: "Twelve? This street is a real tourist ____.", answer: "trap", wrong: ["track", "trip", "tap"], pt: "Doze? Esta rua é um verdadeiro pega-turista." },
      { speaker: 'them', text: "Let’s escape to the wine country. Try this glass.", pt: "Vamos fugir para a região dos vinhos. Prova esta taça." },
      { speaker: 'you', text: "Mmm. This wine has an ____ of honey and peach.", answer: "aroma", wrong: ["aura", "aromas", "armor"], pt: "Hmm. Este vinho tem aroma de mel e pêssego." },
      { speaker: 'them', text: "The grapes stay on the vine until they freeze in winter.", pt: "As uvas ficam no pé até congelarem no inverno." },
      { speaker: 'you', text: "So ____ is made from frozen grapes. That’s why it’s so sweet!", answer: "icewine", wrong: ["iceberg", "ice", "icing"], pt: "Então o vinho do gelo é feito de uvas congeladas. É por isso que é tão doce!" },
      { speaker: 'them', text: "Exactly. Cheers to a perfect day!", pt: "Exatamente. Um brinde a um dia perfeito!" },
    ],
  },
})

export const niagaraFallsDialogues: Sense[] = [dlg1]

const blaze = { name: "Blaze, o dublê radical", icon: "🛢️" }

const boss1: Dialogue = {
  scene: "Blaze, a former movie stuntman who runs a jet boat tour, tells you about his dream: to go over the falls in a barrel, live on TV. You try to talk him out of it.",
  scenePt: "O Blaze, um ex-dublê de cinema que comanda um passeio de lancha, conta o sonho dele: descer as cataratas num barril, ao vivo na TV. Você tenta convencê-lo a desistir.",
  partner: blaze,
  turns: [
    { speaker: 'them', text: "Big news! Next summer, I’m going over the falls in a barrel. Live on TV!", pt: "Novidade! No verão que vem, vou descer as cataratas num barril. Ao vivo na TV!" },
    { speaker: 'you', text: "Are you crazy? Many daredevils ____ trying to beat the falls.", answer: "perished", wrong: ["perish", "punished", "polished"], pt: "Você está louco? Muitos aventureiros morreram tentando vencer as cataratas." },
    { speaker: 'them', text: "Some survived! It’s possible!", pt: "Alguns sobreviveram! É possível!" },
    { speaker: 'you', text: "Barely. In a 1960 accident, the only ____ was a seven-year-old boy in a life jacket.", answer: "survivor", wrong: ["survival", "surveyor", "survivors"], pt: "Por pouco. Num acidente de 1960, o único sobrevivente foi um menino de sete anos de colete salva-vidas." },
    { speaker: 'them', text: "See? If a kid can do it, so can I.", pt: "Viu? Se uma criança conseguiu, eu também consigo." },
    { speaker: 'you', text: "And it’s ____ to show that stunt to children on TV.", answer: "irresponsible", wrong: ["responsible", "irreversible", "irresistible"], pt: "E é irresponsável mostrar essa acrobacia para crianças na TV." },
    { speaker: 'them', text: "Kids love it! And think of the attention I’ll get!", pt: "As crianças adoram! E pensa na atenção que eu vou ter!" },
    { speaker: 'you', text: "That’s the problem. You do dangerous stunts only for ____.", answer: "publicity", wrong: ["publicly", "publication", "politics"], pt: "Esse é o problema. Você faz acrobacias perigosas só pela publicidade." },
    { speaker: 'them', text: "And for the money! A network will show it everywhere.", pt: "E pelo dinheiro! Uma emissora vai mostrar no mundo todo." },
    { speaker: 'you', text: "They ____ the tightrope walk around the world in 2012, but that walker was tied to a safety line.", answer: "televised", wrong: ["televise", "televisions", "telephoned"], pt: "Transmitiram a travessia na corda bamba para o mundo todo em 2012, mas aquele equilibrista estava preso a uma linha de segurança." },
    { speaker: 'them', text: "Safety lines are for cowards.", pt: "Linha de segurança é para covarde." },
    { speaker: 'you', text: "No. His plan to cross the falls was ____, but it wasn’t crazy.", answer: "audacious", wrong: ["auspicious", "audible", "audacity"], pt: "Não. O plano dele de atravessar as cataratas era audacioso, mas não era loucura." },
    { speaker: 'them', text: "Mine isn’t crazy either. I’ll wear a helmet.", pt: "O meu também não é. Vou usar capacete." },
    { speaker: 'you', text: "The rocks near the edge are ____, helmet or not.", answer: "hazardous", wrong: ["harmless", "hazard", "hilarious"], pt: "As pedras perto da borda são perigosas, com ou sem capacete." },
    { speaker: 'them', text: "Nobody can stop me!", pt: "Ninguém pode me impedir!" },
    { speaker: 'you', text: "The police can. The law ____ stunts at the falls.", answer: "prohibits", wrong: ["prohibit", "exhibits", "promotes"], pt: "A polícia pode. A lei proíbe acrobacias nas cataratas." },
    { speaker: 'them', text: "So I pay a fine. Big deal.", pt: "Então eu pago uma multa. Grande coisa." },
    { speaker: 'you', text: "And if a rescue boat gets hurt, there will be a ____.", answer: "lawsuit", wrong: ["lawsuits", "lawyer", "laundry"], pt: "E se um barco de resgate se machucar, vai ter processo." },
    { speaker: 'them', text: "You worry too much. Life is short!", pt: "Você se preocupa demais. A vida é curta!" },
    { speaker: 'you', text: "I know you love living on the ____, but this is too much.", answer: "edge", wrong: ["hedge", "age", "edges"], pt: "Eu sei que você adora viver no limite, mas isso é demais." },
    { speaker: 'them', text: "So what should I do? Sit at home and watch TV?", pt: "Então o que eu faço? Fico em casa vendo TV?" },
    { speaker: 'you', text: "Train first. Tightrope walkers need nerves of ____, and years of practice.", answer: "steel", wrong: ["steal", "stale", "still"], pt: "Treine primeiro. Equilibristas precisam de nervos de aço e de anos de treino." },
    { speaker: 'them', text: "Hmm... A tightrope with a safety line... and permission from the city...", pt: "Hmm... Uma corda bamba com linha de segurança... e autorização da cidade..." },
    { speaker: 'you', text: "Now that’s a leap of ____ I can support!", answer: "faith", wrong: ["face", "fate", "fade"], pt: "Isso sim é um salto no escuro que eu apoio!" },
    { speaker: 'them', text: "Fine, no barrel. But you’re coming to watch my first walk!", pt: "Tá bom, nada de barril. Mas você vem assistir à minha primeira travessia!" },
  ],
}

const boss2: Dialogue = {
  scene: "You just took Blaze’s jet boat ride on the river. It was not what the website promised, and you go back to his ticket office to complain.",
  scenePt: "Você acabou de fazer o passeio de lancha do Blaze no rio. Não foi o que o site prometia, e você volta à bilheteria dele para reclamar.",
  partner: blaze,
  turns: [
    { speaker: 'them', text: "Welcome back! Did you enjoy my jet boat ride?", pt: "Bem-vindo de volta! Gostou do meu passeio de lancha?" },
    { speaker: 'you', text: "Enjoy it? I felt ____ on the jet boat.", answer: "queasy", wrong: ["queasily", "quiet", "greasy"], pt: "Gostar? Fiquei enjoado na lancha." },
    { speaker: 'them', text: "That’s just the adrenaline!", pt: "Isso é só a adrenalina!" },
    { speaker: 'you', text: "No. Your driver went so fast that one strong wave could ____ the boat!", answer: "topple", wrong: ["toddle", "tackle", "topic"], pt: "Não. O seu piloto foi tão rápido que uma onda forte poderia virar o barco!" },
    { speaker: 'them', text: "Never! He’s the best driver on the river.", pt: "Nunca! Ele é o melhor piloto do rio." },
    { speaker: 'you', text: "The ____ downstream can pull a boat under, and he went right next to it!", answer: "whirlpool", wrong: ["whirlwind", "whirlpools", "waterfall"], pt: "O redemoinho rio abaixo consegue puxar um barco para o fundo, e ele passou bem do lado!" },
    { speaker: 'them', text: "That’s the thrill! People pay for that.", pt: "Essa é a emoção! As pessoas pagam por isso." },
    { speaker: 'you', text: "And look at me. Even with the poncho, my shoes are ____.", answer: "soaked", wrong: ["soaks", "sacked", "soaped"], pt: "E olha para mim. Mesmo com a capa, os meus sapatos estão ensopados." },
    { speaker: 'them', text: "The ticket says you will get wet.", pt: "O ingresso diz que você vai se molhar." },
    { speaker: 'you', text: "Yes, the ticket had a ____ in very small letters.", answer: "disclaimer", wrong: ["declaimer", "disclaimers", "discipline"], pt: "É, o ingresso tinha um aviso legal em letras bem pequenas." },
    { speaker: 'them', text: "Exactly. Rules are rules.", pt: "Exatamente. Regras são regras." },
    { speaker: 'you', text: "And your website shows the falls, but we never saw them. That photo is just a ____ for tourists.", answer: "gimmick", wrong: ["gimmicks", "gimlet", "mimic"], pt: "E o seu site mostra as cataratas, mas a gente nunca viu. Aquela foto é só um chamariz para turistas." },
    { speaker: 'them', text: "OK, the photo is a bit old. But the ride was amazing!", pt: "Tá, a foto é um pouco antiga. Mas o passeio foi incrível!" },
    { speaker: 'you', text: "After all the ____, the ride was boring and scary at the same time.", answer: "hype", wrong: ["hope", "hip", "type"], pt: "Depois de todo o alarde, o passeio foi chato e assustador ao mesmo tempo." },
    { speaker: 'them', text: "Boring AND scary? That’s impossible!", pt: "Chato E assustador? Isso é impossível!" },
    { speaker: 'you', text: "Thirty minutes of waiting, and then the boat ____ missed the rocks!", answer: "narrowly", wrong: ["narrowed", "narrower", "normally"], pt: "Trinta minutos de espera, e depois o barco desviou das pedras por um triz!" },
    { speaker: 'them', text: "So what do you want? A free T-shirt?", pt: "Então o que você quer? Uma camiseta grátis?" },
    { speaker: 'you', text: "My money back. Give me a refund, or I will ____ you!", answer: "sue", wrong: ["sew", "sued", "shoe"], pt: "O meu dinheiro de volta. Me devolva o dinheiro, ou vou processar você!" },
    { speaker: 'them', text: "You can’t. You signed the waiver.", pt: "Não pode. Você assinou o termo de responsabilidade." },
    { speaker: 'you', text: "Then I’ll send a formal ____ to the company, and to the tourism office.", answer: "grievance", wrong: ["grievances", "grievous", "greatness"], pt: "Então vou mandar uma reclamação formal para a empresa, e para o escritório de turismo." },
    { speaker: 'them', text: "Whoa, whoa. Let’s not get the tourism office involved. That was a close call, I admit.", pt: "Opa, opa. Não vamos envolver o escritório de turismo. Foi por pouco, eu admito." },
    { speaker: 'you', text: "A close call? Honestly, the other passengers and I dodged a ____ today.", answer: "bullet", wrong: ["ballet", "bullets", "bulletin"], pt: "Por pouco? Sinceramente, eu e os outros passageiros escapamos de uma boa hoje." },
    { speaker: 'them', text: "Fine. Half your money back, a slower driver next time, and a free glass of icewine.", pt: "Tá bom. Metade do dinheiro de volta, um piloto mais calmo da próxima vez e uma taça de vinho do gelo grátis." },
  ],
}

export const niagaraFallsBosses: Dialogue[] = [boss1, boss2]
