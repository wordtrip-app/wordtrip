import { withAppLink } from './cards.ts'

// Sharing a ready-made message (the invites of the Caravana).

/** Opens the phone's share sheet with the text, or WhatsApp when there is none. Returns a note to
 *  show, or '' when there is nothing to say. */
export async function shareText(message: string): Promise<string> {
  const text = withAppLink(message)
  try {
    if (navigator.share) {
      await navigator.share({ text })
      return ''
    }
  } catch {
    return '' // the learner closed the share sheet
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  return 'Abrimos o WhatsApp com a mensagem pronta.'
}
