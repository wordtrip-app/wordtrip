import motorhome from '../assets/motorhome-3d.webp'

/** The traveler's motorhome, a 3D drawing the size of the emoji it stands for (🚐 in plain-text places). */
export default function MotorhomeIcon({ className = '' }: { className?: string }) {
  return <img className={`motorhome-icon ${className}`} src={motorhome} alt="" aria-hidden="true" />
}
