// Spanish spelling tells the pronunciation, so the IPA of every word and form comes from rules,
// in two accents: Latin America (z and soft c = s) and Spain (z and soft c = θ). Broad
// transcription, like the English cards: b/v is /b/ and ll/y is /ʝ/ in both.

export type SpanishAccent = 'latin' | 'spain'

interface Sound { ipa: string; vowel?: 'strong' | 'weak'; accent?: boolean }

const STRIP: Record<string, string> = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' }

/** Letters → sounds of one word. */
function sounds(word: string, accent: SpanishAccent): Sound[] {
  const w = word.toLowerCase().replace(/^m[eé]xic/, (m) => m.replace('x', 'j'))
  const soft = accent === 'spain' ? 'θ' : 's'
  const out: Sound[] = []
  const add = (ipa: string) => out.push({ ipa })
  for (let i = 0; i < w.length; i++) {
    const c = w[i]
    const next = w[i + 1] ?? ''
    const softNext = /[eiéí]/.test(next)
    if (STRIP[c]) out.push({ ipa: STRIP[c], vowel: 'strong', accent: true })
    else if (/[aeo]/.test(c)) out.push({ ipa: c, vowel: 'strong' })
    // Hu-, hi- before a vowel start with a consonant sound: hueso /ˈweso/, hielo /ˈʝelo/.
    else if (c === 'i' && w[i - 1] === 'h' && i === 1 && /[eé]/.test(next)) add('ʝ')
    else if (c === 'i' || c === 'u') out.push({ ipa: c, vowel: 'weak' })
    else if (c === 'ü') out.push({ ipa: 'u', vowel: 'weak' })
    // y is a vowel alone ("y") and at the end (hoy, muy); elsewhere, a consonant.
    else if (c === 'y') { if (next === '') out.push({ ipa: 'i', vowel: 'weak' }); else add('ʝ') }
    else if (c === 'h') continue
    else if (c === 'c' && next === 'h') { add('tʃ'); i++ }
    else if (c === 'c') add(softNext ? soft : 'k')
    else if (c === 'z') add(soft)
    else if (c === 'q') { add('k'); i++ }
    else if (c === 'g' && next === 'u' && /[eiéí]/.test(w[i + 2] ?? '')) { add('ɡ'); i++ }
    else if (c === 'g') add(softNext ? 'x' : 'ɡ')
    else if (c === 'j') add('x')
    else if (c === 'l' && next === 'l') { add('ʝ'); i++ }
    else if (c === 'ñ') add('ɲ')
    else if (c === 'r' && next === 'r') { add('r'); i++ }
    else if (c === 'r') add(i === 0 || /[nls]/.test(w[i - 1]) ? 'r' : 'ɾ')
    else if (c === 'v') add('b')
    else if (c === 'x') { if (i > 0) add('k'); add('s') }
    else if (/[a-z]/.test(c)) add(c)
  }
  return out
}

/** Consonant pairs that start a syllable together: a-bri-go, ha-blar. */
const CLUSTER = /^(?:[pbtdkɡf]ɾ|[pbkɡf]l)$/

interface Syllable { onset: string; nucleus: string; coda: string; accent: boolean }

function syllables(list: Sound[]): Syllable[] {
  const out: Syllable[] = []
  let pending: string[] = []
  let i = 0
  while (i < list.length) {
    if (!list[i].vowel) { pending.push(list[i++].ipa); continue }
    // The nucleus: a strong vowel with the weak ones next to it, or two weak ones (ciudad).
    const group: Sound[] = [list[i++]]
    while (list[i]?.vowel) {
      const strong = group.some((s) => s.vowel === 'strong')
      if (list[i].vowel === 'strong' && strong) break
      group.push(list[i++])
    }
    // Consonants before it: the last one (or a cluster) opens this syllable, the rest close the last one.
    const last = out[out.length - 1]
    const take = !last ? pending.length : CLUSTER.test(pending.slice(-2).join('')) ? 2 : Math.min(1, pending.length)
    if (last) last.coda = pending.slice(0, pending.length - take).join('')
    const core = group.findIndex((s) => s.vowel === 'strong')
    // Two weak vowels: the second leads (ciudad), except in "muy".
    const lead = core >= 0 ? core : group.length === 1 || (i === list.length && group[1].ipa === 'i' && group[0].ipa === 'u') ? 0 : group.length - 1
    out.push({
      onset: pending.slice(pending.length - take).join(''),
      nucleus: group.map((s, k) => (k === lead ? s.ipa : k < lead ? (s.ipa === 'i' ? 'j' : 'w') : `${s.ipa}̯`)).join(''),
      coda: '', accent: group.some((s) => s.accent),
    })
    pending = []
  }
  if (out.length) out[out.length - 1].coda = pending.join('')
  else out.push({ onset: pending.join(''), nucleus: '', coda: '', accent: false })
  return out
}

function wordIpa(word: string, accent: SpanishAccent): string {
  const list = syllables(sounds(word, accent))
  const text = (s: Syllable) => s.onset + s.nucleus + s.coda
  if (list.length === 1) return text(list[0])
  const written = list.findIndex((s) => s.accent)
  const stressed = written >= 0 ? written : /[aeiouns]$/i.test(word) ? list.length - 2 : list.length - 1
  return list.map((s, i) => (i === stressed ? 'ˈ' : '') + text(s)).join('')
}

/** The IPA of a word or phrase, without slashes: "ciudad" → sjuˈdad (Latin) / θjuˈdad (Spain). */
export function spanishIpa(text: string, accent: SpanishAccent): string {
  return text.replace(/[¿?¡!.,;:"()]/g, ' ').split(/\s+/).filter(Boolean).map((w) => wordIpa(w, accent)).join(' ')
}
