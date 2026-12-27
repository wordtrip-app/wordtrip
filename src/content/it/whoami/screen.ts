import { card, cards } from './helpers.ts'

// 🕵️ Chi sono? · Filmes e séries: half of them Italian, half known by their Italian title. Ids are stable.

export const SCREEN = cards('screen', [
  card('la-vita-e-bella', 'La vita è bella', 'A Vida é Bela', [], `
    Il mio attore principale saltò sulle poltrone la notte degli Oscar.
    La mia storia comincia ad Arezzo, con molte risate.
    "Buongiorno, principessa!" è la mia frase più famosa.
    Un indovinello ossessiona un medico tedesco.
    Nicola Piovani ha scritto la mia musica.
    Un padre trasforma l'orrore in un gioco a punti.
    Il primo premio è un carro armato vero.
    Il protagonista si chiama Guido, suo figlio Giosuè.
    La seconda parte si svolge in un campo di concentramento.
    Sono il capolavoro di Roberto Benigni.`),
  card('cinema-paradiso', 'Nuovo Cinema Paradiso', 'Cinema Paradiso', ['Cinema Paradiso'], `
    Il prete del paese suona una campanella a ogni bacio.
    Una pellicola che brucia cambia la vita di un vecchio amico.
    Il protagonista torna a casa dopo trent'anni per un funerale.
    Ennio Morricone mi ha regalato un tema indimenticabile.
    La storia si svolge in Sicilia, a Giancaldo, che non esiste.
    Un soldato aspetta cento notti sotto un balcone.
    Giuseppe Tornatore ha vinto l'Oscar grazie a me.
    Il bambino si chiama Totò, ma non è il comico.
    Alfredo lavora in cabina, con il proiettore.
    Finisco con una sfilata di baci tagliati.`),
  card('la-dolce-vita', 'La dolce vita', 'A Doce Vida', [], `
    Comincio con una statua di Cristo appesa a un elicottero.
    Un mio personaggio, fotografo, ha dato il nome a tutta la categoria.
    Il Vaticano non mi ha amato per niente.
    Finisco sulla spiaggia, con un pesce mostruoso.
    Il protagonista scrive di pettegolezzi, ma sogna la letteratura.
    La mia strada è via Veneto.
    Dura quasi tre ore, in bianco e nero.
    "Marcello, come here!" dice un'attrice svedese.
    La scena della fontana è nella storia del cinema.
    Sono il film più famoso di Federico Fellini, con Mastroianni.`),
  card('bicycle-thieves', 'Ladri di biciclette', 'Ladrões de Bicicleta', [], `
    Il mio attore principale era un vero operaio.
    Una cartomante non sa aiutare un uomo disperato.
    Padre e figlio mangiano mozzarella in carrozza accanto a una famiglia ricca.
    Attaccare manifesti di Rita Hayworth è un lavoro prezioso.
    Le lenzuola di casa finiscono al banco dei pegni.
    Sono un simbolo del neorealismo.
    Vittorio De Sica mi ha girato nel 1948.
    Il piccolo Bruno cammina per tutta Roma.
    Senza due ruote, il protagonista perde il posto.
    Alla fine, il derubato prova a rubare.`),
  card('la-grande-bellezza', 'La grande bellezza', 'A Grande Beleza', [], `
    Una santa molto vecchia mangia solo radici.
    Una giraffa sparisce in piena notte.
    Un turista giapponese muore davanti al panorama del Gianicolo.
    Il protagonista ha scritto un solo romanzo.
    La sua terrazza guarda il Colosseo.
    Le giacche colorate di Toni Servillo sono indimenticabili.
    Il trenino della festa non va da nessuna parte.
    Jep Gambardella compie sessantacinque anni.
    Paolo Sorrentino ha vinto l'Oscar con me nel 2014.
    Roma, di notte, è la mia vera protagonista.`),
  card('il-postino', 'Il postino', 'O Carteiro e o Poeta', [], `
    Il mio attore principale morì il giorno dopo la fine delle riprese.
    Mi hanno girato a Procida e a Salina.
    Una pallina da calcio balilla passa di bocca in bocca.
    Il protagonista registra il rumore delle onde.
    Un poeta cileno è in esilio su un'isola italiana.
    "Le metafore" sono la scoperta di un uomo semplice.
    Beatrice fa perdere la testa a Mario.
    Ogni giorno, una bicicletta sale fino a una sola casa.
    Massimo Troisi mi ha dato il suo cuore.
    Un uomo porta le lettere a Pablo Neruda.`),
  card('amici-miei', 'Amici miei', 'Meus Caros Amigos', [], `
    Ho avuto due seguiti, sempre con lo stesso conte.
    Il funerale di uno di loro finisce quasi in una risata.
    Uno di loro dirige un ospedale, un altro scrive sul giornale.
    Pietro Germi mi ha pensato, Mario Monicelli mi ha girato.
    Un nobile senza soldi vive in uno scantinato.
    Sono ambientato a Firenze.
    La "supercazzola" è una parola che ho inventato io.
    La "zingarata" è una partenza senza meta.
    Cinque uomini di mezza età non vogliono crescere.
    Prendono a schiaffi i passeggeri di un treno in partenza.`),
  card('gomorra', 'Gomorra', 'Gomorra', ['Gomorra - La serie'], `
    Il mio titolo gioca con il nome di una città biblica.
    Il mio autore vive sotto scorta dal 2006.
    Prima libro, poi film di Matteo Garrone, poi televisione.
    Le Vele di Scampia sono diventate famose anche per me.
    Molti italiani mi hanno guardata con i sottotitoli.
    "Stai senza pensieri" è una mia frase.
    Genny e Ciro si amano e si odiano.
    La famiglia Savastano comanda, finché può.
    Roberto Saviano ha scritto la mia storia.
    Racconto la camorra, a Napoli.`),
  card('montalbano', 'Il commissario Montalbano', 'O Comissário Montalbano', ['Montalbano'], `
    Il mio nome è un omaggio a uno scrittore spagnolo di gialli.
    Il mio agente Catarella rovina ogni cognome.
    La mia fidanzata Livia vive lontano, a Boccadasse.
    "Di persona personalmente" è diventato un modo di dire.
    Vigata non esiste sulla carta geografica.
    Nuoto ogni mattina davanti a casa mia.
    Quando mangio, nessuno deve parlare.
    Luca Zingaretti mi ha dato la testa rasata.
    Andrea Camilleri mi ha inventato.
    Risolvo delitti in Sicilia.`),
  card('lamica-geniale', "L'amica geniale", 'A Amiga Genial', [], `
    L'autrice della mia storia non ha mai mostrato il viso.
    Due bambole cadono in una cantina buia.
    Uno dei miei personaggi disegna scarpe.
    Una moglie sparisce senza lasciare neppure una foto.
    Saverio Costanzo ha girato i primi episodi.
    Una studia al liceo, l'altra lascia la scuola.
    A Ischia, un'estate, tutto si complica.
    Il rione è povero e pieno di violenza.
    Elena Ferrante ha scritto i quattro libri.
    Lila e Lenù crescono insieme a Napoli.`),
  card('good-bad-ugly', 'Il buono, il brutto, il cattivo', 'Três Homens em Conflito', ['Il buono il brutto e il cattivo'], `
    Mi hanno girato in Spagna, anche se sembra il New Mexico.
    Un esercito vero costruì un ponte, e lo fece saltare due volte.
    La mia musica imita il grido del coyote.
    Una cassa piena d'oro è sepolta in un cimitero.
    Sono l'ultimo di una trilogia che parla di dollari.
    Ci sono pochissime parole nei primi dieci minuti.
    Durante la guerra civile, tutti cercano la stessa tomba.
    Tre uomini si guardano negli occhi per minuti interi.
    Sergio Leone mi ha diretto.
    Clint Eastwood fuma e spara meglio di tutti.`),
  card('suspiria', 'Suspiria', 'Suspiria', [], `
    I miei rossi e i miei blu fanno più paura del buio.
    Il gruppo rock dei Goblin suona la mia musica.
    Piovono larve dal soffitto del dormitorio.
    La mia protagonista arriva a Friburgo sotto un temporale.
    Nel 2018 Luca Guadagnino mi ha rifatto a modo suo.
    Un pianista cieco non dovrebbe attraversare la piazza.
    La scuola di danza nasconde un segreto.
    La direttrice è una strega.
    Non guardarmi da solo di notte.
    Sono l'horror più celebre di Dario Argento.`),
  card('call-me-by-your-name', 'Chiamami col tuo nome', 'Me Chame pelo Seu Nome', [], `
    La mia canzone di Sufjan Stevens fa piangere.
    Una statua antica esce dal lago di Garda.
    Il romanzo era in Liguria, ma io sono a Crema.
    Una pesca ha una scena tutta sua.
    L'ultima inquadratura è un viso davanti al camino.
    Un padre fa a suo figlio il discorso che tutti vorrebbero.
    È l'estate del 1983.
    Oliver è americano e resta sei settimane.
    Timothée Chalamet suona il piano e si innamora.
    Due ragazzi, per amore, si scambiano come si chiamano.`),
  card('perfect-strangers', 'Perfetti sconosciuti', 'Perfeitos Desconhecidos', [], `
    Il mio regista si chiama Paolo Genovese.
    Sono nel libro dei record per il numero di rifacimenti.
    C'è un'eclissi di luna.
    Due amici si scambiano un oggetto e tutto precipita.
    Sono quasi tutto in una sola casa di Roma.
    Il finale ti fa chiedere che cosa è successo davvero.
    Ogni messaggio diventa una bomba.
    Sette amici si siedono a cena.
    I telefoni restano sul tavolo, con lo schermo in su.
    Dopo il dolce, nessuno conosce più nessuno.`),
  card('titanic', 'Titanic', 'Titanic', [], `
    La mia vecchia signora butta un gioiello nell'oceano.
    Una partita a poker cambia il destino di un ragazzo.
    L'orchestra suona fino alla fine.
    Céline Dion canta il mio tema.
    Una porta di legno fa discutere il mondo da anni.
    Lui disegna lei con una sola collana addosso.
    "Sono il re del mondo!", grida un passeggero.
    Jack viaggia in terza classe, Rose in prima.
    Ho vinto undici Oscar.
    Un iceberg rovina la crociera.`),
  card('the-lion-king', 'Il re leone', 'O Rei Leão', [], `
    La mia storia somiglia un po' all'Amleto.
    Un babbuino alza un neonato davanti a tutti.
    Le iene ridono, ma non sono simpatiche.
    Mangiare insetti può essere "viscido, ma saporito".
    Elton John ha scritto le mie canzoni.
    Un padre appare tra le nuvole.
    Uno zio con una cicatrice vuole il trono.
    Timon e Pumbaa insegnano "Hakuna Matata".
    Mufasa cade tra gli gnu.
    Simba deve tornare a casa.`),
  card('harry-potter', 'Harry Potter', 'Harry Potter', [], `
    La mia prima avventura, in italiano, parla di una pietra filosofale.
    Il professor Piton, in inglese, ha un altro cognome.
    Un cappello decide il tuo destino.
    Al binario nove e tre quarti devi correre contro un muro.
    Un cugino terribile riceve trentasei regali.
    La posta arriva con un gufo.
    Il Quidditch si gioca volando.
    Una cicatrice ha la forma di un fulmine.
    Silente dirige la scuola di Hogwarts.
    Un maghetto con gli occhiali combatte Voldemort.`),
  card('the-godfather', 'Il padrino', 'O Poderoso Chefão', [], `
    Il gatto della prima scena era un randagio dello studio.
    Nino Rota ha composto il mio valzer.
    Un produttore di Hollywood si sveglia con una testa di cavallo.
    Un matrimonio si festeggia in giardino, mentre in ufficio si chiedono favori.
    Una parte della storia si svolge a Savoca, in Sicilia.
    "Gli farò un'offerta che non può rifiutare."
    Michael non voleva entrare negli affari di famiglia.
    Marlon Brando rifiutò l'Oscar.
    Francis Ford Coppola mi ha diretto.
    La famiglia Corleone comanda New York.`),
  card('back-to-the-future', 'Ritorno al futuro', 'De Volta para o Futuro', [], `
    Un orologio si ferma alle dieci e quattro minuti.
    Un cane si chiama Einstein.
    In un ballo della scuola nasce il rock, un po' in anticipo.
    Un fulmine deve dare l'energia al momento giusto.
    Lo skateboard fa scappare Biff.
    La madre si innamora della persona sbagliata.
    Una foto di famiglia perde le teste.
    Ottantotto miglia all'ora sono la velocità giusta.
    Una DeLorean parte dal 1985 e arriva nel 1955.
    Marty e Doc viaggiano nel tempo.`),
  card('toy-story', 'Toy Story', 'Toy Story', [], `
    In Italia, Fabrizio Frizzi dava la voce al protagonista.
    Sono stato il primo lungometraggio fatto tutto al computer.
    Il vicino Sid fa esperimenti crudeli.
    Tre piccoli alieni adorano un artiglio.
    Il signor Patata perde i pezzi.
    Un nome è scritto sotto uno stivale.
    Quando arriva un umano, tutti restano immobili.
    "Verso l'infinito e oltre!"
    Un cowboy è geloso di un nuovo arrivato.
    Woody e Buzz appartengono ad Andy.`),
  card('frozen', 'Frozen', 'Frozen', ['Frozen - Il regno di ghiaccio', 'Il regno di ghiaccio'], `
    Anche la mia storia viene, da lontano, da Andersen.
    I troll danno consigli d'amore.
    Un principe perfetto non è perfetto per niente.
    La mia canzone ha stancato i genitori di mezzo mondo.
    Due sorelle crescono divise da una porta chiusa.
    Una renna di nome Sven capisce tutto.
    Il pupazzo Olaf sogna l'estate.
    Arendelle resta senza sole in piena estate.
    Elsa porta sempre i guanti.
    "Let it go", in italiano, è "All'alba sorgerò".`),
  card('the-simpsons', 'I Simpson', 'Os Simpsons', ['Simpson'], `
    In Italia siamo arrivati nel 1991.
    Non invecchiamo mai.
    Abbiamo solo quattro dita per mano.
    La città ha una centrale nucleare e molti pesci con tre occhi.
    Il signor Burns dice "eccellente".
    Il preside Skinner vive con la mamma.
    La birra Duff scorre da Boe.
    Bart scrive sulla lavagna a ogni inizio.
    Lisa suona il sassofono, Maggie succhia il ciuccio.
    Una famiglia gialla vive a Springfield.`),
  card('game-of-thrones', 'Il Trono di Spade', 'Game of Thrones', ['Trono di Spade', 'Game of Thrones'], `
    Un bicchiere di caffè moderno è finito in una mia scena.
    Il finale ha fatto arrabbiare milioni di fan.
    "L'inverno sta arrivando" è il motto di una famiglia.
    Un matrimonio rosso ha traumatizzato tutti.
    Un nano beve, parla e pensa meglio degli altri.
    Le cronache originali sono di George R. R. Martin.
    Un muro di ghiaccio protegge il Nord.
    Jon Snow non sa niente.
    Daenerys ha tre draghi.
    Sette regni litigano per una sedia di ferro.`),
  card('forrest-gump', 'Forrest Gump', 'Forrest Gump', [], `
    Una piuma apre e chiude la mia storia.
    Il protagonista incontra tre presidenti.
    Un nome di frutta diventa un affare d'oro in borsa.
    Un amico conosce mille modi di cucinare i gamberi.
    Il tenente Dan perde le gambe, ma trova la pace.
    Il ping-pong lo porta in Cina.
    Il protagonista attraversa l'America di corsa, "perché ne aveva voglia".
    Tom Hanks aspetta l'autobus su una panchina.
    Jenny è l'amore della sua vita.
    "La vita è come una scatola di cioccolatini."`),
  card('home-alone', "Mamma, ho perso l'aereo", 'Esqueceram de Mim', ["Mamma ho perso l'aereo"], `
    In Italia torno in televisione ogni dicembre.
    Un vecchio vicino con la pala fa paura, ma è buono.
    Una madre viaggia con un gruppo di polka.
    Il dopobarba brucia.
    Un film in bianco e nero serve per spaventare i cattivi.
    I miei due ladri si chiamano Harry e Marv.
    La famiglia McCallister parte per Parigi.
    Un ferro da stiro, una tarantola e molte palline: attenzione!
    Macaulay Culkin si mette le mani sul viso.
    Kevin difende la casa da solo a Natale.`),
  card('the-matrix', 'Matrix', 'Matrix', ['The Matrix'], `
    Il codice verde, dicono, viene da ricette di sushi.
    "Il cucchiaio non esiste."
    Un gatto nero passa due volte.
    Il protagonista impara il kung fu in pochi secondi.
    Le cabine del telefono sono molto importanti.
    Un'indovina prepara i biscotti.
    L'agente Smith porta gli occhiali da sole.
    Neo schiva le pallottole piegandosi all'indietro.
    Morpheus gli offre una pillola rossa e una blu.
    Il mondo che vedi è una simulazione.`),
  card('jaws', 'Lo squalo', 'Tubarão', [], `
    Il mio protagonista meccanico si chiamava Bruce, e si rompeva sempre.
    Il sindaco non vuole chiudere le spiagge.
    Due sole note bastano per farti paura.
    Un bambino con una pinna di cartone crea il panico.
    L'isola si chiama Amity.
    "Ci serve una barca più grande."
    Quint racconta una notte terribile in mare.
    Steven Spielberg aveva meno di trent'anni.
    Dopo di me, tutti hanno avuto paura di fare il bagno.
    Un pesce enorme mangia i turisti.`),
  card('et', "E.T. l'extra-terrestre", 'E.T., o Extraterrestre', ['E.T.', 'ET', "L'extraterrestre"], `
    Le mie caramelle hanno avuto un successo improvviso.
    Una fila di peluche è un ottimo nascondiglio.
    Le rane della scuola tornano libere.
    Un vaso di fiori morto si riprende.
    Drew Barrymore aveva sei anni e urlava benissimo.
    A Halloween, un lenzuolo risolve tutto.
    Il mio dito si illumina.
    Una bicicletta passa davanti alla luna.
    Elliott mi nasconde nell'armadio.
    "Telefono... casa."`),
  card('shrek', 'Shrek', 'Shrek', [], `
    Un biscotto di pan di zenzero difende i suoi bottoni.
    Lord Farquaad è molto, molto basso.
    La mia storia comincia con un libro di fiabe usato male, in bagno.
    Le cipolle hanno gli strati, e anche il protagonista.
    Un drago si innamora di un asino.
    Gli Smash Mouth cantano all'inizio.
    Fiona ha un segreto dopo il tramonto.
    Il Gatto con gli stivali arriva nel secondo film.
    Ciuchino non sta mai zitto.
    Un orco verde vuole solo pace nella sua palude.`),
  card('finding-nemo', 'Alla ricerca di Nemo', 'Procurando Nemo', ['Nemo'], `
    Dopo di me, molti bambini volevano un acquario.
    Gli squali fanno un gruppo di sostegno: "i pesci sono amici, non cibo".
    I gabbiani dicono solo "mio, mio, mio".
    Le tartarughe viaggiano sulla corrente australiana.
    P. Sherman, 42 Wallaby Way, Sydney.
    Una bambina con l'apparecchio terrorizza un acquario.
    Dory dimentica tutto.
    "Zitto e nuota, nuota e nuota."
    Un figlio ha una pinna più piccola dell'altra.
    Un papà pesce pagliaccio attraversa l'oceano.`),
])
