import type { LanguageCode } from '../content/types.ts'
import type { CharacterChoice, PetChoice, Profile } from '../db/db.ts'

// Choices for the traveler, used by the first-launch setup, the map and Ajustes.

export const CHARACTERS: { value: CharacterChoice; icon: string; label: string }[] = [
  { value: 'male', icon: '🧔', label: 'Viajante' },
  { value: 'female', icon: '👩', label: 'Viajante' },
]

export const PETS: { value: PetChoice; icon: string; label: string }[] = [
  { value: 'dog', icon: '🐶', label: 'Cachorro' },
  { value: 'cat', icon: '🐱', label: 'Gato' },
  { value: 'none', icon: '🚫', label: 'Sem pet' },
]

export const characterIcon = (c: CharacterChoice) => CHARACTERS.find((x) => x.value === c)?.icon ?? '🧑'
export const petIcon = (p: PetChoice) => (p === 'none' ? '' : PETS.find((x) => x.value === p)?.icon ?? '')

/** The trip a character belongs to: 12 travelers and 6 pets each. French and Italian have no team of their own yet. */
export type TeamTrip = 'en' | 'es'

/** The teams a learner may pick from: the ones of every language started, in any of the courses. French or Italian opens both. */
export const openTeams = (started: LanguageCode[]): TeamTrip[] =>
  (['en', 'es'] as const).filter((trip) => started.includes(trip) || started.includes('fr') || started.includes('it'))

/** Who travels before the learner picks: someone of the trip's own team. */
export const STARTER_TEAM: Record<LanguageCode, Pick<Profile, 'traveler' | 'petBreed'>> = {
  en: { traveler: 1 }, es: { traveler: 3, petBreed: 'yorkshire' }, fr: { traveler: 1 }, it: { traveler: 1 },
}

/**
 * The illustrated travelers (developer mode until the map is released). Each has a default name,
 * used when the traveler leaves the name blank, the emoji character it stands for elsewhere and a
 * short story for the 👥 Personagens page. Ids are stable: the profile saves them.
 */
export interface Traveler { id: number; trip: TeamTrip; name: string; character: CharacterChoice; about: string }

