import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link, useNavigate } from 'react-router-dom'
import { completeInbox } from '../aicards/store.ts'
import AiCards from '../components/AiCards.tsx'
import DictionaryDownload from '../components/DictionaryDownload.tsx'
import { getRouteSensesByLemma } from '../content/index.ts'
import { db, type ExplorerEntry } from '../db/db.ts'
import { pickLemma } from '../detour/analyze.ts'
import type { Dictionary } from '../dictionary/dictionary.ts'
import { normalizeWord } from '../dictionary/lemmatize.ts'
import { useDictionary } from '../dictionary/useDictionary.ts'
import { newSkeleton } from '../explorer/skeleton.ts'
import { useAccent } from '../favorites/useAccent.ts'

/** 🧠 Completar com IA for the words waiting in 📥 Completar palavras (/diario/ia). */
export default function JournalAi() {
  const dictionary = useDictionary()
  const inbox = useLiveQuery(() => db.explorer.where('status').equals('inbox').sortBy('createdAt'))
  if (!inbox || dictionary.status === 'checking') return <section className="screen"><p className="muted">Carregando…</p></section>
  if (!dictionary.dict || dictionary.status !== 'ready') {
    return (
      <section className="screen">
        <p><Link to="/diario">‹ Diário</Link></p>
        <h1>🧠 Completar com IA</h1>
        <div className="card">
          <p>Para achar a forma básica de cada palavra (went → go), o app usa o dicionário offline.</p>
          <DictionaryDownload status={dictionary.status} onDownload={dictionary.download} />
        </div>
      </section>
    )
  }
  return <Waiting inbox={inbox} dict={dictionary.dict} />
}

/** The word to study: "wandered" → wander. */
function lemmaOf(entry: ExplorerEntry, dict: Dictionary): string {
  const word = entry.word.trim()
  if (word.includes(' ')) return word
  return pickLemma(word.toLowerCase(), dict.resolve(word.toLowerCase())) ?? (normalizeWord(word) || word)
}

function Waiting({ inbox, dict }: { inbox: ExplorerEntry[]; dict: Dictionary }) {
  const navigate = useNavigate()
  const accent = useAccent()
  // Worked out once: saving empties the inbox, and the list must not change under the learner's finger.
  const [byWord] = useState(() => {
    const map = new Map<string, ExplorerEntry>()
    for (const entry of inbox) {
      const lemma = lemmaOf(entry, dict)
      // A card already started by hand stays the learner's, and a word of the route has its card.
      if (!entry.draft && !getRouteSensesByLemma(lemma).length && !map.has(lemma)) map.set(lemma, entry)
    }
    return map
  })
  if (byWord.size === 0) {
    return (
      <section className="screen">
        <h1>🧠 Completar com IA</h1>
        <p>Nenhuma palavra para a IA agora. As que já estão na rota e as que têm rascunho você completa em 📥 Completar palavras.</p>
        <Link className="button" to="/diario">Voltar ao Diário</Link>
      </section>
    )
  }
  return (
    <AiCards
      words={[...byWord].map(([word, e]) => ({ word, sentence: e.sentence }))}
      baseOf={(word) => newSkeleton(word, byWord.get(word)?.sentence ?? '', [], accent)}
      onSave={async (cards) => {
        await completeInbox(cards.map(({ word, skeleton }) => ({ entry: byWord.get(word)!, skeleton })))
        navigate('/diario', { replace: true })
      }}
      onBack={() => navigate('/diario')}
    />
  )
}
