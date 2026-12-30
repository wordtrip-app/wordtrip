import type { ManualTopic } from './topics.ts'

// What the in-app manual says differently in the French course, by topic id. FRENCH_TOPICS has the
// Autoescola trails and the guessing game, whose challenges and examples are its own; FRENCH_EDITS
// changes only a few words of a topic (a city, an example, the language).

const FRENCH_TOPICS: Record<string, { title?: string; bullets: string[] }> = {
  'who-am-i': {
    title: '🕵️ Qui suis-je ?',
    bullets: [
      'Jogo de adivinhar: a carta diz "Je suis un lieu." e você descobre quem ela é com o mínimo de pistas em francês. Abre ao passar na 🛂 Aduana do B1.',
      'São 10 botões numerados, com as 10 pistas embaralhadas a cada vez: o nº 1 pode ser a pista mais difícil ou a mais fácil. Toque num número, leia a pista e responda ou abra outro.',
      '**Pontos (viram km e ⛽):** a carta vale 10. A 1ª pista é grátis, cada pista a mais tira 1 e cada palpite errado tira 2. Acertando, você ganha o que sobrou. Com 3 erros ou 0 pontos, a carta é perdida e o app mostra a resposta. A cada erro, um aviso diz quantas tentativas restam.',
      'O 🔊 de cada pista lê a frase, e a carta virada mostra como se pronuncia a resposta (🔊 🐢 e IPA), o nome em português e, quando há mais de um, os outros nomes. Travou? **Pular esta carta**, no fim da página, deixa a carta para o fim da rodada.',
      'Vale escrever com ou sem *le* e *la*, com ou sem acento, e um errinho de digitação passa em nomes longos. Outro nome da mesma coisa também vale: frigo ou réfrigérateur, infirmier ou infirmière.',
      '**Placar do baralho:** a soma da melhor marca de cada carta, até 300. Só o que passa da marca anterior vira km. Uma carta já jogada só pode melhorar 7 dias depois; antes disso, é treino, sem km.',
      '**Medalhas:** 🥇 210 · 🥈 150 · 🥉 90. Cada baralho com 🥇 conta para a 💎 Platina, e o placar entra no 💯.',
      '**Baralhos:** 🍔 Comida é o presente da Aduana do B1. Os outros abrem um a um, vencendo o chefão das cidades 56, 62, 68, 74 e 80: primeiro 🛋️ Objetos de casa; depois 👩‍⚕️ Profissões, 🎬 Filmes e séries e 💼 Negócios e finanças, na ordem que você escolher; e por último 🏞️ Lugares do mundo francófono, o mais difícil.',
      '**Na 🏪 Lojinha:** Países 1 a 4, Capitais 1 e 2 e Literatura 2, com o botão **Traduzir** em cada pista.',
    ],
  },
  habilitacao: {
    bullets: [
      'O aquecimento de quem nunca estudou francês. O mapa já começa aberto: faça as aulas quando quiser, de preferência antes da primeira cidade.',
      'As aulas: alfabeto (com é, è, ê e ç), cumprimentos, números, pronomes com être e avoir, cores, família, casa, comida, dias e meses, e perguntas básicas.',
      'Cada aula tem uma parte para ouvir e repetir e um exercício de múltipla escolha.',
      'A **prova da CNH**, com o 🧑‍✈️ **Seu Freitas Freio de Mão**, tem 30 perguntas de todas as aulas. Passa com 70%.',
      'Não passou? A 2ª tentativa é na hora. Depois de 2, espere 24 horas.',
    ],
  },
  gramatica: {
    bullets: [
      'Quatro grupos, cada um no seu ritmo: ⏳ Tempos verbais (11), 📐 Regrinhas (17), 🔗 Conectivos (5) e 🪤 Armadilhas (4).',
      '⏳ Tempos verbais: do presente (je parle, tu parles…) ao subjuntivo (il faut que je fasse) e ao condicional, com a negativa ne… pas e os dois jeitos do passado: **j\'ai mangé** e **je suis allé**.',
      '📐 Regrinhas: onde o português atrapalha. Gêneros trocados (la mer, le voyage), du pain × de la salade, c\'est × il est, tu × vous, j\'ai faim, e os pronomes y e en.',
      '🪤 Armadilhas: sons que mudam a palavra (poisson × poison), falsos cognatos (attendre é esperar), frases que soam secas (je veux × je voudrais) e palavras que mudam no Quebec.',
      'Cada desafio tem treino de 10 frases e o desafio da 👩‍🏫 **Dona Vírgula**, com 10 perguntas, que aparece depois de 10 frases treinadas.',
      '**🎯 Treino livre:** mistura os assuntos já vencidos. Escolha a quantidade e se quer escolher ou digitar.',
    ],
  },
  coringas: {
    bullets: [
      'Verbos que servem para quase tudo (faire, prendre…), com os outros sentidos e as expressões mais comuns. É grátis e fica aberta desde o começo.',
      'Os 8 desafios: faire, avoir, prendre, mettre, passer, donner, tenir e tomber.',
      'Na expressão, só o verbo muda: faire la queue vira **fait la queue** ou **font la queue**. Nos verbos com se, o pronome já está na frase, fora da lacuna.',
      'Os sentidos que também estão no mapa (ou num pacote) usam o mesmo card, com 3 frases a mais: se você já estudou na cidade, ele já aparece colorido aqui, e vice-versa.',
      'As palavras de cada desafio entram na sua revisão como as dos pacotes, com o selo 🃏. As novas usam a mesma cota dos pacotes (liberada depois da Sessão do dia), e a primeira vez de cada desafio traz 10 para começar.',
      '**🏋️ Treinar as palavras:** treina as já estudadas do desafio, as mais fracas primeiro, sem gastar a meta do dia.',
      'O 🤹 **Joca Coringa** (10 perguntas escritas, 70%) aparece quando você já viu todas as palavras do desafio. Vencer abre o próximo, sem esperar o mapa. Sem limite de tentativas; as palavras erradas voltam para a revisão em 🔴.',
    ],
  },
  numeros: {
    bullets: [
      '6 desafios: Números, Preços, Horas, Datas, Medidas e Contas. Cada um abre ao vencer o anterior.',
      'Cada nível é um baralho de 30 cards com semáforo. O treino mistura ouvir e digitar, escolher como se fala e escrever em algarismos.',
      'Com 24 dos 30 cards em 🟡 ou 🟢, aparece o 👨‍🔬 **Professor Tabuada** para testar o nível (20 perguntas).',
      'A nota de cada card segue a 🧪 Avaliação automática: digitou certo, **Fácil**; escolheu nas opções, **Bom**; erro de letra desce um degrau; errou, **Errei**. Com ela desligada, você escolhe nos botões.',
      'O grande desafio é de 70 a 99: **soixante-dix** (60 + 10), **quatre-vingts** (4 × 20), **quatre-vingt-dix** (4 × 20 + 10).',
      'Os preços seguem o sotaque: euros no da França, dólares no do Quebec. Vale mais de um jeito de falar a mesma hora ou o mesmo preço.',
      'As pegadinhas: bilhão é **un milliard** (un billion é um trilhão), e six e dix mudam de som conforme a palavra seguinte.',
      'As medidas trazem a 📋 tabela da feira e do bar: une livre de meio quilo, un demi de chope, os números de sapato, os pés e polegadas do Quebec.',
      'Vencendo os 6 desafios, abre o **Desafio Final** (20 perguntas de todos os níveis) e o 🔢 Selo dos números.',
      '**🏔️ Desafio Bônus:** Contas 2 e 3 (porcentagem, potência, raiz, geometria), num bloco à parte.',
      'Embaixo fica o treino livre, com cores também.',
    ],
  },
  direcoes: {
    bullets: [
      'Para pedir informação e entender a resposta: na rua, dentro de shoppings, hotéis e aeroportos, no táxi e no GPS. Aberta desde o começo.',
      'Cada desafio tem: **✍️ as palavras**, **🗺️ Siga o caminho** (ouça e toque no mapinha onde as instruções levam) e o desafio do 🤠 **Norberto Sem-Norte** (14 palavras e 6 caminhos), que aparece depois de uma rodada de palavras e uma do Siga o caminho. Depois da resposta, veja a IPA e ouça com 🔊 🐢.',
      'Desafios: As palavras do caminho, Em lugares fechados, Na rua, No transporte e GPS. No transporte, o mapa é de metrô: toque a estação onde você desce. No GPS, você só ouve a instrução; o texto aparece depois da resposta (ou com 👁️ Mostrar o texto).',
      'Quando a palavra muda no Quebec, a tradução avisa: estacionamento é le parking na França e le stationnement lá.',
    ],
  },
  ditado: {
    bullets: [
      'Ouça a frase (normal ou 🐢) e escreva inteira. Maiúsculas e pontuação não contam.',
      'Na correção, as cores mostram palavra por palavra: ✔ certa, ≈ quase, ✘ errada, … faltou, − a mais.',
      'Acento ou ç esquecido vale "quase", menos quando muda a palavra (ou × où) ou a forma do verbo (parle × parlé). Pode escrever oe no lugar de œ.',
      'As frases vêm das palavras que você já estuda.',
      'Trilha de 8 desafios, de 🚲 Frases curtas a 📜 Duas frases seguidas, com um só para as 🔗 Contrações (j\'ai, l\'hôtel, qu\'il). O desafio da 💃 **Madame Gramofone** tem 8 frases.',
      '**🎧 Treino livre** (botão no topo da trilha, abre ao vencer o Desafio 1): filtros como nas Revisões (Nível, Semáforo, Tema, Origem) mais Tipo de frase e 🎯 Só as que mais errei. Sem filtro, a maior parte vem das últimas cidades.',
      'No treino livre, o Tema abre com o Desafio 2, o Só as que mais errei com o 3 e cada tipo de frase com o desafio dele.',
    ],
  },
  ipa: {
    title: '🏕️ IPA (os sons do francês)',
    bullets: [
      'Os 36 sons do francês, com o símbolo grande, a comparação com o português e dicas de pronúncia.',
      '5 desafios no camping: 🎣 Pescaria (os 5 sons que mais entregam um brasileiro: o u de rue, os dois sons de eu, o r da garganta e o e apagado de le), 🧗 Escalada (as vogais), 🌲 Trilha na mata (vin, vent, vont), 🛶 Canoagem e 🔥 Fogueira.',
      'Cada som é um card com semáforo. Perguntas: ouvir e escolher o som, ver o símbolo e escolher a palavra, e par mínimo (poisson × poison).',
      'Cada som fica 🟢 quando a próxima volta passa de 21 dias. Só contam dias diferentes: repetir no mesmo dia treina, mas não mexe na agenda. Um erro volta o som para 🔴.',
      'Na lista, cada som mostra quantos erros e acertos você teve no treino e quando ele volta.',
      'Com 80% dos sons em 🟡 ou 🟢, aparece o 🧑‍🌾 **Guarda-florestal Orelhão**: 2 perguntas por som, sempre diferentes entre si.',
      'No fim vem o **Desafio Final** dele, com 20 perguntas de todos os sons, e o selo 👂 Ouvido afiado.',
      'Os símbolos seguem o sotaque escolhido nos Ajustes (França ou Quebec).',
    ],
  },
}

