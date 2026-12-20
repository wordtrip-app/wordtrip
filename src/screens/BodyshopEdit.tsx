import { useLiveQuery } from 'dexie-react-hooks'
import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  canCustomize, correctionText, customizationFrom, draftOf, draftProblems, MAX_OWN_SENTENCES, sentenceIsOriginal, suggestSentences,
  type Customization, type Draft,
} from '../bodyshop/bodyshop.ts'
import { originalOf } from '../bodyshop/overlay.ts'
import { saveCustomization } from '../bodyshop/store.ts'
import MoreText from '../components/MoreText.tsx'
import { allSenses, getSense } from '../content/index.ts'
import type { GapSentence, Sense, VerbForms } from '../content/types.ts'
import { db } from '../db/db.ts'
import { translateUrl, wiktionaryUrl } from '../dictionary/dictionary.ts'
import { useDictionary } from '../dictionary/useDictionary.ts'
import { gapOf, sentenceWords, type SkeletonSentence } from '../explorer/skeleton.ts'
import { useAccent } from '../favorites/useAccent.ts'
import { canSpeak, speak } from '../study/speech.ts'
import { SUGGESTIONS_FORM } from '../suggestions.ts'

// 🖌 Funilaria: the edit of one app card, in the study card's layout. It opens with the card as the
// learner sees it now; every field can go back to the app's version (↺). The word itself is locked:
// another word is another card (the Diário's job). Saving keeps only what differs from the app.

const FORM_ROWS: [keyof Omit<VerbForms, 'irregular'>, string][] = [
  ['thirdPerson', 'Presente (he/she)'],
  ['past', 'Passado'],
  ['pastParticiple', 'Particípio'],
  ['ing', 'Gerúndio'],
]

export default function BodyshopEdit() {
  const { id = '' } = useParams()
  const sense = getSense(id)
  const saved = useLiveQuery(async () => ({
    row: (await db.customizations.get(id)) ?? null,
    anchor: (await db.mnemonics.get(id))?.text ?? '',
  }), [id])
  if (!sense || !canCustomize(sense)) return <section className="screen"><p className="muted">Este card não pode ser personalizado.</p></section>
  if (!saved) return <section className="screen"><p className="muted">Carregando…</p></section>
  return <Editor key={id} sense={sense} saved={saved} />
}

