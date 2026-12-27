import { card, cards } from './helpers.ts'

// 🕵️ Chi sono? · Capitais 1 (shop deck): the best-known capitals. The id is the country, for the flag. Ids are stable.
// Each line: the clue | its Portuguese translation.

export const CAPITALS_1 = cards('capitals-1', [
  card('brazil', 'Brasilia', 'Brasília', [], `
    Un santo italiano, Don Bosco, mi avrebbe sognata. | Um santo italiano, Dom Bosco, teria sonhado comigo.
    Il lago che mi circonda è artificiale. | O lago que me cerca é artificial.
    Ho pochi marciapiedi e molte macchine. | Tenho poucas calçadas e muitos carros.
    I miei indirizzi sembrano codici. | Os meus endereços parecem códigos.
    La mia cattedrale ha angeli appesi al soffitto. | A minha catedral tem anjos pendurados no teto.
    Dall'alto sembro un aereo. | Do alto, pareço um avião.
    Sono nata il ventuno aprile 1960. | Nasci em 21 de abril de 1960.
    Niemeyer ha disegnato i miei palazzi. | Niemeyer desenhou os meus palácios.
    Juscelino Kubitschek mi ha voluta. | Juscelino Kubitschek me quis.
    Ho preso il posto di Rio de Janeiro. | Tomei o lugar do Rio de Janeiro.`),
  card('argentina', 'Buenos Aires', 'Buenos Aires', [], `
    Molte mie parole di strada, come "laburar", vengono dall'italiano. | Muitas gírias minhas, como "laburar", vêm do italiano.
    Nel mio quartiere La Boca sbarcavano i genovesi. | No meu bairro La Boca desembarcavam os genoveses.
    Il mio teatro Colón ha un'acustica perfetta. | O meu teatro Colón tem uma acústica perfeita.
    Borges mi scriveva quando già non mi vedeva. | Borges me escrevia quando já não me via.
    La pizza, da me, è alta e piena di formaggio. | A pizza, comigo, é alta e cheia de queijo.
    Mafalda abitava qui, a San Telmo. | Mafalda morava aqui, em San Telmo.
    Il mio viale più largo si chiama Nove Luglio. | A minha avenida mais larga se chama Nove de Julho.
    Una mia piazza ha visto camminare le madri con il fazzoletto bianco. | Uma praça minha viu caminharem as mães de lenço branco.
    Evita parlava da un balcone rosa. | Evita falava de uma sacada rosa.
    Il mio nome promette arie buone. | O meu nome promete bons ares.`),
  card('united-states', 'Washington', 'Washington', ['Washington DC', 'Washington D.C.'], `
    Non faccio parte di nessuno Stato. | Não faço parte de nenhum estado.
    Nessun mio palazzo è più alto dell'obelisco. | Nenhum prédio meu é mais alto que o obelisco.
    I fratelli Piccirilli, toscani, scolpirono la statua di Lincoln. | Os irmãos Piccirilli, da Toscana, esculpiram a estátua de Lincoln.
    In primavera ho migliaia di ciliegi giapponesi. | Na primavera, tenho milhares de cerejeiras japonesas.
    I miei musei Smithsonian sono gratuiti. | Os meus museus Smithsonian são gratuitos.
    Un edificio a cinque lati è vicino a me. | Um edifício de cinco lados fica perto de mim.
    Martin Luther King raccontò qui il suo sogno. | Martin Luther King contou aqui o seu sonho.
    Il Campidoglio, da me, non è quello di Roma. | O Capitólio, comigo, não é o de Roma.
    Porto il nome del primo presidente. | Tenho o nome do primeiro presidente.
    La Casa Bianca è al numero 1600. | A Casa Branca fica no número 1600.`),
  card('canada', 'Ottawa', 'Ottawa', [], `
    La regina Vittoria mi scelse, forse guardando una mappa. | A rainha Vitória me escolheu, talvez olhando um mapa.
    Prima mi chiamavo Bytown. | Antes eu me chamava Bytown.
    Ho una Little Italy con una festa a giugno. | Tenho uma Little Italy com uma festa em junho.
    L'Olanda mi regala tulipani ogni anno. | A Holanda me dá tulipas todo ano.
    Un ragno gigante di bronzo sta davanti a un museo. | Uma aranha gigante de bronze fica na frente de um museu.
    In inverno si va in ufficio sui pattini. | No inverno, vai-se ao trabalho de patins.
    Il mio canale Rideau è dell'Unesco. | O meu canal Rideau é da Unesco.
    Parlo inglese e, dall'altra parte del fiume, francese. | Falo inglês e, do outro lado do rio, francês.
    Tutti pensano che la capitale sia Toronto. | Todos acham que a capital é Toronto.
    Il parlamento ha la Torre della Pace. | O parlamento tem a Torre da Paz.`),
  card('mexico', 'Città del Messico', 'Cidade do México', [], `
    Sto affondando di qualche centimetro ogni anno. | Estou afundando alguns centímetros por ano.
    Tina Modotti, friulana, mi fotografò negli anni Venti. | Tina Modotti, do Friul, me fotografou nos anos 20.
    Ho più di centocinquanta musei. | Tenho mais de cento e cinquenta museus.
    A Xochimilco vai in barca tra i fiori. | Em Xochimilco, você anda de barco entre as flores.
    Trotsky è morto da me. | Trótski morreu comigo.
    Nel 1968, due pugni neri si alzarono sul podio. | Em 1968, dois punhos negros se ergueram no pódio.
    Lo stadio Azteca ha visto due finali mondiali. | O estádio Azteca viu duas finais de Copa.
    La casa di Frida è blu. | A casa de Frida é azul.
    Ero Tenochtitlán, una città sull'acqua. | Eu era Tenochtitlán, uma cidade sobre a água.
    La Madonna di Guadalupe attira milioni di persone. | Nossa Senhora de Guadalupe atrai milhões de pessoas.`),
  card('japan', 'Tokyo', 'Tóquio', [], `
    Ho più ristoranti stellati di Parigi. | Tenho mais restaurantes estrelados que Paris.
    Dei signori in guanti bianchi ti spingono nel treno. | Senhores de luvas brancas empurram você para dentro do trem.
    Un cane, Hachikō, aspetta ancora davanti a una stazione. | Um cachorro, Hachikō, ainda espera na frente de uma estação.
    Prima del 1868 mi chiamavo Edo. | Antes de 1868, eu me chamava Edo.
    A Shibuya attraversano in tremila insieme. | Em Shibuya, três mil pessoas atravessam juntas.
    Una torre rossa copia quella di Parigi. | Uma torre vermelha copia a de Paris.
    Godzilla mi ha distrutta molte volte. | Godzilla me destruiu muitas vezes.
    Nel 2021 Jacobs vinse qui i cento metri. | Em 2021, Jacobs ganhou aqui os cem metros.
    L'imperatore vive al mio centro. | O imperador vive no meu centro.
    Con i dintorni, sono tra le più popolose del mondo. | Com os arredores, estou entre as mais populosas do mundo.`),
  card('china', 'Pechino', 'Pequim', [], `
    Marco Polo mi chiamava Cambaluc. | Marco Polo me chamava de Cambaluc.
    Matteo Ricci è sepolto da me. | Matteo Ricci está enterrado comigo.
    L'anatra laccata è il mio piatto. | O pato laqueado é o meu prato.
    Il mio stadio sembra un nido. | O meu estádio parece um ninho.
    Gli hutong sono i miei vicoli vecchi. | Os hutongs são os meus becos antigos.
    Ho ospitato i Giochi estivi e quelli invernali. | Recebi os Jogos de verão e os de inverno.
    Un film di Bertolucci racconta il mio ultimo imperatore. | Um filme de Bertolucci conta o meu último imperador.
    Nel 1989 un uomo fermò i carri armati. | Em 1989, um homem parou os tanques.
    Il mio nome vuol dire capitale del nord. | O meu nome quer dizer capital do norte.
    La Città Proibita oggi non è più proibita. | A Cidade Proibida hoje não é mais proibida.`),
  card('india', 'Nuova Delhi', 'Nova Délhi', ['New Delhi', 'Delhi'], `
    Un inglese, Lutyens, disegnò i miei viali. | Um inglês, Lutyens, desenhou as minhas avenidas.
    Le scimmie entrano negli uffici. | Os macacos entram nos escritórios.
    Una colonna di ferro, da me, non arrugginisce da secoli. | Uma coluna de ferro, comigo, não enferruja há séculos.
    In autunno la mia aria è quasi irrespirabile. | No outono, o meu ar é quase irrespirável.
    Un tempio ha la forma di un fiore di loto. | Um templo tem a forma de uma flor de lótus.
    Gandhi fu ucciso qui, nel 1948. | Gandhi foi morto aqui, em 1948.
    Ho preso il posto di Calcutta. | Tomei o lugar de Calcutá.
    Il Forte Rosso ospita il discorso di agosto. | O Forte Vermelho recebe o discurso de agosto.
    I tuk tuk gialli e verdi suonano sempre. | Os tuk-tuks amarelos e verdes buzinam sempre.
    Agra e il Taj Mahal sono a poche ore. | Agra e o Taj Mahal ficam a poucas horas.`),
  card('france', 'Parigi', 'Paris', [], `
    Un italiano rubò un quadro da un mio museo nel 1911. | Um italiano roubou um quadro de um museu meu em 1911.
    Oscar Wilde e Jim Morrison riposano da me. | Oscar Wilde e Jim Morrison descansam comigo.
    Modigliani dipingeva qui i suoi colli lunghi. | Modigliani pintava aqui os seus pescoços longos.
    Renzo Piano mi ha dato un museo con i tubi fuori. | Renzo Piano me deu um museu com os canos do lado de fora.
    Mia nonna si chiamava Lutezia. | A minha avó se chamava Lutécia.
    Nel 2024 gli atleti hanno sfilato in barca. | Em 2024, os atletas desfilaram de barco.
    Sotto di me ci sono milioni di ossa. | Embaixo de mim há milhões de ossos.
    Un topo cucina nei miei ristoranti, al cinema. | Um rato cozinha nos meus restaurantes, no cinema.
    La Senna mi divide. | O Sena me divide.
    Mi chiamano la città della luce. | Me chamam de cidade luz.`),
  card('italy', 'Roma', 'Roma', [], `
    Una lupa mi ha quasi fatto da mamma. | Uma loba quase foi minha mãe.
    Le mie fontanelle si chiamano nasoni. | As minhas bicas se chamam nasoni.
    I gatti dormono dove morì Cesare. | Os gatos dormem onde César morreu.
    Il mio compleanno è il ventuno aprile. | O meu aniversário é em 21 de abril.
    S.P.Q.R. è scritto anche sui miei tombini. | S.P.Q.R. está escrito até nos meus bueiros.
    Se guardi il mio nome al contrario, trovi l'amore. | Se você ler o meu nome ao contrário, encontra o amor.
    Totti è l'ottavo re. | Totti é o oitavo rei.
    Tutte le strade portano da me. | Todos os caminhos levam a mim.
    Il Tevere mi attraversa. | O Tibre me atravessa.
    Mi chiamano la città eterna. | Me chamam de cidade eterna.`),
  card('spain', 'Madrid', 'Madri', [], `
    Il mio simbolo è un orso accanto a un albero di corbezzolo. | O meu símbolo é um urso ao lado de um medronheiro.
    Un tempio egizio vero sta in un mio parco. | Um templo egípcio de verdade fica num parque meu.
    Il ristorante più vecchio del mondo è da me, dice un libro di record. | O restaurante mais antigo do mundo fica comigo, diz um livro de recordes.
    Il Prado conserva le tele di Tiziano. | O Prado guarda as telas de Ticiano.
    Nel 1982 gli azzurri alzarono qui la Coppa. | Em 1982, a Azzurra ergueu aqui a Taça.
    Guernica, di Picasso, vive qui. | Guernica, de Picasso, vive aqui.
    La notte, da me, comincia dopo mezzanotte. | A noite, comigo, começa depois da meia-noite.
    A Puerta del Sol si mangiano dodici chicchi d'uva. | Na Puerta del Sol se comem doze uvas.
    Almodóvar mi filma sempre a colori vivaci. | Almodóvar sempre me filma em cores vivas.
    Il Bernabéu è lo stadio del Real. | O Bernabéu é o estádio do Real.`),
  card('portugal', 'Lisbona', 'Lisboa', [], `
    Sant'Antonio, per i padovani, è di Padova; per me, è mio. | Santo Antônio, para os paduanos, é de Pádua; para mim, é meu.
    La libreria più vecchia del mondo ancora aperta è qui. | A livraria mais antiga do mundo ainda aberta fica aqui.
    Tabucchi fece passeggiare Pereira nelle mie strade. | Tabucchi fez Pereira passear pelas minhas ruas.
    Ho sette colline e molti mal di gambe. | Tenho sete colinas e muita dor nas pernas.
    Il primo novembre 1755 tremai e bruciai. | Em 1º de novembro de 1755, tremi e queimei.
    Un ponte rosso somiglia a quello di San Francisco. | Uma ponte vermelha parece com a de São Francisco.
    Il tram 28 sale scricchiolando. | O bonde 28 sobe rangendo.
    Il pastel de nata è nato a Belém. | O pastel de nata nasceu em Belém.
    Pessoa beve ancora un caffè, di bronzo, al Chiado. | Pessoa ainda toma um café, em bronze, no Chiado.
    Il Tago arriva da me e trova l'oceano. | O Tejo chega a mim e encontra o oceano.`),
  card('germany', 'Berlino', 'Berlim', [], `
    Ho più ponti di Venezia. | Tenho mais pontes que Veneza.
    Un orso è il mio simbolo. | Um urso é o meu símbolo.
    L'omino del semaforo porta il cappello. | O homenzinho do semáforo usa chapéu.
    Kennedy disse di essere un mio cittadino. | Kennedy disse que era um cidadão meu.
    David Bowie scrisse Heroes da me. | David Bowie escreveu Heroes comigo.
    Nel 2006 gli azzurri vinsero qui il Mondiale. | Em 2006, a Azzurra ganhou aqui a Copa.
    Il currywurst si mangia per strada. | O currywurst se come na rua.
    Una mia isola è piena di musei. | Uma ilha minha é cheia de museus.
    La porta di Brandeburgo è il mio simbolo. | O Portão de Brandemburgo é o meu símbolo.
    Il muro cadde nel 1989. | O muro caiu em 1989.`),
  card('united-kingdom', 'Londra', 'Londres', [], `
    I Romani mi fondarono sul fiume. | Os romanos me fundaram à beira do rio.
    Se i corvi lasciano la mia torre, cade il regno. | Se os corvos deixarem a minha torre, cai o reino.
    Nel 1666 bruciai per quattro giorni. | Em 1666, queimei por quatro dias.
    Mazzini visse qui in esilio. | Mazzini viveu aqui no exílio.
    Un orso peruviano arrivò alla mia stazione di Paddington. | Um urso peruano chegou à minha estação de Paddington.
    Attenti allo spazio tra il treno e la banchina! | Cuidado com o vão entre o trem e a plataforma!
    Sherlock Holmes abitava al 221B. | Sherlock Holmes morava no 221B.
    Nel 2021 gli azzurri vinsero qui gli Europei ai rigori. | Em 2021, a Azzurra ganhou aqui a Eurocopa nos pênaltis.
    I miei autobus sono rossi e a due piani. | Os meus ônibus são vermelhos e de dois andares.
    Il Tamigi passa sotto Tower Bridge. | O Tâmisa passa embaixo da Tower Bridge.`),
  card('australia', 'Canberra', 'Camberra', [], `
    Il mio nome, forse, vuol dire luogo di incontro. | O meu nome, talvez, queira dizer lugar de encontro.
    Un architetto di Chicago mi disegnò, con la moglie. | Um arquiteto de Chicago me desenhou, com a esposa.
    Il mio lago porta il nome dell'architetto, Burley Griffin. | O meu lago tem o nome do arquiteto, Burley Griffin.
    Un italiano, Romaldo Giurgola, progettò il mio parlamento. | Um italiano, Romaldo Giurgola, projetou o meu parlamento.
    I canguri entrano nei giardini. | Os cangurus entram nos jardins.
    Sono lontana dalla spiaggia, che per il mio Paese è strano. | Fico longe da praia, o que é estranho no meu país.
    Il mio memoriale di guerra commuove tutti. | O meu memorial de guerra comove todos.
    A settembre faccio festa ai fiori. | Em setembro, faço festa para as flores.
    Due città litigavano, e scelsero me. | Duas cidades brigavam, e escolheram a mim.
    Non sono né Sydney né Melbourne. | Não sou nem Sydney nem Melbourne.`),
  card('russia', 'Mosca', 'Moscou', [], `
    In italiano, il mio nome è anche quello di un insetto. | Em italiano, o meu nome é também o de um inseto.
    Aristotele Fioravanti, di Bologna, costruì una mia cattedrale. | Aristotele Fioravanti, de Bolonha, construiu uma catedral minha.
    Le mie stazioni della metro hanno lampadari. | As minhas estações de metrô têm lustres.
    Bulgakov fece arrivare qui il diavolo. | Bulgákov fez o diabo chegar aqui.
    Nel 1812 bruciai davanti a Napoleone. | Em 1812, queimei diante de Napoleão.
    Lenin riposa in una piazza. | Lênin descansa numa praça.
    Il Bolshoi danza per me. | O Bolshoi dança por mim.
    San Basilio ha cupole come gelati. | São Basílio tem cúpulas como sorvetes.
    Il primo McDonald's sovietico fece una fila di ore. | O primeiro McDonald's soviético teve fila de horas.
    Il Cremlino è il mio cuore. | O Kremlin é o meu coração.`),
  card('egypt', 'Il Cairo', 'Cairo', ['Cairo'], `
    Il mio nome arabo vuol dire la vittoriosa. | O meu nome árabe quer dizer a vitoriosa.
    In un cimitero, da me, vivono migliaia di famiglie. | Num cemitério, comigo, vivem milhares de famílias.
    Una moschea antica, Al-Azhar, è anche università. | Uma mesquita antiga, Al-Azhar, é também universidade.
    Napoleone mi conquistò per poco. | Napoleão me conquistou por pouco tempo.
    Nagib Mahfuz racconta i miei vicoli. | Naguib Mahfuz conta os meus becos.
    Mi chiamano la città dei mille minareti. | Me chamam de cidade dos mil minaretes.
    Il traffico non conosce regole. | O trânsito não conhece regras.
    Piazza Tahrir ha cambiato la storia nel 2011. | A praça Tahrir mudou a história em 2011.
    Il Nilo mi attraversa. | O Nilo me atravessa.
    Le piramidi di Giza si vedono dai miei palazzi. | As pirâmides de Gizé são vistas dos meus prédios.`),
  card('chile', 'Santiago', 'Santiago', ['Santiago del Cile'], `
    Ho molte sorelle con il mio stesso nome, una in Spagna. | Tenho muitas irmãs com o mesmo nome, uma na Espanha.
    La mia torre è la più alta del Sudamerica. | A minha torre é a mais alta da América do Sul.
    Un architetto romano, Toesca, disegnò il palazzo presidenziale. | Um arquiteto romano, Toesca, desenhou o palácio presidencial.
    Il Mapocho è un fiume marrone. | O Mapocho é um rio marrom.
    In un'ora arrivi sulle piste da sci. | Em uma hora, você chega às pistas de esqui.
    Una casa di Neruda si chiama La Chascona. | Uma casa de Neruda se chama La Chascona.
    Un film di Nanni Moretti parla dell'ambasciata italiana qui. | Um filme de Nanni Moretti fala da embaixada italiana aqui.
    Allende morì alla Moneda. | Allende morreu em La Moneda.
    Valparaíso è il mare più vicino. | Valparaíso é o mar mais próximo.
    Le Ande sembrano finire nella mia strada. | Os Andes parecem terminar na minha rua.`),
  card('peru', 'Lima', 'Lima', [], `
    In italiano il mio nome è anche un attrezzo per le unghie. | Em italiano, o meu nome é também uma lixa de unha.
    Da me non piove quasi mai, ma il cielo è grigio. | Comigo quase nunca chove, mas o céu é cinza.
    Una piramide di mattoni sta tra i condomini. | Uma pirâmide de tijolos fica entre os prédios.
    Pizarro mi chiamò Città dei Re. | Pizarro me chamou de Cidade dos Reis.
    Vargas Llosa mi ha messa in molti romanzi. | Vargas Llosa me pôs em muitos romances.
    Santa Rosa è la mia patrona. | Santa Rosa é a minha padroeira.
    I miei balconi di legno sono coperti. | As minhas sacadas de madeira são fechadas.
    A Miraflores si vola col parapendio. | Em Miraflores se voa de parapente.
    Le migliori cucine del mondo, oggi, sono anche mie. | As melhores cozinhas do mundo, hoje, também são minhas.
    Il ceviche si mangia a pranzo, guardando il Pacifico. | O ceviche se come no almoço, olhando o Pacífico.`),
  card('colombia', 'Bogotá', 'Bogotá', [], `
    La domenica, le strade sono delle biciclette. | No domingo, as ruas são das bicicletas.
    Prima di me c'era un villaggio dei Muisca. | Antes de mim havia uma aldeia dos muíscas.
    La leggenda dell'Eldorado nasce in un lago vicino. | A lenda do Eldorado nasce num lago próximo.
    Gli autobus rossi hanno strade solo loro. | Os ônibus vermelhos têm ruas só deles.
    A Monserrate si sale in funicolare. | A Monserrate se sobe de funicular.
    I mimi insegnarono a rispettare i semafori. | Mímicos ensinaram a respeitar os semáforos.
    Il mio Museo dell'Oro brilla nel buio. | O meu Museu do Ouro brilha no escuro.
    Sono a duemilaseicento metri: porta una giacca! | Fico a dois mil e seiscentos metros: leve um casaco!
    Un quartiere colorato si chiama La Candelaria. | Um bairro colorido se chama La Candelaria.
    Medellín è la mia rivale. | Medellín é a minha rival.`),
  card('greece', 'Atene', 'Atenas', [], `
    Una dea mi regalò un ulivo e vinse. | Uma deusa me deu uma oliveira e venceu.
    Un generale veneziano bombardò il mio tempio nel 1687. | Um general veneziano bombardeou o meu templo em 1687.
    Socrate bevve qui la cicuta. | Sócrates bebeu aqui a cicuta.
    La mia civetta è sulla moneta da un euro. | A minha coruja está na moeda de um euro.
    Il Pireo è il mio porto. | O Pireu é o meu porto.
    Baldini vinse qui la maratona nel 2004. | Baldini ganhou aqui a maratona em 2004.
    Le prime Olimpiadi moderne sono state da me, nel 1896. | As primeiras Olimpíadas modernas foram comigo, em 1896.
    La democrazia è nata nelle mie piazze. | A democracia nasceu nas minhas praças.
    Il souvlaki si mangia a Monastiraki. | O souvlaki se come em Monastiraki.
    L'Acropoli mi guarda dall'alto. | A Acrópole me olha do alto.`),
  card('netherlands', 'Amsterdam', 'Amsterdã', [], `
    Sto in piedi su milioni di pali di legno. | Fico de pé sobre milhões de estacas de madeira.
    Le case sono strette perché si pagava la larghezza. | As casas são estreitas porque se pagava pela largura.
    Ogni anno pescano migliaia di biciclette dai canali. | Todo ano pescam milhares de bicicletas dos canais.
    Il governo, però, sta all'Aia. | O governo, porém, fica em Haia.
    Rembrandt dipinse qui la Ronda di notte. | Rembrandt pintou aqui A Ronda Noturna.
    Johan Cruijff ha dato il nome allo stadio. | Johan Cruijff deu nome ao estádio.
    I fiori, da me, si comprano al mercato galleggiante. | As flores, comigo, se compram no mercado flutuante.
    In certi caffè non si va per il caffè. | Em certos cafés, ninguém vai pelo café.
    La casa di Anna Frank è sempre piena di gente. | A casa de Anne Frank está sempre cheia de gente.
    Van Gogh ha qui il suo museo. | Van Gogh tem aqui o seu museu.`),
  card('switzerland', 'Berna', 'Berna', [], `
    Einstein pensò qui la relatività, in un ufficio brevetti. | Einstein pensou aqui a relatividade, num escritório de patentes.
    Non sono né Zurigo né Ginevra, e nessuno ci crede. | Não sou nem Zurique nem Genebra, e ninguém acredita.
    Una fontana ha un orco che mangia i bambini. | Uma fonte tem um ogro que come crianças.
    D'estate, la gente torna a casa nuotando nel fiume. | No verão, as pessoas voltam para casa nadando no rio.
    Sei chilometri di portici mi proteggono dalla pioggia. | Seis quilômetros de arcadas me protegem da chuva.
    Il Toblerone è nato da me. | O Toblerone nasceu comigo.
    Il fiume Aare mi abbraccia. | O rio Aare me abraça.
    Paul Klee ha qui un museo di Renzo Piano. | Paul Klee tem aqui um museu de Renzo Piano.
    Gli orsi vivono davvero in un mio parco. | Os ursos vivem de verdade num parque meu.
    La torre dell'orologio, Zytglogge, fa spettacolo ogni ora. | A torre do relógio, Zytglogge, faz show a cada hora.`),
  card('ireland', 'Dublino', 'Dublin', [], `
    Quattro premi Nobel della letteratura sono legati a me. | Quatro prêmios Nobel de Literatura são ligados a mim.
    I Vichinghi mi fondarono vicino a uno stagno nero. | Os vikings me fundaram perto de uma lagoa negra.
    Le mie porte hanno tutti i colori. | As minhas portas têm todas as cores.
    La mamma di Marconi veniva dalla mia isola. | A mãe de Marconi vinha da minha ilha.
    Il Trinity College custodisce il Libro di Kells. | O Trinity College guarda o Livro de Kells.
    Molly Malone vende i suoi molluschi in statua. | Molly Malone vende os seus mariscos em forma de estátua.
    Il sedici giugno tutti si vestono come Leopold Bloom. | Em 16 de junho, todos se vestem como Leopold Bloom.
    La fabbrica della Guinness è la mia attrazione numero uno. | A fábrica da Guinness é a minha atração número um.
    A Temple Bar si canta fino a tardi. | Em Temple Bar se canta até tarde.
    Il fiume Liffey mi taglia in due. | O rio Liffey me corta em duas.`),
  card('cuba', "L'Avana", 'Havana', ['Avana'], `
    Hemingway mi lasciò due bar famosi e un conto aperto. | Hemingway me deixou dois bares famosos e uma conta aberta.
    Il mio lungomare, il Malecón, è il salotto di tutti. | A minha orla, o Malecón, é a sala de todos.
    Il mio Capitolio somiglia a quello di Washington. | O meu Capitólio parece com o de Washington.
    Alle nove di sera si sente un colpo di cannone. | Às nove da noite se ouve um tiro de canhão.
    Al Coppelia si fa la fila per il gelato. | Na Coppelia se faz fila para o sorvete.
    Le mie Chevrolet rosa portano a spasso i turisti. | Os meus Chevrolets rosa levam os turistas para passear.
    Compay Segundo e il Buena Vista Social Club cantavano qui. | Compay Segundo e o Buena Vista Social Club cantavam aqui.
    Il Che mi guarda da Plaza de la Revolución. | O Che me olha da Plaza de la Revolución.
    I miei palazzi colorati aspettano un po' di vernice. | Os meus prédios coloridos esperam um pouco de tinta.
    Una canzone di Camila Cabello mi canta. | Uma canção de Camila Cabello me canta.`),
  card('south-korea', 'Seul', 'Seul', ['Seoul'], `
    Un ruscello coperto da una strada è tornato alla luce. | Um riacho coberto por uma via voltou à luz.
    Il confine più pericoloso è a cinquanta chilometri. | A fronteira mais perigosa fica a cinquenta quilômetros.
    I palazzi antichi sono gratis se porti l'hanbok. | Os palácios antigos são de graça se você usar o hanbok.
    Il wifi c'è anche in montagna. | Tem wi-fi até na montanha.
    Nel 1988 ho ospitato le Olimpiadi. | Em 1988, recebi as Olimpíadas.
    Un film con una casa elegante e una cantina si svolge qui. | Um filme com uma casa elegante e um porão se passa aqui.
    Gyeongbokgung è il mio palazzo reale. | Gyeongbokgung é o meu palácio real.
    Il fiume Han mi divide. | O rio Han me divide.
    Gangnam è un mio quartiere, e Psy ci ballava. | Gangnam é um bairro meu, e Psy dançava lá.
    Metà del Paese vive da me o vicino. | Metade do país vive em mim ou por perto.`),
  card('turkey', 'Ankara', 'Ancara', [], `
    Una lana morbida, l'angora, prende il nome da me. | Uma lã macia, o angorá, tira o nome de mim.
    I gatti bianchi con gli occhi diversi sono miei. | Os gatos brancos de olhos diferentes são meus.
    Augusto ha qui un tempio con le sue memorie. | Augusto tem aqui um templo com as suas memórias.
    Un tempo ero una piccola città di pastori di capre. | Antigamente eu era uma cidadezinha de pastores de cabras.
    Gli Ittiti riempiono il mio museo. | Os hititas enchem o meu museu.
    La capitale, prima del 1923, era un'altra. | A capital, antes de 1923, era outra.
    Tutti dicono Istanbul, e sbagliano. | Todos dizem Istambul, e erram.
    Sto nel centro dell'Anatolia. | Fico no centro da Anatólia.
    Atatürk mi scelse. | Atatürk me escolheu.
    Atatürk riposa nel mio mausoleo. | Atatürk descansa no meu mausoléu.`),
  card('thailand', 'Bangkok', 'Bangkok', [], `
    Il mio vero nome ha più di cento lettere. | O meu nome verdadeiro tem mais de cem letras.
    Un torinese, Annibale Rigotti, costruì la sala del trono. | Um turinense, Annibale Rigotti, construiu a sala do trono.
    Affondo un po' ogni anno. | Afundo um pouco a cada ano.
    Qui bevi un cocktail al sessantesimo piano. | Aqui você toma um drinque no sexagésimo andar.
    I monaci in arancione prendono il battello. | Os monges de laranja pegam o barco.
    Un Buddha di cinque tonnellate è d'oro vero. | Um Buda de cinco toneladas é de ouro de verdade.
    I tuk tuk contrattano il prezzo. | Os tuk-tuks negociam o preço.
    Khao San Road è piena di zaini. | A Khao San Road é cheia de mochilas.
    Una notte da leoni 2 finisce male da me. | Se Beber, Não Case 2 acaba mal comigo.
    Il Buddha sdraiato è lungo quarantasei metri. | O Buda deitado tem quarenta e seis metros.`),
  card('uruguay', 'Montevideo', 'Montevidéu', [], `
    Il mio nome, forse, viene da "ho visto un monte". | O meu nome, talvez, venha de "eu vi um monte".
    Garibaldi abitava da me, e la sua casa è un museo. | Garibaldi morava comigo, e a casa dele é um museu.
    Mario Palanti, milanese, costruì il mio palazzo più famoso. | Mario Palanti, de Milão, construiu o meu prédio mais famoso.
    Eduardo Galeano scriveva al Café Brasilero. | Eduardo Galeano escrevia no Café Brasilero.
    La mia Rambla costeggia il fiume per chilometri. | A minha Rambla acompanha o rio por quilômetros.
    Il Palacio Salvo è la mia cartolina. | O Palacio Salvo é o meu cartão-postal.
    Lo stadio Centenario ospitò la prima finale mondiale. | O estádio Centenario recebeu a primeira final de Copa.
    Il candombe riempie i quartieri di tamburi. | O candombe enche os bairros de tambores.
    Peñarol e Nacional si odiano da sempre. | Peñarol e Nacional se odeiam desde sempre.
    Buenos Aires sta dall'altra parte del Río de la Plata. | Buenos Aires fica do outro lado do Rio da Prata.`),
  card('austria', 'Vienna', 'Viena', [], `
    Il cornetto italiano, forse, è figlio di un mio dolce. | O croissant italiano, talvez, seja filho de um doce meu.
    Metastasio, poeta romano, viveva alla mia corte. | Metastasio, poeta romano, vivia na minha corte.
    Il terzo uomo scappa nelle mie fogne. | O Terceiro Homem foge pelos meus esgotos.
    La casa di Hundertwasser non ha linee dritte. | A casa de Hundertwasser não tem linhas retas.
    Il concerto di Capodanno arriva in tutte le case. | O concerto de Ano-Novo chega a todas as casas.
    Il bacio di Klimt è al Belvedere. | O Beijo de Klimt fica no Belvedere.
    Nei miei caffè si legge il giornale per ore. | Nos meus cafés se lê o jornal por horas.
    Sissi correva nei corridoi di Schönbrunn. | Sissi corria pelos corredores de Schönbrunn.
    Beethoven cambiò qui casa decine di volte. | Beethoven mudou de casa aqui dezenas de vezes.
    Il bel Danubio blu è la mia musica. | O Danúbio Azul é a minha música.`),
])
