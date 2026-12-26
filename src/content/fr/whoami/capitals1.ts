import { card, cards } from './helpers.ts'

// 🕵️ Qui suis-je ? · Capitais 1 (shop deck, ☕ Especiais): the best-known capitals, by their French name.
// The slug is the country's and gives the flag. Each line: the clue | its Portuguese translation.

export const CAPITALS_1 = cards('capitals-1', [
  card('brazil', 'Brasília', 'Brasília', [], `
    J'ai été construite en moins de quatre ans. | Fui construída em menos de quatro anos.
    André Malraux m'a appelée « la capitale de l'espoir ». | André Malraux me chamou de "a capital da esperança".
    Vue du ciel, je ressemble à un oiseau ou à un avion. | Vista do céu, pareço um pássaro ou um avião.
    Un lac artificiel me rafraîchit. | Um lago artificial me refresca.
    Mes adresses sont pleines de lettres et de chiffres. | Os meus endereços são cheios de letras e números.
    Ma cathédrale est une couronne de béton. | A minha catedral é uma coroa de concreto.
    J'ai très peu de coins de rue. | Tenho pouquíssimas esquinas.
    Avant moi, c'était Rio de Janeiro. | Antes de mim, era o Rio de Janeiro.
    Oscar Niemeyer a dessiné mes palais. | Oscar Niemeyer desenhou os meus palácios.
    Je suis la capitale du plus grand pays d'Amérique du Sud. | Sou a capital do maior país da América do Sul.`),
  card('argentina', 'Buenos Aires', 'Buenos Aires', [], `
    On m'a surnommée « le Paris de l'Amérique du Sud ». | Me apelidaram de "a Paris da América do Sul".
    J'ai plus de librairies par habitant que presque toutes les villes. | Tenho mais livrarias por habitante que quase todas as cidades.
    Un théâtre est devenu une librairie magnifique. | Um teatro virou uma livraria magnífica.
    Mon avenue du 9 Juillet est l'une des plus larges du monde. | A minha avenida 9 de Julho é uma das mais largas do mundo.
    Le tango est né près de mon port. | O tango nasceu perto do meu porto.
    Les mères des disparus marchent sur la place de Mai. | As mães dos desaparecidos caminham na praça de Maio.
    Les maisons de La Boca ont toutes les couleurs. | As casas de La Boca têm todas as cores.
    Boca contre River divise les familles. | Boca contra River divide as famílias.
    Mon nom parle d'un air agréable. | Meu nome fala de um ar agradável.
    Je suis la capitale de l'Argentine. | Sou a capital da Argentina.`),
  card('united-states', 'Washington', 'Washington', ['Washington DC', 'Washington D.C.'], `
    Un architecte né à Paris, L'Enfant, a dessiné mes avenues. | Um arquiteto nascido em Paris, L'Enfant, desenhou as minhas avenidas.
    Je ne fais partie d'aucun État. | Não faço parte de nenhum estado.
    Aucun immeuble chez moi ne peut être très haut. | Nenhum prédio aqui pode ser muito alto.
    Des cerisiers offerts par le Japon fleurissent chez moi. | Cerejeiras dadas pelo Japão florescem aqui.
    Beaucoup de mes musées sont gratuits. | Muitos dos meus museus são gratuitos.
    Martin Luther King a dit « J'ai un rêve » chez moi. | Martin Luther King disse "Eu tenho um sonho" aqui.
    Lincoln est assis dans un grand fauteuil de pierre. | Lincoln está sentado numa grande poltrona de pedra.
    On me confond avec un État de la côte Ouest. | Me confundem com um estado da costa oeste.
    Je porte le nom d'un président. | Tenho o nome de um presidente.
    La Maison-Blanche est chez moi. | A Casa Branca fica aqui.`),
  card('canada', 'Ottawa', 'Ottawa', [], `
    La reine Victoria m'a choisie, dit-on, sur une carte. | A rainha Vitória me escolheu, dizem, num mapa.
    Mon canal devient la plus grande patinoire du monde. | O meu canal vira a maior pista de patinação do mundo.
    De l'autre côté du pont, on est au Québec. | Do outro lado da ponte, já é o Quebec.
    Une araignée géante de Louise Bourgeois garde mon musée. | Uma aranha gigante de Louise Bourgeois guarda o meu museu.
    Chaque printemps, j'ai un million de tulipes. | A cada primavera, tenho um milhão de tulipas.
    Une princesse des Pays-Bas est née chez moi pendant la guerre. | Uma princesa dos Países Baixos nasceu aqui durante a guerra.
    La queue de castor est un dessert de chez moi. | A cauda de castor é um doce daqui.
    Je parle anglais et français. | Falo inglês e francês.
    On croit souvent que c'est Toronto. | As pessoas costumam achar que é Toronto.
    Je suis la capitale du Canada. | Sou a capital do Canadá.`),
  card('mexico', 'Mexico', 'Cidade do México', ['Ville de Mexico'], `
    J'ai été bâtie sur un lac. | Fui construída sobre um lago.
    Je porte presque le même nom que mon pays. | Tenho quase o mesmo nome que o meu país.
    Un aigle qui mange un serpent a montré l'endroit où me construire. | Uma águia comendo uma cobra mostrou o lugar para me construir.
    Je m'appelais Tenochtitlan. | Eu me chamava Tenochtitlán.
    Mon altitude coupe le souffle des sportifs. | A minha altitude tira o fôlego dos esportistas.
    La maison bleue de Frida Kahlo est chez moi. | A casa azul de Frida Kahlo fica aqui.
    À Xochimilco, on fait la fête sur des bateaux fleuris. | Em Xochimilco, festeja-se em barcos floridos.
    J'ai organisé les Jeux olympiques de 1968. | Organizei os Jogos Olímpicos de 1968.
    Plus de vingt millions de personnes vivent autour de moi. | Mais de vinte milhões de pessoas vivem ao meu redor.
    Je suis la capitale du pays des tacos. | Sou a capital do país dos tacos.`),
  card('japan', 'Tokyo', 'Tóquio', [], `
    Je m'appelais Edo. | Eu me chamava Edo.
    J'ai plus d'étoiles Michelin que Paris. | Tenho mais estrelas Michelin que Paris.
    Ma tour rouge copie celle de Paris, en un peu plus haut. | A minha torre vermelha copia a de Paris, um pouco mais alta.
    Un chien fidèle, Hachiko, attend devant une gare. | Um cachorro fiel, Hachiko, espera em frente a uma estação.
    Au carrefour de Shibuya, mille personnes traversent ensemble. | No cruzamento de Shibuya, mil pessoas atravessam juntas.
    Des employés poussent les gens dans le métro. | Funcionários empurram as pessoas para dentro do metrô.
    L'empereur habite au centre, derrière des murs. | O imperador mora no centro, atrás de muros.
    J'ai eu mes Jeux olympiques avec un an de retard. | Tive as minhas Olimpíadas com um ano de atraso.
    Godzilla me détruit régulièrement. | O Godzilla me destrói com frequência.
    Je suis la capitale du Japon. | Sou a capital do Japão.`),
  card('china', 'Pékin', 'Pequim', ['Beijing'], `
    Mon autre nom, plus officiel, finit par « -jing ». | Meu outro nome, mais oficial, termina em "-jing".
    J'ai accueilli les Jeux d'été et les Jeux d'hiver. | Recebi os Jogos de verão e os de inverno.
    Mes vieilles ruelles s'appellent des hutongs. | As minhas ruelas antigas se chamam hutongs.
    On prépare un canard laqué très célèbre chez moi. | Prepara-se aqui um pato laqueado muito famoso.
    Le Temple du Ciel est rond et bleu. | O Templo do Céu é redondo e azul.
    Mon stade ressemble à un nid d'oiseau. | O meu estádio parece um ninho de pássaro.
    Un petit chien au nez plat vient de mes palais. | Um cachorrinho de focinho achatado vem dos meus palácios.
    La place Tian'anmen est immense. | A praça Tiananmen é imensa.
    La Cité interdite est au milieu de moi. | A Cidade Proibida fica no meio de mim.
    Je suis la capitale de la Chine. | Sou a capital da China.`),
  card('india', 'New Delhi', 'Nova Délhi', ['Delhi', 'Nouvelle-Delhi'], `
    Des architectes anglais m'ont dessinée au début du XXe siècle. | Arquitetos ingleses me desenharam no começo do século XX.
    J'ai un temple en forme de fleur de lotus. | Tenho um templo em forma de flor de lótus.
    La porte de l'Inde est ma grande arche. | O Portão da Índia é o meu grande arco.
    En novembre, mon air est difficile à respirer. | Em novembro, o meu ar é difícil de respirar.
    Gandhi est mort chez moi en 1948. | Gandhi morreu aqui em 1948.
    Le Fort rouge est tout près, dans ma vieille voisine. | O Forte Vermelho fica bem perto, na minha vizinha antiga.
    Les tuk-tuks jaunes et verts klaxonnent sans arrêt. | Os tuk-tuks amarelos e verdes buzinam sem parar.
    Pour voir le Taj Mahal, on part de chez moi en train. | Para ver o Taj Mahal, sai-se daqui de trem.
    Le début de mon nom veut dire « nouveau » en anglais. | O começo do meu nome quer dizer "novo" em inglês.
    Je gouverne le pays le plus peuplé du monde. | Governo o país mais populoso do mundo.`),
  card('france', 'Paris', 'Paris', [], `
    Je m'appelais Lutèce, au temps des Romains. | Eu me chamava Lutécia, no tempo dos romanos.
    Six millions de morts dorment sous mes rues. | Seis milhões de mortos dormem embaixo das minhas ruas.
    Mes vingt quartiers tournent comme un escargot. | Os meus vinte bairros giram como um caracol.
    Haussmann m'a donné de grandes avenues. | Haussmann me deu grandes avenidas.
    Sur ma devise, un bateau flotte et ne coule pas. | No meu lema, um barco flutua e não afunda.
    Les bouquinistes vendent des livres au bord de l'eau. | Os bouquinistes vendem livros na beira da água.
    J'ai accueilli les Jeux de 2024. | Recebi os Jogos de 2024.
    La Seine me coupe en deux. | O Sena me corta em duas.
    On m'appelle la Ville lumière. | Me chamam de Cidade Luz.
    La tour Eiffel est chez moi. | A Torre Eiffel fica aqui.`),
  card('italy', 'Rome', 'Roma', [], `
    Une louve a nourri mes fondateurs. | Uma loba alimentou os meus fundadores.
    Un pays entier se trouve chez moi. | Um país inteiro fica aqui dentro.
    « Tous les chemins mènent à... », et c'est moi. | "Todos os caminhos levam a...", e sou eu.
    J'ai sept collines. | Tenho sete colinas.
    On jette une pièce dans une fontaine pour revenir. | Joga-se uma moeda numa fonte para voltar.
    Des centaines de chats vivent dans mes ruines. | Centenas de gatos vivem nas minhas ruínas.
    Audrey Hepburn m'a visitée en Vespa. | Audrey Hepburn me visitou de Vespa.
    « Je ne me suis pas faite en un jour. » | "Eu não fui feita em um dia."
    Les gladiateurs mouraient au Colisée. | Os gladiadores morriam no Coliseu.
    Je suis la capitale de l'Italie. | Sou a capital da Itália.`),
  card('spain', 'Madrid', 'Madri', [], `
    Un ours et un arbre sont sur mon blason. | Um urso e uma árvore estão no meu brasão.
    Je suis la capitale la plus haute de l'Union européenne. | Sou a capital mais alta da União Europeia.
    On ne se couche jamais tôt chez moi. | Aqui nunca se dorme cedo.
    Un temple égyptien est dans l'un de mes parcs. | Um templo egípcio fica num dos meus parques.
    On mange un sandwich aux calamars sur ma grande place. | Come-se sanduíche de lula na minha praça maior.
    Le tableau Guernica est chez moi. | O quadro Guernica fica aqui.
    Kylian Mbappé est venu jouer dans mon club. | Kylian Mbappé veio jogar no meu clube.
    Au 31 décembre, on mange douze raisins à la Puerta del Sol. | No dia 31 de dezembro, comem-se doze uvas na Puerta del Sol.
    Le Prado est mon grand musée. | O Prado é o meu grande museu.
    Je suis la capitale de l'Espagne. | Sou a capital da Espanha.`),
  card('portugal', 'Lisbonne', 'Lisboa', [], `
    Ulysse m'aurait fondée, dit une légende. | Ulisses teria me fundado, diz uma lenda.
    Un tremblement de terre m'a détruite en 1755, et Voltaire en a parlé. | Um terremoto me destruiu em 1755, e Voltaire falou disso.
    Une librairie de chez moi est la plus ancienne du monde. | Uma livraria daqui é a mais antiga do mundo.
    En juin, on grille des sardines dans la rue. | Em junho, assam-se sardinhas na rua.
    Un pont rouge me fait ressembler à San Francisco. | Uma ponte vermelha me faz parecer São Francisco.
    J'ai sept collines, comme d'autres. | Tenho sete colinas, como outras.
    Le tram 28 monte dans l'Alfama. | O bonde 28 sobe pela Alfama.
    Les petits flans de Belém sont délicieux. | Os pastéis de Belém são deliciosos.
    Le Tage finit chez moi. | O Tejo termina aqui.
    Je suis la capitale du Portugal. | Sou a capital de Portugal.`),
  card('germany', 'Berlin', 'Berlim', [], `
    J'ai plus de ponts que Venise. | Tenho mais pontes que Veneza.
    Kennedy a dit qu'il était un habitant de chez moi. | Kennedy disse que era um habitante daqui.
    Des protestants français ont formé un cinquième de ma population vers 1700. | Protestantes franceses formaram um quinto da minha população por volta de 1700.
    Mes nuits de techno durent jusqu'au lundi. | As minhas noites de techno duram até segunda-feira.
    Un petit bonhomme au chapeau me dit de traverser. | Um homenzinho de chapéu me diz para atravessar.
    David Bowie a vécu chez moi. | David Bowie morou aqui.
    Une coupole de verre est sur mon Parlement. | Uma cúpula de vidro fica no meu Parlamento.
    La porte de Brandebourg est mon symbole. | O Portão de Brandemburgo é o meu símbolo.
    Un mur m'a coupée en deux pendant vingt-huit ans. | Um muro me cortou em duas por vinte e oito anos.
    Je suis la capitale de l'Allemagne. | Sou a capital da Alemanha.`),
  card('united-kingdom', 'Londres', 'Londres', [], `
    Un grand incendie est parti d'une boulangerie en 1666. | Um grande incêndio saiu de uma padaria em 1666.
    Le général de Gaulle a parlé à la radio depuis chez moi. | O general de Gaulle falou no rádio daqui.
    Des centaines de milliers de Français y travaillent. | Centenas de milhares de franceses trabalham aqui.
    Des corbeaux gardent ma vieille tour. | Corvos guardam a minha torre antiga.
    Mon métro est le plus ancien du monde. | O meu metrô é o mais antigo do mundo.
    L'heure du monde part d'un de mes quartiers, Greenwich. | A hora do mundo sai de um dos meus bairros, Greenwich.
    Sherlock Holmes habite Baker Street. | Sherlock Holmes mora na Baker Street.
    L'Eurostar arrive de Paris en deux heures et quart. | O Eurostar chega de Paris em duas horas e quinze.
    La Tamise me traverse. | O Tâmisa me atravessa.
    Big Ben sonne chez moi. | O Big Ben toca aqui.`),
  card('australia', 'Canberra', 'Camberra', [], `
    Sydney et Melbourne se disputaient, alors on m'a inventée. | Sydney e Melbourne brigavam, então me inventaram.
    Un architecte de Chicago a gagné le concours pour me dessiner. | Um arquiteto de Chicago ganhou o concurso para me desenhar.
    Mon nom veut peut-être dire « lieu de rencontre ». | Meu nome talvez queira dizer "lugar de encontro".
    Mon Parlement est caché sous une colline d'herbe. | O meu Parlamento fica escondido sob uma colina de grama.
    Les jeunes me trouvent un peu ennuyeuse. | Os jovens me acham meio sem graça.
    Des kangourous mangent dans mes jardins. | Cangurus comem nos meus jardins.
    Mon lac n'est pas naturel. | O meu lago não é natural.
    Je suis à l'intérieur des terres, pas à la plage. | Fico no interior, não na praia.
    Presque tout le monde se trompe et répond Sydney. | Quase todo mundo erra e responde Sydney.
    Je suis la capitale de l'Australie. | Sou a capital da Austrália.`),
  card('russia', 'Moscou', 'Moscou', [], `
    J'ai brûlé en 1812 pour ne rien laisser à Napoléon. | Queimei em 1812 para não deixar nada a Napoleão.
    Mes stations de métro ressemblent à des palais. | As minhas estações de metrô parecem palácios.
    J'ai sept gratte-ciel identiques, « les sept sœurs ». | Tenho sete arranha-céus iguais, "as sete irmãs".
    Le Transsibérien part de l'une de mes gares. | O Transiberiano sai de uma das minhas estações.
    Boulgakov a fait venir le diable chez moi. | Bulgákov fez o diabo vir até mim.
    Beaucoup de pays ont boycotté mes Jeux de 1980. | Muitos países boicotaram os meus Jogos de 1980.
    Lénine est exposé dans un mausolée. | Lênin está exposto num mausoléu.
    Une église a des toits comme des glaces de toutes les couleurs. | Uma igreja tem telhados como sorvetes coloridos.
    Le Kremlin est chez moi. | O Kremlin fica aqui.
    Je suis la capitale de la Russie. | Sou a capital da Rússia.`),
  card('egypt', 'Le Caire', 'Cairo', ['Caire'], `
    On m'appelle « la ville aux mille minarets ». | Me chamam de "a cidade dos mil minaretes".
    Des familles vivent dans l'un de mes cimetières. | Famílias moram num dos meus cemitérios.
    L'université Al-Azhar a plus de mille ans. | A universidade Al-Azhar tem mais de mil anos.
    Traverser la rue chez moi est un sport. | Atravessar a rua aqui é um esporte.
    On construit une nouvelle capitale pour me remplacer. | Constroem uma nova capital para me substituir.
    La place Tahrir a changé l'histoire en 2011. | A praça Tahrir mudou a história em 2011.
    Naguib Mahfouz a raconté mes ruelles. | Naguib Mahfuz contou as minhas ruelas.
    Le masque de Toutankhamon a dormi longtemps dans mon musée. | A máscara de Tutancâmon dormiu muito tempo no meu museu.
    Les pyramides de Gizeh sont à ma porte. | As pirâmides de Gizé ficam à minha porta.
    Je suis la capitale de l'Égypte. | Sou a capital do Egito.`),
  card('chile', 'Santiago', 'Santiago', ['Santiago du Chili'], `
    Un saint très visité en Espagne m'a donné mon nom. | Um santo muito visitado na Espanha me deu o nome.
    Mon palais présidentiel était une fabrique de monnaie. | O meu palácio presidencial era uma casa da moeda.
    Il a été bombardé un 11 septembre, en 1973. | Ele foi bombardeado num 11 de setembro, em 1973.
    J'ai la plus haute tour d'Amérique du Sud. | Tenho a torre mais alta da América do Sul.
    Un téléphérique monte à la colline San Cristóbal. | Um teleférico sobe a colina San Cristóbal.
    La maison de Neruda s'appelle La Chascona. | A casa de Neruda se chama La Chascona.
    On peut skier le matin et voir la mer le soir. | Dá para esquiar de manhã e ver o mar à noite.
    En hiver, la neige des montagnes me regarde. | No inverno, a neve das montanhas me observa.
    Le vin de la vallée de Maipo pousse à côté. | O vinho do vale do Maipo cresce ao lado.
    Je suis la capitale du Chili. | Sou a capital do Chile.`),
  card('peru', 'Lima', 'Lima', [], `
    Un écrivain m'a appelée « l'horrible », et j'ai gardé le surnom. | Um escritor me chamou de "a horrível", e fiquei com o apelido.
    Il ne pleut presque jamais, mais le ciel est gris. | Quase nunca chove, mas o céu é cinza.
    Pizarro m'a fondée en 1535. | Pizarro me fundou em 1535.
    J'ai certains des meilleurs restaurants du monde. | Tenho alguns dos melhores restaurantes do mundo.
    Des parapentes volent au-dessus de mes falaises. | Parapentes voam sobre as minhas falésias.
    Un parc de Miraflores est plein de chats. | Um parque de Miraflores é cheio de gatos.
    Mes catacombes sont sous un couvent. | As minhas catacumbas ficam embaixo de um convento.
    Mes balcons de bois sont très anciens. | As minhas sacadas de madeira são muito antigas.
    En portugais, je suis aussi un petit fruit vert. | Em português, também sou uma frutinha verde.
    Je suis la capitale du Pérou. | Sou a capital do Peru.`),
  card('colombia', 'Bogota', 'Bogotá', [], `
    Le dimanche, mes grandes avenues sont fermées aux voitures. | Aos domingos, as minhas avenidas ficam fechadas para os carros.
    Je suis à 2 600 mètres, « plus près des étoiles ». | Fico a 2.600 metros, "mais perto das estrelas".
    J'ai déjà eu un maire déguisé en super-héros. | Já tive um prefeito fantasiado de super-herói.
    Des mimes ont remplacé des policiers dans mes rues. | Mímicos substituíram policiais nas minhas ruas.
    Il y a quatre saisons dans la même journée. | Há quatro estações no mesmo dia.
    Le musée de l'Or brille chez moi. | O Museu do Ouro brilha aqui.
    On trempe du fromage dans le chocolat chaud. | Mergulha-se queijo no chocolate quente.
    Le sanctuaire de Monserrate me domine. | O santuário de Monserrate me domina.
    La Candelaria est mon vieux quartier. | La Candelaria é o meu bairro antigo.
    Je suis la capitale de la Colombie. | Sou a capital da Colômbia.`),
  card('greece', 'Athènes', 'Atenas', [], `
    Une déesse et un dieu se sont disputés pour moi. | Uma deusa e um deus disputaram por mim.
    Elle a offert un olivier, et elle a gagné. | Ela deu uma oliveira, e ganhou.
    Un oiseau de nuit est mon symbole. | Uma ave noturna é o meu símbolo.
    Le premier marathon moderne est arrivé chez moi. | A primeira maratona moderna terminou aqui.
    Mon métro est plein de vieux vases. | O meu metrô é cheio de vasos antigos.
    Platon y avait son école. | Platão tinha a escola dele aqui.
    Le Pirée est mon port. | O Pireu é o meu porto.
    Mes gardes ont des chaussures avec un pompon. | Os meus guardas têm sapatos com pompom.
    Le Parthénon est sur ma colline. | O Partenon fica na minha colina.
    Je suis la capitale de la Grèce. | Sou a capital da Grécia.`),
  card('netherlands', 'Amsterdam', 'Amsterdã', [], `
    Jacques Brel a chanté mes marins et mon port. | Jacques Brel cantou os meus marinheiros e o meu porto.
    Je suis posée sur des millions de poteaux de bois. | Fico apoiada em milhões de estacas de madeira.
    Mes maisons sont étroites et un peu penchées. | As minhas casas são estreitas e meio tortas.
    Des gens vivent sur des bateaux. | Pessoas moram em barcos.
    Le gouvernement n'est pas chez moi, mais à La Haye. | O governo não fica aqui, e sim em Haia.
    On repêche des milliers de vélos dans l'eau. | Pescam-se milhares de bicicletas da água.
    Mon club de foot s'appelle l'Ajax. | O meu clube de futebol se chama Ajax.
    J'ai un musée Van Gogh. | Tenho um museu Van Gogh.
    La maison d'Anne Frank est au bord d'un canal. | A casa de Anne Frank fica na beira de um canal.
    Je suis la capitale des Pays-Bas. | Sou a capital dos Países Baixos.`),
  card('switzerland', 'Berne', 'Berna', [], `
    Un duc a promis de me donner le nom du premier animal chassé. | Um duque prometeu me dar o nome do primeiro animal caçado.
    Des ours vivent dans un parc au bord de l'eau. | Ursos vivem num parque na beira da água.
    Einstein travaillait au bureau des brevets chez moi. | Einstein trabalhava no escritório de patentes aqui.
    Le Toblerone est né chez moi. | O Toblerone nasceu aqui.
    Officiellement, je suis une « ville fédérale ». | Oficialmente, sou uma "cidade federal".
    En été, on descend ma rivière à la nage après le travail. | No verão, desce-se o meu rio a nado depois do trabalho.
    J'ai six kilomètres d'arcades. | Tenho seis quilômetros de arcadas.
    Une horloge avec des figures bouge depuis des siècles. | Um relógio com figuras se mexe há séculos.
    On pense à Genève ou à Zurich, mais non. | Pensam em Genebra ou Zurique, mas não.
    Je suis la capitale de la Suisse. | Sou a capital da Suíça.`),
  card('ireland', 'Dublin', 'Dublin', [], `
    Les Vikings m'ont fondée au bord d'un « étang noir ». | Os vikings me fundaram à beira de um "lago negro".
    Ulysse, de James Joyce, se passe chez moi en un seul jour. | Ulisses, de James Joyce, se passa aqui em um só dia.
    Bram Stoker, l'auteur de Dracula, y est né. | Bram Stoker, autor de Drácula, nasceu aqui.
    Oscar Wilde est couché sur un rocher dans mon parc. | Oscar Wilde está deitado numa pedra no meu parque.
    Google et Facebook ont leurs bureaux d'Europe ici. | Google e Facebook têm os escritórios da Europa aqui.
    Une bière noire est fabriquée à St. James's Gate. | Uma cerveja preta é fabricada em St. James's Gate.
    Temple Bar est le quartier des pubs. | Temple Bar é o bairro dos pubs.
    Le livre de Kells a plus de mille ans. | O Livro de Kells tem mais de mil anos.
    Une aiguille de 120 mètres est dans ma rue principale. | Uma agulha de 120 metros fica na minha rua principal.
    Je suis la capitale de l'Irlande. | Sou a capital da Irlanda.`),
  card('cuba', 'La Havane', 'Havana', ['Havane'], `
    Une chanson très connue de Camila Cabello parle de moi. | Uma música muito conhecida de Camila Cabello fala de mim.
    Mon front de mer s'appelle le Malecón. | A minha orla se chama Malecón.
    Mes façades sont belles et abîmées. | As minhas fachadas são lindas e desgastadas.
    Un coup de canon ferme ma journée à neuf heures du soir. | Um tiro de canhão fecha o meu dia às nove da noite.
    Mon Capitole copie un peu celui des Américains. | O meu Capitólio copia um pouco o dos americanos.
    Hemingway buvait au Floridita. | Hemingway bebia no Floridita.
    Le Buena Vista Social Club chantait chez moi. | O Buena Vista Social Club cantava aqui.
    Des Cadillac roses attendent les touristes. | Cadillacs cor-de-rosa esperam os turistas.
    Un cigare porte aussi mon nom. | Um charuto também leva o meu nome.
    Je suis la capitale de Cuba. | Sou a capital de Cuba.`),
  card('south-korea', 'Séoul', 'Seul', [], `
    J'ai déjà eu les Jeux olympiques, en 1988. | Já tive os Jogos Olímpicos, em 1988.
    On a enlevé une autoroute pour retrouver une rivière. | Tiraram uma via expressa para recuperar um rio.
    Des amoureux accrochent des cadenas à ma tour. | Namorados penduram cadeados na minha torre.
    Je suis à cinquante kilomètres d'un pays fermé. | Fico a cinquenta quilômetros de um país fechado.
    On peut étudier dans un café à trois heures du matin. | Dá para estudar num café às três da manhã.
    Cinq palais royaux se cachent entre les immeubles. | Cinco palácios reais se escondem entre os prédios.
    Avec un hanbok, tu entres gratuitement au palais. | Com um hanbok, você entra de graça no palácio.
    Une chanson de 2012 s'est moquée de mon quartier chic, Gangnam. | Uma música de 2012 zombou do meu bairro chique, Gangnam.
    Mon nom ressemble au mot qui veut dire « sans personne ». | Meu nome parece a palavra que quer dizer "sozinho".
    Je suis la capitale de la Corée du Sud. | Sou a capital da Coreia do Sul.`),
  card('turkey', 'Ankara', 'Ancara', [], `
    Une laine très douce vient de mes chèvres. | Uma lã muito macia vem das minhas cabras.
    Un chat blanc aux longs poils porte mon ancien nom, Angora. | Um gato branco de pelo longo leva o meu nome antigo, Angorá.
    Je suis devenue capitale en 1923. | Virei capital em 1923.
    Un grand mausolée est sur ma colline. | Um grande mausoléu fica na minha colina.
    Atatürk y repose. | Atatürk descansa aqui.
    Le musée des Civilisations anatoliennes est mon trésor. | O museu das Civilizações da Anatólia é o meu tesouro.
    Je suis au milieu du plateau, loin de la mer. | Fico no meio do planalto, longe do mar.
    Mes hivers sont froids et secs. | Os meus invernos são frios e secos.
    Presque tout le monde répond Istanbul. | Quase todo mundo responde Istambul.
    Je suis la capitale de la Turquie. | Sou a capital da Turquia.`),
  card('thailand', 'Bangkok', 'Bangkok', [], `
    Mon nom de cérémonie a 168 lettres. | O meu nome cerimonial tem 168 letras.
    On m'a appelée « la Venise de l'Est ». | Me chamaram de "a Veneza do Leste".
    Je suis l'une des villes les plus visitées du monde. | Sou uma das cidades mais visitadas do mundo.
    Un bouddha couché mesure quarante-six mètres. | Um buda deitado mede quarenta e seis metros.
    Le roi a un temple avec un bouddha d'émeraude. | O rei tem um templo com um buda de esmeralda.
    Dans le film, trois amis se réveillent chez moi sans souvenir. | No filme, três amigos acordam aqui sem lembrar de nada.
    Les tuk-tuks sont ma façon de voyager. | Os tuk-tuks são o meu jeito de viajar.
    On fait ses courses en bateau. | Fazem-se compras de barco.
    Khao San Road est la rue des routards. | A Khao San Road é a rua dos mochileiros.
    Je suis la capitale de la Thaïlande. | Sou a capital da Tailândia.`),
  card('uruguay', 'Montevideo', 'Montevidéu', ['Montévidéo'], `
    Trois poètes français sont nés chez moi, dont Lautréamont. | Três poetas franceses nasceram aqui, entre eles Lautréamont.
    La première Coupe du monde de foot s'est jouée ici. | A primeira Copa do Mundo de futebol foi jogada aqui.
    Mon carnaval dure quarante jours. | O meu carnaval dura quarenta dias.
    On se promène avec un thermos sous le bras. | Passeia-se com uma garrafa térmica debaixo do braço.
    La rambla suit l'eau pendant vingt kilomètres. | A rambla acompanha a água por vinte quilômetros.
    Le Palacio Salvo a été la plus haute tour du continent. | O Palácio Salvo já foi a torre mais alta do continente.
    Le Mercado del Puerto sent la viande grillée. | O Mercado del Puerto cheira a carne na brasa.
    Buenos Aires est de l'autre côté du fleuve. | Buenos Aires fica do outro lado do rio.
    La moitié du pays habite chez moi. | Metade do país mora aqui.
    Je suis la capitale de l'Uruguay. | Sou a capital do Uruguai.`),
  card('austria', 'Vienne', 'Viena', [], `
    En France aussi, une ville du Rhône porte mon nom. | Na França também, uma cidade do Ródano tem o meu nome.
    Freud recevait ses malades sur un divan chez moi. | Freud recebia os pacientes num divã aqui.
    Le croissant, dit-on, est parti de mes boulangeries. | O croissant, dizem, saiu das minhas padarias.
    Une reine de France est née dans mon palais. | Uma rainha da França nasceu no meu palácio.
    J'ai une très vieille grande roue. | Tenho uma roda-gigante muito antiga.
    Des chevaux blancs dansent dans une école. | Cavalos brancos dançam numa escola.
    Klimt y a peint Le Baiser. | Klimt pintou aqui O Beijo.
    Mon escalope est panée. | O meu escalope é empanado.
    On danse la valse au bal de l'Opéra. | Dança-se valsa no baile da Ópera.
    Je suis la capitale de l'Autriche. | Sou a capital da Áustria.`),
])
