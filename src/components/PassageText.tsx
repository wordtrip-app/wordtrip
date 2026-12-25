import type { Passage, PassageBlank } from '../content/types.ts'
import type { ReactNode, Ref } from 'react'
import { blankNumbers, blankOrder, passageVerses, ptWithBlanks, type PassagePiece } from '../study/passage.ts'
import { LANGUAGE } from '../language.ts'
import TappableText from './TappableText.tsx'

/**
 * The text of a Bible passage, one numbered verse per line, with its numbered blanks (✨ on the new
 * word) and, when asked, the translation under each verse. Before answering,
 * a blank shows what was typed or chosen (or `____`) and can be tapped to make it the active one.
 * After answering (`results`), a right blank is green; a wrong one shows the answer given in red
 * and the right word in green.
 */
export default function PassageText({ passage, values, active, onPick, results, hints, onWord, translation, hideVerses = false }: {
  passage: Passage
  values?: string[]
  active?: number
  onPick?: (blank: number) => void
  /** After answering: whether each blank was right. */
  results?: boolean[]
  /** Blanks whose first letter is shown (Dica). */
  hints?: boolean[]
  /** Makes every word of the text open in the dictionary. */
  onWord?: (word: string) => void
  /** The Portuguese under each verse: `open` leaves the answers out of it. */
  translation?: 'open' | 'full'
  /** No verse numbers (the exam, where they would tell the reference). */
  hideVerses?: boolean
}) {
  const numbers = blankNumbers(passage)
  // The real numbers of the verses, so the text reads like a Bible page.
  const verses = passageVerses(passage)
  const words = (text: string) => (onWord ? <TappableText text={text} onWord={onWord} /> : text)
  const show = (piece: PassagePiece, i: number) => {
    if ('text' in piece) return <span key={i}>{words(piece.text)}</span>
    const b = piece.blank
    const blank = passage.blanks[b]
    const mark = <sup className="gap-number">{numbers[b]}{blank.isNew ? ' ✨' : ''}</sup>
    if (results) {
      const given = values?.[b]?.trim()
      return results[b]
        ? <span key={i} className="gap gap-ok">{words(blank.answer)}</span>
        : <span key={i}><span className="gap gap-wrong">{given || '____'}</span> → <span className="gap gap-ok">{words(blank.answer)}</span></span>
    }
    const shown = values?.[b]?.trim() || (hints?.[b] ? blank.answer[0] + '_'.repeat(blank.answer.length - 1) : '____')
    return (
      <span key={i} role={onPick ? 'button' : undefined} tabIndex={onPick ? 0 : undefined}
        className={`gap ${active === b ? 'gap-active' : ''}`}
        onClick={() => onPick?.(b)} onKeyDown={(e) => e.key === 'Enter' && onPick?.(b)}>
        {shown}{mark}
      </span>
    )
  }
  return (
    <div className="passage-text">
      {verses.map((v) => (
        <div key={v.number} className={`passage-verse ${hideVerses ? 'no-number' : ''}`}>
          <p className="sentence" lang={LANGUAGE}>{!hideVerses && <sup className="verse-number">{v.number}</sup>}{v.pieces.map(show)}</p>
          {translation && <p className="pt-line" lang="pt-BR">{translation === 'open' ? ptWithBlanks(passage, v.pt) : v.pt}</p>}
        </div>
      ))}
    </div>
  )
}

/** What goes in a blank, above its input: the meaning in English, and in Portuguese when asked. */
function BlankMeaning({ blank, showPt = false, onWord }: { blank: PassageBlank; showPt?: boolean; onWord?: (word: string) => void }) {
  if (!blank.meaning) return null
  return (
    <span className="passage-meaning">
      {onWord ? <TappableText text={blank.meaning} onWord={onWord} /> : blank.meaning}
      {showPt && blank.meaningPt && <span className="pt-line">{blank.meaningPt}</span>}
    </span>
  )
}

/**
 * One blank at a time: a button per blank (with ✔ once filled) and, for the active one, its meaning
 * and the input. `children` takes the place of the input (the options of Alternativas).
 */
export function BlankFields({ passage, values, active, onActive, onType, inputRef, showPt, onWord, children }: {
  passage: Passage
  values: string[]
  active: number
  onActive: (blank: number) => void
  onType: (blank: number, value: string) => void
  inputRef: Ref<HTMLInputElement>
  showPt?: boolean
  onWord?: (word: string) => void
  children?: ReactNode
}) {
  const numbers = blankNumbers(passage)
  const order = blankOrder(passage)
  const blank = passage.blanks[active]
  return (
    <div className="passage-field">
      {order.length > 1 && (
        <div className="blank-tabs">
          {order.map((b) => (
            <button key={b} type="button" className={b === active ? 'on' : ''} aria-pressed={b === active} onClick={() => onActive(b)}>
              {numbers[b]} {passage.blanks[b].isNew ? '✨ palavra nova' : 'completar'}{values[b].trim() && ' ✔'}
            </button>
          ))}
        </div>
      )}
      <BlankMeaning blank={blank} showPt={showPt} onWord={onWord} />
      {children || (
        <input ref={inputRef} className="input-active" autoCapitalize="off" autoCorrect="off" spellCheck={false}
          value={values[active]} onChange={(e) => onType(active, e.target.value)}
          placeholder={`${numbers[active]} · ${blank.isNew ? 'palavra nova ✨' : 'completar o versículo'}`} aria-label={`Lacuna ${numbers[active]}`} />
      )}
    </div>
  )
}
