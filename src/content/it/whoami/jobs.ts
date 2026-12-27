import { card, cards } from './helpers.ts'

// 🕵️ Chi sono? · Profissões: everyday jobs; the feminine is accepted too. Ids are stable.

export const JOBS = cards('jobs', [
  card('doctor', 'Medico', 'médico, médica', ['Dottore', 'Dottoressa', 'Medica'], `
    Il mio primo giuramento porta il nome di Ippocrate.
    Una donna di Salerno, Trotula, faceva il mio lavoro mille anni fa.
    La mia scrittura è un mistero per tutti.
    In Italia la gente mi chiama con un titolo anche al bar.
    Ti chiedo di dire "trentatré".
    Ho una sala piena di gente che aspetta con le riviste vecchie.
    Porto uno stetoscopio al collo.
    Ti misuro la pressione.
    Scrivo ricette, ma non cucino.
    Vieni da me quando stai male.`),
  card('nurse', 'Infermiere', 'enfermeiro, enfermeira', ['Infermiera'], `
    Florence Nightingale, nata a Firenze, ha cambiato il mio lavoro.
    Cammino chilometri senza uscire dal reparto.
    Lavoro anche a Natale e di notte.
    Conosco le tue vene meglio di te.
    Ti dico che non farà male, e poi un po' fa male.
    Controllo la flebo.
    Porto le medicine all'ora giusta.
    Ho il camice, ma non sono il dottore.
    Faccio le iniezioni e i prelievi.
    Curo i pazienti in ospedale.`),
  card('teacher', 'Insegnante', 'professor, professora', ['Professore', 'Professoressa', 'Maestro', 'Maestra'], `
    Maria Montessori era una di noi.
    Il venerdì sera porto a casa pacchi di fogli.
    In un film, Robin Williams saliva in piedi sulla cattedra.
    Ho gli occhi anche dietro la testa.
    Tutti dicono che ho tre mesi di vacanza.
    La mia penna rossa fa paura.
    Qualcuno, per sbaglio, mi chiama "mamma".
    Scrivo sulla lavagna.
    Faccio domande anche quando so la risposta.
    Lavoro a scuola, con gli alunni.`),
  card('firefighter', 'Vigile del fuoco', 'bombeiro, bombeira', ['Pompiere', 'Pompiera', 'Vigili del fuoco'], `
    La mia patrona è Santa Barbara.
    Nell'antica Roma, l'imperatore Augusto organizzò migliaia di noi.
    Mi chiamano anche per un gatto su un albero.
    Scendo da un palo, almeno nei film.
    Il mio numero, in Italia, era il 115.
    Porto un casco e una tuta pesante.
    Ho una scala molto lunga.
    Entro dove tutti gli altri scappano.
    Il mio camion è rosso e ha la sirena.
    Spengo gli incendi.`),
  card('police-officer', 'Poliziotto', 'policial', ['Poliziotta', 'Agente di polizia', 'Agente'], `
    Al cinema mangio ciambelle, in Italia preferisco il caffè.
    Un mio collega di Vigata, in televisione, nuota ogni mattina.
    Non sono un carabiniere, ma spesso ci confondono.
    Lavoro spesso in coppia.
    Se mi vedi in autostrada, rallenti.
    Porto le manette alla cintura.
    Ti chiedo i documenti.
    La mia auto è azzurra, con la sirena.
    Ho una divisa e una pistola.
    Arresto i ladri.`),
  card('pilot', 'Pilota', 'piloto', ['Aviatore', 'Pilota di aereo'], `
    Francesco Baracca lo era, e il suo cavallino è finito sulla Ferrari.
    Amelia Earhart faceva il mio lavoro.
    Chi corre in Formula Uno ha il mio stesso nome.
    Mangio un pasto diverso da quello del mio collega, per sicurezza.
    La mia porta è chiusa a chiave.
    Ti informo che fuori ci sono meno cinquanta gradi.
    Dormo spesso in un'altra città.
    Quando atterro bene, qualcuno applaude.
    Ho un cappello e quattro strisce sulla manica.
    Guido l'aereo.`),
  card('chef', 'Cuoco', 'cozinheiro, cozinheira', ['Cuoca', 'Chef'], `
    Bartolomeo Scappi lavorava per i papi nel Cinquecento.
    Il mio cappello alto ha molte pieghe.
    A casa, spesso mangio solo un panino.
    Una guida di pneumatici mi dà le stelle.
    Dico "impiattare" e controllo ogni dettaglio.
    Ho i miei coltelli e guai a chi li tocca!
    Troppi come me rovinano la minestra.
    Assaggio tutto con un cucchiaio.
    Lavoro mentre gli altri cenano.
    Preparo i piatti al ristorante.`),
  card('dentist', 'Dentista', 'dentista', ['Odontoiatra'], `
    Il mio nome è uguale per l'uomo e per la donna.
    La mia patrona, Sant'Apollonia, tiene in mano una pinza.
    Ti faccio domande quando non puoi rispondere.
    Il mio trapano fa più paura di un film horror.
    Solo prima di vedermi usi il filo con tanta cura.
    La mia poltrona va su e giù.
    Ti dico: apra bene!
    Tolgo i denti del giudizio.
    Curo le carie.
    Dopo l'anestesia, esci da me con la bocca storta.`),
  card('lawyer', 'Avvocato', 'advogado, advogada', ['Avvocata', 'Avvocatessa'], `
    Cicerone era uno dei migliori di noi.
    Gianni Agnelli era chiamato così da tutta l'Italia.
    Nei Promessi sposi ho un nome buffo e non aiuto Renzo.
    Le barzellette mi mandano spesso all'inferno.
    Uso parole latine per farmi pagare di più.
    Porto la toga, ma non sono un prete.
    Conosco il codice civile.
    Il mio cliente è sempre innocente.
    Discuto davanti al giudice.
    Ti difendo in tribunale.`),
  card('farmer', 'Contadino', 'agricultor, agricultora', ['Contadina', 'Agricoltore', 'Agricoltrice'], `
    Un proverbio dice di non farmi sapere quanto è buono il formaggio con le pere.
    Bertoldo, furbissimo, faceva il mio lavoro.
    Il lunedì di Pasqua i cittadini vengono da me.
    Il mio capo è il tempo.
    Mi alzo prima del gallo.
    Ho le mani dure e gli stivali sporchi.
    Vendo le uova direttamente a casa mia.
    Il trattore è il mio ufficio.
    Semino, aspetto e raccolgo.
    Lavoro nei campi.`),
  card('plumber', 'Idraulico', 'encanador, encanadora', ['Idraulica'], `
    Il più famoso di noi salta sui funghi e ha i baffi.
    Arrivo sempre "domani mattina".
    Il mio preventivo ti fa sedere.
    Conosco il lato nascosto del tuo lavandino.
    Gli antichi Romani usavano il piombo per il mio mestiere.
    Se allaghi il vicino di sotto, chiami me.
    Ho una chiave inglese, ma non apre porte.
    Cambio rubinetti.
    Riparo i tubi.
    Fermo le perdite d'acqua.`),
  card('electrician', 'Elettricista', 'eletricista', [], `
    Il mio nome non cambia tra uomo e donna, almeno al singolare.
    Alessandro Volta mi sarebbe simpatico.
    Prima di cominciare, ti lascio al buio.
    Il filo giallo e verde è il mio amico.
    Se sbaglio, me ne accorgo subito.
    Ho un cacciavite che si illumina.
    Porto scarpe con la suola di gomma.
    Installo le prese e gli interruttori.
    Vengo quando salta la corrente.
    Lavoro con i cavi e i fili.`),
  card('mechanic', 'Meccanico', 'mecânico, mecânica', ['Meccanica'], `
    Enzo Ferrari ne cercava sempre di bravi.
    Ai box di Formula Uno lavoro due secondi e mezzo.
    Ascolto un rumore e scuoto la testa.
    Sul mio calendario di solito ci sono foto poco eleganti.
    Le mie mani sono sempre nere.
    Passo ore sdraiato sotto il mio cliente a quattro ruote.
    Ti dico che bisogna ordinare il pezzo.
    Cambio l'olio, ma non in cucina.
    Lavoro in officina.
    Riparo le macchine.`),
  card('architect', 'Architetto', 'arquiteto, arquiteta', ['Architetta'], `
    Brunelleschi lo era, e la sua cupola sta ancora in piedi.
    Renzo Piano ha il mio mestiere.
    Gli ingegneri dicono che i miei sogni non stanno in piedi.
    Mi vesto spesso di nero, dicono.
    Costruisco un mondo piccolissimo prima di quello vero.
    Parlo di luce e di spazi aperti.
    Sposto le pareti con una matita.
    Il cliente vuole una finestra dove io non la voglio.
    Uso la riga, la squadra e il computer.
    Disegno case e palazzi.`),
  card('journalist', 'Giornalista', 'jornalista', ['Reporter', 'Cronista'], `
    Oriana Fallaci era una di noi, e faceva domande scomode.
    Anche Tintin e Clark Kent fanno il mio lavoro.
    Non dico mai chi mi ha dato l'informazione.
    Chi, che cosa, dove, quando, perché: ecco la mia regola.
    Il mio nemico è l'ora di chiusura.
    Aspetto ore sotto la casa di un politico.
    Ho sempre un taccuino o un registratore.
    Faccio interviste.
    Un errore mio finisce in prima pagina.
    Scrivo le notizie.`),
  card('pharmacist', 'Farmacista', 'farmacêutico, farmacêutica', ['Speziale'], `
    A Firenze i miei antenati erano in una corporazione con Dante.
    Capisco la scrittura del medico: è il mio superpotere.
    La mia croce verde lampeggia sulla strada.
    A turno, sono aperto anche di notte.
    Taglio un pezzetto della scatola con un codice.
    In Romeo e Giulietta, uno di noi vende il veleno.
    Ti chiedo se hai la ricetta.
    Ho un camice bianco e un bancone.
    Ti consiglio uno sciroppo per la tosse.
    Vendo le medicine.`),
  card('veterinarian', 'Veterinario', 'veterinário, veterinária', ['Veterinaria'], `
    I miei pazienti non mi dicono dove hanno male.
    Qualcuno di loro mi morde.
    Posso visitare un canarino e poi un cavallo.
    La sala d'attesa è una piccola giungla.
    Conosco il collare a forma di imbuto.
    Di notte, in campagna, aiuto un vitello a nascere.
    Il mio cliente trema sul tavolo d'acciaio.
    Metto il microchip.
    Vaccino i cuccioli.
    Curo gli animali.`),
  card('carpenter', 'Falegname', 'marceneiro, carpinteiro', [], `
    San Giuseppe faceva il mio mestiere.
    Geppetto lo era, e suo figlio diceva bugie.
    La mia matita sta dietro l'orecchio.
    Misuro due volte e taglio una.
    L'Ikea non è la mia migliore amica.
    La mia bottega profuma di pino.
    Ho una pialla e una sega.
    Dove passo io, resta la segatura.
    Faccio mobili su misura.
    Lavoro il legno.`),
  card('flight-attendant', 'Assistente di volo', 'comissário, comissária de bordo', ['Hostess', 'Steward'], `
    Ogni giorno faccio una danza con le braccia per indicare le uscite.
    Quasi nessuno mi ascolta quando spiego la cosa più importante.
    Faccio colazione a Roma e cena a New York.
    Sorrido anche con la turbolenza.
    Spingo un carrello in un corridoio strettissimo.
    "Pollo o pasta?", chiedo cento volte.
    Ho una valigia piccola con le ruote.
    Controllo che la tua cintura sia allacciata.
    Ti chiedo di spegnere il telefono.
    Lavoro tra le nuvole, ma non sono il pilota.`),
  card('waiter', 'Cameriere', 'garçom, garçonete', ['Cameriera'], `
    Arlecchino faceva quasi il mio lavoro, per due padroni insieme.
    Porto quattro piatti senza farli cadere.
    Ti chiedo se va tutto bene quando hai la bocca piena.
    In Italia la mancia per me non è obbligatoria.
    Se alzi la mano, faccio finta di non vedere.
    Conosco i piatti del giorno a memoria.
    Ho un vassoio e un grembiule.
    Scrivo quello che vuoi mangiare.
    Ti porto il menù e poi il conto.
    Servo ai tavoli.`),
  card('cashier', 'Cassiere', 'caixa (a pessoa)', ['Cassiera'], `
    In certi bar devi passare da me prima di bere il caffè.
    Ti chiedo se hai la tessera.
    Ti chiedo anche se vuoi una busta.
    La mia sedia gira, ma io non vado da nessuna parte.
    Se il codice non passa, chiamo una collega.
    Nessuno di voi ha mai le monete.
    Sento "bip" tutto il giorno.
    La mia fila è sempre la più lenta.
    Ti do lo scontrino e il resto.
    Lavoro alla fine del supermercato, dove si paga.`),
  card('hairdresser', 'Parrucchiere', 'cabeleireiro, cabeleireira', ['Parrucchiera', 'Barbiere'], `
    Figaro, a Siviglia, faceva quasi il mio lavoro.
    In Italia, il lunedì sono quasi sempre chiuso.
    Un tempo i miei antenati lavoravano con capelli finti.
    Conosco tutti i segreti del quartiere.
    Ti chiedo se l'acqua è troppo calda.
    "Solo le punte", mi dicono, e poi piangono.
    Ti faccio vedere la nuca con uno specchio.
    Per me, lisci o ricci è una questione seria.
    Ho le forbici, il pettine e il phon.
    Ti taglio i capelli.`),
  card('photographer', 'Fotografo', 'fotógrafo, fotógrafa', ['Fotografa', 'Paparazzo'], `
    In un film di Fellini, uno di noi ha dato il nome a una categoria intera.
    Letizia Battaglia raccontava Palermo in bianco e nero.
    Aspetto l'ora dorata.
    Tolgo il tappo prima di cominciare, di solito.
    Ai matrimoni mangio per ultimo.
    Un tempo lavoravo al buio, con una luce rossa.
    Ti dico di dire "cheese".
    Ho uno zaino pieno di obiettivi.
    Un clic, e il momento è mio.
    Faccio ritratti senza dipingere.`),
  card('astronaut', 'Astronauta', 'astronauta', ['Cosmonauta'], `
    Samantha Cristoforetti ha bevuto il primo espresso nel mio posto di lavoro.
    Vedo sedici albe al giorno.
    Quando torno, sono qualche centimetro più alto.
    Dormo legato alla parete.
    La mia tuta costa milioni.
    Non posso aprire la finestra.
    Mangio da una busta e la mia cena vola.
    Comincio il viaggio con un conto alla rovescia.
    Dodici di noi hanno camminato sulla Luna.
    Viaggio nello spazio.`),
  card('librarian', 'Bibliotecario', 'bibliotecário, bibliotecária', ['Bibliotecaria'], `
    Casanova finì la vita facendo il mio lavoro in un castello.
    Nel Nome della rosa, uno di noi è cieco e pericoloso.
    Anche il grande Borges, quasi cieco, faceva questo a Buenos Aires.
    La gente mi chiede "quello con la copertina blu".
    Ti faccio una tessera gratuita.
    Ti ricordo che sei in ritardo di tre settimane.
    Conosco un codice di numeri e lettere per ogni scaffale.
    "Sst!" è la mia parola preferita.
    Lavoro in silenzio.
    Presto libri.`),
  card('judge', 'Giudice', 'juiz, juíza', ['Magistrato'], `
    Falcone e Borsellino lo erano, e l'Italia non li dimentica.
    Salomone lo ha fatto benissimo con un bambino e due madri.
    Dietro di me, in Italia, c'è scritto che la legge è uguale per tutti.
    Tutti si alzano quando entro.
    Porto una toga nera.
    Il mio simbolo è una bilancia.
    Nei film americani uso un martelletto, in Italia no.
    Ascolto le due parti.
    Leggo la sentenza.
    Decido chi ha ragione in tribunale.`),
  card('accountant', 'Commercialista', 'contador, contadora', ['Contabile', 'Ragioniere', 'Ragioniera'], `
    Luca Pacioli, un frate, ha scritto il primo libro per noi nel 1494.
    Fantozzi, al cinema, aveva un titolo simile al mio.
    A giugno non rispondo al telefono.
    Ti chiedo gli scontrini della farmacia.
    Conosco ogni articolo di una legge che cambia sempre.
    Ho più scatole di documenti che amici.
    Se sbaglio una virgola, sono guai.
    Ti dico quanto puoi detrarre.
    Il fisco mi conosce bene.
    Preparo la tua dichiarazione dei redditi.`),
  card('translator', 'Traduttore', 'tradutor, tradutora', ['Traduttrice'], `
    Un gioco di parole italiano mi accusa di essere un traditore.
    San Girolamo è il mio patrono, con un leone accanto.
    Il mio nome sul libro è scritto piccolo.
    Passo un'ora su una parola sola.
    Le macchine vogliono il mio posto.
    Le barzellette sono il mio incubo.
    Se faccio bene il lavoro, nessuno se ne accorge.
    Vivo tra due lingue.
    Il dizionario è il mio collega.
    Grazie a me leggi Dante in portoghese.`),
  card('lifeguard', 'Bagnino', 'salva-vidas', ['Bagnina'], `
    In Romagna, d'estate, sono un personaggio da film.
    Conosco il mare meglio dei pesci.
    Ho la pelle color caffè a settembre.
    Lavoro in costume.
    La mia sedia è altissima.
    Aggiusto anche gli ombrelloni.
    Quando alzo la bandiera rossa, i bambini piangono.
    Ho un fischietto al collo.
    In una serie americana correvo al rallentatore.
    Salvo chi sta per annegare.`),
  card('baker', 'Panettiere', 'padeiro, padeira', ['Panettiera', 'Fornaio', 'Fornaia'], `
    La Fornarina, amata da Raffaello, era figlia di uno di noi.
    Vado a dormire quando gli altri cenano.
    Il mio lievito ha più anni di mio figlio.
    Se faccio tredici pezzi per dodici, sono gentile.
    Quando finisco, il sole deve ancora sorgere.
    Sono bianco di farina dalla testa ai piedi.
    Preparo anche grissini e focacce.
    La mia strada profuma di buono.
    Ti chiedo: ben cotto o morbido?
    Faccio il pane.`),
])
