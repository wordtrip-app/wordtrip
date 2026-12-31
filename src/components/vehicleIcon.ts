import en from '../assets/vehicle-en.webp'
import es from '../assets/vehicle-es.webp'
import fr from '../assets/vehicle-fr.webp'
import it from '../assets/vehicle-it.webp'
import uk from '../assets/vehicle-uk.webp'
import { byLanguage, byTrip } from '../language.ts'

/** The 3D icon of the course's vehicle (the 🎡 British trip has its own), the size of the 🚐 emoji (developer mode until the illustrated map is released). */
export const VEHICLE_ICON = byLanguage({ en: byTrip(en, uk), es, fr, it })
