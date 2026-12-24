import type { ReactNode } from 'react'

/** A picture alone in the middle of the screen (a city's postcard, a boss's portrait); a tap anywhere but on its buttons (`actions`) closes it. */
export default function ImagePopup({ src, grey = false, onClose, children, actions }: { src?: string; grey?: boolean; onClose: () => void; children?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="image-popup" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="image-popup-box">
        {children ?? <img className={grey ? 'grey' : undefined} src={src} alt="" />}
        {actions && <div className="image-popup-actions" onClick={(e) => e.stopPropagation()}>{actions}</div>}
        <button type="button" className="image-popup-close" aria-label="Fechar" onClick={onClose}>✕</button>
      </div>
    </div>
  )
}
