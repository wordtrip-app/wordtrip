import { card, cards } from './helpers.ts'

// 🕵️ Qui suis-je ? · Países 4 (shop deck, 🎁 Premium): the countries almost nobody gets.
// Each line: the clue | its Portuguese translation.

export const COUNTRIES_4 = cards('countries-4', [
  card('guatemala', 'Guatemala', 'Guatemala', [], `
    Un oiseau vert à longue queue est aussi ma monnaie. | Um pássaro verde de cauda longa também é a minha moeda.
    On fait voler des cerfs-volants géants pour les morts. | Soltam-se pipas gigantes para os mortos.
    Le Petit Prince a peut-être pris ses volcans chez moi. | O Pequeno Príncipe talvez tenha tirado os vulcões daqui.
    Des poupées minuscules prennent tes soucis la nuit. | Bonequinhas minúsculas levam as suas preocupações à noite.
    La première barre de chocolat était maya, dit-on ici. | A primeira barra de chocolate era maia, dizem aqui.
    Rigoberta Menchú a eu le Nobel de la paix. | Rigoberta Menchú ganhou o Nobel da Paz.
    Le lac Atitlán est entouré de villages. | O lago Atitlán é cercado de vilarejos.
    Les temples de Tikal dépassent les arbres. | Os templos de Tikal passam da altura das árvores.
    Je suis juste au sud du Mexique. | Fico logo ao sul do México.
    Ma capitale a presque le même nom que moi. | A minha capital tem quase o mesmo nome que eu.`),
  card('haiti', 'Haïti', 'Haiti', [], `
    J'ai payé ma liberté à la France pendant plus d'un siècle. | Paguei a minha liberdade à França por mais de um século.
    J'ai été la première république noire du monde. | Fui a primeira república negra do mundo.
    Toussaint Louverture est mort dans une prison du Jura. | Toussaint Louverture morreu numa prisão do Jura.
    Le mot « zombi » vient de mes histoires. | A palavra "zumbi" vem das minhas histórias.
    Mes peintres naïfs aiment les couleurs. | Os meus pintores naïf amam as cores.
    La soupe joumou se mange le 1er janvier. | A sopa joumou se come em 1º de janeiro.
    Dany Laferrière, de l'Académie française, est né ici. | Dany Laferrière, da Academia Francesa, nasceu aqui.
    Je parle créole et français. | Falo crioulo e francês.
    Un séisme terrible m'a frappé en 2010. | Um terremoto terrível me atingiu em 2010.
    Port-au-Prince est ma capitale. | Porto Príncipe é a minha capital.`),
  card('nicaragua', 'Nicaragua', 'Nicarágua', [], `
    On descend un volcan assis sur une planche. | Desce-se um vulcão sentado numa prancha.
    Des requins vivent dans mon lac d'eau douce. | Tubarões vivem no meu lago de água doce.
    Le violet est sur mon drapeau, et c'est très rare. | O roxo está na minha bandeira, e isso é muito raro.
    Rubén Darío est mon grand poète. | Rubén Darío é o meu grande poeta.
    On a failli creuser un grand canal chez moi. | Quase abriram um grande canal aqui.
    Une île a deux volcans dans un lac. | Uma ilha tem dois vulcões num lago.
    Les sandinistes ont fait la révolution en 1979. | Os sandinistas fizeram a revolução em 1979.
    Granada est ma jolie ville coloniale. | Granada é a minha bela cidade colonial.
    Le Costa Rica est mon voisin du sud. | A Costa Rica é a minha vizinha do sul.
    Managua est ma capitale. | Manágua é a minha capital.`),
  card('belize', 'Belize', 'Belize', [], `
    Je suis le seul de ma région à parler anglais. | Sou o único da minha região que fala inglês.
    Un énorme trou bleu a rendu Cousteau heureux. | Um enorme buraco azul fez Cousteau feliz.
    Des singes hurleurs ont leur village. | Macacos bugios têm um vilarejo só deles.
    Ma barrière de corail est la deuxième du monde. | A minha barreira de corais é a segunda do mundo.
    Des hommes sont dessinés sur mon drapeau. | Homens estão desenhados na minha bandeira.
    J'ai une réserve pour les jaguars. | Tenho uma reserva para onças.
    Je m'appelais le Honduras britannique. | Eu me chamava Honduras Britânica.
    Madonna a chanté une île qui ressemble à San Pedro. | Madonna cantou uma ilha que parece San Pedro.
    Je suis entre le Mexique et le Guatemala. | Fico entre o México e a Guatemala.
    Belmopan, minuscule, est ma capitale. | Belmopan, minúscula, é a minha capital.`),
  card('guyana', 'Guyana', 'Guiana', ['Guyane britannique'], `
    Mon nom est presque celui de mon voisin français. | Meu nome é quase o de um vizinho francês.
    La chute Kaieteur tombe d'un seul coup de 226 mètres. | A cachoeira Kaieteur cai 226 metros de uma vez.
    Un drame de 1978, à Jonestown, a choqué le monde. | Uma tragédia de 1978, em Jonestown, chocou o mundo.
    Beaucoup d'habitants ont des ancêtres indiens. | Muitos habitantes têm antepassados indianos.
    Je suis le seul d'Amérique du Sud à parler anglais. | Sou o único da América do Sul que fala inglês.
    Le cricket est mon sport. | O críquete é o meu esporte.
    Le Venezuela dit que l'Essequibo est à lui. | A Venezuela diz que o Essequibo é dela.
    J'ai trouvé du pétrole en 2015. | Achei petróleo em 2015.
    Le mont Roraima touche ma frontière. | O monte Roraima toca a minha fronteira.
    Georgetown est ma capitale. | Georgetown é a minha capital.`),
  card('suriname', 'Suriname', 'Suriname', ['Surinam'], `
    On m'a échangé contre New York en 1667. | Me trocaram por Nova York em 1667.
    Une synagogue et une mosquée sont côte à côte. | Uma sinagoga e uma mesquita ficam lado a lado.
    La forêt couvre plus de neuf dixièmes de moi. | A floresta cobre mais de nove décimos de mim.
    Clarence Seedorf est né chez moi. | Clarence Seedorf nasceu aqui.
    Des descendants d'esclaves libres vivent au bord du fleuve. | Descendentes de quilombolas vivem na beira do rio.
    Un oiseau chanteur se promène en cage avec son maître. | Um pássaro cantor passeia na gaiola com o dono.
    On me traverse par le fleuve Maroni en pirogue. | Chega-se a mim em canoa pelo rio Maroni.
    La Guyane française est à l'est. | A Guiana Francesa fica a leste.
    Je parle néerlandais en Amérique. | Falo holandês na América.
    Paramaribo est ma capitale. | Paramaribo é a minha capital.`),
  card('trinidad-and-tobago', 'Trinité-et-Tobago', 'Trinidad e Tobago', ['Trinité', 'Trinidad et Tobago', 'Trinité et Tobago'], `
    Un lac de chez moi est fait d'asphalte. | Um lago daqui é feito de asfalto.
    On danse sous une barre, de plus en plus bas. | Dança-se embaixo de uma barra, cada vez mais baixa.
    Le calypso et la soca viennent d'ici. | O calipso e a soca vêm daqui.
    On fait de la musique avec des bidons de pétrole. | Faz-se música com tambores de petróleo.
    J'ai eu un grand prix Nobel de littérature, Naipaul. | Tive um Nobel de Literatura, Naipaul.
    Nicki Minaj est née chez moi. | Nicki Minaj nasceu aqui.
    Je suis tout près du Venezuela. | Fico bem perto da Venezuela.
    Mon carnaval est le plus grand des Caraïbes. | O meu carnaval é o maior do Caribe.
    Je suis deux îles avec un « et » au milieu. | Sou duas ilhas com um "e" no meio.
    Port-d'Espagne est ma capitale. | Porto de Espanha é a minha capital.`),
  card('bahamas', 'Bahamas', 'Bahamas', [], `
    Des cochons nagent avec les touristes. | Porcos nadam com os turistas.
    Colomb a touché l'Amérique chez moi, en 1492. | Colombo chegou à América aqui, em 1492.
    Barbe Noire y vivait avec sa bande. | O Barba Negra vivia aqui com o bando dele.
    James Bond a souvent plongé dans mon eau. | James Bond mergulhou muito na minha água.
    Une plage est toute rose. | Uma praia é toda rosa.
    Je n'ai pas d'impôt sur le revenu. | Não tenho imposto de renda.
    J'ai sept cents îles et très peu d'habitants. | Tenho setecentas ilhas e pouquíssimos habitantes.
    Mon grand hôtel s'appelle Atlantis. | O meu grande hotel se chama Atlantis.
    Miami est à une demi-heure d'avion. | Miami fica a meia hora de avião.
    Nassau est ma capitale. | Nassau é a minha capital.`),
  card('bhutan', 'Bhoutan', 'Butão', [], `
    Je n'ai aucun feu rouge dans ma capitale. | Não tenho nenhum semáforo na minha capital.
    On peint des phallus sur les murs contre les démons. | Pintam-se falos nas paredes contra os demônios.
    La télévision est arrivée en 1999. | A televisão chegou em 1999.
    J'absorbe plus de carbone que j'en produis. | Absorvo mais carbono do que produzo.
    Le tir à l'arc est mon sport national. | O arco e flecha é o meu esporte nacional.
    Un dragon blanc est sur mon drapeau. | Um dragão branco está na minha bandeira.
    Chaque touriste paie une taxe par nuit. | Cada turista paga uma taxa por noite.
    Le « nid du tigre » est un monastère accroché à la falaise. | O "ninho do tigre" é um mosteiro preso no penhasco.
    Je mesure le bonheur national brut. | Eu meço a felicidade interna bruta.
    Thimphou est ma capitale. | Timbu é a minha capital.`),
  card('myanmar', 'Birmanie', 'Mianmar (Birmânia)', ['Myanmar'], `
    J'ai changé de nom en 1989, mais les Français gardent l'ancien. | Mudei de nome em 1989, mas os franceses mantêm o antigo.
    Des femmes portent des anneaux autour du cou. | Mulheres usam anéis em volta do pescoço.
    Les hommes portent une longue jupe, le longyi. | Os homens usam uma saia comprida, o longyi.
    Un rocher d'or tient au bord du vide. | Uma rocha dourada se equilibra na beira do abismo.
    Les pêcheurs rament avec une jambe sur le lac Inle. | Os pescadores remam com uma perna no lago Inle.
    Les Rohingyas ont dû fuir. | Os rohingyas tiveram que fugir.
    Aung San Suu Kyi a eu le Nobel et la prison. | Aung San Suu Kyi teve o Nobel e a prisão.
    L'armée a repris le pouvoir en 2021. | O exército retomou o poder em 2021.
    Bagan a plus de deux mille temples. | Bagan tem mais de dois mil templos.
    Rangoun est ma plus grande ville. | Yangon é a minha maior cidade.`),
  card('laos', 'Laos', 'Laos', [], `
    J'ai reçu plus de bombes par habitant que tous les autres. | Recebi mais bombas por habitante que todos os outros.
    Une plaine est couverte de grandes jarres de pierre. | Uma planície é coberta de grandes jarros de pedra.
    Mon s final se prononce ou non, selon les gens. | Meu s final se pronuncia ou não, conforme a pessoa.
    Les moines demandent leur riz à l'aube. | Os monges pedem o arroz ao amanhecer.
    On m'appelle « le pays du million d'éléphants ». | Me chamam de "terra do milhão de elefantes".
    Luang Prabang a des maisons françaises. | Luang Prabang tem casas francesas.
    Un train chinois rapide me traverse depuis 2021. | Um trem chinês rápido me atravessa desde 2021.
    Je suis le seul de l'Asie du Sud-Est sans mer. | Sou o único do Sudeste Asiático sem mar.
    Le Mékong est ma route. | O Mekong é a minha estrada.
    Vientiane est ma capitale. | Vientiane é a minha capital.`),
  card('bangladesh', 'Bangladesh', 'Bangladesh', [], `
    Des gens sont morts pour avoir le droit de parler leur langue. | Pessoas morreram pelo direito de falar a língua delas.
    Un cercle rouge est au milieu de mon drapeau vert. | Um círculo vermelho fica no meio da minha bandeira verde.
    Un banquier, Yunus, a prêté de petites sommes aux pauvres. | Um banqueiro, Yunus, emprestou pequenas quantias aos pobres.
    George Harrison a fait un concert pour moi en 1971. | George Harrison fez um show por mim em 1971.
    J'étais le Pakistan oriental. | Eu era o Paquistão Oriental.
    Le tigre royal vit dans ma mangrove. | O tigre-real vive no meu mangue.
    Cox's Bazar est une plage de 120 kilomètres. | Cox's Bazar é uma praia de 120 quilômetros.
    La moitié de moi est sous l'eau pendant la mousson. | Metade de mim fica embaixo d'água na monção.
    L'étiquette de ton t-shirt parle souvent de moi. | A etiqueta da sua camiseta costuma falar de mim.
    Dacca est ma capitale. | Daca é a minha capital.`),
  card('kazakhstan', 'Kazakhstan', 'Cazaquistão', [], `
    Les pommes viennent de mes montagnes. | As maçãs vêm das minhas montanhas.
    Un aigle et un soleil sont sur mon drapeau bleu. | Uma águia e um sol estão na minha bandeira azul.
    Les fusées russes partent de Baïkonour. | Os foguetes russos partem de Baikonur.
    J'ai changé cinq ou six fois le nom de ma capitale. | Mudei cinco ou seis vezes o nome da minha capital.
    Le cheval y a été domestiqué, et on le mange aussi. | O cavalo foi domesticado aqui, e também se come.
    La mer d'Aral a presque disparu. | O mar de Aral quase sumiu.
    Des essais nucléaires ont blessé la steppe. | Testes nucleares feriram a estepe.
    Borat dit qu'il vient de chez moi. | Borat diz que é daqui.
    Je suis le plus grand pays sans accès à l'océan. | Sou o maior país sem saída para o oceano.
    Astana est ma capitale. | Astana é a minha capital.`),
  card('uzbekistan', 'Ouzbékistan', 'Uzbequistão', [], `
    Il faut traverser deux pays pour aller de chez moi à l'océan. | É preciso atravessar dois países para ir daqui ao oceano.
    Le mot « algorithme » vient d'un savant de Khiva. | A palavra "algoritmo" vem de um sábio de Khiva.
    Mon coton a bu toute une mer. | O meu algodão bebeu um mar inteiro.
    Le plov se cuit dans une marmite géante. | O plov é cozido num caldeirão gigante.
    Tamerlan est enterré chez moi. | Tamerlão está enterrado aqui.
    On me traverse en train rapide, l'Afrosiyob. | Me atravessam num trem rápido, o Afrosiyob.
    J'étais une étape de la route de la soie. | Eu era uma parada da Rota da Seda.
    Boukhara a un minaret qui a étonné Gengis Khan. | Bukhara tem um minarete que espantou Gengis Khan.
    Samarcande a des coupoles bleues. | Samarcanda tem cúpulas azuis.
    Tachkent est ma capitale. | Tashkent é a minha capital.`),
  card('georgia', 'Géorgie', 'Geórgia', [], `
    Un État américain a le même nom que moi. | Um estado americano tem o mesmo nome que eu.
    Je fais du vin depuis huit mille ans. | Faço vinho há oito mil anos.
    Le vin dort sous la terre, dans des jarres. | O vinho descansa embaixo da terra, em jarros.
    Mon alphabet est tout en courbes. | O meu alfabeto é todo de curvas.
    Staline est né à Gori. | Stálin nasceu em Gori.
    Jason y cherchait la Toison d'or. | Jasão procurava aqui o Velo de Ouro.
    Un maître de table, le tamada, fait les discours. | Um mestre de mesa, o tamada, faz os brindes.
    Le khatchapouri est un pain au fromage avec un œuf. | O khachapuri é um pão de queijo com um ovo.
    J'ai fait la guerre à la Russie en 2008. | Estive em guerra com a Rússia em 2008.
    Tbilissi est ma capitale. | Tbilisi é a minha capital.`),
  card('armenia', 'Arménie', 'Armênia', [], `
    Je suis le premier pays devenu chrétien, en 301. | Sou o primeiro país que virou cristão, em 301.
    Charles Aznavour était mon plus célèbre enfant de Paris. | Charles Aznavour era o meu filho mais famoso de Paris.
    Les enfants apprennent les échecs à l'école. | As crianças aprendem xadrez na escola.
    L'abricot est mon fruit. | O damasco é a minha fruta.
    Le nom de mes habitants finit souvent en -ian. | O sobrenome dos meus habitantes costuma terminar em -ian.
    Kim Kardashian a des ancêtres de chez moi. | Kim Kardashian tem antepassados daqui.
    Le génocide de 1915 est commémoré le 24 avril. | O genocídio de 1915 é lembrado em 24 de abril.
    J'ai perdu le Haut-Karabagh contre l'Azerbaïdjan. | Perdi o Alto Karabakh para o Azerbaijão.
    Le mont Ararat est mon symbole, mais il est en Turquie. | O monte Ararat é o meu símbolo, mas fica na Turquia.
    Erevan est ma capitale. | Erevan é a minha capital.`),
  card('oman', 'Oman', 'Omã', [], `
    Sindbad le marin serait né chez moi. | Simbad, o marujo, teria nascido aqui.
    L'encens de l'Antiquité venait du Dhofar. | O incenso da Antiguidade vinha de Dhofar.
    J'ai possédé Zanzibar. | Já fui dono de Zanzibar.
    Un morceau de moi regarde l'Iran, tout seul. | Um pedaço de mim olha para o Irã, sozinho.
    Un poignard courbe est sur mon drapeau. | Um punhal curvo está na minha bandeira.
    Mon sultan Qabus a régné cinquante ans. | O meu sultão Qabus reinou cinquenta anos.
    Des tortues vertes pondent à Ras al-Jinz. | Tartarugas verdes botam ovos em Ras al-Jinz.
    Je suis calme entre des voisins agités. | Sou calmo entre vizinhos agitados.
    Mon nom n'a que quatre lettres et commence par un O. | Meu nome tem só quatro letras em francês e começa com O.
    Mascate est ma capitale. | Mascate é a minha capital.`),
  card('syria', 'Syrie', 'Síria', [], `
    Un savon vert d'Alep est vendu dans toutes les boutiques bio. | Um sabão verde de Alepo é vendido em todas as lojas naturais.
    J'ai l'une des plus vieilles villes habitées du monde. | Tenho uma das cidades habitadas mais antigas do mundo.
    Saint Paul est devenu aveugle sur mon chemin. | São Paulo ficou cego na minha estrada.
    La reine Zénobie régnait à Palmyre. | A rainha Zenóbia reinava em Palmira.
    La France m'a administrée entre les deux guerres. | A França me administrou entre as duas guerras.
    Le Krak des Chevaliers est un château de croisés. | O Krak dos Cavaleiros é um castelo dos cruzados.
    Des millions de réfugiés sont partis de chez moi. | Milhões de refugiados saíram daqui.
    La guerre a commencé en 2011. | A guerra começou em 2011.
    Bachar el-Assad s'est enfui en décembre 2024. | Bashar al-Assad fugiu em dezembro de 2024.
    Damas est ma capitale. | Damasco é a minha capital.`),
  card('cyprus', 'Chypre', 'Chipre', [], `
    Ma carte est dessinée sur mon drapeau. | O meu mapa está desenhado na minha bandeira.
    Aphrodite est sortie de la mer chez moi. | Afrodite saiu do mar aqui.
    Le cuivre a pris son nom latin chez moi. | O cobre tirou daqui o nome em latim.
    Le halloumi grille sans fondre. | O queijo halloumi grelha sem derreter.
    On roule à gauche, comme les Anglais. | Dirige-se à esquerda, como os ingleses.
    Othello, de Shakespeare, s'y passe. | Otelo, de Shakespeare, se passa aqui.
    Un chat a été trouvé dans une tombe de neuf mille ans. | Um gato foi achado numa tumba de nove mil anos.
    Une ligne verte me coupe depuis 1974. | Uma linha verde me corta desde 1974.
    Une moitié parle grec, l'autre turc. | Uma metade fala grego, a outra, turco.
    Nicosie est ma capitale. | Nicósia é a minha capital.`),
  card('malta', 'Malte', 'Malta', [], `
    Mon peuple tout entier a reçu une médaille du roi anglais. | O meu povo inteiro ganhou uma medalha do rei inglês.
    J'ai une langue sémitique écrite avec l'alphabet latin. | Tenho uma língua semítica escrita com alfabeto latino.
    Mes temples sont plus vieux que les pyramides. | Os meus templos são mais velhos que as pirâmides.
    Les bateaux ont deux yeux peints. | Os barcos têm dois olhos pintados.
    Le village de Popeye a été construit pour un film. | A vila do Popeye foi construída para um filme.
    Napoléon m'a prise en passant, en 1798. | Napoleão me tomou de passagem, em 1798.
    Une grande arche de pierre est tombée en 2017. | Um grande arco de pedra caiu em 2017.
    Mes chevaliers ont une croix à huit pointes. | Os meus cavaleiros têm uma cruz de oito pontas.
    Je suis trois petites îles au sud de la Sicile. | Sou três ilhotas ao sul da Sicília.
    La Valette est ma capitale. | Valeta é a minha capital.`),
  card('estonia', 'Estonie', 'Estônia', [], `
    On vote par Internet depuis 2005. | Vota-se pela Internet desde 2005.
    Skype a été programmé chez moi. | O Skype foi programado aqui.
    Je me suis libérée en chantant. | Eu me libertei cantando.
    On peut devenir « e-résident » sans venir. | Dá para virar "e-residente" sem vir.
    La forêt couvre la moitié de mes terres. | A floresta cobre metade das minhas terras.
    Ma langue est proche du finnois. | A minha língua é próxima do finlandês.
    La balançoire géante, le kiiking, fait le tour complet. | O balanço gigante, o kiiking, dá a volta completa.
    Je suis la plus au nord des trois pays baltes. | Sou o mais ao norte dos três países bálticos.
    Mon drapeau est bleu, noir et blanc. | A minha bandeira é azul, preta e branca.
    Tallinn est ma capitale. | Tallinn é a minha capital.`),
  card('slovenia', 'Slovénie', 'Eslovênia', [], `
    On trouve le mot « love » dans mon nom en anglais. | Acha-se a palavra "love" no meu nome em inglês.
    Un petit dragon blanc et aveugle vit dans mes grottes. | Um dragãozinho branco e cego vive nas minhas cavernas.
    L'abeille est presque un animal de compagnie. | A abelha é quase um bicho de estimação.
    La plus vieille vigne du monde donne encore du raisin. | A videira mais antiga do mundo ainda dá uva.
    Melania Trump est née chez moi. | Melania Trump nasceu aqui.
    Tadej Pogačar gagne le Tour de France. | Tadej Pogačar ganha o Tour de France.
    J'ai seulement 47 kilomètres de côte. | Tenho só 47 quilômetros de litoral.
    Une église est posée sur une île du lac de Bled. | Uma igreja fica numa ilha do lago Bled.
    On me confond avec la Slovaquie. | Me confundem com a Eslováquia.
    Ljubljana est ma capitale. | Liubliana é a minha capital.`),
  card('albania', 'Albanie', 'Albânia', [], `
    J'ai des centaines de milliers de petits bunkers. | Tenho centenas de milhares de pequenos bunkers.
    Mère Teresa avait des parents de chez moi. | Madre Teresa tinha pais daqui.
    Le roi Zog s'est couronné tout seul. | O rei Zog se coroou sozinho.
    Ismaïl Kadaré vivait entre Paris et chez moi. | Ismail Kadaré vivia entre Paris e aqui.
    Un aigle noir à deux têtes est sur mon drapeau rouge. | Uma águia preta de duas cabeças está na minha bandeira vermelha.
    J'ai été le premier État officiellement athée. | Fui o primeiro Estado oficialmente ateu.
    Des pyramides financières m'ont ruinée en 1997. | Pirâmides financeiras me arruinaram em 1997.
    Dua Lipa a des racines dans mon peuple. | Dua Lipa tem raízes no meu povo.
    Mes plages sont en face de Corfou. | As minhas praias ficam em frente a Corfu.
    Tirana est ma capitale. | Tirana é a minha capital.`),
  card('liechtenstein', 'Liechtenstein', 'Liechtenstein', [], `
    Mon armée est rentrée de guerre avec un homme de plus. | O meu exército voltou da guerra com um homem a mais.
    Je suis champion du monde des fausses dents. | Sou campeão mundial de dentaduras.
    Mon prince invite tout le monde à boire une bière en août. | O meu príncipe convida todo mundo para uma cerveja em agosto.
    On a pu me louer pour une fête. | Já dava para me alugar para uma festa.
    La Suisse m'a envahi par erreur. | A Suíça me invadiu por engano.
    J'utilise le franc suisse. | Uso o franco suíço.
    Il faut traverser deux pays pour voir la mer. | É preciso atravessar dois países para ver o mar.
    Je n'ai pas d'aéroport. | Não tenho aeroporto.
    Je suis entre la Suisse et l'Autriche. | Fico entre a Suíça e a Áustria.
    Vaduz est ma capitale. | Vaduz é a minha capital.`),
  card('rwanda', 'Rwanda', 'Ruanda', [], `
    Le dernier samedi du mois, tout le monde nettoie les rues. | No último sábado do mês, todo mundo limpa as ruas.
    Les sacs en plastique sont interdits. | As sacolas plásticas são proibidas.
    Mon Parlement a plus de femmes que d'hommes. | O meu Parlamento tem mais mulheres que homens.
    Des drones livrent du sang aux hôpitaux. | Drones entregam sangue aos hospitais.
    J'ai changé l'école du français à l'anglais. | Troquei o francês pelo inglês na escola.
    On m'appelle « le pays des mille collines ». | Me chamam de "terra das mil colinas".
    Gaël Faye raconte mon histoire en chansons et en livres. | Gaël Faye conta a minha história em músicas e livros.
    En 1994, un génocide a tué 800 000 personnes. | Em 1994, um genocídio matou 800 mil pessoas.
    Dian Fossey protégeait mes gorilles. | Dian Fossey protegia os meus gorilas.
    Kigali est ma capitale. | Kigali é a minha capital.`),
  card('botswana', 'Botswana', 'Botsuana', [], `
    Un fleuve se perd dans mon désert, sans trouver la mer. | Um rio se perde no meu deserto, sem achar o mar.
    Ma monnaie, le pula, veut dire « pluie ». | A minha moeda, o pula, quer dizer "chuva".
    J'ai plus d'éléphants que tous les autres. | Tenho mais elefantes que todos os outros.
    Une détective, Mma Ramotswe, travaille chez moi dans les romans. | Uma detetive, Mma Ramotswe, trabalha aqui nos romances.
    Mon premier président a épousé une Anglaise, et ce fut un scandale. | O meu primeiro presidente se casou com uma inglesa, e foi um escândalo.
    Mon drapeau est bleu clair, avec une bande noire. | A minha bandeira é azul-clara, com uma faixa preta.
    Les San chassent au Kalahari. | Os san caçam no Kalahari.
    Mes diamants paient les écoles. | Os meus diamantes pagam as escolas.
    Le delta de l'Okavango est mon trésor. | O delta do Okavango é o meu tesouro.
    Gaborone est ma capitale. | Gaborone é a minha capital.`),
  card('namibia', 'Namibie', 'Namíbia', [], `
    On mange encore des saucisses allemandes chez moi. | Ainda se comem salsichas alemãs aqui.
    Une ville fantôme est remplie de sable. | Uma cidade-fantasma é cheia de areia.
    Mes chevaux sauvages vivent au milieu du désert. | Os meus cavalos selvagens vivem no meio do deserto.
    Des femmes himbas se couvrent la peau de rouge. | Mulheres himba cobrem a pele de vermelho.
    Mad Max: Fury Road a été tourné ici. | Mad Max: Estrada da Fúria foi filmado aqui.
    La côte des Squelettes est pleine de bateaux perdus. | A costa dos Esqueletos é cheia de navios perdidos.
    Des arbres morts sont debout depuis neuf cents ans. | Árvores mortas estão de pé há novecentos anos.
    La dune 45 est la plus photographiée. | A duna 45 é a mais fotografada.
    Mon nom vient de mon désert, le Namib. | Meu nome vem do meu deserto, o Namibe.
    Windhoek est ma capitale. | Windhoek é a minha capital.`),
  card('zimbabwe', 'Zimbabwe', 'Zimbábue', [], `
    J'ai eu un billet de cent mille milliards de dollars. | Tive uma nota de cem trilhões de dólares.
    Mon nom veut dire « maisons de pierre ». | Meu nome quer dizer "casas de pedra".
    J'ai seize langues officielles. | Tenho dezesseis línguas oficiais.
    Cecil le lion a été tué par un dentiste américain. | O leão Cecil foi morto por um dentista americano.
    La mbira se joue avec les pouces. | A mbira se toca com os polegares.
    Un oiseau de pierre est sur mon drapeau. | Um pássaro de pedra está na minha bandeira.
    Je m'appelais la Rhodésie. | Eu me chamava Rodésia.
    Robert Mugabe m'a dirigé trente-sept ans. | Robert Mugabe me governou por trinta e sete anos.
    Je partage les chutes Victoria avec la Zambie. | Divido as cataratas Vitória com a Zâmbia.
    Harare est ma capitale. | Harare é a minha capital.`),
  card('mauritius', 'Maurice', 'Maurício', ['Île Maurice', 'Ile Maurice'], `
    Le dodo vivait chez moi, et nulle part ailleurs. | O dodô vivia aqui, e em nenhum outro lugar.
    Deux petits timbres bleus et rouges valent des millions. | Dois selinhos, um azul e um vermelho, valem milhões.
    Paul et Virginie s'aiment sous mes arbres. | Paulo e Virgínia se amam embaixo das minhas árvores.
    Une « chute d'eau » semble tomber sous la mer. | Uma "cachoeira" parece cair embaixo do mar.
    À Chamarel, la terre a sept couleurs. | Em Chamarel, a terra tem sete cores.
    Le Clézio, prix Nobel, a sa famille ici. | Le Clézio, Nobel de Literatura, tem família aqui.
    On parle créole, mais on lit les journaux en français. | Fala-se crioulo, mas leem-se os jornais em francês.
    Le sucre a fait ma fortune. | O açúcar fez a minha fortuna.
    La Réunion est ma voisine. | A ilha da Reunião é a minha vizinha.
    Port-Louis est ma capitale. | Port Louis é a minha capital.`),
  card('fiji', 'Fidji', 'Fiji', ['Les Fidji', 'Îles Fidji'], `
    La date changeait au milieu de mes îles. | A data mudava no meio das minhas ilhas.
    Une bouteille d'eau très chère porte mon nom. | Uma água engarrafada muito cara leva o meu nome.
    On boit le kava dans une noix de coco. | Bebe-se kava numa casca de coco.
    J'ai gagné l'or olympique du rugby à sept. | Ganhei o ouro olímpico do rúgbi de sete.
    « Bula ! » veut dire bonjour. | "Bula!" quer dizer olá.
    Tom Hanks y était seul avec un ballon. | Tom Hanks ficou sozinho aqui com uma bola.
    Un petit drapeau britannique est sur le mien. | Uma bandeirinha britânica está na minha.
    Beaucoup d'habitants ont des ancêtres indiens. | Muitos habitantes têm antepassados indianos.
    Je suis plus de trois cents îles du Pacifique. | Sou mais de trezentas ilhas do Pacífico.
    Suva est ma capitale. | Suva é a minha capital.`),
])
