import { Link } from 'react-router-dom'
import { MAP_PICTURES, travelerPicture } from '../components/pictures.ts'
import { PET_BREEDS, TRAVELERS } from '../game/traveler.ts'

// 👥 Os personagens (developer mode until the illustrated map is released): every traveler and pet,
// whole body with the default name below. Opened from Ajustes → Viajante e motorhome.

export default function Characters() {
  return (
    <section className="screen">
      <p className="eyebrow">⚙️ Ajustes · Viajante e motorhome</p>
      <h1>👥 Os personagens</h1>
      <p className="muted">Escolha o seu em Ajustes. O nome de cada um é só uma sugestão: você troca quando quiser.</p>
      <h2>Viajantes</h2>
      <div className="character-grid">
        {TRAVELERS.map((t) => (
          <figure key={t.id} className="character">
            <img src={travelerPicture(t.id)} alt="" loading="lazy" />
            <figcaption>{t.name}</figcaption>
          </figure>
        ))}
      </div>
      <h2>Pets</h2>
      <div className="character-grid pets">
        {PET_BREEDS.map((p) => (
          <figure key={p.id} className="character">
            <img src={`${MAP_PICTURES}personagens/${p.file}.webp`} alt="" loading="lazy" />
            <figcaption>{p.name}<small>{p.breed}</small></figcaption>
          </figure>
        ))}
      </div>
      <Link className="button" to="/ajustes">Voltar aos Ajustes</Link>
    </section>
  )
}
