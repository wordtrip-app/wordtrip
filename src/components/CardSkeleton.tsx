import { useMemo, useState } from 'react'
import type { PartOfSpeech, VerbForms } from '../content/types.ts'
import { ipaOf } from '../content/pronounce.ts'
import { translateUrl, wiktionaryUrl, type DictSense } from '../dictionary/dictionary.ts'
import { appSentences } from '../explorer/appSentences.ts'
import { gapOf, guessVerbForms, MAX_SENTENCES, sentenceWords, withMeaning, withPos, withSentence, type Skeleton, type SkeletonSentence } from '../explorer/skeleton.ts'
import { useAccent } from '../favorites/useAccent.ts'
import { byLanguage, COURSE, isEnglish } from '../language.ts'
import { canSpeak, secondIcon, secondLabel, speak } from '../study/speech.ts'
import CourseFormsTable from './CourseFormsTable.tsx'

const POS_OPTIONS: [PartOfSpeech, string][] = [
  ['noun', 'substantivo'],
  ['verb', 'verbo'],
  ['adjective', 'adjetivo'],
  ['adverb', 'advérbio'],
  ['expression', 'expressão'],
]

/** The article that shows the gender: l'école would hide it, so French asks with un and une. */
const GENDER_LABEL = byLanguage({ en: { m: '', f: '' }, es: { m: 'el (masculino)', f: 'la (feminino)' }, fr: { m: 'un (masculino)', f: 'une (feminino)' }, it: { m: 'un (masculino)', f: 'una (feminino)' } })

const FORM_ROWS: [keyof Omit<VerbForms, 'irregular'>, string][] = [
  ['thirdPerson', 'Presente (he/she)'],
  ['past', 'Passado'],
  ['pastParticiple', 'Particípio'],
  ['ing', 'Gerúndio'],
]

/**
 * "Esqueleto do card": the learner's card in the study card's layout (word, NA FRASE, SIGNIFICADO,
 * Mais sobre a palavra), with blanks to fill. What the app knows comes filled in.
 */
