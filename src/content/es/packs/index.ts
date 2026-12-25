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
import { wildAnimalsPack } from './wildAnimals.ts'
import { health2Pack } from './health2.ts'
import { sports2Pack } from './sports2.ts'
import { music2Pack } from './music2.ts'
import { family2Pack } from './family2.ts'
import { dating2Pack } from './dating2.ts'
import { work1Pack } from './work1.ts'
import { home1Pack } from './home1.ts'
import { school1Pack } from './school1.ts'
import { holidays1Pack } from './holidays1.ts'
import { grocery2Pack } from './grocery2.ts'
import { airport1Pack } from './airport1.ts'
import { salon1Pack } from './salon1.ts'
import { travel2Pack } from './travel2.ts'
import { mall1Pack } from './mall1.ts'
import { religion2Pack } from './religion2.ts'
import { bible2Pack } from './bible2.ts'
import { mind1Pack } from './mind1.ts'
import { life1Pack } from './life1.ts'
import { kitchen1Pack } from './kitchen1.ts'

/** "Tema · Título", the name shown outside the shelf. */
const named = (p: PackSource): Pack => ({ ...p, name: `${p.theme} · ${p.title}` })

/** Themed packs of the Spanish shop, with the same slugs as the English ones (they share the pictures). */
export const packs: Pack[] = [
  sportsPack, hobbiesPack, musicPack, petsPack, clothesPack, familyPack, datingPack, health1Pack,
  grocery1Pack, travel1Pack, religion1Pack, bible1Pack, wildAnimalsPack, health2Pack, sports2Pack, music2Pack,
  family2Pack, dating2Pack, work1Pack, home1Pack, school1Pack, holidays1Pack, grocery2Pack, airport1Pack,
  salon1Pack, travel2Pack, mall1Pack, religion2Pack, bible2Pack, mind1Pack, life1Pack, kitchen1Pack,
].map(named)
