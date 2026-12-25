// Spanish words that never become a card from a text or a song: articles, pronouns, prepositions,
// connectors and the forms of the most common verbs, which the first cities already teach.

const list = (text: string) => text.trim().split(/\s+/)

/** Left out of the words of a Passeio (detour/analyze.ts). */
export const SPANISH_STOPWORDS = list(`
  el la los las lo un una unos unas al del y e o u ni pero sino que si no sí a ante bajo con contra de desde
  en entre hacia hasta para por según sin sobre tras durante mediante yo tú vos usted él ella ello nosotros
  nosotras vosotros vosotras ustedes ellos ellas me te se nos os le les mí ti sí conmigo contigo consigo mi
  mis tu tus su sus nuestro nuestra nuestros nuestras vuestro vuestra vuestros vuestras mío mía míos mías tuyo
  tuya tuyos tuyas suyo suya suyos suyas este esta esto estos estas ese esa eso esos esas aquel aquella
  aquello aquellos aquellas quien quién quienes quiénes cual cuál cuales cuáles qué cuyo cuya cuyos cuyas
  donde dónde cuando cuándo como cómo cuanto cuánto cuanta cuánta cuantos cuántos cuantas cuántas porque
  aunque pues muy más menos mucho mucha muchos muchas poco poca pocos pocas tan tanto tanta tantos tantas
  todo toda todos todas otro otra otros otras algún alguno alguna algunos algunas ningún ninguno ninguna
  cada mismo misma mismos mismas tal tales ya aún todavía también tampoco siempre nunca jamás solo sólo
  así aquí ahí allí acá allá ahora entonces luego después antes bien mal casi uno dos tres
  soy eres es somos sois son era eras éramos eran fui fue fuiste fuimos fueron sea sean ser sido siendo será serán sería
  estoy estás está estamos están estaba estaban estuvo estar estado esté estén
  he has ha hemos han había habían haber habido hay hubo haya hayan habrá habría
  tengo tienes tiene tenemos tienen tenía tenían tuvo tener va van voy vas vamos ir iba iban
  puedo puedes puede podemos pueden podía poder pudo podría hace hacen hacer
`)

/** Never suggested in a song (still selectable), on top of the ones above. */
export const SPANISH_SONG_WORDS = [...SPANISH_STOPWORDS, ...list(`
  oh ay eh ah uh la na yeah hey baby bebé pa' pa quiero quieres quiere querer sé sabes sabe saber digo dices
  dice decir dime ven ver veo ves nada algo hoy ayer
`)]
