import { card, cards } from './helpers.ts'

// 🕵️ Chi sono? · Países 4 (shop deck): the hard ones. Ids are stable.
// Each line: the clue | its Portuguese translation.

export const COUNTRIES_4 = cards('countries-4', [
  card('guatemala', 'Guatemala', 'Guatemala', [], `
    Il mio nome vuol dire luogo di molti alberi. | O meu nome quer dizer lugar de muitas árvores.
    Il quetzal è il mio uccello e la mia moneta. | O quetzal é o meu pássaro e a minha moeda.
    Rigoberta Menchú vinse il Nobel per la pace. | Rigoberta Menchú ganhou o Nobel da Paz.
    Le minuscole bambole scacciapensieri vengono da me. | As bonequinhas tira-preocupação vêm de mim.
    Ad Antigua si cammina su tappeti di segatura colorata. | Em Antigua se caminha sobre tapetes de serragem colorida.
    In Guerre stellari, i miei templi sono una base ribelle. | Em Guerra nas Estrelas, os meus templos são uma base rebelde.
    Il lago Atitlán è circondato da vulcani. | O lago Atitlán é cercado de vulcões.
    Più di venti lingue maya si parlano ancora. | Mais de vinte línguas maias ainda são faladas.
    Le rovine di Tikal escono dalla giungla. | As ruínas de Tikal saem da selva.
    Confino a nord con il Messico. | Faço fronteira ao norte com o México.`),
  card('haiti', 'Haiti', 'Haiti', [], `
    Gli schiavi si liberarono da soli nel 1804. | Os escravizados se libertaram sozinhos em 1804.
    La Francia e io abbiamo una vecchia storia di debiti. | A França e eu temos uma velha história de dívidas.
    I miei autobus dipinti si chiamano tap-tap. | Os meus ônibus pintados se chamam tap-taps.
    La zuppa di zucca si mangia il primo gennaio. | A sopa de abóbora se come em 1º de janeiro.
    Toussaint Louverture guidò la mia rivolta. | Toussaint Louverture liderou a minha revolta.
    Parlo creolo e francese. | Falo crioulo e francês.
    Il vudù è una religione vera, da me. | O vodu é uma religião de verdade, comigo.
    Nel 2010 un terremoto fece una strage. | Em 2010, um terremoto fez uma tragédia.
    Divido l'isola con la Repubblica Dominicana. | Divido a ilha com a República Dominicana.
    La mia capitale è Port-au-Prince. | A minha capital é Porto Príncipe.`),
  card('nicaragua', 'Nicaragua', 'Nicarágua', [], `
    Il mio lago grande ha un'isola con due vulcani. | O meu lago grande tem uma ilha com dois vulcões.
    Una lingua dei segni nacque qui, inventata dai bambini. | Uma língua de sinais nasceu aqui, inventada pelas crianças.
    Si può scendere da un vulcano nero su una tavola. | Dá para descer um vulcão preto numa prancha.
    Volevano fare qui il canale, poi scelsero Panama. | Queriam fazer aqui o canal, depois escolheram o Panamá.
    Rubén Darío era un mio poeta. | Rubén Darío era um poeta meu.
    Granada e León sono mie, ma non sono in Spagna. | Granada e León são minhas, mas não ficam na Espanha.
    I Clash hanno intitolato un disco ai miei rivoluzionari. | O Clash deu a um disco o nome dos meus revolucionários.
    Daniel Ortega comanda da molto tempo. | Daniel Ortega manda há muito tempo.
    Confino con la Costa Rica a sud. | Faço fronteira com a Costa Rica ao sul.
    La mia capitale è Managua. | A minha capital é Manágua.`),
  card('belize', 'Belize', 'Belize', [], `
    Sulla mia bandiera ci sono due uomini con gli attrezzi. | Na minha bandeira há dois homens com ferramentas.
    Francis Ford Coppola ha un albergo nella mia foresta. | Francis Ford Coppola tem um hotel na minha floresta.
    Ho circa gli abitanti di Bologna. | Tenho mais ou menos os habitantes de Bolonha.
    Madonna canta di una mia isola, San Pedro, dicono. | Madonna canta sobre uma ilha minha, San Pedro, dizem.
    Il giaguaro ha qui una riserva tutta sua. | A onça tem aqui uma reserva só dela.
    Mi chiamavo Honduras Britannico. | Eu me chamava Honduras Britânica.
    Sono l'unico della zona dove l'inglese è ufficiale. | Sou o único da região onde o inglês é oficial.
    La mia barriera corallina è la seconda del mondo. | A minha barreira de corais é a segunda do mundo.
    Il Grande Buco Blu si vede dall'aereo. | O Grande Buraco Azul é visto do avião.
    La mia capitale è Belmopan. | A minha capital é Belmopan.`),
  card('guyana', 'Guyana', 'Guiana', [], `
    I miei vicini parlano spagnolo, portoghese e olandese, ma io no. | Os meus vizinhos falam espanhol, português e holandês, mas eu não.
    Quasi tutti vivono sulla costa, sotto il livello del mare. | Quase todos vivem no litoral, abaixo do nível do mar.
    Il Venezuela vuole più di metà del mio territorio. | A Venezuela quer mais da metade do meu território.
    Molti miei abitanti hanno antenati indiani. | Muitos habitantes meus têm antepassados indianos.
    Jim Jones portò qui i suoi fedeli, nel 1978, e finì in tragedia. | Jim Jones trouxe para cá os seus fiéis, e em 1978 tudo acabou em tragédia.
    La mia cattedrale di legno è altissima. | A minha catedral de madeira é altíssima.
    Il petrolio mi ha appena resa ricca. | O petróleo acaba de me deixar rica.
    La cascata Kaieteur fa un salto di più di duecento metri. | A cachoeira Kaieteur tem uma queda de mais de duzentos metros.
    Sono l'unico Paese del Sudamerica che parla inglese. | Sou o único país da América do Sul que fala inglês.
    La mia capitale è Georgetown. | A minha capital é Georgetown.`),
  card('suriname', 'Suriname', 'Suriname', [], `
    Una sinagoga e una moschea, da me, sono vicine di casa. | Uma sinagoga e uma mesquita, comigo, são vizinhas.
    Gullit e Rijkaard, del grande Milan, hanno il padre di qui. | Gullit e Rijkaard, do grande Milan, têm pai daqui.
    La mia capitale di legno bianco è patrimonio dell'Unesco. | A minha capital de madeira branca é patrimônio da Unesco.
    Gli olandesi mi scambiarono con New York. | Os holandeses me trocaram por Nova York.
    Quasi tutta la mia terra è foresta. | Quase toda a minha terra é floresta.
    Sono il più piccolo Stato del Sudamerica. | Sou o menor Estado da América do Sul.
    Molti giavanesi vennero qui a lavorare. | Muitos javaneses vieram trabalhar aqui.
    Guido a sinistra e parlo olandese. | Dirijo à esquerda e falo holandês.
    Confino con la Guyana francese. | Faço fronteira com a Guiana Francesa.
    La mia capitale è Paramaribo. | A minha capital é Paramaribo.`),
  card('trinidad-and-tobago', 'Trinidad e Tobago', 'Trinidad e Tobago', ['Trinidad'], `
    Ho un lago di asfalto naturale. | Tenho um lago de asfalto natural.
    V. S. Naipaul è nato qui e ha vinto il Nobel. | V. S. Naipaul nasceu aqui e ganhou o Nobel.
    Ho trasformato i bidoni di petrolio in strumenti musicali. | Transformei os tambores de petróleo em instrumentos musicais.
    Il ballo del limbo è nato da me. | A dança do limbo nasceu comigo.
    Il mio peperoncino scorpione è terribile. | A minha pimenta escorpião é terrível.
    Dwight Yorke segnava per me. | Dwight Yorke fazia gols por mim.
    Nicki Minaj è nata qui. | Nicki Minaj nasceu aqui.
    Sono vicinissimo al Venezuela. | Fico pertinho da Venezuela.
    Il calypso e la soca fanno il mio carnevale. | O calipso e a soca fazem o meu carnaval.
    Sono due isole con una "e" in mezzo. | Sou duas ilhas com um "e" no meio.`),
  card('bahamas', 'Bahamas', 'Bahamas', ['Le Bahamas'], `
    Colombo sbarcò per la prima volta su una mia isola. | Colombo desembarcou pela primeira vez numa ilha minha.
    Il mio nome, dicono, viene da "mare basso". | O meu nome, dizem, vem de "mar raso".
    I maiali nuotano con i turisti. | Os porcos nadam com os turistas.
    Hemingway pescava a Bimini. | Hemingway pescava em Bimini.
    Sidney Poitier è cresciuto da me. | Sidney Poitier cresceu comigo.
    I pirati, un tempo, comandavano a Nassau. | Os piratas, antigamente, mandavam em Nassau.
    Una spiaggia, da me, è rosa. | Uma praia, comigo, é rosa.
    Ho settecento isole, quasi tutte vuote. | Tenho setecentas ilhas, quase todas vazias.
    I ricchi nascondono qui soldi e yacht. | Os ricos escondem aqui dinheiro e iates.
    Sono a un passo dalla Florida. | Fico a um passo da Flórida.`),
  card('bhutan', 'Bhutan', 'Butão', [], `
    Non ho neanche un semaforo nella capitale. | Não tenho nem um semáforo na capital.
    La televisione è arrivata solo nel 1999. | A televisão só chegou em 1999.
    Lo sport nazionale è il tiro con l'arco. | O esporte nacional é o arco e flecha.
    Il piatto nazionale è peperoncino con formaggio. | O prato nacional é pimenta com queijo.
    Assorbo più anidride carbonica di quella che produco. | Absorvo mais gás carbônico do que produzo.
    Un monastero è appeso alla roccia: la Tana della Tigre. | Um mosteiro fica pendurado na rocha: o Ninho do Tigre.
    I turisti pagano una tassa per ogni giorno. | Os turistas pagam uma taxa por dia.
    Un drago bianco attraversa la mia bandiera. | Um dragão branco atravessa a minha bandeira.
    Sono un piccolo regno dell'Himalaya. | Sou um pequeno reino do Himalaia.
    Misuro la felicità, non solo i soldi. | Meço a felicidade, não só o dinheiro.`),
  card('myanmar', 'Birmania', 'Mianmar (Birmânia)', ['Myanmar'], `
    Una mia capitale nuova è enorme e quasi vuota. | Uma capital minha, nova, é enorme e quase vazia.
    Le donne si dipingono il viso con una crema gialla. | As mulheres pintam o rosto com um creme amarelo.
    George Orwell faceva qui il poliziotto. | George Orwell era policial aqui.
    I pescatori remano con una gamba sul lago Inle. | Os pescadores remam com uma perna no lago Inle.
    I rubini più belli vengono da me. | Os rubis mais bonitos vêm de mim.
    Una roccia d'oro resta in equilibrio su un precipizio. | Uma rocha dourada fica em equilíbrio num precipício.
    I Rohingya sono scappati in Bangladesh. | Os rohingyas fugiram para Bangladesh.
    Migliaia di templi escono dalla nebbia a Bagan. | Milhares de templos saem da neblina em Bagan.
    I militari hanno ripreso il potere nel 2021. | Os militares retomaram o poder em 2021.
    Aung San Suu Kyi vinse il Nobel da prigioniera. | Aung San Suu Kyi ganhou o Nobel presa.`),
  card('laos', 'Laos', 'Laos', [], `
    Il mio soprannome è terra del milione di elefanti. | O meu apelido é terra de um milhão de elefantes.
    Sono il Paese più bombardato della storia per abitante. | Sou o país mais bombardeado da história por habitante.
    Migliaia di giare di pietra riposano in una pianura. | Milhares de jarros de pedra descansam numa planície.
    I delfini del fiume stanno sparendo. | Os botos do rio estão desaparecendo.
    Il riso appiccicoso si mangia con le mani. | O arroz grudento se come com as mãos.
    All'alba, i monaci di Luang Prabang ricevono cibo. | Ao amanhecer, os monges de Luang Prabang recebem comida.
    I francesi mi hanno lasciato la baguette. | Os franceses me deixaram a baguete.
    Il Mekong è la mia strada. | O Mekong é a minha estrada.
    Sono l'unico della mia zona senza mare. | Sou o único da minha região sem mar.
    La mia capitale è Vientiane. | A minha capital é Vientiane.`),
  card('bangladesh', 'Bangladesh', 'Bangladesh', [], `
    Il mio nome vuol dire Paese dei bengalesi. | O meu nome quer dizer país dos bengalis.
    Il ventuno febbraio il mondo festeggia le lingue grazie a me. | Em 21 de fevereiro, o mundo festeja as línguas graças a mim.
    George Harrison organizzò un concerto per me. | George Harrison organizou um show por mim.
    Molti miei figli vivono a Roma, a Tor Pignattara. | Muitos filhos meus vivem em Roma, em Tor Pignattara.
    Yunus prestava pochi soldi ai poveri. | Yunus emprestava pouco dinheiro aos pobres.
    Un tempo ero il Pakistan orientale. | Antigamente eu era o Paquistão Oriental.
    La tigre vive tra le mie mangrovie. | O tigre vive entre os meus manguezais.
    Il monsone allaga un terzo di me. | A monção alaga um terço de mim.
    Guarda l'etichetta della tua maglietta: forse è cucita qui. | Olhe a etiqueta da sua camiseta: talvez tenha sido costurada aqui.
    La mia capitale è Dacca. | A minha capital é Daca.`),
  card('kazakhstan', 'Kazakistan', 'Cazaquistão', ['Kazakhstan'], `
    Le mele, probabilmente, sono nate qui. | As maçãs, provavelmente, nasceram aqui.
    La mia capitale ha cambiato nome molte volte. | A minha capital mudou de nome muitas vezes.
    Il ciclista Vinokourov veniva da me. | O ciclista Vinokourov vinha de mim.
    Tra i miei vicini c'è un mare che è quasi sparito. | Perto de mim há um mar que quase sumiu.
    Anche Samantha Cristoforetti è partita dalla mia base. | Samantha Cristoforetti também partiu da minha base.
    Produco più uranio di tutti. | Produzo mais urânio que todos.
    Sono il Paese più grande senza oceano. | Sou o maior país sem oceano.
    La mia bandiera è azzurra, con un sole e un'aquila. | A minha bandeira é azul-clara, com um sol e uma águia.
    Gagarin decollò da Baikonur. | Gagarin decolou de Baikonur.
    Borat dice di venire da me, ma io non rido. | Borat diz que vem de mim, mas eu não acho graça.`),
  card('uzbekistan', 'Uzbekistan', 'Uzbequistão', [], `
    Per arrivare al mare devi attraversare almeno due Paesi. | Para chegar ao mar, você precisa atravessar pelo menos dois países.
    La parola algoritmo viene da un matematico di queste terre. | A palavra algoritmo vem de um matemático destas terras.
    Il plov è riso cotto in pentole enormi. | O plov é arroz feito em panelas enormes.
    Tamerlano riposa sotto una cupola blu. | Tamerlão descansa sob uma cúpula azul.
    Il cotone ha bevuto il mio mare d'Aral. | O algodão bebeu o meu mar de Aral.
    Nel 1991 ho lasciato l'Unione Sovietica. | Em 1991, deixei a União Soviética.
    Le stazioni della mia metropolitana sembrano palazzi. | As estações do meu metrô parecem palácios.
    Bukhara era una tappa dei mercanti. | Bucara era uma parada dos mercadores.
    Samarcanda, oh oh oh, cantava Vecchioni. | Samarcanda, oh oh oh, cantava Vecchioni.
    La mia capitale è Tashkent. | A minha capital é Tashkent.`),
  card('georgia', 'Georgia', 'Geórgia', [], `
    Ho lo stesso nome di uno Stato americano. | Tenho o mesmo nome de um estado americano.
    Il vino, dicono gli archeologi, è nato qui ottomila anni fa. | O vinho, dizem os arqueólogos, nasceu aqui há oito mil anos.
    Il vello d'oro di Giasone era da queste parti. | O velocino de ouro de Jasão ficava por aqui.
    Stalin era nato da me, a Gori. | Stálin nasceu comigo, em Gori.
    Il mio alfabeto sembra fatto di viti e di riccioli. | O meu alfabeto parece feito de videiras e de cachos.
    A tavola comanda il tamada, che fa i brindisi. | À mesa manda o tamada, que faz os brindes.
    Il khachapuri è pane con formaggio e uovo. | O khachapuri é pão com queijo e ovo.
    Kvaratskhelia ha fatto sognare Napoli. | Kvaratskhelia fez Nápoles sonhar.
    Sto nel Caucaso, vicino all'Armenia. | Fico no Cáucaso, perto da Armênia.
    La mia capitale è Tbilisi. | A minha capital é Tbilisi.`),
  card('armenia', 'Armenia', 'Armênia', [], `
    Fui il primo Paese ufficialmente cristiano, nel 301. | Fui o primeiro país oficialmente cristão, em 301.
    A Venezia, un'isola custodisce i miei manoscritti. | Em Veneza, uma ilha guarda os meus manuscritos.
    Quasi tutti i cognomi finiscono in -ian. | Quase todos os sobrenomes terminam em -ian.
    Gli scacchi sono materia di scuola. | O xadrez é matéria na escola.
    Il mio albicocco ha dato il nome latino al frutto. | O meu damasqueiro deu o nome latino à fruta.
    L'Ararat è il mio simbolo, ma sta in Turchia. | O Ararat é o meu símbolo, mas fica na Turquia.
    Charles Aznavour aveva qui le radici. | Charles Aznavour tinha aqui as raízes.
    Il genocidio del 1915 è la mia ferita. | O genocídio de 1915 é a minha ferida.
    I System of a Down cantano anche di me. | O System of a Down canta também sobre mim.
    La mia capitale è Erevan. | A minha capital é Erevan.`),
  card('oman', 'Oman', 'Omã', [], `
    Un pezzo di me è chiuso dentro un altro Paese. | Um pedaço de mim fica fechado dentro de outro país.
    Sinbad, dice la leggenda, partì da Sohar. | Simbad, diz a lenda, partiu de Sohar.
    Zanzibar era mia, un tempo. | Zanzibar era minha, antigamente.
    L'incenso profuma le mie case. | O incenso perfuma as minhas casas.
    Il mio sultano Qabus amava la musica classica. | O meu sultão Qabus amava a música clássica.
    Un pugnale curvo sta sulla mia bandiera. | Um punhal curvo está na minha bandeira.
    Le navi di petrolio passano dal mio stretto. | Os navios de petróleo passam pelo meu estreito.
    Le tartarughe depongono le uova a Ras al Jinz. | As tartarugas põem ovos em Ras al Jinz.
    Confino con lo Yemen e gli Emirati. | Faço fronteira com o Iêmen e os Emirados.
    La mia capitale è Mascate. | A minha capital é Mascate.`),
  card('syria', 'Siria', 'Síria', [], `
    Palmira è una città di colonne nel mio deserto. | Palmira é uma cidade de colunas no meu deserto.
    San Paolo cadde da cavallo sulla mia strada, dicono. | São Paulo caiu do cavalo na minha estrada, dizem.
    Il sapone di Aleppo è verde e famoso. | O sabão de Aleppo é verde e famoso.
    Padre Dall'Oglio, gesuita romano, è scomparso qui. | O padre Dall'Oglio, jesuíta romano, desapareceu aqui.
    In un mio villaggio si parla ancora la lingua di Gesù. | Numa aldeia minha ainda se fala a língua de Jesus.
    Una delle musiche più antiche del mondo viene da Ugarit. | Uma das músicas mais antigas do mundo vem de Ugarit.
    Il Crac dei Cavalieri è un castello delle crociate. | O Krak dos Cavaleiros é um castelo das cruzadas.
    La guerra cominciò nel 2011. | A guerra começou em 2011.
    La famiglia Assad è scappata nel 2024. | A família Assad fugiu em 2024.
    La mia capitale è Damasco. | A minha capital é Damasco.`),
  card('cyprus', 'Cipro', 'Chipre', [], `
    Otello, di Shakespeare, si svolge in gran parte da me. | Otelo, de Shakespeare, se passa em grande parte comigo.
    Venezia mi ebbe da una regina, Caterina Cornaro. | Veneza me recebeu de uma rainha, Caterina Cornaro.
    Sulla mia bandiera c'è la mia forma. | Na minha bandeira está a minha forma.
    Il rame, in latino, prende il nome da me. | O cobre, em latim, tira o nome de mim.
    Afrodite uscì dal mare su una mia spiaggia. | Afrodite saiu do mar numa praia minha.
    Il formaggio halloumi non si scioglie sulla griglia. | O queijo halloumi não derrete na grelha.
    Guido a sinistra, ma pago in euro. | Dirijo à esquerda, mas pago em euro.
    Dal 1974 sono divisa in due. | Desde 1974 estou dividida em duas.
    Una parte di me parla greco e un'altra turco. | Uma parte de mim fala grego e outra, turco.
    La mia capitale è Nicosia. | A minha capital é Nicósia.`),
  card('malta', 'Malta', 'Malta', [], `
    Parlo una lingua semitica piena di parole siciliane. | Falo uma língua semítica cheia de palavras sicilianas.
    Caravaggio dipinse qui il suo quadro più grande. | Caravaggio pintou aqui o seu maior quadro.
    I miei templi sono più vecchi delle piramidi. | Os meus templos são mais velhos que as pirâmides.
    San Paolo naufragò sulle mie coste. | São Paulo naufragou no meu litoral.
    Ho una croce a otto punte. | Tenho uma cruz de oito pontas.
    Il falcone del mio film è finto. | O falcão do meu filme é falso.
    Una finestra di roccia è caduta nel 2017. | Uma janela de rocha caiu em 2017.
    Molti studenti vengono da me per l'inglese. | Muitos estudantes vêm a mim por causa do inglês.
    Gozo è la mia isola piccola. | Gozo é a minha ilha pequena.
    La mia capitale è La Valletta. | A minha capital é Valletta.`),
  card('estonia', 'Estonia', 'Estônia', [], `
    Skype è nato da me. | O Skype nasceu comigo.
    Si vota su internet dal 2005. | Aqui se vota pela internet desde 2005.
    Nel 1989, due milioni di persone si presero per mano. | Em 1989, dois milhões de pessoas deram as mãos.
    Cantando, ho lasciato l'Unione Sovietica. | Cantando, deixei a União Soviética.
    Metà di me è coperta di boschi. | Metade de mim é coberta de bosques.
    La mia lingua è cugina del finlandese. | A minha língua é prima do finlandês.
    Ho più di duemila isole. | Tenho mais de duas mil ilhas.
    Puoi diventare mio residente digitale senza venirci. | Você pode virar meu residente digital sem vir aqui.
    Sono la più a nord delle tre baltiche. | Sou a mais ao norte das três bálticas.
    La mia capitale è Tallinn. | A minha capital é Tallinn.`),
  card('slovenia', 'Slovenia', 'Eslovênia', [], `
    Il mio nome in inglese contiene la parola amore. | O meu nome em inglês contém a palavra amor.
    A Gorizia, una piazza è metà italiana e metà mia. | Em Gorizia, uma praça é metade italiana e metade minha.
    Melania Trump è nata qui. | Melania Trump nasceu aqui.
    Nelle mie grotte vive un animale cieco e rosa, il proteo. | Nas minhas grutas vive um animal cego e rosado, o proteu.
    I cavalli lipizzani nascono neri e diventano bianchi. | Os cavalos lipizzanos nascem escuros e ficam brancos.
    Tadej Pogačar vince in bicicletta. | Tadej Pogačar vence de bicicleta.
    Un'isoletta con una chiesa sta nel lago di Bled. | Uma ilhota com uma igreja fica no lago de Bled.
    Le grotte di Postumia hanno il trenino. | As grutas de Postojna têm trenzinho.
    Ho solo quarantasette chilometri di mare, vicino a Trieste. | Tenho só quarenta e sete quilômetros de mar, perto de Trieste.
    La mia capitale è Lubiana. | A minha capital é Liubliana.`),
  card('albania', 'Albania', 'Albânia', [], `
    In Italia, gli arbëreshë parlano una mia lingua antica. | Na Itália, os arbëreshë falam uma língua antiga minha.
    Nel 1991 una nave piena arrivò a Bari. | Em 1991, um navio lotado chegou a Bari.
    Molti miei nonni hanno imparato l'italiano dalla televisione. | Muitos avós meus aprenderam italiano pela televisão.
    Madre Teresa era del mio popolo. | Madre Teresa era do meu povo.
    Skanderbeg difese le mie montagne. | Skanderbeg defendeu as minhas montanhas.
    Un dittatore riempì i campi di bunker. | Um ditador encheu os campos de bunkers.
    Un'aquila nera con due teste sta sulla bandiera rossa. | Uma águia preta de duas cabeças está na bandeira vermelha.
    Dua Lipa ha qui le sue radici. | Dua Lipa tem aqui as suas raízes.
    D'estate gli italiani scoprono Ksamil e Saranda. | No verão, os italianos descobrem Ksamil e Saranda.
    La mia capitale è Tirana. | A minha capital é Tirana.`),
  card('liechtenstein', 'Liechtenstein', 'Liechtenstein', [], `
    Ho abolito l'esercito nel 1868 e uno in più tornò a casa, si racconta. | Aboli o exército em 1868, e um a mais voltou para casa, dizem.
    Il principe invita tutti nel suo giardino a Ferragosto. | O príncipe convida todos para o seu jardim em 15 de agosto.
    Il mio inno ha la stessa musica di quello inglese. | O meu hino tem a mesma música do inglês.
    Produco denti finti per mezzo mondo. | Produzo dentes postiços para meio mundo.
    Ho più aziende che abitanti, si diceva. | Tenho mais empresas que habitantes, diziam.
    Per vedere il mare bisogna passare due confini. | Para ver o mar, é preciso cruzar duas fronteiras.
    Non ho né aeroporto né moneta mia. | Não tenho nem aeroporto nem moeda minha.
    Pago in franchi svizzeri. | Pago em francos suíços.
    Sto tra la Svizzera e l'Austria. | Fico entre a Suíça e a Áustria.
    La mia capitale è Vaduz. | A minha capital é Vaduz.`),
  card('rwanda', 'Ruanda', 'Ruanda', [], `
    In parlamento ci sono più donne che uomini. | No parlamento há mais mulheres que homens.
    L'ultimo sabato del mese, tutti puliscono le strade. | No último sábado do mês, todos limpam as ruas.
    I sacchetti di plastica sono vietati. | As sacolas de plástico são proibidas.
    Il mio nome era sulla maglia di una squadra inglese. | O meu nome estava na camisa de um time inglês.
    I droni portano il sangue agli ospedali. | Os drones levam sangue aos hospitais.
    Mi chiamano terra delle mille colline. | Me chamam de terra das mil colinas.
    Dian Fossey viveva qui nella nebbia. | Dian Fossey vivia aqui na neblina.
    I gorilla di montagna sono il mio tesoro. | Os gorilas-das-montanhas são o meu tesouro.
    Hutu e Tutsi: nel 1994 fu genocidio. | Hutus e tutsis: em 1994 houve um genocídio.
    La mia capitale è Kigali. | A minha capital é Kigali.`),
  card('botswana', 'Botswana', 'Botsuana', [], `
    La mia moneta, pula, vuol dire pioggia. | A minha moeda, pula, quer dizer chuva.
    Una detective gentile, Mma Ramotswe, lavora qui nei romanzi. | Uma detetive gentil, Mma Ramotswe, trabalha aqui nos romances.
    Il mio primo presidente sposò una ragazza inglese e fece scandalo. | O meu primeiro presidente se casou com uma inglesa e causou escândalo.
    Un fiume, da me, muore nella sabbia. | Um rio, comigo, morre na areia.
    Letsile Tebogo ha vinto l'oro a Parigi. | Letsile Tebogo ganhou o ouro em Paris.
    I diamanti pagano le mie scuole. | Os diamantes pagam as minhas escolas.
    Nessun Paese ha più elefanti. | Nenhum país tem mais elefantes.
    Il delta dell'Okavango è un paradiso. | O delta do Okavango é um paraíso.
    Il Kalahari copre quasi tutto. | O Kalahari cobre quase tudo.
    La mia capitale è Gaborone. | A minha capital é Gaborone.`),
  card('namibia', 'Namibia', 'Namíbia', [], `
    Una città fantasma è piena di sabbia fino alle finestre. | Uma cidade fantasma está cheia de areia até as janelas.
    Nel deserto ci sono cavalli selvaggi. | No deserto há cavalos selvagens.
    Le donne himba si coprono di terra rossa. | As mulheres himba se cobrem de terra vermelha.
    La mia birra segue una legge tedesca. | A minha cerveja segue uma lei alemã.
    Ho una striscia lunga e strana, il Caprivi. | Tenho uma faixa comprida e estranha, o Caprivi.
    La Costa degli Scheletri è piena di navi perse. | A Costa dos Esqueletos é cheia de navios perdidos.
    Il ghepardo corre soprattutto qui. | O guepardo corre principalmente aqui.
    Le mie dune arancioni sono altissime. | As minhas dunas alaranjadas são altíssimas.
    Sono indipendente dal Sudafrica dal 1990. | Sou independente da África do Sul desde 1990.
    La mia capitale è Windhoek. | A minha capital é Windhoek.`),
  card('zimbabwe', 'Zimbabwe', 'Zimbábue', [], `
    Il mio nome vuol dire grandi case di pietra. | O meu nome quer dizer grandes casas de pedra.
    Un mio leone, Cecil, fece piangere internet. | Um leão meu, Cecil, fez a internet chorar.
    Ho sedici lingue ufficiali. | Tenho dezesseis línguas oficiais.
    Un mio uccello di pietra è sulla bandiera. | Um pássaro de pedra meu está na bandeira.
    Una mia banconota era da cento trilioni. | Uma cédula minha era de cem trilhões.
    Doris Lessing è cresciuta da me. | Doris Lessing cresceu comigo.
    Mugabe comandò per trentasette anni. | Mugabe mandou por trinta e sete anos.
    Un tempo ero la Rhodesia. | Antigamente eu era a Rodésia.
    Le cascate Vittoria sono per metà mie. | As cataratas Vitória são metade minhas.
    La mia capitale è Harare. | A minha capital é Harare.`),
  card('mauritius', 'Mauritius', 'Maurício', ['Maurizio'], `
    Mark Twain scrisse che il paradiso fu copiato da me. | Mark Twain escreveu que o paraíso foi copiado de mim.
    Un mio francobollo blu vale una fortuna. | Um selo azul meu vale uma fortuna.
    A Chamarel la terra ha sette colori. | Em Chamarel, a terra tem sete cores.
    Un uccello che non volava, il dodo, viveva solo qui. | Um pássaro que não voava, o dodô, só vivia aqui.
    Una cascata sembra cadere sotto il mare. | Uma cachoeira parece cair embaixo do mar.
    Olandesi, francesi e inglesi mi hanno avuta. | Holandeses, franceses e ingleses me tiveram.
    Molti sposi italiani vengono in luna di miele. | Muitos recém-casados italianos vêm em lua de mel.
    Lo zucchero copriva quasi tutta l'isola. | O açúcar cobria quase toda a ilha.
    Sono nell'oceano Indiano, vicino a Réunion. | Fico no oceano Índico, perto de Reunião.
    La mia capitale è Port Louis. | A minha capital é Port Louis.`),
  card('fiji', 'Figi', 'Fiji', ['Isole Figi', 'Fiji'], `
    Ho più di trecento isole. | Tenho mais de trezentas ilhas.
    La mia acqua minerale costa cara a New York. | A minha água mineral custa caro em Nova York.
    Tom Hanks parlava qui con un pallone. | Tom Hanks conversava aqui com uma bola.
    Un tempo mi chiamavano isole dei cannibali. | Antigamente me chamavam de ilhas dos canibais.
    Gli uomini portano la gonna, il sulu. | Os homens usam saia, o sulu.
    Si beve la kava seduti in cerchio. | Aqui se bebe kava sentado em roda.
    Laguna blu, con Brooke Shields, è stato girato da me. | A Lagoa Azul, com Brooke Shields, foi filmado comigo.
    Sono fra i primi a vedere il nuovo anno. | Estou entre os primeiros a ver o ano novo.
    Ho vinto l'oro olimpico nel rugby a sette. | Ganhei o ouro olímpico no rúgbi de sete.
    "Bula!" è il mio ciao. | "Bula!" é o meu oi.`),
])
