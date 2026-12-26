import type { Pack, PackSource } from '../../types.ts'
import { sportsPack } from './sports.ts'
import { hobbiesPack } from './hobbies.ts'
import { musicPack } from './music.ts'
import { petsPack } from './pets.ts'
import { clothesPack } from './clothes.ts'
import { familyPack } from './family.ts'
import { datingPack } from './dating.ts'
import { health1Pack } from './health1.ts'
import { grocery1Pack } from './grocery1.ts'
import { travel1Pack } from './travel1.ts'
import { religion1Pack } from './religion1.ts'
import { bible1Pack } from './bible1.ts'

/** "Tema · Título", the name shown outside the shelf. */
const named = (p: PackSource): Pack => ({ ...p, name: `${p.theme} · ${p.title}` })

/** Themed packs of the French shop, with the same slugs as the English ones (they share the pictures). */
export const packs: Pack[] = [
  sportsPack, hobbiesPack, musicPack, petsPack, clothesPack, familyPack, datingPack, health1Pack,
  grocery1Pack, travel1Pack, religion1Pack, bible1Pack,
].map(named)
