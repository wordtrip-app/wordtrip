// Shareable cards: what each picture says. Kept apart from the drawing so it is easy to test.

import { ACHIEVEMENTS, type MuralItem } from '../game/achievements.ts'
import { isMasterPack } from '../game/shop.ts'
import { COURSE } from '../language.ts'
import { fmtPct } from '../game/score.ts'
import { BOSS_CAST, theBoss, type BossTheme } from '../school/bossCast.ts'

/**
 * The app's own address, taken from where it is running, so shared links follow the site if it
 * moves (another GitHub account or repository name). Falls back to the published address in tests.
 */
export const APP_URL = typeof window !== 'undefined' && window.location.protocol.startsWith('http')
  ? new URL(import.meta.env.BASE_URL, window.location.origin).href
  : 'https://wordtrip-app.github.io/wordtrip/'

/** The message with the app's link at the end, unless it already has one. Every message shared goes through here. */
export const withAppLink = (text: string): string => (text.includes(APP_URL) ? text : `${text} ${APP_URL}`)

export interface ShareCard {
  emoji: string
  eyebrow: string
  title: string
  lines: string[]
  stats?: { value: string; label: string }[]
  /** Message that goes with the picture (WhatsApp text). */
  text: string
  /** File name without extension. */
  file: string
  /** The illustrated picture (part of the new look, release.ts); without it, the plain card. */
  art?: ShareArt
}

/** The traveler as the pictures show them: round face, whole body, pet and names. */
export interface ShareTraveler {
  name: string
  face: string
  body: string
  pet?: { face: string; body: string; name: string }
  motorhome: string
}

/** What the illustrated picture of each card holds (picture paths are the app's own files). */
export type ShareArt =
  | { kind: 'postcard'; picture: string; boss?: { picture: string; name: string }; city: string; number: number; date: Date; traveler: ShareTraveler }
  | { kind: 'stamp'; picture: string; boss?: { picture: string; name: string }; pack: string; date: Date; traveler: ShareTraveler
    /** A Bible pack: "Fui aprovado por…" and MESTRE on the postmark. */
    master?: boolean }
  /** A boss of the Autoescola (or the rival of the Oficina) just beaten. */
  | { kind: 'trailBoss'; picture: string }
  | { kind: 'license'; traveler: ShareTraveler; date: Date }
  /** A conquest of the Mural, as a stamp; `sign` = the learner's reward, written on the present's sign. */
  | { kind: 'conquest'; picture: string; mark: string; date: Date; sign?: string }
  | { kind: 'leg'; map: string; cefr: string }
  | { kind: 'week'; scene: string; traveler: ShareTraveler; city: string }
  | { kind: 'duel'; traveler: ShareTraveler }
  | { kind: 'result'; traveler: ShareTraveler; mine: number; theirs: number; them: string }
  | { kind: 'invite'; scene: string; traveler: ShareTraveler }
  /** A deck of the learner's own: its cover, with the name on the blank sign. */
  | { kind: 'deck'; cover: string; signSide: number; name: string }
  | { kind: 'caravan'; cover: string; traveler: ShareTraveler }
  /** A photo of the travel album: the scene, the team placed on it (game/album.ts) and its shadows. */
  | { kind: 'album'; scene: string; figures: { src: string; x: number; bottom: number; height: number; flip: boolean }[]; night: boolean; shadow: { squash: number; slant: number; blur: number; alpha: number }; caption: string; sub: string }

const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

/** The postcard of a beaten boss: leaving its city for the next one (or arriving at the end of the trip). */
export function postcardCard(city: { name: string; icon: string; landmark: string; number: number }, bossName?: string, nextCity?: string): ShareCard {
  const headline = nextCity ? `Partindo de ${city.name} rumo a ${nextCity}!` : `Cheguei em ${city.name}!`
  return {
    emoji: city.icon,
    eyebrow: `Cartão-postal · cidade ${city.number} de 80`,
    title: headline,
    lines: [city.landmark, ...(bossName ? [`Venci o chefão: ${bossName} ⚔️`] : [])],
    text: `📮 ${headline} Sigo na minha viagem de motorhome aprendendo ${COURSE.name} com o WordTrip!${bossName ? ` Venci ${bossName}.` : ''} Bora junto? ${APP_URL}`,
    file: `wordtrip-${slug(city.name)}`,
  }
}

