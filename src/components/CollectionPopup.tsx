import { useState, type ReactNode } from 'react'
import ImagePopup from './ImagePopup.tsx'
import { Steps } from './Steps.tsx'
import { stepTo, useSwipe } from './swipe.ts'

/** A whole collection (postcards, stamps) seen one by one, big: opens on `first` and goes to the others with ‹ ›, in the order of the list. */
export default function CollectionPopup<T>({ items, first, picture, actions, onClose }: {
  items: T[]; first: T; picture: (item: T) => ReactNode; actions?: (item: T) => ReactNode; onClose: () => void
}) {
  const [index, setIndex] = useState(Math.max(0, items.indexOf(first)))
  const move = (step: number) => setIndex((i) => stepTo(i, step, items.length))
  const swipe = useSwipe(move)
  const item = items[index]
  return (
    <div {...swipe}>
      <ImagePopup onClose={onClose} actions={<><Steps index={index} total={items.length} move={move} />{actions?.(item)}</>}>{picture(item)}</ImagePopup>
    </div>
  )
}
