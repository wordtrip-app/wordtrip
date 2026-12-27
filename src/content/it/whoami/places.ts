import { card, cards } from './helpers.ts'

// 🕵️ Chi sono? · Lugares da Itália: sights of Italy, San Marino, the Vatican and Italian-speaking Switzerland. Ids are stable.

export const PLACES = cards('places', [
  card('colosseum', 'Colosseo', 'Coliseu, Roma', ['Anfiteatro Flavio'], `
    Il mio vero nome è quello di una famiglia di imperatori.
    Una statua gigante di Nerone mi ha dato il soprannome.
    I miei marmi sono finiti in molti palazzi.
    Una volta, dicono, mi hanno riempito d'acqua per una battaglia navale.
    Ho ottanta archi al piano terra.
    Il pollice del pubblico, forse, decideva una vita.
    Il venerdì santo il papa viene vicino a me.
    Sono sulla moneta da cinque centesimi.
    Qui combattevano i gladiatori.
    Sono il monumento rotondo più famoso di Roma.`),
  card('trevi-fountain', 'Fontana di Trevi', 'Fontana de Trevi, Roma', [], `
    La mia acqua arriva da un acquedotto di duemila anni fa.
    Mi ha disegnata Nicola Salvi.
    Al centro c'è Oceano, con due cavalli molto diversi.
    Un giorno un artista mi ha colorata di rosso.
    Le mie monete vanno ai poveri.
    Totò, in un film, mi ha venduta a un turista.
    Anita Ekberg ha fatto il bagno da me di notte.
    Mi trovi all'improvviso, in una piazza piccolissima.
    Mi volti le spalle e lanci una moneta.
    Se lo fai, tornerai a Roma.`),
  card('pantheon', 'Pantheon', 'Panteão, Roma', [], `
    Fuori porto il nome di Agrippa, ma mi ha ricostruito Adriano.
    Raffaello riposa dentro di me.
    Il mio nome vuol dire "di tutti gli dèi".
    La mia porta di bronzo è enorme e antichissima.
    Oggi sono anche una chiesa.
    A Pentecoste piovono petali di rosa dal mio soffitto.
    Il mio pavimento ha piccoli buchi per l'acqua.
    Ho la più grande cupola al mondo di cemento non armato.
    Quando piove, piove anche dentro.
    Ho un occhio aperto sul cielo di Roma.`),
  card('sistine-chapel', 'Cappella Sistina', 'Capela Sistina, Vaticano', [], `
    Prendo il nome da un papa, Sisto IV.
    Sulle mie pareti c'è anche Botticelli.
    Un pittore poco pudico fu coperto da un altro, detto il Braghettone.
    Le guardie gridano "no foto!" tutto il giorno.
    Un artista ha lavorato sul mio soffitto per quattro anni, in piedi.
    La stufa del conclave si accende qui.
    Il Giudizio universale occupa la parete dell'altare.
    Sono alla fine dei Musei Vaticani.
    Due dita quasi si toccano sopra la tua testa.
    Michelangelo mi ha resa immortale.`),
  card('tower-of-pisa', 'Torre di Pisa', 'Torre de Pisa', ['Torre pendente', 'Torre pendente di Pisa'], `
    Galileo, dice la leggenda, fece cadere due palle da me.
    Sono un campanile, ma pochi lo sanno.
    Per dieci anni sono rimasta chiusa ai visitatori.
    Ci sono voluti quasi due secoli per finirmi.
    Ho quasi trecento gradini.
    Sto in una piazza detta dei Miracoli.
    Gli ingegneri mi hanno raddrizzata un po', ma non troppo.
    Il mio problema è il terreno.
    Tutti fanno la stessa foto: mi reggono con le mani.
    Sono storta e famosa per questo.`),
  card('florence-cathedral', 'Duomo di Firenze', 'Catedral de Florença', ['Santa Maria del Fiore', 'Cattedrale di Firenze'], `
    Per più di un secolo sono rimasto con un buco in cima.
    Un orologio dentro di me gira al contrario.
    Nel 1478 qualcuno uccise un Medici durante la messa.
    Vasari ha dipinto l'inferno sopra i fedeli.
    A Pasqua un carro esplode davanti alla mia porta.
    Giotto ha disegnato il mio campanile.
    Il mio vestito è di marmo bianco, verde e rosa.
    Il Battistero mi sta di fronte.
    Brunelleschi ha costruito la mia cupola senza armatura di legno.
    Sono la chiesa più grande della città di Dante.`),
  card('ponte-vecchio', 'Ponte Vecchio', 'Ponte Vecchio, Florença', [], `
    Nel 1944 fui l'unico della mia città a non saltare in aria.
    Sopra di me passa un corridoio segreto dei Medici.
    Un tempo ospitavo macellai e pescivendoli.
    Un granduca li mandò via per la puzza.
    Benvenuto Cellini ha un busto a metà di me.
    L'alluvione del 1966 mi ha fatto tremare.
    Al tramonto divento dorato, e non solo per la luce.
    Ho piccole botteghe appese sull'acqua.
    Oggi vendo gioielli.
    Attraverso l'Arno.`),
  card('uffizi', 'Uffizi', 'Galeria Uffizi, Florença', ['Galleria degli Uffizi', 'Gli Uffizi'], `
    Il nostro nome vuol dire semplicemente dove si lavora con le carte.
    Ci ha progettati Giorgio Vasari.
    L'ultima dei Medici ci lasciò alla città per sempre.
    Una bomba, nel 1993, ci ha feriti.
    Abbiamo la forma di una lunga U.
    Chi non prenota passa la mattina in fila.
    La Medusa di Caravaggio urla da noi.
    Siamo a due passi da piazza della Signoria.
    La Primavera è a casa nostra.
    La Venere di Botticelli esce dalla conchiglia in una nostra sala.`),
  card('piazza-san-marco', 'Piazza San Marco', 'Praça de São Marcos, Veneza', ['San Marco'], `
    I miei cavalli di bronzo arrivano da Costantinopoli.
    Sono l'unica della mia città a chiamarsi così: le altre sono campi.
    Il mio campanile è crollato nel 1902, senza fare vittime.
    Due uomini di bronzo battono le ore sulla torre dell'orologio.
    Un caffè, da me, costa come una cena.
    Dare da mangiare ai piccioni è vietato.
    Con l'acqua alta, si cammina sulle passerelle.
    Napoleone, dicono, mi chiamò salotto d'Europa.
    Ho una basilica piena di mosaici d'oro.
    A Carnevale mi riempio di maschere.`),
  card('bridge-of-sighs', 'Ponte dei Sospiri', 'Ponte dos Suspiros, Veneza', [], `
    Lord Byron ha reso famoso il mio nome.
    Casanova mi conosceva, ma preferì scappare dal tetto.
    Ho dei parenti a Oxford e a Cambridge.
    Sono coperto e ho finestre con piccole grate.
    Collego un palazzo elegante a una prigione.
    Il mio nome non viene dagli innamorati.
    Se ti baci sotto di me in gondola, l'amore dura.
    Sono di pietra bianca, sopra un canale stretto.
    I condannati mi attraversavano guardando la laguna per l'ultima volta.
    Sto dietro il Palazzo Ducale.`),
  card('grand-canal', 'Canal Grande', 'Grande Canal, Veneza', ['Canalazzo'], `
    Ho la forma di una S al contrario.
    La prima domenica di settembre faccio sfilare barche storiche.
    Solo quattro ponti mi attraversano.
    I miei palazzi hanno la porta principale sull'acqua.
    Anche l'ambulanza e il corriere passano da me.
    Nel 1951 Peggy Guggenheim aprì la sua casa sulle mie rive.
    Il vaporetto numero uno mi percorre tutto.
    Rialto mi scavalca.
    Sono la strada principale di una città senza auto.
    Le gondole mi conoscono a memoria.`),
  card('milan-cathedral', 'Duomo di Milano', 'Catedral de Milão', ['Duomo', 'Cattedrale di Milano'], `
    A Milano, un lavoro che non finisce mai si paragona a me.
    Il mio marmo rosa arrivava sull'acqua, da Candoglia.
    Ho più di tremila statue.
    Una di loro somiglia molto a quella della Libertà.
    Ho impiegato quasi sei secoli.
    San Bartolomeo, da me, porta la propria pelle sulla spalla.
    Si può passeggiare sulle mie terrazze.
    La Galleria Vittorio Emanuele è la mia vicina.
    Sono gotico, con centotrentacinque guglie.
    Una Madonnina d'oro sta sulla mia cima.`),
  card('last-supper', 'Cenacolo', 'A Última Ceia, de Leonardo, em Milão', ['Ultima cena', 'Cenacolo Vinciano'], `
    Napoleone ha usato la mia stanza come stalla.
    Una porta ha tagliato i piedi del protagonista.
    Nel 1943 le bombe distrussero tutto intorno a me.
    Mi puoi vedere solo per un quarto d'ora.
    Dan Brown ha venduto milioni di libri grazie a me.
    Non sono un vero affresco, e per questo soffro.
    Sto nel refettorio di Santa Maria delle Grazie.
    Tredici uomini siedono dallo stesso lato del tavolo.
    Uno di loro ha appena sentito parlare di tradimento.
    Mi ha dipinto Leonardo.`),
  card('mount-vesuvius', 'Vesuvio', 'Vesúvio', ['Monte Vesuvio'], `
    Plinio il Vecchio morì per guardarmi da vicino.
    Nel 1944 distrussi degli aerei americani.
    Sulle mie pendici cresce un vino chiamato Lacryma Christi.
    Una funicolare aveva una canzone famosissima.
    Centinaia di migliaia di persone vivono troppo vicino a me.
    Gli scienziati mi ascoltano ogni secondo.
    Dormo, ma non sono spento.
    Sto in ogni cartolina di Napoli.
    Dal mio cratere si vede tutto il golfo.
    Nel 79 dopo Cristo ho sepolto Pompei.`),
  card('pompeii', 'Pompei', 'Pompeia', ['Scavi di Pompei'], `
    Sui miei muri ci sono ancora pubblicità elettorali.
    Un mosaico, da me, avverte di fare attenzione al cane.
    I Pink Floyd suonarono nel mio anfiteatro vuoto.
    Il pane, nei miei forni, è rimasto lì per secoli.
    Mi hanno riscoperta nel Settecento.
    Avevo bar con il bancone, come oggi.
    Un terzo di me è ancora sotto terra.
    Nei calchi di gesso si vedono le persone nell'ultimo istante.
    La cenere mi ha conservata.
    Sono la città romana distrutta dal Vesuvio.`),
  card('capri', 'Capri', 'Capri', ['Isola di Capri'], `
    L'imperatore Tiberio governò da qui per dieci anni.
    Pablo Neruda ha vissuto da me in esilio.
    Un tipo di pantaloni corti ha il mio nome.
    Il paese più in alto, su di me, ha quasi il mio nome.
    Una funicolare porta alla mia Piazzetta.
    La mia insalata è bianca, rossa e verde.
    I Faraglioni escono dal mare davanti a me.
    D'estate mi riempio di yacht e di stelle del cinema.
    La mia Grotta Azzurra è piena di luce blu.
    Sono un'isola elegante nel golfo di Napoli.`),
  card('amalfi-coast', 'Costiera Amalfitana', 'Costa Amalfitana', ['Costa Amalfitana'], `
    Un'antica repubblica marinara mi ha dato il nome.
    Wagner trovò da me il giardino che cercava, a Ravello.
    Steinbeck scrisse che un mio paese morde in profondità.
    Due autobus, sulla mia strada, non passano insieme.
    Sto tra Sorrento e Salerno.
    I miei limoni sono enormi.
    La ceramica di Vietri mi colora.
    Ho migliaia di scalini e poche spiagge larghe.
    Le mie case sembrano scendere fino all'acqua.
    Positano è la mia regina.`),
  card('matera', 'Matera', 'Matera', ['Sassi di Matera', 'I Sassi di Matera'], `
    James Bond ha corso in macchina nelle mie stradine.
    Nel 2019 ero capitale europea della cultura.
    Negli anni Cinquanta mi chiamavano una vergogna nazionale.
    Mel Gibson mi ha scelta per fare Gerusalemme.
    Migliaia di famiglie vivevano da me con gli animali.
    Il mio pane ha una crosta scura e dura a lungo.
    Sono in Basilicata.
    Le mie chiese sono scavate nella roccia.
    Oggi le mie grotte sono alberghi di lusso.
    I Sassi sono i miei quartieri più antichi.`),
  card('trulli', 'Trulli di Alberobello', 'Trulli de Alberobello', ['Trulli', 'Alberobello'], `
    Una leggenda dice che ci si poteva smontare prima dell'arrivo del re.
    Sui nostri tetti ci sono simboli dipinti di bianco.
    Siamo freschi d'estate e caldi d'inverno.
    In Giappone ci adorano.
    Non usiamo cemento: solo pietra su pietra.
    Siamo in Puglia, nella valle d'Itria.
    L'Unesco ci protegge dal 1996.
    Dentro abbiamo una stanza rotonda.
    Il nostro cappello è un cono grigio.
    Sembriamo le case dei puffi.`),
  card('etna', 'Etna', 'Etna, Sicília', ['Monte Etna', 'Mongibello'], `
    Sotto di me, dicevano i Greci, lavorava Efesto.
    Il filosofo Empedocle, si racconta, si gettò dentro di me.
    I siciliani mi trattano da donna: "a Muntagna".
    Qualche volta chiudo l'aeroporto di Catania.
    Faccio anelli di fumo nel cielo.
    D'inverno puoi sciare guardando il mare.
    Cambio altezza ogni volta che mi arrabbio.
    La mia terra nera dà un vino eccellente.
    Sono il più alto vulcano attivo d'Europa.
    Sono la montagna di fuoco della Sicilia.`),
  card('valley-of-the-temples', 'Valle dei Templi', 'Vale dos Templos, Agrigento', [], `
    Pindaro chiamò la mia città la più bella dei mortali.
    In realtà sono su una collina.
    Un gigante di pietra dorme sdraiato a terra.
    Pirandello è nato qui vicino.
    A febbraio i mandorli fioriscono intorno a me.
    Le mie colonne hanno venticinque secoli.
    Quello della Concordia è quasi intero.
    La sera le luci mi rendono dorata.
    Sono più greca di molte città della Grecia.
    Mi trovi ad Agrigento.`),
  card('lake-como', 'Lago di Como', 'Lago de Como', ['Lario'], `
    Ho anche un altro nome, più antico, che viene dal latino.
    Manzoni mi mette nella prima frase del suo romanzo.
    Bellagio sta proprio al mio centro.
    Un attore americano di una pubblicità di caffè ha una villa da me.
    In Guerre stellari, due innamorati si sposano sulla mia riva.
    Sono tra i più profondi d'Europa.
    La seta è la ricchezza della mia città.
    Ho la forma di una Y rovesciata.
    Le mie ville hanno giardini di azalee.
    Sono in Lombardia, vicino alla Svizzera.`),
  card('cinque-terre', 'Cinque Terre', 'Cinque Terre', ['Le Cinque Terre'], `
    Fino all'arrivo del treno, eravamo quasi isolate.
    I nostri muri a secco sono lunghi migliaia di chilometri.
    Da noi si produce un vino dolce raro, lo Sciacchetrà.
    La Via dell'Amore ci collega.
    Le auto non ci piacciono.
    Montale passava l'estate qui.
    D'estate i sentieri sono pieni come la metropolitana.
    Siamo in Liguria.
    Monterosso, Vernazza, Corniglia, Manarola e Riomaggiore.
    Siamo un gruppo di villaggi colorati sul mare.`),
  card('dolomites', 'Dolomiti', 'Dolomitas', ['Le Dolomiti'], `
    Un geologo francese ci ha dato il nome.
    Milioni di anni fa eravamo barriere coralline.
    Una leggenda parla di un re nano e del suo giardino di rose.
    Durante la prima guerra mondiale, i soldati scavarono gallerie dentro di noi.
    Reinhold Messner è cresciuto ai nostri piedi.
    Da noi si parla anche ladino.
    Cortina è la nostra regina.
    Le Tre Cime di Lavaredo sono il nostro ritratto più famoso.
    Al tramonto diventiamo rosa.
    Siamo montagne pallide del Nord-Est.`),
  card('arena-di-verona', 'Arena di Verona', 'Arena de Verona', ["L'Arena"], `
    Un terremoto nel 1117 mi ha tolto quasi tutto l'anello esterno.
    Maria Callas ha cantato qui la sua prima opera in Italia.
    Sono più vecchia del Colosseo.
    Il pubblico porta un cuscino, perché la pietra è dura.
    Nel 2026 ho ospitato la chiusura delle Olimpiadi invernali.
    Prima dello spettacolo si accendono migliaia di candeline.
    Ospito anche concerti rock.
    L'Aida è la mia opera preferita.
    Sono un anfiteatro romano all'aperto.
    Sto nella città di Romeo e Giulietta.`),
  card('royal-palace-caserta', 'Reggia di Caserta', 'Palácio Real de Caserta', ['Palazzo Reale di Caserta'], `
    Luigi Vanvitelli mi disegnò per un re Borbone.
    Nel 1945, l'esercito tedesco in Italia firmò la resa da me.
    Ho milleduecento stanze, più o meno.
    In Guerre stellari sono il palazzo di una regina.
    Il mio parco è lungo tre chilometri.
    Una cascata arriva dalla collina.
    Diana e Atteone sono di marmo, in una mia fontana.
    Volevo battere Versailles.
    Il mio scalone è da film.
    Sono una delle residenze reali più grandi del mondo, vicino a Napoli.`),
  card('san-marino', 'San Marino', 'San Marino', ['Repubblica di San Marino'], `
    Mi fondò, dice la leggenda, un tagliapietre dalmata.
    Abramo Lincoln accettò la mia cittadinanza onoraria.
    Ho due capi di Stato, e cambiano ogni sei mesi.
    La mia nazionale di calcio perde quasi sempre.
    Per tanti anni la Formula Uno ha corso vicino a me con il mio nome.
    Le mie monete in euro piacciono ai collezionisti.
    Ho tre torri sul monte Titano.
    Sono la repubblica più antica del mondo.
    Per arrivare da me non passi una vera frontiera.
    Sono un piccolo Stato tutto circondato dall'Italia.`),
  card('bellinzona-castles', 'Castelli di Bellinzona', 'Castelos de Bellinzona, Suíça', ['Castelgrande'], `
    I duchi di Milano ci volevano per fermare gli Svizzeri.
    Alla fine gli Svizzeri ci hanno avuti.
    L'Unesco ci protegge dal 2000.
    Siamo tre, e ognuno guarda l'altro.
    Montebello e Sasso Corbaro sono due di noi.
    Sotto di noi, il sabato, c'è un bel mercato.
    Controllavamo la strada per il San Gottardo.
    Le nostre mura chiudevano tutta la valle.
    Siamo nella capitale del Canton Ticino.
    Siamo fortezze medievali dove si parla italiano, ma non in Italia.`),
  card('piazza-del-campo', 'Piazza del Campo', 'Piazza del Campo, Siena', ['Il Campo'], `
    Il mio pavimento è diviso in nove parti.
    Nel mio palazzo c'è un affresco sul buon governo.
    La mia fontana si chiama Gaia.
    In estate, due volte, mi coprono di terra.
    Da me non servono panchine: ci si siede per terra.
    La Torre del Mangia mi fa ombra.
    Diciassette contrade litigano per me.
    Ho la forma di una conchiglia.
    I cavalli corrono da me senza sella.
    Sono il cuore di Siena.`),
  card('assisi-basilica', 'Basilica di San Francesco', 'Basílica de São Francisco, Assis', ['Basilica di Assisi', "Basilica di San Francesco d'Assisi"], `
    Il terremoto del 1997 ha fatto cadere una parte della mia volta.
    Sono due chiese, una sopra l'altra.
    Cimabue ha lavorato qui.
    Il mio colle si chiamava dell'Inferno, poi del Paradiso.
    Papi e leader religiosi vengono da me per pregare per la pace.
    Il quattro ottobre faccio una grande festa.
    Un santo che parlava agli uccelli riposa sotto di me.
    Sono in Umbria, cuore verde d'Italia.
    Giotto ha raccontato una vita sulle mie pareti.
    Il patrono d'Italia è sepolto da me.`),
])
