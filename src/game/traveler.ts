import type { LanguageCode } from '../content/types.ts'
import type { CharacterChoice, PetChoice, Profile } from '../db/db.ts'
import { LANGUAGE } from '../language.ts'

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

/** The trip a character belongs to: 6 travelers, a dog and a cat each. English has two routes, to the US ('en') and to the UK. */
export type TeamTrip = LanguageCode | 'uk'
export const TEAM_TRIPS: readonly TeamTrip[] = ['en', 'uk', 'es', 'fr', 'it']

/** The teams a learner may pick from: the ones of every language started, in any of the courses. English opens both of its routes. */
export const openTeams = (started: LanguageCode[]): TeamTrip[] => TEAM_TRIPS.filter((trip) => started.includes(trip === 'uk' ? 'en' : trip))

/**
 * The illustrated travelers (developer mode until the map is released). Each has a default name,
 * used when the traveler leaves the name blank, the emoji character it stands for elsewhere and a
 * short story for the 👥 Personagens page. Ids are stable: the profile saves them (21 and 23 were
 * used by characters that left the app).
 */
export interface Traveler { id: number; trip: TeamTrip; name: string; character: CharacterChoice; about: string }

export const TRAVELERS: Traveler[] = [
  { id: 1, trip: 'en', name: 'Davi', character: 'male', about: 'Davi largou o emprego de entregador para ver o mundo de mochila nas costas. Aprendeu as primeiras palavras em inglês com letras de rap e jura que "sorry" é a mais útil de qualquer viagem.' },
  { id: 9, trip: 'en', name: 'Lucas', character: 'male', about: 'Lucas aprendeu as primeiras palavras em inglês nos videogames e agora quer jogar a viagem de verdade. Estudante de computação, leva o console portátil para as noites de estrada.' },
  { id: 11, trip: 'en', name: 'Gabriel', character: 'male', about: 'Gabriel é surfista de Saquarema e sonha pegar uma onda na Califórnia. Aprendeu inglês conversando com gringos na areia: "nice wave, bro!"' },
  { id: 5, trip: 'en', name: 'Lara', character: 'female', about: 'Lara nunca se perde: carrega a bússola do avô, que era caminhoneiro. Professora de geografia em Florianópolis, quer mostrar aos alunos uma foto de cada lugar que ensina.' },
  { id: 7, trip: 'en', name: 'Mei', character: 'female', about: 'Mei grava vídeos da viagem para o seu canal e legenda tudo em inglês para alcançar o mundo. Para ela, errar ao vivo também conta como aula.' },
  { id: 18, trip: 'en', name: 'Jéssica', character: 'female', about: 'Jéssica é jornalista em Brasília e fotografa tudo com a câmera antiga do pai. Quer entrevistar gente comum em cada cidade, em inglês.' },
  { id: 2, trip: 'uk', name: 'Beto', character: 'male', about: 'Beto não confia no GPS: viaja com mapa de papel e marca cada cidade com caneta. Fotógrafo de casamentos em Goiânia, juntou anos de economia para esperar, com a câmera na mão, a neblina sair do lago Ness.' },
  { id: 4, trip: 'uk', name: 'Rafa', character: 'male', about: 'Rafa toca violão num barzinho de Belo Horizonte e aprendeu a pronúncia cantando Beatles: errando, rindo e cantando de novo. O sonho dele é uma noite de microfone aberto em Liverpool.' },
  { id: 14, trip: 'uk', name: 'Júnior', character: 'male', about: 'Júnior é personal trainer em Curitiba e não perde um treino nem na estrada. Já sabe pedir "protein shake" em qualquer lugar, quer subir o Ben Nevis e fechar a viagem correndo em volta do Palácio de Buckingham.' },
  { id: 15, trip: 'uk', name: 'Luana', character: 'female', about: 'Luana é bióloga em Manaus e quer comparar a Amazônia com as savanas do Quênia. Lê artigos científicos em inglês e agora treina para conversar com quem cuida dos parques.' },
  { id: 16, trip: 'uk', name: 'Bia', character: 'female', about: 'Bia tem uma banda de rock em Porto Alegre e escreveu na capa da guitarra os nomes de Liverpool, Manchester e Londres. Aprendeu inglês com as letras das bandas que ama e quer ouvir cada sotaque ao vivo.' },
  { id: 17, trip: 'uk', name: 'Dona Rosa', character: 'female', about: 'Dona Rosa tem uma floricultura em Holambra e colhe uma flor em cada parada para enfeitar o motorhome. Sonha com os jardins ingleses e já treina para pedir "a cup of tea, please" sem gaguejar.' },
  { id: 12, trip: 'es', name: 'Antônio', character: 'male', about: 'Professor de história no Recife, Antônio lê sobre cada cidade antes de chegar. Quer ler Cervantes e García Márquez em espanhol, sem tradução.' },
  { id: 13, trip: 'es', name: 'Seu Tião', character: 'male', about: 'Seu Tião é pescador aposentado do Pantanal e nunca tinha saído do Brasil. Conta causos para quem quiser ouvir, agora em espanhol e com muita mímica.' },
  { id: 10, trip: 'es', name: 'Paulo', character: 'male', about: 'Paulo viaja desde os anos 80 e ainda faz o sinal de paz e amor em toda foto. Artesão em Arraial d\'Ajuda, troca pulseiras por histórias e sonha com a feira hippie de Ibiza.' },
  { id: 6, trip: 'es', name: 'Zélia', character: 'female', about: 'Zélia faz amigo em qualquer fila. Cozinheira de mão cheia em Salvador, leva temperos na bolsa para trocar receitas pelo caminho e já diz "¡qué rico!" com orgulho.' },
  { id: 8, trip: 'es', name: 'Cida', character: 'female', about: 'Cida se aposentou dos Correios e escreve um diário de viagem à mão, com uma palavra nova em espanhol por página. De cada cidade, manda um cartão-postal para os netos.' },
  { id: 24, trip: 'es', name: 'Maitê', character: 'female', about: 'Maitê é professora de dança em Fortaleza e coleciona um passo de cada lugar por onde passa. Já tem forró, tango e salsa. Falta o flamenco, direto de Sevilha.' },
  { id: 22, trip: 'fr', name: 'Otávio', character: 'male', about: 'Otávio estuda arquitetura em Curitiba e desenha no caderno tudo o que vê. Juntou dinheiro fazendo caricaturas na feira e reservou as últimas páginas para a Notre-Dame e a Torre Eiffel.' },
  { id: 3, trip: 'fr', name: 'Kenji', character: 'male', about: 'Neto de imigrantes japoneses do interior de São Paulo, Kenji fala português e japonês e agora treina o "bonjour" todo dia. Aos 78 anos, acena para todo mundo na estrada e diz que a idade só serve para ter mais histórias.' },
  { id: 25, trip: 'fr', name: 'Ícaro', character: 'male', about: 'Ícaro dança nas ruas de Salvador desde menino e viaja com o fone no pescoço, pronto para a próxima batida. Aprende francês com rap e quer dançar em Dakar, em Marselha e diante da Torre Eiffel.' },
  { id: 19, trip: 'fr', name: 'Samira', character: 'female', about: 'Filha de libaneses de Foz do Iguaçu, Samira ouvia a avó misturar árabe e francês na mesma frase. Agora quer entender tudo. Não viaja sem um livro e um chá quente, e conta os dias para o de menta, no Marrocos.' },
  { id: 20, trip: 'fr', name: 'Dona Tereza', character: 'female', about: 'Dona Tereza cuida de bonsais há 40 anos e levou o menor deles na viagem: quer mostrar a ele os jardins de Versalhes. Paciente como as plantas, estuda francês um pouquinho por dia, sem pular nenhum.' },
  { id: 26, trip: 'fr', name: 'Naomi', character: 'female', about: 'Naomi toca saxofone nas feiras de São Paulo e ganhou a boina vermelha de uma professora de francês. Troca uma música por uma palavra nova em cada parada e já escolheu a última: uma canção em Montmartre.' },
  { id: 27, trip: 'it', name: 'Seu Aldo', character: 'male', about: 'Seu Aldo é barbeiro no Bixiga, em São Paulo, e canta ópera enquanto corta cabelo. Sabe as letras de cor, mas nunca entendeu metade. Agora estuda italiano para descobrir, enfim, o que andou cantando.' },
  { id: 28, trip: 'it', name: 'Tobias', character: 'male', about: 'Tobias é mecânico em Betim e conserta de tudo: caminhão, liquidificador e coração partido. Cresceu cercado de motores italianos e quer conhecer Turim, a cidade dos carros. O motorhome nunca esteve tão bem cuidado.' },
  { id: 29, trip: 'it', name: 'Enzo', character: 'male', about: 'Enzo gira a massa no dedo desde os 15 anos, na pizzaria da família, em Bento Gonçalves. Vai a Nápoles aprender com os mestres e já deixou três pizzas grudadas no teto do motorhome.' },
  { id: 30, trip: 'it', name: 'Dona Filomena', character: 'female', about: 'Dona Filomena é tricampeã de bocha em Caxias do Sul e não aceita perder nem par ou ímpar. Pisca para o adversário antes de cada jogada e quer desafiar os aposentados de cada praça da Itália.' },
  { id: 31, trip: 'it', name: 'Ayla', character: 'female', about: 'Ayla restaura santos e anjos de madeira nas igrejas de Ouro Preto. Trouxe um anjinho para terminar no caminho e sonha em ver de perto as obras de Florença. Diz que aprender italiano é igual a restaurar: com calma, camada por camada.' },
  { id: 32, trip: 'it', name: 'Soraia', character: 'female', about: 'Soraia já cruzou o Brasil de moto e só trocou o guidão pelo motorhome porque a estrada desta vez é longa demais. Leva o capacete assim mesmo: vai alugar uma vespa e fazer as curvas da Costa Amalfitana.' },
]

