import type { Sense } from '../content/types.ts'
import type { Accent } from '../db/db.ts'
import AudioPair from './AudioPair.tsx'
import BodyshopBrush from './BodyshopBrush.tsx'
import CardPictureThumb from './CardPictureThumb.tsx'
import FavoriteStar from './FavoriteStar.tsx'
import { OneLine } from './OneLine.tsx'
import StruggleFlag from './StruggleFlag.tsx'

/**
 * The word's block on an answered card: a strip with every icon, always in the same place, and
 * below it the word, its IPA and its translation, each shrinking to fit one line.
 */
export default function WordHero({ sense, accent, onWord, marks = true, inStudy }: {
  sense: Sense
  accent: Accent
  /** Opens the Dictionary on the word (not for whole phrases). */
  onWord?: (word: string) => void
  /** 🚨 and 🖌️, only for words with a study card. */
  marks?: boolean
  inStudy?: boolean
}) {
  const ipa = accent === 'US' ? sense.ipaUS : sense.ipaUK
  return (
    <div className="word-hero">
      <div className="word-hero-icons">
        <AudioPair text={sense.lemma} accent={accent} ipa={ipa} label="Ouvir a palavra" />
        <span className="word-hero-marks">
          <FavoriteStar senseId={sense.id} />
          {marks && <StruggleFlag senseId={sense.id} />}
          {marks && <BodyshopBrush senseId={sense.id} inStudy={inStudy} />}
        </span>
      </div>
      <div className="word-hero-body">
        <div className="word-hero-texts">
          <OneLine className="word-hero-fit" wrap>
            {onWord
              ? <strong className="lemma tappable" role="button" tabIndex={0} onClick={() => onWord(sense.lemma)} onKeyDown={(e) => e.key === 'Enter' && onWord(sense.lemma)} title="Ver no dicionário">{sense.lemma}</strong>
              : <strong className="lemma">{sense.lemma}</strong>}
          </OneLine>
          {ipa && <OneLine className="word-hero-fit" wrap><span className="ipa">/{ipa}/</span></OneLine>}
          <OneLine className="word-hero-fit" wrap>
            {sense.translationPt
              ? <span className="word-hero-pt">{sense.translationPt}</span>
              : <span className="muted">sem tradução ainda (dá para adicionar no Diário)</span>}
          </OneLine>
        </div>
        <CardPictureThumb senseId={sense.id} />
      </div>
    </div>
  )
}
