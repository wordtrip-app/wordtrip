/** Google Form where testers send bugs and ideas (Ajustes → 💡 Sugestões). */
export const SUGGESTIONS_FORM = 'https://forms.gle/ozPqL1DLLANdmAUy8'

// The same form, pre-filled for 🖌️ Funilaria → 📤 Enviar correção: the kind of report and the text.
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSd0oPqp-8rxNzKfnCTNc7kdyipza4k7xGvnM-UDW5OcIp7wbQ/viewform'
const KIND_FIELD = 'entry.441210597'
const TEXT_FIELD = 'entry.170433766'
/** Must match the form's option exactly, or the form shows it unchecked. */
const CONTENT_KIND = 'Conteúdo (palavra, tradução ou áudio errado)'

/** Link to the suggestions form with a content correction already filled in. */
export function correctionFormUrl(text: string): string {
  const params = new URLSearchParams({ usp: 'pp_url', [KIND_FIELD]: CONTENT_KIND, [TEXT_FIELD]: text })
  return `${FORM_URL}?${params}`
}
