import { ipaOf } from '../content/pronounce.ts'
import type { Sense } from '../content/types.ts'
import { synonymPt } from '../content/wordPt.ts'
import type { Accent } from '../db/db.ts'
import AudioPair from './AudioPair.tsx'

/** The synonyms and the antonym of a word, each with its audio, IPA and Portuguese. */
export default function RelatedWords({ sense, accent }: { sense: Sense; accent: Accent }) {
  if (sense.synonyms.length === 0 && !sense.antonym) return null
  const group = (title: string, words: string[]) => (
    <div className="related-group">
      <p className="related-title">{title}</p>
      {words.map((word) => {
        const ipa = ipaOf(word, accent)
        const pt = sense.relatedPt?.[word] ?? synonymPt(word, sense.pos)
        return (
          <div key={word} className="related-word">
            <AudioPair text={word} accent={accent} label={`Ouvir ${word}`} />
            <div>
              <strong>{word}</strong>
              {ipa && <span className="verb-form-ipa">/{ipa}/</span>}
              {pt && <span className="muted">{pt}</span>}
            </div>
          </div>
        )
      })}
    </div>
  )
  return (
    <div className="verb-forms">
      {sense.synonyms.length > 0 && group(sense.synonyms.length === 1 ? 'Sinônimo' : 'Sinônimos', sense.synonyms)}
      {sense.antonym && group('Antônimo', [sense.antonym])}
    </div>
  )
}