export const TRAVELERS: Traveler[] = [
  { id: 1, trip: 'en', name: 'Davi', character: 'male', about: 'Davi largou o emprego de entregador para ver o mundo de mochila nas costas. Aprendeu as primeiras palavras em inglês com letras de rap e jura que "sorry" é a mais útil de qualquer viagem.' },
  { id: 2, trip: 'en', name: 'Beto', character: 'male', about: 'Beto não confia no GPS: viaja com mapa de papel e marca cada cidade com caneta. Fotógrafo de casamentos em Goiânia, juntou anos de economia para fotografar as Américas inteiras.' },
  { id: 3, trip: 'es', name: 'Kenji', character: 'male', about: 'Neto de imigrantes japoneses do interior de São Paulo, Kenji fala português e japonês e agora treina o espanhol todo dia. Aos 78 anos, diz que a idade só serve para ter mais histórias para contar.' },
  { id: 4, trip: 'en', name: 'Rafa', character: 'male', about: 'Rafa toca violão num barzinho de Belo Horizonte e sonha com uma noite de microfone aberto em Nashville. Aprendeu a pronúncia cantando Beatles: errando, rindo e cantando de novo.' },
  { id: 5, trip: 'en', name: 'Lara', character: 'female', about: 'Lara nunca se perde: carrega a bússola do avô, que era caminhoneiro. Professora de geografia em Florianópolis, quer mostrar aos alunos uma foto de cada lugar que ensina.' },
  { id: 6, trip: 'es', name: 'Zélia', character: 'female', about: 'Zélia faz amigo em qualquer fila. Cozinheira de mão cheia em Salvador, leva temperos na bolsa para trocar receitas pelo caminho e já diz "¡qué rico!" com orgulho.' },
  { id: 7, trip: 'en', name: 'Mei', character: 'female', about: 'Mei grava vídeos da viagem para o seu canal e legenda tudo em inglês para alcançar o mundo. Para ela, errar ao vivo também conta como aula.' },
  { id: 8, trip: 'es', name: 'Cida', character: 'female', about: 'Cida se aposentou dos Correios e escreve um diário de viagem à mão, com uma palavra nova em espanhol por página. De cada cidade, manda um cartão-postal para os netos.' },
  { id: 9, trip: 'en', name: 'Lucas', character: 'male', about: 'Lucas aprendeu as primeiras palavras em inglês nos videogames e agora quer jogar a viagem de verdade. Estudante de computação, leva o console portátil para as noites de estrada.' },
  { id: 10, trip: 'es', name: 'Paulo', character: 'male', about: 'Paulo viaja desde os anos 80 e ainda faz o sinal de paz e amor em toda foto. Artesão em Arraial d\'Ajuda, troca pulseiras por histórias e sonha com a feira hippie de Ibiza.' },
  { id: 11, trip: 'en', name: 'Gabriel', character: 'male', about: 'Gabriel é surfista de Saquarema e sonha pegar uma onda na Califórnia. Aprendeu inglês conversando com gringos na areia: "nice wave, bro!"' },
  { id: 12, trip: 'es', name: 'Antônio', character: 'male', about: 'Professor de história no Recife, Antônio lê sobre cada cidade antes de chegar. Quer ler Cervantes e García Márquez em espanhol, sem tradução.' },
  { id: 13, trip: 'es', name: 'Seu Tião', character: 'male', about: 'Seu Tião é pescador aposentado do Pantanal e nunca tinha saído do Brasil. Conta causos para quem quiser ouvir, agora em espanhol e com muita mímica.' },
  { id: 14, trip: 'en', name: 'Júnior', character: 'male', about: 'Júnior é personal trainer em Curitiba e não perde um treino nem na estrada. Já sabe pedir "protein shake" em qualquer lanchonete e quer correr a maratona de Nova York.' },
  { id: 15, trip: 'en', name: 'Luana', character: 'female', about: 'Luana é bióloga em Manaus e quer comparar a Amazônia com os parques nacionais dos Estados Unidos. Lê artigos científicos em inglês e agora treina para conversar.' },
  { id: 16, trip: 'en', name: 'Bia', character: 'female', about: 'Bia tem uma banda de rock em Porto Alegre e quer conhecer os palcos onde o rock nasceu. Aprendeu inglês com as letras das bandas que ama.' },
  { id: 17, trip: 'es', name: 'Dona Rosa', character: 'female', about: 'Dona Rosa tem uma floricultura em Holambra e colhe uma flor em cada parada para enfeitar o motorhome. Quer ver os pátios floridos de Córdoba na primavera.' },
  { id: 18, trip: 'en', name: 'Jéssica', character: 'female', about: 'Jéssica é jornalista em Brasília e fotografa tudo com a câmera antiga do pai. Quer entrevistar gente comum em cada cidade, em inglês.' },
  { id: 19, trip: 'es', name: 'Samira', character: 'female', about: 'Filha de libaneses de Foz do Iguaçu, Samira fala árabe e português e cresceu ouvindo espanhol do outro lado da ponte. Agora quer falar também. Não viaja sem um livro e um chá quente.' },
  { id: 20, trip: 'es', name: 'Dona Tereza', character: 'female', about: 'Dona Tereza cuida de bonsais há 40 anos e levou o menor deles na viagem. Paciente como as plantas, estuda espanhol um pouquinho por dia, sem pular nenhum.' },
  { id: 21, trip: 'en', name: 'Dora', character: 'female', about: 'Dora é guia de ecoturismo na Chapada Diamantina e vive com o binóculo no pescoço. Quer ver um urso de verdade no Alasca, mas de bem longe.' },
  { id: 22, trip: 'es', name: 'Otávio', character: 'male', about: 'Otávio estuda arquitetura em Curitiba e desenha no caderno tudo o que vê. Juntou dinheiro fazendo caricaturas na feira para ver de perto as obras de Gaudí, em Barcelona.' },
  { id: 23, trip: 'es', name: 'Caíque', character: 'male', about: 'Caíque é lateral de um time de várzea em Belém e leva a bola na viagem para jogar uma partida em cada país. O sonho dele é assistir a um clássico em Madri.' },
  { id: 24, trip: 'es', name: 'Maitê', character: 'female', about: 'Maitê é professora de dança em Fortaleza e coleciona um passo de cada lugar por onde passa. Já tem forró, tango e salsa. Falta o flamenco, direto de Sevilha.' },
]

export type PetKind = 'dog' | 'cat'

/**
 * The illustrated pets, with a default name and a short story each (developer mode until the map
 * is released). The first two are the dog and the cat of the old pet choice. Ids are stable: the
 * profile saves them. `file` is the picture in public/mapa/personagens/.
 */
