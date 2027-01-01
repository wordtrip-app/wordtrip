import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link, useNavigate } from 'react-router-dom'
import { draftCards, type AiDraft } from '../aicards/aicards.ts'
import { completeInbox, saveInboxDraft } from '../aicards/store.ts'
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
  const draft = useLiveQuery(async () => ({ saved: (await db.settings.get('app'))?.aiDraft as AiDraft | undefined }))
  if (!inbox || !draft || dictionary.status === 'checking') return <section className="screen"><p className="muted">Carregando…</p></section>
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
  return <Waiting inbox={inbox} dict={dictionary.dict} draft={draft.saved} />
}

/** The word to study: "wandered" → wander. */
function lemmaOf(entry: ExplorerEntry, dict: Dictionary): string {
  const word = entry.word.trim()
  if (word.includes(' ')) return word
  return pickLemma(word.toLowerCase(), dict.resolve(word.toLowerCase())) ?? (normalizeWord(word) || word)
}

function Waiting({ inbox, dict, draft }: { inbox: ExplorerEntry[]; dict: Dictionary; draft?: AiDraft }) {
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
  const [words] = useState(() => [...byWord].map(([word, e]) => ({ word, sentence: e.sentence })))
  // Every word of the draft was completed by hand or deleted: there is nothing left to continue.
  const over = !!draft && !draftCards(draft, words)
  useEffect(() => { if (over) void saveInboxDraft(undefined) }, [over])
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
      words={words}
      draft={draft}
      onDraft={saveInboxDraft}
      baseOf={(word) => newSkeleton(word, byWord.get(word)?.sentence ?? '', [], accent)}
      onSave={async (cards) => {
        await completeInbox(cards.map(({ word, skeleton }) => ({ entry: byWord.get(word)!, skeleton })))
        await saveInboxDraft(undefined)
        navigate('/diario', { replace: true })
      }}
      onBack={() => navigate('/diario')}
    />
  )
}
