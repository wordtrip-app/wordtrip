import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { db } from '../db/db.ts'
import { appInvite } from '../duel/caravan.ts'
import { APP_URL } from '../share/cards.ts'
import { shareText } from '../share/shareText.ts'

// The 📲 invite to install the app, at the top of the Caravana. It works from day one, even while
// the rest of the Caravana is still locked.

export default function AppInvite() {
  const [note, setNote] = useState('')
  const profile = useLiveQuery(() => db.profile.get('me'))
  const invite = appInvite(APP_URL, profile?.name)
  return (
    <div className="card">
      <h2>📲 Convide um amigo para o WordTrip</h2>
      <p className="muted">Mande o app para quem também quer aprender inglês. A mensagem leva um resumo do app e o link para instalar.</p>
      <pre className="invite-preview">{invite}</pre>
      <button className="primary" onClick={() => void shareText(invite).then(setNote)}>📤 Enviar o convite</button>
      {note && <p className="muted">{note}</p>}
    </div>
  )
}
