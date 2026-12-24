import type { Cefr } from '../types.ts'
import type { CityStory } from '../en/stories.ts'

// The characters of the Spanish trip, all different from the English ones.

export const CUSTOMS_OFFICERS: Record<Cefr, { name: string; about: string }> = {
  A1: { name: 'Agente Graciela, da aduana uruguaia', about: 'Antes de o motorhome embarcar no rio da Prata, ela confere a bagagem e todo o espanhol que você aprendeu no Brasil, no Paraguai e no Uruguai.' },
  A2: { name: 'Fiscal Wayra, da aduana do Peru', about: 'Na saída para o Equador, abre a mala e o caderno: quer ver por escrito todo o espanhol do trecho, da Argentina a Nazca.' },
  B1: { name: 'Capitão Evaristo, do porto de Veracruz', about: 'Ninguém sobe no navio para a Espanha sem a prova dele: todo o espanhol do trecho, do Equador ao México.' },
  B2: { name: 'Dona Leocádia, guardiã da porta de Toledo', about: 'Carimba o último visto da viagem. Antes, confere por escrito todo o espanhol da Espanha, de Tenerife a Toledo.' },
}

export const FINAL_BOSS = {
  icon: '🐴',
  name: 'Dom Quixote e Sancho Pança, de La Mancha',
  about: 'O cavaleiro e o escudeiro esperam ao lado dos moinhos. Dom Quixote jura que você é um gigante; para convencê-lo, só respondendo a tudo o que a viagem ensinou, do Brasil a Toledo.',
}

export const STORIES: Record<string, CityStory> = {
  'es:a1:01': {
    boss: { name: 'Seu Ramiro, da banca de jornal', icon: '🧔🏽', about: 'Uruguaio que mora no bairro há 40 anos, ele guarda o último mapa da América do Sul. Só entrega a quem contar, em espanhol, para onde vai.' },
    curiosity: {
      pt: 'Cerca de nove em cada dez palavras do espanhol têm uma parente no português. O desafio está nas que enganam: em espanhol, "exquisito" é delicioso, "vaso" é copo e "apellido" é sobrenome.',
      es: 'Unas nueve de cada diez palabras del español tienen una pariente en portugués. El reto está en las que engañan: "exquisito" en español es delicioso, "vaso" es "copo" y "apellido" es "sobrenome".',
    },
  },
}
