import { cardFileName, dayName, parseCardFileName, wordSlug } from '../cardFiles.ts'

// The names inside the pictures' .zip: `serve__en_serve_v_1.webp` (see cardFiles.ts).

const EXTENSIONS: Record<string, string> = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' }
const TYPES: Record<string, string> = { webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' }

export const pictureFileName = (senseId: string, word: string, type: string) =>
  cardFileName(wordSlug(word), senseId, EXTENSIONS[type] ?? 'webp')

export interface PictureName {
  slug: string
  senseId: string
  type: string
}

/** Reads a name back; null for anything that is not one of our pictures. */
export function parsePictureName(path: string): PictureName | null {
  const name = parseCardFileName(path)
  return name && TYPES[name.extension] ? { slug: name.label, senseId: name.senseId, type: TYPES[name.extension] } : null
}

export const picturesZipName = (now: Date) => `wordtrip-imagens-${dayName(now)}.zip`
