import en from '../assets/vehicle-en.webp'
import es from '../assets/vehicle-es.webp'
import fr from '../assets/vehicle-fr.webp'
import it from '../assets/vehicle-it.webp'
import { byLanguage } from '../language.ts'

/** The 3D icon of the course's vehicle, the size of the 🚐 emoji (developer mode until the illustrated map is released). */
export const VEHICLE_ICON = byLanguage({ en, es, fr, it })
