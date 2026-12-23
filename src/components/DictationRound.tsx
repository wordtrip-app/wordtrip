import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getSettings, type Accent } from '../db/db.ts'
import type { DictationCheck, DictationItem } from '../dictation/dictation.ts'
import type { DictationStage } from '../dictation/trail.ts'
import { markExerciseDone } from '../study/practice.ts'
import DictationCard from './DictationCard.tsx'

// The pieces shared by the 🎧 Ditado screens (the trail, its free practice and the shop's packs):
// a round of dictations and the "not enough sentences yet" card.

function useAudioSettings() {
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  useEffect(() => {
    void getSettings().then((s) => { setAccent(s.accent); setSoundEffects(s.soundEffects) })
  }, [])
  return { accent, soundEffects }
}

/** A round of dictations; calls onEnd with every check when the last sentence is done. */
export default function DictationRound({ items, stage, boss, eyebrow, onEnd }: {
  items: DictationItem[]
  stage?: DictationStage
  boss?: boolean
  eyebrow: string
  onEnd: (checks: DictationCheck[], xp: number) => void
}) {
  const { accent, soundEffects } = useAudioSettings()
  const [index, setIndex] = useState(0)
  const [checks, setChecks] = useState<DictationCheck[]>([])
  const [xp, setXp] = useState(0)
  return (
    <section className="screen">
      <p className="eyebrow">{eyebrow} · frase {index + 1} de {items.length}</p>
      <div className="progress" aria-hidden="true"><div style={{ width: `${(index / items.length) * 100}%` }} /></div>
      <DictationCard key={index} item={items[index]} accent={accent} soundEffects={soundEffects}
        slow={stage?.slow ?? true} maxPlays={stage?.maxPlays} stage={boss ? undefined : stage?.id}
        label={boss ? '⚔️ mini chefão' : '🎧 ditado'}
        onDone={(gained, check) => {
          const all = [...checks, check]
          setChecks(all)
          setXp((x) => x + gained)
          if (index + 1 >= items.length) {
            void markExerciseDone()
            onEnd(all, xp + gained)
          }
          else setIndex((i) => i + 1)
        }} />
    </section>
  )
}

/** Too few sentences for a round yet. */
export function NotEnough({ text }: { text: string }) {
  return (
    <section className="screen">
      <h1>🎧 Ditado</h1>
      <div className="card">
        <p>{text}</p>
        <Link className="button primary" to="/ditado">Voltar à trilha</Link>
      </div>
    </section>
  )
}

