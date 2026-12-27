import { card, cards } from './helpers.ts'

// 🕵️ Chi sono? · Países 3 (shop deck): countries in the news. Ids are stable.
// Each line: the clue | its Portuguese translation.

export const COUNTRIES_3 = cards('countries-3', [
  card('iran', 'Iran', 'Irã', [], `
    I miei tappeti si annodano a mano per mesi. | Os meus tapetes são feitos à mão durante meses.
    Non chiamarmi arabo: parlo farsi. | Não me chame de árabe: falo farsi.
    Il mio anno nuovo comincia in primavera. | O meu ano-novo começa na primavera.
    La parola paradiso viene da un mio giardino. | A palavra paraíso vem de um jardim meu.
    Produco quasi tutto lo zafferano del mondo. | Produzo quase todo o açafrão do mundo.
    Pasolini girò a Isfahan le Mille e una notte. | Pasolini filmou em Isfahan As Mil e uma Noites.
    Persepolis, disegnata da Marjane Satrapi, racconta di me. | Persépolis, desenhada por Marjane Satrapi, fala de mim.
    Nel 1979 lo scià lasciò il posto agli ayatollah. | Em 1979, o xá deu lugar aos aiatolás.
    Un tempo mi chiamavano Persia. | Antigamente me chamavam de Pérsia.
    La mia capitale è Teheran. | A minha capital é Teerã.`),
  card('iraq', 'Iraq', 'Iraque', [], `
    Le Mille e una notte passano spesso da me. | As Mil e uma Noites passam muito por mim.
    La scrittura è nata qui, sull'argilla. | A escrita nasceu aqui, na argila.
    I giardini pensili erano una mia meraviglia. | Os jardins suspensos eram uma maravilha minha.
    Hammurabi scrisse qui le sue leggi. | Hamurabi escreveu aqui as suas leis.
    Abramo, dice la Bibbia, partì da Ur. | Abraão, diz a Bíblia, partiu de Ur.
    Due fiumi mi hanno dato la vita: il Tigri e l'Eufrate. | Dois rios me deram a vida: o Tigre e o Eufrates.
    Nassiriya è un nome triste per gli italiani. | Nassíria é um nome triste para os italianos.
    Nel 2003 cercavano armi che non c'erano. | Em 2003, procuravam armas que não existiam.
    Saddam Hussein mi governava. | Saddam Hussein me governava.
    La mia capitale è Baghdad. | A minha capital é Bagdá.`),
  card('pakistan', 'Pakistan', 'Paquistão', [], `
    Una spedizione italiana arrivò per prima sul mio K2, nel 1954. | Uma expedição italiana chegou primeiro ao meu K2, em 1954.
    Cucio molti dei palloni da calcio del mondo. | Costuro muitas das bolas de futebol do mundo.
    Il mio nome vuol dire terra dei puri. | O meu nome quer dizer terra dos puros.
    Sono nato nel 1947 da una divisione dolorosa. | Nasci em 1947 de uma divisão dolorosa.
    Dipingo i camion come opere d'arte. | Pinto os caminhões como obras de arte.
    Una mia parte è diventata il Bangladesh. | Uma parte minha virou Bangladesh.
    Benazir Bhutto guidò il governo da donna. | Benazir Bhutto, uma mulher, chefiou o governo.
    Il cricket mi fa dimenticare tutto. | O críquete me faz esquecer tudo.
    Malala voleva solo andare a scuola. | Malala só queria ir à escola.
    Con l'India litigo per il Kashmir. | Com a Índia, brigo pela Caxemira.`),
  card('afghanistan', 'Afghanistan', 'Afeganistão', [], `
    Il blu dei quadri del Rinascimento veniva dalle mie miniere. | O azul dos quadros do Renascimento vinha das minhas minas.
    Il mio sport nazionale si gioca a cavallo, con una capra. | O meu esporte nacional se joga a cavalo, com uma cabra.
    Due Buddha giganti sono stati distrutti nel 2001. | Dois Budas gigantes foram destruídos em 2001.
    Gino Strada aprì qui i suoi ospedali. | Gino Strada abriu aqui os seus hospitais.
    Una ragazza dagli occhi verdi finì su una copertina famosissima. | Uma moça de olhos verdes foi parar numa capa famosíssima.
    Mi chiamano la tomba degli imperi. | Me chamam de túmulo dos impérios.
    Un romanzo parla dei miei aquiloni. | Um romance fala das minhas pipas.
    I sovietici mi lasciarono nel 1989. | Os soviéticos me deixaram em 1989.
    I talebani sono tornati nel 2021. | O Talibã voltou em 2021.
    La mia capitale è Kabul. | A minha capital é Cabul.`),
  card('nepal', 'Nepal', 'Nepal', [], `
    La mia bandiera non è un rettangolo. | A minha bandeira não é um retângulo.
    Reinhold Messner ha lasciato qui molte impronte. | Reinhold Messner deixou aqui muitas pegadas.
    Il mio orologio ha un quarto d'ora strano. | O meu relógio tem um quarto de hora estranho.
    Una bambina può essere una dea vivente. | Uma menina pode ser uma deusa viva.
    Buddha nacque a Lumbini. | Buda nasceu em Lumbini.
    Nel 2008 ho mandato via il re. | Em 2008, mandei o rei embora.
    I Gurkha sono soldati famosi. | Os gurkhas são soldados famosos.
    Gli sherpa portano pesi incredibili. | Os xerpas carregam pesos incríveis.
    Sto tra l'India e la Cina. | Fico entre a Índia e a China.
    L'Everest è in casa mia. | O Everest fica na minha casa.`),
  card('mongolia', 'Mongolia', 'Mongólia', [], `
    Un frate umbro, Giovanni da Pian del Carpine, arrivò da me prima di Marco Polo. | Um frade da Úmbria, João de Pian del Carpine, chegou até mim antes de Marco Polo.
    Bevo latte di cavalla fermentato. | Bebo leite de égua fermentado.
    La mia casa è rotonda e si smonta. | A minha casa é redonda e se desmonta.
    Le aquile, da me, vanno a caccia con gli uomini. | As águias, comigo, caçam com os homens.
    Ho pochissimi abitanti per chilometro. | Tenho pouquíssimos habitantes por quilômetro.
    Ci sono più cavalli che persone. | Há mais cavalos que pessoas.
    Qui trovarono le prime uova di dinosauro. | Aqui acharam os primeiros ovos de dinossauro.
    Il deserto del Gobi è mio. | O deserto de Gobi é meu.
    Sto tra la Russia e la Cina. | Fico entre a Rússia e a China.
    Gengis Khan partì da qui. | Gengis Khan partiu daqui.`),
  card('north-korea', 'Corea del Nord', 'Coreia do Norte', [], `
    Nel 1966 ho battuto l'Italia, con un gol di Pak Doo-ik. | Em 1966, ganhei da Itália, com um gol de Pak Doo-ik.
    Il mio calendario comincia nel 1912. | O meu calendário começa em 1912.
    Ho un albergo a forma di piramide, quasi sempre vuoto. | Tenho um hotel em forma de pirâmide, quase sempre vazio.
    Gli stadi, da me, fanno disegni con le persone. | Os estádios, comigo, fazem desenhos com as pessoas.
    I turisti non girano mai da soli. | Os turistas nunca andam sozinhos.
    Internet, qui, è per pochissimi. | A internet, aqui, é para pouquíssimos.
    Dallo spazio, di notte, sono quasi nera. | Do espaço, à noite, sou quase preta.
    Lancio missili nel mare. | Lanço mísseis no mar.
    Una famiglia mi governa da tre generazioni. | Uma família me governa há três gerações.
    Kim Jong-un è il mio capo. | Kim Jong-un é o meu chefe.`),
  card('malaysia', 'Malaysia', 'Malásia', ['Malesia'], `
    Sandokan era la Tigre di Mompracem, vicino al mio Borneo. | Sandokan era o Tigre de Mompracem, perto do meu Bornéu.
    Il mio re cambia ogni cinque anni. | O meu rei muda a cada cinco anos.
    Sono divisa in due dal mare. | Sou dividida em duas pelo mar.
    Un frutto spinoso, il durian, è vietato in hotel. | Uma fruta espinhosa, o durião, é proibida nos hotéis.
    Produco guanti e olio di palma. | Produzo luvas e óleo de palma.
    Un aereo scomparve nel 2014, e nessuno sa dove. | Um avião sumiu em 2014, e ninguém sabe onde.
    Il nasi lemak è riso al cocco. | O nasi lemak é arroz de coco.
    Singapore era una mia parte. | Singapura era uma parte minha.
    Nel Borneo vivono gli oranghi. | Em Bornéu vivem os orangotangos.
    Le torri gemelle Petronas stanno a Kuala Lumpur. | As torres gêmeas Petronas ficam em Kuala Lumpur.`),
  card('cambodia', 'Cambogia', 'Camboja', [], `
    Sulla mia bandiera c'è un tempio. | Na minha bandeira há um templo.
    Un lago, da me, cresce di cinque volte con le piogge. | Um lago, comigo, cresce cinco vezes com as chuvas.
    Un treno di bambù correva sui miei binari. | Um trem de bambu corria nos meus trilhos.
    I ragni fritti sono uno spuntino. | Aranhas fritas são um petisco.
    Angelina Jolie girò qui Tomb Raider. | Angelina Jolie filmou aqui Tomb Raider.
    Le radici degli alberi mangiano le mie pietre. | As raízes das árvores engolem as minhas pedras.
    I ratti, da me, trovano le mine. | Os ratos, comigo, encontram as minas.
    Pol Pot uccise un quarto del mio popolo. | Pol Pot matou um quarto do meu povo.
    Il popolo khmer è il mio. | O povo khmer é o meu.
    Angkor Wat è la mia meraviglia. | Angkor Wat é a minha maravilha.`),
  card('sri-lanka', 'Sri Lanka', 'Sri Lanka', [], `
    Per Marco Polo ero l'isola più bella del mondo. | Para Marco Polo, eu era a ilha mais bonita do mundo.
    Molti miei figli vivono a Verona, Napoli e Messina. | Muitos filhos meus vivem em Verona, Nápoles e Messina.
    Il leone della mia bandiera tiene una spada. | O leão da minha bandeira segura uma espada.
    Un dente di Buddha è custodito a Kandy. | Um dente de Buda é guardado em Kandy.
    Un treno blu attraversa le piantagioni. | Um trem azul atravessa as plantações.
    Sirimavo fu la prima donna a guidare un governo. | Sirimavo foi a primeira mulher a chefiar um governo.
    La vera cannella viene da me. | A verdadeira canela vem de mim.
    Sembro una lacrima sotto l'India. | Pareço uma lágrima embaixo da Índia.
    Un tempo mi chiamavo Ceylon. | Antigamente eu me chamava Ceilão.
    Il mio tè è famoso ovunque. | O meu chá é famoso em toda parte.`),
  card('ethiopia', 'Etiopia', 'Etiópia', [], `
    Il mio calendario ha tredici mesi. | O meu calendário tem treze meses.
    Ad Adua, nel 1896, sconfissi gli italiani. | Em Adua, em 1896, derrotei os italianos.
    Un mio obelisco è rimasto a Roma fino al 2005. | Um obelisco meu ficou em Roma até 2005.
    Abebe Bikila vinse la maratona di Roma a piedi nudi. | Abebe Bikila ganhou a maratona de Roma descalço.
    Mangio su un pane morbido, senza forchetta. | Como em cima de um pão macio, sem garfo.
    Le mie chiese di Lalibela sono scavate verso il basso. | As minhas igrejas de Lalibela são escavadas para baixo.
    Lucy, nostra antenata, viveva qui. | Lucy, nossa antepassada, vivia aqui.
    Il Nilo Azzurro nasce da me. | O Nilo Azul nasce comigo.
    Hailé Selassié era imperatore. | Hailé Selassié era imperador.
    Il caffè è nato nelle mie montagne. | O café nasceu nas minhas montanhas.`),
  card('ghana', 'Ghana', 'Gana', [], `
    Un tempo mi chiamavano Costa d'Oro. | Antigamente me chamavam de Costa do Ouro.
    Le bare, da me, possono avere la forma di un pesce o di un'auto. | Os caixões, comigo, podem ter a forma de um peixe ou de um carro.
    Kofi Annan veniva da qui. | Kofi Annan vinha daqui.
    Il nome di un bambino dice in che giorno è nato. | O nome de uma criança diz em que dia ela nasceu.
    Il kente è la mia stoffa colorata. | O kente é o meu tecido colorido.
    Nel 1957 fui il primo della mia zona a diventare indipendente. | Em 1957, fui o primeiro da minha região a ficar independente.
    Ho un lago artificiale enorme, il Volta. | Tenho um lago artificial enorme, o Volta.
    Nel 2010, un rigore sbagliato contro l'Uruguay mi fece piangere. | Em 2010, um pênalti perdido contra o Uruguai me fez chorar.
    Il mio cacao finisce nel tuo cioccolato. | O meu cacau vai parar no seu chocolate.
    La mia capitale è Accra. | A minha capital é Acra.`),
  card('senegal', 'Senegal', 'Senegal', [], `
    Un mio poeta, Senghor, fu anche presidente. | Um poeta meu, Senghor, foi também presidente.
    I lottatori riempiono gli stadi. | Os lutadores enchem os estádios.
    Il mio lago Rosa sembra dipinto. | O meu lago Rosa parece pintado.
    Nel 2002 ho battuto la Francia campione. | Em 2002, ganhei da França campeã.
    Una statua di bronzo è più alta di quella della Libertà. | Uma estátua de bronze é mais alta que a da Liberdade.
    Dall'isola di Gorée partivano gli schiavi. | Da ilha de Gorée partiam os escravizados.
    Il wolof è la lingua di tutti i giorni. | O wolof é a língua do dia a dia.
    Molti miei figli lavorano a Pontedera e a Bergamo. | Muitos filhos meus trabalham em Pontedera e em Bérgamo.
    Sadio Mané giocava per me. | Sadio Mané jogava por mim.
    Il rally più famoso finiva nella mia capitale, Dakar. | O rali mais famoso terminava na minha capital, Dacar.`),
  card('tanzania', 'Tanzania', 'Tanzânia', [], `
    Il mio nome unisce due territori. | O meu nome une dois territórios.
    Gli italiani in vacanza parlano a voce alta nella mia Zanzibar. | Os italianos de férias falam alto na minha Zanzibar.
    Freddie Mercury è nato su una mia isola. | Freddie Mercury nasceu numa ilha minha.
    I leoni dormono sugli alberi, a Manyara. | Os leões dormem nas árvores, em Manyara.
    Jane Goodall viveva qui con gli scimpanzé. | Jane Goodall vivia aqui com os chimpanzés.
    Le mie isole vendevano chiodi di garofano. | As minhas ilhas vendiam cravo-da-índia.
    Dentro il cratere di Ngorongoro c'è uno zoo naturale. | Dentro da cratera de Ngorongoro há um zoológico natural.
    Il Serengeti è il mio parco. | O Serengeti é o meu parque.
    Nyerere fu il mio primo presidente. | Nyerere foi o meu primeiro presidente.
    Il Kilimangiaro è il tetto dell'Africa. | O Kilimanjaro é o teto da África.`),
  card('madagascar', 'Madagascar', 'Madagascar', [], `
    Il mio popolo venne in barca dall'Asia. | O meu povo veio de barco da Ásia.
    Metà dei camaleonti del mondo vive da me. | Metade dos camaleões do mundo vive comigo.
    Si fa festa portando fuori i morti dalle tombe. | Aqui se faz festa tirando os mortos dos túmulos.
    Marco Polo mi descrisse senza avermi mai visto. | Marco Polo me descreveu sem nunca ter me visto.
    Quasi tutti i miei animali esistono solo qui. | Quase todos os meus animais só existem aqui.
    Sono la quarta isola del mondo per grandezza. | Sou a quarta maior ilha do mundo.
    La mia vaniglia profuma i gelati. | A minha baunilha perfuma os sorvetes.
    Gli alberi hanno le radici in cielo: sono baobab. | As árvores têm as raízes no céu: são baobás.
    I lemuri abitano qui. | Os lêmures moram aqui.
    Un leone, una zebra e una giraffa ci arrivano in un cartone. | Um leão, uma zebra e uma girafa chegam aqui num desenho.`),
  card('angola', 'Angola', 'Angola', [], `
    Parlo portoghese sull'Atlantico del Sud. | Falo português no Atlântico Sul.
    Un mio pezzo sta separato, oltre il Congo. | Um pedaço meu fica separado, depois do Congo.
    La regina Njinga trattò con gli europei seduta su una serva. | A rainha Njinga negociou com os europeus sentada numa serva.
    La mia antilope nera è gigante e rarissima. | O meu antílope preto é gigante e raríssimo.
    Il semba è il nonno del samba. | O semba é o avô do samba.
    La kizomba si balla stretti. | A kizomba se dança coladinho.
    La guerra civile durò ventisette anni. | A guerra civil durou vinte e sete anos.
    Petrolio e diamanti: sono la mia fortuna e la mia pena. | Petróleo e diamantes: são a minha sorte e a minha dor.
    Molti antenati dei brasiliani partirono da me. | Muitos antepassados dos brasileiros partiram de mim.
    La mia capitale è Luanda. | A minha capital é Luanda.`),
  card('mozambique', 'Mozambico', 'Moçambique', [], `
    Sulla mia bandiera c'è un fucile. | Na minha bandeira há um fuzil.
    La pace fu firmata a Roma, nel quartiere di Trastevere, nel 1992. | A paz foi assinada em Roma, no bairro de Trastevere, em 1992.
    Bob Dylan mi ha dedicato una canzone. | Bob Dylan me dedicou uma canção.
    Lo scrittore Mia Couto viene da qui. | O escritor Mia Couto vem daqui.
    Samora Machel fu il mio primo presidente. | Samora Machel foi o meu primeiro presidente.
    Eusébio, campione del Benfica, era nato qui. | Eusébio, craque do Benfica, nasceu aqui.
    I miei gamberi sono enormi. | Os meus camarões são enormes.
    Guardo il Madagascar dall'altra parte del canale. | Olho para Madagascar do outro lado do canal.
    Parlo portoghese sull'oceano Indiano. | Falo português no oceano Índico.
    La mia capitale è Maputo. | A minha capital é Maputo.`),
  card('cape-verde', 'Capo Verde', 'Cabo Verde', [], `
    L'esploratore Antonio da Noli, ligure, fu il mio primo governatore. | O explorador Antonio da Noli, da Ligúria, foi o meu primeiro governador.
    Vivo più fuori che dentro: la mia gente è emigrata ovunque. | Vivo mais fora que dentro: a minha gente emigrou para todo lado.
    Nel mio nome c'è un colore, ma sono quasi tutto secco. | No meu nome há uma cor, mas sou quase todo seco.
    Fogo è un'isola e un vulcano. | Fogo é uma ilha e um vulcão.
    Le tartarughe fanno il nido a Boa Vista. | As tartarugas fazem ninho na Boa Vista.
    Parlo portoghese e creolo. | Falo português e crioulo.
    Ho dieci isole nell'Atlantico. | Tenho dez ilhas no Atlântico.
    Molti italiani passano le vacanze a Sal. | Muitos italianos passam as férias na ilha do Sal.
    La morna è la mia musica triste. | A morna é a minha música triste.
    Cesária Évora cantava a piedi nudi. | Cesária Évora cantava descalça.`),
  card('algeria', 'Algeria', 'Argélia', [], `
    Sant'Agostino è nato da me. | Santo Agostinho nasceu comigo.
    Un film italiano racconta la battaglia nella mia capitale. | Um filme italiano conta a batalha na minha capital.
    Sono il Paese più grande dell'Africa. | Sou o maior país da África.
    Albert Camus è nato qui. | Albert Camus nasceu aqui.
    Il gas della tua cucina, in Italia, forse arriva da me. | O gás da sua cozinha, na Itália, talvez venha de mim.
    I Romani lasciarono Timgad nella sabbia. | Os romanos deixaram Timgad na areia.
    Il raï è la mia musica. | O raï é a minha música.
    Più di quattro quinti di me sono Sahara. | Mais de quatro quintos de mim são Saara.
    I genitori di Zidane vengono da qui. | Os pais de Zidane vêm daqui.
    Nel 1962 lasciai la Francia. | Em 1962, deixei a França.`),
  card('tunisia', 'Tunisia', 'Tunísia', [], `
    Sono vicina alla Sicilia: si vede quasi. | Fico perto da Sicília: quase dá para ver.
    Bettino Craxi è sepolto da me. | Bettino Craxi está enterrado comigo.
    A El Jem c'è un Colosseo quasi intero. | Em El Jem há um Coliseu quase inteiro.
    La casa di Luke Skywalker è nel mio deserto. | A casa de Luke Skywalker fica no meu deserto.
    La primavera araba cominciò qui. | A Primavera Árabe começou aqui.
    La harissa brucia la lingua. | A harissa queima a língua.
    Claudia Cardinale è nata da me. | Claudia Cardinale nasceu comigo.
    Sidi Bou Said è bianca e blu. | Sidi Bou Said é branca e azul.
    Sto tra l'Algeria e la Libia. | Fico entre a Argélia e a Líbia.
    Annibale partì da Cartagine con gli elefanti. | Aníbal partiu de Cartago com os elefantes.`),
  card('jordan', 'Giordania', 'Jordânia', [], `
    Il mio nome è quello di un fiume della Bibbia. | O meu nome é o de um rio da Bíblia.
    Lawrence d'Arabia combatté nel mio deserto. | Lawrence da Arábia lutou no meu deserto.
    La capitale, un tempo, si chiamava Filadelfia. | A capital, antigamente, se chamava Filadélfia.
    Il mio porto sul Mar Rosso è Aqaba. | O meu porto no Mar Vermelho é Aqaba.
    Mosè vide la terra promessa dal monte Nebo. | Moisés viu a terra prometida do monte Nebo.
    Jerash è una città romana quasi perfetta. | Jerash é uma cidade romana quase perfeita.
    Wadi Rum ha fatto la parte di Marte al cinema. | Wadi Rum fez o papel de Marte no cinema.
    Indiana Jones cercò qui il Graal. | Indiana Jones procurou aqui o Graal.
    La regina Rania è molto amata. | A rainha Rania é muito querida.
    Petra è una città rosa nella roccia. | Petra é uma cidade rosa na rocha.`),
  card('lebanon', 'Libano', 'Líbano', [], `
    Più miei figli vivono in Brasile che da me. | Mais filhos meus vivem no Brasil que comigo.
    Un mio principe visse in esilio a Firenze. | Um príncipe meu viveu exilado em Florença.
    I soldati italiani sono con l'Onu nel mio sud. | Os soldados italianos estão com a ONU no meu sul.
    I Fenici inventarono qui un alfabeto. | Os fenícios inventaram aqui um alfabeto.
    Khalil Gibran scrisse Il profeta. | Khalil Gibran escreveu O Profeta.
    Nel 2020 un'esplosione distrusse il mio porto. | Em 2020, uma explosão destruiu o meu porto.
    Mi chiamavano la Svizzera del Medio Oriente. | Me chamavam de Suíça do Oriente Médio.
    Il tabulè è pieno di prezzemolo. | O tabule é cheio de salsinha.
    Un cedro sta al centro della mia bandiera. | Um cedro fica no centro da minha bandeira.
    La mia capitale è Beirut. | A minha capital é Beirute.`),
  card('qatar', 'Qatar', 'Catar', [], `
    Il mio nome ha una Q senza la U. | O meu nome, em italiano, tem um Q sem U.
    Quasi tutta l'acqua che bevo viene dal mare. | Quase toda a água que bebo vem do mar.
    Prima del gas, pescavo le perle. | Antes do gás, eu pescava pérolas.
    La mia famiglia reale ha comprato la casa di moda Valentino. | A minha família real comprou a marca Valentino.
    Al Jazeera trasmette da me. | A Al Jazeera transmite daqui.
    Sono una penisola piccolissima e ricchissima. | Sou uma península pequeníssima e riquíssima.
    Gli autisti e i muratori vengono da lontano. | Os motoristas e os pedreiros vêm de longe.
    Il mio fondo possiede il Paris Saint-Germain. | O meu fundo é dono do Paris Saint-Germain.
    Il mio Mondiale si giocò a dicembre, nel 2022. | A minha Copa terminou em dezembro, em 2022.
    La mia capitale è Doha. | A minha capital é Doha.`),
  card('croatia', 'Croazia', 'Croácia', [], `
    La cravatta porta il mio nome. | A gravata tem o meu nome.
    In Istria i cartelli sono anche in italiano. | Na Ístria, as placas são também em italiano.
    Split era il palazzo di un imperatore romano. | Split era o palácio de um imperador romano.
    Venezia ha lasciato leoni sulle mie mura. | Veneza deixou leões nos meus muros.
    I dalmata, i cani, sono miei. | Os dálmatas, os cachorros, são meus.
    Tesla è nato in un mio villaggio. | Tesla nasceu numa aldeia minha.
    Ho più di mille isole. | Tenho mais de mil ilhas.
    Approdo del Re, in tv, è Dubrovnik. | Porto Real, na TV, é Dubrovnik.
    Nel 2018 persi la finale contro la Francia. | Em 2018, perdi a final para a França.
    La mia maglia è a scacchi bianchi e rossi. | A minha camisa é xadrez, branca e vermelha.`),
  card('romania', 'Romania', 'Romênia', [], `
    Sono la comunità straniera più grande d'Italia. | Sou a maior comunidade estrangeira da Itália.
    La mia lingua viene dal latino, come l'italiano. | A minha língua vem do latim, como o italiano.
    La Colonna Traiana racconta come i Romani mi presero. | A Coluna de Trajano conta como os romanos me tomaram.
    Nadia Comăneci prese dieci nella ginnastica. | Nadia Comăneci tirou dez na ginástica.
    Un cimitero, da me, è allegro e pieno di versi. | Um cemitério, comigo, é alegre e cheio de versos.
    Gli orsi dei Carpazi sono miei. | Os ursos dos Cárpatos são meus.
    Il palazzo del parlamento è pesantissimo. | O palácio do parlamento é pesadíssimo.
    Ceaușescu cadde nel 1989. | Ceaușescu caiu em 1989.
    La Transilvania è una mia regione. | A Transilvânia é uma região minha.
    Il conte Dracula abita qui. | O conde Drácula mora aqui.`),
  card('bulgaria', 'Bulgaria', 'Bulgária', [], `
    Un mio re sposò una Savoia, Giovanna, ad Assisi. | Um rei meu se casou com uma Savoia, Giovanna, em Assis.
    Scuotere la testa, da me, vuol dire sì. | Balançar a cabeça para os lados, comigo, quer dizer sim.
    Il primo marzo regalo braccialetti bianchi e rossi. | Em 1º de março, dou pulseiras brancas e vermelhas.
    I miei monaci diffusero l'alfabeto cirillico. | Os meus monges difundiram o alfabeto cirílico.
    Il lactobacillo dello yogurt ha il mio nome. | O lactobacilo do iogurte tem o meu nome.
    Spartaco veniva da queste terre. | Espártaco vinha destas terras.
    L'oro più antico del mondo è stato trovato a Varna. | O ouro mais antigo do mundo foi achado em Varna.
    Stoichkov giocò anche a Parma. | Stoichkov jogou também no Parma.
    Le mie rose diventano profumo. | As minhas rosas viram perfume.
    La mia capitale è Sofia. | A minha capital é Sófia.`),
  card('serbia', 'Serbia', 'Sérvia', [], `
    Diciassette imperatori romani nacquero nella mia terra. | Dezessete imperadores romanos nasceram na minha terra.
    La parola vampiro, forse, viene da me. | A palavra vampiro, talvez, venha de mim.
    Coltivo montagne di lamponi. | Cultivo montanhas de framboesas.
    A Guča, le trombe non dormono mai. | Em Guča, os trompetes não dormem nunca.
    Mihajlović calciava punizioni terribili. | Mihajlović batia faltas terríveis.
    Nel 1999 la Nato mi bombardò. | Em 1999, a Otan me bombardeou.
    Nel 1914, l'Austria mi dichiarò guerra. | Em 1914, a Áustria me declarou guerra.
    Il Kosovo dice di non essere più mio. | O Kosovo diz que não é mais meu.
    Novak Djokovic gioca per me. | Novak Djokovic joga por mim.
    La mia capitale è Belgrado. | A minha capital é Belgrado.`),
  card('luxembourg', 'Lussemburgo', 'Luxemburgo', [], `
    Migliaia di italiani lavorarono nelle mie miniere di ferro. | Milhares de italianos trabalharam nas minhas minas de ferro.
    Sono l'unico granducato rimasto. | Sou o único grão-ducado que restou.
    Quasi metà dei lavoratori torna a casa in un altro Paese la sera. | Quase metade dos trabalhadores volta para casa em outro país à noite.
    Autobus e treni, da me, sono gratis. | Ônibus e trens, comigo, são de graça.
    A Schengen, un mio villaggio, sparirono le frontiere. | Em Schengen, uma aldeia minha, sumiram as fronteiras.
    Rosa, la rivoluzionaria, aveva il mio nome, ma era polacca. | Rosa, a revolucionária, tinha o meu nome, mas era polonesa.
    Parlo tre lingue, spesso nella stessa frase. | Falo três línguas, muitas vezes na mesma frase.
    Ho più banche che cinema. | Tenho mais bancos que cinemas.
    Sono tra i più ricchi del mondo. | Estou entre os mais ricos do mundo.
    Sto tra Francia, Germania e Belgio. | Fico entre França, Alemanha e Bélgica.`),
  card('monaco', 'Monaco', 'Mônaco', ['Principato di Monaco'], `
    Un Grimaldi, genovese, entrò da me vestito da frate. | Um Grimaldi, genovês, entrou em mim vestido de frade.
    Gli abitanti nati qui non possono giocare al casinò. | Os habitantes nascidos aqui não podem jogar no cassino.
    In italiano mi confondono con una città tedesca. | Em italiano, me confundem com uma cidade alemã.
    Quasi nessuno paga le tasse sul reddito. | Quase ninguém paga imposto de renda.
    Sono più piccolo di un parco di New York. | Sou menor que um parque de Nova York.
    Ventimiglia è a pochi chilometri. | Ventimiglia fica a poucos quilômetros.
    Il principe si chiama Alberto. | O príncipe se chama Albert.
    Grace Kelly lasciò Hollywood per me. | Grace Kelly deixou Hollywood por mim.
    Una curva famosa passa accanto a un hotel. | Uma curva famosa passa ao lado de um hotel.
    La Formula Uno corre tra i miei yacht. | A Fórmula 1 corre entre os meus iates.`),
  card('vatican-city', 'Vaticano', 'Vaticano', ['Città del Vaticano'], `
    Nel mio bancomat puoi scegliere il latino. | No meu caixa eletrônico, dá para escolher o latim.
    Sono nato nel 1929, con una firma di Mussolini. | Nasci em 1929, com uma assinatura de Mussolini.
    Nessuno nasce da me: non c'è un ospedale per partorire. | Ninguém nasce comigo: não há maternidade.
    Ho una farmacia, una radio e un supermercato. | Tenho uma farmácia, uma rádio e um supermercado.
    Un colonnato mi abbraccia come due braccia. | Uma colunata me abraça como dois braços.
    Le mie guardie hanno un'uniforme a strisce. | Os meus guardas usam um uniforme listrado.
    Sono lo Stato più piccolo del mondo. | Sou o menor Estado do mundo.
    Una fumata bianca fa correre i giornalisti. | Uma fumaça branca faz os jornalistas correrem.
    Sono tutto dentro Roma. | Fico inteiro dentro de Roma.
    Il papa abita qui. | O papa mora aqui.`),
])