/** Words of the English manual changed in a topic: [what it says, what it says in French]. */
export const FRENCH_EDITS: Record<string, [from: string, to: string][]> = {
  chefoes: [['o feirante do pastel em São Paulo, o Boto-cor-de-rosa em Manaus, o dançarino de tango em Buenos Aires…', 'como Madame Odette, da padaria da esquina, na sua cidade.']],
  'chefao-final': [
    ['nos Estados Unidos: o Tio Sam confere todo o inglês da viagem', "na França: D'Artagnan e os Três Mosqueteiros conferem todo o francês da viagem"],
    ['Chave das Américas', 'Chave de Paris'],
  ],
  provas: [['Erro de forma (-s, -ed…)', 'Erro de forma (o verbo em outra pessoa ou tempo, o gênero, o plural)']],
  card: [
    ['a definição em inglês e', 'a definição em francês e'],
    ['o outro sotaque, nota de uso,', 'o outro sotaque,'],
    ['plural especial (life → lives, incontáveis)', 'o gênero e o plural dos substantivos (une maison, des maisons)'],
    ['comparação dos adjetivos (big → bigger → the biggest)', 'as formas dos adjetivos (nouveau, nouvelle, nouvel)'],
  ],
  revisoes: [['vencer o chefão de Manaus', 'vencer o chefão da Chapada Diamantina']],
  hotel: [['abre no chefão dos Lençóis Maranhenses', 'abre no chefão de Goiânia']],
  outros: [
    ['a partir de Medellín', 'a partir de Marigot'],
    ['I’m running late ou No worries', 'Pas de souci ou Je te tiens au courant'],
    ['Drive a hard bargain', 'Faire d’une pierre deux coups'],
  ],
  lojinha: [
    ['(em inglês ou português)', '(em francês ou português)'],
  ],
  oficina: [
    ['Erro de digitação e erro de forma (-s, -ed…) não contam.', 'Erro de digitação e erro de forma (o verbo em outra pessoa ou tempo, o gênero, o plural) não contam.'],
    ['No A1, cada palavra traz uma 💡 sugestão.', 'No A1, cada palavra traz uma 💡 sugestão. Como em francês o som é bem diferente da escrita, a âncora costuma prender o som.'],
    ['quando o mesmo erro de forma (como a 3ª pessoa sem -s) se repete', 'quando o mesmo erro de forma (como o passado de um verbo, ou o feminino) se repete'],
    ['Assim você treina também descobrir, pela frase, se é singular ou plural, com -s ou sem -s.', 'Assim você treina também descobrir, pela frase, qual é a forma certa: a pessoa do verbo, o gênero ou o plural.'],
  ],
  radio: [['o significado em inglês', 'o significado em francês']],
  diario: [['uma palavra em inglês', 'uma palavra em francês']],
  completar: [
    ['(com a IPA quando o app conhece)', '(com a IPA, que o app calcula sozinho)'],
    ['**Significado** em inglês', '**Significado** em francês'],
    ['as formas do verbo (o app sugere, regular ou irregular)', 'o gênero do substantivo (un ou une: o app sugere, confira), as formas que o app já conjuga'],
  ],
  passeio: [['um texto ou PDF em inglês', 'um texto ou PDF em francês']],
  exportar: [['do chefão de Fernando de Noronha', 'do chefão do Jalapão']],
  dicionario: [['Palavra que o dicionário não conhece pede o significado em inglês', 'Palavra que o dicionário não conhece pede o significado em francês']],
  nota: [['(-s, -ed, -ing, plural, ortografia…)', '(pessoa do verbo, gênero, plural, ortografia…)']],
  aparencia: [
    ['americano ou britânico', 'da França ou do Quebec'],
    ['americana feminina e britânica masculina', 'da França feminina e do Quebec masculina'],
  ],
}

