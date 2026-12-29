import type { ManualTopic } from './topics.ts'

// What the in-app manual says differently in the Italian course, by topic id. ITALIAN_TOPICS has the
// Autoescola trails and the guessing game, whose challenges and examples are its own; ITALIAN_EDITS
// changes a few words of the others (a city, an example, the language, the single accent).

const TITLES: Record<string, string> = { 'who-am-i': '🕵️ Chi sono?', ipa: '🏕️ IPA (os sons do italiano)', aparencia: '🎨 Aparência, voz e sons' }

const ITALIAN_TOPICS: Record<string, string[]> = {
  'who-am-i': [
    'Jogo de adivinhar: a carta diz "Sono un luogo." e você descobre quem ela é com o mínimo de pistas em italiano. Abre ao passar na 🛂 Aduana do B1.',
    'São 10 botões numerados, com as 10 pistas embaralhadas a cada vez: o nº 1 pode ser a pista mais difícil ou a mais fácil. Toque num número, leia a pista e responda ou abra outro.',
    '**Pontos (viram km e ⛽):** a carta vale 10. A 1ª pista é grátis, cada pista a mais tira 1 e cada palpite errado tira 2. Acertando, você ganha o que sobrou. Com 3 erros ou 0 pontos, a carta é perdida e o app mostra a resposta. A cada erro, um aviso diz quantas tentativas restam.',
    'O 🔊 de cada pista lê a frase, e a carta virada mostra como se pronuncia a resposta (🔊 🐢 e IPA), o nome em português e, quando há mais de um, os outros nomes. Travou? **Pular esta carta**, no fim da página, deixa a carta para o fim da rodada.',
    'Vale escrever com ou sem *il* e *la*, com ou sem acento, e um errinho de digitação passa em nomes longos. Outro nome da mesma coisa também vale: frigo ou frigorifero, infermiere ou infermiera.',
    '**Placar do baralho:** a soma da melhor marca de cada carta, até 300. Só o que passa da marca anterior vira km. Uma carta já jogada só pode melhorar 7 dias depois; antes disso, é treino, sem km.',
    '**Medalhas:** 🥇 210 · 🥈 150 · 🥉 90. Cada baralho com 🥇 conta para a 💎 Platina, e o placar entra no 💯.',
    '**Baralhos:** 🍔 Comida é o presente da Aduana do B1. Os outros abrem um a um, vencendo o chefão das cidades 56, 62, 68, 74 e 80: primeiro 🛋️ Objetos de casa; depois 👩‍⚕️ Profissões, 🎬 Filmes e séries e 💼 Negócios e finanças, na ordem que você escolher; e por último 🏞️ Lugares da Itália, o mais difícil.',
    '**Na 🏪 Lojinha:** Países 1 a 4, Capitais 1 e 2 e Literatura 2, com o botão **Traduzir** em cada pista.',
  ],
  habilitacao: [
    'O aquecimento de quem nunca estudou italiano. O mapa já começa aberto: faça as aulas quando quiser, de preferência antes da primeira cidade.',
    'As aulas: alfabeto, cumprimentos, números, pronomes com essere e avere, cores, família, casa, comida, dias e meses, e perguntas básicas.',
    'Cada aula tem uma parte para ouvir e repetir e um exercício de múltipla escolha.',
    'A **prova da CNH** tem 30 perguntas de todas as aulas. Passa com 70%.',
    'Não passou? A 2ª tentativa é na hora. Depois de 2, espere 24 horas.',
  ],
  gramatica: [
    'Quatro grupos, cada um no seu ritmo: ⏳ Tempos verbais (11), 📐 Regrinhas (18), 🔗 Conectivos (5) e 🪤 Armadilhas (4).',
    '⏳ Tempos verbais: do presente (parlo, parli…) ao "se eu fizesse" (**se facessi**), com os dois jeitos do passado: **ho mangiato** e **sono andato**.',
    '📐 Regrinhas: onde o português atrapalha. lo e gli, plurais em -i, **nel** e **sulla**, **mia madre** sem artigo, **mi piace**, tu × Lei e as palavrinhas ci e ne.',
    '🪤 Armadilhas: letras dobradas que mudam a palavra (nonno × nono), falsos cognatos (**salire** é subir), frases que soam secas (voglio × vorrei) e palavras que mudam de região.',
    'Nos tempos verbais, a dica diz a pessoa (**com io**, **com noi**), porque em italiano o pronome quase sempre some.',
    'Cada desafio tem treino de 10 frases e um mini chefão de 10 perguntas, que aparece depois de 10 frases treinadas.',
    '**🎯 Treino livre:** mistura os assuntos já vencidos. Escolha a quantidade e se quer escolher ou digitar.',
  ],
  coringas: [
    'Verbos que servem para quase tudo (fare, prendere…), com os outros sentidos e as expressões mais comuns. É grátis e fica aberta desde o começo.',
    'Os 8 desafios: fare, prendere, mettere, dare, stare, tenere, andare e passare.',
    'Na expressão, só o verbo muda: fare la fila vira **fa la fila** ou **fanno la fila**. Em mettersi a, o pronome já está na frase, fora da lacuna: mi ____ (metto a) ridere.',
    'Os sentidos que também estão no mapa (ou num pacote) usam o mesmo card, com 3 frases a mais: se você já estudou na cidade, ele já aparece colorido aqui, e vice-versa.',
    'As palavras de cada desafio entram na sua revisão como as dos pacotes, com o selo 🃏. As novas usam a mesma cota dos pacotes (liberada depois da Sessão do dia), e a primeira vez de cada desafio traz 10 para começar.',
    '**🏋️ Treinar as palavras:** treina as já estudadas do desafio, as mais fracas primeiro, sem gastar a meta do dia.',
    'O **⚔️ mini chefão** (10 perguntas escritas, 70%) aparece quando você já viu todas as palavras do desafio. Vencer abre o próximo, sem esperar o mapa. Sem limite de tentativas; as palavras erradas voltam para a revisão em 🔴.',
  ],
  numeros: [
    '6 desafios: Números, Preços, Horas, Datas, Medidas e Contas. Cada um abre ao vencer o anterior.',
    'Cada nível é um baralho de 30 cards com semáforo. O treino mistura ouvir e digitar, escolher como se fala e escrever em algarismos.',
    'Com 24 dos 30 cards em 🟡 ou 🟢, aparece o mini chefão do nível (20 perguntas).',
    'A nota de cada card segue a 🧪 Avaliação automática: digitou certo, **Fácil**; escolheu nas opções, **Bom**; erro de letra desce um degrau; errou, **Errei**. Com ela desligada, você escolhe nos botões.',
    'O número se escreve numa palavra só, e a vogal da dezena cai antes de uno e otto: **ventuno**, **ventotto**, mas **ventidue**.',
    'As horas são femininas: **sono le tre**, mas **è l\'una**. Vale mais de um jeito de falar a mesma hora ou o mesmo preço.',
    'As pegadinhas: mille vira **mila** no plural (duemila), e bilhão é **un miliardo** (un bilione é um trilhão).',
    'As medidas trazem a 📋 tabela da feira e do bar: **un etto** é cem gramas de presunto.',
    'Vencendo os 6 desafios, abre o **Chefão dos números** (20 perguntas) e o 🔢 Selo dos números.',
    '**🏔️ Desafio avançado:** Contas 2 e 3 (porcentagem, potência, raiz, geometria), num bloco à parte.',
    'Embaixo fica o treino livre, com cores também.',
  ],
  direcoes: [
    'Para pedir informação e entender a resposta: na rua, dentro de shoppings, hotéis e aeroportos, no táxi e no GPS. Aberta desde o começo.',
    'Cada desafio tem: **✍️ as palavras**, **🗺️ Siga o caminho** (ouça e toque no mapinha onde as instruções levam) e o **⚔️ mini chefão** (14 palavras e 6 caminhos), que aparece depois de uma rodada de palavras e uma do Siga o caminho. Depois da resposta, veja a IPA e ouça com 🔊 🐢.',
    'Desafios: As palavras do caminho, Em lugares fechados, Na rua, No transporte e GPS. No transporte, o mapa é de metrô: toque a estação onde você desce. No GPS, você só ouve a instrução; o texto aparece depois da resposta (ou com 👁️ Mostrar o texto).',
    'Quem ensina o caminho a um desconhecido usa **Lei**: **vada** dritto, **giri** a destra.',
  ],
  ditado: [
    'Ouça a frase (normal ou 🐢) e escreva inteira. Maiúsculas e pontuação não contam.',
    'Na correção, as cores mostram palavra por palavra: ✔ certa, ≈ quase, ✘ errada, … faltou, − a mais.',
    'Acento ou letra dupla esquecidos valem "quase", menos quando mudam a palavra (e × è, nono × nonno) ou a forma do verbo (parlo × parlò).',
    'As frases vêm das palavras que você já estuda.',
    'Trilha de 8 desafios, de 🚲 Frases curtas a 📜 Duas frases seguidas, com um só para os 🔗 Apóstrofos (l\'amico, c\'è, dov\'è). O mini chefão tem 8 frases.',
    '**🎧 Treino livre** (botão no topo da trilha, abre com o mini chefão do Desafio 1): filtros como nas Revisões (Nível, Semáforo, Tema, Origem) mais Tipo de frase e 🎯 Só as que mais errei. Sem filtro, a maior parte vem das últimas cidades.',
    'No treino livre, o Tema abre com o Desafio 2, o Só as que mais errei com o 3 e cada tipo de frase com o desafio dele.',
  ],
  ipa: [
    'Os 39 sons do italiano, com o símbolo grande, a comparação com o português e dicas de pronúncia.',
    '5 desafios no camping: 🎣 Pescaria (os 5 sons que mais entregam um brasileiro: as letras dobradas de gatto, nonno e rosso, o r de Roma e o z de grazie), 🧗 Escalada (as vogais), 🌲 Trilha na mata (mais letras dobradas), 🛶 Canoagem (ciao, chiave, figlio, gnocchi) e 🔥 Fogueira.',
    'Letra dobrada é um som à parte, mais longo, porque muda a palavra: **nonno** é avô, **nono** é "nono".',
    'Cada som é um card com semáforo. Perguntas: ouvir e escolher o som, ver o símbolo e escolher a palavra, e par mínimo (casa × cassa).',
    'Cada som fica 🟢 quando a próxima volta passa de 21 dias. Só contam dias diferentes: repetir no mesmo dia treina, mas não mexe na agenda. Um erro volta o som para 🔴.',
    'Na lista, cada som mostra quantos erros e acertos você teve no treino e quando ele volta.',
    'Com 80% dos sons em 🟡 ou 🟢, aparece o chefão do desafio: 2 perguntas por som, sempre diferentes entre si.',
    'No fim vem o **Guarda-florestal**, com 20 perguntas de todos os sons, e o selo 👂 Ouvido afiado.',
  ],
}