function Editor({ sense, saved }: { sense: Sense; saved: { row: Customization | null; anchor: string } }) {
  const navigate = useNavigate()
  const accent = useAccent()
  const { dict } = useDictionary()
  // The app's card, fixed for the whole edit (the screen's own saves change the card in memory).
  const [original] = useState(() => originalOf(sense))
  const [draft, setDraft] = useState<Draft>(() => draftOf(original, saved.row ?? undefined))
  const [anchor, setAnchor] = useState(saved.anchor)
  const [editing, setEditing] = useState<Set<number>>(() => new Set(Object.keys(saved.row?.sentences ?? {}).map(Number)))
  const [problems, setProblems] = useState<string[]>([])
  const [saving, setSaving] = useState(false)
  const suggestions = useMemo(() => suggestSentences(original, allSenses(), dict?.lookup(sense.lemma.toLowerCase()) ?? []), [original, dict, sense.lemma])
  const [nextSuggestion, setNextSuggestion] = useState(0)
  const set = (patch: Partial<Draft>) => setDraft((d) => ({ ...d, ...patch }))
  const ipa = accent === 'US' ? sense.ipaUS : sense.ipaUK
  const lemma = sense.lemma

  const setAppSentence = (i: number, patch: Partial<SkeletonSentence>) =>
    set({ sentences: draft.sentences.map((s, j) => (j === i ? { ...s, ...patch } : s)) })
  const setExtra = (k: number, patch: Partial<SkeletonSentence>) =>
    set({ extra: draft.extra.map((s, j) => (j === k ? { ...s, ...patch } : s)) })
  const restoreSentence = (i: number) => {
    setAppSentence(i, asSentence(original.examples[i]))
    setEditing((e) => new Set([...e].filter((x) => x !== i)))
  }

  function suggest(k: number) {
    if (!suggestions.length) return
    const used = new Set([...draft.sentences, ...draft.extra].map((s) => s.text.trim().toLowerCase()))
    for (let step = 0; step < suggestions.length; step++) {
      const at = (nextSuggestion + step) % suggestions.length
      const s = suggestions[at]
      const text = s.text.replace('____', s.answer)
      if (used.has(text.toLowerCase())) continue
      setExtra(k, { text, pt: s.pt ?? '', tapped: undefined, fixed: { text: s.text, answer: s.answer } })
      setNextSuggestion(at + 1)
      return
    }
  }

  async function save() {
    const found = draftProblems(original, draft)
    setProblems(found)
    if (found.length) return
    setSaving(true)
    await saveCustomization(customizationFrom(original, draft, { senseId: sense.id, markedAt: saved.row?.markedAt ?? new Date() }))
    const text = anchor.trim()
    if (text && text !== saved.anchor) await db.mnemonics.put({ senseId: sense.id, text, updatedAt: new Date() })
    if (!text && saved.anchor) await db.mnemonics.delete(sense.id)
    navigate(-1)
  }

  const restoreLink = (changed: boolean, restore: () => void) =>
    changed && <button type="button" className="link-button small-note" onClick={restore}>↺ Restaurar original</button>

  return (
    <section className="screen">
      <p className="eyebrow">🖌️ Funilaria</p>
      <MoreText>Personalize o card: frases, significado, traduções e âncora. O original do app fica guardado e cada parte pode voltar a ele. Seu progresso não muda.</MoreText>

      <div className="card study card-skeleton capture">
        <div className="word-hero">
          <div className="word-hero-line">
            <strong className="lemma">{lemma}</strong>
            {ipa && <span className="ipa">/{ipa}/</span>}
            {canSpeak() && <button type="button" className="icon" onClick={() => speak(lemma, accent)} aria-label="Ouvir a palavra">🔊</button>}
            <span className="muted bodyshop-lock">🔒 a palavra não muda</span>
          </div>
          <input className="skeleton-slot" value={draft.translationPt} onChange={(e) => set({ translationPt: e.target.value })}
            placeholder="Tradução da palavra" aria-label="Tradução da palavra" />
          {restoreLink(draft.translationPt.trim() !== (original.translationPt ?? '').trim(), () => set({ translationPt: original.translationPt ?? '' }))}
        </div>

        <div className="study-block">
          <span className="block-label">Na frase · {original.examples.length + MAX_OWN_SENTENCES} no máximo</span>
          {original.examples.map((e, i) => {
            const s = draft.sentences[i]
            const changed = !sentenceIsOriginal(e, s, lemma) || !s.text.trim()
            const open = editing.has(i)
            const gap = gapOf(s, lemma)
            return (
              <div className="bodyshop-sentence" key={i}>
                <span className="muted small-note">Frase {i + 1} · do app</span>
                {open ? (
                  <SentenceFields sentence={s} lemma={lemma} onChange={(patch) => setAppSentence(i, patch)} />
                ) : (
                  <>
                    {gap && <p>{gap.text.split('____')[0]}<u className="skeleton-gap">{gap.answer}</u>{gap.text.split('____')[1]}</p>}
                    {s.pt && <p className="muted small-note">{s.pt}</p>}
                  </>
                )}
                <div className="bodyshop-row">
                  <span className="muted">{changed ? '✏️ editada por você' : ''}</span>
                  <span>
                    {!open && <button type="button" className="link-button" onClick={() => setEditing((x) => new Set([...x, i]))}>✏️ Editar</button>}
                    {open && restoreLink(changed, () => restoreSentence(i))}
                  </span>
                </div>
              </div>
            )
          })}
          {draft.extra.map((s, k) => (
            <div className="bodyshop-sentence" key={`own-${k}`}>
              <span className="muted small-note">Frase {original.examples.length + k + 1} · sua<span className="bodyshop-new">nova</span></span>
              <SentenceFields sentence={s} lemma={lemma} onChange={(patch) => setExtra(k, patch)}
                placeholder="Escreva uma frase com a palavra, ou toque em ↻" />
              <div className="bodyshop-row">
                {suggestions.length > 0
                  ? <button type="button" className="link-button" onClick={() => suggest(k)}>↻ Outra frase do app ({suggestions.length})</button>
                  : <span className="muted">O app não tem outra frase com esta palavra.</span>}
                <button type="button" className="link-button" onClick={() => set({ extra: draft.extra.filter((_, j) => j !== k) })}>🗑️ Tirar</button>
              </div>
            </div>
          ))}
          {draft.extra.length < MAX_OWN_SENTENCES && (
            <div className="bodyshop-sentence">
              <button type="button" className="link-button" onClick={() => set({ extra: [...draft.extra, { text: '', pt: '' }] })}>➕ Mais uma frase</button>
              <p className="muted small-note">O ↻ traz frases de outros cards do app e do dicionário. Pode vir com outro sentido da palavra: escolha a que ajuda.</p>
            </div>
          )}
        </div>

        <div className="study-block">
          <span className="block-label">Significado</span>
          <textarea className="skeleton-slot" rows={2} value={draft.definition} onChange={(e) => set({ definition: e.target.value })}
            aria-label="Significado em inglês" placeholder="Significado em inglês" />
          {restoreLink(draft.definition.trim() !== original.definition, () => set({ definition: original.definition }))}
          <p className="skeleton-links">
            <a href={wiktionaryUrl(lemma)} target="_blank" rel="noreferrer">🔎 Wiktionary ↗</a>
            <a href={translateUrl(lemma)} target="_blank" rel="noreferrer">🌐 Google Tradutor ↗</a>
          </p>
          <input className="skeleton-slot" value={draft.definitionPt} onChange={(e) => set({ definitionPt: e.target.value })}
            placeholder="Tradução do significado" aria-label="Tradução do significado" />
          {restoreLink(draft.definitionPt.trim() !== (original.definitionPt ?? '').trim(), () => set({ definitionPt: original.definitionPt ?? '' }))}
        </div>

        <div className="study-block">
          <span className="block-label">⚓ Âncora</span>
          <textarea className="skeleton-slot" rows={2} value={anchor} onChange={(e) => setAnchor(e.target.value)}
            aria-label="Âncora" placeholder="Uma associação, um truque ou uma anotação sobre a palavra" />
          <p className="muted small-note">Aparece no card nas revisões, como a âncora da Oficina (é a mesma da ⚓ Minhas âncoras).</p>
        </div>

        <details className="more-word skeleton-more">
          <summary>➕ Mais sobre a palavra</summary>
          {draft.forms && (
            <dl className="skeleton-forms">
              {FORM_ROWS.map(([key, label]) => (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd><input className="skeleton-slot" value={draft.forms![key]} aria-label={label} autoCapitalize="off" spellCheck={false}
                    onChange={(e) => set({ forms: { ...draft.forms!, [key]: e.target.value } })} /></dd>
                </div>
              ))}
            </dl>
          )}
          <div className="skeleton-related">
            <span className="muted">Sinônimos</span>
            <input className="skeleton-slot" value={draft.synonyms} onChange={(e) => set({ synonyms: e.target.value })} aria-label="Sinônimos"
              placeholder="separados por vírgula" autoCapitalize="off" />
          </div>
          <div className="skeleton-related">
            <span className="muted">Antônimo</span>
            <input className="skeleton-slot" value={draft.antonym} onChange={(e) => set({ antonym: e.target.value })} aria-label="Antônimo" autoCapitalize="off" />
          </div>
        </details>

        {problems.length > 0 && <ul className="warning">{problems.map((p) => <li key={p}>{p}</li>)}</ul>}
        <button className="primary" disabled={saving} onClick={() => void save()}>💾 Salvar</button>
        <button type="button" className="link-button small-note" onClick={() => { setDraft(draftOf(original, undefined)); setEditing(new Set()) }}>
          ↺ Voltar o card inteiro ao original do app (falta salvar)
        </button>
        {saved.row?.editedAt && <SendCorrection text={correctionText(original, saved.row)} />}
      </div>
    </section>
  )
}