/** Rules of the typed answer that only French has, at the end of the topic of the grade. */
const TYPED_ANSWER = [
  '**Francês digitado:** acento, ç ou hífen errado vale **Quase**, menos quando muda a palavra (ou × où) ou a forma do verbo (parle × parlé). **coeur** e **cœur** são a mesma resposta.',
  'Antes de vogal, je vira **j\'**, ne vira **n\'**… Trocar um pelo outro vale **Quase**.',
  'Pode digitar o artigo junto: **la maison** vale por maison. Mas **le maison** é erro de gênero, e a correção mostra o certo.',
]

/** The fold that only the French card has, at the end of the topic of the card. */
const EXPLANATION = '**💬 Explicação**, logo abaixo do significado, ensina o que engana quem fala português: um bloco por ideia, com exemplos para ouvir (🔊 e 🐢) e o som escrito (IPA). Começa fechada: toque no título para abrir. O próximo card vem do jeito que você deixou.'

/** A topic of the manual as the French course shows it. */
export function inFrench(topic: ManualTopic): ManualTopic {
  const own = FRENCH_TOPICS[topic.id]
  if (own) return { ...topic, ...own }
  const edits = FRENCH_EDITS[topic.id] ?? []
  const edit = (text: string) => edits.reduce((t, [from, to]) => t.replace(from, to), text)
  return {
    ...topic,
    bullets: [...topic.bullets.map(edit), ...(topic.id === 'nota' ? TYPED_ANSWER : topic.id === 'card' ? [EXPLANATION] : [])],
    ...(topic.sections && { sections: topic.sections.map((s) => ({ ...s, bullets: s.bullets.map(edit) })) }),
  }
}
