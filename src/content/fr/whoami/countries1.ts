import { card, cards } from './helpers.ts'

// 🕵️ Qui suis-je ? · Países 1 (shop deck, 🧃 Básicos): the best-known countries, in very simple French.
// The slug gives the flag (en/whoami/flags.ts). Each line: the clue | its Portuguese translation.

export const COUNTRIES_1 = cards('countries-1', [
  card('brazil', 'Brésil', 'Brasil', [], `
    J'ai une très longue frontière avec la France, en Guyane. | Tenho uma fronteira bem longa com a França, na Guiana.
    Ma capitale a la forme d'un avion. | Minha capital tem a forma de um avião.
    J'ai été la seule monarchie à parler ma langue en Amérique. | Fui a única monarquia a falar a minha língua na América.
    Un petit sac de cuir et un grand chapeau : c'est mon cow-boy du Nordeste. | Uma bolsinha de couro e um chapéu grande: é o meu vaqueiro do Nordeste.
    Mon fromage devient un petit pain rond. | Meu queijo vira um pãozinho redondo.
    La moitié de l'Amérique du Sud, c'est moi. | Metade da América do Sul sou eu.
    J'ai gagné cinq Coupes du monde. | Ganhei cinco Copas do Mundo.
    L'Amazone traverse ma forêt. | O Amazonas atravessa a minha floresta.
    Mon carnaval est connu partout. | Meu carnaval é conhecido em todo lugar.
    Mon drapeau est vert et jaune. | Minha bandeira é verde e amarela.`),
  card('argentina', 'Argentine', 'Argentina', [], `
    Une danse de mes ports est devenue mondiale. | Uma dança dos meus portos virou mundial.
    Carlos Gardel chantait pour moi, mais il est peut-être né à Toulouse. | Carlos Gardel cantava para mim, mas talvez tenha nascido em Toulouse.
    On boit chez moi une herbe chaude avec une paille en métal. | Aqui se bebe uma erva quente com um canudo de metal.
    Le pape François est né dans ma capitale. | O papa Francisco nasceu na minha capital.
    Mes gauchos gardent les vaches. | Meus gaúchos cuidam das vacas.
    La Terre de Feu est tout en bas de ma carte. | A Terra do Fogo fica bem embaixo no meu mapa.
    Ma viande est célèbre. | A minha carne é famosa.
    Maradona est presque un dieu pour moi. | Maradona é quase um deus para mim.
    Messi a gagné la Coupe du monde 2022 avec moi. | Messi ganhou a Copa de 2022 comigo.
    Ma capitale est Buenos Aires. | Minha capital é Buenos Aires.`),
  card('united-states', 'États-Unis', 'Estados Unidos', ['USA', 'Etats Unis', 'Amérique'], `
    La France m'a offert une grande statue. | A França me deu uma grande estátua.
    La Louisiane m'a été vendue par Napoléon. | A Luisiana me foi vendida por Napoleão.
    J'ai un jour férié avec une dinde. | Tenho um feriado com um peru.
    On me traverse en voiture par la route 66. | Me atravessam de carro pela rota 66.
    Mes parcs ont des geysers et des ours. | Meus parques têm gêiseres e ursos.
    Le jazz est né chez moi. | O jazz nasceu aqui.
    Mes voisins sont le Canada et le Mexique. | Meus vizinhos são o Canadá e o México.
    Le président habite à la Maison-Blanche. | O presidente mora na Casa Branca.
    J'ai cinquante étoiles sur mon drapeau. | Tenho cinquenta estrelas na minha bandeira.
    Hollywood et New York sont chez moi. | Hollywood e Nova York ficam aqui.`),
  card('canada', 'Canada', 'Canadá', [], `
    Mon nom vient d'un mot autochtone qui veut dire « village ». | Meu nome vem de uma palavra indígena que quer dizer "aldeia".
    J'ai plus de lacs que tous les autres pays ensemble, dit-on. | Tenho mais lagos que todos os outros países juntos, dizem.
    Ma police monte à cheval, en veste rouge. | Minha polícia anda a cavalo, de jaqueta vermelha.
    Le basket a été inventé par quelqu'un de chez moi. | O basquete foi inventado por alguém daqui.
    Des ours blancs marchent dans le nord. | Ursos-polares andam no norte.
    Le hockey est ma passion. | O hóquei é a minha paixão.
    J'ai deux langues officielles, l'anglais et le français. | Tenho duas línguas oficiais, o inglês e o francês.
    Montréal est l'une de mes grandes villes. | Montreal é uma das minhas cidades grandes.
    Je suis le deuxième plus grand pays du monde. | Sou o segundo maior país do mundo.
    Une feuille rouge est sur mon drapeau. | Uma folha vermelha está na minha bandeira.`),
  card('mexico', 'Mexique', 'México', [], `
    Un empereur autrichien, envoyé par la France, a été fusillé chez moi. | Um imperador austríaco, enviado pela França, foi fuzilado aqui.
    Ma capitale s'enfonce un peu chaque année. | A minha capital afunda um pouco a cada ano.
    Des papillons orange passent l'hiver dans mes forêts. | Borboletas laranja passam o inverno nas minhas florestas.
    Les Aztèques et les Mayas ont vécu ici. | Os astecas e os maias viveram aqui.
    Frida Kahlo est ma peintre la plus connue. | Frida Kahlo é a minha pintora mais conhecida.
    On mange du piment même avec les fruits. | Aqui se come pimenta até com fruta.
    La tequila vient d'une de mes plantes. | A tequila vem de uma das minhas plantas.
    Mes musiciens portent de très grands chapeaux. | Meus músicos usam chapéus enormes.
    En novembre, on fête les morts. | Em novembro, festejamos os mortos.
    Les tacos sont mon plat de rue. | Os tacos são a minha comida de rua.`),
  card('japan', 'Japon', 'Japão', [], `
    J'ai fermé ma porte aux étrangers pendant deux siècles. | Fechei a porta aos estrangeiros por dois séculos.
    On fait la queue pour voir les arbres roses. | Faz-se fila para ver as árvores cor-de-rosa.
    On enlève ses chaussures avant d'entrer. | Tiram-se os sapatos antes de entrar.
    Mes trains arrivent à la seconde. | Meus trens chegam no segundo exato.
    La terre tremble souvent chez moi. | A terra treme muito aqui.
    Les samouraïs avaient de longs sabres. | Os samurais tinham espadas longas.
    Le mont Fuji est ma plus belle montagne. | O monte Fuji é a minha montanha mais bonita.
    Mario et Pokémon sont nés ici. | Mario e Pokémon nasceram aqui.
    On mange du poisson cru avec des baguettes. | Come-se peixe cru com palitinhos.
    Mon drapeau est un soleil rouge sur fond blanc. | Minha bandeira é um sol vermelho em fundo branco.`),
  card('china', 'Chine', 'China', [], `
    J'ai inventé le papier, la boussole et la poudre. | Inventei o papel, a bússola e a pólvora.
    Un seul fuseau horaire pour tout mon territoire ! | Um só fuso horário para todo o meu território!
    Une armée de soldats en terre dormait sous un champ. | Um exército de soldados de terra dormia embaixo de um campo.
    Le rouge porte chance chez moi. | O vermelho dá sorte aqui.
    J'ai une année du dragon et une année du rat. | Tenho um ano do dragão e um ano do rato.
    Confucius est mon grand philosophe. | Confúcio é o meu grande filósofo.
    J'ai plus d'un milliard d'habitants. | Tenho mais de um bilhão de habitantes.
    Le panda mange mon bambou. | O panda come o meu bambu.
    Pékin est ma capitale. | Pequim é a minha capital.
    J'ai une muraille immense. | Tenho uma muralha imensa.`),
  card('india', 'Inde', 'Índia', [], `
    Christophe Colomb croyait arriver chez moi. | Cristóvão Colombo achava que tinha chegado a mim.
    Le chiffre zéro vient de mes savants. | O número zero vem dos meus sábios.
    Pondichéry a encore des noms de rues en français. | Pondicherry ainda tem nomes de rua em francês.
    Mes films ont toujours des chansons. | Meus filmes sempre têm músicas.
    La vache est sacrée chez moi. | A vaca é sagrada aqui.
    On fête les couleurs au printemps. | Festejam-se as cores na primavera.
    Le Gange est mon fleuve saint. | O Ganges é o meu rio santo.
    Gandhi m'a libérée sans violence. | Gandhi me libertou sem violência.
    J'ai plus d'habitants que tous les autres. | Tenho mais habitantes que todos os outros.
    Le Taj Mahal est mon monument d'amour. | O Taj Mahal é o meu monumento de amor.`),
  card('france', 'France', 'França', [], `
    J'ai douze fuseaux horaires grâce à mes îles. | Tenho doze fusos horários graças às minhas ilhas.
    On compte plus de trois cents fromages chez moi. | Contam-se mais de trezentos queijos aqui.
    J'ai coupé la tête de mon roi en 1793. | Cortei a cabeça do meu rei em 1793.
    Je ressemble à un hexagone. | Pareço um hexágono.
    Le 14 juillet, je fais la fête. | No dia 14 de julho, faço festa.
    Des cyclistes font mon tour en juillet. | Ciclistas dão a volta em mim em julho.
    Mon animal est un coq. | Meu animal é um galo.
    On fait souvent la grève chez moi. | Aqui se faz greve com frequência.
    Mon drapeau est bleu, blanc et rouge, en bandes verticales. | Minha bandeira é azul, branca e vermelha, em faixas verticais.
    Tu apprends ma langue en ce moment. | Você está aprendendo a minha língua agora.`),
  card('italy', 'Italie', 'Itália', [], `
    Deux petits États se trouvent à l'intérieur de moi. | Dois pequenos países ficam dentro de mim.
    Je n'existe comme pays uni que depuis 1861. | Só existo como país unido desde 1861.
    On parle beaucoup avec les mains. | Fala-se muito com as mãos.
    Le cappuccino après midi ? Jamais ! | Cappuccino depois do meio-dia? Jamais!
    L'Etna et le Vésuve sont mes volcans. | O Etna e o Vesúvio são os meus vulcões.
    Léonard de Vinci est né chez moi. | Leonardo da Vinci nasceu aqui.
    Une tour penche depuis des siècles. | Uma torre está inclinada há séculos.
    On prend un bateau pour aller au travail à Venise. | Pega-se um barco para ir trabalhar em Veneza.
    J'ai la forme d'une botte. | Tenho a forma de uma bota.
    La pizza et les pâtes viennent d'ici. | A pizza e o macarrão vêm daqui.`),
  card('spain', 'Espagne', 'Espanha', [], `
    Mon hymne national n'a pas de paroles. | Meu hino nacional não tem letra.
    On dîne à dix heures du soir. | Janta-se às dez da noite.
    Une ville se bat avec des tomates en août. | Uma cidade luta com tomates em agosto.
    Des pèlerins marchent jusqu'à Compostelle. | Peregrinos caminham até Compostela.
    Picasso et Dalí sont nés ici. | Picasso e Dalí nasceram aqui.
    Une église de Barcelone n'est jamais finie. | Uma igreja de Barcelona nunca fica pronta.
    On mange des tapas en buvant un verre. | Comem-se tapas tomando uma bebida.
    Don Quichotte attaque mes moulins. | Dom Quixote ataca os meus moinhos.
    Le flamenco vient du sud. | O flamenco vem do sul.
    Madrid est ma capitale. | Madri é a minha capital.`),
  card('portugal', 'Portugal', 'Portugal', [], `
    Beaucoup de familles de Paris viennent de chez moi. | Muitas famílias de Paris vêm daqui.
    Je fabrique la moitié du liège du monde. | Fabrico metade da cortiça do mundo.
    J'ai mille recettes de morue. | Tenho mil receitas de bacalhau.
    Une révolution a mis des œillets dans les fusils. | Uma revolução pôs cravos nos fuzis.
    Des carreaux bleus couvrent mes murs. | Azulejos azuis cobrem as minhas paredes.
    Vasco de Gama est parti de mes ports. | Vasco da Gama partiu dos meus portos.
    Le fado est une musique triste et belle. | O fado é uma música triste e bonita.
    J'ai un seul voisin sur la terre. | Tenho um único vizinho por terra.
    Cristiano Ronaldo est né à Madère. | Cristiano Ronaldo nasceu na Madeira.
    Lisbonne est ma capitale. | Lisboa é a minha capital.`),
  card('germany', 'Allemagne', 'Alemanha', [], `
    J'ai plus de trois mille sortes de pain. | Tenho mais de três mil tipos de pão.
    Mes voisins français m'appellent d'après une ancienne tribu. | Meus vizinhos franceses me chamam pelo nome de uma antiga tribo.
    L'ours en gomme est né ici. | O ursinho de goma nasceu aqui.
    Sur certaines autoroutes, on roule sans limite. | Em algumas autoestradas, dirige-se sem limite.
    Bach et Beethoven sont mes musiciens. | Bach e Beethoven são os meus músicos.
    J'ai été coupée en deux jusqu'en 1990. | Fiquei cortada em duas até 1990.
    Une fête de la bière dure deux semaines. | Uma festa da cerveja dura duas semanas.
    Le Brésil n'oublie pas mon 7 à 1. | O Brasil não esquece o meu 7 a 1.
    BMW et Volkswagen sont à moi. | BMW e Volkswagen são minhas.
    Berlin est ma capitale. | Berlim é a minha capital.`),
  card('united-kingdom', 'Royaume-Uni', 'Reino Unido', ['Angleterre', 'Grande-Bretagne', 'UK'], `
    Je suis quatre nations dans un seul pays. | Sou quatro nações num só país.
    Un tunnel me relie à la France depuis 1994. | Um túnel me liga à França desde 1994.
    J'ai quitté l'Union européenne en 2020. | Saí da União Europeia em 2020.
    On roule à gauche. | Dirige-se do lado esquerdo.
    On parle toujours du temps qu'il fait. | Fala-se sempre do tempo que faz.
    Shakespeare a écrit ici. | Shakespeare escreveu aqui.
    Le thé de cinq heures est à moi. | O chá das cinco é meu.
    Les Beatles viennent de Liverpool. | Os Beatles são de Liverpool.
    J'ai des bus rouges à deux étages. | Tenho ônibus vermelhos de dois andares.
    Le roi Charles III habite à Londres. | O rei Charles III mora em Londres.`),
  card('australia', 'Australie', 'Austrália', [], `
    Une clôture de cinq mille kilomètres arrête mes chiens sauvages. | Uma cerca de cinco mil quilômetros segura os meus cães selvagens.
    J'ai perdu une guerre contre des oiseaux, les émeus. | Perdi uma guerra contra uns pássaros, os emus.
    Les premiers colons étaient des prisonniers. | Os primeiros colonos eram prisioneiros.
    Un grand rocher rouge est sacré, au centre. | Uma grande rocha vermelha é sagrada, no centro.
    Noël se fête à la plage. | O Natal se festeja na praia.
    La Grande Barrière de corail est ici. | A Grande Barreira de Corais fica aqui.
    Je suis un pays et presque un continent. | Sou um país e quase um continente.
    L'opéra de Sydney ressemble à des voiles. | A ópera de Sydney parece um conjunto de velas.
    Le koala dort vingt heures par jour chez moi. | O coala dorme vinte horas por dia aqui.
    Les kangourous sautent partout. | Os cangurus pulam por todo lado.`),
  card('russia', 'Russie', 'Rússia', [], `
    J'ai vendu l'Alaska pour presque rien. | Vendi o Alasca por quase nada.
    Quand il fait nuit d'un côté, il fait jour de l'autre. | Quando é noite de um lado, é dia do outro.
    Ma noblesse parlait français à table. | Minha nobreza falava francês à mesa.
    Le lac Baïkal est le plus profond du monde. | O lago Baikal é o mais profundo do mundo.
    Tolstoï a écrit Guerre et Paix. | Tolstói escreveu Guerra e Paz.
    Le ballet du Bolchoï danse pour moi. | O balé Bolshoi dança para mim.
    Mes poupées se cachent l'une dans l'autre. | Minhas bonecas se escondem uma dentro da outra.
    Un train met une semaine pour me traverser. | Um trem leva uma semana para me atravessar.
    Je suis le plus grand pays du monde. | Sou o maior país do mundo.
    Moscou est ma capitale. | Moscou é a minha capital.`),
  card('egypt', 'Égypte', 'Egito', [], `
    Un Français, Champollion, a compris mes dessins. | Um francês, Champollion, entendeu os meus desenhos.
    Paris a l'un de mes obélisques, place de la Concorde. | Paris tem um dos meus obeliscos, na praça da Concórdia.
    Un canal relie deux mers chez moi. | Um canal liga dois mares aqui.
    Les chats étaient sacrés chez moi. | Os gatos eram sagrados aqui.
    Cléopâtre a été ma reine. | Cleópatra foi minha rainha.
    Presque tout le monde vit au bord d'un fleuve. | Quase todo mundo vive na beira de um rio.
    Le Sphinx n'a plus de nez. | A Esfinge não tem mais nariz.
    On a trouvé Toutankhamon en 1922. | Encontraram Tutancâmon em 1922.
    Le Nil me donne la vie. | O Nilo me dá a vida.
    J'ai les pyramides les plus célèbres. | Tenho as pirâmides mais famosas.`),
  card('south-africa', 'Afrique du Sud', 'África do Sul', [], `
    J'ai trois capitales. | Tenho três capitais.
    Des Français protestants ont planté mes vignes. | Franceses protestantes plantaram as minhas vinhas.
    Un petit royaume, le Lesotho, est tout entier en moi. | Um pequeno reino, o Lesoto, fica inteiro dentro de mim.
    J'ai onze langues officielles et même plus. | Tenho onze línguas oficiais e até mais.
    Des pingouins vivent près du Cap. | Pinguins vivem perto da Cidade do Cabo.
    On trouve beaucoup d'or et de diamants ici. | Encontram-se muito ouro e diamantes aqui.
    Je suis très fort au rugby. | Sou muito forte no rúgbi.
    Le safari du parc Kruger est à moi. | O safári do parque Kruger é meu.
    Nelson Mandela est mon héros. | Nelson Mandela é o meu herói.
    Mon nom dit exactement où je suis. | Meu nome diz exatamente onde estou.`),
  card('chile', 'Chili', 'Chile', [], `
    Un mot épicé se prononce comme mon nom. | Uma palavra picante se pronuncia como o meu nome.
    Il n'a pas plu pendant des années dans mon nord. | Passaram-se anos sem chover no meu norte.
    Des statues géantes sont à moi, très loin dans l'océan. | Umas estátuas gigantes são minhas, bem longe no oceano.
    Je suis le roi du cuivre. | Sou o rei do cobre.
    Des mineurs ont passé 69 jours sous la terre en 2010. | Mineiros passaram 69 dias embaixo da terra em 2010.
    Pablo Neruda écrivait face à la mer. | Pablo Neruda escrevia de frente para o mar.
    Les télescopes adorent mon ciel. | Os telescópios adoram o meu céu.
    La cordillère des Andes est mon mur. | A cordilheira dos Andes é o meu muro.
    Santiago est ma capitale. | Santiago é a minha capital.
    Je suis très long et très étroit. | Sou muito comprido e muito estreito.`),
  card('peru', 'Pérou', 'Peru', [], `
    « Ce n'est pas... », dit-on en français quand on gagne peu. | "Não é...", dizem em francês quando se ganha pouco.
    J'ai plus de trois mille sortes de pommes de terre. | Tenho mais de três mil tipos de batata.
    L'ours Paddington vient de chez moi. | O urso Paddington vem daqui.
    On mange du cochon d'Inde les jours de fête. | Come-se porquinho-da-índia em dia de festa.
    Des lignes mystérieuses sont dessinées dans mon désert. | Linhas misteriosas estão desenhadas no meu deserto.
    Le lac Titicaca est à moitié à moi. | O lago Titicaca é metade meu.
    Le ceviche est mon plat national. | O ceviche é o meu prato nacional.
    Les lamas portent des sacs dans mes montagnes. | As lhamas carregam sacos nas minhas montanhas.
    Lima est ma capitale. | Lima é a minha capital.
    Le Machu Picchu est ma merveille. | Machu Picchu é a minha maravilha.`),
  card('colombia', 'Colombie', 'Colômbia', [], `
    Un navigateur a donné son nom à ma carte, mais il n'est jamais venu. | Um navegador deu nome ao meu mapa, mas nunca veio.
    J'ai des plages sur deux océans. | Tenho praias em dois oceanos.
    Ma rivière Caño Cristales a cinq couleurs. | Meu rio Caño Cristales tem cinco cores.
    La légende de l'Eldorado vient d'ici. | A lenda do Eldorado vem daqui.
    Mes émeraudes sont les plus belles du monde. | As minhas esmeraldas são as mais bonitas do mundo.
    Botero peint des gens très ronds. | Botero pinta pessoas bem redondas.
    García Márquez est né dans un de mes villages. | García Márquez nasceu num dos meus povoados.
    Mon café est doux et connu. | O meu café é suave e conhecido.
    Shakira vient de chez moi. | Shakira é daqui.
    Bogota est ma capitale. | Bogotá é a minha capital.`),
  card('greece', 'Grèce', 'Grécia', [], `
    Marseille a été fondée par des marins de chez moi. | Marselha foi fundada por marinheiros daqui.
    Dire oui ressemble à dire non : « ne ». | Dizer sim parece dizer não: "ne".
    J'ai des milliers d'îles. | Tenho milhares de ilhas.
    La démocratie est née chez moi. | A democracia nasceu aqui.
    Socrate posait trop de questions. | Sócrates fazia perguntas demais.
    Zeus habitait sur ma plus haute montagne. | Zeus morava na minha montanha mais alta.
    Les premiers Jeux olympiques étaient ici. | Os primeiros Jogos Olímpicos foram aqui.
    À Santorin, les maisons sont blanches et bleues. | Em Santorini, as casas são brancas e azuis.
    On met de la feta dans ma salade. | Põe-se queijo feta na minha salada.
    Athènes est ma capitale. | Atenas é a minha capital.`),
  card('netherlands', 'Pays-Bas', 'Países Baixos (Holanda)', ['Hollande', 'Pays Bas'], `
    Un quart de mon territoire est sous le niveau de la mer. | Um quarto do meu território fica abaixo do nível do mar.
    Mes habitants sont les plus grands du monde. | Os meus habitantes são os mais altos do mundo.
    Un oignon de fleur a coûté le prix d'une maison ici. | Um bulbo de flor já custou o preço de uma casa aqui.
    La couleur de mon équipe n'est pas sur mon drapeau. | A cor da minha seleção não está na minha bandeira.
    J'ai plus de vélos que d'habitants. | Tenho mais bicicletas que habitantes.
    Anne Frank s'est cachée chez moi. | Anne Frank se escondeu aqui.
    Van Gogh et Rembrandt sont nés ici. | Van Gogh e Rembrandt nasceram aqui.
    Mes tulipes couvrent les champs. | As minhas tulipas cobrem os campos.
    Mes moulins ont chassé l'eau. | Os meus moinhos expulsaram a água.
    Amsterdam est ma capitale. | Amsterdã é a minha capital.`),
  card('switzerland', 'Suisse', 'Suíça', [], `
    Je peux mettre toute ma population dans des abris. | Posso pôr toda a minha população em abrigos.
    Mon drapeau est carré. | A minha bandeira é quadrada.
    Je vote sur tout, plusieurs fois par an. | Eu voto sobre tudo, várias vezes por ano.
    On y dit « septante » et « nonante ». | Aqui se diz "septante" e "nonante".
    La Croix-Rouge est née chez moi. | A Cruz Vermelha nasceu aqui.
    Je ne fais jamais la guerre. | Nunca faço guerra.
    J'ai quatre langues officielles. | Tenho quatro línguas oficiais.
    Mes banques gardent bien les secrets. | Os meus bancos guardam bem os segredos.
    Mes montres et mon chocolat coûtent cher. | Os meus relógios e o meu chocolate custam caro.
    Genève et Zurich sont chez moi. | Genebra e Zurique ficam aqui.`),
  card('ireland', 'Irlande', 'Irlanda', [], `
    Un instrument de musique est mon symbole officiel. | Um instrumento musical é o meu símbolo oficial.
    Il n'y a pas de serpents chez moi. | Não há cobras aqui.
    Une maladie de la pomme de terre a fait partir un million de personnes. | Uma doença da batata fez um milhão de pessoas partirem.
    Halloween vient d'une de mes vieilles fêtes. | O Halloween vem de uma das minhas festas antigas.
    Un petit homme en vert garde un pot d'or. | Um homenzinho de verde guarda um pote de ouro.
    U2 est mon groupe de rock. | U2 é a minha banda de rock.
    Ma bière est noire. | A minha cerveja é preta.
    Le trèfle porte bonheur. | O trevo dá sorte.
    Le 17 mars, tout le monde s'habille en vert. | No dia 17 de março, todo mundo se veste de verde.
    Dublin est ma capitale. | Dublin é a minha capital.`),
  card('jamaica', 'Jamaïque', 'Jamaica', [], `
    Mon drapeau n'a ni bleu, ni blanc, ni rouge. | A minha bandeira não tem azul, nem branco, nem vermelho.
    Mon café des Montagnes bleues est très cher. | O meu café das Montanhas Azuis é caríssimo.
    J'ai eu une équipe de bobsleigh sans avoir de neige. | Tive um time de bobsled sem ter neve.
    James Bond a été inventé dans une maison de ma côte. | James Bond foi inventado numa casa do meu litoral.
    Port Royal était la ville des pirates. | Port Royal era a cidade dos piratas.
    Le rhum coule ici depuis des siècles. | O rum corre aqui há séculos.
    Les rastas ont de longues tresses. | Os rastas têm tranças compridas.
    Usain Bolt court plus vite que tout le monde. | Usain Bolt corre mais que todo mundo.
    Le reggae est ma musique. | O reggae é a minha música.
    Bob Marley est né chez moi. | Bob Marley nasceu aqui.`),
  card('cuba', 'Cuba', 'Cuba', [], `
    Un cocktail avec de la menthe vient de mes bars. | Um coquetel com hortelã vem dos meus bares.
    Hemingway a vécu chez moi vingt ans. | Hemingway morou aqui vinte anos.
    J'envoie des médecins dans le monde entier. | Mando médicos para o mundo inteiro.
    En 1962, des missiles ont fait trembler la planète. | Em 1962, uns mísseis fizeram o planeta tremer.
    Je suis la plus grande île des Caraïbes. | Sou a maior ilha do Caribe.
    La salsa et le son se dansent dans mes rues. | A salsa e o son se dançam nas minhas ruas.
    On roule encore dans des voitures américaines de 1950. | Ainda se anda em carros americanos de 1950.
    Mes cigares sont les plus célèbres. | Os meus charutos são os mais famosos.
    Fidel Castro m'a dirigée. | Fidel Castro me governou.
    La Havane est ma capitale. | Havana é a minha capital.`),
  card('south-korea', 'Corée du Sud', 'Coreia do Sul', ['Corée'], `
    On a un an de plus chez moi, selon l'ancienne façon de compter. | Aqui se tem um ano a mais, pela contagem antiga.
    Un roi a inventé notre alphabet en 1443. | Um rei inventou o nosso alfabeto em 1443.
    Mon chou est toujours piquant. | O meu repolho é sempre picante.
    Mes crèmes de beauté sont à la mode. | Os meus cremes de beleza estão na moda.
    Des étudiants dorment quatre heures avant l'examen. | Estudantes dormem quatro horas antes da prova.
    Parasite a gagné la Palme d'or et l'Oscar. | Parasita ganhou a Palma de Ouro e o Oscar.
    Des joueurs en vert ont peur d'une grande poupée. | Jogadores de verde têm medo de uma boneca enorme.
    BTS chante pour des millions de fans. | O BTS canta para milhões de fãs.
    Samsung et Hyundai sont à moi. | Samsung e Hyundai são minhas.
    Séoul est ma capitale. | Seul é a minha capital.`),
  card('turkey', 'Turquie', 'Turquia', [], `
    Les tulipes sont parties de chez moi vers l'Europe. | As tulipas saíram daqui para a Europa.
    Le vrai saint Nicolas vivait sur ma côte. | O verdadeiro São Nicolau vivia no meu litoral.
    Des bains de vapeur portent mon nom. | Uns banhos de vapor levam o meu nome.
    Je suis sur deux continents. | Fico em dois continentes.
    On lit l'avenir dans le fond de la tasse. | Lê-se o futuro no fundo da xícara.
    Des montgolfières volent au-dessus de la Cappadoce. | Balões voam sobre a Capadócia.
    Atatürk m'a rendue moderne. | Atatürk me modernizou.
    Le kebab vient de mes cuisines. | O kebab vem das minhas cozinhas.
    Mes séries passent dans le monde entier. | As minhas séries passam no mundo inteiro.
    Istanbul est ma plus grande ville. | Istambul é a minha maior cidade.`),
  card('thailand', 'Thaïlande', 'Tailândia', [], `
    Je m'appelais Siam. | Eu me chamava Sião.
    Je n'ai jamais été une colonie européenne. | Nunca fui colônia europeia.
    Le nom complet de ma capitale est le plus long du monde. | O nome completo da minha capital é o mais longo do mundo.
    En avril, on se bat avec des pistolets à eau. | Em abril, luta-se com pistolas de água.
    Des singes ont leur propre buffet, une fois par an. | Macacos têm o próprio bufê, uma vez por ano.
    Ma boxe utilise les coudes et les genoux. | O meu boxe usa cotovelos e joelhos.
    Mes temples ont des bouddhas en or. | Os meus templos têm budas de ouro.
    Le pad thaï est mon plat le plus connu. | O pad thai é o meu prato mais conhecido.
    Leonardo DiCaprio y a cherché « la plage ». | Leonardo DiCaprio procurou aqui "a praia".
    Bangkok et Phuket sont chez moi. | Bangkok e Phuket ficam aqui.`),
])
