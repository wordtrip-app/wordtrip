import { Fragment } from 'react'
import schoolSign from '../assets/school-sign-3d.webp'
import { useNewLook } from '../release.ts'
import { VEHICLE_ICON } from './vehicleIcon.ts'

/** The vehicle of the course (each language has its own), a 3D drawing the size of the emoji it stands for (🚐 in plain-text places). */
export default function MotorhomeIcon({ className = '' }: { className?: string }) {
  // Part of the new look (release.ts): the traveler still sees the emoji.
  const newLook = useNewLook()
  if (!newLook) return <>🚐</>
  return <img className={`motorhome-icon ${className}`} src={VEHICLE_ICON} alt="" aria-hidden="true" />
}

/**
 * A text with the 🚐 emoji drawn as the course's 3D vehicle. Texts that leave the app (shared messages,
 * calendar events) keep the emoji, since they can only hold plain text.
 */
export function MotorhomeText({ text }: { text: string }) {
  const newLook = useNewLook()
  if (!newLook || !text.includes('🚐')) return <>{text}</>
  return <>{text.split('🚐').map((part, i) => <Fragment key={i}>{i > 0 && <MotorhomeIcon />}{part}</Fragment>)}</>
}

/** The Autoescola's sign (a 3D road-fork sign) the size of the 🚗 emoji it stands for. */
export function SchoolIcon({ className = '' }: { className?: string }) {
  // Part of the new look (release.ts).
  const newLook = useNewLook()
  if (!newLook) return <>🚗</>
  return <img className={`motorhome-icon ${className}`} src={schoolSign} alt="" aria-hidden="true" />
}
