// The file names inside the pictures' .zip: the word, for people, and the card's id, so the app
// finds the card again when the file is loaded: `serve__en_serve_v_1.webp`. Ids only use lowercase
// letters, digits, `-` and `:`, and `:` is not allowed in file names, so it becomes `_`.

const EXTENSIONS: Record<string, string> = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' }
const TYPES: Record<string, string> = { webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' }

/** The word as it goes in a file name: "Take off!" → `take-off`. */
export const wordSlug = (word: string) =>
  word.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase() || 'card'

export const pictureFileName = (senseId: string, word: string, type: string) =>
  `${wordSlug(word)}__${senseId.replaceAll(':', '_')}.${EXTENSIONS[type] ?? 'webp'}`

export interface PictureName {
  slug: string
  senseId: string
  type: string
}

/** Reads a name back; null for anything that is not one of our pictures. Copies ("… (1).webp") work too. */
export function parsePictureName(path: string): PictureName | null {
  const name = path.split('/').pop() ?? ''
  const match = /^([a-z0-9-]+)__([a-z0-9_-]+)(?: ?\(\d+\))?\.(webp|jpe?g|png)$/i.exec(name)
  if (!match) return null
  return { slug: match[1].toLowerCase(), senseId: match[2].toLowerCase().replaceAll('_', ':'), type: TYPES[match[3].toLowerCase()] }
}

const pad = (n: number) => String(n).padStart(2, '0')
export const picturesZipName = (now: Date) => `wordtrip-imagens-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}.zip`
