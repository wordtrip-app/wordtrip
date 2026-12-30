import { FOCUS_ANSWER } from '../components/answerFocus.ts'
import { useBlankGuard } from '../components/useBlankGuard.tsx'
import { scrollToReveal } from '../components/scrollToReveal.ts'
import MoreText from '../components/MoreText.tsx'
import { InfoIcon } from '../components/Info.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { useActiveTime } from '../study/activeTime.ts'
import { markExerciseDone, recordPractice } from '../study/practice.ts'
import { SUGGESTED_ANCHORS } from '../content/en/anchorsA1.ts'
import { BRITISH_ANCHORS } from '../content/en/uk/anchors.ts'
import { SPANISH_ANCHORS } from '../content/es/anchorsA1.ts'
import { FRENCH_ANCHORS } from '../content/fr/anchorsA1.ts'
import { ITALIAN_ANCHORS } from '../content/it/anchorsA1.ts'
import { makeGap } from '../explorer/explorer.ts'
import { byTrip, byLanguage, COURSE, isEnglish } from '../language.ts'
import CardPictureField from '../components/CardPictureField.tsx'
import Flag from '../components/Flag.tsx'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { playCorrect, playWrong } from '../audio/effects.ts'
import { variants } from '../grammar/exercises.ts'
import { getSense } from '../content/index.ts'
import type { Sense } from '../content/types.ts'
import { db, getSettings, type Accent } from '../db/db.ts'
import { checkAnswer } from '../study/answer.ts'
import { canSpeak, speak, secondIcon, secondLabel } from '../study/speech.ts'
import { usesWord, workshopQueue, WORKSHOP_SIZE, type WorkshopWord } from '../workshop/workshop.ts'
import { RivalBanner } from './Rival.tsx'
import GrammarBoosts from '../components/GrammarBoosts.tsx'
import { clearStruggles } from '../workshop/struggles.ts'
import MotorhomeIcon from '../components/MotorhomeIcon.tsx'

// "Oficina" 🔧: reinforcement for the words the learner really struggles with (workshop.ts). Each word goes through
// four stations, each a different memory technique:
//   1. Âncora: write a memory hook linking the sound to something in Portuguese (keyword method).
//   2. Produção: see the Portuguese and write the English word (active recall, the hard direction).
//   3. Ditado: hear the sentence and write the missing word (sound ↔ spelling).
//   4. Sua frase: write an own sentence with the word (elaboration: personal meaning sticks).

const STATIONS = [
  { icon: '⚓', title: 'Âncora' },
  { icon: '✍️', title: 'Produção' },
  { icon: '🎧', title: 'Ditado' },
  { icon: '💬', title: 'Sua frase' },
] as const

