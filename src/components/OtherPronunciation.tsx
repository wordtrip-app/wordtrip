import { englishIpa, englishParts } from '../content/es/english.ts'
import type { Sense } from '../content/types.ts'
import type { Accent } from '../db/db.ts'
import { COURSE, ONE_ACCENT } from '../language.ts'
import { speakEnglish } from '../study/speech.ts'
import AudioPair from './AudioPair.tsx'
import Flag from './Flag.tsx'

/**
 * The first lines of "Mais sobre a palavra": the word in the other accent (if the course has two) and, right below it on
 * the cards of the other courses, the word in English. Always in this order: 🔊 🐢, flag, word, IPA.
 */
export default function OtherPronunciation({ sense, accent }: { sense: Sense; accent: Accent }) {
  const ipa = accent === 'US' ? sense.ipaUS : sense.ipaUK
  const { english } = sense
  return (
    <>
      {ipa && !ONE_ACCENT && (
        <div className="ipa-row muted">
          <AudioPair text={sense.lemma} accent={accent} ipa={ipa} label="Ouvir a outra pronúncia" />
          <Flag country={COURSE.accents[accent].flag} />
          <span className="ipa">/{ipa}/</span>
        </div>
      )}
      {english && (
        <div className="ipa-row muted">
          <AudioPair label="Ouvir em inglês" say={(slow) => speakEnglish(englishParts(english).join(', '), slow)} />
          <Flag country="US" />
          <span><strong lang="en">{english}</strong> <span className="ipa">/{englishIpa(english)}/</span></span>
        </div>
      )}
    </>
  )
}
