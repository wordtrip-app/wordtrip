import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DECK_FILE_MAX_BYTES, decodeDeck } from '../deck/share.ts'

/** 📂 Carregar baralho recebido: picks a deck's file and opens it to be checked (nothing is saved yet). */
export default function LoadDeckButton() {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function pick(input: HTMLInputElement) {
    const file = input.files?.[0]
    input.value = '' // the same file can be picked again
    if (!file) return
    setError('')
    try {
      // A file this big is something else: don't even read it.
      const shared = decodeDeck(file.size > DECK_FILE_MAX_BYTES ? '' : await file.text())
      navigate('/diario/baralho/recebido', { state: { shared } })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Não deu para ler o arquivo. Tente de novo.')
    }
  }

  return (
    <div className="load-deck">
      <label className="button">
        📂 Carregar baralho recebido
        <input type="file" accept=".txt,text/plain" hidden onChange={(e) => void pick(e.target)} />
      </label>
      {error && <p className="warning" role="alert">{error}</p>}
      <details>
        <summary className="muted small-note">Um amigo mandou um baralho? Veja como carregar</summary>
        <ul className="muted small-note">
          <li><strong>Android:</strong> na conversa, toque no arquivo para baixar. Se ele não aparecer aqui, abra o arquivo, toque em ⋮ ou em compartilhar e salve no celular.</li>
          <li><strong>iPhone:</strong> toque no arquivo, depois em compartilhar e em Salvar em Arquivos.</li>
          <li>Volte aqui, toque em 📂 e escolha o arquivo que começa com “wordtrip-baralho”.</li>
        </ul>
      </details>
    </div>
  )
}
