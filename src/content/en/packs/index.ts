import type { Pack } from '../../types.ts'
import { clothesPack } from './clothes.ts'
import { datingPack } from './dating.ts'
import { familyPack } from './family.ts'
import { health1Pack } from './health1.ts'
import { hobbiesPack } from './hobbies.ts'
import { musicPack } from './music.ts'
import { petsPack } from './pets.ts'
import { sportsPack } from './sports.ts'
import { wildAnimalsPack } from './wildAnimals.ts'
import { health2Pack } from './health2.ts'
import { health3Pack } from './health3.ts'
import { health4Pack } from './health4.ts'
import { sports2Pack } from './sports2.ts'
import { sports3Pack } from './sports3.ts'
import { sports4Pack } from './sports4.ts'

/** Themed packs sold at the shop ("Parada no posto"), in shelf order. */
export const packs: Pack[] = [sportsPack, hobbiesPack, musicPack, petsPack, clothesPack, familyPack, datingPack, health1Pack, wildAnimalsPack, health2Pack, health3Pack, health4Pack, sports2Pack, sports3Pack, sports4Pack]
