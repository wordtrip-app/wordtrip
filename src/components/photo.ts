// Turns a photo the learner picks into a small square picture (center cut): the traveler's photo
// (512 px data URL, sharp when enlarged and still small in the backup) and the pictures of the cards.

export const PHOTO_SIZE = 512
/** Card pictures: a 512 px square is around 30–50 KB and still sharp when enlarged on the phone. */
export const CARD_PICTURE_SIZE = 512
const CARD_PICTURE_QUALITY = 0.75
/** A 512 px picture under this weight is kept as it is, so moving it between devices doesn't wear it out. */
const CARD_PICTURE_BYTES = 150_000

/** The center square of the picture, drawn at the given size over white (for transparent pictures). */
function centerSquare(bitmap: ImageBitmap, size: number): HTMLCanvasElement {
  const side = Math.min(bitmap.width, bitmap.height)
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const context = canvas.getContext('2d')
  if (!context) throw new Error('No canvas')
  context.fillStyle = '#fff'
  context.fillRect(0, 0, size, size)
  context.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, size, size)
  return canvas
}

export async function photoToDataUrl(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file)
  const canvas = centerSquare(bitmap, PHOTO_SIZE)
  bitmap.close()
  return canvas.toDataURL('image/jpeg', 0.85)
}

const encode = (canvas: HTMLCanvasElement, type: string) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, CARD_PICTURE_QUALITY))

/** The standard card picture: 512 px square in WebP, or JPEG where the browser can't write WebP (Safari). Throws on unreadable files. */
export async function toCardPicture(file: Blob): Promise<Blob> {
  const bitmap = await createImageBitmap(file)
  const isStandard = bitmap.width === CARD_PICTURE_SIZE && bitmap.height === CARD_PICTURE_SIZE
    && file.size <= CARD_PICTURE_BYTES && (file.type === 'image/webp' || file.type === 'image/jpeg')
  if (isStandard) {
    bitmap.close()
    return file
  }
  const canvas = centerSquare(bitmap, CARD_PICTURE_SIZE)
  bitmap.close()
  const webp = await encode(canvas, 'image/webp')
  const image = webp?.type === 'image/webp' ? webp : await encode(canvas, 'image/jpeg')
  if (!image) throw new Error('No picture')
  // A plain Blob, so the database never keeps a reference to the picked file.
  return new Blob([await image.arrayBuffer()], { type: image.type })
}
