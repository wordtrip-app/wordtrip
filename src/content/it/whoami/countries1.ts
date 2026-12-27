import { card, cards } from './helpers.ts'

// 🕵️ Chi sono? · Países 1 (shop deck, 🧃 Básicos): the best-known countries, in very simple Italian. Ids are stable.
// Each line: the clue | its Portuguese translation.

export const COUNTRIES_1 = cards('countries-1', [
  card('brazil', 'Brasile', 'Brasil', [], `
    Milioni di veneti e lombardi sono venuti da me nell'Ottocento. | Milhões de vênetos e lombardos vieram para mim no século 19.
    Un mio dialetto, il talian, somiglia al veneto. | Um dialeto meu, o talian, parece com o vêneto.
    La mia capitale è nata in soli quattro anni. | A minha capital nasceu em só quatro anos.
    A Capodanno molti si vestono di bianco e vanno in spiaggia. | No Ano-Novo, muita gente se veste de branco e vai à praia.
    Il sabato si mangia un piatto di fagioli neri. | No sábado se come um prato de feijão preto.
    Confino con quasi tutti i Paesi del mio continente. | Faço fronteira com quase todos os países do meu continente.
    Parlo portoghese, ma non sono in Europa. | Falo português, mas não estou na Europa.
    Ho vinto cinque Mondiali di calcio. | Ganhei cinco Copas do Mundo.
    Il samba e la bossa nova sono nati qui. | O samba e a bossa nova nasceram aqui.
    Un Cristo a braccia aperte guarda Rio. | Um Cristo de braços abertos olha para o Rio.`),
  card('argentina', 'Argentina', 'Argentina', [], `
    Più della metà dei miei abitanti ha almeno un parente italiano. | Mais da metade dos meus habitantes tem ao menos um parente italiano.
    Il ventinove del mese mangio gli gnocchi. | No dia 29 do mês, eu como nhoque.
    Il mio nome viene dal latino per argento. | O meu nome vem do latim para prata.
    Nel libro Cuore, un bambino mi attraversa per cercare la mamma. | No livro Coração, um menino me atravessa para procurar a mãe.
    Papa Francesco era un mio cittadino. | O papa Francisco era um cidadão meu.
    I gauchos cavalcano nella pampa. | Os gaúchos cavalgam no pampa.
    In fondo a me c'è la Terra del Fuoco. | No meu extremo fica a Terra do Fogo.
    La mia carne alla griglia è famosa. | A minha carne na grelha é famosa.
    Il tango è nato nei miei porti. | O tango nasceu nos meus portos.
    Maradona e Messi hanno giocato per me. | Maradona e Messi jogaram por mim.`),
  card('united-states', 'Stati Uniti', 'Estados Unidos', ['USA', "Stati Uniti d'America", 'America'], `
    Il mio nome comune viene da un navigatore di Firenze, Amerigo. | O meu nome comum vem de um navegador de Florença, Américo.
    Misuro ancora in miglia e in libbre. | Ainda meço em milhas e em libras.
    A novembre mangio un tacchino enorme. | Em novembro, como um peru enorme.
    Ho comprato l'Alaska dai russi. | Comprei o Alasca dos russos.
    Sono fatto di cinquanta pezzi. | Sou feito de cinquenta pedaços.
    Il mio presidente vive in una casa bianca. | O meu presidente mora numa casa branca.
    Festeggio il quattro luglio. | Festejo no dia 4 de julho.
    Hollywood è a casa mia. | Hollywood fica na minha casa.
    Milioni di italiani sono sbarcati a Ellis Island. | Milhões de italianos desembarcaram em Ellis Island.
    La mia bandiera ha stelle e strisce. | A minha bandeira tem estrelas e listras.`),
  card('canada', 'Canada', 'Canadá', [], `
    Il mio esploratore Giovanni Caboto era italiano. | O meu explorador Giovanni Caboto era italiano.
    Ho più laghi di tutti gli altri Paesi messi insieme, si dice. | Tenho mais lagos que todos os outros países juntos, dizem.
    In una mia provincia si parla francese. | Numa província minha se fala francês.
    La mia polizia va a cavallo, con la giacca rossa. | A minha polícia anda a cavalo, de casaco vermelho.
    Il basket l'ha inventato uno dei miei. | O basquete foi inventado por um dos meus.
    Metto lo sciroppo su tutto. | Ponho xarope em tudo.
    D'inverno arrivo a meno quaranta. | No inverno, chego a menos quarenta.
    L'hockey è la mia religione. | O hóquei é a minha religião.
    Le cascate del Niagara sono per metà mie. | As cataratas do Niágara são metade minhas.
    Ho una foglia rossa sulla bandiera. | Tenho uma folha vermelha na bandeira.`),
  card('mexico', 'Messico', 'México', [], `
    La mia capitale è costruita sopra un lago. | A minha capital foi construída em cima de um lago.
    Ho regalato al mondo il cioccolato e il pomodoro. | Dei ao mundo o chocolate e o tomate.
    Milioni di farfalle passano l'inverno da me. | Milhões de borboletas passam o inverno comigo.
    Alle feste, i bambini rompono una pentola piena di dolci. | Nas festas, as crianças quebram um pote cheio de doces.
    Una pittrice con le sopracciglia unite è il mio volto. | Uma pintora de sobrancelhas unidas é o meu rosto.
    Un'aquila mangia un serpente sulla mia bandiera. | Uma águia come uma cobra na minha bandeira.
    I mariachi cantano per gli innamorati. | Os mariachis cantam para os namorados.
    Il due novembre faccio festa con i morti. | No dia 2 de novembro, faço festa com os mortos.
    Maya e Aztechi vivevano qui. | Maias e astecas viviam aqui.
    Tacos, tequila e peperoncino! | Tacos, tequila e pimenta!`),
  card('japan', 'Giappone', 'Japão', [], `
    Marco Polo mi chiamava Cipango e mi credeva pieno d'oro. | Marco Polo me chamava de Cipango e me achava cheio de ouro.
    Da me i treni chiedono scusa per un minuto di ritardo. | Comigo, os trens pedem desculpa por um minuto de atraso.
    Da me la mancia può offendere. | Comigo, a gorjeta pode ofender.
    A primavera tutti guardano i ciliegi. | Na primavera, todos olham as cerejeiras.
    Prima di entrare in casa, togli le scarpe. | Antes de entrar em casa, tire os sapatos.
    La mia montagna più alta è un vulcano perfetto. | A minha montanha mais alta é um vulcão perfeito.
    Ho un imperatore, ma non comanda. | Tenho um imperador, mas ele não manda.
    Manga, robot e videogiochi vengono da me. | Mangás, robôs e videogames vêm de mim.
    Sulla mia bandiera c'è un cerchio rosso. | Na minha bandeira há um círculo vermelho.
    Il sushi è nato qui. | O sushi nasceu aqui.`),
  card('china', 'Cina', 'China', [], `
    Marco Polo raccontò la mia corte agli europei. | Marco Polo contou a minha corte aos europeus.
    Il gesuita Matteo Ricci mi disegnò una mappa del mondo. | O jesuíta Matteo Ricci me desenhou um mapa-múndi.
    Ho inventato la carta e la bussola. | Inventei o papel e a bússola.
    Un esercito di soldati di terracotta protegge un mio imperatore. | Um exército de soldados de terracota protege um imperador meu.
    Il mio anno ha un animale. | O meu ano tem um animal.
    Il rosso porta fortuna. | O vermelho dá sorte.
    Prato, in Toscana, ospita una mia grande comunità. | Prato, na Toscana, abriga uma grande comunidade minha.
    Il panda vive solo qui. | O panda só vive aqui.
    Ho più di un miliardo di abitanti. | Tenho mais de um bilhão de habitantes.
    Una muraglia lunghissima mi attraversa. | Uma muralha longuíssima me atravessa.`),
  card('india', 'India', 'Índia', [], `
    Colombo pensava di essere arrivato da me. | Colombo achava que tinha chegado a mim.
    Ho dato al mondo lo zero, gli scacchi e lo yoga. | Dei ao mundo o zero, o xadrez e a ioga.
    Da me la testa che dondola può voler dire sì. | Comigo, a cabeça que balança pode querer dizer sim.
    Sonia, nata in Veneto, ha guidato un mio partito. | Sonia, nascida no Vêneto, liderou um partido meu.
    Il cricket ferma tutto il Paese. | O críquete para o país inteiro.
    Le mucche camminano tranquille in strada. | As vacas andam tranquilas na rua.
    Bollywood fa più film di Hollywood. | Bollywood faz mais filmes que Hollywood.
    Gandhi mi ha liberata senza armi. | Gandhi me libertou sem armas.
    Oggi sono il Paese più popoloso. | Hoje sou o país mais populoso.
    Il Taj Mahal è una tomba d'amore. | O Taj Mahal é um túmulo de amor.`),
  card('france', 'Francia', 'França', [], `
    Una regina fiorentina, Caterina, ha portato da me i suoi cuochi, dicono. | Uma rainha florentina, Catarina, trouxe para mim os seus cozinheiros, dizem.
    La Gioconda vive da me, e gli italiani non sono contenti. | A Mona Lisa mora comigo, e os italianos não estão contentes.
    Il Monte Bianco lo divido con l'Italia. | O Monte Branco, eu divido com a Itália.
    Produco centinaia di formaggi. | Produzo centenas de queijos.
    Ho perso con gli azzurri nel 2006, ai rigori. | Perdi para a Azzurra em 2006, nos pênaltis.
    Il mio simbolo è un gallo. | O meu símbolo é um galo.
    Festeggio il quattordici luglio. | Festejo no dia 14 de julho.
    Una corsa in bicicletta mi attraversa a luglio. | Uma corrida de bicicleta me atravessa em julho.
    La mia bandiera è blu, bianca e rossa. | A minha bandeira é azul, branca e vermelha.
    La Torre Eiffel è mia. | A Torre Eiffel é minha.`),
  card('italy', 'Italia', 'Itália', ['Repubblica Italiana'], `
    Sono una repubblica dal due giugno 1946. | Sou uma república desde 2 de junho de 1946.
    Dentro di me ci sono altri due Stati. | Dentro de mim há outros dois Estados.
    Il mio inno chiama tutti "fratelli". | O meu hino chama todos de "irmãos".
    Ho più siti dell'Unesco di tutti. | Tenho mais sítios da Unesco que todos.
    Sulla mia tavola, il cappuccino dopo pranzo è un peccato. | Na minha mesa, cappuccino depois do almoço é um pecado.
    Garibaldi mi ha unita con mille uomini. | Garibaldi me uniu com mil homens.
    Gioco in azzurro, ma l'azzurro non c'è sulla mia bandiera. | Jogo de azul, mas o azul não está na minha bandeira.
    Ho la forma di uno stivale. | Tenho a forma de uma bota.
    Dante ha scritto nella mia lingua. | Dante escreveu na minha língua.
    Pizza, pasta e gelato! | Pizza, massa e sorvete!`),
  card('spain', 'Spagna', 'Espanha', [], `
    Napoli e Milano sono state mie per secoli. | Nápoles e Milão foram minhas durante séculos.
    Un genovese ha chiesto le navi alla mia regina. | Um genovês pediu os navios à minha rainha.
    Il mio inno non ha parole. | O meu hino não tem letra.
    A Capodanno mangio dodici chicchi d'uva. | No Ano-Novo, como doze uvas.
    In un mio paese, ad agosto, ci si tirano i pomodori. | Numa cidade minha, em agosto, as pessoas jogam tomates umas nas outras.
    Da me si cena alle dieci. | Comigo se janta às dez.
    Un cavaliere magro combatte i mulini a vento. | Um cavaleiro magro luta contra moinhos de vento.
    A Pamplona si corre davanti ai tori. | Em Pamplona se corre na frente dos touros.
    Il flamenco viene dal mio sud. | O flamenco vem do meu sul.
    Real Madrid e Barcellona giocano qui. | Real Madrid e Barcelona jogam aqui.`),
  card('portugal', 'Portogallo', 'Portugal', [], `
    Antonio Tabucchi amava la mia lingua più della sua. | Antonio Tabucchi amava a minha língua mais que a dele.
    Con l'Inghilterra ho la più vecchia alleanza del mondo. | Com a Inglaterra, tenho a aliança mais antiga do mundo.
    In Italia, chi entra senza pagare si chiama come i miei cittadini. | Na Itália, quem entra sem pagar tem o nome dos meus cidadãos.
    Una rivoluzione, da me, aveva i garofani nei fucili. | Uma revolução minha tinha cravos nos fuzis.
    Produco metà del sughero del mondo. | Produzo metade da cortiça do mundo.
    Un terremoto distrusse la mia capitale nel 1755. | Um terremoto destruiu a minha capital em 1755.
    Cucino il baccalà in mille modi. | Preparo o bacalhau de mil maneiras.
    Il fado canta la nostalgia. | O fado canta a saudade.
    Vasco da Gama partì da me. | Vasco da Gama partiu de mim.
    Cristiano Ronaldo gioca per me. | Cristiano Ronaldo joga por mim.`),
  card('germany', 'Germania', 'Alemanha', [], `
    Goethe venne in Italia a cercare i limoni e scappava da me. | Goethe veio à Itália buscar os limões e fugia de mim.
    Quasi ogni mio paese ha un gelataio veneto. | Quase toda cidade minha tem um sorveteiro vêneto.
    Tutti i miei nomi comuni hanno la maiuscola. | Todos os meus substantivos têm letra maiúscula.
    In alcune autostrade puoi correre quanto vuoi. | Em algumas estradas, você pode correr quanto quiser.
    Ho perso con gli azzurri nel 1970, quattro a tre. | Perdi para a Azzurra em 1970, por quatro a três.
    Bach e Beethoven sono nati qui. | Bach e Beethoven nasceram aqui.
    A ottobre bevo birra, ma comincio a settembre. | Em outubro bebo cerveja, mas começo em setembro.
    Un muro mi ha divisa per ventotto anni. | Um muro me dividiu durante vinte e oito anos.
    La mia bandiera è nera, rossa e oro. | A minha bandeira é preta, vermelha e dourada.
    Volkswagen, BMW e Mercedes sono mie. | Volkswagen, BMW e Mercedes são minhas.`),
  card('united-kingdom', 'Regno Unito', 'Reino Unido', ['Gran Bretagna', 'Inghilterra'], `
    Romeo e Giulietta parla di Verona, ma l'autore è mio. | Romeu e Julieta fala de Verona, mas o autor é meu.
    Le mie prese elettriche hanno tre buchi quadrati. | As minhas tomadas têm três buracos quadrados.
    Sono quattro nazioni in una. | Sou quatro nações em uma.
    Da me il volante è a destra. | Comigo, o volante fica à direita.
    La mia mela è caduta sulla testa di Newton. | A minha maçã caiu na cabeça de Newton.
    Ho lasciato l'Unione europea nel 2020. | Saí da União Europeia em 2020.
    Alle cinque bevo il tè. | Às cinco, tomo chá.
    I Beatles venivano da Liverpool. | Os Beatles vinham de Liverpool.
    Il mio re si chiama Carlo. | O meu rei se chama Charles.
    Il Big Ben suona nella mia capitale. | O Big Ben toca na minha capital.`),
  card('australia', 'Australia', 'Austrália', [], `
    Mezzo milione di italiani è venuto da me dopo la guerra. | Meio milhão de italianos veio para mim depois da guerra.
    Ho fatto una guerra contro gli emù, e l'ho persa. | Fiz uma guerra contra os emus, e perdi.
    Il mio Natale si festeggia in spiaggia. | O meu Natal se festeja na praia.
    La mia capitale non è la città che pensi. | A minha capital não é a cidade que você pensa.
    Da me quasi tutto può morderti. | Comigo, quase tudo pode morder você.
    Gli aborigeni raccontano il Tempo del Sogno. | Os aborígenes contam o Tempo do Sonho.
    Ho un teatro che sembra una barca a vela. | Tenho um teatro que parece um barco a vela.
    La mia barriera corallina si vede dallo spazio. | A minha barreira de corais é vista do espaço.
    Sono un Paese e quasi un continente. | Sou um país e quase um continente.
    I canguri saltano qui. | Os cangurus pulam aqui.`),
  card('russia', 'Russia', 'Rússia', [], `
    Architetti italiani hanno costruito le mura del mio Cremlino. | Arquitetos italianos construíram os muros do meu Kremlin.
    Togliatti, in Italia, è un politico; da me è una città. | Togliatti, na Itália, é um político; comigo, é uma cidade.
    Ho undici fusi orari. | Tenho onze fusos horários.
    Napoleone mi invase e trovò l'inverno. | Napoleão me invadiu e encontrou o inverno.
    Un treno impiega una settimana per attraversarmi. | Um trem leva uma semana para me atravessar.
    Il lago più profondo del mondo è mio. | O lago mais fundo do mundo é meu.
    Tolstoj e Dostoevskij scrivevano nella mia lingua. | Tolstói e Dostoiévski escreviam na minha língua.
    Una bambola ne contiene un'altra, e un'altra ancora. | Uma boneca contém outra, e mais outra.
    Gagarin è partito da me verso lo spazio. | Gagarin partiu de mim para o espaço.
    Sono il Paese più grande del mondo. | Sou o maior país do mundo.`),
  card('egypt', 'Egitto', 'Egito', [], `
    Torino ha un museo pieno delle mie cose. | Turim tem um museu cheio das minhas coisas.
    Un gigante di Padova, Belzoni, scavò tra le mie tombe. | Um gigante de Pádua, Belzoni, escavou os meus túmulos.
    Cleopatra parlava greco. | Cleópatra falava grego.
    I gatti, da me, erano sacri. | Comigo, os gatos eram sagrados.
    Un canale taglia la strada alle navi dal 1869. | Um canal encurta o caminho dos navios desde 1869.
    Verdi scrisse l'Aida per me. | Verdi escreveu a Aida para mim.
    Mosè mi lasciò attraverso il mare. | Moisés me deixou pelo mar.
    Sono quasi tutto deserto, con un fiume verde. | Sou quase todo deserto, com um rio verde.
    Tutankhamon era un re bambino. | Tutancâmon era um rei menino.
    Le piramidi sono la mia firma. | As pirâmides são a minha assinatura.`),
  card('south-africa', 'Sudafrica', 'África do Sul', ['Sud Africa', 'Repubblica Sudafricana'], `
    Ho tre capitali. | Tenho três capitais.
    Un altro Stato intero sta dentro di me. | Um outro Estado inteiro fica dentro de mim.
    Ho dodici lingue ufficiali. | Tenho doze línguas oficiais.
    Una mia spiaggia è piena di pinguini. | Uma praia minha é cheia de pinguins.
    Due oceani si incontrano vicino a me. | Dois oceanos se encontram perto de mim.
    Le vuvuzelas suonarono ai miei Mondiali del 2010. | As vuvuzelas tocaram na minha Copa de 2010.
    Produco oro e diamanti. | Produzo ouro e diamantes.
    Una montagna piatta domina Città del Capo. | Uma montanha plana domina a Cidade do Cabo.
    L'apartheid è finito nel 1994. | O apartheid terminou em 1994.
    Mandela è stato mio presidente. | Mandela foi meu presidente.`),
  card('chile', 'Cile', 'Chile', [], `
    Nel mio deserto, in alcuni posti, non piove quasi mai. | No meu deserto, em alguns lugares, quase nunca chove.
    L'autrice di La casa degli spiriti è cresciuta qui. | A autora de A Casa dos Espíritos cresceu aqui.
    Sono lungo più di quattromila chilometri e largo meno di duecento. | Tenho mais de quatro mil quilômetros de comprimento e menos de duzentos de largura.
    Il terremoto più forte mai misurato è stato il mio. | O terremoto mais forte já medido foi o meu.
    Produco tanto rame. | Produzo muito cobre.
    Neruda aveva tre case da me. | Neruda tinha três casas comigo.
    Nel 2010, trentatré minatori uscirono vivi. | Em 2010, trinta e três mineiros saíram vivos.
    I miei telescopi vedono lontanissimo. | Os meus telescópios enxergam muito longe.
    Le teste di pietra dell'Isola di Pasqua sono mie. | As cabeças de pedra da Ilha de Páscoa são minhas.
    La mia capitale è Santiago. | A minha capital é Santiago.`),
  card('peru', 'Perù', 'Peru', [], `
    Un geografo milanese, Raimondi, mi ha studiato per tutta la vita. | Um geógrafo milanês, Raimondi, me estudou a vida toda.
    Gli italiani usano il mio nome per dire che una cosa vale tantissimo. | Os italianos usam o meu nome para dizer que uma coisa vale muito.
    Ho migliaia di tipi di patate. | Tenho milhares de tipos de batata.
    Il condor vola sui miei canyon. | O condor voa sobre os meus cânions.
    L'orso Paddington viene da me. | O urso Paddington vem de mim.
    Il pisco è il mio liquore. | O pisco é a minha bebida.
    Marino il pesce crudo nel limone. | Marino o peixe cru no limão.
    I disegni di Nazca si vedono dall'aereo. | Os desenhos de Nazca são vistos do avião.
    I lama portano pesi sulle Ande. | As lhamas carregam peso nos Andes.
    Gli Inca costruirono qui Machu Picchu. | Os incas construíram aqui Machu Picchu.`),
  card('colombia', 'Colombia', 'Colômbia', [], `
    Il mio nome onora un navigatore genovese che non mi vide mai. | O meu nome homenageia um navegador genovês que nunca me viu.
    Un museo della mia capitale è tutto d'oro. | Um museu da minha capital é todo de ouro.
    Botero dipingeva persone molto rotonde. | Botero pintava pessoas muito redondas.
    Esporto fiori e smeraldi. | Exporto flores e esmeraldas.
    Ho coste su due oceani. | Tenho litoral em dois oceanos.
    Macondo è nata dalla penna di un mio scrittore. | Macondo nasceu da pena de um escritor meu.
    La cumbia è la mia musica. | A cumbia é a minha música.
    Shakira balla da Barranquilla. | Shakira dança desde Barranquilla.
    Pablo Escobar mi ha dato una brutta fama. | Pablo Escobar me deu uma fama ruim.
    Il mio caffè è tra i migliori del mondo. | O meu café está entre os melhores do mundo.`),
  card('greece', 'Grecia', 'Grécia', [], `
    "Una faccia, una razza", dico agli italiani. | "Uma cara, uma raça", digo aos italianos.
    In Salento e in Calabria qualcuno parla ancora la mia lingua. | No Salento e na Calábria, alguns ainda falam a minha língua.
    Il mio sì sembra un no. | O meu sim parece um não.
    Ho migliaia di isole. | Tenho milhares de ilhas.
    Ulisse ci mise dieci anni per tornare da me. | Ulisses levou dez anos para voltar para mim.
    Ho inventato il teatro. | Inventei o teatro.
    Socrate faceva domande nelle mie piazze. | Sócrates fazia perguntas nas minhas praças.
    Zeus abitava su una mia montagna. | Zeus morava numa montanha minha.
    Le Olimpiadi sono nate qui. | As Olimpíadas nasceram aqui.
    Il Partenone è il mio simbolo. | O Partenon é o meu símbolo.`),
  card('netherlands', 'Paesi Bassi', 'Países Baixos (Holanda)', ['Olanda'], `
    Un famoso calciatore con le treccine giocava nel Milan e per me. | Um craque famoso de trancinhas jogava no Milan e por mim.
    Quando gelano i canali, sogno una corsa di duecento chilometri. | Quando os canais congelam, sonho com uma corrida de duzentos quilômetros.
    Nel Seicento, un fiore, da me, costava come una casa. | No século 17, uma flor, comigo, custava o preço de uma casa.
    Sono pieno di biciclette. | Sou cheio de bicicletas.
    Una parte di me è sotto il livello del mare. | Uma parte de mim fica abaixo do nível do mar.
    Mi vesto di arancione. | Eu me visto de laranja.
    Gli zoccoli di legno sono un mio ricordino. | Os tamancos de madeira são uma lembrancinha minha.
    Anna Frank scrisse qui il suo diario. | Anne Frank escreveu aqui o seu diário.
    Van Gogh nacque da me. | Van Gogh nasceu comigo.
    Mulini a vento e tulipani: ecco le mie cartoline. | Moinhos de vento e tulipas: eis os meus cartões-postais.`),
  card('switzerland', 'Svizzera', 'Suíça', [], `
    In un mio cantone si parla italiano. | Num cantão meu se fala italiano.
    Le guardie del papa vengono da me. | Os guardas do papa vêm de mim.
    Gli abitanti votano su tutto. | Os habitantes votam sobre tudo.
    Sulle mie targhe c'è scritto CH. | Nas minhas placas está escrito CH.
    Non ho il mare, ma ho vinto una gara di vela. | Não tenho mar, mas ganhei uma competição de vela.
    Quattro lingue sulle mie banconote. | Quatro línguas nas minhas cédulas.
    Non faccio guerre da più di duecento anni. | Não faço guerra há mais de duzentos anos.
    Nel mio formaggio ci sono i buchi. | No meu queijo há buracos.
    Orologi, banche e cioccolato. | Relógios, bancos e chocolate.
    La mia bandiera è quadrata, con una croce bianca. | A minha bandeira é quadrada, com uma cruz branca.`),
  card('ireland', 'Irlanda', 'Irlanda', [], `
    La mia bandiera e quella italiana si confondono da lontano. | A minha bandeira e a italiana se confundem de longe.
    Joyce lasciò me per vivere a Trieste. | Joyce me deixou para viver em Trieste.
    San Colombano partì da qui e fondò Bobbio, in Italia. | São Columbano partiu daqui e fundou Bobbio, na Itália.
    Da me non ci sono serpenti. | Comigo não há cobras.
    Una carestia di patate svuotò i miei villaggi. | Uma fome das batatas esvaziou as minhas aldeias.
    Il mio simbolo è un'arpa. | O meu símbolo é uma harpa.
    Gli U2 sono di casa. | O U2 é da casa.
    La mia birra è nera. | A minha cerveja é preta.
    Il diciassette marzo il mondo si veste di verde. | No dia 17 de março, o mundo se veste de verde.
    Un trifoglio mi porta fortuna. | Um trevo me dá sorte.`),
  card('jamaica', 'Giamaica', 'Jamaica', [], `
    Il creatore di James Bond scriveva nella mia villa sul mare. | O criador de James Bond escrevia na minha casa à beira-mar.
    La mia bandiera non ha né rosso, né bianco, né blu. | A minha bandeira não tem vermelho, nem branco, nem azul.
    Un film della Disney parla della mia squadra di bob. | Um filme da Disney fala da minha equipe de bobsled.
    Le mie montagne blu danno un caffè carissimo. | As minhas montanhas azuis dão um café caríssimo.
    I miei cento metri durano meno di dieci secondi. | Os meus cem metros duram menos de dez segundos.
    Ho reso famosi i dreadlock. | Tornei famosos os dreadlocks.
    Sono un'isola dei Caraibi dove si parla inglese. | Sou uma ilha do Caribe onde se fala inglês.
    Usain Bolt è nato qui. | Usain Bolt nasceu aqui.
    Il reggae è la mia musica. | O reggae é a minha música.
    Bob Marley cantava per me. | Bob Marley cantava por mim.`),
  card('cuba', 'Cuba', 'Cuba', [], `
    Italo Calvino è nato qui per caso. | Italo Calvino nasceu aqui por acaso.
    Hemingway pescava e beveva da me. | Hemingway pescava e bebia comigo.
    La mia forma ricorda un coccodrillo. | A minha forma lembra um crocodilo.
    I miei medici lavorano in tutto il mondo. | Os meus médicos trabalham no mundo todo.
    Le mie auto americane hanno settant'anni. | Os meus carros americanos têm setenta anos.
    Nel 1962 dei missili hanno fatto tremare il pianeta. | Em 1962, mísseis fizeram o planeta tremer.
    Il mojito è nato qui. | O mojito nasceu aqui.
    I miei sigari sono i più famosi. | Os meus charutos são os mais famosos.
    Fidel Castro mi ha governata a lungo. | Fidel Castro me governou por muito tempo.
    La mia capitale è L'Avana. | A minha capital é Havana.`),
  card('south-korea', 'Corea del Sud', 'Coreia do Sul', [], `
    Nel 2002 ho eliminato gli azzurri, e l'arbitro è ancora odiato. | Em 2002 eliminei a Azzurra, e o juiz ainda é odiado.
    Un re ha inventato il mio alfabeto. | Um rei inventou o meu alfabeto.
    A Capodanno, una volta, tutti compivano un anno in più. | No Ano-Novo, antigamente, todos faziam um ano a mais.
    Il cavolo fermentato sta su ogni tavola. | O repolho fermentado está em todas as mesas.
    Parasite ha vinto l'Oscar nella mia lingua. | Parasita ganhou o Oscar na minha língua.
    Il taekwondo è il mio sport. | O taekwondo é o meu esporte.
    Il mio vicino di sopra ha la bomba. | O meu vizinho de cima tem a bomba.
    Squid Game è una mia serie. | Round 6 é uma série minha.
    Samsung e Hyundai sono mie. | Samsung e Hyundai são minhas.
    I BTS cantano il K-pop. | O BTS canta k-pop.`),
  card('turkey', 'Turchia', 'Turquia', [], `
    Le mie navi persero contro Venezia e i suoi alleati a Lepanto. | Os meus navios perderam para Veneza e seus aliados em Lepanto.
    Ho regalato i tulipani all'Europa. | Dei as tulipas à Europa.
    San Nicola, il vero Babbo Natale, era di qui. | São Nicolau, o verdadeiro Papai Noel, era daqui.
    Troia è nel mio territorio. | Troia fica no meu território.
    In Cappadocia voli in mongolfiera. | Na Capadócia, você voa de balão.
    La mia città più grande sta su due continenti. | A minha maior cidade fica em dois continentes.
    Il mio caffè lascia i fondi nella tazza. | O meu café deixa a borra na xícara.
    Il kebab viene da me. | O kebab vem de mim.
    La mia bandiera è rossa, con luna e stella. | A minha bandeira é vermelha, com lua e estrela.
    Santa Sofia è a Istanbul. | Santa Sofia fica em Istambul.`),
  card('thailand', 'Thailandia', 'Tailândia', [], `
    Uno scultore di Firenze, Corrado Feroci, fondò la mia università d'arte. | Um escultor de Florença, Corrado Feroci, fundou a minha universidade de arte.
    Il nome completo della mia capitale è lunghissimo. | O nome completo da minha capital é longuíssimo.
    Un tempo mi chiamavo Siam. | Antigamente eu me chamava Sião.
    Nessun europeo mi ha mai colonizzata. | Nenhum europeu jamais me colonizou.
    Non toccare la testa di nessuno, da me. | Não toque na cabeça de ninguém, comigo.
    Ad aprile faccio una battaglia d'acqua. | Em abril, faço uma guerra de água.
    The Beach, con DiCaprio, è stato girato su una mia isola. | A Praia, com DiCaprio, foi filmado numa ilha minha.
    Il mio massaggio è famoso. | A minha massagem é famosa.
    Sono la terra del sorriso. | Sou a terra do sorriso.
    Il pad thai è il mio piatto più noto. | O pad thai é o meu prato mais conhecido.`),
])
