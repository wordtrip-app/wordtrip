import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { db, type ExplorerEntry } from '../db/db.ts'
import { deckFileName, encodeDeck, sharedWords, sharedWordText } from '../deck/share.ts'
import { deckInvite } from '../share/cards.ts'
import { shareText } from '../share/shareText.ts'
import { shareTextFile } from '../share/shareTextFile.ts'

/** 📤 Compartilhar o baralho: shows what goes in the file, then sends an invite with the app's link and the file, by the phone's share sheet. */
export default function ShareDeckButton({ name, words }: { name: string; words: ExplorerEntry[] }) {
  const [open, setOpen] = useState(false)
  const [sign, setSign] = useState(true)
  const [note, setNote] = useState('')
  const [invited, setInvited] = useState(false)
  const me = useLiveQuery(async () => (await db.profile.get('me'))?.name.trim() ?? '')
  const shared = sharedWords(words).map(sharedWordText)
  const sentences = shared.flatMap((w) => w.sentences)

  async function send() {
    const file = encodeDeck(name, words, sign ? me : undefined)
    const result = await shareTextFile(deckFileName(name), file, deckInvite(name, shared.length))
    if (result === 'cancelled') return
    setOpen(false)
    setNote(result === 'downloaded' ? `O arquivo ${deckFileName(name)} foi baixado. Agora é só enviar para o seu amigo.` : '')
  }

  return (
    <>
      <button type="button" className="button" disabled={shared.length === 0} onClick={() => { setNote(''); setInvited(false); setOpen(true) }}>📤 Compartilhar o baralho</button>
      {note && <p className="tip">{note}</p>}
      {open && (
        <div className="sheet-backdrop" onClick={() => setOpen(false)}>
          <div className="sheet" role="dialog" aria-label={`Compartilhar ${name}`} onClick={(e) => e.stopPropagation()}>
            <button className="sheet-close icon" onClick={() => setOpen(false)} aria-label="Fechar">✕</button>
            <h2 className="share-deck-title">📤 Compartilhar “{name}”</h2>
            <p>O app cria um arquivo com o baralho. Seu amigo carrega no WordTrip dele, em qualquer ponto da viagem.</p>
            <p><strong>Vai:</strong> {shared.length} {shared.length === 1 ? 'palavra' : 'palavras'}, com frases, significados e traduções.</p>
            <p><strong>Não vai:</strong> seu progresso, suas âncoras, imagens e gravações, nem onde você achou cada palavra.</p>
            {sentences.length > 0 && (
              <div className="warning">
                As suas frases vão junto. Confira se alguma tem algo pessoal.
                <details className="share-deck-sentences">
                  <summary>Ver as frases</summary>
                  <ul>{sentences.map((s, i) => <li key={i}>{s.text.replace('____', s.answer)}{s.pt && <span className="muted"> · {s.pt}</span>}</li>)}</ul>
                </details>
              </div>
            )}
            {me && (
              <label className="sense-option bare">
                <input type="checkbox" checked={sign} onChange={(e) => setSign(e.target.checked)} />
                <span>Assinar com o meu nome <span className="muted">(“enviado por {me}”)</span></span>
              </label>
            )}
            {/* WhatsApp drops the text that goes with a file, so the invite is a message of its own. */}
            <p className="muted small-note">O WhatsApp não junta mensagem e arquivo. Mande os dois para a mesma pessoa, nesta ordem:</p>
            <button type="button" className={invited ? 'button' : 'primary'} onClick={() => void shareText(deckInvite(name, shared.length)).then(() => setInvited(true))}>1. 💬 Enviar a mensagem{invited && ' ✔'}</button>
            <button type="button" className={invited ? 'primary' : 'button'} disabled={me === undefined} onClick={() => void send()}>2. 📤 Enviar o arquivo</button>
          </div>
        </div>
      )}
    </>
  )
}