/** The ✉️ stamp of a shop pack, won by beating its mini boss. */
export function stampCard(pack: { id: string; name: string; icon: string; boss: { name: string } }): ShareCard {
  // A Bible pack's boss is a master: the traveler is approved, never the winner.
  const master = isMasterPack(pack.id)
  return {
    emoji: pack.icon,
    eyebrow: 'Selo da lojinha',
    title: `Ganhei o selo ${pack.name}!`,
    lines: [master ? `Fui aprovado por ${pack.boss.name} 🥇` : `Venci o mini chefão: ${pack.boss.name} 🥇`],
    text: `✉️ Ganhei o selo ${pack.name} no WordTrip! ${master ? 'Fui aprovado por' : 'Venci'} ${pack.boss.name} na minha viagem de motorhome aprendendo ${COURSE.name}. Bora junto? ${APP_URL}`,
    file: `wordtrip-selo-${slug(pack.name)}`,
  }
}

/** A beaten boss of the Autoescola: who, in which challenge and with which score. `picture` = the boss's drawing. */
export function trailBossCard(theme: BossTheme, challenge: string, pct: number, picture: string | null = null): ShareCard {
  const boss = BOSS_CAST[theme]
  return {
    emoji: boss.icon,
    eyebrow: `${theme === 'workshop' ? 'Painel' : 'Autoescola'} · ${boss.theme}`,
    title: `Venci ${theBoss(theme)}!`,
    lines: [`🥇 ${challenge}`, `${fmtPct(pct)} de acertos`],
    text: `🥇 Venci ${theBoss(theme)} no WordTrip (${challenge}, ${fmtPct(pct)})! Sigo de motorhome até ${COURSE.destination}, aprendendo ${COURSE.name}. Bora junto? ${APP_URL}`,
    file: `wordtrip-chefao-${slug(boss.theme)}-${slug(challenge)}`,
    ...(picture ? { art: { kind: 'trailBoss', picture } } : {}),
  }
}

export interface WeekSummary {
  city: string
  minutes: number
  answers: number
  streak: number
  learned: number
  km: number
}

export function weeklyCard(w: WeekSummary): ShareCard {
  return {
    emoji: '🚐',
    eyebrow: 'Resumo da semana',
    title: `Rumo a ${COURSE.destination}, passando por ${w.city}`,
    lines: [],
    stats: [
      { value: `${w.km}`, label: 'km na semana' },
      { value: `${w.streak}`, label: w.streak === 1 ? 'dia seguido' : 'dias seguidos' },
      { value: `${w.minutes} min`, label: 'de estudo' },
      { value: `${w.learned}`, label: 'palavras 🟢' },
    ],
    text: `🚐 Minha semana no WordTrip: ${w.km} km rodados, ${w.minutes} min de estudo e ${w.streak} ${w.streak === 1 ? 'dia seguido' : 'dias seguidos'}. Estou em ${w.city}, rumo a ${COURSE.destination}! ${APP_URL}`,
    file: 'wordtrip-semana',
  }
}

export type Achievement = 'license' | 'leg'

export function achievementCard(kind: Achievement, legName?: string): ShareCard {
  if (kind === 'license') {
    return {
      emoji: '🪪', eyebrow: 'Conquista', title: 'Tirei a CNH!',
      lines: ['Passei na prova da Autoescola do WordTrip.', `A estrada até ${COURSE.destination} está liberada.`],
      text: `🪪 Tirei a CNH no WordTrip: passei na prova da Autoescola e agora vou de motorhome até ${COURSE.destination} aprendendo ${COURSE.name}! ${APP_URL}`,
      file: 'wordtrip-cnh',
    }
  }
  return {
    emoji: '🛣️', eyebrow: 'Conquista', title: `Trecho concluído: ${legName ?? ''}`,
    lines: ['Passei na aduana do trecho.', `Mais um pedaço da viagem até ${COURSE.destination}!`],
    text: `🛣️ Terminei o trecho ${legName ?? ''} no WordTrip e passei na aduana! ${APP_URL}`,
    file: `wordtrip-trecho-${slug(legName ?? 'trecho')}`,
  }
}

