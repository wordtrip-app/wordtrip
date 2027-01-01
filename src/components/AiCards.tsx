import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { AI_TESTED, AI_WORDS_MAX, aiRequest, fillWithAi, readAiAnswer, resumeDraft, type AiAnswer, type AiDraft, type AiWord } from '../aicards/aicards.ts'
import { db } from '../db/db.ts'
import { download } from '../download.ts'
import { skeletonProblems, type Skeleton } from '../explorer/skeleton.ts'
import { useAccent } from '../favorites/useAccent.ts'
import { LEAVE_UNSAVED_WARNING, mayLeave, useExamGuard } from '../game/examGuard.ts'
import { routeCities } from '../game/route.ts'
import { furthestLeg } from '../game/trips.ts'
import { COURSE } from '../language.ts'
import CardSkeleton from './CardSkeleton.tsx'
import { InfoIcon } from './Info.tsx'
import TwoStepButton from './TwoStepButton.tsx'

export interface AiDone { word: string; skeleton: Skeleton }

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

/**
 * 🧠 Completar com IA: copy the request, paste the answer, check the cards. Used by 📥 Completar
 * palavras, by the 🛣️ Passeio and by the 📻 Rádio; no card is made before "Guardar".
 */
export default function AiCards({ words: all, song = false, draft, baseOf, onCopy, onDraft, onSave, onBack }: {
  words: AiWord[]
  /** The words of a 📻 Rádio song: they go without the verse, which stays the card's 1st sentence. */
  song?: boolean
  /** The check screen saved before, to continue from it. */
  draft?: AiDraft
  /** The card the app proposes for a word, which the AI fills. */
  baseOf: (word: string) => Skeleton
  /** Called when the learner takes the request away: time to keep what is on the screen. */
  onCopy?: () => void
  /** Keeps the check screen as it is; undefined throws the draft away. */
  onDraft: (draft: AiDraft | undefined) => Promise<void>
  onSave: (cards: AiDone[]) => Promise<void>
  onBack: () => void
}) {
  const accent = useAccent()
  const level = useLiveQuery(async () => {
    const [profile, bosses] = await Promise.all([db.profile.get('me'), db.bossAttempts.toArray()])
    return furthestLeg(routeCities(profile?.homeCity), bosses)
  })
  // The list stays the one of the first request, even if the Diário changes under it.
  const [resumed] = useState(() => resumeDraft(draft, all))
  const [words] = useState(() => resumed?.words ?? all.slice(0, AI_WORDS_MAX))
  const [asking, setAsking] = useState(words)
  const [step, setStep] = useState<'ask' | 'check'>(resumed ? 'check' : 'ask')
  const [copied, setCopied] = useState(false)
  /** Shown when the phone refuses to copy or paste by itself. */
  const [showRequest, setShowRequest] = useState(false)
  const [showPaste, setShowPaste] = useState(false)
  const [pasted, setPasted] = useState('')
  const [error, setError] = useState('')
  const [answer, setAnswer] = useState<AiAnswer>(resumed?.draft.answer ?? { cards: [], problems: [] })
  const [meaningAt, setMeaningAt] = useState<Record<string, number>>(resumed?.draft.meaningAt ?? {})
  const [edited, setEdited] = useState<Record<string, Skeleton>>(resumed?.draft.edited ?? {})
  const [off, setOff] = useState<Set<string>>(() => new Set(resumed?.draft.off))
  const [open, setOpen] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const now: AiDraft = { answer, meaningAt, edited, off: [...off] }
  // The last draft saved, to know what is still unsaved (one just opened is all saved).
  const [lastSaved, setLastSaved] = useState(() => (resumed ? { text: JSON.stringify(now), at: '' } : undefined))
  const draftSaved = lastSaved?.text === JSON.stringify(now)
  useExamGuard(answer.cards.length > 0 && !busy && !draftSaved, false, LEAVE_UNSAVED_WARNING)
  if (!level) return <section className="screen"><p className="muted">Carregando…</p></section>

  const request = aiRequest(asking, level, accent)
  const ticked = answer.cards.filter((c) => !off.has(c.word))
  const skeletonOf = (word: string): Skeleton =>
    edited[word] ?? fillWithAi(baseOf(word), answer.cards.find((c) => c.word === word)!.meanings[meaningAt[word] ?? 0])

  async function saveDraft() {
    await onDraft(now)
    setLastSaved({ text: JSON.stringify(now), at: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) })
  }

  /** The phone may close the app while the learner is at the AI: what is already here is kept. */
  const keep = () => { if (answer.cards.length) void saveDraft(); else onCopy?.() }

  async function copy() {
    keep()
    try {
      await navigator.clipboard.writeText(request)
      setCopied(true)
    } catch {
      setShowRequest(true)
    }
  }

  function read(content: string) {
    setError('')
    try {
      const next = readAiAnswer(content, asking)
      const again = new Set(next.cards.map((c) => c.word))
      // A second request brings only the words that had failed: they join the cards already read.
      setAnswer((before) => ({ cards: [...before.cards.filter((c) => !again.has(c.word)), ...next.cards], problems: next.problems }))
      setEdited((before) => Object.fromEntries(Object.entries(before).filter(([word]) => !again.has(word))))
      setPasted('')
      setShowPaste(false)
      setStep('check')
      window.scrollTo(0, 0)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não deu para ler a resposta. Tente de novo.')
    }
  }

  async function paste() {
    let content: string
    try {
      content = await navigator.clipboard.readText()
    } catch {
      setShowPaste(true)
      return
    }
    read(content)
  }

  async function readFile(input: HTMLInputElement) {
    const file = input.files?.[0]
    input.value = '' // the same file can be picked again
    if (file) read(await file.text())
  }

  function askAgain() {
    const failed = new Set(answer.problems.map((p) => p.word))
    setAsking(words.filter((w) => failed.has(w.word)))
    setCopied(false)
    setStep('ask')
    window.scrollTo(0, 0)
  }

  async function save() {
    const cards = ticked.map((c) => ({ word: c.word, skeleton: skeletonOf(c.word) }))
    const broken = cards.find((c) => skeletonProblems(c.skeleton).length)
    if (broken) {
      setOpen(broken.word)
      document.getElementById(`ai-${broken.word}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    setBusy(true)
    await onSave(cards)
  }

  const help = (
    <InfoIcon label="Sobre: Completar com IA">
      O app escreve um pedido com as suas palavras. Você cola na IA que já usa, copia a resposta e traz de volta. {song
        ? 'Vão só as palavras que você escolheu: a letra da música nunca sai do seu aparelho.'
        : 'Vão só as palavras e a frase onde cada uma apareceu.'}<br />
      Testamos com {AI_TESTED}, mas não garantimos o resultado: as IAs mudam e erram. Confira cada card antes de guardar.
    </InfoIcon>
  )

  if (step === 'ask') {
    return (
      <section className="screen">
        <p><button type="button" className="link" onClick={() => (answer.cards.length ? setStep('check') : onBack())}>‹ Voltar</button></p>
        <h1>🧠 Completar com IA {help}</h1>
        <p className="muted">A IA que você já usa preenche {asking.length === 1 ? 'o card' : `os ${asking.length} cards`}: tradução, significado e frases.</p>
        {all.length > words.length && <p className="tip">São {words.length} palavras por pedido. As outras {all.length - words.length} ficam para o próximo.</p>}
        <ol className="ai-steps">
          <li className="card">
            <strong>Copie o pedido</strong>
            <p className="muted small-note">Ele já explica tudo para a IA, no seu nível de {COURSE.name} ({level}).</p>
            <button type="button" className={copied ? 'button' : 'primary'} onClick={() => void copy()}>
              {copied ? '✓ Copiado · copiar de novo' : `Copiar pedido (${plural(asking.length, 'palavra', 'palavras')})`}
            </button>
            {showRequest && (
              <>
                <p className="muted small-note">Não consegui copiar sozinho. Toque no texto, selecione tudo e copie.</p>
                <textarea readOnly rows={5} value={request} aria-label="Pedido para a IA" onFocus={(e) => e.target.select()} />
              </>
            )}
          </li>
          <li className="card">
            <strong>Cole na sua IA e copie a resposta</strong>
            <p className="muted small-note">Numa conversa nova. Espere ela terminar e copie a resposta inteira.</p>
          </li>
          <li className="card">
            <strong>Volte e cole a resposta aqui</strong>
            <p className="muted small-note">O app confere e mostra tudo antes de guardar.</p>
            <button type="button" className={copied ? 'primary' : 'button'} onClick={() => void paste()}>Colar resposta</button>
            {showPaste && (
              <>
                <p className="muted small-note">O aparelho não deixou colar sozinho. Segure o dedo no campo e escolha Colar.</p>
                <textarea rows={5} value={pasted} onChange={(e) => setPasted(e.target.value)} placeholder="Cole aqui a resposta da IA" aria-label="Resposta da IA" />
                <button type="button" className="button" disabled={!pasted.trim()} onClick={() => read(pasted)}>Ler a resposta ›</button>
              </>
            )}
            {error && <p className="warning" role="alert">{error}</p>}
          </li>
        </ol>
        <details className="muted small-note ai-files">
          <summary>Prefere usar arquivos?</summary>
          <div className="row">
            <button type="button" className="button small" onClick={() => { keep(); download(request, 'wordtrip-pedido-ia.txt', 'text/plain'); setCopied(true) }}>Baixar o pedido</button>
            <label className="button small">
              Carregar a resposta
              <input type="file" accept=".txt,.json,text/plain,application/json" hidden onChange={(e) => void readFile(e.target)} />
            </label>
          </div>
        </details>
      </section>
    )
  }

  return (
    <section className="screen">
      <p><button type="button" className="link" onClick={() => { if (draftSaved || mayLeave()) onBack() }}>‹ Voltar</button></p>
      <h1>Confira os cards {help}</h1>
      <p className="muted">A IA pode errar. Leia as traduções, desmarque o que não quiser e corrija no ✏️.{song && ' Quando houver dois significados, escolha o que combina com o verso.'}</p>
      {answer.problems.length > 0 && (
        <div className="card ai-problems">
          <strong>⚠️ {plural(answer.problems.length, 'palavra ficou', 'palavras ficaram')} de fora</strong>
          <ul>{answer.problems.map((p) => <li key={p.word}><strong>{p.word}</strong>: {p.reason}</li>)}</ul>
          <button type="button" className="button" onClick={askAgain}>Pedir de novo só {answer.problems.length === 1 ? 'esta' : `estas ${answer.problems.length}`}</button>
        </div>
      )}
      <div className="card">
        <h2>Cards da IA ({answer.cards.length})</h2>
        <ul className="entry-list">
          {answer.cards.map(({ word, meanings }) => {
            const sk = skeletonOf(word)
            const problems = skeletonProblems(sk)
            return (
              <li key={word} id={`ai-${word}`} className="trip-word">
                <div className="trip-word-line">
                  <label className="sense-option bare">
                    <input type="checkbox" checked={!off.has(word)} onChange={() => setOff((prev) => { const next = new Set(prev); if (!next.delete(word)) next.add(word); return next })} />
                    <span><strong>{sk.lemma}</strong> = {sk.translationPt}{meanings.length === 1 && <><br /><span className="muted small-note">{sk.definition}</span></>}</span>
                  </label>
                  <button type="button" className="button small" aria-expanded={open === word} aria-label={`Editar ${word}`} onClick={() => setOpen(open === word ? null : word)}>✏️</button>
                </div>
                {song && <p className="small-note">🎵 {sk.sentences[0]?.text}{sk.sentences[0]?.pt && <><br /><span className="muted">{sk.sentences[0].pt}</span></>}</p>}
                {meanings.length > 1 && (
                  <div className="ai-meanings" role="radiogroup" aria-label={`Significado de ${word}`}>
                    {meanings.map((m, i) => (
                      <label key={i} className="sense-option">
                        <input type="radio" name={`ai-${word}`} checked={(meaningAt[word] ?? 0) === i}
                          onChange={() => { setMeaningAt((prev) => ({ ...prev, [word]: i })); setEdited((prev) => Object.fromEntries(Object.entries(prev).filter(([w]) => w !== word))) }} />
                        <span><strong>{m.translation}</strong><br /><span className="muted small-note">{m.definition}</span></span>
                      </label>
                    ))}
                  </div>
                )}
                {open !== word && (
                  <div className="ai-sentences small-note">
                    {sk.sentences.slice(song ? 1 : 0).map((s, i) => <p key={i}>{s.text}{s.pt && <><br /><span className="muted">{s.pt}</span></>}</p>)}
                    {sk.synonym && <p className="muted">Sinônimo: {sk.synonym}{sk.synonymPt && ` (${sk.synonymPt})`}</p>}
                    {sk.antonym && <p className="muted">Antônimo: {sk.antonym}{sk.antonymPt && ` (${sk.antonymPt})`}</p>}
                  </div>
                )}
                {open === word && (
                  <>
                    <CardSkeleton key={`${word}-${meaningAt[word] ?? 0}`} value={sk} meanings={[]} lockFirst={song} onChange={(next) => setEdited((prev) => ({ ...prev, [word]: next }))} />
                    <button type="button" className="button" onClick={() => setOpen(null)}>▴ Recolher</button>
                  </>
                )}
                {problems.length > 0 && !off.has(word) && <p className="warning small-note">Falta: {problems.join(' ')}</p>}
              </li>
            )
          })}
        </ul>
      </div>
      {draftSaved && lastSaved?.at && <p className="muted small-note" role="status">📝 Rascunho salvo às {lastSaved.at}. Continue aqui ou volte outra hora pelo mesmo botão 🧠.</p>}
      <div className="radio-actions">
        <button type="button" className="button" disabled={busy || draftSaved} onClick={() => void saveDraft()}>{draftSaved ? '✓ Rascunho salvo' : '💾 Salvar rascunho'}</button>
        <button type="button" className="primary" disabled={busy || ticked.length === 0} onClick={() => void save()}>✔ Guardar {plural(ticked.length, 'card', 'cards')}</button>
      </div>
      {lastSaved && (
        <TwoStepButton label="🗑️ Descartar rascunho" question="Jogar fora a resposta da IA? As palavras continuam esperando, e você pode pedir de novo." yes="🗑️ Sim, descartar"
          onConfirm={() => void onDraft(undefined).then(onBack)} />
      )}
    </section>
  )
}