export default function Workshop() {
  // Practice time counts for the day's streak (10 minutes make the day).
  useActiveTime(true)
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  const [words, setWords] = useState<Sense[] | null>(null)
  const [returned, setReturned] = useState<Set<string>>(new Set())
  const [marked, setMarked] = useState<Set<string>>(new Set())
  const [index, setIndex] = useState(0)
  const [station, setStation] = useState(0)
  const [produced, setProduced] = useState<string[]>([])
  const sessionId = useRef<number | undefined>(undefined)

  useEffect(() => {
    void getSettings().then((s) => {
      setAccent(s.accent)
      setSoundEffects(s.soundEffects)
    })
    void (async () => {
      const [cards, reviews, workshops, marks] = await Promise.all([db.cards.toArray(), db.reviews.toArray(), db.workshops.toArray(), db.struggles.toArray()])
      const queue: WorkshopWord[] = workshopQueue(cards, reviews, new Date(), WORKSHOP_SIZE, workshops, marks)
      setReturned(new Set(queue.filter((w) => w.returned).map((w) => w.senseId)))
      setMarked(new Set(queue.filter((w) => w.marked).map((w) => w.senseId)))
      setWords(queue.map((w) => getSense(w.senseId)).filter((s): s is Sense => !!s && s.kind !== 'dialogue'))
    })()
  }, [])

  const word = words?.[index]

  const feedback = (ok: boolean) => {
    void recordPractice('workshop')
    if (!soundEffects) return
    if (ok) playCorrect()
    else playWrong()
  }

  function next() {
    if (station < STATIONS.length - 1) setStation((s) => s + 1)
    else {
      // The session is saved after each finished word: a finished word is repaired (it leaves the
      // queue), it feeds Zé Ferrugem's bank, and the date says when to suggest the next session.
      if (words) {
        const done = { at: new Date(), senseIds: words.slice(0, index + 1).map((w) => w.id), produced }
        void (sessionId.current === undefined
          ? db.workshops.add(done).then((id) => { sessionId.current = id })
          : db.workshops.update(sessionId.current, done))
        // A repaired word loses its 🚨.
        void clearStruggles([words[index].id])
        if (index === words.length - 1) void markExerciseDone()
      }
      setStation(0)
      setIndex((i) => i + 1)
    }
  }

  if (words === null) return <section className="screen"><p className="muted">Carregando…</p></section>

  if (words.length === 0) {
    return (
      <section className="screen">
        <h1 className="page-title">🔧 Oficina <InfoIcon>Conserta até 10 palavras que travam de verdade (as que você marca com 🚨, erra em 3 dias diferentes em 30 dias ou esquece 2 vezes em 60), passando cada uma por 4 estações: ⚓ âncora, ✍️ produção, 🎧 ditado e 💬 uma frase sua. Com 10 consertadas, aparece o 🧰 Zé Ferrugem para um desafio com elas.</InfoIcon></h1>
      <RivalBanner />
        <GrammarBoosts />
        <div className="card">
          <h2>Nada para consertar 🎉</h2>
          <MoreText className="">A Oficina conserta as palavras que travam de verdade: as que você erra em 3 dias diferentes (em 30 dias), as que esquece 2 vezes depois de saber (em 60 dias) e as que você marca com 🚨 no card. Um erro solto não traz a palavra: as revisões já cuidam dela.</MoreText>
          <AnchorsLink />
          <Link className="button primary" to="/">Voltar</Link>
        </div>
      </section>
    )
  }

  if (!word) {
    return (
      <section className="screen">
        <h1 className="page-title">🔧 Oficina <InfoIcon>Conserta até 10 palavras que travam de verdade (as que você marca com 🚨, erra em 3 dias diferentes em 30 dias ou esquece 2 vezes em 60), passando cada uma por 4 estações: ⚓ âncora, ✍️ produção, 🎧 ditado e 💬 uma frase sua. Com 10 consertadas, aparece o 🧰 Zé Ferrugem para um desafio com elas.</InfoIcon></h1>
      <RivalBanner />
        <GrammarBoosts />
        <div className="card">
          <h2>Conserto completo! <MotorhomeIcon />✨</h2>
          <p>Você consertou <strong>{words.length}</strong> {words.length === 1 ? 'palavra' : 'palavras'} e lembrou de <strong>{produced.length}</strong> só pelo português.</p>
          <p className="muted">Elas saíram da Oficina e seguem nas revisões normais, com a sua âncora no card. Só voltam para cá (🔙) se travarem de novo (a mesma regra de entrada, contando os erros depois do conserto). Agora o 🧰 Zé Ferrugem pode cobrar essas palavras.</p>
          <AnchorsLink />
          <Link className="button" to="/revisoes?oficina=1">🔁 Treinar nas Revisões</Link>
          <Link className="button primary" to="/">Voltar ao início</Link>
        </div>
      </section>
    )
  }

  // The page opens on the first word; from its second station on, the repair is under way.
  return (
    <section className={`screen${index > 0 || station > 0 ? ' in-exercise' : ''}`}>
      <h1 className="page-title">🔧 Oficina <InfoIcon>Conserta até 10 palavras que travam de verdade (as que você marca com 🚨, erra em 3 dias diferentes em 30 dias ou esquece 2 vezes em 60), passando cada uma por 4 estações: ⚓ âncora, ✍️ produção, 🎧 ditado e 💬 uma frase sua. Com 10 consertadas, aparece o 🧰 Zé Ferrugem para um desafio com elas.</InfoIcon></h1>
      <RivalBanner />
      {index === 0 && station === 0 && <GrammarBoosts />}
      <p className="muted">Palavra {index + 1} de {words.length}{returned.has(word.id) ? ' · 🔙 voltou' : ''}{marked.has(word.id) ? ' · 🚨 você marcou' : ''}</p>
      <ol className="stations" aria-label="Estações">
        {STATIONS.map((s, i) => (
          <li key={s.title} className={i === station ? 'current' : i < station ? 'done' : ''}>{s.icon} {s.title}</li>
        ))}
      </ol>
      {station === 0 && <Anchor key={word.id} sense={word} accent={accent} returned={returned.has(word.id)} onNext={next} />}
      {station === 1 && (
        <Produce
          key={word.id}
          sense={word}
          accent={accent}
          onAnswer={(ok) => {
            feedback(ok)
            if (ok) setProduced((p) => [...p, word.id])
          }}
          onNext={next}
        />
      )}
      {station === 2 && <Dictation key={word.id} sense={word} accent={accent} onAnswer={feedback} onNext={next} />}
      {station === 3 && <OwnSentence key={word.id} sense={word} onAnswer={feedback} onNext={next} />}
      <AnchorsLink />
    </section>
  )
}