export interface PetBreed { id: string; trip: TeamTrip; kind: PetKind; breed: string; name: string; file: string; about: string }

export const PET_BREEDS: PetBreed[] = [
  { id: 'dog', trip: 'en', kind: 'dog', breed: 'Vira-lata caramelo', name: 'Caramelo', file: 'cachorro', about: 'O vira-lata caramelo é quase um símbolo do Brasil. Caramelo late para todo motorhome que passa e já entende "sit" e "good boy".' },
  { id: 'golden', trip: 'en', kind: 'dog', breed: 'Golden retriever', name: 'Thor', file: 'cachorro-golden', about: 'Thor acha que todo mundo é seu amigo. Pula em qualquer lago que encontra, até nos gelados do Canadá.' },
  { id: 'yorkshire', trip: 'es', kind: 'dog', breed: 'Yorkshire', name: 'Margot', file: 'cachorro-yorkshire', about: 'Margot é pequena no tamanho e enorme na personalidade. Tem um laço para cada dia da semana e late para cachorro de qualquer tamanho.' },
  { id: 'dalmatian', trip: 'es', kind: 'dog', breed: 'Dálmata', name: 'Pingo', file: 'cachorro-dalmata', about: 'Pingo adora correr ao lado do motorhome nas paradas. Já tentou contar as próprias pintas e desistiu na 47.' },
  { id: 'border-collie', trip: 'en', kind: 'dog', breed: 'Border collie', name: 'Luna', file: 'cachorro-border-collie', about: 'O border collie tem fama de ser o cachorro mais inteligente do mundo. Luna aprende comando novo em inglês mais rápido que muita gente.' },
  { id: 'german-shepherd', trip: 'es', kind: 'dog', breed: 'Pastor alemão', name: 'Rex', file: 'cachorro-pastor-alemao', about: 'Rex ainda é filhote, mas já se acha o segurança do motorhome. Não larga a bolinha de tênis por nada.' },
  { id: 'cat', trip: 'en', kind: 'cat', breed: 'Gato malhado', name: 'Mia', file: 'gato', about: 'Mia dorme no painel do motorhome, bem no sol. Só acorda para comer e para ver as cidades passando pela janela.' },
  { id: 'persian', trip: 'es', kind: 'cat', breed: 'Persa', name: 'Mel', file: 'gato-persa', about: 'Mel exige escova todo dia, até na estrada. Só desce do motorhome se o tapete estiver limpinho.' },
  { id: 'maine-coon', trip: 'en', kind: 'cat', breed: 'Maine coon', name: 'Simba', file: 'gato-maine-coon', about: 'O maine coon é uma das maiores raças de gato do mundo e nasceu no estado do Maine, nos Estados Unidos. Para o Simba, a viagem é uma volta para casa.' },
  { id: 'bengal', trip: 'es', kind: 'cat', breed: 'Bengal', name: 'Pipoca', file: 'gato-bengal', about: 'Pipoca tem pelo de oncinha e energia de sobra. Pula do armário para a mesa do motorhome sem errar nunca.' },
  { id: 'british-shorthair', trip: 'en', kind: 'cat', breed: 'British shorthair', name: 'Tim Maia', file: 'gato-british-shorthair', about: 'Tim Maia tem bochechas redondas e um ronronar tão grave que parece cantar. Exige silêncio na hora da soneca.' },
  { id: 'sphynx', trip: 'es', kind: 'cat', breed: 'Sphynx', name: 'Fifi', file: 'gato-sphynx', about: 'Fifi é uma gatinha sem pelo e, por isso, adora um suéter. Brinca com o novelo de lã que alguém sempre tricota na estrada.' },
]

export const petBreed = (id: string | undefined): PetBreed | undefined => PET_BREEDS.find((p) => p.id === id)

/** Default pet names, used when the pet's name is left blank. */
export const PET_NAMES: Record<Exclude<PetChoice, 'none'>, string> = { dog: 'Caramelo', cat: 'Mia' }

/** The traveler's illustrated character; a profile from before the drawings maps from its emoji (🧔 → 2, 👩 → 5). */
export function travelerOf(profile: Pick<Profile, 'traveler' | 'character'>): number {
  if (profile.traveler && TRAVELERS.some((t) => t.id === profile.traveler)) return profile.traveler
  return profile.character === 'female' ? 5 : 2
}

