import { useState } from 'react'
import { deckBoss, deckSignSide, type DeckFamily } from '../deck/deckArt.ts'
import ImagePopup from './ImagePopup.tsx'
import { OneLine } from './OneLine.tsx'
import { deckArtPicture } from './pictures.ts'

// The pictures of the learner's own decks (developer mode until the illustrated map is released):
// the cover with the deck's name written on its sign, a small one for the lists and the mini-boss.

function Sign({ family, cards, name }: { family: DeckFamily; cards: number; name: string }) {
  const side = deckSignSide(family, cards)
  return (
    <span className="deck-art">
      <img src={deckArtPicture(family, cards)} alt="" />
      <span className="deck-art-sign" style={{ left: `${side}%`, right: `${side}%` }}><OneLine className="deck-art-name" wrap>{name}</OneLine></span>
    </span>
  )
}

/** The cover at the top of a deck's page, in place of its title. A tap shows it bigger. */
export function DeckArtCover({ family, cards, name }: { family: DeckFamily; cards: number; name: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <h1 className="deck-art-title">
        <button type="button" onClick={() => setOpen(true)}><Sign family={family} cards={cards} name={name} /></button>
      </h1>
      {open && <ImagePopup onClose={() => setOpen(false)}><Sign family={family} cards={cards} name={name} /></ImagePopup>}
    </>
  )
}

/** The cover without its sign, next to the deck's name in a list. */
export function DeckArtThumb({ family, cards }: { family: DeckFamily; cards: number }) {
  return <span className="deck-art-thumb" style={{ backgroundImage: `url(${deckArtPicture(family, cards)})` }} aria-hidden="true" />
}

/** The mini-boss of the deck: grey until beaten, like the other bosses. A tap shows the portrait bigger. */
export function DeckArtBoss({ family, cards, beaten }: { family: DeckFamily; cards: number; beaten: boolean }) {
  const [open, setOpen] = useState(false)
  const boss = deckBoss(family, cards)
  const src = deckArtPicture(family, cards, true)
  return (
    <div className="boss-character">
      <button type="button" className={`round-photo big ${beaten ? '' : 'grey'}`} style={{ backgroundImage: `url(${src})` }}
        aria-label={`Retrato de ${boss.name}`} onClick={() => setOpen(true)} />
      <div>
        <strong>{boss.name}</strong>
        <p>{boss.role}</p>
      </div>
      {open && <ImagePopup src={src} grey={!beaten} onClose={() => setOpen(false)} />}
    </div>
  )
}
