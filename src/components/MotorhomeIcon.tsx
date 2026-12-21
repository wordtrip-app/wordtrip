import { Fragment } from 'react'
import motorhome from '../assets/motorhome-3d.webp'

/** The traveler's motorhome, a 3D drawing the size of the emoji it stands for (🚐 in plain-text places). */
export default function MotorhomeIcon({ className = '' }: { className?: string }) {
  return <img className={`motorhome-icon ${className}`} src={motorhome} alt="" aria-hidden="true" />
}

/**
 * A text with the 🚐 emoji drawn as the 3D motorhome. Texts that leave the app (shared messages,
 * calendar events) keep the emoji, since they can only hold plain text.
 */
export function MotorhomeText({ text }: { text: string }) {
  if (!text.includes('🚐')) return <>{text}</>
  return <>{text.split('🚐').map((part, i) => <Fragment key={i}>{i > 0 && <MotorhomeIcon />}{part}</Fragment>)}</>
}
