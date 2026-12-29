import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import MoreText from '../components/MoreText.tsx'
import { useFitTitle } from '../components/fitTitle.ts'
import ImagePopup from '../components/ImagePopup.tsx'
import { useFlick } from '../components/useFlick.ts'
import { familyPhoto, faceTint, petPicture, travelerPicture } from '../components/pictures.ts'
import { db } from '../db/db.ts'
import { useStartedLanguages } from '../db/useStartedLanguages.ts'
import { useOneTeamOnly } from '../devTeam.ts'
import { openTeams, PET_BREEDS, pickPatch, TEAM_TRIPS, teamKeys, TRAVELERS, type PetBreed, type TeamDraft, type TeamSlot, type TeamTrip, type Traveler } from '../game/traveler.ts'
import './IllustratedMap.css'

// 👥 Personagens (developer mode until the illustrated map is released), opened from Ajustes →
// Viajante e motorhome. /personagens: every traveler and pet in a grid, grouped (men, women, dogs,
// cats); a tap opens a window with the picture and a short story. /personagens/escolher: the bar
// Motorista | Copiloto | Pet 1 | Pet 2 on top and a carousel below, like choosing a player in a game.

/** Each team by where its trip ends, and the language that opens it. */
const TEAM_NAME: Record<TeamTrip, string> = { en: 'Turma dos EUA', uk: 'Turma do Reino Unido', es: 'Turma da Espanha', fr: 'Turma da França', it: 'Turma da Itália' }
const OPENED_BY: Record<TeamTrip, string> = { en: 'inglês', uk: 'inglês', es: 'espanhol', fr: 'francês', it: 'italiano' }

/** A traveler or a pet, as the pages show them. */
type Character = { key: string; name: string; sub?: string; team: string; about: string; body: string; face: string }

const asTraveler = (t: Traveler): Character => ({ key: `t${t.id}`, name: t.name, team: TEAM_NAME[t.trip], about: t.about, body: travelerPicture(t.id), face: travelerPicture(t.id, true) })
const asPet = (p: PetBreed): Character => ({ key: p.id, name: p.name, sub: p.breed, team: TEAM_NAME[p.trip], about: p.about, body: petPicture(p.file), face: petPicture(p.file, true) })

// Team by team, men before women. The pets of a kind stay together: dogs, then cats.
const TRAVELERS_GROUPED = TEAM_TRIPS.flatMap((trip) => (['male', 'female'] as const).flatMap((c) => TRAVELERS.filter((t) => t.trip === trip && t.character === c)))
const PETS_GROUPED = [...PET_BREEDS.filter((p) => p.kind === 'dog'), ...PET_BREEDS.filter((p) => p.kind === 'cat')]

const ONE_TEAM_NOTE = '🧪 Mostrando só a turma deste idioma (Ajustes → modo desenvolvedor).'

