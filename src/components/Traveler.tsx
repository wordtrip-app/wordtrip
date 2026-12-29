import { useState } from 'react'
import { db, type PetChoice, type Profile } from '../db/db.ts'
import { mainPetOf, petBreed, TRAVELERS, travelerOf } from '../game/traveler.ts'
import { faceTint, petPicture, scenePicture, travelerPicture } from './pictures.ts'
import ImagePopup from './ImagePopup.tsx'
import { photoToDataUrl } from './photo.ts'

// The illustrated traveler and pet (developer mode until the illustrated map is released): the
// pickers of the setup and Ajustes, the Home profile picture, the scene it opens and the sheet
// where the traveler puts their own photos (shown only on the Home).

/** The travelers in round pictures; one is always chosen. */
export function TravelerPicker({ value, onChange }: { value: number; onChange: (id: number) => void }) {
  return (
    <div className="avatar-grid">
      {TRAVELERS.map((t) => (
        <button key={t.id} type="button" className="choice avatar-choice" aria-pressed={value === t.id} aria-label={t.name} onClick={() => onChange(t.id)}>
          <img src={travelerPicture(t.id, true)} style={{ background: faceTint(travelerPicture(t.id)) }} alt="" />
        </button>
      ))}
    </div>
  )
}

/** Dog, cat or no pet, in round pictures. */
export function PetPicker({ value, onChange }: { value: PetChoice; onChange: (pet: PetChoice) => void }) {
  const options: { value: PetChoice; label: string }[] = [{ value: 'dog', label: 'Cachorro' }, { value: 'cat', label: 'Gato' }, { value: 'none', label: 'Sem pet' }]
  return (
    <div className="avatar-grid three">
      {options.map((o) => (
        <button key={o.value} type="button" className="choice avatar-choice" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.value === 'none' ? <span className="avatar-none">🚫</span> : <img src={petPicture(petBreed(o.value)!.file, true)} style={{ background: faceTint(petPicture(petBreed(o.value)!.file)) }} alt="" />}
          <small>{o.label}</small>
        </button>
      ))}
    </div>
  )
}

/** The traveler and the pet in two tiny circles, for a line of text (the roteiro's "está aqui"). */
export function TravelerBadge({ profile }: { profile: Profile }) {
  const pet = mainPetOf(profile)
  return (
    <span className="traveler-badge" aria-hidden="true">
      <img src={travelerPicture(travelerOf(profile), true)} style={{ background: faceTint(travelerPicture(travelerOf(profile))) }} alt="" />
      {pet && <img src={petPicture(pet.file, true)} style={{ background: faceTint(pet.file) }} alt="" />}
    </span>
  )
}

/** The round profile picture of the Home, overlapping the cover, with the pet in a small circle. A tap
 * opens the learner's own photo big (the traveler's or the pet's), or the scene where there is none. */
export function HomeAvatar({ profile }: { profile: Profile }) {
  const [open, setOpen] = useState<'photo' | 'petPhoto' | 'scene' | 'photos' | null>(null)
  const traveler = travelerOf(profile)
  const pet = mainPetOf(profile)
  return (
    <>
      <span className="home-avatars">
        <button type="button" className="home-avatar" aria-label={profile.photo ? 'Ver a sua foto' : 'Ver o seu viajante'} onClick={() => setOpen(profile.photo ? 'photo' : 'scene')}
          style={{ backgroundImage: `url(${profile.photo ?? travelerPicture(traveler, true)})`, backgroundColor: faceTint(travelerPicture(traveler)) }} />
        {pet && <button type="button" className="home-avatar-pet" aria-label={profile.petPhoto ? 'Ver a foto do pet' : 'Ver o seu viajante e o pet'} onClick={() => setOpen(profile.petPhoto ? 'petPhoto' : 'scene')}
          style={{ backgroundImage: `url(${profile.petPhoto ?? petPicture(pet.file, true)})`, backgroundColor: faceTint(pet.file) }} />}
      </span>
      {(open === 'photo' || open === 'petPhoto') && (
        <ImagePopup src={profile[open]} onClose={() => setOpen(null)}
          actions={<button type="button" className="button" onClick={() => setOpen('photos')}>📷 Fotos do Início</button>} />
      )}
      {open === 'scene' && <TravelerScene profile={profile} onPhotos={() => setOpen('photos')} onClose={() => setOpen(null)} />}
      {open === 'photos' && <HomePhotos profile={profile} onClose={() => setOpen(null)} />}
    </>
  )
}

