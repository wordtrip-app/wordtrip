import type { Passage } from '../content/types.ts'
import { blankNumbers, passagePieces } from '../study/passage.ts'

/**
 * The text of a Bible passage with its numbered blanks (✨ on the new word). Before answering,
 * a blank shows what was typed or chosen (or `____`) and can be tapped to make it the active one.
 * After answering (`results`), a right blank is green; a wrong one shows the answer given in red
 * and the right word in green.
 */
export default function PassageText({ passage, values, active, onPick, results, hints }: {
  passage: Passage
  values?: string[]
  active?: number
  onPick?: (blank: number) => void
  /** After answering: whether each blank was right. */
  results?: boolean[]
  /** Blanks whose first letter is shown (Dica). */
  hints?: boolean[]
}) {
  const numbers = blankNumbers(passage)
  return (
    <p className="sentence passage-text">
      {passagePieces(passage).map((piece, i) => {
        if ('text' in piece) return <span key={i}>{piece.text}</span>
        const b = piece.blank
        const blank = passage.blanks[b]
        const mark = <sup className="gap-number">{numbers[b]}{blank.isNew ? ' ✨' : ''}</sup>
        if (results) {
          const given = values?.[b]?.trim()
          return results[b]
            ? <span key={i} className="gap gap-ok">{blank.answer}</span>
            : <span key={i}><span className="gap gap-wrong">{given || '____'}</span> → <span className="gap gap-ok">{blank.answer}</span></span>
        }
        const shown = values?.[b]?.trim() || (hints?.[b] ? blank.answer[0] + '_'.repeat(blank.answer.length - 1) : '____')
        return (
          <span key={i} role={onPick ? 'button' : undefined} tabIndex={onPick ? 0 : undefined}
            className={`gap ${active === b ? 'gap-active' : ''}`}
            onClick={() => onPick?.(b)} onKeyDown={(e) => e.key === 'Enter' && onPick?.(b)}>
            {shown}{mark}
          </span>
        )
      })}
    </p>
  )
}