export default function CardSkeleton({ value, onChange, meanings, lockFirst }: {
  value: Skeleton
  onChange: (s: Skeleton) => void
  meanings: DictSense[]
  /** The first sentence can't change (a Rádio verse): only its translation. */
  lockFirst?: boolean
}) {
  const accent = useAccent()
  const [meaningAt, setMeaningAt] = useState(() => Math.max(0, meanings.findIndex((m) => m.definition === value.definition)))
  const set = (patch: Partial<Skeleton>) => onChange({ ...value, ...patch })
  const setSentence = (i: number, patch: Partial<SkeletonSentence>) =>
    set({ sentences: withSentence(value.sentences, i, patch) })
  const voice = canSpeak()
  const lemma = value.lemma.trim()
  const knownIpa = lemma ? ipaOf(lemma, accent) : undefined
  // Spanish and French spelling tells the sound: the app's IPA follows the word being typed.
  const ipa = !isEnglish ? (knownIpa ?? '') : value.ipa.trim().replace(/^\/|\/$/g, '')
  const say = (text: string, slow = false) => voice && text.trim() && speak(text, accent, slow)
  const audio = (text: string, label: string) => voice && (
    <span className="inline-audio">
      <button type="button" className="icon" onClick={() => say(text)} aria-label={`Ouvir ${label}`}>🔊</button>
      <button type="button" className="icon" onClick={() => say(text, true)} aria-label={`Ouvir ${label} ${secondLabel().toLowerCase()}`}>{secondIcon()}</button>
    </span>
  )

  function otherMeaning() {
    const next = (meaningAt + 1) % meanings.length
    setMeaningAt(next)
    onChange(withMeaning(value, meanings[next]))
  }

  // "↻ Frase do app": goes through the app's sentences with the word and then back to the one that was here.
  const fromApp = useMemo(() => appSentences(lemma), [lemma])
  const [first] = useState(value.sentences)
  function swapSentence(i: number) {
    const own = first[i]?.text.trim() && !fromApp.some((s) => s.text === first[i].text) ? [first[i]] : []
    const options: SkeletonSentence[] = [...own, ...fromApp]
    const at = options.findIndex((s) => s.text === value.sentences[i]?.text)
    setSentence(i, { tapped: undefined, fixed: undefined, ...options[(at + 1) % options.length] })
  }

  function setPos(pos: PartOfSpeech) {
    onChange(withPos(value, pos))
  }

  const sentenceBlock = (i: number) => {
    const sentence = value.sentences[i] ?? { text: '', pt: '' }
    const gap = gapOf(sentence, lemma)
    const words = sentenceWords(sentence.text.trim())
    const locked = lockFirst && i === 0
    const needsTap = !locked && !!sentence.text.trim() && !!lemma && !gap
    return (
      <div className="skeleton-sentence" key={i}>
        {!locked && <textarea className="skeleton-slot" rows={sentence.text.length > 70 ? 4 : 2} value={sentence.text} aria-label={`Frase ${i + 1}`}
          placeholder={i === 0 ? 'Uma frase com a palavra' : 'Outra frase (pode ser outro tempo verbal ou o plural)'}
          onChange={(e) => setSentence(i, { text: e.target.value, tapped: undefined, fixed: undefined })} />}
        {gap && (
          <p className="skeleton-preview">
            {gap.text.split('____')[0]}<u className="skeleton-gap">{gap.answer}</u>{gap.text.split('____')[1]}
            {audio(gap.text.replace('____', gap.answer), 'a frase')}
          </p>
        )}
        {(needsTap || (gap && sentence.tapped !== undefined)) && words.length > 0 && (
          <div className="skeleton-tap">
            <p className={needsTap ? 'warning' : 'muted small-note'}>Toque na palavra da frase que vira a lacuna:</p>
            <div className="chips">
              {words.map((w, j) => (
                <button type="button" key={j} className="chip" aria-pressed={sentence.tapped === j} onClick={() => setSentence(i, { tapped: j })}>{w.word}</button>
              ))}
            </div>
          </div>
        )}
        {gap && !locked && sentence.tapped === undefined && (
          <button type="button" className="link-button small-note" onClick={() => setSentence(i, { tapped: words.findIndex((w) => w.word === gap.answer) })}>↻ outra palavra na lacuna</button>
        )}
        {!locked && (fromApp.length > 0 || !!sentence.text) && (
          <p className="skeleton-links">
            {fromApp.length > 0 && <button type="button" className="link-button" onClick={() => swapSentence(i)}>↻ Frase do app</button>}
            {!!sentence.text && <button type="button" className="link-button" onClick={() => setSentence(i, { text: '', pt: '', tapped: undefined, fixed: undefined })}>✕ Limpar a frase</button>}
          </p>
        )}
        <textarea className="skeleton-slot" rows={2} value={sentence.pt} onChange={(e) => setSentence(i, { pt: e.target.value })}
          placeholder="Tradução da frase (opcional)" aria-label={`Tradução da frase ${i + 1}`} />
      </div>
    )
  }

  const extraCount = value.sentences.slice(1).filter((s) => s.text.trim()).length
  const forms = value.forms ?? guessVerbForms(lemma)

  return (
    <div className="card study card-skeleton capture">
      <div className="word-hero">
        <div className="skeleton-top">
          {audio(lemma, 'a palavra')}
          {/* Outside English the app works out the IPA by itself: there is nothing to write. */}
          {!isEnglish && ipa && <span className="ipa">/{ipa}/</span>}
        </div>
        <label className="radio-field">Palavra
          <input className="skeleton-slot skeleton-lemma" value={value.lemma} onChange={(e) => set({ lemma: e.target.value })}
            autoCapitalize="off" autoCorrect="off" spellCheck={false} />
        </label>
        {isEnglish && (
          <label className="radio-field">IPA <span className="muted">(opcional)</span>
            <input className="skeleton-slot" value={value.ipa} onChange={(e) => set({ ipa: e.target.value })}
              placeholder="ex.: liːv" autoCapitalize="off" spellCheck={false} />
          </label>
        )}
        <label className="radio-field">Tradução da palavra
          <input className="skeleton-slot" value={value.translationPt} onChange={(e) => set({ translationPt: e.target.value })} />
        </label>
      </div>

      <div className="study-block">
        <span className="block-label">Na frase</span>
        {sentenceBlock(0)}
        <details className="skeleton-more" open={extraCount > 0}>
          <summary>Mais {MAX_SENTENCES - 1} frases (opcional) <span className="muted topic-summary">{extraCount} de {MAX_SENTENCES - 1}</span></summary>
          {Array.from({ length: MAX_SENTENCES - 1 }, (_, k) => sentenceBlock(k + 1))}
        </details>
      </div>

      <div className="study-block">
        <span className="block-label">Significado</span>
        <textarea className={`skeleton-slot ${value.definition.trim() ? '' : 'radio-missing'}`} rows={2} value={value.definition}
          onChange={(e) => set({ definition: e.target.value })} aria-label={`Significado em ${COURSE.name}`}
          placeholder={`Significado em ${COURSE.name} (obrigatório)`} />
        <p className="skeleton-links">
          {meanings.length > 1 && <button type="button" className="link-button" onClick={otherMeaning}>↻ outro sentido</button>}
          <a href={wiktionaryUrl(lemma)} target="_blank" rel="noreferrer">🔎 Wiktionary ↗</a>
          <a href={translateUrl(lemma)} target="_blank" rel="noreferrer">🌐 Google Tradutor ↗</a>
        </p>
        <textarea className="skeleton-slot" rows={2} value={value.meaningPt} onChange={(e) => set({ meaningPt: e.target.value })}
          placeholder="Tradução do significado (opcional)" aria-label="Tradução do significado" />
      </div>

      <details className="more-word skeleton-more">
        <summary>Mais sobre a palavra (opcional)</summary>
        <div className="chips radio-presets">
          {POS_OPTIONS.map(([pos, label]) => (
            <button type="button" key={pos} className="chip" aria-pressed={value.pos === pos} onClick={() => setPos(pos)}>{label}</button>
          ))}
        </div>
        {!isEnglish && value.pos === 'noun' && (
          <div className="chips radio-presets">
            {(['m', 'f'] as const).map((gender) => (
              <button type="button" key={gender} className="chip" aria-pressed={value.gender === gender} onClick={() => set({ gender })}>{GENDER_LABEL[gender]}</button>
            ))}
          </div>
        )}
        {!isEnglish && <CourseFormsTable sense={{ lemma, pos: value.pos, gender: value.gender, ipaUS: ipa }} accent={accent} />}
        {isEnglish && value.pos === 'verb' && (
          <>
            <div className="chips radio-presets">
              <button type="button" className="chip" aria-pressed={!forms.irregular} onClick={() => set({ forms: guessVerbForms(lemma, true) })}>regular</button>
              <button type="button" className="chip" aria-pressed={forms.irregular} onClick={() => set({ forms: { ...forms, irregular: true } })}>irregular</button>
            </div>
            <dl className="skeleton-forms">
              {FORM_ROWS.map(([key, label]) => (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd>
                    <input className="skeleton-slot" value={forms[key]} aria-label={label}
                      onChange={(e) => set({ forms: { ...forms, [key]: e.target.value } })} autoCapitalize="off" spellCheck={false} />
                    {audio(forms[key], label.toLowerCase())}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="muted small-note">{forms.irregular ? 'Confira as formas: o app sugere as que conhece.' : 'Verbo regular: o app gera as formas sozinho.'}</p>
          </>
        )}
        <div className="skeleton-related">
          <span className="muted">Sinônimo</span>
          <input className="skeleton-slot" value={value.synonym} onChange={(e) => set({ synonym: e.target.value })} aria-label="Sinônimo" autoCapitalize="off" />
          <input className="skeleton-slot" value={value.synonymPt} onChange={(e) => set({ synonymPt: e.target.value })} aria-label="Tradução do sinônimo" placeholder="em português" />
        </div>
        <div className="skeleton-related">
          <span className="muted">Antônimo</span>
          <input className="skeleton-slot" value={value.antonym} onChange={(e) => set({ antonym: e.target.value })} aria-label="Antônimo" autoCapitalize="off" />
          <input className="skeleton-slot" value={value.antonymPt} onChange={(e) => set({ antonymPt: e.target.value })} aria-label="Tradução do antônimo" placeholder="em português" />
        </div>
        <p className="muted small-note">O sinônimo vem do dicionário quando ele conhece; dá para trocar ou apagar.</p>
      </details>
    </div>
  )
}