/** The traveler (and the pet) standing by the motorhome. */
function TravelerScene({ profile, onPhotos, onClose }: { profile: Profile; onPhotos: () => void; onClose: () => void }) {
  const [scene] = useState(() => scenePicture(new Date().getHours()))
  const pet = mainPetOf(profile)
  const names = pet ? `${profile.name} e ${profile.petName ?? pet.name}` : profile.name
  return (
    <div className="image-popup" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="image-popup-box traveler-scene-box" onClick={(e) => e.stopPropagation()}>
        <figure className="traveler-polaroid">
          <div className={`traveler-scene${scene.night ? ' night' : ''}`}>
            <img className="traveler-scene-bg" src={scene.src} alt="" />
            <span className="traveler-scene-shadow person" />
            <img className="traveler-scene-person" src={travelerPicture(travelerOf(profile))} alt="" />
            {pet && <><span className={`traveler-scene-shadow ${pet.kind}`} /><img className={`traveler-scene-pet ${pet.kind}`} src={petPicture(pet.file)} alt="" /></>}
          </div>
          <figcaption>{names} · {profile.motorhomeName}</figcaption>
        </figure>
        <div className="row">
          <button type="button" className="button" onClick={onPhotos}>📷 Fotos do Início</button>
          <button type="button" className="button primary" onClick={onClose}>Fechar</button>
        </div>
      </div>
    </div>
  )
}

/** The traveler's own photo and the pet's, for the Home profile picture only. */
function HomePhotos({ profile, onClose }: { profile: Profile; onClose: () => void }) {
  const [error, setError] = useState('')
  const pet = mainPetOf(profile)
  const pick = async (file: File | undefined, field: 'photo' | 'petPhoto') => {
    if (!file) return
    try {
      setError('')
      await db.profile.update('me', { [field]: await photoToDataUrl(file) })
    } catch {
      setError('Não deu para abrir essa foto. Tente outra.')
    }
  }
  const row = (field: 'photo' | 'petPhoto', drawing: string, back: string) => (
    <div className="photo-row">
      <span className="photo-row-picture" style={{ backgroundImage: `url(${profile[field] ?? drawing})`, backgroundColor: faceTint(drawing) }}><i>{profile[field] ? 'foto' : 'desenho'}</i></span>
      <span className="photo-row-buttons">
        <label className="button primary">📷 Escolher foto
          <input type="file" accept="image/*" hidden onChange={(e) => void pick(e.target.files?.[0], field)} />
        </label>
        <button type="button" className="button" disabled={!profile[field]} onClick={() => void db.profile.update('me', { [field]: undefined })}>{back}</button>
      </span>
    </div>
  )
  return (
    <div className="image-popup" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="card home-photos" onClick={(e) => e.stopPropagation()}>
        <h2>Fotos do Início</h2>
        <p className="muted">Só aparecem aqui no Início. No resto do app aparece o seu viajante.</p>
        <h3>👤 Sua foto</h3>
        {row('photo', travelerPicture(travelerOf(profile), true), 'Usar o viajante')}
        {pet && <><h3>🐾 Foto do pet</h3>{row('petPhoto', petPicture(pet.file, true), 'Usar o desenho')}</>}
        {error && <p role="alert">{error}</p>}
        <p className="muted">A foto é cortada em círculo e fica só no aparelho e no seu seguro. Para trocar o viajante ou o pet: Ajustes → Viajante e motorhome → Personagens.</p>
        <button type="button" className="button" onClick={onClose}>Fechar</button>
      </div>
    </div>
  )
}
