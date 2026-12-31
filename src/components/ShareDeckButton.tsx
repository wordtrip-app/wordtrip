import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import { db, type ExplorerEntry } from '../db/db.ts'
import { deckFileName, encodeDeck, sharedWords, sharedWordText } from '../deck/share.ts'
import { deckSignSide, type DeckFamily } from '../deck/deckArt.ts'
import { useNewLook } from '../release.ts'
import { deckCard, deckInvite } from '../share/cards.ts'
import { renderCard, shareCard } from '../share/draw.ts'
import { shareText } from '../share/shareText.ts'
import { shareTextFile } from '../share/shareTextFile.ts'
import { deckArtPicture } from './pictures.ts'

/** 📤 Compartilhar o baralho: shows what goes in the file, then sends an invite (the deck's picture with a message and the app's link) and the file, by the phone's share sheet. */
export default function ShareDeckButton({ name, family, words }: { name: string; family: DeckFamily; words: ExplorerEntry[] }) {
  const [open, setOpen] = useState(false)
  const [sign, setSign] = useState(true)
  const [note, setNote] = useState('')
  const [invited, setInvited] = useState(false)
  const me = useLiveQuery(async () => (await db.profile.get('me'))?.name.trim() ?? '')
  const shared = sharedWords(words).map(sharedWordText)
  const lemmas = shared.map((w) => w.lemma)
  const newLook = useNewLook()
  const [picture, setPicture] = useState<{ blob: Blob | null; url: string } | null>(null)
  const card = () => deckCard(name, lemmas, newLook ? { kind: 'deck', cover: deckArtPicture(family, words.length), signSide: deckSignSide(family, words.length), name } : undefined)
  // Made as the sheet opens: a phone only shares right after the tap.
  const key = open ? JSON.stringify(card()) : ''
  useEffect(() => {
    if (!key) return
    let live = true
    let url = ''
    void renderCard(JSON.parse(key) as ReturnType<typeof deckCard>).then((blob) => {
      if (!live) return
      url = blob ? URL.createObjectURL(blob) : ''
      setPicture({ blob, url })
    })
    return () => { live = false; setPicture(null); if (url) URL.revokeObjectURL(url) }
  }, [key])
  const sentences = shared.flatMap((w) => w.sentences)

  async function invite() {
    const result = picture?.blob ? await shareCard(card(), picture.blob) : 'no picture'
    if (result === 'cancelled') return
    // Where a picture can't be shared (most computers) it was downloaded, and the message goes by itself.
    if (result !== 'shared') void shareText(deckInvite(name, shared.length))
    if (result === 'downloaded') setNote('A imagem do baralho foi baixada. Junte ela à mensagem.')
    setInvited(true)
  }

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
            {picture?.url && <img className="share-deck-picture" src={picture.url} alt={`Imagem do baralho ${name}`} />}
            {/* WhatsApp keeps the text that goes with a picture but drops the one that goes with a file, so the invite is a message of its own. */}
            <p className="muted small-note">O WhatsApp não junta mensagem e arquivo. Mande os dois para a mesma pessoa, nesta ordem:</p>
            <button type="button" className={invited ? 'button' : 'primary'} disabled={!picture} onClick={() => void invite()}>1. 💬 Enviar a mensagem com a imagem{invited && ' ✔'}</button>
            <button type="button" className={invited ? 'primary' : 'button'} disabled={me === undefined} onClick={() => void send()}>2. 📤 Enviar o arquivo</button>
          </div>
        </div>
      )}
    </>
  )
}
