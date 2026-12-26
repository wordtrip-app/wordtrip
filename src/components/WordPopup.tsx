import { useEffect, useState } from 'react'
import { HAS_DOWNLOAD, translateUrl, wiktionaryUrl } from '../dictionary/dictionary.ts'
import { isEnglish } from '../language.ts'
import { normalizeWord } from '../dictionary/lemmatize.ts'
import { useDictionary } from '../dictionary/useDictionary.ts'
import DictionaryDownload from './DictionaryDownload.tsx'
import WordEntry, { type JournalContext } from './WordEntry.tsx'

/** Bottom sheet with the dictionary entry of a tapped word; `context` goes to the Diário with the word. */
export default function WordPopup({ word, onClose, context }: { word: string; onClose: () => void; context?: JournalContext }) {
  const { dict, status, download } = useDictionary()
  const [lemma, setLemma] = useState<string | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const bases = dict?.resolve(word) ?? []
  const shown = lemma ?? bases[0]

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" role="dialog" aria-label={`Dicionário: ${word}`} onClick={(e) => e.stopPropagation()}>
        <button className="sheet-close icon" onClick={onClose} aria-label="Fechar">✕</button>
        {!dict && <DictionaryDownload status={status} onDownload={download} />}
        {dict && bases.length > 1 && (
          <div className="sheet-choices">
            {bases.map((b) => (
              <button key={b} className={b === shown ? 'active' : ''} onClick={() => setLemma(b)}>{b}</button>
            ))}
          </div>
        )}
        {dict && shown && (
          <>
            {normalizeWord(word) !== shown && <p className="muted">{normalizeWord(word)} → {shown}</p>}
            <WordEntry dict={dict} lemma={shown} compact context={context} />
          </>
        )}
        {dict && !shown && isEnglish && <p className="muted">"{word}" não está no dicionário offline.</p>}
        {dict && !shown && !isEnglish && (
          <>
            <h2 className="lemma">{word}</h2>
            {!HAS_DOWNLOAD
              ? <p className="muted">Esta palavra ainda não é um card do curso. Dá para ver fora do app:</p>
              : status === 'ready'
              ? <p className="muted">Esta palavra não está no dicionário offline. Dá para ver fora do app:</p>
              : <><p className="muted">Esta palavra não é um card do curso.</p><DictionaryDownload status={status} onDownload={download} /></>}
            <p className="dict-links">
              <a href={translateUrl(word)} target="_blank" rel="noreferrer">Google Tradutor ↗</a>
              <a href={wiktionaryUrl(word)} target="_blank" rel="noreferrer">Wiktionary (online) ↗</a>
            </p>
          </>
        )}
      </div>
    </div>
  )
}