/** Words of the English manual changed in a topic: [what it says, what it says in Italian]. */
export const ITALIAN_EDITS: Record<string, [from: string, to: string][]> = {
  chefoes: [['o feirante do pastel em São Paulo, o Boto-cor-de-rosa em Manaus, o dançarino de tango em Buenos Aires…', 'como a Nonna Assunta, da cantina da esquina, na sua cidade.']],
  'chefao-final': [
    ['nos Estados Unidos: o Tio Sam confere todo o inglês da viagem', 'na Itália, dentro do Coliseu: Dante e Virgílio conferem todo o italiano da viagem'],
    ['Chave das Américas', 'Chave de Roma'],
  ],
  provas: [
    ['Valem também as contrações por extenso (I am), a grafia britânica (colour) e as alternativas do card.', 'Valem também as alternativas do card.'],
    ['Erro de forma (-s, -ed…)', 'Erro de forma (o verbo em outra pessoa ou tempo, o gênero, o plural)'],
  ],
  card: [
    ['a definição em inglês e', 'a definição em italiano e'],
    ['o outro sotaque, nota de uso,', 'a palavra em inglês,'],
    ['plural especial (life → lives, incontáveis)', 'o artigo e o plural dos substantivos (la casa, le case)'],
    ['comparação dos adjetivos (big → bigger → the biggest)', 'as formas dos adjetivos (nuovo, nuova, nuovi, nuove)'],
    ['(work no lugar de works)', '(parlo no lugar de parla)'],
  ],
  frases: [['she runs, two churches, depois o passado e outros tempos verbais', 'parlo, parliamo, due case, depois o passado e outros tempos verbais']],
  outros: [
    ['a partir de Medellín', 'a partir de Melbourne'],
    ['I’m running late ou No worries', 'Non ti preoccupare ou Ci sentiamo dopo'],
    ['Drive a hard bargain', 'Prendere due piccioni con una fava'],
  ],
  revisoes: [['vencer o chefão de Manaus', 'vencer o chefão de Nova Trento']],
  hotel: [['abre no chefão dos Lençóis Maranhenses', 'abre no chefão de Campos do Jordão']],
  drive: [['do chefão do Rio de Janeiro', 'do chefão de Venda Nova do Imigrante']],
  exportar: [['do chefão de Fernando de Noronha', 'do chefão de Santos']],
  dicionario: [['Palavra que o dicionário não conhece pede o significado em inglês', 'Palavra que o dicionário não conhece pede o significado em italiano']],
  oficina: [
    ['Erro de digitação e erro de forma (-s, -ed…) não contam.', 'Erro de digitação e erro de forma (o verbo em outra pessoa ou tempo, o gênero, o plural) não contam.'],
    ['No A1, cada palavra traz uma 💡 sugestão.', 'No A1, cada palavra traz uma 💡 sugestão. Como muita palavra italiana é quase igual à nossa, a âncora costuma prender o que muda: a letra dupla, o gênero ou o sentido.'],
    ['quando o mesmo erro de forma (como a 3ª pessoa sem -s) se repete', 'quando o mesmo erro de forma (como o passado de um verbo, ou o plural) se repete'],
    ['Algumas vêm como estão no card; as outras são variações delas, com outra pessoa, a negativa e a pergunta (no presente simples). Depois de cada resposta aparece a frase original do card.', 'Elas vêm como estão no card, e as que faltam para 10 são frases novas do mesmo assunto.'],
  ],
  radio: [['o significado em inglês', 'o significado em italiano']],
  diario: [['uma palavra em inglês', 'uma palavra em italiano']],
  completar: [
    ['(com a IPA quando o app conhece)', '(com a IPA, que o app calcula sozinho)'],
    ['**Significado** em inglês', '**Significado** em italiano'],
    ['as formas do verbo (o app sugere, regular ou irregular)', 'o gênero do substantivo (un ou una: o app sugere, confira), as formas que o app já conjuga'],
  ],
  passeio: [['um texto ou PDF em inglês', 'um texto ou PDF em italiano']],
  nota: [
    ['Valem contrações, grafia britânica e as outras respostas que o card aceita.', 'Valem as outras respostas que o card aceita.'],
    ['(-s, -ed, -ing, plural, ortografia…)', '(pessoa do verbo, gênero, plural, ortografia…)'],
    ['(client no lugar de customer)', '(gradevole no lugar de piacevole)'],
    ['Em **frases longas**, uma letra trocada numa palavra comprida é perdoada, menos no verbo ou quando vira outra palavra (then × than).', 'Em **frases longas**, valem as mesmas regras, palavra por palavra.'],
  ],
  lojinha: [['(em inglês ou português)', '(em italiano ou português)']],
  aparencia: [
    ['**Sotaque principal:** americano ou britânico. Define o áudio e o primeiro IPA mostrado.', '**Sotaque:** o italiano tem um só, o padrão, entendido no país inteiro.'],
    ['feminina ou masculina para cada sotaque (padrão: americana feminina e britânica masculina)', 'feminina ou masculina (padrão: feminina)'],
  ],
}