export default function Characters() {
  const started = useStartedLanguages()
  const oneTeam = useOneTeamOnly()
  const trips = openTeams(started ?? [])
  const travelers = TRAVELERS_GROUPED.filter((t) => trips.includes(t.trip))
  const pets = PETS_GROUPED.filter((p) => trips.includes(p.trip))
  const locked = TEAM_TRIPS.filter((trip) => started && !trips.includes(trip))
  const all = [...travelers.map(asTraveler), ...pets.map(asPet)]
  const [open, setOpen] = useState<number | null>(null)
  const [photo, setPhoto] = useState(false)
  const titleLine = useRef<HTMLParagraphElement>(null)
  useFitTitle(titleLine)
  const tile = (c: Character) => {
    const index = all.findIndex((x) => x.key === c.key)
    return (
      <button key={c.key} type="button" className="character" onClick={() => setOpen(index)}>
        <img src={c.body} alt="" loading="lazy" />
        <strong>{c.name}</strong>{c.sub && <small>{c.sub}</small>}
      </button>
    )
  }
  return (
    <section className="screen">
      {/* The family photo: everyone around the motorhome; a tap shows it whole. */}
      <div className="page-cover">
        <button type="button" className="family-cover" aria-label="Ver a foto de todos os personagens" onClick={() => setPhoto(true)}>
          <img src={familyPhoto(true)} alt="" />
        </button>
        <p className="page-cover-title" ref={titleLine}><small>⚙️ Ajustes ·</small><strong>👥 Conhecer os personagens</strong></p>
      </div>
      <p className="muted">Toque num personagem para conhecer a história dele. Para escolher os seus, use 🎮 Escolher.</p>
      {oneTeam && <p className="muted small-note">{ONE_TEAM_NOTE}</p>}
      <h2>Viajantes</h2>
      <div className="character-grid">{travelers.map((t) => tile(asTraveler(t)))}</div>
      <h2>Pets</h2>
      <div className="character-grid pets">{pets.map((p) => tile(asPet(p)))}</div>
      {locked.map((trip) => (
        <div key={trip}>
          <h2>🔒 {TEAM_NAME[trip]}</h2>
          <MoreText>{`Comece a viagem de ${OPENED_BY[trip]} e estes personagens ficam livres em todos os idiomas que você estuda.`}</MoreText>
          <div className="locked-team">
            {[...TRAVELERS_GROUPED.filter((t) => t.trip === trip).map(asTraveler), ...PETS_GROUPED.filter((p) => p.trip === trip).map(asPet)]
              .map((c) => <img key={c.key} src={c.face} alt={c.name} loading="lazy" />)}
          </div>
        </div>
      ))}
      <Link className="button primary" to="/personagens/escolher">🎮 Escolher os personagens</Link>
      <Link className="button" to="/ajustes">Voltar aos Ajustes</Link>
      {photo && <ImagePopup onClose={() => setPhoto(false)}><img className="family-photo" src={familyPhoto()} alt="Todos os personagens reunidos em volta do motorhome" /></ImagePopup>}
      {open !== null && <CharacterWindow list={all} index={open} onMove={setOpen} onClose={() => setOpen(null)} />}
    </section>
  )
}

/** The window of one character, like the map's city window: picture, name, story, ‹ › to the next. */
function CharacterWindow({ list, index, onMove, onClose }: { list: Character[]; index: number; onMove: (i: number) => void; onClose: () => void }) {
  const c = list[index]
  const move = (step: number) => onMove((index + step + list.length) % list.length)
  return (
    <div className="imap-sheet-bg" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="imap-sheet" role="dialog" aria-modal="true" aria-label={c.name}>
        <div className="imap-sheet-body">
          <div className="character-photo"><img src={c.body} alt="" /></div>
          <h2>{c.name}</h2>
          <p className="imap-meta">{c.sub ? `${c.sub} · ` : ''}{c.team}</p>
          <div className="imap-note"><b>💡 Curiosidade</b>{c.about}</div>
        </div>
        <div className="imap-sheet-foot">
          <button className="imap-btn alt" aria-label="Anterior" onClick={() => move(-1)}>‹</button>
          <button className="imap-btn" onClick={onClose}>Fechar</button>
          <button className="imap-btn alt" aria-label="Próximo" onClick={() => move(1)}>›</button>
        </div>
      </div>
    </div>
  )
}

/** The last card of every seat but the driver's: nobody there. */
const NOBODY: Character = { key: '', name: 'Nenhum', team: '', about: '', body: '', face: '' }
const NOBODY_TEXT: Record<Exclude<TeamSlot, 'driver'>, { choose: string; chosen: string; about: string }> = {
  copilot: { choose: '✓ Viajar sem copiloto', chosen: '✓ Você viaja sem copiloto', about: 'O banco ao lado do motorista fica livre.' },
  pet1: { choose: '✓ Viajar sem pet nesta vaga', chosen: '✓ Sem pet nesta vaga', about: 'Se houver um Pet 2, ele passa a ser o Pet 1.' },
  pet2: { choose: '✓ Viajar sem pet nesta vaga', chosen: '✓ Sem pet nesta vaga', about: 'Ninguém na segunda vaga dos pets.' },
}