const asSentence = (e: GapSentence): SkeletonSentence => ({ text: e.text.replace('____', e.answer), pt: e.pt ?? '', fixed: e })

/** A sentence being written: the text, the tap on the blank when the app can't find the word, the translation. */
function SentenceFields({ sentence, lemma, onChange, placeholder }: {
  sentence: SkeletonSentence
  lemma: string
  onChange: (patch: Partial<SkeletonSentence>) => void
  placeholder?: string
}) {
  const gap = gapOf(sentence, lemma)
  const words = sentenceWords(sentence.text.trim())
  const needsTap = !!sentence.text.trim() && !gap
  return (
    <>
      <textarea className="skeleton-slot" rows={2} value={sentence.text} placeholder={placeholder ?? 'Uma frase com a palavra'} aria-label="Frase"
        onChange={(e) => onChange({ text: e.target.value, tapped: undefined })} />
      {gap && <p className="skeleton-preview">{gap.text.split('____')[0]}<u className="skeleton-gap">{gap.answer}</u>{gap.text.split('____')[1]}</p>}
      {(needsTap || sentence.tapped !== undefined) && words.length > 0 && (
        <div className="skeleton-tap">
          <p className={needsTap ? 'warning' : 'muted small-note'}>Toque na palavra da frase que vira a lacuna:</p>
          <div className="chips">
            {words.map((w, j) => (
              <button type="button" key={j} className="chip" aria-pressed={sentence.tapped === j} onClick={() => onChange({ tapped: j })}>{w.word}</button>
            ))}
          </div>
        </div>
      )}
      <input className="skeleton-slot" value={sentence.pt} onChange={(e) => onChange({ pt: e.target.value })}
        placeholder="Tradução da frase (opcional)" aria-label="Tradução da frase" />
    </>
  )
}

/**
 * 📤 Enviar correção para o app: copies the changes (app's version → the learner's) and opens the
 * suggestions form, to paste them there. The learner's card is already fixed: this is for everyone.
 */
function SendCorrection({ text }: { text: string }) {
  const [copied, setCopied] = useState<boolean | null>(null)
  async function send() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
    }
    window.open(SUGGESTIONS_FORM, '_blank', 'noreferrer')
  }
  return (
    <div className="bodyshop-send">
      <button type="button" className="button" onClick={() => void send()}>📤 Enviar correção para o app</button>
      {copied === null && <p className="muted small-note">Opcional: o seu card já fica corrigido. Abre o formulário de 💡 Sugestões com as suas mudanças copiadas, para colar lá e a correção chegar a todos.</p>}
      {copied === true && <p className="muted small-note">✓ Mudanças copiadas. Cole no formulário que abriu.</p>}
      {copied === false && (
        <>
          <p className="muted small-note">Não deu para copiar sozinho. Copie o texto abaixo e cole no formulário:</p>
          <textarea className="skeleton-slot" readOnly rows={5} value={text} aria-label="Texto da correção" />
        </>
      )}
    </div>
  )
}
