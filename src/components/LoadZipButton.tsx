import { useState } from 'react'
import type { ImportResult } from '../cardFiles.ts'

/** "Carregar um .zip" of recordings or pictures; `onLoad` gets the message with what happened. */
export default function LoadZipButton({ load, onLoad, messageOf }: {
  load: (file: Blob) => Promise<ImportResult>
  onLoad: (message: string | null) => void
  messageOf: (result: ImportResult) => string
}) {
  const [loading, setLoading] = useState(false)

  async function pick(input: HTMLInputElement) {
    const file = input.files?.[0]
    // Cleared so that choosing the same file again also counts.
    input.value = ''
    if (!file) return
    onLoad(null)
    setLoading(true)
    try {
      onLoad(messageOf(await load(file)))
    } catch {
      onLoad('Não deu para abrir o arquivo. Escolha o .zip que o app salvou.')
    }
    setLoading(false)
  }

  return (
    <label className="button">{loading ? 'Carregando…' : 'Carregar um .zip'}
      <input type="file" accept=".zip,application/zip,application/x-zip-compressed" hidden disabled={loading} onChange={(e) => void pick(e.target)} />
    </label>
  )
}