/** Way into the list of every anchor written so far, to read, edit or delete them. */
function AnchorsLink() {
  const count = useLiveQuery(() => db.mnemonics.count())
  if (!count) return null
  return <Link className="button" to="/oficina/ancoras">⚓ Minhas âncoras ({count})</Link>
}

function WordHeader({ sense, accent }: { sense: Sense; accent: Accent }) {
  return (
    <div className="workshop-word">
      <strong className="lemma">{sense.lemma}</strong>
      <span className="ipa">/{accent === 'US' ? sense.ipaUS : sense.ipaUK}/</span>
      {canSpeak() && <button className="say" onClick={() => speak(sense.lemma, accent, false, accent === 'US' ? sense.ipaUS : sense.ipaUK)}>🔊</button>}
      <p className="translation"><Flag country="BR" /> {sense.translationPt}</p>
    </div>
  )
}

const ANCHORS = byLanguage({ en: byTrip(SUGGESTED_ANCHORS, BRITISH_ANCHORS), es: SPANISH_ANCHORS, fr: FRENCH_ANCHORS, it: ITALIAN_ANCHORS })

/** How to make an anchor in each course: by the sound in English, by what changes in Spanish, by the sound again in French, by what changes again in Italian. */
const ANCHOR_HELP = byLanguage({
  en: {
    how: <>Ligue o <strong>som</strong> da palavra a uma imagem em português, quanto mais absurda melhor.</>,
    example: <><em>borrow</em> (pegar emprestado) soa como "<em>borracha</em>": imagine alguém pegando sua borracha emprestada e nunca devolvendo.</>,
    verb: 'soa como',
  },
  es: {
    how: <>Ligue a palavra a uma imagem em português, quanto mais absurda melhor. Se ela é quase igual à nossa, prenda o que <strong>muda</strong>: o som, uma letra, o gênero ou o sentido.</>,
    example: <><em>rodilla</em> (joelho) lembra "<em>rodinha</em>": imagine alguém andando sobre duas rodinhas no lugar dos joelhos.</>,
    verb: 'lembra',
  },
  fr: {
    how: <>Ligue o <strong>som</strong> da palavra a uma imagem em português, quanto mais absurda melhor. Em francês ele quase nunca é o que está escrito: ouça antes de criar.</>,
    example: <><em>genou</em> (joelho) soa como "<em>jê-nu</em>": imagine um joelho que saiu de casa sem roupa.</>,
    verb: 'soa como',
  },
  it: {
    how: <>Ligue a palavra a uma imagem em português, quanto mais absurda melhor. Se ela é quase igual à nossa, prenda o que <strong>muda</strong>: a letra dupla, o gênero ou o sentido.</>,
    example: <><em>burro</em> (manteiga) parece "<em>burro</em>": imagine um burro passando manteiga no pão.</>,
    verb: 'lembra',
  },
})

