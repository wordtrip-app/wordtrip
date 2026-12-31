import { useLiveQuery } from 'dexie-react-hooks'
import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  canCustomize, correctionText, customizationFrom, draftOf, draftProblems, MAX_OWN_SENTENCES, sentenceIsOriginal, suggestSentences,
  type Customization, type Draft,
  onThisTrip,
} from '../bodyshop/bodyshop.ts'
import { originalOf } from '../bodyshop/overlay.ts'
import { saveCustomization, saveCustomizationDraft } from '../bodyshop/store.ts'
import CardPictureField from '../components/CardPictureField.tsx'
import MoreText from '../components/MoreText.tsx'
import TwoStepButton from '../components/TwoStepButton.tsx'
import { allSenses, getSense } from '../content/index.ts'
import type { GapSentence, Sense, VerbForms } from '../content/types.ts'
import { db } from '../db/db.ts'
import { translateUrl, wiktionaryUrl } from '../dictionary/dictionary.ts'
import { COURSE } from '../language.ts'
import { useDictionary } from '../dictionary/useDictionary.ts'
import { gapOf, sentenceWords, type SkeletonSentence } from '../explorer/skeleton.ts'
import { LEAVE_UNSAVED_WARNING, useExamGuard } from '../game/examGuard.ts'
import { useAccent } from '../favorites/useAccent.ts'
import { canSpeak, speak } from '../study/speech.ts'
import { correctionFormUrl } from '../suggestions.ts'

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
    row: await db.customizations.get(id).then((row) => (row ? onThisTrip(row) : null)),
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
  const [draft, setDraft] = useState<Draft>(() => saved.row?.draft?.fields ?? draftOf(original, saved.row ?? undefined))
  const [anchor, setAnchor] = useState(saved.row?.draft?.anchor ?? saved.anchor)
  const [editing, setEditing] = useState<Set<number>>(() => new Set(draft.sentences.flatMap((s, i) => (isTouched(original.examples[i], s) ? [i] : []))))
  const [problems, setProblems] = useState<string[]>([])
  const [saving, setSaving] = useState(false)
  const [restored, setRestored] = useState(false)
  // Leaving with changes not saved asks first (tab bar and the phone's Back).
  const [start, setStart] = useState(() => JSON.stringify([draft, anchor]))
  const [draftAt, setDraftAt] = useState(saved.row?.draft?.at)
  useExamGuard(!saving && JSON.stringify([draft, anchor]) !== start, false, LEAVE_UNSAVED_WARNING)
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

  /** 💾 Salvar rascunho: stays on the page, and nothing is checked (it can be half done). */
  async function saveDraft() {
    const now = new Date()
    await saveCustomizationDraft(sense.id, draft, anchor, now)
    setStart(JSON.stringify([draft, anchor]))
    setDraftAt(now)
  }

  const restoreLink = (changed: boolean, restore: () => void) =>
    changed && <button type="button" className="link-button small-note" onClick={restore}>↺ Restaurar original</button>

  return (
    <section className="screen">
      <p className="eyebrow">🖌️ Funilaria</p>
      <MoreText>Personalize o card: frases, significado, traduções, âncora e imagem. O original do app fica guardado e cada parte pode voltar a ele. Seu progresso não muda.</MoreText>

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
            aria-label={`Significado em ${COURSE.name}`} placeholder={`Significado em ${COURSE.name}`} />
          {restoreLink(draft.definition.trim() !== original.definition, () => set({ definition: original.definition }))}
          <p className="skeleton-links">
            <a href={wiktionaryUrl(lemma)} target="_blank" rel="noreferrer">🔎 Wiktionary ↗</a>
            <a href={translateUrl(lemma)} target="_blank" rel="noreferrer">🌐 Google Tradutor ↗</a>
          </p>
          <textarea className="skeleton-slot" rows={2} value={draft.definitionPt} onChange={(e) => set({ definitionPt: e.target.value })}
            placeholder="Tradução do significado" aria-label="Tradução do significado" />
          {restoreLink(draft.definitionPt.trim() !== (original.definitionPt ?? '').trim(), () => set({ definitionPt: original.definitionPt ?? '' }))}
        </div>

        <div className="study-block">
          <span className="block-label">⚓ Âncora</span>
          <textarea className="skeleton-slot" rows={2} value={anchor} onChange={(e) => setAnchor(e.target.value)}
            aria-label="Âncora" placeholder="Uma associação, um truque ou uma anotação sobre a palavra" />
          <p className="muted small-note">Aparece no card nas revisões, como a âncora da Oficina (é a mesma da ⚓ Minhas âncoras).</p>
        </div>

        <CardPictureField senseId={sense.id} />

        <details className="more-word skeleton-more">
          <summary>Mais sobre a palavra</summary>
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

        <p className="muted small-note" role="status">
          {draftAt ? `📝 Rascunho salvo ${draftAt.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}. O card só muda com 💾 Salvar no card.` : 'O rascunho guarda a edição para continuar depois, sem mudar o card.'}
        </p>
        <TwoStepButton label="↺ Voltar o card inteiro ao original do app" question="Voltar o card inteiro ao original? Tudo o que você mudou nesta página sai. A âncora e a imagem ficam."
          yes="↺ Sim, voltar" onConfirm={() => { setDraft(draftOf(original, undefined)); setEditing(new Set()); setRestored(true) }} />
        {restored && <p className="muted small-note" role="status">↺ Original de volta na página. Toque em 💾 Salvar no card para valer.</p>}
        {saved.row?.editedAt && <SendCorrection text={correctionText(original, saved.row)} />}
        {problems.length > 0 && <ul className="warning">{problems.map((p) => <li key={p}>{p}</li>)}</ul>}
        <div className="sticky-action bodyshop-foot">
          <button type="button" className="button" disabled={saving} onClick={() => void saveDraft()}>📝 Salvar rascunho</button>
          <button type="button" className="primary" disabled={saving} onClick={() => void save()}>💾 Salvar no card</button>
        </div>
      </div>
    </section>
  )
}

/** Whether a sentence of the draft was changed, even halfway (with no blank yet). */
const isTouched = (e: GapSentence | undefined, s: SkeletonSentence) => !!e && (s.text !== asSentence(e).text || s.pt !== asSentence(e).pt)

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
      <textarea className="skeleton-slot" rows={2} value={sentence.pt} onChange={(e) => onChange({ pt: e.target.value })}
        placeholder="Tradução da frase (opcional)" aria-label="Tradução da frase" />
    </>
  )
}

/**
 * 📤 Enviar correção para o app: opens the suggestions form already filled in with the changes
 * (app's version → the learner's). The learner's card is already fixed: this is for everyone.
 */
function SendCorrection({ text }: { text: string }) {
  return (
    <div className="bodyshop-send">
      <a className="button" href={correctionFormUrl(text)} target="_blank" rel="noreferrer">📤 Enviar correção para o app</a>
      <p className="muted small-note">Opcional: o seu card já fica corrigido. Abre o formulário de 💡 Sugestões já preenchido com as suas mudanças: é só enviar, e a correção chega a todos.</p>
    </div>
  )
}
