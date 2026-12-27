import { card, cards } from './helpers.ts'

// 🕵️ Chi sono? · Comida: dishes of Italy, from Naples to Milan, and everyday food. Ids are stable.

export const FOOD = cards('food', [
  card('pizza', 'Pizza', 'pizza', ['Pizza margherita'], `
    L'arte di chi mi prepara è patrimonio dell'Unesco dal 2017.
    La mia versione più famosa porta il nome di una regina.
    Quella vera cuoce in un minuto e mezzo.
    A Roma mi vendono anche a taglio, a peso.
    Molti italiani mi mangiano il sabato sera con una birra.
    Se mi metti sopra l'ananas, a Napoli si offendono.
    Il mio bordo si chiama cornicione.
    Mi cuociono nel forno a legna.
    Sono rotonda, ma arrivo in una scatola quadrata.
    Pomodoro, mozzarella e basilico: ho i colori della bandiera.`),
  card('lasagne', 'Lasagne', 'lasanha', ['Lasagna', 'Lasagne al forno'], `
    Un gatto arancione dei fumetti va matto per me.
    A Bologna la mia pasta è spesso verde, per gli spinaci.
    Il giorno dopo sono ancora più buone.
    Ho bisogno di besciamella e di molta pazienza.
    La nonna mi prepara la domenica per tutta la famiglia.
    Fuori sono croccanti, dentro sono morbide.
    Mi tagliano a quadrati.
    Sono fatte a strati, come una torta salata.
    Tra uno strato e l'altro c'è il ragù.
    Sono fogli larghi di pasta cotti in forno.`),
  card('tiramisu', 'Tiramisù', 'tiramisù', ['Tirami su'], `
    Veneto e Friuli litigano ancora per la mia ricetta.
    Non ho bisogno del forno.
    Il mio nome promette di darti energia.
    Devo riposare qualche ora in frigo.
    Ci vogliono i savoiardi, biscotti lunghi e leggeri.
    Le uova devono essere freschissime.
    Dentro di me c'è molto mascarpone.
    I miei biscotti fanno il bagno nel caffè.
    Sopra ho una polvere di cacao.
    Sono il dolce al cucchiaio più famoso d'Italia.`),
  card('gelato', 'Gelato', 'sorvete', ['Il gelato'], `
    Si racconta che piacevo molto a Caterina de' Medici.
    Quello artigianale contiene meno aria di quello industriale.
    In Sicilia mi mangiano a colazione dentro una brioche.
    A Firenze c'è un gusto dedicato all'architetto Buontalenti.
    Mi puoi avere in coppetta, con un cucchiaino di plastica.
    Se parli troppo, ti colo sulle mani.
    Stracciatella, nocciola, pistacchio: quale gusto vuoi?
    D'estate c'è la fila per me anche a mezzanotte.
    Mi servono spesso su un cono.
    Sono dolce, freddo e mi devi leccare.`),
  card('risotto', 'Risotto', 'risoto', ['Risotto alla milanese'], `
    Per farmi bene non puoi allontanarti dai fornelli.
    Alla fine mi devono mantecare con burro e parmigiano.
    All'inizio il mio ingrediente principale si tosta in pentola.
    Se faccio l'onda nel piatto, sono riuscito bene.
    Mi versano addosso il brodo, un mestolo alla volta.
    A Venezia mi fanno nero, con la seppia.
    Con i funghi porcini sono perfetto in autunno.
    A Milano sono giallo grazie allo zafferano.
    Uso varietà come Carnaroli e Arborio.
    Sono un primo cremoso che non è fatto di pasta.`),
  card('carbonara', 'Carbonara', 'carbonara', ['Spaghetti alla carbonara', 'Pasta alla carbonara'], `
    Forse sono nata nel 1944, con le razioni dei soldati americani.
    Il mio nome fa pensare a chi lavorava con il carbone.
    Se mi metti la panna, i romani piangono.
    Il mio salume viene dalla guancia del maiale.
    L'uovo non deve diventare una frittata.
    Il mio formaggio è il pecorino.
    Sono una regina delle trattorie di Roma.
    Il sei aprile è la mia giornata mondiale.
    Molto pepe nero, per favore!
    Spaghetti, guanciale e tuorlo: ecco tutto.`),
  card('pesto', 'Pesto', 'pesto', ['Pesto alla genovese', 'Pesto genovese'], `
    Esiste un campionato mondiale per chi mi prepara a mano.
    La tradizione mi vuole in un mortaio di marmo.
    Il mio nome viene dal verbo che indica schiacciare.
    Il calore mi rovina: non mi devi cuocere.
    Con le trofie faccio una coppia perfetta.
    A Trapani ho un cugino rosso con le mandorle.
    Sono nato in Liguria.
    Dentro ho pinoli, aglio e formaggio.
    Sono una salsa verde per la pasta.
    Profumo di basilico!`),
  card('mozzarella', 'Mozzarella', 'muçarela', ['Mozzarella di bufala'], `
    Il mio nome viene dal gesto di tagliare la pasta con le dita.
    Non mettermi in frigo: perdo il sapore.
    La mia sorella pugliese, la burrata, ha la panna dentro.
    Le più piccole si chiamano ciliegine.
    Nuoto nel mio liquido bianco.
    Quella campana viene da un animale nero con le corna.
    Fritta tra due fette di pane, divento una carrozza.
    Con il pomodoro e il basilico faccio la caprese.
    Sono un formaggio fresco, bianco e rotondo.
    Sulla pizza divento un filo lunghissimo.`),
  card('parmesan', 'Parmigiano Reggiano', 'queijo parmesão', ['Parmigiano', 'Parmigiano-Reggiano'], `
    Una banca dell'Emilia mi accetta come garanzia per i prestiti.
    Nel Decameron c'è una montagna fatta di me.
    Un esperto mi ascolta battendo con un martelletto.
    Riposo almeno dodici mesi prima di essere venduto.
    La mia ruota pesa circa quaranta chili.
    Non buttare la mia crosta: va bene nel minestrone.
    Mi copiano in tutto il mondo, ma il nome è protetto.
    Il Grana Padano è il mio rivale.
    Sono un formaggio duro che si mangia a scaglie.
    Mi grattugiano sugli spaghetti.`),
  card('ham', 'Prosciutto', 'presunto', ['Prosciutto crudo', 'Prosciutto di Parma', 'Prosciutto cotto'], `
    Il vento delle colline mi asciuga per mesi.
    Quello di San Daniele ha la forma di una chitarra.
    Sul mio marchio c'è una corona con cinque punte.
    Sale, aria e tempo: non mi serve altro.
    Mi tagliano così sottile che si vede la luce.
    Al bar mi mettono nel panino con il formaggio.
    D'estate mi mangiano con il melone.
    Posso essere crudo o cotto.
    Sono un salume rosa.
    Vengo dalla coscia del maiale.`),
  card('polenta', 'Polenta', 'polenta (angu)', ['Polenta gialla'], `
    Al Sud chiamavano per scherzo i settentrionali con il mio nome.
    Prima di Colombo mi facevano con altri cereali.
    Mi giravano per un'ora in un paiolo di rame.
    Mi tagliavano con un filo, senza coltello.
    Gli emigranti veneti mi hanno portata nel Sud del Brasile.
    Il giorno dopo mi fanno a fette e mi friggono.
    Sto bene con i funghi e con lo spezzatino.
    Per secoli ho nutrito i contadini del Nord.
    Sono gialla e fumante.
    Sono fatta con acqua e farina di mais.`),
  card('gnocchi', 'Gnocchi', 'nhoque', ['Gnocco', 'Gnocchi di patate'], `
    A Verona un re del carnevale porta uno di noi sulla forchetta.
    A Roma, dice il proverbio, è il nostro giorno il giovedì.
    In Argentina ci mangiano il ventinove del mese, con una moneta sotto il piatto.
    Quelli alla romana sono di semolino.
    Ci passano su una forchetta per farci le righe.
    Alla sorrentina, abbiamo pomodoro e mozzarella filante.
    Quando veniamo a galla, siamo pronti.
    Siamo piccoli e morbidi come cuscini.
    Il nostro ingrediente principale cresce sotto terra.
    Siamo fatti di patate e farina.`),
  card('cannolo', 'Cannolo', 'cannoli (doce siciliano)', ['Cannoli', 'Cannolo siciliano'], `
    In un film sulla mafia, qualcuno dice di lasciare la pistola e prendere me.
    Un tempo ero un dolce di carnevale.
    La mia pasta si arrotolava intorno a una canna.
    Se mi riempiono troppo presto, divento molle.
    Alle estremità posso avere pistacchi o scorza d'arancia.
    Vengo da un'isola con un vulcano.
    Fuori faccio crac, dentro sono cremoso.
    Il mio tubo è fritto.
    La mia crema è di ricotta di pecora.
    A Palermo mi trovi in ogni pasticceria.`),
  card('panettone', 'Panettone', 'panetone', [], `
    La leggenda dice che mi inventò un certo Toni.
    Mi fanno raffreddare a testa in giù.
    Il mio lievito madre ha bisogno di cure ogni giorno.
    Un pezzo di me si conserva fino a San Biagio, il tre febbraio.
    Il mio rivale di Verona ha la forma di una stella.
    Vengo da Milano.
    Ho la forma di una cupola.
    C'è chi toglie i miei canditi con le dita.
    Dentro ho l'uvetta.
    In Italia non è Natale senza di me.`),
  card('arancino', 'Arancino', 'arancini (bolinho de arroz siciliano)', ['Arancina', 'Arancini'], `
    A Palermo sono femmina, a Catania sono maschio.
    Il tredici dicembre, per Santa Lucia, tutti mi mangiano.
    Il commissario Montalbano mi adora.
    A Catania ho la punta, come l'Etna.
    Il mio nome fa pensare a un frutto.
    Posso nascondere ragù e piselli, o burro e prosciutto.
    Mi compri in rosticceria e mi mangi con le mani.
    Fuori ho il pane grattugiato.
    Sono una palla di riso fritta.
    Sono lo street food più famoso della Sicilia.`),
  card('focaccia', 'Focaccia', 'focaccia', ['Focaccia genovese', 'Fugassa'], `
    A Recco mi riempiono di formaggio fresco.
    A Genova c'è chi mi inzuppa nel cappuccino.
    In Puglia ho sopra pomodorini e olive.
    Prima del forno, qualcuno mi riempie di buchi con le dita.
    Lascio le mani unte.
    Il mio nome viene dal latino per focolare.
    Sono più alta della pizza e non ho bisogno di salsa.
    Mi compri dal fornaio, a pezzi.
    Sopra ho sale grosso e rosmarino.
    Sono un pane basso con tanto olio d'oliva.`),
  card('coffee', 'Caffè', 'café', ['Espresso', 'Caffè espresso'], `
    A Napoli qualcuno ne paga due e ne beve uno: l'altro è sospeso.
    Una leggenda dà il merito della mia scoperta a delle capre.
    Nel Seicento a Venezia ero una novità venuta da Oriente.
    Una capsula o una moka: ogni casa ha il suo metodo.
    Lungo, ristretto, macchiato o corretto?
    In Italia mi bevono in piedi, in due sorsi.
    Il Brasile ne produce più di tutti.
    Senza di me, molti non parlano la mattina.
    Se mi bevi la sera, forse non dormi.
    Sono nero e caldo, in una tazzina.`),
  card('egg', 'Uovo', 'ovo', ['Uova'], `
    In italiano cambio genere quando siamo più di uno.
    Colombo mi usò per dare una lezione, dice la leggenda.
    Mi puoi cucinare alla coque, sodo o in camicia.
    Sono fresco se vado a fondo nell'acqua.
    Nella pasta fatta in casa entro con la farina.
    A Pasqua sono di cioccolato e nascondo una sorpresa.
    Il mio guscio è fragile.
    Dentro ho una parte gialla e una bianca.
    Mi rompono per fare la frittata.
    Chi è nato prima, io o la gallina?`),
  card('apple', 'Mela', 'maçã', ['Le mele'], `
    Guglielmo Tell mi colpì sulla testa di suo figlio.
    Newton mi guardò cadere, dice la storia.
    Una regina cattiva mi ha avvelenata.
    Una città che non dorme mai mi ha come soprannome.
    In Trentino mi coltivano ai piedi delle montagne.
    Con la cannella divento uno strudel.
    Una al giorno, dice il proverbio, toglie il medico di torno.
    Un'azienda di computer ha il mio disegno, con un morso.
    Posso essere rossa, gialla o verde.
    Adamo ed Eva mi conoscono bene.`),
  card('lemon', 'Limone', 'limão-siciliano (o amarelo)', ['Limoni'], `
    Montale mi ha dedicato una poesia famosa.
    I marinai mi portavano contro lo scorbuto.
    Ad Amalfi cresco su terrazze davanti al mare.
    La mia buccia nell'alcol diventa un liquore giallo.
    Mezzo di me sta accanto al pesce fritto.
    La mia scorza profuma i dolci.
    Chi mi morde strizza gli occhi.
    Con acqua e zucchero sono perfetto d'estate.
    Sono un agrume molto acido.
    Sono giallo, e in Brasile sono spesso confuso con il mio cugino verde.`),
  card('garlic', 'Aglio', 'alho', ["Spicchio d'aglio"], `
    Con olio e peperoncino condisco gli spaghetti di mezzanotte.
    Appartengo alla famiglia della cipolla.
    Mi appendono in cucina, legato in una treccia.
    Non bruciarmi: divento amaro.
    Se ci sono io, meglio non baciare nessuno.
    Mi strofinano sul pane per fare la bruschetta.
    La mia testa è divisa in spicchi.
    Ho una pelle sottile come la carta.
    I vampiri scappano quando mi sentono.
    Sono piccolo e bianco, ma il mio odore resta sulle dita.`),
  card('honey', 'Miele', 'mel', ['Il miele'], `
    Nelle tombe egizie mi hanno trovato ancora buono.
    Gli antichi mi usavano al posto dello zucchero.
    Posso essere di acacia, di castagno o di tiglio.
    Con il freddo divento solido.
    Nel torrone sto insieme alle mandorle.
    Con il latte caldo curo il mal di gola.
    Un orso dei cartoni infila il naso nei vasetti per me.
    Gli innamorati hanno una luna con il mio nome.
    Sono dolce, dorato e appiccicoso.
    Le api lavorano tutta l'estate per farmi.`),
  card('chocolate', 'Cioccolato', 'chocolate', ['Cioccolata', 'Cioccolatino'], `
    Gli Aztechi mi bevevano con il peperoncino.
    A Modica mi lavorano a freddo e scricchiolo sotto i denti.
    A Torino mi mescolano con le nocciole.
    A Perugia mi vendono con un biglietto d'amore dentro.
    Il mio nemico è il caldo.
    I cani non mi possono mangiare.
    Posso essere fondente, al latte o bianco.
    Vengo dai semi di un frutto tropicale.
    Mi regalano a San Valentino.
    A Pasqua prendo la forma di un uovo.`),
  card('strawberry', 'Fragola', 'morango', ['Fragole'], `
    Per i botanici non sono un vero frutto.
    A Nemi, vicino a Roma, mi fanno una festa a giugno.
    Esisto anche nel bosco, piccolissima e profumata.
    Porto i miei semi fuori, sulla pelle.
    Con limone e zucchero sono un dolce veloce.
    Mi immergono volentieri nel cioccolato.
    La panna montata è la mia migliore amica.
    Arrivo sui mercati in primavera.
    Ho un ciuffo verde in testa.
    Sono piccola, rossa e a forma di cuore.`),
  card('wine', 'Vino', 'vinho', ['Vino rosso', 'Vino bianco'], `
    Un proverbio dice che dentro di me c'è la verità.
    Alle nozze di Cana mancavo, poi sono arrivato.
    L'Italia, quasi ogni anno, ne produce più della Francia.
    Un esperto mi annusa prima di assaggiarmi.
    Bacco è il mio dio.
    Barolo, Chianti e Brunello sono miei parenti.
    Molti pensano che invecchiando divento migliore.
    Riposo nelle botti, in cantina.
    Posso essere rosso, bianco o rosato.
    Mi fanno con l'uva.`),
  card('rice', 'Riso', 'arroz', ['Chicco di riso'], `
    Il mio nome in italiano è uguale a quello di una risata.
    Un film del 1949 con Silvana Mangano porta il mio nome.
    Le mondine passavano la giornata nell'acqua per me.
    Metà del mondo mi mangia ogni giorno.
    Vercelli e Novara sono le mie capitali italiane.
    Assorbo l'umidità dal telefono bagnato, dicono.
    Mi lanciano agli sposi fuori dalla chiesa.
    In Brasile vado sempre in giro con i fagioli.
    Con il pesce crudo divento sushi.
    Sono un cereale bianco dai chicchi piccoli.`),
  card('milk', 'Latte', 'leite', ['Latte fresco'], `
    Se in Italia chiedi solo me al bar, non ti danno il caffè.
    Ho dato il nome a una galassia.
    Piangere su di me, quando sono versato, è inutile.
    Poche gocce bastano per macchiare un espresso.
    Scappo dalla pentola se non mi guardi.
    Alcuni non mi digeriscono, e comprano quello di soia.
    Con me si fanno burro, yogurt e formaggio.
    I neonati non bevono altro.
    I bambini mi bevono con i biscotti.
    Sono bianco e vengo dalla mucca.`),
  card('prosecco', 'Prosecco', 'prosecco', ['Il Prosecco'], `
    Un paese vicino a Trieste ha il mio stesso nome.
    Le mie colline, in Veneto, sono patrimonio dell'Unesco.
    La mia uva si chiama Glera.
    Con la polpa di pesca bianca divento un Bellini.
    Entro anche nello spritz.
    I francesi hanno un cugino molto più caro.
    Il mio tappo vola via con un botto.
    Mi servono freddo, in un bicchiere alto.
    Sono pieno di bollicine.
    In Italia si brinda spesso con me.`),
  card('minestrone', 'Minestrone', 'minestrone (sopa de legumes)', ['Il minestrone'], `
    A Genova mi mettono un cucchiaio di pesto.
    A Milano d'estate mi mangiano anche freddo.
    In italiano, si usa il mio nome per dire una gran confusione.
    Non ho una ricetta fissa: dipende dalla stagione.
    I bambini mi guardano con sospetto.
    Dentro posso avere fagioli e pasta piccola.
    Bollo piano piano per un'ora.
    Carote, patate, zucchine: c'è posto per tutti.
    Mi mangi con il cucchiaio, spesso d'inverno.
    Sono una zuppa piena di verdure.`),
  card('bruschetta', 'Bruschetta', 'bruschetta (torrada com tomate)', ['Bruschette', 'Fettunta'], `
    All'estero quasi tutti sbagliano la pronuncia del mio nome.
    Il mio nome viene da un verbo romano che vuol dire abbrustolire.
    Un tempo servivo per provare l'olio nuovo.
    Meglio il pane di ieri che quello di oggi.
    In Toscana, senza pomodoro, ho un altro nome.
    Mi strofinano con uno spicchio d'aglio.
    Mi mangiano come antipasto, con le mani.
    Se aspetti troppo, divento molle.
    Sono una fetta di pane tostato.
    Sopra ho pomodoro a pezzetti e basilico.`),
])