const SLOTS: { slot: TeamSlot; label: string }[] = [
  { slot: 'driver', label: 'Motorista' }, { slot: 'copilot', label: 'Copiloto' }, { slot: 'pet1', label: 'Pet 1' }, { slot: 'pet2', label: 'Pet 2' },
]

export function CharactersPick() {
  const profile = useLiveQuery(() => db.profile.get('me'))
  if (!profile) return <section className="screen"><p className="muted">Carregando…</p></section>
  return (
    <section className="screen character-pick">
      <TeamPicker team={profile} onChange={(patch) => db.profile.update('me', patch)} />
      <Link className="button" to="/ajustes">Voltar aos Ajustes</Link>
    </section>
  )
}

/**
 * The 🎮 Escolher picker: the bar Motorista | Copiloto | Pet 1 | Pet 2 and, under it, a carousel of
 * the characters for the seat open (the last card is "Nenhum"), with the button and the story of the
 * one in the middle. It fits a phone screen without scrolling. Used by the page and by
 * the first setup (which keeps a draft until the end, and starts with nobody at the wheel: the
 * learner has to pick the driver before the other seats).
 */
export function TeamPicker({ team, noDriver = false, onChange }: { team: TeamDraft; noDriver?: boolean; onChange: (patch: Partial<TeamDraft>) => unknown }) {
  const [slot, setSlot] = useState<TeamSlot>('driver')
  const oneTeam = useOneTeamOnly()
  const started = useStartedLanguages()
  const now = { ...teamKeys(team), ...(noDriver ? { driver: undefined } : {}) }
  const isPet = slot === 'pet1' || slot === 'pet2'
  // The other slot of the same kind is taken: its character leaves this carousel.
  const other = { driver: now.copilot, copilot: now.driver, pet1: now.pet2, pet2: now.pet1 }[slot]
  // The teams of the languages started; whoever already sits here stays, whatever the trip.
  const trips = openTeams(started ?? [])
  const canSit = (key: string, trip: TeamTrip) => key !== other && (trips.includes(trip) || key === now[slot])
  const options = isPet
    ? PETS_GROUPED.filter((p) => canSit(p.id, p.trip)).map(asPet)
    : TRAVELERS_GROUPED.filter((t) => canSit(`t${t.id}`, t.trip)).map(asTraveler)
  if (slot !== 'driver') options.push(NOBODY)
  const next = () => setSlot(SLOTS[Math.min(SLOTS.findIndex((s) => s.slot === slot) + 1, SLOTS.length - 1)].slot)
  const choose = async (key: string | undefined) => {
    await onChange(pickPatch(team, slot, key))
    if (key) next()
  }

  return (
    <>
      {oneTeam && <p className="muted small-note">{ONE_TEAM_NOTE}</p>}
      <div className="pick-slots" role="tablist">
        {SLOTS.map(({ slot: s, label }) => {
          const who = now[s]
          const c = who ? (s === 'pet1' || s === 'pet2' ? asPet(PET_BREEDS.find((p) => p.id === who)!) : asTraveler(TRAVELERS.find((t) => `t${t.id}` === who)!)) : null
          const off = (s === 'pet2' && !now.pet1) || (s !== 'driver' && noDriver)
          return (
            <button key={s} type="button" role="tab" aria-selected={s === slot} disabled={off} className={`pick-slot${s === slot ? ' on' : ''}`} onClick={() => setSlot(s)}>
              {c ? <img src={c.face} style={{ background: faceTint(c.face) }} alt="" /> : <span className="pick-empty">＋</span>}
              <span>{label}</span>
            </button>
          )
        })}
      </div>
      <p className="muted pick-hint">
        {noDriver ? 'Deslize e toque em ✓ Escolher: a viagem precisa de um motorista.' : slot === 'driver' ? 'Deslize e escolha quem dirige: é a sua foto no app.'
          : slot === 'copilot' ? 'Quem vai do seu lado? O copiloto aparece nas fotos da viagem.'
          : slot === 'pet1' ? 'O Pet 1 aparece com você na foto de perfil.'
          : 'O Pet 2 vai junto nas fotos da viagem.'}
      </p>
      {started && <Carousel key={slot} options={options} current={now[slot] ?? ''} nobody={slot === 'driver' ? undefined : NOBODY_TEXT[slot]} onChoose={(key) => void choose(key || undefined)} />}
    </>
  )
}

