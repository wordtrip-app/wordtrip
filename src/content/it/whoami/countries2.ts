import { card, cards } from './helpers.ts'

// 🕵️ Chi sono? · Países 2 (shop deck): countries of every continent. Ids are stable.
// Each line: the clue | its Portuguese translation.

export const COUNTRIES_2 = cards('countries-2', [
  card('new-zealand', 'Nuova Zelanda', 'Nova Zelândia', [], `
    Ho dato il voto alle donne prima di tutti, nel 1893. | Dei o voto às mulheres antes de todos, em 1893.
    Un uccello che non vola è il mio simbolo. | Um pássaro que não voa é o meu símbolo.
    Le mie pecore sono più degli abitanti. | As minhas ovelhas são mais numerosas que os habitantes.
    Cassino, nel Lazio, conserva le tombe dei miei soldati. | Cassino, no Lácio, guarda os túmulos dos meus soldados.
    I Maori mi chiamano la lunga nuvola bianca. | Os maoris me chamam de longa nuvem branca.
    Ho due isole principali. | Tenho duas ilhas principais.
    Il bungee jumping commerciale è cominciato da me. | O bungee jump comercial começou comigo.
    I miei giocatori ballano prima della partita. | Os meus jogadores dançam antes do jogo.
    Il Signore degli Anelli è stato girato qui. | O Senhor dos Anéis foi filmado aqui.
    Gli All Blacks giocano a rugby per me. | Os All Blacks jogam rúgbi por mim.`),
  card('uruguay', 'Uruguay', 'Uruguai', [], `
    Garibaldi ha combattuto per me e qui si è sposato. | Garibaldi lutou por mim e aqui se casou.
    Circa un terzo dei miei abitanti ha origini italiane. | Cerca de um terço dos meus habitantes tem origem italiana.
    Un mio presidente viveva in una casa semplice e guidava un Maggiolino. | Um presidente meu morava numa casa simples e dirigia um Fusca.
    Sono stato il primo a legalizzare la marijuana. | Fui o primeiro a legalizar a maconha.
    Il mio carnevale dura più di un mese. | O meu carnaval dura mais de um mês.
    Ho quattro mucche per ogni persona. | Tenho quatro vacas para cada pessoa.
    Vado in giro con il thermos sotto il braccio. | Ando por aí com a garrafa térmica debaixo do braço.
    Ho vinto il primo Mondiale, nel 1930, a casa mia. | Ganhei a primeira Copa, em 1930, na minha casa.
    Punta del Este è la mia spiaggia elegante. | Punta del Este é a minha praia elegante.
    La mia capitale è Montevideo. | A minha capital é Montevidéu.`),
  card('paraguay', 'Paraguay', 'Paraguai', [], `
    La mia bandiera è diversa davanti e dietro. | A minha bandeira é diferente na frente e atrás.
    I gesuiti, anche italiani, fondarono villaggi con gli indigeni. | Os jesuítas, alguns italianos, fundaram aldeias com os indígenas.
    Quasi tutti parlano una lingua indigena e lo spagnolo. | Quase todos falam uma língua indígena e o espanhol.
    Non ho il mare, ma ho una marina militare. | Não tenho mar, mas tenho uma marinha.
    Una guerra contro tre vicini mi distrusse nell'Ottocento. | Uma guerra contra três vizinhos me destruiu no século 19.
    La mia arpa è uno strumento nazionale. | A minha harpa é um instrumento nacional.
    Bevo il mate freddo, con le erbe. | Tomo o mate frio, com ervas.
    Con il Brasile divido la diga di Itaipú. | Com o Brasil, divido a represa de Itaipu.
    I brasiliani vengono a fare spese a Ciudad del Este. | Os brasileiros vêm fazer compras em Ciudad del Este.
    La mia capitale è Asunción. | A minha capital é Assunção.`),
  card('bolivia', 'Bolivia', 'Bolívia', [], `
    Ho perso il mare in una guerra, e lo rivoglio. | Perdi o mar numa guerra, e quero ele de volta.
    Che Guevara è morto da me. | Che Guevara morreu comigo.
    Le lottatrici, da me, salgono sul ring con la gonna larga. | As lutadoras, comigo, sobem no ringue de saia rodada.
    Al posto dell'autobus, prendi la funivia. | No lugar do ônibus, você pega o teleférico.
    Una strada è chiamata "della morte". | Uma estrada é chamada "da morte".
    A Potosí c'era una montagna d'argento. | Em Potosí havia uma montanha de prata.
    Le donne portano la bombetta. | As mulheres usam chapéu-coco.
    Divido con il Perù il lago Titicaca. | Divido com o Peru o lago Titicaca.
    Ho il più grande deserto di sale del mondo. | Tenho o maior deserto de sal do mundo.
    La Paz è a più di tremila metri. | La Paz fica a mais de três mil metros.`),
  card('venezuela', 'Venezuela', 'Venezuela', [], `
    Il mio nome, forse, vuol dire piccola Venezia. | O meu nome, talvez, queira dizer pequena Veneza.
    Amerigo Vespucci vide qui case sull'acqua. | Américo Vespúcio viu aqui casas sobre a água.
    Su un mio lago ci sono fulmini quasi ogni notte. | Num lago meu há raios quase toda noite.
    Mangio più pasta di quasi tutti, dopo l'Italia. | Como mais massa que quase todos, depois da Itália.
    Il baseball, da me, batte il calcio. | O beisebol, comigo, ganha do futebol.
    Ho vinto molte volte Miss Universo. | Ganhei muitas vezes o Miss Universo.
    Le arepas sono il mio pane. | As arepas são o meu pão.
    Simón Bolívar è nato qui. | Simón Bolívar nasceu aqui.
    Ho più petrolio di tutti, ma tanti sono partiti. | Tenho mais petróleo que todos, mas muita gente foi embora.
    La cascata più alta del mondo è mia. | A cachoeira mais alta do mundo é minha.`),
  card('ecuador', 'Ecuador', 'Equador', [], `
    Pago in dollari, ma non sono gli Stati Uniti. | Pago em dólar, mas não sou os Estados Unidos.
    Il famoso cappello di Panama, in realtà, è mio. | O famoso chapéu-panamá, na verdade, é meu.
    Dalla cima del Chimborazo sei il più lontano dal centro della Terra. | Do alto do Chimborazo, você está o mais longe do centro da Terra.
    La mia rosa finisce nei negozi di mezzo mondo. | A minha rosa vai parar nas lojas de meio mundo.
    La mia capitale è tra le più alte. | A minha capital está entre as mais altas.
    Esporto più banane di tutti. | Exporto mais bananas que todos.
    Un piede a nord e uno a sud: la foto è d'obbligo. | Um pé no norte e outro no sul: a foto é obrigatória.
    Le mie tartarughe sono giganti. | As minhas tartarugas são gigantes.
    Darwin ha studiato le mie isole Galápagos. | Darwin estudou as minhas ilhas Galápagos.
    Porto il nome di una linea immaginaria. | Tenho o nome de uma linha imaginária.`),
  card('sweden', 'Svezia', 'Suécia', [], `
    Una mia regina, Cristina, è sepolta in San Pietro. | Uma rainha minha, Cristina, está enterrada na basílica de São Pedro.
    Nel 1958 ho perso una finale contro il giovane Pelé. | Em 1958, perdi uma final para o jovem Pelé.
    La pausa caffè, da me, ha un nome: fika. | A pausa do café, comigo, tem nome: fika.
    Un mio inventore ha creato la dinamite e poi un premio. | Um inventor meu criou a dinamite e depois um prêmio.
    Il papà resta a casa con il neonato per mesi. | O pai fica meses em casa com o bebê.
    Un'aringa fermentata, da me, puzza moltissimo. | Um arenque fermentado, comigo, fede demais.
    Zlatan Ibrahimović è nato a Malmö. | Zlatan Ibrahimović nasceu em Malmö.
    Pippi Calzelunghe ha le trecce rosse. | Píppi Meialonga tem tranças ruivas.
    Gli ABBA cantavano per me. | O ABBA cantava por mim.
    Con me monti i mobili da solo: IKEA. | Comigo você monta os móveis sozinho: IKEA.`),
  card('norway', 'Norvegia', 'Noruega', [], `
    Lo stoccafisso della cucina veneta arriva da me. | O bacalhau seco da cozinha vêneta vem de mim.
    Un veneziano, Querini, naufragò su una mia isola nel Quattrocento. | Um veneziano, Querini, naufragou numa ilha minha no século 15.
    Vinco più medaglie invernali di tutti. | Ganho mais medalhas de inverno que todos.
    Un pinguino di Edimburgo è un mio generale. | Um pinguim de Edimburgo é meu general.
    Ho detto no due volte all'Unione europea. | Disse não duas vezes à União Europeia.
    Il petrolio mi ha resa ricca. | O petróleo me deixou rica.
    Quasi tutte le mie auto nuove sono elettriche. | Quase todos os meus carros novos são elétricos.
    D'estate, a nord, il sole non tramonta. | No verão, no norte, o sol não se põe.
    Munch ha dipinto qui L'urlo. | Munch pintou aqui O Grito.
    I fiordi sono la mia meraviglia. | Os fiordes são a minha maravilha.`),
  card('denmark', 'Danimarca', 'Dinamarca', [], `
    Lo scultore Thorvaldsen lasciò me per vivere a Roma. | O escultor Thorvaldsen me deixou para viver em Roma.
    L'isola più grande del mondo è mia. | A maior ilha do mundo é minha.
    La mia bandiera è la più vecchia ancora in uso. | A minha bandeira é a mais antiga ainda em uso.
    Lascio i bambini dormire fuori, nel passeggino. | Deixo os bebês dormirem do lado de fora, no carrinho.
    Ho una parola per il piacere di stare al caldo: hygge. | Tenho uma palavra para o prazer de ficar no quentinho: hygge.
    C'è del marcio qui, dice Amleto. | Há algo de podre aqui, diz Hamlet.
    Quasi la metà dell'elettricità mi viene dal vento. | Quase metade da eletricidade me vem do vento.
    Una sirenetta guarda il mare della mia capitale. | Uma pequena sereia olha o mar da minha capital.
    Andersen scriveva qui le sue fiabe. | Andersen escrevia aqui os seus contos.
    I mattoncini Lego sono miei. | As pecinhas de Lego são minhas.`),
  card('finland', 'Finlandia', 'Finlândia', [], `
    L'architetto Alvar Aalto ha una chiesa anche in Emilia. | O arquiteto Alvar Aalto tem uma igreja também na Emília.
    Dicono da anni che sono il Paese più felice. | Dizem há anos que sou o país mais feliz.
    Da me esiste il campionato del mondo di trasporto della moglie. | Comigo existe o campeonato mundial de carregar a esposa.
    Ho più di centomila laghi. | Tenho mais de cem mil lagos.
    I Mumin sono nati qui. | Os Moomins nasceram aqui.
    Kimi Räikkönen parlava pochissimo, e vinceva. | Kimi Räikkönen falava pouquíssimo, e ganhava.
    La mia lingua ha quindici casi. | A minha língua tem quinze casos.
    I miei vecchi telefoni Nokia non si rompevano mai. | Os meus velhos celulares Nokia não quebravam nunca.
    Ci sono più saune che macchine, si scherza. | Há mais saunas que carros, brinca-se.
    Babbo Natale riceve le lettere in Lapponia. | O Papai Noel recebe as cartas na Lapônia.`),
  card('iceland', 'Islanda', 'Islândia', [], `
    Nell'elenco del telefono, si cerca per nome di battesimo. | Na lista telefônica, a gente se procura pelo primeiro nome.
    Il mio parlamento è nato nel 930. | O meu parlamento nasceu em 930.
    Non ho zanzare, o quasi. | Não tenho mosquitos, ou quase.
    A volte sposto una strada per non disturbare gli elfi. | Às vezes desvio uma estrada para não incomodar os elfos.
    Nel 2010 ho fermato gli aerei di mezza Europa. | Em 2010, parei os aviões de meia Europa.
    La cantante Björk viene da me. | A cantora Björk vem de mim.
    Mi scaldo con l'acqua della terra. | Eu me aqueço com a água da terra.
    Non ho un esercito, ma ho l'aurora boreale. | Não tenho exército, mas tenho a aurora boreal.
    Geyser è una parola mia. | Gêiser é uma palavra minha.
    Il mio nome promette solo freddo e ghiaccio. | O meu nome só promete frio e gelo.`),
  card('belgium', 'Belgio', 'Bélgica', [], `
    Nel 1956, a Marcinelle, morirono molti minatori italiani. | Em 1956, em Marcinelle, morreram muitos mineiros italianos.
    Sono rimasto più di un anno senza governo, e andava tutto bene. | Fiquei mais de um ano sem governo, e ia tudo bem.
    Adolphe Sax inventò qui uno strumento. | Adolphe Sax inventou aqui um instrumento.
    Il mio pittore Magritte diceva che una pipa non è una pipa. | O meu pintor Magritte dizia que um cachimbo não é um cachimbo.
    Le patatine fritte sono mie, non francesi. | A batata frita é minha, não francesa.
    Produco più di mille birre. | Produzo mais de mil cervejas.
    I Puffi e Tintin sono nati qui. | Os Smurfs e Tintim nasceram aqui.
    Napoleone perse a Waterloo. | Napoleão perdeu em Waterloo.
    Parlo olandese, francese e un po' di tedesco. | Falo holandês, francês e um pouco de alemão.
    La mia capitale è anche quella dell'Unione europea. | A minha capital é também a da União Europeia.`),
  card('austria', 'Austria', 'Áustria', [], `
    Milano e Venezia sono state mie fino all'Ottocento. | Milão e Veneza foram minhas até o século 19.
    L'Alto Adige era una mia terra fino al 1919. | O Alto Ádige era uma terra minha até 1919.
    Il mio nome vuol dire regno dell'est. | O meu nome quer dizer reino do leste.
    Molti turisti mi confondono con un Paese di canguri. | Muitos turistas me confundem com um país de cangurus.
    La Red Bull ha qui la sua sede. | A Red Bull tem aqui a sua sede.
    Sissi era la mia imperatrice. | Sissi era a minha imperatriz.
    Freud riceveva qui i pazienti. | Freud recebia aqui os pacientes.
    La Sachertorte è il mio dolce. | A Sachertorte é o meu doce.
    Mozart è nato a Salisburgo. | Mozart nasceu em Salzburgo.
    La mia capitale balla il valzer. | A minha capital dança valsa.`),
  card('poland', 'Polonia', 'Polônia', [], `
    Il mio inno nomina l'Italia, e quello italiano nomina me. | O meu hino cita a Itália, e o italiano me cita.
    Una regina di Bari, Bona Sforza, portò qui le verdure. | Uma rainha de Bari, Bona Sforza, trouxe para cá as verduras.
    Sono sparita dalla carta per centoventitré anni. | Sumi do mapa durante cento e vinte e três anos.
    Una miniera ha chiese scolpite nel sale. | Uma mina tem igrejas esculpidas no sal.
    Copernico fermò il Sole. | Copérnico parou o Sol.
    Marie Curie è nata qui. | Marie Curie nasceu aqui.
    Lech Wałęsa era un elettricista di Danzica. | Lech Wałęsa era um eletricista de Gdansk.
    Chopin portò a Parigi un po' della mia terra. | Chopin levou para Paris um pouco da minha terra.
    Papa Giovanni Paolo II veniva da me. | O papa João Paulo II vinha de mim.
    La seconda guerra mondiale cominciò con la mia invasione. | A Segunda Guerra Mundial começou com a minha invasão.`),
  card('morocco', 'Marocco', 'Marrocos', [], `
    Nel 2022 sono arrivato quarto ai Mondiali: mai nessun africano prima. | Em 2022 fiquei em quarto na Copa: nenhum africano antes.
    Sergio Leone e Ridley Scott hanno girato qui. | Sergio Leone e Ridley Scott filmaram aqui.
    Le capre salgono sugli alberi. | As cabras sobem nas árvores.
    Da me il cuoio si colora in grandi vasche. | Comigo, o couro é tingido em grandes tanques.
    Una mia città è tutta blu. | Uma cidade minha é toda azul.
    Il tè alla menta si versa dall'alto. | O chá de hortelã se serve do alto.
    Bogart e Bergman si dicono addio a Casablanca. | Bogart e Bergman se despedem em Casablanca.
    Quattordici chilometri mi separano dalla Spagna. | Catorze quilômetros me separam da Espanha.
    Le tajine cuociono piano. | As tajines cozinham devagar.
    A Marrakech ti perdi nel mercato. | Em Marrakech, você se perde no mercado.`),
  card('kenya', 'Kenya', 'Quênia', [], `
    A Malindi trovi più italiani che in certi paesi italiani. | Em Malindi, você acha mais italianos que em algumas cidades italianas.
    Un italiano prigioniero scappò per scalare la mia montagna, e tornò. | Um prisioneiro italiano fugiu para escalar a minha montanha, e voltou.
    I miei maratoneti vincono dappertutto. | Os meus maratonistas ganham em todo lugar.
    Si paga con il telefono da molto prima che in Europa. | Aqui se paga com o celular desde muito antes da Europa.
    Wangari Maathai piantò milioni di alberi. | Wangari Maathai plantou milhões de árvores.
    La mia Africa racconta una fattoria ai piedi delle colline Ngong. | Entre Dois Amores conta de uma fazenda ao pé das colinas Ngong.
    I Masai saltano molto in alto. | Os massais pulam muito alto.
    Il padre di Obama era di qui. | O pai de Obama era daqui.
    Gli gnu attraversano il fiume Mara. | Os gnus atravessam o rio Mara.
    Hakuna matata si dice davvero, da me. | Hakuna matata se diz de verdade, comigo.`),
  card('nigeria', 'Nigeria', 'Nigéria', [], `
    Il mio nome viene da un fiume. | O meu nome vem de um rio.
    Osimhen, mio figlio, ha vinto lo scudetto con il Napoli. | Osimhen, meu filho, ganhou o campeonato italiano com o Napoli.
    La scrittrice Chimamanda Ngozi Adichie è nata qui. | A escritora Chimamanda Ngozi Adichie nasceu aqui.
    Ho più di cinquecento lingue. | Tenho mais de quinhentas línguas.
    Fela Kuti inventò l'afrobeat. | Fela Kuti inventou o afrobeat.
    Wole Soyinka vinse il Nobel. | Wole Soyinka ganhou o Nobel.
    La mia città più grande è Lagos. | A minha maior cidade é Lagos.
    Nollywood è il mio cinema. | Nollywood é o meu cinema.
    Sono il Paese più popoloso dell'Africa. | Sou o país mais populoso da África.
    Le mie Super Aquile giocano in verde. | As minhas Super Águias jogam de verde.`),
  card('israel', 'Israele', 'Israel', [], `
    Nel deserto ho inventato l'irrigazione a gocce. | No deserto, inventei a irrigação por gotejamento.
    Il sabato, molti autobus non passano. | No sábado, muitos ônibus não passam.
    Einstein rifiutò di essere il mio presidente. | Einstein recusou ser o meu presidente.
    Ho resuscitato una lingua antica. | Ressuscitei uma língua antiga.
    Tutti, anche le ragazze, fanno il militare. | Todos, até as moças, fazem o serviço militar.
    Sul Mar Morto si galleggia leggendo il giornale. | No Mar Morto, a gente boia lendo o jornal.
    Nazareth e Haifa sono mie città. | Nazaré e Haifa são cidades minhas.
    Sono nato nel 1948. | Nasci em 1948.
    Davanti a un muro, lasci un biglietto. | Diante de um muro, você deixa um bilhete.
    La mia bandiera ha una stella a sei punte. | A minha bandeira tem uma estrela de seis pontas.`),
  card('saudi-arabia', 'Arabia Saudita', 'Arábia Saudita', [], `
    Fino al 2018, le donne non potevano guidare. | Até 2018, as mulheres não podiam dirigir.
    La Supercoppa italiana si è giocata spesso da me. | A Supercopa italiana foi jogada muitas vezes comigo.
    Non ho neanche un fiume permanente. | Não tenho nem um rio permanente.
    Voglio costruire una città lunga e sottile nel deserto. | Quero construir uma cidade comprida e fina no deserto.
    Porto il nome di una famiglia. | Tenho o nome de uma família.
    Sulla mia bandiera verde c'è una spada. | Na minha bandeira verde há uma espada.
    Cristiano Ronaldo è venuto a giocare qui. | Cristiano Ronaldo veio jogar aqui.
    Aramco vende il mio petrolio. | A Aramco vende o meu petróleo.
    Medina custodisce la tomba del Profeta. | Medina guarda o túmulo do Profeta.
    Milioni di musulmani vengono ogni anno alla Mecca. | Milhões de muçulmanos vêm todo ano a Meca.`),
  card('united-arab-emirates', 'Emirati Arabi Uniti', 'Emirados Árabes Unidos', ['Emirati Arabi', 'Emirati'], `
    Sono nato nel 1971 da sette territori. | Nasci em 1971 de sete territórios.
    Vendo oro in un distributore automatico. | Vendo ouro numa máquina automática.
    Nove abitanti su dieci vengono da fuori. | Nove em cada dez habitantes vêm de fora.
    Papa Francesco venne da me nel 2019: era la prima volta. | O papa esteve aqui em 2019: era a primeira vez.
    Puoi sciare al chiuso con quaranta gradi fuori. | Você pode esquiar num lugar fechado com quarenta graus do lado de fora.
    La Ferrari ha qui un parco divertimenti. | A Ferrari tem aqui um parque de diversões.
    Un'isola ha la forma di una palma. | Uma ilha tem a forma de uma palmeira.
    La polizia guida auto da corsa. | A polícia dirige carros de corrida.
    Il grattacielo più alto del mondo è mio. | O arranha-céu mais alto do mundo é meu.
    Dubai e Abu Dhabi sono le mie città famose. | Dubai e Abu Dhabi são as minhas cidades famosas.`),
  card('vietnam', 'Vietnam', 'Vietnã', [], `
    Un gesuita aiutò a scrivere la mia lingua con le lettere latine. | Um jesuíta ajudou a escrever a minha língua com as letras latinas.
    Quaranta persone su cento si chiamano Nguyễn. | Quarenta em cada cem pessoas se chamam Nguyễn.
    Da me il caffè si beve anche con l'uovo. | Comigo, o café se bebe até com ovo.
    Dopo il Brasile, produco più caffè di tutti. | Depois do Brasil, produzo mais café que todos.
    Attraversare la strada tra i motorini è un'arte. | Atravessar a rua entre as motinhos é uma arte.
    Un cappello a cono protegge dal sole. | Um chapéu em cone protege do sol.
    Il pho è la zuppa della colazione. | O pho é a sopa do café da manhã.
    La baia di Ha Long ha duemila isolotti. | A baía de Ha Long tem duas mil ilhotas.
    Hanoi è la mia capitale. | Hanói é a minha capital.
    Apocalypse Now racconta una guerra combattuta qui. | Apocalypse Now conta uma guerra travada aqui.`),
  card('indonesia', 'Indonesia', 'Indonésia', [], `
    La mia bandiera è uguale a quella di Monaco. | A minha bandeira é igual à de Mônaco.
    Emilio Salgari metteva spesso i suoi pirati nei miei mari. | Emilio Salgari punha muitas vezes os seus piratas nos meus mares.
    Sto spostando la mia capitale. | Estou mudando a minha capital de lugar.
    Un mio caffè passa nella pancia di un animaletto. | Um café meu passa pela barriga de um bichinho.
    Un drago vive a Komodo, ma non sputa fuoco. | Um dragão vive em Komodo, mas não cospe fogo.
    Ho più di diecimila isole. | Tenho mais de dez mil ilhas.
    Il Krakatoa si sentì a migliaia di chilometri. | O Krakatoa foi ouvido a milhares de quilômetros.
    Sono il Paese con più musulmani. | Sou o país com mais muçulmanos.
    Giava e Sumatra sono mie. | Java e Sumatra são minhas.
    A Bali vengono surfisti e sposi. | A Bali vêm surfistas e recém-casados.`),
  card('philippines', 'Filippine', 'Filipinas', [], `
    Antonio Pigafetta, di Vicenza, raccontò l'arrivo di Magellano da me. | Antonio Pigafetta, de Vicenza, contou a chegada de Magalhães até mim.
    Porto il nome di un re di Spagna. | Tenho o nome de um rei da Espanha.
    Il mio Natale comincia a settembre. | O meu Natal começa em setembro.
    Le jeepney sono autobus coloratissimi. | Os jeepneys são ônibus coloridíssimos.
    Manny Pacquiao, pugile, è diventato senatore. | Manny Pacquiao, boxeador, virou senador.
    Una mia first lady aveva migliaia di scarpe. | Uma primeira-dama minha tinha milhares de sapatos.
    Molte famiglie italiane conoscono le mie badanti. | Muitas famílias italianas conhecem as minhas cuidadoras.
    Sono un Paese asiatico quasi tutto cattolico. | Sou um país asiático quase todo católico.
    Il karaoke è una cosa seria. | O karaokê é coisa séria.
    La mia capitale è Manila. | A minha capital é Manila.`),
  card('singapore', 'Singapore', 'Singapura', [], `
    Masticare la gomma per strada costa caro. | Mascar chiclete na rua sai caro.
    La mia capitale ha il mio nome, e anche tutto il resto. | A minha capital tem o meu nome, e todo o resto também.
    Una guida di pneumatici ha premiato una mia bancarella. | Um guia de pneus premiou uma barraquinha minha.
    Il mio simbolo è metà leone e metà pesce. | O meu símbolo é metade leão e metade peixe.
    Il malese, il cinese, il tamil e l'inglese sono le mie lingue. | O malaio, o chinês, o tâmil e o inglês são as minhas línguas.
    Una piscina sta sopra tre grattacieli. | Uma piscina fica em cima de três arranha-céus.
    Ho un aeroporto con la cascata dentro. | Tenho um aeroporto com uma cachoeira dentro.
    La Formula Uno corre da me di notte. | A Fórmula 1 corre comigo à noite.
    Sandokan passava da queste parti. | Sandokan passava por estas bandas.
    Sono una città e uno Stato, pulitissimo. | Sou uma cidade e um Estado, limpíssimo.`),
  card('dominican-republic', 'Repubblica Dominicana', 'República Dominicana', [], `
    La mia bandiera ha una Bibbia al centro. | A minha bandeira tem uma Bíblia no centro.
    Il fratello di Colombo fondò la mia capitale. | O irmão de Colombo fundou a minha capital.
    Divido l'isola con un altro Paese che parla francese. | Divido a ilha com outro país, que fala francês.
    Le balene vengono a Samaná in inverno. | As baleias vêm a Samaná no inverno.
    Il larimar è una pietra blu solo mia. | O larimar é uma pedra azul só minha.
    I miei giocatori di baseball sono ricchissimi. | Os meus jogadores de beisebol são riquíssimos.
    La bachata è nata qui. | A bachata nasceu aqui.
    Il merengue, da me, si balla e non si mangia. | O merengue, comigo, se dança, não se come.
    Molti italiani hanno aperto un bar a Boca Chica. | Muitos italianos abriram um bar em Boca Chica.
    Punta Cana è la mia spiaggia da pacchetto turistico. | Punta Cana é a minha praia de pacote turístico.`),
  card('costa-rica', 'Costa Rica', 'Costa Rica', [], `
    Nel 2014 ho battuto l'Italia ai Mondiali. | Em 2014, ganhei da Itália na Copa.
    Ho abolito l'esercito nel 1948. | Aboli o exército em 1948.
    Nel sud, a San Vito, si parla ancora un po' d'italiano. | No sul, em San Vito, ainda se fala um pouco de italiano.
    Metà dei miei uccelli non li hai mai visti. | Metade dos meus pássaros, você nunca viu.
    Il bradipo è il mio cittadino più calmo. | A preguiça é a minha cidadã mais calma.
    Quasi tutta la mia elettricità è pulita. | Quase toda a minha eletricidade é limpa.
    "Pura vida" è il mio ciao. | "Pura vida" é o meu oi.
    Le tartarughe tornano a Tortuguero. | As tartarugas voltam a Tortuguero.
    Sto tra il Nicaragua e Panama. | Fico entre a Nicarágua e o Panamá.
    Il mio nome promette una riva piena di ricchezza. | O meu nome promete uma margem cheia de riqueza.`),
  card('panama', 'Panama', 'Panamá', [], `
    Da me l'alba arriva dal Pacifico, in certi punti. | Comigo, em alguns pontos, o sol nasce no Pacífico.
    Un cappello ha il mio nome, ma non è nato qui. | Um chapéu tem o meu nome, mas não nasceu aqui.
    Mi separai dalla Colombia nel 1903. | Eu me separei da Colômbia em 1903.
    Ho migliaia di navi che non hanno mai visto il mio porto. | Tenho milhares de navios que nunca viram o meu porto.
    Nel 2016 dei documenti segreti fecero scandalo. | Em 2016, documentos secretos causaram escândalo.
    I Guna vendono stoffe piene di colori. | Os gunas vendem tecidos cheios de cores.
    La strada Panamericana si interrompe nella mia giungla. | A rodovia Pan-Americana se interrompe na minha selva.
    Collego due Americhe. | Ligo duas Américas.
    Migliaia di operai morirono per la mia opera più famosa. | Milhares de operários morreram pela minha obra mais famosa.
    Le navi passano dall'Atlantico al Pacifico grazie al mio canale. | Os navios passam do Atlântico ao Pacífico graças ao meu canal.`),
  card('ukraine', 'Ucraina', 'Ucrânia', [], `
    Il mio nome, forse, vuol dire terra di confine. | O meu nome, talvez, queira dizer terra de fronteira.
    Odessa fu progettata anche da architetti italiani. | Odessa foi projetada também por arquitetos italianos.
    Shevchenko ha fatto felici i milanisti. | Shevchenko fez felizes os torcedores do Milan.
    Dipingo uova bellissime a Pasqua. | Pinto ovos lindíssimos na Páscoa.
    Il borsch è la mia zuppa rossa. | O borsch é a minha sopa vermelha.
    Ho vinto l'Eurovision nel 2022. | Ganhei o Eurovision em 2022.
    Nel 1986 un reattore esplose a Chernobyl. | Em 1986, um reator explodiu em Chernobyl.
    Il mio grano nutre molti Paesi. | O meu trigo alimenta muitos países.
    Un ex comico è diventato presidente. | Um ex-comediante virou presidente.
    La mia bandiera è cielo blu e grano giallo. | A minha bandeira é céu azul e trigo amarelo.`),
  card('czech-republic', 'Repubblica Ceca', 'República Tcheca', ['Cechia'], `
    Casanova morì in un mio castello. | Casanova morreu num castelo meu.
    Bevo più birra di tutti. | Bebo mais cerveja que todos.
    La parola robot è nata qui, a teatro. | A palavra robô nasceu aqui, no teatro.
    Le lenti a contatto morbide sono una mia invenzione. | As lentes de contato gelatinosas são uma invenção minha.
    Mi sono separata senza litigare nel 1993. | Eu me separei sem brigar em 1993.
    Kafka era nato nella mia capitale. | Kafka nasceu na minha capital.
    Un orologio con gli apostoli attira i turisti. | Um relógio com os apóstolos atrai os turistas.
    Milan Kundera scrisse dell'insostenibile leggerezza. | Milan Kundera escreveu sobre a insustentável leveza.
    La Skoda è mia. | A Skoda é minha.
    Praga è la mia capitale. | Praga é a minha capital.`),
  card('hungary', 'Ungheria', 'Hungria', [], `
    István Türr, uno dei Mille di Garibaldi, era mio. | István Türr, um dos Mil de Garibaldi, era meu.
    La mia lingua somiglia al finlandese, non a quelle dei vicini. | A minha língua parece com o finlandês, não com as dos vizinhos.
    La mia corona ha la croce storta. | A minha coroa tem a cruz torta.
    Il signor Biro inventò la penna. | O senhor Biró inventou a caneta.
    I ragazzi della via Pál vivevano qui. | Os Meninos da Rua Paulo viviam aqui.
    Rubik inventò un cubo impossibile. | Rubik inventou um cubo impossível.
    Nel 1956 mi ribellai ai sovietici. | Em 1956, me rebelei contra os soviéticos.
    Metto la paprica dappertutto. | Ponho páprica em tudo.
    Il gulasch è la mia zuppa di carne. | O gulash é a minha sopa de carne.
    Il Danubio divide in due la mia capitale. | O Danúbio divide em duas a minha capital.`),
])
