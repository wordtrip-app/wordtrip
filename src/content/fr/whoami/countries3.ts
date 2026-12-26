import { card, cards } from './helpers.ts'

// 🕵️ Qui suis-je ? · Países 3 (shop deck, ☕ Especiais): countries seen on the news.
// Each line: the clue | its Portuguese translation.

export const COUNTRIES_3 = cards('countries-3', [
  card('iran', 'Iran', 'Irã', [], `
    Mon nouvel an tombe au premier jour du printemps. | O meu ano-novo cai no primeiro dia da primavera.
    On cueille mon safran à la main. | Colhe-se o meu açafrão à mão.
    Shéhérazade porte un nom de chez moi. | Sherazade tem um nome daqui.
    Marjane Satrapi a raconté son enfance en noir et blanc. | Marjane Satrapi contou a infância dela em preto e branco.
    Mes tapis se vendent très cher. | Os meus tapetes são vendidos por muito dinheiro.
    Je parle persan, pas arabe. | Falo persa, não árabe.
    « Femme, vie, liberté », criaient les gens en 2022. | "Mulher, vida, liberdade", gritava o povo em 2022.
    Un ayatollah est revenu de France en 1979. | Um aiatolá voltou da França em 1979.
    Je m'appelais la Perse. | Eu me chamava Pérsia.
    Téhéran est ma capitale. | Teerã é a minha capital.`),
  card('iraq', 'Irak', 'Iraque', ['Iraq'], `
    L'écriture est née chez moi, sur de l'argile. | A escrita nasceu aqui, na argila.
    La roue aussi, peut-être. | A roda também, talvez.
    Le code d'Hammurabi est au Louvre, mais il vient d'ici. | O código de Hamurabi está no Louvre, mas vem daqui.
    Des jardins suspendus étaient une merveille. | Uns jardins suspensos eram uma maravilha.
    Mon nom ne change que d'une lettre avec celui du voisin. | O meu nome muda só uma letra em relação ao do vizinho.
    Je suis entre le Tigre et l'Euphrate. | Fico entre o Tigre e o Eufrates.
    Les Kurdes vivent dans le nord. | Os curdos vivem no norte.
    Des armes jamais trouvées ont servi d'excuse en 2003. | Armas nunca encontradas serviram de desculpa em 2003.
    Saddam Hussein m'a dirigé. | Saddam Hussein me governou.
    Bagdad est ma capitale. | Bagdá é a minha capital.`),
  card('pakistan', 'Pakistan', 'Paquistão', [], `
    Mon nom a été inventé par un étudiant, avec des lettres de régions. | Meu nome foi inventado por um estudante, com letras de regiões.
    Beaucoup de ballons de foot sont cousus chez moi. | Muitas bolas de futebol são costuradas aqui.
    Mes camions sont peints comme des palais. | Os meus caminhões são pintados como palácios.
    Le K2, deuxième sommet du monde, est à ma frontière. | O K2, segundo pico do mundo, fica na minha fronteira.
    Benazir Bhutto a été la première femme à diriger un pays musulman moderne. | Benazir Bhutto foi a primeira mulher a governar um país muçulmano moderno.
    Le cricket rend tout le monde fou. | O críquete deixa todo mundo louco.
    Je me suis séparé de l'Inde en 1947. | Eu me separei da Índia em 1947.
    Une lycéenne blessée, Malala, a eu le Nobel. | Uma estudante ferida, Malala, ganhou o Nobel.
    Ben Laden s'y cachait. | Bin Laden se escondia aqui.
    Karachi est ma plus grande ville. | Karachi é a minha maior cidade.`),
  card('afghanistan', 'Afghanistan', 'Afeganistão', [], `
    On joue à cheval avec une chèvre sans tête. | Joga-se a cavalo com uma cabra sem cabeça.
    Mon lapis-lazuli a donné le bleu des peintres. | O meu lápis-lazúli deu o azul dos pintores.
    Un chien très élégant aux longs poils porte mon nom. | Um cão muito elegante de pelo longo leva o meu nome.
    On m'appelle « le cimetière des empires ». | Me chamam de "cemitério de impérios".
    Les cerfs-volants se battent dans mon ciel. | As pipas lutam no meu céu.
    Les bouddhas de Bamiyan ont été détruits en 2001. | Os budas de Bamiyan foram destruídos em 2001.
    La fille aux yeux verts a fait la une d'un magazine. | A menina de olhos verdes foi capa de uma revista.
    L'Union soviétique y est restée dix ans. | A União Soviética ficou aqui dez anos.
    Les talibans sont revenus en août 2021. | Os talibãs voltaram em agosto de 2021.
    Kaboul est ma capitale. | Cabul é a minha capital.`),
  card('nepal', 'Népal', 'Nepal', [], `
    Mon drapeau n'est pas un rectangle. | A minha bandeira não é um retângulo.
    Bouddha est né sur mes terres. | Buda nasceu nas minhas terras.
    Tintin est passé par chez moi pour aller au Tibet. | Tintim passou por aqui a caminho do Tibete.
    Un hôtel de luxe n'a que des yacks pour voisins. | Um hotel de luxo só tem iaques como vizinhos.
    On salue en joignant les mains : namasté. | Cumprimenta-se juntando as mãos: namastê.
    Mon peuple sherpa porte et guide. | O meu povo xerpa carrega e guia.
    On y trouve huit des quatorze plus hauts sommets. | Aqui ficam oito dos quatorze picos mais altos.
    Je suis coincé entre l'Inde et la Chine. | Fico espremido entre a Índia e a China.
    Katmandou est ma capitale. | Katmandu é a minha capital.
    L'Everest est chez moi. | O Everest fica aqui.`),
  card('mongolia', 'Mongolie', 'Mongólia', [], `
    J'ai plus de chevaux que d'habitants. | Tenho mais cavalos que habitantes.
    On boit du lait de jument fermenté. | Bebe-se leite de égua fermentado.
    Des chasseurs travaillent avec des aigles. | Caçadores trabalham com águias.
    Les premiers œufs de dinosaures ont été trouvés dans mon désert. | Os primeiros ovos de dinossauro foram achados no meu deserto.
    La maison se démonte en deux heures. | A casa se desmonta em duas horas.
    C'est une yourte ronde et blanche. | É uma iurta redonda e branca.
    J'ai très peu d'habitants pour un si grand territoire. | Tenho pouquíssimos habitantes para um território tão grande.
    Le désert de Gobi est au sud. | O deserto de Gobi fica no sul.
    Gengis Khan est parti de chez moi. | Gengis Khan partiu daqui.
    Oulan-Bator est ma capitale. | Ulan Bator é a minha capital.`),
  card('north-korea', 'Corée du Nord', 'Coreia do Norte', [], `
    J'ai déjà eu mon propre fuseau horaire, avec une demi-heure de différence. | Já tive meu próprio fuso horário, com meia hora de diferença.
    Un hôtel en pyramide n'a jamais ouvert. | Um hotel em pirâmide nunca abriu.
    Mon calendrier commence en 1912. | O meu calendário começa em 1912.
    Pas d'Internet pour la plupart des gens. | Nada de Internet para a maioria das pessoas.
    J'ai étonné l'Italie à la Coupe du monde de 1966. | Surpreendi a Itália na Copa de 1966.
    Mes défilés sont parfaitement réglés. | Os meus desfiles são perfeitamente ensaiados.
    On me visite seulement avec un guide officiel. | Só me visitam com um guia oficial.
    J'essaie des missiles. | Testo mísseis.
    La famille Kim me dirige depuis 1948. | A família Kim me governa desde 1948.
    Pyongyang est ma capitale. | Pyongyang é a minha capital.`),
  card('malaysia', 'Malaisie', 'Malásia', [], `
    Mon roi change tous les cinq ans. | O meu rei muda a cada cinco anos.
    La plus grande fleur du monde sent la viande pourrie. | A maior flor do mundo cheira a carne podre.
    Je suis coupée en deux par la mer. | Sou cortada em duas pelo mar.
    Le durian est interdit dans mes hôtels. | O durião é proibido nos meus hotéis.
    Un avion parti de chez moi a disparu en 2014. | Um avião que saiu daqui sumiu em 2014.
    Sandokan était un tigre de mes côtes. | Sandokan era um tigre das minhas costas.
    Des orangs-outans vivent à Bornéo. | Orangotangos vivem em Bornéu.
    272 marches colorées mènent aux grottes de Batu. | 272 degraus coloridos levam às cavernas de Batu.
    Mes tours jumelles Petronas étaient les plus hautes. | As minhas torres gêmeas Petronas eram as mais altas.
    Kuala Lumpur est ma capitale. | Kuala Lumpur é a minha capital.`),
  card('cambodia', 'Cambodge', 'Camboja', [], `
    Une rivière change de sens deux fois par an. | Um rio muda de sentido duas vezes por ano.
    Un monument est au centre de mon drapeau. | Um monumento está no centro da minha bandeira.
    J'ai été un protectorat français. | Fui um protetorado francês.
    Mes danseuses apsaras plient les doigts en arrière. | As minhas dançarinas apsaras dobram os dedos para trás.
    On mange des araignées frites. | Comem-se aranhas fritas.
    Des arbres géants mangent les temples. | Árvores gigantes engolem os templos.
    Angelina Jolie y a tourné Tomb Raider. | Angelina Jolie filmou aqui Tomb Raider.
    Les Khmers rouges ont tué un quart de la population. | O Khmer Vermelho matou um quarto da população.
    Phnom Penh est ma capitale. | Phnom Penh é a minha capital.
    Angkor Vat est chez moi. | Angkor Wat fica aqui.`),
  card('sri-lanka', 'Sri Lanka', 'Sri Lanka', [], `
    J'ai eu la première femme Premier ministre du monde. | Tive a primeira mulher primeira-ministra do mundo.
    Une dent de Bouddha est mon trésor. | Um dente de Buda é o meu tesouro.
    Des pêcheurs s'assoient sur des poteaux dans la mer. | Pescadores se sentam em estacas no mar.
    La cannelle vient de chez moi. | A canela vem daqui.
    Un palais est construit sur un rocher en forme de lion. | Um palácio foi construído numa rocha em forma de leão.
    Un train bleu passe entre les collines. | Um trem azul passa entre as colinas.
    On m'appelle « la larme de l'Inde ». | Me chamam de "a lágrima da Índia".
    Une guerre avec les Tigres tamouls a duré vingt-six ans. | Uma guerra com os Tigres Tâmeis durou vinte e seis anos.
    Je m'appelais Ceylan. | Eu me chamava Ceilão.
    Mon thé est connu partout. | O meu chá é conhecido em todo lugar.`),
  card('ethiopia', 'Éthiopie', 'Etiópia', [], `
    Mon année a treize mois. | O meu ano tem treze meses.
    Ici, la journée commence à une heure quand il est sept heures. | Aqui, o dia começa à uma hora quando são sete.
    Rimbaud, le poète, a vendu des armes chez moi. | Rimbaud, o poeta, vendeu armas aqui.
    Des églises sont taillées dans la roche à Lalibela. | Igrejas foram talhadas na rocha em Lalibela.
    Un coureur a gagné le marathon olympique pieds nus. | Um corredor ganhou a maratona olímpica descalço.
    Lucy, notre vieille ancêtre, a été trouvée ici. | Lucy, a nossa velha ancestral, foi achada aqui.
    L'Italie n'a pas réussi à me garder. | A Itália não conseguiu ficar comigo.
    Les rastas aiment mon dernier empereur. | Os rastas amam o meu último imperador.
    Le café est né dans mes montagnes. | O café nasceu nas minhas montanhas.
    Addis-Abeba est ma capitale. | Adis Abeba é a minha capital.`),
  card('ghana', 'Ghana', 'Gana', [], `
    On fabrique des cercueils en forme de poisson ou de voiture. | Fabricam-se caixões em forma de peixe ou de carro.
    Des danseurs qui portent un cercueil ont fait rire Internet. | Dançarinos carregando um caixão fizeram a Internet rir.
    Je m'appelais la Côte-de-l'Or. | Eu me chamava Costa do Ouro.
    Le prénom dépend souvent du jour de naissance. | O nome costuma depender do dia do nascimento.
    J'ai été indépendant en 1957, avant presque tous mes voisins. | Fiquei independente em 1957, antes de quase todos os vizinhos.
    Des châteaux blancs rappellent la traite des esclaves. | Castelos brancos lembram o tráfico de escravizados.
    Le tissu kente a mille couleurs. | O tecido kente tem mil cores.
    Kofi Annan a dirigé l'ONU. | Kofi Annan dirigiu a ONU.
    Je suis deuxième pour le cacao. | Sou o segundo no cacau.
    Accra est ma capitale. | Acra é a minha capital.`),
  card('senegal', 'Sénégal', 'Senegal', [], `
    Un lac de chez moi devient rose. | Um lago daqui fica cor-de-rosa.
    Mon premier président était un poète. | O meu primeiro presidente era poeta.
    La lutte est plus aimée que la boxe. | A luta é mais querida que o boxe.
    J'ai battu la France en 2002. | Ganhei da França em 2002.
    Omar Sy a un père né ici. | Omar Sy tem pai nascido aqui.
    « Teranga » veut dire hospitalité. | "Teranga" quer dizer hospitalidade.
    Le thiéboudienne mélange riz et poisson. | O thiéboudienne mistura arroz e peixe.
    Un rallye célèbre arrivait chez moi. | Um rali famoso terminava aqui.
    L'île de Gorée est à moi. | A ilha de Gorée é minha.
    Dakar est ma capitale. | Dacar é a minha capital.`),
  card('tanzania', 'Tanzanie', 'Tanzânia', [], `
    Je suis née du mariage de deux pays, en 1964. | Nasci do casamento de dois países, em 1964.
    Freddie Mercury est né sur une de mes îles. | Freddie Mercury nasceu numa das minhas ilhas.
    Jane Goodall y étudiait les chimpanzés. | Jane Goodall estudava os chimpanzés aqui.
    Un cratère est rempli d'animaux sauvages. | Uma cratera é cheia de animais selvagens.
    Mes îles sentent le clou de girofle. | As minhas ilhas cheiram a cravo.
    « Hakuna matata » est une phrase en swahili. | "Hakuna matata" é uma frase em suaíli.
    Un million et demi de gnous traversent le Serengeti. | Um milhão e meio de gnus atravessam o Serengeti.
    Zanzibar est à moi. | Zanzibar é minha.
    Le Kilimandjaro est chez moi. | O Kilimanjaro fica aqui.
    Dodoma est ma capitale. | Dodoma é a minha capital.`),
  card('madagascar', 'Madagascar', 'Madagascar', [], `
    On sort parfois les morts pour danser avec eux. | Às vezes tiram os mortos para dançar com eles.
    Mes premiers habitants sont venus d'Indonésie en bateau. | Os meus primeiros habitantes vieram da Indonésia de barco.
    Presque tous mes animaux n'existent qu'ici. | Quase todos os meus animais só existem aqui.
    La vanille de ton dessert vient sûrement de chez moi. | A baunilha da sua sobremesa deve vir daqui.
    La moitié des caméléons du monde sont à moi. | Metade dos camaleões do mundo é minha.
    J'ai été une colonie française jusqu'en 1960. | Fui colônia francesa até 1960.
    Les baobabs ont leur allée. | Os baobás têm uma avenida.
    Alex le lion et ses amis y arrivent par erreur. | Alex, o leão, e os amigos chegam aqui por engano.
    Les lémuriens sautent dans mes forêts. | Os lêmures pulam nas minhas florestas.
    Je suis une île immense à l'est de l'Afrique. | Sou uma ilha imensa a leste da África.`),
  card('angola', 'Angola', 'Angola', [], `
    Un morceau de moi est séparé du reste par un autre pays. | Um pedaço de mim fica separado do resto por outro país.
    Une reine, Njinga, s'est assise sur une servante devant le gouverneur. | Uma rainha, Njinga, sentou-se numa serva diante do governador.
    La semba est la grand-mère d'une danse brésilienne. | A semba é a avó de uma dança brasileira.
    La kizomba se danse très près. | A kizomba se dança bem colado.
    La plante welwitschia vit mille ans dans mon désert. | A planta welwitschia vive mil anos no meu deserto.
    Ma guerre civile a duré vingt-sept ans. | A minha guerra civil durou vinte e sete anos.
    Une machette est sur mon drapeau. | Um facão está na minha bandeira.
    J'ai beaucoup de pétrole et de diamants. | Tenho muito petróleo e diamantes.
    Je parle portugais en Afrique. | Falo português na África.
    Luanda est ma capitale. | Luanda é a minha capital.`),
  card('mozambique', 'Mozambique', 'Moçambique', [], `
    Une arme moderne est dessinée sur mon drapeau. | Uma arma moderna está desenhada na minha bandeira.
    Des rats aidaient à trouver les mines. | Ratos ajudavam a encontrar as minas terrestres.
    Eusébio, le footballeur, est né chez moi. | Eusébio, o jogador, nasceu aqui.
    Mon canal me sépare de Madagascar. | O meu canal me separa de Madagascar.
    Une gare a été faite par un associé d'Eiffel, dit-on. | Uma estação foi feita por um sócio de Eiffel, dizem.
    Samora Machel a été mon premier président. | Samora Machel foi o meu primeiro presidente.
    Le cyclone Idai m'a frappé en 2019. | O ciclone Idai me atingiu em 2019.
    Mia Couto écrit sur moi. | Mia Couto escreve sobre mim.
    Je parle portugais, au bord de l'océan Indien. | Falo português, à beira do oceano Índico.
    Maputo est ma capitale. | Maputo é a minha capital.`),
  card('cape-verde', 'Cap-Vert', 'Cabo Verde', ['Cap Vert'], `
    J'étais vide quand les marins sont arrivés. | Eu estava vazio quando os marinheiros chegaram.
    Il y a plus de mes enfants à l'étranger que chez moi. | Há mais filhos meus no exterior que aqui.
    Mon nom parle d'une couleur, mais je suis très sec. | Meu nome fala de uma cor, mas sou muito seco.
    Le volcan de Fogo a du vin sur ses pentes. | O vulcão do Fogo tem vinho nas encostas.
    La cachupa mélange maïs et haricots. | A cachupa mistura milho e feijão.
    Dix îles forment mon territoire. | Dez ilhas formam o meu território.
    On y parle portugais et créole. | Aqui se fala português e crioulo.
    La morna est une musique de nostalgie. | A morna é uma música de saudade.
    Cesária Évora chantait pieds nus. | Cesária Évora cantava descalça.
    Praia est ma capitale. | Praia é a minha capital.`),
  card('algeria', 'Algérie', 'Argélia', [], `
    Je suis le plus grand pays d'Afrique. | Sou o maior país da África.
    Mes peintures du Tassili ont dix mille ans. | As minhas pinturas do Tassili têm dez mil anos.
    Albert Camus est né chez moi. | Albert Camus nasceu aqui.
    Les parents de Zidane viennent de Kabylie. | Os pais de Zidane são da Cabília.
    Le raï de Khaled a fait danser la France. | O raï de Khaled fez a França dançar.
    Yves Saint Laurent a grandi à Oran. | Yves Saint Laurent cresceu em Orã.
    Le Sahara couvre presque tout. | O Saara cobre quase tudo.
    J'ai gagné mon indépendance en 1962. | Ganhei a minha independência em 1962.
    La guerre avec la France a duré huit ans. | A guerra com a França durou oito anos.
    Alger est ma capitale. | Argel é a minha capital.`),
  card('tunisia', 'Tunisie', 'Tunísia', [], `
    La maison de Luke Skywalker est chez moi, et on peut y dormir. | A casa de Luke Skywalker fica aqui, e dá para dormir nela.
    Hannibal est parti de chez moi avec ses éléphants. | Aníbal saiu daqui com os elefantes.
    Rome a détruit ma grande ville antique. | Roma destruiu a minha grande cidade antiga.
    Le jasmin est ma fleur et le nom de ma révolution. | O jasmim é a minha flor e o nome da minha revolução.
    Les printemps arabes ont commencé ici. | A Primavera Árabe começou aqui.
    Claudia Cardinale y est née. | Claudia Cardinale nasceu aqui.
    L'amphithéâtre d'El Jem ressemble au Colisée. | O anfiteatro de El Jem parece o Coliseu.
    Djerba est mon île de vacances. | Djerba é a minha ilha de férias.
    La harissa pique très fort. | A harissa arde muito.
    Tunis est ma capitale. | Túnis é a minha capital.`),
  card('jordan', 'Jordanie', 'Jordânia', [], `
    Mon désert a joué la planète Mars au cinéma. | O meu deserto fez o papel de Marte no cinema.
    Un fleuve biblique m'a donné mon nom. | Um rio bíblico me deu o nome.
    On flotte dans la mer Morte en lisant le journal. | Boia-se no mar Morto lendo jornal.
    J'accueille beaucoup de réfugiés. | Recebo muitos refugiados.
    Moïse aurait vu la Terre promise depuis mon mont Nébo. | Moisés teria visto a Terra Prometida do meu monte Nebo.
    Lawrence d'Arabie est passé au Wadi Rum. | Lawrence da Arábia passou pelo Wadi Rum.
    La reine Rania est très connue. | A rainha Rania é muito conhecida.
    Indiana Jones a galopé jusqu'à mon trésor. | Indiana Jones galopou até o meu tesouro.
    Amman est ma capitale. | Amã é a minha capital.
    Pétra, la ville rose, est chez moi. | Petra, a cidade rosa, fica aqui.`),
  card('lebanon', 'Liban', 'Líbano', [], `
    L'alphabet des Phéniciens est né chez moi. | O alfabeto dos fenícios nasceu aqui.
    Plus de mes descendants vivent au Brésil que chez moi. | Mais descendentes meus vivem no Brasil que aqui.
    Le président est toujours chrétien, le Premier ministre musulman. | O presidente é sempre cristão, o primeiro-ministro, muçulmano.
    Khalil Gibran a écrit Le Prophète. | Khalil Gibran escreveu O Profeta.
    Fairouz chante le matin à la radio. | Fairuz canta de manhã no rádio.
    Mon taboulé a plus de persil que de blé. | O meu tabule tem mais salsinha que trigo.
    Une énorme explosion a détruit mon port en 2020. | Uma explosão enorme destruiu o meu porto em 2020.
    On m'appelait « la Suisse du Moyen-Orient ». | Me chamavam de "a Suíça do Oriente Médio".
    Un cèdre vert est sur mon drapeau. | Um cedro verde está na minha bandeira.
    Beyrouth est ma capitale. | Beirute é a minha capital.`),
  card('qatar', 'Qatar', 'Catar', [], `
    Je suis petit, plat et presque entouré d'eau. | Sou pequeno, plano e quase cercado de água.
    Presque neuf de mes habitants sur dix sont étrangers. | Quase nove em cada dez habitantes meus são estrangeiros.
    Le grand magasin Printemps m'appartient. | A loja de departamentos Printemps é minha.
    Un club de foot parisien aussi. | Um clube de futebol parisiense também.
    Des robots conduisent les dromadaires de course. | Robôs montam os dromedários de corrida.
    Mon drapeau est bordeaux et blanc, avec des dents. | A minha bandeira é bordô e branca, com dentes.
    Mes voisins m'ont fermé leurs frontières en 2017. | Os vizinhos fecharam as fronteiras para mim em 2017.
    Le gaz m'a rendu très riche. | O gás me deixou muito rico.
    Messi y a enfin levé la Coupe. | Messi enfim levantou a Taça aqui.
    Doha est ma capitale. | Doha é a minha capital.`),
  card('croatia', 'Croatie', 'Croácia', [], `
    La cravate vient du nom de mes soldats. | A gravata vem do nome dos meus soldados.
    Les chiens dalmatiens portent le nom d'une de mes régions. | Os cães dálmatas têm o nome de uma das minhas regiões.
    J'ai plus de mille îles. | Tenho mais de mil ilhas.
    Un orgue joue avec les vagues de la mer. | Um órgão toca com as ondas do mar.
    Nikola Tesla est né dans un de mes villages. | Nikola Tesla nasceu num dos meus vilarejos.
    J'ai l'euro depuis 2023. | Uso o euro desde 2023.
    J'ai perdu la finale de 2018 contre la France. | Perdi a final de 2018 para a França.
    Luka Modrić est mon capitaine. | Luka Modrić é o meu capitão.
    Port-Réal, de Game of Thrones, c'est Dubrovnik. | Porto Real, de Game of Thrones, é Dubrovnik.
    Mon maillot a des carreaux rouges et blancs. | A minha camisa tem quadrados vermelhos e brancos.`),
  card('romania', 'Roumanie', 'Romênia', [], `
    Je suis une île latine dans une mer slave. | Sou uma ilha latina num mar eslavo.
    Un cimetière joyeux raconte des blagues sur les morts. | Um cemitério alegre conta piadas sobre os mortos.
    Nadia Comaneci a eu le premier dix parfait. | Nadia Comaneci tirou o primeiro dez perfeito.
    Ionesco, l'auteur de La Cantatrice chauve, est né ici. | Ionesco, autor de A Cantora Careca, nasceu aqui.
    La Dacia est fabriquée chez moi. | O Dacia é fabricado aqui.
    Brancusi a sculpté une colonne sans fin. | Brancusi esculpiu uma coluna sem fim.
    Ceausescu m'a dirigée vingt-quatre ans. | Ceausescu me governou por vinte e quatro anos.
    Le Danube finit dans mon delta. | O Danúbio termina no meu delta.
    La Transylvanie est une de mes régions. | A Transilvânia é uma das minhas regiões.
    Le comte Dracula y a son château. | O conde Drácula tem o castelo dele aqui.`),
  card('bulgaria', 'Bulgarie', 'Bulgária', [], `
    Bouger la tête de haut en bas veut dire non. | Balançar a cabeça de cima para baixo quer dizer não.
    L'alphabet cyrillique s'est développé chez moi. | O alfabeto cirílico se desenvolveu aqui.
    On offre un bracelet rouge et blanc le 1er mars. | Dá-se uma pulseira vermelha e branca em 1º de março.
    Une bactérie du yaourt porte mon nom. | Uma bactéria do iogurte leva o meu nome.
    Mon ancien roi est revenu comme Premier ministre. | O meu antigo rei voltou como primeiro-ministro.
    Une voyante aveugle, Baba Vanga, vivait ici. | Uma vidente cega, Baba Vanga, vivia aqui.
    La vallée des roses parfume les savons. | O vale das rosas perfuma os sabonetes.
    Le plus vieil or travaillé du monde vient de Varna. | O ouro trabalhado mais antigo do mundo vem de Varna.
    Stoitchkov a joué à Barcelone. | Stoichkov jogou no Barcelona.
    Sofia est ma capitale. | Sófia é a minha capital.`),
  card('serbia', 'Serbie', 'Sérvia', [], `
    Dix-huit empereurs romains sont nés sur mes terres. | Dezoito imperadores romanos nasceram nas minhas terras.
    Le mot « vampire » vient de ma langue. | A palavra "vampiro" vem da minha língua.
    Chaque famille fête son saint avec un gâteau. | Cada família festeja o seu santo com um bolo.
    Une fanfare joue à toute vitesse à Guča. | Uma banda de metais toca a toda velocidade em Guča.
    L'attentat de Sarajevo m'a mise en guerre en 1914. | O atentado de Sarajevo me pôs em guerra em 1914.
    J'étais au cœur de la Yougoslavie. | Eu era o coração da Iugoslávia.
    Le Kosovo ne veut plus être à moi. | O Kosovo não quer mais ser meu.
    Mes framboises partent dans toute l'Europe. | As minhas framboesas vão para toda a Europa.
    Novak Djokovic est mon champion. | Novak Djokovic é o meu campeão.
    Belgrade est ma capitale. | Belgrado é a minha capital.`),
  card('luxembourg', 'Luxembourg', 'Luxemburgo', [], `
    Un jardin de Paris porte mon nom. | Um jardim de Paris leva o meu nome.
    Je suis le seul grand-duché du monde. | Sou o único grão-ducado do mundo.
    Tous mes bus et mes trains sont gratuits. | Todos os meus ônibus e trens são gratuitos.
    La moitié de mes travailleurs rentrent dans un autre pays le soir. | Metade dos meus trabalhadores volta para outro país à noite.
    Beaucoup de Portugais vivent chez moi. | Muitos portugueses moram aqui.
    J'ai trois langues, dont une à moi. | Tenho três línguas, uma delas só minha.
    Schengen est un de mes villages. | Schengen é um dos meus vilarejos.
    Je suis très petit et très riche. | Sou muito pequeno e muito rico.
    Mes voisins sont la France, la Belgique et l'Allemagne. | Os meus vizinhos são a França, a Bélgica e a Alemanha.
    Ma capitale a le même nom que moi. | A minha capital tem o mesmo nome que eu.`),
  card('monaco', 'Monaco', 'Mônaco', [], `
    Mon orchestre est plus grand que mon armée. | A minha orquestra é maior que o meu exército.
    Le commandant Cousteau dirigeait mon musée de la mer. | O comandante Cousteau dirigia o meu museu do mar.
    Des moines déguisés m'ont pris en 1297. | Falsos monges me tomaram em 1297.
    Mes habitants ne paient pas d'impôt sur le revenu. | Os meus habitantes não pagam imposto de renda.
    Un habitant sur trois est millionnaire. | Um em cada três habitantes é milionário.
    Mon club joue dans le championnat de France. | O meu clube joga no campeonato francês.
    Ayrton Senna a gagné six fois dans mes rues. | Ayrton Senna ganhou seis vezes nas minhas ruas.
    Grace Kelly est devenue ma princesse. | Grace Kelly virou minha princesa.
    Le prince Albert II vit sur le Rocher. | O príncipe Albert II mora no Rochedo.
    Je tiens sur deux kilomètres carrés, près de Nice. | Caibo em dois quilômetros quadrados, perto de Nice.`),
  card('vatican-city', 'Vatican', 'Vaticano', ['Cité du Vatican'], `
    Mon distributeur de billets parle latin. | O meu caixa eletrônico fala latim.
    Personne ne naît chez moi, ou presque. | Ninguém nasce aqui, ou quase.
    J'ai une gare, mais presque aucun train. | Tenho uma estação, mas quase nenhum trem.
    Ma garde vient de Suisse et porte des rayures. | A minha guarda vem da Suíça e usa listras.
    Mussolini a signé ma naissance en 1929. | Mussolini assinou o meu nascimento em 1929.
    Une fumée blanche annonce une grande nouvelle. | Uma fumaça branca anuncia uma grande notícia.
    Michel-Ange a peint mon plafond, couché ou debout. | Michelangelo pintou o meu teto, deitado ou em pé.
    Un obélisque et des colonnes ornent ma place. | Um obelisco e colunas marcam a minha praça.
    Je suis le plus petit pays du monde. | Sou o menor país do mundo.
    Le pape habite chez moi. | O papa mora aqui.`),
])
