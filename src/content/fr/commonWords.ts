// French words that never become a card from a text or a song: articles, pronouns, prepositions,
// connectors and the forms of the most common verbs, which the first cities already teach.

const list = (text: string) => text.trim().split(/\s+/)

/** Left out of the words of a Passeio (detour/analyze.ts). */
export const FRENCH_STOPWORDS = list(`
  le la les l' un une des du de d' au aux et ou où mais donc or ni car que qu' qui quoi dont si ne n' pas plus moins
  à en dans sur sous par pour avec sans chez vers entre contre depuis pendant avant après devant derrière dès
  jusque jusqu' jusqu'à lorsque lorsqu' puisque puisqu' parce parce-que quand comme comment pourquoi combien malgré selon
  je j' tu il elle on nous vous ils elles me m' te t' se s' lui leur leurs moi toi soi eux y ce c' ça cela ceci cet cette ces
  celui celle ceux celles celui-ci celle-ci celui-là celle-là mon ma mes ton ta tes son sa ses notre nos votre vos
  mien mienne tien tienne sien sienne nôtre vôtre quel quelle quels quelles lequel laquelle lesquels lesquelles auquel duquel
  tout toute tous toutes autre autres même mêmes aucun aucune chaque chacun chacune quelque quelques quelqu' plusieurs tel telle tels telles
  rien personne jamais toujours encore déjà aussi alors ainsi puis ensuite enfin très trop peu beaucoup assez tant tellement autant
  bien mal ici là là-bas voici voilà oui non peut-être deux trois maintenant hier aujourd'hui demain
  suis es est sommes êtes sont étais était étions étiez étaient serai seras sera serons serez seront serais serait seraient
  sois soit soyons soyez soient fus fut furent été étant être
  ai as a avons avez ont avais avait avions aviez avaient aurai auras aura aurons aurez auront aurais aurait auraient aie ait aient eu eut eurent ayant avoir
  vais vas va allons allez vont allait allaient aller fais fait faites font faisait faire
  peux peut pouvons pouvez peuvent pouvait pouvoir pourrait pourra pu dois doit devons devez doivent devait devoir dû faut fallait
`)

/** Never suggested in a song (still selectable), on top of the ones above. */
export const FRENCH_SONG_WORDS = [...FRENCH_STOPWORDS, ...list(`
  oh ah eh hé hey ouais na la ouh hum bébé baby t'es t'as y'a ya veux veut voulez vouloir sais sait savoir dis dit dire
  viens vient venir vois voit voir
`)]