/** The main pet (Pet 1, on the profile picture): the breed saved, or the plain dog or cat of a profile from before the breeds. */
export function mainPetOf(profile: Pick<Profile, 'pet' | 'petBreed'>): PetBreed | null {
  if (profile.pet === 'none') return null
  const saved = petBreed(profile.petBreed)
  return saved && saved.kind === profile.pet ? saved : petBreed(profile.pet)!
}

/** The second pet (Pet 2), only with a main pet and never the same one. */
export function secondPetOf(profile: Pick<Profile, 'pet' | 'petBreed' | 'pet2'>): PetBreed | null {
  const main = mainPetOf(profile)
  const second = petBreed(profile.pet2)
  return main && second && second.id !== main.id ? second : null
}

/** The co-pilot, never the same traveler as the driver. */
export function copilotOf(profile: Pick<Profile, 'traveler' | 'character' | 'copilot'>): Traveler | null {
  const copilot = TRAVELERS.find((t) => t.id === profile.copilot)
  return copilot && copilot.id !== travelerOf(profile) ? copilot : null
}

/** What the co-pilot is called: the name typed, or the character's. */
export const copilotNameOf = (profile: Pick<Profile, 'traveler' | 'character' | 'copilot' | 'copilotName'>): string | undefined => {
  const copilot = copilotOf(profile)
  return copilot ? profile.copilotName?.trim() || copilot.name : undefined
}

/** What Pet 2 is called: the name typed, or the character's. */
export const secondPetNameOf = (profile: Pick<Profile, 'pet' | 'petBreed' | 'pet2' | 'pet2Name'>): string | undefined => {
  const pet = secondPetOf(profile)
  return pet ? profile.pet2Name?.trim() || pet.name : undefined
}

/** The name to save: what was typed, or the chosen traveler's default name. */
export const defaultTravelerName = (typed: string, traveler: number): string =>
  typed.trim() || (TRAVELERS.find((t) => t.id === traveler)?.name ?? 'Viajante')

/** The pet's name to save: what was typed, or the default name of the pet (none without a pet). */
export const defaultPetName = (typed: string | undefined, pet: PetChoice): string | undefined =>
  pet === 'none' ? undefined : typed?.trim() || PET_NAMES[pet]

/** The four seats of the travel team, as the 🎮 Escolher bar shows them. */
export type TeamSlot = 'driver' | 'copilot' | 'pet1' | 'pet2'
/** What the team picker reads and changes: the profile, or the setup's draft of it. */
export type TeamDraft = Pick<Profile, 'name' | 'traveler' | 'character' | 'copilot' | 'copilotName' | 'pet' | 'petBreed' | 'pet2' | 'petName' | 'pet2Name'>

/** Who sits in each seat now, by the pickers' keys (t5 for traveler 5, the pet breed's id). */
export function teamKeys(team: TeamDraft): Record<TeamSlot, string | undefined> {
  const copilot = copilotOf(team)
  return { driver: `t${travelerOf(team)}`, copilot: copilot ? `t${copilot.id}` : undefined, pet1: mainPetOf(team)?.id, pet2: secondPetOf(team)?.id }
}

/** The change of choosing key (undefined = nobody) for a seat. Names left at the old default follow the new character. */
export function pickPatch(team: TeamDraft, slot: TeamSlot, key: string | undefined): Partial<TeamDraft> {
  const patch: Partial<TeamDraft> = {}
  if (slot === 'driver') {
    const t = TRAVELERS.find((x) => `t${x.id}` === key)
    if (!t) return patch
    const before = TRAVELERS.find((x) => x.id === travelerOf(team))
    patch.traveler = t.id
    patch.character = t.character
    if (!team.name.trim() || team.name === before?.name) patch.name = t.name
  } else if (slot === 'copilot') {
    patch.copilot = key ? Number(key.slice(1)) : undefined
    if (!key) patch.copilotName = undefined
  } else if (slot === 'pet1') {
    const before = mainPetOf(team)
    // Without Pet 1, Pet 2 (if any) moves up.
    const pet = key ? petBreed(key) ?? null : secondPetOf(team)
    patch.pet = pet ? pet.kind : 'none'
    patch.petBreed = pet?.id
    if (!key) {
      patch.pet2 = undefined
      patch.pet2Name = undefined
    }
    const keepName = key && team.petName?.trim() && team.petName !== before?.name
    patch.petName = pet ? (keepName ? team.petName : key ? pet.name : secondPetNameOf(team)) : undefined
  } else {
    patch.pet2 = key
    if (!key) patch.pet2Name = undefined
  }
  return patch
}
