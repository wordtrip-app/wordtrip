import { RIVAL } from '../workshop/rival.ts'

// The bosses of the Autoescola: one character per theme, the same in every challenge and in every
// course. The test never depends on who gives it: this is only the face, the name and the lines.

export type BossTheme = 'grammar' | 'numbers' | 'wildcards' | 'directions' | 'dictation' | 'ipa' | 'license' | 'workshop'

export interface ThemeBoss {
  name: string
  /** The name on buttons and titles, when the whole one is too long. */
  short: string
  article: 'a' | 'o'
  icon: string
  /** What they rule: "Chefão da Gramática". */
  rules: string
  /** The theme on the share picture. */
  theme: string
  /** What they say before the test, when beaten and when they win. A challenge always gets the same lines. */
  hello: string[]
  beaten: string[]
  wins: string[]
}

export const BOSS_CAST: Record<BossTheme, ThemeBoss> = {
  grammar: {
    name: 'Dona Vírgula', short: 'Dona Vírgula', article: 'a', icon: '👩‍🏫', rules: 'Chefão da Gramática', theme: 'Gramática',
    hello: [
      'Simples? Simples para mim, meu bem. Já risquei gente muito melhor que você.',
      'Minha caneta vermelha acabou de sair da loja. Que bom que você apareceu.',
      'Sente-se direito. A sua gramática já está torta o bastante.',
    ],
    beaten: [
      'Hum. Nem uma vírgula fora do lugar. Aproveite, porque eu sempre volto.',
      'Procurei um erro para riscar e não achei. Que dia horrível.',
      'Está bem, está bem. Hoje você ganha ponto de exclamação!',
    ],
    wins: [
      'Ponto final. Ou melhor, reticências… sei que você vai voltar.',
      'Gastei meia caneta com você. Estude e me traga outra.',
      'Isso não foi um erro, foi uma coleção. Treine e volte.',
    ],
  },
  numbers: {
    name: 'Professor Tabuada', short: 'Professor Tabuada', article: 'o', icon: '👨‍🔬', rules: 'Chefão dos Números', theme: 'Números',
    hello: [
      'Dormi 3 horas, tomei 14 cafés e calculei a sua chance. Quer mesmo saber?',
      'Pode contar nos dedos, eu deixo. Só não vale tirar os sapatos.',
      'Tem um 7 perdido no meu cabelo. Se achar, me devolva depois da prova.',
    ],
    beaten: [
      'Impossível! Refiz a conta 5 vezes e deu você em todas.',
      'Fui dividido, subtraído e humilhado. Que resultado exato!',
      'Você virou o meu número favorito. Não conte para o 7.',
    ],
    wins: [
      'Faltou pouco. Eu poderia dizer quanto, mas você ia errar o número.',
      'Noves fora, sobrou para você. Treine e refaça a conta.',
      'O meu ábaco está rindo. E olha que ele é sério.',
    ],
  },
  wildcards: {
    name: 'Joca Coringa', short: 'Joca Coringa', article: 'o', icon: '🤹', rules: 'Chefão das Palavras-coringa', theme: 'Palavras-coringa',
    hello: [
      'Escolha uma carta! Qualquer uma! Todas têm o mesmo verbo e nenhuma tem o mesmo sentido.',
      'Eu sirvo para tudo: prova, festa e batizado. Hoje é prova.',
      'Tenho sete sentidos na manga. E a minha manga é enorme.',
    ],
    beaten: [
      'Você virou o jogo e ainda levou o meu guizo. Bravo!',
      'Embaralhei tudo e você achou assim mesmo. Quem te contou o truque?',
      'Fiquei sem cartas na manga. Está até ventando aqui dentro.',
    ],
    wins: [
      'Ah, esse sentido estava na outra manga! Tente de novo.',
      'Blefou bonito, mas eu inventei o blefe.',
      'Uma palavra, mil sentidos, e você escolheu o mil e um.',
    ],
  },
  directions: {
    name: 'Norberto Sem-Norte', short: 'Norberto Sem-Norte', article: 'o', icon: '🤠', rules: 'Chefão das Direções', theme: 'Direções',
    hello: [
      'Pode me seguir! Só me perdi quatro vezes hoje, e ainda é cedo.',
      'É logo ali. Ou logo lá. Minhas três bússolas estão em reunião.',
      'Guio turistas há vinte anos. Alguns ainda não voltaram.',
    ],
    beaten: [
      'Você chegou! Ninguém nunca chega. Onde é que eu estou?',
      'Me leva junto? Moro nesta cidade e nunca achei a minha casa.',
      'Trocaria as minhas três bússolas por uma cabeça como a sua.',
    ],
    wins: [
      'Bem-vindo ao clube dos perdidos! A reunião é ali. Ou lá.',
      'Era à esquerda. Da outra esquerda. Treine e tente de novo.',
      'Não fique triste, eu também achei que era por aí.',
    ],
  },
  dictation: {
    name: 'Madame Gramofone', short: 'Madame Gramofone', article: 'a', icon: '💃', rules: 'Chefão do Ditado', theme: 'Ditado',
    hello: [
      'Silêncio na plateia! Eu canto, você escreve, o público chora.',
      'A minha voz já quebrou taças, janelas e corações. Agora é a vez do seu caderno.',
      'Limpe os ouvidos, querido público. O espetáculo vai começar.',
    ],
    beaten: [
      'Bis! Bis! Você ouviu até a minha respiração.',
      'Que ouvido divino! Quer um lugar na minha orquestra?',
      'Aplausos de pé. Os meus, que são os únicos que importam.',
    ],
    wins: [
      'Desafinou no papel! Ensaie e volte para o segundo ato.',
      'Eu cantei uma ópera e você escreveu uma lista de compras.',
      'Cai o pano. Mas a bilheteria continua aberta para você.',
    ],
  },
  ipa: {
    name: 'Guarda-florestal Orelhão', short: 'Guarda Orelhão', article: 'o', icon: '🧑‍🌾', rules: 'Chefão da IPA', theme: 'IPA',
    hello: [
      'Ouvi você chegando ontem. Pisa mais leve, a coruja está dormindo.',
      'Com estas orelhas eu ouço um mosquito a 3 quilômetros. E ele pronuncia bem.',
      'Shhh. Escutou isso? Não? Então a prova vai ser divertida.',
    ],
    beaten: [
      'Minhas orelhas até balançaram. Você ouve melhor que as corujas!',
      'Som por som, sem um galho quebrado. A mata inteira aplaudiu, bem baixinho.',
      'Se crescer mais um pouco de orelha, a vaga de guarda é sua.',
    ],
    wins: [
      'O eco ouviu certo e você não. Treine com ele e volte.',
      'A coruja acordou só para balançar a cabeça. Tente de novo.',
      'Quer uma orelha emprestada? Tenho de sobra.',
    ],
  },
  license: {
    name: 'Seu Freitas Freio de Mão', short: 'Seu Freitas', article: 'o', icon: '🧑‍✈️', rules: 'Chefão da Habilitação', theme: 'Habilitação',
    hello: [
      'Cinto? Capacete? Joelheira? Ótimo. O carro está desligado, mas todo cuidado é pouco.',
    ],
    beaten: [
      'Aprovado! Pode ir. Devagar. Mais devagar. Eu desço aqui mesmo.',
    ],
    wins: [
      'Puxei o freio de mão! E olha que você nem tinha saído da vaga.',
    ],
  },
  // His challenge names your own words (workshop/rival.ts), so there is no fixed line before the test.
  workshop: {
    name: RIVAL.name, short: RIVAL.name, article: 'o', icon: RIVAL.icon, rules: 'Rival da Oficina', theme: 'Oficina',
    hello: [],
    beaten: ['Tá bom, tá bom… dessa vez você ganhou.'],
    wins: ['Eu sabia!'],
  },
}

/** "a Dona Vírgula", "o Seu Freitas". */
export const theBoss = (theme: BossTheme) => `${BOSS_CAST[theme].article} ${BOSS_CAST[theme].short}`

/** The boss's line for a challenge (`turn` = its place in the trail), always the same one. */
export const bossLine = (theme: BossTheme, when: 'hello' | 'beaten' | 'wins', turn = 0): string => {
  const lines = BOSS_CAST[theme][when]
  return lines[turn % lines.length] ?? ''
}
