import type { ReactNode } from 'react'

/** A picture alone in the middle of the screen (a city's postcard, a boss's portrait); a tap anywhere closes it. */
export default function ImagePopup({ src, grey = false, onClose, children }: { src?: string; grey?: boolean; onClose: () => void; children?: ReactNode }) {
  return (
    <div className="image-popup" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="image-popup-box">
        {children ?? <img className={grey ? 'grey' : undefined} src={src} alt="" />}
        <button type="button" className="image-popup-close" aria-label="Fechar" onClick={onClose}>✕</button>
      </div>
    </div>
  )
}