function Anchor({ sense, accent, returned, onNext }: { sense: Sense; accent: Accent; returned: boolean; onNext: () => void }) {
  const saved = useLiveQuery(() => db.mnemonics.get(sense.id), [sense.id])
  const [text, setText] = useState<string | null>(null)
  const value = text ?? saved?.text ?? ''
  /** The A1 words come with a suggested anchor, as an example; from A2 on, the learner writes their own. */
  const suggestion = ANCHORS[sense.id]

  async function save() {
    const trimmed = value.trim()
    if (trimmed) await db.mnemonics.put({ senseId: sense.id, text: trimmed, updatedAt: new Date() })
    onNext()
  }

  return (
    <div className="card study">
      <h2>{saved ? '⚓ Revise sua âncora' : '⚓ Crie uma âncora'}</h2>
      <WordHeader sense={sense} accent={accent} />
      {returned && <p className="tip">🔙 Esta palavra já passou pela Oficina e voltou porque travou de novo. Se a âncora não ajudou, troque por outra.</p>}
      <p className="muted">{sense.definition}</p>
      <p>
        {ANCHOR_HELP.how}
        {suggestion
          ? ' Veja a sugestão abaixo: use do jeito que está, adapte ou invente a sua. A âncora que você mesmo cria costuma grudar mais.'
          : <> Exemplo: {ANCHOR_HELP.example}</>}
      </p>
      {suggestion && (
        <div className="tip">
          <p>💡 <strong>Sugestão:</strong> {suggestion}</p>
          {value.trim() !== suggestion && <button className="button" onClick={() => setText(suggestion)}>✏️ Usar esta âncora</button>}
        </div>
      )}
      <textarea
        className="workshop-text"
        value={value}
        onChange={(e) => setText(e.target.value)}
        placeholder={`${sense.lemma} ${ANCHOR_HELP.verb}… imagine…`}
        rows={3}
        aria-label="Sua âncora"
      />
      <CardPictureField senseId={sense.id} />
      <button className="button primary" onClick={() => void save()}>{value.trim() ? 'Salvar âncora' : 'Pular'}</button>
    </div>
  )
}

function Produce({ sense, accent, onAnswer, onNext }: {
  sense: Sense
  accent: Accent
  onAnswer: (ok: boolean) => void
  onNext: () => void
}) {
  const [typed, setTyped] = useState('')
  const { guard, popup } = useBlankGuard()
  const [result, setResult] = useState<boolean | null>(null)

  function submit() {
    const ok = checkAnswer(typed, sense.lemma) !== 'wrong'
    setResult(ok)
    onAnswer(ok)
    if (canSpeak()) window.setTimeout(() => speak(sense.lemma, accent, false, accent === 'US' ? sense.ipaUS : sense.ipaUK), 450)
  }

  return (
    <div className="card study">
      <h2>✍️ Como se diz em {COURSE.name}?</h2>
      <p className="big-prompt">{sense.translationPt}</p>
      <p className="muted">{sense.definitionPt}</p>
      {result === null ? (
        <form className="typing" onSubmit={(e) => guard(e, submit)}>
          <input autoFocus={FOCUS_ANSWER} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} value={typed} onChange={(e) => setTyped(e.target.value)} aria-label={`A palavra em ${COURSE.name}`} />
          <button className="primary" type="submit">Responder</button>
          {popup}
        </form>
      ) : (
        <div className="reveal" ref={scrollToReveal}>
          <p className={`verdict ${result ? 'ok' : 'wrong'}`}>{result ? '✔ Isso!' : `✘ Era "${sense.lemma}"`}</p>
          <WordHeader sense={sense} accent={accent} />
          <div className="sticky-action"><button className="button primary" onClick={onNext}>Continuar</button></div>
        </div>
      )}
    </div>
  )
}

