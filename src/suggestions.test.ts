import { describe, expect, it } from 'vitest'
import { correctionFormUrl } from './suggestions.ts'

describe('correctionFormUrl', () => {
  it('pre-fills the kind of report and the correction text', () => {
    const url = new URL(correctionFormUrl('🖌️ Funilaria: leave\nTradução: "a" → "b"'))
    expect(url.searchParams.get('entry.441210597')).toBe('Conteúdo (palavra, tradução ou áudio errado)')
    expect(url.searchParams.get('entry.170433766')).toBe('🖌️ Funilaria: leave\nTradução: "a" → "b"')
    expect(url.searchParams.get('usp')).toBe('pp_url')
  })
})