/** A conquest of the Mural de conquistas. `picture` = its drawing. */
export function conquestCard(item: Pick<MuralItem, 'id' | 'name' | 'about' | 'at' | 'mark' | 'sign'>, picture: string | null = null): ShareCard {
  const { icon, title } = ACHIEVEMENTS[item.id]
  return {
    emoji: icon,
    eyebrow: 'Conquista',
    title,
    // Without the present's sign, the reward goes in words.
    lines: [...(item.sign && !picture ? [item.sign] : []), item.about],
    text: `${icon} ${title} ${item.sign ? `${item.sign}. ` : ''}${item.about} Sigo de motorhome até ${COURSE.destination}, aprendendo ${COURSE.name} com o WordTrip. Bora junto? ${APP_URL}`,
    file: `wordtrip-conquista-${slug(item.name).slice(0, 40)}`,
    ...(picture ? { art: { kind: 'conquest' as const, picture, mark: item.mark, date: item.at, ...(item.sign ? { sign: item.sign } : {}) } } : {}),
  }
}

/** The invite to install the app as a picture (developer mode): the message goes along with it. */
export function appInviteCard(text: string): ShareCard {
  return { emoji: '📲', eyebrow: 'Convite', title: `Vem viajar comigo até ${COURSE.destination}!`, lines: [`Aprendendo ${COURSE.name} palavra por palavra.`], text, file: 'wordtrip-convite' }
}

/** The invite to the caravan group as a picture (developer mode). */
export function caravanInviteCard(text: string): ShareCard {
  return { emoji: '🚌', eyebrow: 'Caravana', title: 'Entra na minha caravana!', lines: ['Uma meta por semana, duelos e a viagem juntos.'], text, file: 'wordtrip-caravana' }
}

/** The challenge itself: the challenger's score and the link the friend opens. */
export function duelInviteCard(name: string, score: number, total: number, link: string): ShareCard {
  return {
    emoji: '⚔️',
    eyebrow: `Duelo de ${COURSE.name}`,
    title: `${name} te desafiou!`,
    lines: [`Fiz ${score} de ${total}. Consegue me vencer?`, 'Abra o link e responda às mesmas perguntas.'],
    text: `⚔️ Te desafio no WordTrip! Fiz ${score} de ${total} nas palavras da minha viagem. Responda às mesmas perguntas e veja quem ganha: ${link}`,
    file: 'wordtrip-duelo',
  }
}

/** The result, to send back to the challenger. */
export function duelResultCard(me: string, mine: number, them: string, theirs: number): ShareCard {
  const verdict = mine > theirs ? 'Venci o duelo! 🏆' : mine < theirs ? `${them} venceu desta vez. Quero revanche!` : 'Deu empate! 🤝'
  return {
    emoji: mine > theirs ? '🏆' : mine < theirs ? '⚔️' : '🤝',
    eyebrow: `Duelo de ${COURSE.name}`,
    title: `${me} ${mine} × ${theirs} ${them}`,
    lines: [verdict],
    text: `⚔️ Duelo no WordTrip: ${me} ${mine} × ${theirs} ${them}. ${verdict} ${APP_URL}`,
    file: 'wordtrip-placar',
  }
}

/** The message that goes before a shared deck's file, so a friend knows what it is and how to use it. */
export const deckInvite = (name: string, words: number): string =>
  `Oi! 👋 Montei o baralho “${name}” no WordTrip, o app que uso para aprender ${COURSE.name} viajando de motorhome, e quero dividir com você: ${words === 1 ? '1 palavra' : `${words} palavras`} com frases, significados e traduções.\n\n1. Abra o app (é grátis): ${APP_URL}\n2. Salve o arquivo do baralho que mando junto.\n3. No app, vá em 📓 Diário → 📂 Carregar baralho recebido.`

const DECK_CARD_WORDS = 5
/** The picture that goes with the invite: the deck's cover (`art`, in the new look), how many words and some of them. */
export function deckCard(name: string, words: string[], art?: ShareArt): ShareCard {
  const more = words.length - DECK_CARD_WORDS
  return {
    emoji: '🎴',
    eyebrow: 'Baralho do WordTrip',
    title: name,
    lines: [
      `${words.length === 1 ? '1 palavra' : `${words.length} palavras`} de ${COURSE.name}`,
      `${words.slice(0, DECK_CARD_WORDS).join(' · ')}${more > 0 ? ` e mais ${more}` : ''}`,
    ],
    text: deckInvite(name, words.length),
    file: `wordtrip-baralho-${slug(name) || 'novo'}`,
    art,
  }
}
