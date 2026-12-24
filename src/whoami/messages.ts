import { isLost, MAX_WRONG } from './game.ts'

// 🕵️ Who am I?: what the app says after a wrong guess. Each error has its own set of phrases, so
// the message changes as the tries run out and does not repeat all the time.

/** How many guesses are left before the card is lost (the points may run out before the 3rd error). */
export function guessesLeft(opened: number, wrong: number): number {
  let left = 0
  while (!isLost(opened, wrong + left)) left++
  return left
}

const chances = (n: number) => (n === 1 ? '1 chance' : `${n} chances`)
const tries = (n: number) => (n === 1 ? '1 tentativa' : `${n} tentativas`)

/** One set for the 1st error and one for the 2nd; `n` = guesses left. */
export const WRONG_PHRASES: ((n: number) => string)[][] = [
  [
    (n) => `Ops! Não foi dessa vez. Você ainda tem ${tries(n)}.`,
    (n) => `Não é essa a resposta. Ainda dá: você tem ${tries(n)}.`,
    (n) => `Bom palpite, mas não é. Restam ${tries(n)}.`.replace('Restam 1 ', 'Resta 1 '),
    (n) => `Passou longe ou passou perto? Você ainda tem ${chances(n)}.`,
    (n) => `Quase! Que tal abrir outra pista? Você ainda tem ${tries(n)}.`,
  ],
  [
    (n) => `Ainda não. Você tem mais ${chances(n)}.`,
    (n) => `Também não é essa. Releia as pistas com calma: você tem ${chances(n)}.`,
    (n) => `Não foi agora. Pense bem, você só tem mais ${tries(n)}.`,
    (n) => `Hmm, não é. Outra pista pode ajudar: você tem mais ${chances(n)}.`,
    (n) => `Essa carta é difícil mesmo! Você ainda tem ${chances(n)}.`,
  ],
]

/** For the error that loses the card; the answer comes right below. */
export const LOST_PHRASES = [
  'Acabaram as tentativas. Esta carta fica para a próxima!',
  'Não foi dessa vez! Agora você já conhece a resposta.',
  'Essa escapou. Na próxima você pega!',
  'Essa carta venceu a rodada. Bola para a frente!',
  'Fim das tentativas, mas toda carta perdida ensina uma palavra.',
]

export const OUT_OF_POINTS = 'Os pontos desta carta acabaram. Tente com menos pistas na próxima!'

const pick = <T>(list: T[], random: () => number) => list[Math.floor(random() * list.length)]

/** The message after a wrong guess that does not lose the card (`wrong` counts it already). */
export const wrongMessage = (opened: number, wrong: number, random = Math.random): string =>
  pick(WRONG_PHRASES[Math.min(wrong, WRONG_PHRASES.length) - 1], random)(guessesLeft(opened, wrong))

/** The message of a lost card: the tries ran out, or the points did first. */
export const lostMessage = (wrong: number, random = Math.random): string => (wrong >= MAX_WRONG ? pick(LOST_PHRASES, random) : OUT_OF_POINTS)
