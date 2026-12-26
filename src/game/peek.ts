import { byLanguage, COURSE, GUESS_GAME } from '../language.ts'
import type { FeatureId } from './features.ts'

// What a locked page shows when the traveler taps its 🔒 button: what it does and a small sample,
// so the curiosity becomes a reason to keep going. Samples are made up, never real lyrics.

export interface Peek {
  /** Three short lines: what the traveler will do there. */
  does: string[]
  /** A taste of the page. Words between *asterisks* are highlighted. */
  sample: string[]
}

export const PEEKS: Partial<Record<FeatureId, Peek>> = {
  workshop: {
    does: [
      'Junta só as palavras que travam: erradas em dias diferentes, esquecidas ou marcadas com 🚨.',
      'Conserta cada uma com âncoras, ditado e frases suas.',
      'Depois, o Zé Ferrugem desafia você com as consertadas.',
    ],
    sample: ['🔧 3 palavras na oficina hoje', byLanguage({ en: '*although* · *borrow* · *through*', es: '*aunque* · *rodilla* · *olvidar*', fr: '*pourtant* · *genou* · *oublier*', it: '*però* · *ginocchio* · *dimenticare*' })],
  },
  hotel: {
    does: [
      'A constância rende diárias de descanso.',
      'Reserve com pelo menos 1 dia de antecedência.',
      'No dia reservado você não estuda e a sequência continua.',
    ],
    sample: ['🏨 2 diárias disponíveis', 'Reservado: *sábado*'],
  },
  reviews: {
    does: [
      'Treino sob medida com os cards da rota que você já viu.',
      'Filtre por nível, cor do semáforo e tema, e escolha quantos.',
      'Pode priorizar os mais fracos, sem mexer no calendário.',
    ],
    sample: ['🔁 20 cards · A1 · só os vermelhos', 'Tema: *comida* e *viagem*'],
  },
  radio: {
    does: [
      'Cole a letra de uma música de que você gosta.',
      'Escolha os versos e as palavras que quer aprender.',
      'Treine o baralho da música, com mini chefão e 🥇🥈🥉.',
    ],
    sample: byLanguage({
      en: ['1. The road is *winding* through the hills', '2. I keep the *engine* running still', 'Letra inventada, só de exemplo.'],
      es: ['1. La *carretera* sube y baja sin parar', '2. Y el *viento* me enseña a cantar', 'Letra inventada, só de exemplo.'],
      fr: ['1. La *route* danse sous la lune', "2. Et le *vent* m'emporte vers les dunes", 'Letra inventada, só de exemplo.'],
      it: ['1. La *strada* balla sotto la luna', '2. E il *vento* mi porta verso il mare', 'Letra inventada, só de exemplo.'],
    }),
  },
  caravan: {
    does: [
      'Desafio da semana com os amigos.',
      'Duelo por link: as mesmas palavras, quem acerta mais.',
      'Convite pronto para o grupo do WhatsApp.',
    ],
    sample: ['⚔️ Duelo: 10 palavras', 'Você *8* × *7* seu amigo'],
  },
  whoami: {
    does: [
      `Adivinhe o lugar, a profissão ou o objeto com pistas em ${COURSE.name}.`,
      'Quanto menos pistas você abrir, mais pontos a carta vale.',
      'Seis baralhos de 30 cartas, com 🥇🥈🥉.',
    ],
    sample: [byLanguage({ en: 'Pista 3: *I am famous for my bright lights and shows.*', es: 'Pista 3: *Me abro como una flor cuando llueve.*', fr: "Pista 3: *Je m'ouvre comme une fleur quand il pleut.*", it: 'Pista 3: *Mi apro come un fiore quando piove.*' }), GUESS_GAME],
  },
}
