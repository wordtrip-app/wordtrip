import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// A browser voice engine under control: it records what it was asked to say and only makes a sound
// when the test says so.
interface Said { text: string; lang: string; voice?: SpeechSynthesisVoice; onstart?: () => void; onend?: () => void; onerror?: (e: { error: string }) => void }
const voice = (name: string, lang: string, localService: boolean) => ({ name, lang, localService }) as SpeechSynthesisVoice
const online = voice('Online Samantha', 'en-US', false)
const local = voice('Local', 'en-US', true)

let voices: SpeechSynthesisVoice[]
let said: Said[]
let listed: Set<() => void>

async function load() {
  vi.stubGlobal('SpeechSynthesisUtterance', class { text: string; lang = ''; constructor(text: string) { this.text = text } })
  vi.stubGlobal('window', {
    setTimeout: (f: () => void, ms: number) => setTimeout(f, ms),
    clearTimeout: (id: ReturnType<typeof setTimeout>) => clearTimeout(id),
    speechSynthesis: {
      speaking: false, pending: false,
      getVoices: () => voices, cancel: () => {}, speak: (u: Said) => said.push(u),
      addEventListener: (_: string, f: () => void) => listed.add(f), removeEventListener: (_: string, f: () => void) => listed.delete(f),
    },
  })
  return import('./speech.ts')
}

beforeEach(() => {
  vi.resetModules()
  vi.useFakeTimers()
  voices = [online, local]
  said = []
  listed = new Set()
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('speaking', () => {
  it('waits for the voices the first time', async () => {
    voices = []
    const { speak } = await load()
    speak('Hello there')
    expect(said).toEqual([])
    voices = [local]
    listed.forEach((f) => f())
    expect(said.map((u) => u.voice)).toEqual([local])
    vi.advanceTimersByTime(1000)
    expect(said).toHaveLength(1)
  })
  it('speaks anyway when the browser never lists them', async () => {
    voices = []
    const { speak } = await load()
    speak('Hello there')
    vi.advanceTimersByTime(1000)
    expect(said).toHaveLength(1)
  })
  it('tries once more, with a voice of the device, when nothing was heard', async () => {
    const { speak } = await load()
    speak('Hello there')
    vi.advanceTimersByTime(10_000)
    expect(said.map((u) => u.voice)).toEqual([online, local])
  })
  it('does not repeat what was heard, nor what the learner replaced', async () => {
    const { speak } = await load()
    speak('First')
    said[0].onstart!()
    vi.advanceTimersByTime(10_000)
    expect(said).toHaveLength(1)
    speak('Second')
    speak('Third')
    said[1].onerror!({ error: 'interrupted' })
    said[2].onstart!()
    vi.advanceTimersByTime(10_000)
    expect(said.map((u) => u.text)).toEqual(['First', 'Second', 'Third'])
  })
  it('retries right away on an error', async () => {
    const { speakWays } = await load()
    speakWays('one thousand, or a thousand')
    said[0].onerror!({ error: 'network' })
    expect(said.map((u) => u.text)).toEqual(['one thousand', 'or', 'a thousand', 'one thousand', 'or', 'a thousand'])
    vi.advanceTimersByTime(10_000)
    expect(said).toHaveLength(6)
  })
})

describe('a conversation', () => {
  const texts = () => said.map((u) => u.text)

  it('pauses and goes on from the line it was on', async () => {
    const { playTalk, pauseTalk, resumeTalk, talkState } = await load()
    playTalk(['One', 'Two', 'Three'])
    said[0].onstart!()
    said[1].onstart!()
    expect(talkState()).toBe('playing')
    pauseTalk()
    expect(talkState()).toBe('paused')
    vi.advanceTimersByTime(10_000)
    expect(said).toHaveLength(3)
    resumeTalk()
    expect(texts().slice(3)).toEqual(['Two', 'Three'])
    said[3].onstart!()
    said[4].onstart!()
    pauseTalk()
    resumeTalk()
    expect(texts().slice(5)).toEqual(['Three'])
    said[5].onend!()
    expect(talkState()).toBe('stopped')
  })
  it('stops for good, even before the first sound', async () => {
    voices = []
    const { playTalk, stopTalk, talkState } = await load()
    playTalk(['One', 'Two'])
    stopTalk()
    vi.advanceTimersByTime(10_000)
    expect(said).toEqual([])
    expect(talkState()).toBe('stopped')
  })
  it('gives way to any other sound', async () => {
    const { playTalk, speak, talkState } = await load()
    playTalk(['One', 'Two'])
    speak('Hello')
    expect(talkState()).toBe('stopped')
    said[0].onend?.()
    expect(texts()).toEqual(['One', 'Two', 'Hello'])
  })
})
