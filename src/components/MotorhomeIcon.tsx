import { Fragment } from 'react'
import schoolSign from '../assets/school-sign-3d.webp'
import { useDevMode } from '../dev.ts'
import { VEHICLE_ICON } from './vehicleIcon.ts'

/** The vehicle of the course (each language has its own), a 3D drawing the size of the emoji it stands for (🚐 in plain-text places). */
export default function MotorhomeIcon({ className = '' }: { className?: string }) {
  // Developer mode only, until the illustrated map is released: the traveler still sees the emoji.
  const dev = useDevMode()
  if (!dev) return <>🚐</>
  return <img className={`motorhome-icon ${className}`} src={VEHICLE_ICON} alt="" aria-hidden="true" />
}

/**
 * A text with the 🚐 emoji drawn as the course's 3D vehicle. Texts that leave the app (shared messages,
 * calendar events) keep the emoji, since they can only hold plain text.
 */
export function MotorhomeText({ text }: { text: string }) {
  const dev = useDevMode()
  if (!dev || !text.includes('🚐')) return <>{text}</>
  return <>{text.split('🚐').map((part, i) => <Fragment key={i}>{i > 0 && <MotorhomeIcon />}{part}</Fragment>)}</>
}

/** The Autoescola's sign (a 3D road-fork sign) the size of the 🚗 emoji it stands for. */
export function SchoolIcon({ className = '' }: { className?: string }) {
  // Developer mode only, until the illustrated map is released.
  const dev = useDevMode()
  if (!dev) return <>🚗</>
  return <img className={`motorhome-icon ${className}`} src={schoolSign} alt="" aria-hidden="true" />
}
