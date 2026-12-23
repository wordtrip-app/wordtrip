import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ImagePopup from '../components/ImagePopup.tsx'
import { familyPhoto, faceTint, petPicture, travelerPicture } from '../components/pictures.ts'
import { db, type Profile } from '../db/db.ts'
import { copilotOf, mainPetOf, PET_BREEDS, secondPetOf, TRAVELERS, travelerOf, type PetBreed, type Traveler } from '../game/traveler.ts'
import './IllustratedMap.css'

// 👥 Personagens (developer mode until the illustrated map is released), opened from Ajustes →
// Viajante e motorhome. /personagens: every traveler and pet in a grid, grouped (men, women, dogs,
// cats); a tap opens a window with the picture and a short story. /personagens/escolher: the bar
// Motorista | Copiloto | Pet 1 | Pet 2 on top and a carousel below, like choosing a player in a game.

/** A traveler or a pet, as the pages show them. */
type Character = { key: string; name: string; sub?: string; about: string; body: string; face: string }

const asTraveler = (t: Traveler): Character => ({ key: `t${t.id}`, name: t.name, about: t.about, body: travelerPicture(t.id), face: travelerPicture(t.id, true) })
const asPet = (p: PetBreed): Character => ({ key: p.id, name: p.name, sub: p.breed, about: p.about, body: petPicture(p.file), face: petPicture(p.file, true) })

// Grouped, without subtitles: men then women, dogs then cats.
const TRAVELERS_GROUPED = [...TRAVELERS.filter((t) => t.character === 'male'), ...TRAVELERS.filter((t) => t.character === 'female')]
const PETS_GROUPED = [...PET_BREEDS.filter((p) => p.kind === 'dog'), ...PET_BREEDS.filter((p) => p.kind === 'cat')]

