// Italian words that never become a card from a text or a song: articles, pronouns, prepositions,
// connectors and the forms of the most common verbs, which the first cities already teach.

const list = (text: string) => text.trim().split(/\s+/)

/** Left out of the words of a Passeio (detour/analyze.ts). */
export const ITALIAN_STOPWORDS = list(`
  il lo la i gli le l' un uno una un' e ed o od ma però anzi oppure né se che ch' chi cui non più meno anche pure neanche nemmeno neppure
  di d' a ad da in con su per tra fra senza sopra sotto verso contro dopo prima durante dentro fuori fino oltre secondo presso
  del dello della dei degli delle dell' al allo alla ai agli alle all' dal dallo dalla dai dagli dalle dall'
  nel nello nella nei negli nelle nell' sul sullo sulla sui sugli sulle sull' col coi
  quando come dove dov' perché quanto quanta quanti quante quale quali qual mentre siccome poiché affinché benché sebbene quindi dunque perciò
  io tu lui lei noi voi loro egli ella esso essa essi esse me te sé mi ti si ci vi ne c' m' t' s' v' n' glielo gliela glieli gliele gliene
  mio mia miei mie tuo tua tuoi tue suo sua suoi sue nostro nostra nostri nostre vostro vostra vostri vostre proprio propria propri proprie
  questo questa questi queste quest' quello quella quelli quelle quel quei quegli quell' ciò stesso stessa stessi stesse
  tutto tutta tutti tutte tutt' altro altra altri altre altr' ogni ognuno ognuna qualche qualcosa qualcuno qualcuna alcuno alcuna alcuni alcune nessuno nessuna nessun niente nulla
  molto molta molti molte poco poca pochi poche po' tanto tanta tanti tante troppo troppa troppi troppe così tale tali
  sempre mai già ancora ora adesso allora poi oggi ieri domani qui qua lì là ecco sì no bene male forse solo soltanto due tre
  essere sono sei è siamo siete ero eri era eravamo eravate erano sarò sarai sarà saremo sarete saranno sarei saresti sarebbe saremmo sareste sarebbero
  sia siano fui fu furono fosse fossero stato stata stati state essendo
  avere ho hai ha abbiamo avete hanno avevo avevi aveva avevamo avevate avevano avrò avrai avrà avremo avrete avranno avrei avresti avrebbe avremmo avreste avrebbero
  abbia abbiano ebbe ebbero avesse avessero avuto avendo
  andare vado vai va andiamo andate vanno andava andavano fare fa faccio fai facciamo fate fanno faceva facevano fatto
  potere posso puoi può possiamo potete possono poteva potevano potrebbe potrà dovere devo devi deve dobbiamo dovete devono doveva dovevano dovrebbe dovrà
  volere voglio vuoi vuole vogliamo volete vogliono voleva volevano stare sto stai sta stiamo stanno stava stavano
`)

/** Never suggested in a song (still selectable), on top of the ones above. */
export const ITALIAN_SONG_WORDS = [...ITALIAN_STOPWORDS, ...list(`
  oh ah eh ehi uh mmh na baby dai so sa sai sapere dire dico dici dice vieni viene venire vedi vede vedere
`)]
