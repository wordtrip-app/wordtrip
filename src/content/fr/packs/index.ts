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
import { health3Pack } from './health3.ts'
import { sports3Pack } from './sports3.ts'
import { music3Pack } from './music3.ts'
import { work2Pack } from './work2.ts'
import { home2Pack } from './home2.ts'
import { school2Pack } from './school2.ts'
import { holidays2Pack } from './holidays2.ts'
import { grocery3Pack } from './grocery3.ts'
import { airport2Pack } from './airport2.ts'
import { salon2Pack } from './salon2.ts'
import { business1Pack } from './business1.ts'
import { tech1Pack } from './tech1.ts'
import { police1Pack } from './police1.ts'
import { street1Pack } from './street1.ts'
import { travel3Pack } from './travel3.ts'
import { chat1Pack } from './chat1.ts'
import { cinema1Pack } from './cinema1.ts'
import { foodWeather1Pack } from './foodWeather1.ts'
import { nightlife1Pack } from './nightlife1.ts'
import { mall2Pack } from './mall2.ts'
import { bible3Pack } from './bible3.ts'
import { bible4Pack } from './bible4.ts'
import { bible5Pack } from './bible5.ts'

/** "Tema · Título", the name shown outside the shelf. */
const named = (p: PackSource): Pack => ({ ...p, name: `${p.theme} · ${p.title}` })

/** Themed packs of the French shop, with the same slugs as the English ones (they share the pictures). */
export const packs: Pack[] = [
  sportsPack, hobbiesPack, musicPack, petsPack, clothesPack, familyPack, datingPack, health1Pack,
  grocery1Pack, travel1Pack, religion1Pack, bible1Pack, wildAnimalsPack, health2Pack, sports2Pack, music2Pack,
  family2Pack, dating2Pack, work1Pack, home1Pack, school1Pack, holidays1Pack, grocery2Pack, airport1Pack,
  salon1Pack, travel2Pack, mall1Pack, religion2Pack, bible2Pack, mind1Pack, life1Pack, kitchen1Pack,
  health3Pack, sports3Pack, music3Pack, work2Pack, home2Pack, school2Pack, holidays2Pack, grocery3Pack,
  airport2Pack, salon2Pack, business1Pack, tech1Pack, police1Pack, street1Pack, travel3Pack, chat1Pack,
  cinema1Pack, foodWeather1Pack, nightlife1Pack, mall2Pack, bible3Pack, bible4Pack, bible5Pack,
].map(named)