/** Rules of the typed answer that only Italian has, at the end of the topic of the grade. */
const TYPED_ANSWER = [
  '**Italiano digitado:** acento errado vale **Quase** (citta ou citta\' por città), menos quando muda a palavra (e × è) ou a forma do verbo (parlo × parlò).',
  '**Letra dupla:** esquecer uma vale **Quase** (matina por mattina), menos quando vira outra palavra: nono é "nono", nonno é "avô".',
  'Pode digitar o artigo junto: **la casa** vale por casa. **il casa** é erro de gênero, com a correção; o artigo do gênero certo na forma errada (il studente, un amica) vale **Quase**.',
]

/** The fold of the Italian card, at the end of the topic of the card. */
const EXPLANATION = '**💬 Explicação**, logo abaixo do significado, diz em poucas linhas o que engana quem fala português, com no máximo um quadro de exemplos para ouvir (🔊 e 🐢). Começa fechada: toque no título para abrir. O próximo card vem do jeito que você deixou.'

/** A topic of the manual as the Italian course shows it. */
export function inItalian(topic: ManualTopic): ManualTopic {
  const title = TITLES[topic.id] ?? topic.title
  const own = ITALIAN_TOPICS[topic.id]
  if (own) return { ...topic, title, bullets: own }
  const edits = ITALIAN_EDITS[topic.id] ?? []
  const edit = (text: string) => edits.reduce((t, [from, to]) => t.replace(from, to), text)
  return {
    ...topic, title,
    bullets: [...topic.bullets.map(edit), ...(topic.id === 'nota' ? TYPED_ANSWER : topic.id === 'card' ? [EXPLANATION] : [])],
    ...(topic.sections && { sections: topic.sections.map((s) => ({ ...s, bullets: s.bullets.map(edit) })) }),
  }
}
