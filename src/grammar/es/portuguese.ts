import { present, type Person } from '../portuguese.ts'

// The Portuguese tenses that only the Spanish course translates (../portuguese.ts has the others):
// "Antes ella trabajaba en el centro." → "Antes ela trabalhava no centro."

type Four = [string, string, string, string]
const INDEX: Record<Person, number> = { eu: 0, ele: 1, nos: 2, eles: 3 }
const stem = (verb: string) => verb.slice(0, -2)

const IMPERFECT: Record<string, Four> = {
  ter: ['tinha', 'tinha', 'tínhamos', 'tinham'], vir: ['vinha', 'vinha', 'vínhamos', 'vinham'], pôr: ['punha', 'punha', 'púnhamos', 'punham'],
  sair: ['saía', 'saía', 'saíamos', 'saíam'],
}

export function imperfect(verb: string, person: Person): string {
  if (IMPERFECT[verb]) return IMPERFECT[verb][INDEX[person]]
  const [one, we, they] = verb.endsWith('ar') ? ['ava', 'ávamos', 'avam'] : ['ia', 'íamos', 'iam']
  return stem(verb) + [one, one, we, they][INDEX[person]]
}

const CONDITIONAL_STEM: Record<string, string> = { fazer: 'far', dizer: 'dir', trazer: 'trar', pôr: 'por' }

export const conditional = (verb: string, person: Person) => (CONDITIONAL_STEM[verb] ?? verb) + ['ia', 'ia', 'íamos', 'iam'][INDEX[person]]

const SUBJUNCTIVE: Record<string, Four> = { ir: ['vá', 'vá', 'vamos', 'vão'], dar: ['dê', 'dê', 'demos', 'deem'] }

/** Present subjunctive, which "você" also uses for orders: trabalhar → trabalhe, dizer → diga. */
export function subjunctive(verb: string, person: Person): string {
  if (SUBJUNCTIVE[verb]) return SUBJUNCTIVE[verb][INDEX[person]]
  if (verb.endsWith('ar')) {
    const s = stem(verb).replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/ç$/, 'c')
    return s + ['e', 'e', 'emos', 'em'][INDEX[person]]
  }
  return present(verb, 'eu').slice(0, -1) + ['a', 'a', 'amos', 'am'][INDEX[person]]
}
