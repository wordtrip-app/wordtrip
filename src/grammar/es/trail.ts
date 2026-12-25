import type { GrammarGroup } from '../trail.ts'
import type { SpanishRuleTopic } from './rules.ts'
import type { SpanishTense } from './tenses.ts'

type SpanishTopic = SpanishTense | SpanishRuleTopic
const c = (topic: SpanishTopic, short: string) => ({ topic, short })

/** The four groups of 📝 Gramática in the Spanish course, in trip order. */
export const SPANISH_GROUPS: GrammarGroup[] = [
  {
    id: 'tenses', icon: '⏳', name: 'Tempos verbais',
    about: 'Do presente ao condicional, com as pessoas que se usam na América Latina e na Espanha. O verbo muda mais que em inglês, mas quase sempre parecido com o português.',
    challenges: [
      c('presente', 'hablo, hablas, habla, hablamos, hablan: tú leva -s (tú comes).'), c('presente-irregular', 'cierro, duermo, pido: a vogal muda, menos em nosotros. E o yo de hago, tengo, salgo.'),
      c('gerundio', 'estar + -ando ou -iendo: estoy comiendo, está durmiendo.'), c('ir-a', 'Planos: voy A comer. O a é obrigatório.'), c('preterito', 'Ayer: hablé, comí, hizo, tuve, fui.'),
      c('imperfecto', 'Antes: hablaba, comía, era, iba, veía.'), c('futuro', 'Mañana: comeré, tendré, haré.'), c('perfecto', 'he comido, nunca "tengo comido"; hecho, dicho, puesto.'),
      c('imperativo', 'Com tú: come, haz. Com usted: coma, haga. Negativa: no comas.'), c('subjuntivo', 'Ojalá coma, es importante que venga: troca a vogal.'), c('condicional', 'O que você faria: comería, tendría, haría.'),
    ],
  },
  {
    id: 'rules', icon: '📐', name: 'Regrinhas',
    about: 'Onde o português atrapalha: gêneros trocados, muy e mucho, me gusta, o a de pessoa, por e para.',
    challenges: [
      c('gender', 'la leche, la sal, el viaje, el color: quase iguais, com o gênero trocado.'), c('articles', 'lo bueno, lo que quiero, al, del, el agua.'), c('plural', 'ciudades, hoteles, luces, canciones.'),
      c('ser-estar', 'Lugar é sempre com estar; evento, com ser.'), c('hay-estar', 'hay un banco (tem), el banco está (fica).'), c('muy-mucho', 'muy bonito, mucha gente, mucho mejor.'), c('possessive', 'mi casa, sem artigo; un amigo mío.'),
      c('gustar', 'me gusta el café, me gustan los perros, me duele la cabeza.'), c('apocope', 'buen día, primer piso, gran ciudad.'), c('prepositions', 'voy a comer, busco a Ana, en autobús.'), c('por-para', 'para = destino e objetivo; por = motivo, troca e passagem.'),
      c('comparative', 'más que, tan como, mejor, mayor, el más alto de.'), c('tu-usted', 'tú tienes, usted tiene, vos tenés, vosotros tenéis.'), c('indefinite', 'algo, alguien, nadie, ningún, tampoco.'), c('pronouns', 'lo veo, le escribo, se lo doy, dímelo.'),
    ],
  },
  {
    id: 'links', icon: '🔗', name: 'Conectivos',
    about: 'As palavras que ligam frases e ideias: são elas que fazem a fala de iniciante virar conversa.',
    challenges: [
      c('link-basic', 'y (e antes de i), o (u antes de o), pero, porque, por eso.'), c('link-sequence', 'primero, luego, después, al final; antes de e después de + verbo.'), c('link-contrast', 'sin embargo, aunque, en cambio; pero × sino.'),
      c('link-talk', 'además, por cierto, o sea, entonces, pues.'), c('link-formal', 'no obstante, por lo tanto, asimismo, debido a.'),
    ],
  },
  {
    id: 'traps', icon: '🪤', name: 'Armadilhas',
    about: 'Não é gramática, mas derruba muito brasileiro: sons que mudam a palavra, falsos cognatos, frases secas e palavras que ofendem em alguns países.',
    challenges: [
      c('pronunciation', 'año não é ano, perro não é pero, peine não é pene.'), c('false-friends', 'Parecem português, mas querem dizer outra coisa (embarazada = grávida).'), c('polite', 'Troque quiero por ¿Me da…? e use usted.'),
      c('country-words', 'coger, concha, bicho: inocentes num país, palavrão em outro.'),
    ],
  },
]
