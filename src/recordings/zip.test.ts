import { describe, expect, it } from 'vitest'
import { buildZip, crc32, readZip } from './zip.ts'
import { audioExtension, recordingFileName } from './export.ts'
import type { Recording } from '../db/db.ts'

describe('zip', () => {
  it('computes the standard CRC-32', () => {
    expect(crc32(new TextEncoder().encode('123456789'))).toBe(0xcbf43926)
  })

  it('writes a zip with local headers, central directory and end record', () => {
    const data = new TextEncoder().encode('hello')
    const zip = buildZip([{ name: 'a.txt', data, date: new Date(2026, 11, 2) }, { name: 'b.txt', data }])
    const view = new DataView(zip.buffer)
    expect(view.getUint32(0, true)).toBe(0x04034b50)
    const end = zip.length - 22
    expect(view.getUint32(end, true)).toBe(0x06054b50)
    expect(view.getUint16(end + 10, true)).toBe(2)
    const centralStart = view.getUint32(end + 16, true)
    expect(view.getUint32(centralStart, true)).toBe(0x02014b50)
    expect(zip.length).toBe(2 * (30 + 5 + 5) + 2 * (46 + 5) + 22)
  })

  it('reads its own files back, and skips folders, hidden files and damaged entries', async () => {
    const when = new Date(2026, 11, 2, 14, 35, 8)
    const data = new TextEncoder().encode('hello')
    const zip = buildZip([{ name: 'fotos/a.txt', data, date: when }, { name: 'fotos/', data: new Uint8Array() }, { name: '__MACOSX/fotos/._a.txt', data }, { name: 'bad.txt', data }])
    const text = new TextDecoder('latin1').decode(zip)
    zip[text.indexOf('bad.txt') + 7] ^= 0xff
    const entries = await readZip(zip)
    expect(+entries[0].date!).toBe(+when)
    expect(entries.map((e) => e.name)).toEqual(['fotos/a.txt'])
    expect(entries[0].data).toEqual(data)
  })

  it('reads a file zipped again with compression', async () => {
    const data = new TextEncoder().encode('hello '.repeat(50))
    const stream = new Blob([data]).stream().pipeThrough(new CompressionStream('deflate-raw'))
    const packed = new Uint8Array(await new Response(stream).arrayBuffer())
    const zip = buildZip([{ name: 'a.txt', data: packed }])
    const view = new DataView(zip.buffer)
    const central = view.getUint32(zip.length - 22 + 16, true)
    view.setUint16(central + 10, 8, true)
    view.setUint32(central + 16, crc32(data), true)
    view.setUint32(central + 24, data.length, true)
    expect((await readZip(zip))[0].data).toEqual(data)
  })

  it('refuses what is not a zip', async () => {
    await expect(readZip(new TextEncoder().encode('not a zip, just some text here'))).rejects.toThrow()
    await expect(readZip(new Uint8Array())).rejects.toThrow()
  })
})

describe('recording names', () => {
  it('names files by word, slot and day', () => {
    const r = { id: 'x', senseId: 'x', slot: 'first', audio: new Blob([], { type: 'audio/webm;codecs=opus' }), at: new Date(2026, 11, 2) } as Recording
    expect(recordingFileName({ ...r, senseId: 'en:phr:good-morning' }, 'Good morning!')).toBe('good-morning-primeira-2026-12-02__en_phr_good-morning.webm')
    expect(audioExtension('audio/mp4')).toBe('m4a')
  })
})