export type PetKind = 'dog' | 'cat'

/**
 * The illustrated pets, with a default name and a short story each (developer mode until the map
 * is released). Ids are stable: the profile saves them (dog, cat, dalmatian, german-shepherd, persian,
 * maine-coon, bengal and sphynx were used by pets that left the app). `file` is the picture in
 * public/mapa/v2/personagens/.
 */
export interface PetBreed { id: string; trip: TeamTrip; kind: PetKind; breed: string; name: string; file: string; about: string }

export const PET_BREEDS: PetBreed[] = [
  { id: 'yorkshire', trip: 'en', kind: 'dog', breed: 'Yorkshire', name: 'Margot', file: 'cachorro-yorkshire', about: 'Margot é pequena no tamanho e enorme na personalidade. Tem um laço para cada dia da semana e late para cachorro de qualquer tamanho.' },
  { id: 'black-cat', trip: 'en', kind: 'cat', breed: 'Gato preto', name: 'Noir', file: 'gato-preto', about: 'Noir carrega uma lua na coleira e só acorda de verdade quando ela aparece. Dizem que gato preto dá azar, mas desde que ele embarcou o motorhome nunca furou um pneu.' },
  { id: 'border-collie', trip: 'uk', kind: 'dog', breed: 'Border collie', name: 'Luna', file: 'cachorro-border-collie', about: 'O border collie nasceu na fronteira entre a Inglaterra e a Escócia e tem fama de ser o cachorro mais inteligente do mundo. Luna aprende comando novo em inglês mais rápido que muita gente.' },
  { id: 'british-shorthair', trip: 'uk', kind: 'cat', breed: 'British shorthair', name: 'Tim Maia', file: 'gato-british-shorthair', about: 'Tim Maia tem bochechas redondas, gravata de lorde e um ronronar tão grave que parece cantar. A raça é britânica, então ele exige silêncio na hora da soneca e do chá.' },
  { id: 'golden', trip: 'es', kind: 'dog', breed: 'Golden retriever', name: 'Thor', file: 'cachorro-golden', about: 'Thor acha que todo mundo é seu amigo. Pula em qualquer água que encontra, do mar do Caribe ao lago Titicaca, e depois se sacode bem do lado de quem está seco.' },
  { id: 'siamese', trip: 'es', kind: 'cat', breed: 'Siamês', name: 'Chantilly', file: 'gato-siames', about: 'Chantilly conversa o dia inteiro e responde a tudo com um miado comprido. O guizo da coleira avisa que ela está chegando, quase sempre atrás do atum de alguém.' },
  { id: 'french-bulldog', trip: 'fr', kind: 'dog', breed: 'Buldogue francês', name: 'Croissant', file: 'cachorro-buldogue-frances', about: 'Croissant ronca mais alto que o motor do motorhome. Dizem que a raça ficou famosa nas ruas de Paris, e ele viaja com o lenço xadrez no pescoço, pronto para um piquenique.' },
  { id: 'calico', trip: 'fr', kind: 'cat', breed: 'Gata tricolor', name: 'Colombina', file: 'gato-tricolor', about: 'Colombina tem três cores e uma gola de teatro que não tira nem para dormir. Quase todo gato tricolor é fêmea, e ela age como se fosse a estrela do espetáculo.' },
  { id: 'italian-greyhound', trip: 'it', kind: 'dog', breed: 'Galgo italiano', name: 'Grissina', file: 'cachorro-galgo', about: 'Grissina é fina como um grissini, o palitinho de pão de Turim. Corre como o vento, mas treme com qualquer brisa, por isso não larga o suéter de flocos de neve.' },
  { id: 'tuxedo-cat', trip: 'it', kind: 'cat', breed: 'Gato frajola', name: 'Conte', file: 'gato-frajola', about: 'Conte já nasceu de fraque e só falta a cartola. Levanta a patinha como quem cumprimenta os convidados e só come se o prato estiver limpo e bem servido.' },
]

