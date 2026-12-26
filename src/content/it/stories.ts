import type { Cefr } from '../types.ts'
import type { CityStory } from '../en/stories.ts'

// The characters of the Italian trip, all different from the ones of the other courses.

export const CUSTOMS_OFFICERS: Record<Cefr, { name: string; about: string }> = {
  A1: { name: 'Sargento Iolanda, da ponte de São Borja', about: 'Depois das ruínas de São Miguel, a estrada cruza o rio Uruguai para a Argentina. Antes de levantar a cancela, ela confere todo o italiano que você juntou no Brasil dos imigrantes.' },
  A2: { name: 'Contramestre Nando, do porto de Fremantle', about: 'Neto de pescadores italianos, guarda a rampa do navio para o Mar Vermelho. Só sobe a bordo quem mostra, por escrito, todo o italiano da Argentina à Austrália.' },
  B1: { name: 'Inspetora Ornella, da fronteira de Chiasso', about: 'Tem um relógio em cada pulso e nenhuma pressa. Do outro lado da cancela está a Itália, e ela quer ver todo o italiano do trecho, do Mar Vermelho à Suíça.' },
  B2: { name: 'Centurião Massimo, do portão do Coliseu', about: 'Carimba o último visto da viagem com o cabo da espada. Antes, confere por escrito todo o italiano da Itália, do Lago de Como a Roma.' },
}

export const FINAL_BOSS = {
  icon: '📖',
  name: 'Dante e Virgílio, da Divina Comédia',
  about: 'Dante escreveu o livro que ajudou a formar o italiano; Virgílio foi o guia dele. Os dois esperam no centro do Coliseu e só mostram a saída a quem responde a tudo o que a viagem ensinou, do Brasil a Roma.',
}

export const STORIES: Record<string, CityStory> = {
  'it:a1:01': {
    boss: { name: 'Nonna Assunta, da cantina da esquina', icon: '👵🏻', about: 'Faz macarrão à mão todo domingo e fala com as mãos cheias de farinha. Tem na gaveta o mapa da estrada até Roma, mas só o entrega a quem conversar com ela em italiano até o café.' },
    curiosity: {
      pt: 'Você já fala um pouco de italiano sem saber: "tchau" vem de "ciao", e nhoque, lasanha e mozarela vêm de "gnocchi", "lasagna" e "mozzarella". Só que, na Itália, "ciao" também serve para dizer oi.',
      it: 'Parli già un po\' di italiano senza saperlo: « tchau » viene da « ciao », e « nhoque », « lasanha » e « mozarela » vengono da « gnocchi », « lasagna » e « mozzarella ». Però in Italia « ciao » si dice anche quando si arriva.',
    },
  },
}