/** One character at a time, big in the middle, with the neighbours peeking at the edges. */
function Carousel({ options, current, nobody, onChoose }: { options: Character[]; current: string; nobody?: (typeof NOBODY_TEXT)['copilot']; onChoose: (key: string) => void }) {
  const track = useRef<HTMLDivElement>(null)
  // An empty seat opens on the first character, not on "Nenhum" at the end.
  const start = current ? Math.max(0, options.findIndex((c) => c.key === current)) : 0
  const [focus, setFocus] = useState(start)
  // The exact width (offsetWidth rounds it, and the error would add up along the row).
  const itemWidth = () => {
    const cards = track.current?.children
    if (!cards?.length) return 1
    const [first, last] = [cards[0] as HTMLElement, cards[cards.length - 1] as HTMLElement]
    return cards.length > 1 ? (last.offsetLeft - first.offsetLeft) / (cards.length - 1) : first.offsetWidth
  }
  const go = (i: number) => {
    const target = (i + options.length) % options.length
    // A step glides; the jump from the last back to the first (or the other way) is instant.
    track.current?.scrollTo({ left: target * itemWidth(), behavior: Math.abs(target - focus) === 1 ? 'smooth' : 'instant' })
    setFocus(target)
  }
  // Open on whoever sits in the slot now (focus already starts there).
  useEffect(() => {
    const el = track.current
    if (el) el.scrollLeft = start * itemWidth()
  }, [start])
  const flick = useFlick(track, options.length, itemWidth)
  const c = options[focus]
  const chosen = c?.key === current
  return (
    <>
      <div className="pick-stage">
        <button type="button" className="pick-arrow left" aria-label="Anterior" onClick={() => go(focus - 1)}>‹</button>
        <div className="pick-track" ref={track} {...flick} onScroll={(e) => setFocus(Math.min(options.length - 1, Math.round(e.currentTarget.scrollLeft / itemWidth())))}>
          {options.map((o, i) => (
            <div key={o.key} className={`pick-card${i === focus ? ' focus' : ''}${o.key === current ? ' chosen' : ''}`} onClick={() => go(i)}>
              {o.body ? <img src={o.body} alt="" draggable={false} /> : <span className="pick-nobody">{o.name}</span>}
            </div>
          ))}
        </div>
        <button type="button" className="pick-arrow right" aria-label="Próximo" onClick={() => go(focus + 1)}>›</button>
      </div>
      <div className="pick-dots" aria-hidden="true">{options.map((o, i) => <i key={o.key} className={i === focus ? 'on' : ''} />)}</div>
      {c && (
        <div className="pick-info">
          <strong>{c.name}</strong>{c.key && <small> · {c.sub ? `${c.sub} · ` : ''}{c.team}</small>}
          <MoreText key={c.key}>{c.key ? c.about : nobody?.about}</MoreText>
        </div>
      )}
      {c && (
        <div className="sticky-action on-page">
          <button type="button" className="button primary" disabled={chosen} onClick={() => onChoose(c.key)}>
            {c.key ? (chosen ? `✓ ${c.name} já está aqui` : `✓ Escolher ${c.name}`) : chosen ? nobody?.chosen : nobody?.choose}
          </button>
        </div>
      )}
    </>
  )
}
