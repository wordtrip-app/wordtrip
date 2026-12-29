import { LANGUAGE } from '../language.ts'

// 📷 The learner's picture on a Who am I? card lives with the pictures of the study cards
// (db.cardPictures), under an id of its own: `en:whoami:places:alcatraz`. The language is in it
// because the decks of two courses can have the same card ids.

const PREFIX = `${LANGUAGE}:whoami:`

export const whoAmIPictureId = (cardId: string) => `${PREFIX}${cardId}`

/** The game card a picture belongs to; undefined for the picture of a study card. */
export const whoAmICardOf = (pictureId: string) => (pictureId.startsWith(PREFIX) ? pictureId.slice(PREFIX.length) : undefined)
