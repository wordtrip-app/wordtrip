import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AudioPair from '../components/AudioPair.tsx'
import RelatedWords from '../components/RelatedWords.tsx'
import WordHero from '../components/WordHero.tsx'
import Flag from '../components/Flag.tsx'
import { ToneBadge } from '../components/LightBadge.tsx'
import TappableText from '../components/TappableText.tsx'
import VerbFormsTable from '../components/VerbFormsTable.tsx'
import WordFormsTable from '../components/WordFormsTable.tsx'
import WordPopup from '../components/WordPopup.tsx'
import type { Accent } from '../db/db.ts'
import { COURSE } from '../language.ts'
import { db } from '../db/db.ts'
import { allExtraWords, extraGroup } from '../favorites/extraWords.ts'
import { useAccent } from '../favorites/useAccent.ts'
import { senseMap } from '../study/session.ts'

// A word's card to look at, outside a session (opened from ⭐ Favoritos): the word with both
// pronunciations, the translation, every sentence of the card and the meaning. Nothing here is
// scored and the review schedule doesn't change. Tapping the word opens the Dictionary.

export default function CardView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const accent = useAccent()
  const [lookup, setLookup] = useState<string | null>(null)
  const senseId = id ? decodeURIComponent(id) : ''
  const data = useLiveQuery(async () => {
    const sense = (await senseMap()).get(senseId) ?? allExtraWords().find((s) => s.id === senseId)
    const card = await db.cards.get(`${senseId}#meaning`)
    return { sense, card }
  }, [senseId])
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const { sense, card } = data
  const back = <button className="button" onClick={() => navigate(-1)}>Voltar</button>
  if (!sense) return <section className="screen"><div className="card"><p>Card não encontrado.</p>{back}</div></section>

  const other: Accent = accent === 'US' ? 'UK' : 'US'
  const ipa = (a: Accent) => (a === 'US' ? sense.ipaUS : sense.ipaUK)
  const trail = extraGroup(sense.id)

  return (
    <section className="screen">
      {lookup && <WordPopup word={lookup} onClose={() => setLookup(null)} />}
      <div className="card study study-answered">
        <div className="study-meta">
          {trail && <span className="badge">{trail}</span>}
          {card && <ToneBadge fsrs={card.fsrs} comesBack />}
        </div>
        <WordHero sense={sense} accent={accent} onWord={setLookup} marks={!!card} />
        {ipa(other) && (
          <div className="ipa-row muted">
            <Flag country={COURSE.accents[other].flag} />
            <span className="ipa">/{ipa(other)}/</span>
            <AudioPair text={sense.lemma} accent={other} ipa={ipa(other)} label="Ouvir a outra pronúncia" />
          </div>
        )}
        {sense.examples.length > 0 && (
          <div className="study-block">
            <span className="block-label">{sense.examples.length === 1 ? 'Na frase' : 'Nas frases'}</span>
            {sense.examples.map((ex, i) => {
              const full = ex.text.replace('____', ex.answer)
              const [before, after] = ex.text.split('____')
              return (
                <div key={i} className="card-view-example">
                  <p className="sentence">
                    <AudioPair text={full} accent={accent} label="Ouvir a frase" />
                    <TappableText text={before} onWord={setLookup} />
                    <span className="gap gap-ok">{ex.answer}</span>
                    <TappableText text={after ?? ''} onWord={setLookup} />
                  </p>
                  {ex.pt && <p className="pt-line">{ex.pt}</p>}
                </div>
              )
            })}
          </div>
        )}
        {sense.definition && (
          <div className="study-block">
            <span className="block-label">Significado <AudioPair text={sense.definition} accent={accent} label="Ouvir o significado" /></span>
            <p className="definition-after"><TappableText text={sense.definition} onWord={setLookup} /></p>
            {sense.definitionPt && <p className="pt-line">{sense.definitionPt}</p>}
          </div>
        )}
        {sense.note && <p className="muted">💬 {sense.note}</p>}
        {sense.forms && <VerbFormsTable lemma={sense.lemma} forms={sense.forms} accent={accent} />}
        <WordFormsTable sense={sense} accent={accent} />
        <RelatedWords sense={sense} accent={accent} />
        <p className="muted">Só para consultar: abrir o card aqui não muda as revisões. Toque na palavra para ver o dicionário.</p>
        {back}
      </div>
    </section>
  )
}
