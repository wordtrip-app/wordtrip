import { card, cards } from './helpers.ts'

// 🕵️ Chi sono? · Objetos de casa: things of the house, with the moka and the bidet of every Italian home. Ids are stable.

export const HOME = cards('home', [
  card('refrigerator', 'Frigorifero', 'geladeira · no dia a dia: frigo', ['Frigo'], `
    Prima di me, si comprava il ghiaccio in blocchi.
    Faccio un piccolo rumore anche di notte.
    Porto calamite di tutte le città che hai visitato.
    Ho una luce che si accende quando mi apri.
    Qualcuno mi apre, guarda dentro e mi richiude senza prendere niente.
    Se lasci la mia porta aperta, suono.
    Ho un cassetto per la verdura.
    Il mio vicino di sopra fa il ghiaccio.
    Conservo il latte e le uova.
    Sono l'elettrodomestico più freddo della cucina.`),
  card('oven', 'Forno', 'forno', ['Forno elettrico'], `
    Anche il negozio del panettiere ha il mio nome.
    Se fa molto caldo in una stanza, la gente parla di me.
    Ho una finestra, ma non per guardare fuori.
    Posso essere a legna, a gas o elettrico.
    Per toccare quello che esce da me ci vogliono i guanti.
    Mi devi accendere prima, perché mi serve tempo.
    Hansel e Gretel ci hanno spinto dentro una strega.
    Arrivo facilmente a duecento gradi.
    Le lasagne passano da me prima di arrivare in tavola.
    Cuocio torte, pane e pizze.`),
  card('moka', 'Moka', 'cafeteira italiana', ['Caffettiera', 'Macchinetta del caffè'], `
    Mi ha inventata un signore di nome Bialetti, nel 1933.
    Un omino con i baffi mi fa pubblicità.
    Porto il nome di una città dello Yemen.
    Sono esposta anche nei musei di design.
    Non lavarmi mai con il sapone, dice la nonna.
    Ho otto lati e una vita sottile.
    Mi devi svitare per riempirmi.
    Lavoro sul fuoco, per pochi minuti.
    Quando ho finito, brontolo.
    Ogni mattina preparo l'espresso di casa.`),
  card('washing-machine', 'Lavatrice', 'máquina de lavar roupa', ['La lavatrice'], `
    Mangio i calzini: ne metti due, ne esce uno.
    Quando sono all'ultima fase, ballo per la stanza.
    Ho un oblò, come una nave.
    Se ci metti un maglione di lana, forse esce per un bambino.
    Prima di me, le donne andavano al fiume.
    Ho un cassetto per il detersivo.
    Separa i colori, se non vuoi tutto rosa!
    Giro, giro, giro.
    Ho programmi per il cotone e per i delicati.
    Lavo i vestiti.`),
  card('vacuum-cleaner', 'Aspirapolvere', 'aspirador de pó', [], `
    Al plurale il mio nome non cambia.
    Il cane di casa mi odia.
    Ho un sacchetto che ogni tanto devi svuotare.
    Il mio cugino robot va in giro da solo.
    Ho un tubo lungo, ma non sono un elefante.
    Ho sostituito la scopa in molte case.
    A volte mangio anche una moneta.
    Ti seguo per tutta la casa con il mio filo.
    Faccio un gran rumore sul tappeto.
    Tiro su le briciole e lo sporco.`),
  card('iron', 'Ferro da stiro', 'ferro de passar roupa', ['Ferro'], `
    Un tempo dentro di me c'erano le braci.
    Nel Monopoli ero uno dei segnalini.
    Ho la forma di una piccola barca.
    Se mi dimentichi, lascio un segno marrone.
    Lavoro sempre in orizzontale e riposo in piedi.
    Ho bisogno di un asse e di molta pazienza.
    Faccio uscire il vapore.
    Odio le pieghe.
    Scotto, non toccarmi!
    Rendo lisce le camicie.`),
  card('corkscrew', 'Cavatappi', 'saca-rolhas', ['Apribottiglie'], `
    Una mia versione ha la forma di una donna con le braccia che si alzano.
    Il sommelier mi porta in tasca.
    Il mio nome è fatto di un verbo e di un nome.
    Ho una spirale di metallo.
    Senza di me, la cena comincia male.
    Con il tappo a vite sono inutile.
    Prima giro, poi tiro.
    Sto nel cassetto della cucina e tutti mi cercano a Natale.
    Quando finisco il lavoro, si sente un "pop".
    Servo per aprire il vino.`),
  card('dishwasher', 'Lavastoviglie', 'lava-louças', [], `
    In casa, ognuno mi riempie a modo suo, e gli altri lo correggono.
    Mi ha inventata una donna americana, Josephine Cochrane.
    Il legno e i coltelli buoni non dovrebbero entrare.
    Ho bisogno di sale, ma non per cucinare.
    Uso una pastiglia.
    Ho cestelli che escono e rientrano.
    Molte coppie smettono di litigare quando arrivo.
    Quando mi apri, ti appanno gli occhiali.
    Lavoro dopo cena, mentre tu guardi la tele.
    Pulisco piatti, bicchieri e posate.`),
  card('bed', 'Letto', 'cama', [], `
    Chi mi rifà appena sveglio, dicono, comincia bene la giornata.
    Procuste ne aveva uno terribile.
    Sono anche il posto dove scorre un fiume.
    Posso essere a castello, ma senza re.
    I bambini hanno paura di quello che c'è sotto di me.
    La mattina è difficile lasciarmi.
    Passi con me un terzo della tua vita.
    Ho una testata e un materasso.
    Mi copri con lenzuola e coperte.
    Sono il mobile più importante della camera.`),
  card('pillow', 'Cuscino', 'travesseiro; também almofada', ['Guanciale'], `
    Un detto consiglia di chiedere consiglio a me prima di decidere.
    Un altro mio nome è anche un salume della carbonara.
    Una volta ero pieno di piume.
    I bambini mi usano per fare la guerra.
    Alcuni mi portano anche in aereo.
    La mia versione da salotto è colorata.
    D'estate mi girano dall'altra parte, più fresca.
    Ho una federa che si lava spesso.
    Sono morbido e di solito rettangolare.
    Ci appoggi la testa per dormire.`),
  card('mirror', 'Specchio', 'espelho', [], `
    Se mi rompi, dicono, hai sette anni di guai.
    I vampiri non mi interessano: non li vedo.
    Alice è passata attraverso di me.
    Una regina mi chiedeva sempre chi era la più bella.
    A Murano mi facevano con molti segreti.
    Scambio la destra con la sinistra.
    Non dico mai bugie.
    In bagno, dopo la doccia, non servo a niente.
    In macchina ce ne sono tre.
    Guardami e vedrai te stesso.`),
  card('toothbrush', 'Spazzolino', 'escova de dentes', ['Spazzolino da denti'], `
    Il primo a produrmi in serie, si racconta, mi inventò in prigione.
    Dovresti cambiarmi ogni tre mesi.
    Mi dimentichi sempre a casa quando parti.
    Non mi presti a nessuno, nemmeno a chi ami.
    Posso essere anche elettrico.
    Ho setole morbide, medie o dure.
    Vivo in un bicchiere accanto al lavandino.
    Un tubo mi mette un po' di pasta sulla testa.
    Lavoro due minuti, tre volte al giorno.
    Tengo puliti i denti.`),
  card('towel', 'Asciugamano', 'toalha', ['Asciugamani'], `
    Il mio nome dice esattamente che cosa faccio, ma solo a una parte del corpo.
    In inglese, chi si arrende mi getta sul ring.
    In albergo mi piegano a forma di cigno.
    Quello da spiaggia ha colori vivaci.
    La Guida galattica per autostoppisti consiglia di averne sempre uno.
    Se sono vecchio, finisco a pulire la macchina.
    Sono spesso di spugna.
    Più lavoro, più mi bagno.
    Mi trovi appeso in bagno.
    Mi prendi quando esci dalla doccia.`),
  card('umbrella', 'Ombrello', 'guarda-chuva', ['Ombrelli'], `
    Dicono che aprirmi in casa porta sfortuna.
    Mary Poppins viaggia con me.
    Il mio nome viene dall'ombra, ma lavoro quando non c'è il sole.
    A Gignese, vicino al Lago Maggiore, ho un museo tutto per me.
    Mi dimenticano sempre sull'autobus.
    Il vento forte mi rovescia.
    Quando arrivi, mi lasci a gocciolare vicino alla porta.
    Posso essere pieghevole e stare in borsa.
    Ho un manico e tante stecche.
    Mi apri quando piove.`),
  card('clock', 'Orologio', 'relógio', ['Orologio da parete'], `
    Quello di Praga ha più di seicento anni.
    In un quadro di Dalí mi sciolgo.
    Due volte all'anno mi devono correggere.
    Anche fermo, ho ragione due volte al giorno.
    Gli svizzeri sono famosi per me.
    Il mio antenato usava la sabbia o il sole.
    Posso stare al polso o al muro.
    Faccio tic tac.
    Ho le lancette, ma non cucio.
    Ti dico che ore sono.`),
  card('sofa', 'Divano', 'sofá', ['Sofà'], `
    Il mio nome viene da una parola persiana per il consiglio di un re.
    Tra i miei cuscini trovi monete e briciole.
    I Simpson corrono verso di me all'inizio di ogni puntata.
    Freud ne aveva uno famoso per i pazienti.
    Se una coppia litiga, qualcuno dorme su di me.
    Alcuni si trasformano in un letto.
    Il gatto si fa le unghie su di me.
    La domenica pomeriggio sono molto occupato.
    Sto in salotto, davanti alla televisione.
    Ci si siede in due o tre.`),
  card('remote-control', 'Telecomando', 'controle remoto', [], `
    Una volta il figlio più piccolo faceva il mio lavoro.
    Chi mi tiene in mano comanda la casa.
    Se non funziono, mi danno due colpi.
    Mi nascondo sempre tra i cuscini.
    Lavoro con due pile piccole.
    Da quando ci sono io, nessuno si alza più.
    Ho un tasto per togliere la voce a tutti.
    Ho numeri, frecce e un tasto rosso.
    Mi punti verso lo schermo.
    Cambio canale.`),
  card('scissors', 'Forbici', 'tesoura', ['Forbice'], `
    A Premana, in Lombardia, ci fabbricano da secoli.
    Edward, in un film di Tim Burton, ci porta al posto delle mani.
    Dicono che non si regalano: tagliano l'amicizia.
    Siamo un paio, ma siamo una cosa sola.
    Il barbiere ci fa cantare vicino al tuo orecchio.
    Nel gioco, la carta ha paura di noi e il sasso ci rompe.
    I mancini hanno bisogno di un modello speciale.
    A scuola abbiamo la punta rotonda.
    Abbiamo due lame e due anelli.
    Il sarto ci usa per tagliare la stoffa.`),
  card('broom', 'Scopa', 'vassoura', ['Granata'], `
    Sono anche un gioco di carte italiano molto popolare.
    Dietro una porta, capovolta, mando via gli ospiti, dice la superstizione.
    La Befana viaggia su di me il sei gennaio.
    Harry Potter ne ha avuta una chiamata Nimbus 2000.
    L'apprendista stregone ha perso il controllo di me.
    Una nuova, dice il proverbio, lavora bene per tre giorni.
    La mia compagna è la paletta.
    Ho un manico lungo.
    Non ho bisogno di corrente, solo di braccia.
    Spazzo il pavimento.`),
  card('key', 'Chiave', 'chave', ['Chiavi'], `
    San Pietro ne ha due.
    A Roma si guarda la cupola attraverso il mio buco.
    In musica ne esiste una di violino.
    Gli innamorati mi gettavano nel Tevere da Ponte Milvio.
    Mi cerchi in tutte le tasche davanti al portone.
    Il vicino ne ha una copia, per sicurezza.
    In albergo oggi sono spesso una carta.
    Se mi giri due volte, dormi tranquillo.
    Apro anche la macchina.
    Entro nella serratura.`),
  card('candle', 'Candela', 'vela', ['Candele'], `
    In una bolletta della luce non mi troverai mai.
    Un detto parla di un gioco che non vale quanto me.
    Anche il motore della macchina ne ha una.
    Più lavoro, più divento bassa.
    In chiesa mi accendono per chiedere un favore.
    Per secoli, chi leggeva di notte aveva bisogno di me.
    Faccio romantica una cena.
    Torno utile quando va via la corrente.
    Sono di cera, con uno stoppino.
    Sulla torta, mi spegni con un soffio.`),
  card('frying-pan', 'Padella', 'frigideira', ['Padellino'], `
    Un proverbio dice che da me si cade nella brace.
    Rapunzel, in un cartone, mi usa come arma.
    La mia vita antiaderente non è lunga: niente forchette, per favore!
    Lo chef mi muove con il polso e la pasta salta.
    Gli ospedali ne hanno una versione per chi resta a letto.
    Sono bassa e larga, non come la pentola.
    Ho un manico lungo che può scottare.
    Con un coperchio schizzo di meno.
    Faccio sfrigolare l'olio.
    Mi usi per le frittate e per le uova al tegamino.`),
  card('curtain', 'Tenda', 'cortina', ['Tende'], `
    Con lo stesso nome vado anche in campeggio.
    Polonio, in Amleto, si nascose dietro di me e finì male.
    I gatti mi scalano.
    Sotto di me, a volte, spuntano i piedi di chi gioca a nascondino.
    Nella doccia sono di plastica.
    Mi lavi poche volte all'anno.
    Il vento mi gonfia come una vela.
    Scorro su un bastone.
    Difendo la casa dagli occhi dei vicini.
    Sto davanti alla finestra.`),
  card('hanger', 'Gruccia', 'cabide', ['Appendino', 'Appendiabiti', 'Stampella'], `
    In Italia ho almeno tre nomi, secondo la regione.
    A Roma mi chiamano come il bastone di chi si è rotto una gamba.
    La lavanderia te ne regala uno di ferro.
    Con me, chi ha chiuso le chiavi in macchina faceva miracoli.
    In albergo non mi puoi rubare: sono attaccata al bastone.
    Ho un gancio al posto della testa.
    Ho le spalle, ma non le braccia.
    Vivo al buio, nell'armadio.
    Posso essere di legno, di plastica o di metallo.
    Tengo le giacche senza pieghe.`),
  card('doorbell', 'Campanello', 'campainha', [], `
    Anche la bicicletta ne ha uno.
    Il cane risponde sempre prima di te.
    I ragazzini mi usavano e poi scappavano.
    Il postino, in un film famoso, mi usa due volte.
    Accanto a me c'è scritto un cognome.
    Oggi posso avere anche una telecamera.
    Se non funziono, devi bussare.
    Faccio din don.
    Sto fuori, accanto alla porta.
    Chi arriva mi preme con un dito.`),
  card('trash-can', 'Pattumiera', 'lixeira', ['Cestino', 'Bidone', 'Secchio della spazzatura'], `
    Sul computer sono una piccola icona.
    Nella raccolta differenziata ho molti colori.
    Nessuno vuole svuotarmi.
    D'estate ho un cattivo odore.
    Il procione mi visita di notte.
    Ho spesso un pedale.
    Dentro porto un sacchetto.
    Chi gioca a basket in ufficio mi usa come canestro.
    Mangio bucce, scarti e carta sporca.
    Butti in me quello che non serve più.`),
  card('light-bulb', 'Lampadina', 'lâmpada', ['Lampadine'], `
    Nei fumetti appaio sopra la testa di chi ha un'idea.
    Archimede Pitagorico ne ha una come aiutante.
    Una in California è accesa dal 1901.
    Quante persone servono per cambiarmi? È l'inizio di mille barzellette.
    Edison mi ha resa famosa.
    Se mi scuoti e senti un tintinnio, non funziono più.
    Le mie sorelle a LED consumano poco.
    Mi devi avvitare.
    Sono di vetro e spesso a forma di pera.
    Illumino la stanza.`),
  card('toilet-paper', 'Carta igienica', 'papel higiênico', [], `
    Nel 2020 il mondo intero mi cercava al supermercato.
    C'è chi mi mette con il foglio davanti e chi dietro.
    Il cucciolo di una pubblicità mi srotola per la casa.
    A Halloween, con me, diventi una mummia.
    Ho due, tre o quattro veli.
    Ti accorgi che sono finita quando è troppo tardi.
    La mia vicina, in Italia, è il bidet.
    Mi vendono in pacchi da dodici.
    Quando finisco, resta un tubo di cartone.
    Sono un rotolo che sta in bagno.`),
  card('glass', 'Bicchiere', 'copo', ['Bicchieri'], `
    L'ottimista e il pessimista mi vedono in modo diverso.
    Un proverbio parla di chi affoga anche dentro di me.
    Un matrimonio ebraico finisce quando qualcuno mi rompe.
    Alla festa, dopo un'ora, non sai più qual è il tuo.
    A Murano mi fanno soffiando.
    Alcuni di me hanno un gambo lungo.
    Quello di carta si usa una volta sola.
    Sulla tavola sto a destra, vicino al coltello.
    Con gli amici, mi alzi e dici "cin cin".
    Mi riempi d'acqua e bevi.`),
  card('bidet', 'Bidet', 'bidê', ['Bidè'], `
    Negli Stati Uniti quasi nessuno mi conosce.
    In Italia una legge del 1975 mi vuole in ogni casa.
    Mi hanno inventato i francesi, ma mi hanno quasi dimenticato.
    Il mio nome, in francese, era quello di un cavallino.
    I turisti mi usano per lavare i calzini.
    Gli italiani all'estero sentono la mia mancanza.
    Ho un rubinetto e uno scarico.
    Sono basso e di ceramica bianca.
    Ci si siede su di me, ma non sono una sedia.
    Sto in bagno, accanto al gabinetto.`),
])