function Dictation({ sense, accent, onAnswer, onNext }: {
  sense: Sense
  accent: Accent
  onAnswer: (ok: boolean) => void
  onNext: () => void
}) {
  // A different sentence from the one usually shown on the card, when there is one.
  const example = sense.examples[1] ?? sense.examples[0]
  const full = example.text.replace('____', example.answer)
  const [typed, setTyped] = useState('')
  const { guard, popup } = useBlankGuard()
  const [result, setResult] = useState<boolean | null>(null)

  useEffect(() => {
    if (canSpeak()) speak(full, accent)
  }, [full, accent])

  if (!canSpeak()) {
    return (
      <div className="card"><p>Este navegador não tem voz para o ditado.</p><button className="button primary" onClick={onNext}>Pular</button></div>
    )
  }

  function submit() {
    const ok = checkAnswer(typed, example.answer) !== 'wrong'
    setResult(ok)
    onAnswer(ok)
  }

  return (
    <div className="card study">
      <h2>🎧 Ouça e complete</h2>
      <div className="audio-row">
        <button onClick={() => speak(full, accent)}>🔊 Ouvir</button>
        <button onClick={() => speak(full, accent, true)}>{secondIcon()} {secondLabel()}</button>
      </div>
      <p className="sentence">{example.text}</p>
      {result === null ? (
        <form className="typing" onSubmit={(e) => guard(e, submit)}>
          <input autoFocus={FOCUS_ANSWER} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} value={typed} onChange={(e) => setTyped(e.target.value)} aria-label="A palavra que falta" />
          <button className="primary" type="submit">Responder</button>
          {popup}
        </form>
      ) : (
        <div className="reveal" ref={scrollToReveal}>
          <p className={`verdict ${result ? 'ok' : 'wrong'}`}>{result ? '✔ Isso!' : `✘ Era "${example.answer}"`}</p>
          <p className="sentence">{full}</p>
          <p className="translation"><Flag country="BR" /> {example.pt}</p>
          <div className="sticky-action"><button className="button primary" onClick={onNext}>Continuar</button></div>
        </div>
      )}
    </div>
  )
}

/** All the ways the word can appear in a sentence: base, verb forms, plural, the card answers. */
function formsOf(sense: Sense): string[] {
  const f = sense.forms
  const verbForms = f ? [f.thirdPerson, f.past, f.pastParticiple, f.ing].flatMap(variants) : []
  return [sense.lemma, `${sense.lemma}s`, `${sense.lemma}es`, ...verbForms, ...sense.examples.map((e) => e.answer)]
}

function OwnSentence({ sense, onAnswer, onNext }: { sense: Sense; onAnswer: (ok: boolean) => void; onNext: () => void }) {
  const [text, setText] = useState('')
  const [result, setResult] = useState<boolean | null>(null)

  function submit() {
    // Spanish and French: any form of the word counts, from the app's own conjugation.
    const ok = usesWord(text, formsOf(sense)) || (!isEnglish && makeGap(text, sense.lemma) !== null)
    setResult(ok)
    onAnswer(ok)
  }

  return (
    <div className="card study">
      <h2>💬 Escreva sua frase</h2>
      <p>Escreva uma frase sua com <strong>{sense.lemma}</strong> ({sense.translationPt}). De preferência sobre a sua vida ou a viagem: frases pessoais grudam mais na memória.</p>
      <p className="muted">Exemplo: {sense.examples[0].text.replace('____', sense.examples[0].answer)}</p>
      <textarea className="workshop-text" value={text} onChange={(e) => { setText(e.target.value); setResult(null) }} rows={3} aria-label="Sua frase" />
      {result === false && <p className="verdict wrong">Não encontrei "{sense.lemma}" na frase. Tente de novo ou pule.</p>}
      {result === true ? (
        <>
          <p className="verdict ok">✔ Boa frase!</p>
          <div className="sticky-action"><button className="button primary" onClick={onNext}>Próxima palavra</button></div>
        </>
      ) : (
        <div className="row">
          <button className="button primary" onClick={submit} disabled={!text.trim()}>Conferir</button>
          <button className="button" onClick={onNext}>Pular</button>
        </div>
      )}
    </div>
  )
}