export const petBreed = (id: string | undefined): PetBreed | undefined => PET_BREEDS.find((p) => p.id === id)

/** Default pet names, used when the pet's name is left blank. */
export const PET_NAMES: Record<Exclude<PetChoice, 'none'>, string> = { dog: 'Caramelo', cat: 'Mia' }

/**
 * The traveler's illustrated character. A profile from before the drawings (only the 🧔 or 👩 emoji),
 * or with a character that left the app, gets the first one like it in the team of the trip.
 */
export function travelerOf(profile: Pick<Profile, 'traveler' | 'character'>, trip: TeamTrip = LANGUAGE): number {
  if (profile.traveler && TRAVELERS.some((t) => t.id === profile.traveler)) return profile.traveler
  return TRAVELERS.find((t) => t.trip === trip && t.character === (profile.character === 'female' ? 'female' : 'male'))!.id
}

/** The main pet (Pet 1, on the profile picture): the breed saved, or the dog or cat of the trip's team when none is saved or it left the app. */
export function mainPetOf(profile: Pick<Profile, 'pet' | 'petBreed'>, trip: TeamTrip = LANGUAGE): PetBreed | null {
  if (profile.pet === 'none') return null
  const saved = petBreed(profile.petBreed)
  return saved && saved.kind === profile.pet ? saved : PET_BREEDS.find((p) => p.trip === trip && p.kind === profile.pet)!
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