export default function Characters() {
  const all = [...TRAVELERS_GROUPED.map(asTraveler), ...PETS_GROUPED.map(asPet)]
  const [open, setOpen] = useState<number | null>(null)
  const [photo, setPhoto] = useState(false)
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
        <p className="page-cover-title"><small>⚙️ Ajustes ·</small><strong>👥 Conhecer os personagens</strong></p>
      </div>
      <p className="muted">Toque num personagem para conhecer a história dele. Para escolher os seus, use 🎮 Escolher.</p>
      <h2>Viajantes</h2>
      <div className="character-grid">{TRAVELERS_GROUPED.map((t) => tile(asTraveler(t)))}</div>
      <h2>Pets</h2>
      <div className="character-grid pets">{PETS_GROUPED.map((p) => tile(asPet(p)))}</div>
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
          {c.sub && <p className="imap-meta">{c.sub}</p>}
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

type Slot = 'driver' | 'copilot' | 'pet1' | 'pet2'
const SLOTS: { slot: Slot; label: string }[] = [
  { slot: 'driver', label: 'Motorista' }, { slot: 'copilot', label: 'Copiloto' }, { slot: 'pet1', label: 'Pet 1' }, { slot: 'pet2', label: 'Pet 2' },
]

/** Who sits in each slot now, by the same keys as the characters (t5, dog…). */
function team(profile: Profile): Record<Slot, string | undefined> {
  return {
    driver: `t${travelerOf(profile)}`,
    copilot: copilotOf(profile) ? `t${copilotOf(profile)!.id}` : undefined,
    pet1: mainPetOf(profile)?.id,
    pet2: secondPetOf(profile)?.id,
  }
}

export function CharactersPick() {
  const profile = useLiveQuery(() => db.profile.get('me'))
  const [slot, setSlot] = useState<Slot>('driver')
  if (!profile) return <section className="screen"><p className="muted">Carregando…</p></section>
  const now = team(profile)
  const isPet = slot === 'pet1' || slot === 'pet2'
  // The other slot of the same kind is taken: its character leaves this carousel.
  const other = { driver: now.copilot, copilot: now.driver, pet1: now.pet2, pet2: now.pet1 }[slot]
  const options = (isPet ? PETS_GROUPED.map(asPet) : TRAVELERS_GROUPED.map(asTraveler)).filter((c) => c.key !== other)
  const next = () => setSlot(SLOTS[Math.min(SLOTS.findIndex((s) => s.slot === slot) + 1, SLOTS.length - 1)].slot)

  const choose = async (key: string | undefined) => {
    const patch: Partial<Profile> = {}
    if (slot === 'driver' && key) {
      const t = TRAVELERS.find((x) => `t${x.id}` === key)!
      const before = TRAVELERS.find((x) => x.id === travelerOf(profile))
      patch.traveler = t.id
      patch.character = t.character
      // A name still at the old traveler's default follows the new one.
      if (!profile.name.trim() || profile.name === before?.name) patch.name = t.name
    } else if (slot === 'copilot') {
      patch.copilot = key ? Number(key.slice(1)) : undefined
    } else if (slot === 'pet1') {
      const before = mainPetOf(profile)
      // Without Pet 1, Pet 2 (if any) moves up.
      const pet = key ? PET_BREEDS.find((p) => p.id === key)! : secondPetOf(profile)
      patch.pet = pet ? pet.kind : 'none'
      patch.petBreed = pet?.id
      if (!key) patch.pet2 = undefined
      // A name still at the old pet's default follows the new one.
      const keepName = key && profile.petName?.trim() && profile.petName !== before?.name
      patch.petName = pet ? (keepName ? profile.petName : pet.name) : undefined
    } else {
      patch.pet2 = key
    }
    await db.profile.update('me', patch)
    if (key) next()
  }

  return (
    <section className="screen character-pick">
      <div className="pick-slots" role="tablist">
        {SLOTS.map(({ slot: s, label }) => {
          const who = now[s]
          const c = who ? (s === 'pet1' || s === 'pet2' ? asPet(PET_BREEDS.find((p) => p.id === who)!) : asTraveler(TRAVELERS.find((t) => `t${t.id}` === who)!)) : null
          const off = s === 'pet2' && !now.pet1
          return (
            <button key={s} type="button" role="tab" aria-selected={s === slot} disabled={off} className={`pick-slot${s === slot ? ' on' : ''}`} onClick={() => setSlot(s)}>
              {c ? <img src={c.face} style={{ background: faceTint(c.face) }} alt="" /> : <span className="pick-empty">＋</span>}
              <span>{label}</span>
            </button>
          )
        })}
      </div>
      <p className="muted pick-hint">
        {slot === 'driver' ? 'Deslize e escolha quem dirige: é a sua foto no app.'
          : slot === 'copilot' ? 'Quem vai do seu lado? O copiloto aparece nas fotos da viagem.'
          : slot === 'pet1' ? 'O Pet 1 aparece com você na foto de perfil.'
          : 'O Pet 2 vai junto nas fotos da viagem.'}
        {slot !== 'driver' && now[slot] && <> <button type="button" className="link-button" onClick={() => void choose(undefined)}>{slot === 'copilot' ? 'Viajar sem copiloto' : 'Sem este pet'}</button></>}
      </p>
      <Carousel key={slot} options={options} current={now[slot]} onChoose={(key) => void choose(key)} />
      <Link className="button" to="/ajustes">Voltar aos Ajustes</Link>
    </section>
  )
}

/** One character at a time, big in the middle, with the neighbours peeking at the edges. */
function Carousel({ options, current, onChoose }: { options: Character[]; current?: string; onChoose: (key: string) => void }) {
  const track = useRef<HTMLDivElement>(null)
  const start = Math.max(0, options.findIndex((c) => c.key === current))
  const [focus, setFocus] = useState(start)
  const itemWidth = () => (track.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1
  const go = (i: number) => {
    const target = (i + options.length) % options.length
    // A step glides; the jump from the last back to the first (or the other way) is instant.
    track.current?.scrollTo({ left: target * itemWidth(), behavior: Math.abs(target - focus) === 1 ? 'smooth' : 'instant' })
    setFocus(target)
  }
  // Open on whoever sits in the slot now (focus already starts there).
  useEffect(() => {
    const el = track.current
    if (el) el.scrollLeft = start * ((el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0)
  }, [start])
  const c = options[focus]
  const chosen = c?.key === current
  return (
    <>
      <div className="pick-stage">
        <button type="button" className="pick-arrow left" aria-label="Anterior" onClick={() => go(focus - 1)}>‹</button>
        <div className="pick-track" ref={track} onScroll={(e) => setFocus(Math.min(options.length - 1, Math.round(e.currentTarget.scrollLeft / itemWidth())))}>
          {options.map((o, i) => (
            <div key={o.key} className={`pick-card${i === focus ? ' focus' : ''}${o.key === current ? ' chosen' : ''}`} onClick={() => go(i)}>
              <img src={o.body} alt="" />
            </div>
          ))}
        </div>
        <button type="button" className="pick-arrow right" aria-label="Próximo" onClick={() => go(focus + 1)}>›</button>
      </div>
      <div className="pick-dots" aria-hidden="true">{options.map((o, i) => <i key={o.key} className={i === focus ? 'on' : ''} />)}</div>
      {c && (
        <div className="pick-info">
          <strong>{c.name}</strong>{c.sub && <small> · {c.sub}</small>}
          <p>{c.about}</p>
        </div>
      )}
      {c && <button type="button" className="button primary" disabled={chosen} onClick={() => onChoose(c.key)}>{chosen ? `✓ ${c.name} já está aqui` : `✓ Escolher ${c.name}`}</button>}
    </>
  )
}
