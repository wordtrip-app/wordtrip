import { withAppLink } from './cards.ts'

/**
 * Shares a .txt file through the phone's share sheet, or downloads it where that isn't possible
 * (most computers). Must run straight from a tap, or the phone refuses the share sheet.
 */
export async function shareTextFile(name: string, content: string, message: string): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const file = new File([content], name, { type: 'text/plain' })
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text: withAppLink(message) })
      return 'shared'
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return 'cancelled' // the learner closed the share sheet
    }
  }
  const url = URL.createObjectURL(file)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return 'downloaded'
}
