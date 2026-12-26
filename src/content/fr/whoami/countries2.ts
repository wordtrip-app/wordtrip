import { card, cards } from './helpers.ts'

// 🕵️ Qui suis-je ? · Países 2 (shop deck, 🥨 Do dia a dia): countries of every continent.
// Each line: the clue | its Portuguese translation.

export const COUNTRIES_2 = cards('countries-2', [
  card('new-zealand', 'Nouvelle-Zélande', 'Nova Zelândia', ['Nouvelle Zélande'], `
    J'ai donné le vote aux femmes avant tout le monde, en 1893. | Dei o voto às mulheres antes de todo mundo, em 1893.
    Mon nom vient d'une région des Pays-Bas. | Meu nome vem de uma região dos Países Baixos.
    Un oiseau qui ne vole pas est mon symbole. | Um pássaro que não voa é o meu símbolo.
    J'ai cinq moutons pour chaque habitant. | Tenho cinco ovelhas para cada habitante.
    Le saut à l'élastique y est devenu un vrai commerce. | O bungee jump virou um negócio de verdade aqui.
    Les Maoris étaient là les premiers. | Os maoris chegaram primeiro.
    On a tourné Le Seigneur des anneaux chez moi. | Filmaram O Senhor dos Anéis aqui.
    Mon équipe de rugby est tout en noir. | O meu time de rúgbi é todo de preto.
    Elle danse le haka avant le match. | Ela dança o haka antes do jogo.
    Je suis deux grandes îles près de l'Australie. | Sou duas grandes ilhas perto da Austrália.`),
  card('uruguay', 'Uruguay', 'Uruguai', [], `
    J'ai été le premier à vendre du cannabis légalement dans tout le pays. | Fui o primeiro a vender maconha legalmente no país inteiro.
    Chaque écolier a reçu un petit ordinateur. | Cada aluno recebeu um computadorzinho.
    L'avion des survivants des Andes venait de chez moi. | O avião dos sobreviventes dos Andes era daqui.
    J'ai gagné la toute première Coupe du monde. | Ganhei a primeiríssima Copa do Mundo.
    José Mujica vivait dans une petite ferme. | José Mujica morava numa chacrinha.
    Luis Suárez a mordu un joueur. | Luis Suárez mordeu um jogador.
    J'ai fait pleurer le Maracanã en 1950. | Fiz o Maracanã chorar em 1950.
    Punta del Este est ma plage chic. | Punta del Este é a minha praia chique.
    Je suis petit, entre deux géants. | Sou pequeno, entre dois gigantes.
    Montevideo est ma capitale. | Montevidéu é a minha capital.`),
  card('paraguay', 'Paraguay', 'Paraguai', [], `
    Mon drapeau a deux faces différentes. | A minha bandeira tem dois lados diferentes.
    Les jésuites ont construit des villages chez moi. | Os jesuítas construíram aldeias aqui.
    J'ai perdu une guerre terrible contre trois voisins. | Perdi uma guerra terrível contra três vizinhos.
    Presque tout le monde parle aussi guarani. | Quase todo mundo também fala guarani.
    On boit le maté froid, avec de la glace. | Bebe-se o mate frio, com gelo.
    Une harpe joue ma musique. | Uma harpa toca a minha música.
    Je n'ai pas de mer. | Não tenho mar.
    Je partage un barrage géant avec le Brésil. | Divido uma barragem gigante com o Brasil.
    Beaucoup de Brésiliens viennent acheter chez moi. | Muitos brasileiros vêm comprar aqui.
    Asuncion est ma capitale. | Assunção é a minha capital.`),
  card('bolivia', 'Bolivie', 'Bolívia', [], `
    J'ai une marine, mais pas de mer. | Tenho uma marinha, mas não tenho mar.
    L'horloge de mon Parlement tourne à l'envers. | O relógio do meu Parlamento anda ao contrário.
    L'argent de Potosí a rendu l'Espagne riche. | A prata de Potosí enriqueceu a Espanha.
    Che Guevara est mort chez moi. | Che Guevara morreu aqui.
    Des femmes en jupe font du catch. | Mulheres de saia fazem luta livre.
    Elles portent un petit chapeau rond. | Elas usam um chapeuzinho redondo.
    On prend le téléphérique pour aller au travail. | Pega-se o teleférico para ir trabalhar.
    Mon désert de sel est un miroir. | O meu deserto de sal é um espelho.
    Simón Bolívar m'a donné son nom. | Simón Bolívar me deu o nome.
    La Paz touche presque le ciel. | La Paz quase toca o céu.`),
  card('venezuela', 'Venezuela', 'Venezuela', [], `
    Mon nom veut dire « petite Venise ». | Meu nome quer dizer "pequena Veneza".
    J'ai la plus haute chute d'eau du monde. | Tenho a cachoeira mais alta do mundo.
    Des éclairs tombent presque chaque nuit sur un lac. | Raios caem quase toda noite sobre um lago.
    J'ai eu plus de Miss Univers que mes voisins. | Tive mais Miss Universo que os vizinhos.
    L'essence y coûtait moins cher que l'eau. | A gasolina custava menos que a água.
    Simón Bolívar est né chez moi. | Simón Bolívar nasceu aqui.
    Des millions de gens ont quitté le pays. | Milhões de pessoas saíram do país.
    Je suis assis sur une mer de pétrole. | Estou sentado sobre um mar de petróleo.
    Hugo Chávez parlait des heures à la télé. | Hugo Chávez falava horas na TV.
    Caracas est ma capitale. | Caracas é a minha capital.`),
  card('ecuador', 'Équateur', 'Equador', [], `
    Un savant français, La Condamine, est venu mesurer la Terre chez moi. | Um sábio francês, La Condamine, veio medir a Terra aqui.
    Le chapeau « panama » est fabriqué ici. | O chapéu "panamá" é fabricado aqui.
    J'utilise le dollar américain. | Uso o dólar americano.
    Mes roses partent dans le monde entier. | As minhas rosas vão para o mundo inteiro.
    J'exporte plus de bananes que tous les autres. | Exporto mais bananas que todos os outros.
    Le sommet du Chimborazo est le point le plus loin du centre de la Terre. | O pico do Chimborazo é o ponto mais distante do centro da Terra.
    Darwin a étudié mes tortues. | Darwin estudou as minhas tartarugas.
    Les Galápagos sont à moi. | As Galápagos são minhas.
    Quito est ma capitale. | Quito é a minha capital.
    Je porte le nom d'une ligne imaginaire. | Tenho o nome de uma linha imaginária.`),
  card('sweden', 'Suède', 'Suécia', [], `
    Un général français, Bernadotte, est devenu mon roi. | Um general francês, Bernadotte, virou meu rei.
    Une nuit de 1967, tout le monde a changé de côté de la route. | Numa noite de 1967, todo mundo mudou de lado na estrada.
    On prend une pause café sacrée, la fika. | Faz-se uma pausa sagrada para o café, a fika.
    Fifi Brindacier est née chez moi. | Píppi Meialonga nasceu aqui.
    Un hôtel est entièrement en glace. | Um hotel é todo de gelo.
    Greta Thunberg a commencé devant mon Parlement. | Greta Thunberg começou em frente ao meu Parlamento.
    Le prix Nobel est remis ici, en décembre. | O prêmio Nobel é entregue aqui, em dezembro.
    ABBA a gagné l'Eurovision en 1974. | O ABBA ganhou o Eurovision em 1974.
    Tes meubles en kit viennent de chez moi. | Os seus móveis para montar vêm daqui.
    Stockholm est ma capitale. | Estocolmo é a minha capital.`),
  card('norway', 'Norvège', 'Noruega', [], `
    J'offre un sapin de Noël à Londres chaque année. | Dou um pinheiro de Natal a Londres todo ano.
    Le saumon des sushis, c'était mon idée. | O salmão do sushi foi ideia minha.
    Mon pétrole paie les retraites. | O meu petróleo paga as aposentadorias.
    Un pingouin de zoo est général dans ma garde. | Um pinguim de zoológico é general na minha guarda.
    Presque toutes mes voitures neuves sont électriques. | Quase todos os meus carros novos são elétricos.
    Je gagne plus de médailles d'hiver que tous. | Ganho mais medalhas de inverno que todos.
    Munch a peint Le Cri. | Munch pintou O Grito.
    En été, le soleil ne se couche pas au nord. | No verão, o sol não se põe no norte.
    Mes fjords sont magnifiques. | Os meus fiordes são magníficos.
    Oslo est ma capitale. | Oslo é a minha capital.`),
  card('denmark', 'Danemark', 'Dinamarca', [], `
    J'ai le plus vieux drapeau du monde. | Tenho a bandeira mais antiga do mundo.
    Le Groenland dépend de moi. | A Groenlândia depende de mim.
    Hamlet était l'un de mes princes. | Hamlet era um dos meus príncipes.
    Le bonheur des soirées à la bougie s'appelle hygge. | A felicidade das noites à luz de velas se chama hygge.
    Les Vikings sont partis de mes côtes. | Os vikings partiram do meu litoral.
    Le vélo est roi, même sous la neige. | A bicicleta é rainha, mesmo na neve.
    Andersen a écrit ses contes chez moi. | Andersen escreveu os contos dele aqui.
    Une petite sirène est assise sur un rocher. | Uma pequena sereia está sentada numa pedra.
    Le Lego a été inventé ici. | O Lego foi inventado aqui.
    Copenhague est ma capitale. | Copenhague é a minha capital.`),
  card('finland', 'Finlande', 'Finlândia', [], `
    On y organise un concours où on porte sa femme en courant. | Organizam aqui uma corrida carregando a esposa.
    Chaque bébé reçoit une boîte qui sert de lit. | Cada bebê recebe uma caixa que serve de cama.
    Mon école est souvent citée en exemple. | A minha escola é muito citada como exemplo.
    Les Moumines, gentils trolls blancs, sont à moi. | Os Moomins, trolls brancos e simpáticos, são meus.
    Je suis premier au classement du bonheur. | Sou o primeiro no ranking da felicidade.
    Ma langue ne ressemble pas à celle de mes voisins. | A minha língua não se parece com a dos vizinhos.
    Les vieux téléphones Nokia étaient à moi. | Os velhos celulares Nokia eram meus.
    Le Père Noël habite en Laponie. | O Papai Noel mora na Lapônia.
    J'ai presque un sauna par famille. | Tenho quase uma sauna por família.
    Helsinki est ma capitale. | Helsinque é a minha capital.`),
  card('iceland', 'Islande', 'Islândia', [], `
    Il n'y a pas de noms de famille comme les nôtres. | Não há sobrenomes como os nossos.
    Je n'ai pas d'armée. | Não tenho exército.
    Une route a changé de place pour ne pas gêner les elfes. | Uma estrada mudou de lugar para não incomodar os elfos.
    Mes supporters frappent dans leurs mains tous ensemble. | Os meus torcedores batem palmas todos juntos.
    Un de mes volcans a bloqué les avions d'Europe en 2010. | Um dos meus vulcões parou os aviões da Europa em 2010.
    Björk chante ici. | Björk canta aqui.
    Mes maisons sont chauffées par la terre. | As minhas casas são aquecidas pela terra.
    On se baigne dans un lagon bleu et chaud. | Toma-se banho numa lagoa azul e quente.
    Mon nom dit « terre de glace ». | Meu nome diz "terra do gelo".
    Reykjavik est ma capitale. | Reykjavík é a minha capital.`),
  card('belgium', 'Belgique', 'Bélgica', [], `
    J'ai passé 541 jours sans gouvernement. | Passei 541 dias sem governo.
    Le saxophone a été inventé par l'un de mes habitants. | O saxofone foi inventado por um dos meus habitantes.
    On y parle français, néerlandais et allemand. | Aqui se fala francês, holandês e alemão.
    Les Schtroumpfs sont nés chez moi. | Os Smurfs nasceram aqui.
    On dit que les frites sont à moi, pas aux Français. | Dizem que a batata frita é minha, e não dos franceses.
    Jacques Brel et Stromae y sont nés. | Jacques Brel e Stromae nasceram aqui.
    J'ai des centaines de sortes de bières. | Tenho centenas de tipos de cerveja.
    Napoléon a perdu à Waterloo. | Napoleão perdeu em Waterloo.
    Tintin et son chien viennent de chez moi. | Tintim e o cachorro dele são daqui.
    Bruxelles est ma capitale. | Bruxelas é a minha capital.`),
  card('austria', 'Autriche', 'Áustria', [], `
    On me confond avec un pays plein de kangourous. | Me confundem com um país cheio de cangurus.
    La boisson énergétique au taureau vient de chez moi. | O energético do touro vem daqui.
    Schwarzenegger y a grandi. | Schwarzenegger cresceu aqui.
    La Mélodie du bonheur se passe à Salzbourg. | A Noviça Rebelde se passa em Salzburgo.
    Mon empire couvrait la moitié de l'Europe centrale. | O meu império cobria metade da Europa Central.
    Sissi était mon impératrice. | Sissi era a minha imperatriz.
    Freud y a inventé la psychanalyse. | Freud inventou aqui a psicanálise.
    Je suis un paradis pour le ski. | Sou um paraíso para o esqui.
    Mozart est né chez moi. | Mozart nasceu aqui.
    Vienne est ma capitale. | Viena é a minha capital.`),
  card('poland', 'Pologne', 'Polônia', [], `
    J'ai disparu de la carte pendant 123 ans. | Sumi do mapa por 123 anos.
    Le compositeur Chopin avait un père français et une mère de chez moi. | O compositor Chopin tinha pai francês e mãe daqui.
    Un ours soldat portait des obus. | Um urso soldado carregava munição.
    Une mine de sel a une église sous la terre. | Uma mina de sal tem uma igreja embaixo da terra.
    Marie Curie y est née. | Marie Curie nasceu aqui.
    Mon syndicat Solidarité a changé l'Europe. | O meu sindicato Solidariedade mudou a Europa.
    La Seconde Guerre mondiale a commencé chez moi. | A Segunda Guerra Mundial começou aqui.
    Mes raviolis s'appellent pierogi. | Os meus pasteizinhos se chamam pierogi.
    Jean-Paul II était l'un de mes enfants. | João Paulo II era um dos meus filhos.
    Varsovie est ma capitale. | Varsóvia é a minha capital.`),
  card('morocco', 'Maroc', 'Marrocos', [], `
    J'ai la plus vieille université du monde, dit-on. | Tenho a universidade mais antiga do mundo, dizem.
    Des chèvres montent dans mes arbres. | Cabras sobem nas minhas árvores.
    J'étais en demi-finale de la Coupe du monde 2022. | Fui semifinalista da Copa de 2022.
    Mon huile d'argan est bonne pour les cheveux. | O meu óleo de argan é bom para o cabelo.
    On verse le thé à la menthe de très haut. | Serve-se o chá de hortelã bem do alto.
    Quatorze kilomètres me séparent de l'Espagne. | Quatorze quilômetros me separam da Espanha.
    Un film célèbre s'appelle Casablanca. | Um filme famoso se chama Casablanca.
    Mes babouches et mes tapis remplissent les souks. | As minhas babuchas e os meus tapetes enchem os souks.
    Marrakech est ma ville rouge. | Marrakech é a minha cidade vermelha.
    Rabat est ma capitale. | Rabat é a minha capital.`),
  card('kenya', 'Kenya', 'Quênia', [], `
    Une princesse est devenue reine d'Angleterre pendant son voyage ici. | Uma princesa virou rainha da Inglaterra durante uma viagem aqui.
    Mon drapeau montre un bouclier et des lances. | A minha bandeira mostra um escudo e lanças.
    On paie tout par téléphone depuis 2007. | Paga-se tudo pelo telefone desde 2007.
    Wangari Maathai a planté des millions d'arbres. | Wangari Maathai plantou milhões de árvores.
    Out of Africa a été tourné ici. | Entre Dois Amores foi filmado aqui.
    La Grande vallée du Rift me traverse. | O Grande Vale do Rift me atravessa.
    Les Massaïs sautent très haut. | Os massais pulam muito alto.
    Mes coureurs gagnent tous les marathons. | Os meus corredores ganham todas as maratonas.
    Safari est un mot de chez moi. | Safári é uma palavra daqui.
    Nairobi est ma capitale. | Nairóbi é a minha capital.`),
  card('nigeria', 'Nigeria', 'Nigéria', ['Nigéria'], `
    J'ai plus de cinq cents langues. | Tenho mais de quinhentas línguas.
    Un mail d'un faux prince de chez moi est une vieille blague. | Um e-mail de um falso príncipe daqui é uma piada antiga.
    J'ai beaucoup de jumeaux. | Tenho muitos gêmeos.
    Mes films sont appelés Nollywood. | Os meus filmes são chamados de Nollywood.
    Fela Kuti a inventé l'afrobeat. | Fela Kuti inventou o afrobeat.
    Chimamanda Ngozi Adichie écrit sur moi. | Chimamanda Ngozi Adichie escreve sobre mim.
    Beaucoup d'esclaves de Bahia venaient de mes terres. | Muitos escravizados da Bahia vinham das minhas terras.
    Un pays voisin a presque le même nom que moi. | Um país vizinho tem quase o mesmo nome que eu.
    Je suis le plus peuplé d'Afrique. | Sou o mais populoso da África.
    Lagos est ma plus grande ville. | Lagos é a minha maior cidade.`),
  card('israel', 'Israël', 'Israel', [], `
    J'ai fait renaître une langue ancienne. | Fiz renascer uma língua antiga.
    Mon samedi commence le vendredi soir. | O meu sábado começa na sexta à noite.
    Filles et garçons font leur service militaire. | Moças e rapazes fazem o serviço militar.
    Les tomates cerises me doivent beaucoup. | Os tomates-cereja me devem muito.
    On flotte sans nager dans une de mes mers. | Boia-se sem nadar num dos meus mares.
    J'existe comme État depuis 1948. | Existo como Estado desde 1948.
    On y vit dans des kibboutz. | Aqui se vive em kibutz.
    On met un petit papier entre les pierres d'un mur. | Põe-se um papelzinho entre as pedras de um muro.
    Une étoile à six branches est sur mon drapeau. | Uma estrela de seis pontas está na minha bandeira.
    Jérusalem et Tel-Aviv sont mes villes. | Jerusalém e Tel Aviv são as minhas cidades.`),
  card('saudi-arabia', 'Arabie saoudite', 'Arábia Saudita', ['Arabie'], `
    Mon pays porte le nom d'une famille. | O meu país tem o nome de uma família.
    Je n'ai aucune rivière. | Não tenho nenhum rio.
    Mon drapeau n'est jamais mis en berne. | A minha bandeira nunca fica a meio mastro.
    Les femmes conduisent seulement depuis 2018. | As mulheres dirigem só desde 2018.
    Je veux construire une ville en ligne droite. | Quero construir uma cidade em linha reta.
    Des footballeurs célèbres sont venus pour l'argent. | Jogadores famosos vieram pelo dinheiro.
    Mon roi est l'un des plus riches. | O meu rei é um dos mais ricos.
    J'ai du pétrole et du sable. | Tenho petróleo e areia.
    Des millions de musulmans viennent chaque année. | Milhões de muçulmanos vêm todo ano.
    La Mecque est chez moi. | Meca fica aqui.`),
  card('united-arab-emirates', 'Émirats arabes unis', 'Emirados Árabes Unidos', ['Émirats', 'EAU'], `
    Ma police a des Ferrari et des Lamborghini. | A minha polícia tem Ferraris e Lamborghinis.
    Neuf habitants sur dix viennent d'ailleurs. | Nove em cada dez habitantes vêm de fora.
    On skie dans un centre commercial. | Esquia-se dentro de um shopping.
    J'ai déjà eu un ministère du Bonheur. | Já tive um ministério da Felicidade.
    Une île a la forme d'un palmier. | Uma ilha tem a forma de uma palmeira.
    Le Louvre a un bâtiment chez moi. | O Louvre tem um prédio aqui.
    Je suis sept petits États ensemble. | Sou sete pequenos Estados juntos.
    Il y a cinquante ans, c'était surtout le désert. | Há cinquenta anos, era quase só deserto.
    J'ai la plus haute tour du monde. | Tenho a torre mais alta do mundo.
    Dubaï est ma ville la plus connue. | Dubai é a minha cidade mais conhecida.`),
  card('vietnam', 'Viêt Nam', 'Vietnã', ['Vietnam'], `
    On écrit ma langue avec l'alphabet latin. | Escreve-se a minha língua com o alfabeto latino.
    La plus grande grotte du monde est chez moi. | A maior caverna do mundo fica aqui.
    J'ai gardé la baguette des Français dans mon bánh mì. | Guardei a baguete dos franceses no meu bánh mì.
    On met du lait concentré dans le café. | Põe-se leite condensado no café.
    Les Français m'ont quitté après Diên Biên Phu. | Os franceses me deixaram depois de Dien Bien Phu.
    La moitié de mes habitants s'appelle Nguyên. | Quase metade dos meus habitantes se chama Nguyen.
    Des millions de scooters remplissent les rues. | Milhões de motos enchem as ruas.
    Le pho est une soupe de nouilles. | O pho é uma sopa de macarrão.
    Les États-Unis ont perdu une guerre ici. | Os Estados Unidos perderam uma guerra aqui.
    Hanoï est ma capitale. | Hanói é a minha capital.`),
  card('indonesia', 'Indonésie', 'Indonésia', [], `
    J'ai plus de dix-sept mille îles. | Tenho mais de dezessete mil ilhas.
    Un lézard de trois mètres vit chez moi. | Um lagarto de três metros vive aqui.
    Mon drapeau est comme celui de Monaco. | A minha bandeira é como a de Mônaco.
    Un café très cher passe par le ventre d'une civette. | Um café caríssimo passa pela barriga de uma civeta.
    Le temple de Borobudur a des centaines de bouddhas. | O templo de Borobudur tem centenas de budas.
    J'ai plus de musulmans que tous les autres. | Tenho mais muçulmanos que todos os outros.
    Le Krakatoa a fait un bruit énorme en 1883. | O Krakatoa fez um barulho enorme em 1883.
    Je change de capitale en ce moment. | Estou mudando de capital agora.
    Le nasi goreng est mon riz frit. | O nasi goreng é o meu arroz frito.
    Bali est mon île la plus célèbre. | Bali é a minha ilha mais famosa.`),
  card('philippines', 'Philippines', 'Filipinas', [], `
    Je porte le nom d'un roi d'Espagne. | Tenho o nome de um rei da Espanha.
    Noël commence en septembre. | O Natal começa em setembro.
    On chante au karaoké partout. | Canta-se karaokê em todo lugar.
    Une dame avait des milliers de chaussures. | Uma senhora tinha milhares de sapatos.
    Magellan est mort chez moi. | Fernão de Magalhães morreu aqui.
    Des collines rondes semblent en chocolat. | Umas colinas redondas parecem de chocolate.
    Mes marins et mes infirmières travaillent partout. | Os meus marinheiros e enfermeiras trabalham em todo lugar.
    Les jeepneys sont mes bus décorés. | Os jeepneys são os meus ônibus enfeitados.
    Je suis le grand pays catholique d'Asie. | Sou o grande país católico da Ásia.
    Manille est ma capitale. | Manila é a minha capital.`),
  card('singapore', 'Singapour', 'Singapura', [], `
    Le chewing-gum est interdit à la vente. | É proibido vender chiclete.
    Mon nom veut dire « ville du lion ». | Meu nome quer dizer "cidade do leão".
    J'ai une cascade dans mon aéroport. | Tenho uma cachoeira no meu aeroporto.
    Un stand de rue a reçu une étoile Michelin. | Uma barraca de rua ganhou uma estrela Michelin.
    Jeter un papier par terre coûte très cher. | Jogar um papel no chão custa muito caro.
    La Formule 1 roule la nuit chez moi. | A Fórmula 1 corre à noite aqui.
    J'ai quatre langues officielles. | Tenho quatro línguas oficiais.
    Une piscine est posée sur trois tours. | Uma piscina fica em cima de três torres.
    Des arbres géants de métal s'allument le soir. | Árvores gigantes de metal acendem à noite.
    Je suis une ville et un pays en même temps. | Sou uma cidade e um país ao mesmo tempo.`),
  card('dominican-republic', 'République dominicaine', 'República Dominicana', ['Saint-Domingue'], `
    Une bible ouverte est sur mon drapeau. | Uma Bíblia aberta está na minha bandeira.
    La première cathédrale d'Amérique est ici. | A primeira catedral da América fica aqui.
    Je partage une île avec un pays francophone. | Divido uma ilha com um país de língua francesa.
    Les sœurs Mirabal ont dit non à un dictateur. | As irmãs Mirabal disseram não a um ditador.
    Mes joueurs de baseball partent aux États-Unis. | Os meus jogadores de beisebol vão para os Estados Unidos.
    Des baleines viennent en hiver à Samaná. | Baleias vêm no inverno a Samaná.
    La bachata est née chez moi. | A bachata nasceu aqui.
    Le merengue est ma danse rapide. | O merengue é a minha dança rápida.
    On vient pour les hôtels tout compris. | As pessoas vêm pelos resorts com tudo incluído.
    Punta Cana est ma plage la plus connue. | Punta Cana é a minha praia mais conhecida.`),
  card('costa-rica', 'Costa Rica', 'Costa Rica', [], `
    J'ai supprimé mon armée en 1948. | Acabei com o meu exército em 1948.
    Je vis presque sans pétrole pour mon électricité. | Vivo quase sem petróleo para a minha eletricidade.
    Un film de dinosaures se passe près de mes côtes. | Um filme de dinossauros se passa perto do meu litoral.
    On me trouve entre deux océans. | Me encontram entre dois oceanos.
    Mes habitants s'appellent les « Ticos ». | Os meus habitantes se chamam "ticos".
    Des tortues viennent pondre à Tortuguero. | Tartarugas vêm botar ovos em Tortuguero.
    J'ai des paresseux dans les arbres. | Tenho bichos-preguiça nas árvores.
    « Pura vida ! », dit-on pour tout. | "Pura vida!", dizem para tudo.
    Mon nom parle d'une côte et de richesse. | Meu nome fala de uma costa e de riqueza.
    San José est ma capitale. | San José é a minha capital.`),
  card('panama', 'Panama', 'Panamá', [], `
    Chez moi, le soleil se lève sur le Pacifique. | Aqui, o sol nasce no Pacífico.
    Un chapeau porte mon nom, mais il vient d'ailleurs. | Um chapéu leva o meu nome, mas vem de outro lugar.
    Les Français ont commencé, les Américains ont fini. | Os franceses começaram, os americanos terminaram.
    J'appartenais à la Colombie jusqu'en 1903. | Eu pertencia à Colômbia até 1903.
    Des « papiers » secrets de 2016 ont fait scandale. | Uns "papéis" secretos de 2016 deram escândalo.
    Les femmes gunas cousent de beaux tissus. | As mulheres gunas costuram belos tecidos.
    Une route s'arrête dans la jungle du Darién. | Uma estrada termina na selva do Darién.
    Je relie deux Amériques. | Ligo duas Américas.
    Ma capitale a le même nom que moi. | A minha capital tem o mesmo nome que eu.
    Des bateaux énormes traversent mon canal. | Navios enormes atravessam o meu canal.`),
  card('ukraine', 'Ukraine', 'Ucrânia', [], `
    Une de mes princesses, Anne, a été reine de France. | Uma das minhas princesas, Ana, foi rainha da França.
    On décore les œufs avec beaucoup de patience. | Decoram-se os ovos com muita paciência.
    Le bortsch est ma soupe rouge. | O borscht é a minha sopa vermelha.
    J'ai eu une révolution orange. | Tive uma revolução laranja.
    Mon président était acteur comique. | O meu presidente era ator de comédia.
    Tchernobyl est chez moi. | Chernobyl fica aqui.
    On m'appelle le grenier à blé de l'Europe. | Me chamam de celeiro da Europa.
    La Russie m'a attaquée en février 2022. | A Rússia me atacou em fevereiro de 2022.
    Mon drapeau est un ciel bleu sur un champ jaune. | A minha bandeira é um céu azul sobre um campo amarelo.
    Kiev est ma capitale. | Kiev é a minha capital.`),
  card('czech-republic', 'République tchèque', 'República Tcheca', ['Tchéquie'], `
    Le mot « robot » a été inventé chez moi. | A palavra "robô" foi inventada aqui.
    Je bois plus de bière que tous les autres. | Bebo mais cerveja que todos os outros.
    Un président écrivait des pièces de théâtre. | Um presidente escrevia peças de teatro.
    Milan Kundera a fini par écrire en français. | Milan Kundera acabou escrevendo em francês.
    J'ai divorcé de la Slovaquie sans bagarre. | Eu me divorciei da Eslováquia sem briga.
    La révolution de 1989 était « de velours ». | A revolução de 1989 foi "de veludo".
    Les Škoda sont fabriquées ici. | Os Škoda são fabricados aqui.
    Kafka a rêvé d'un insecte. | Kafka sonhou com um inseto.
    La petite taupe fait rire les enfants. | A toupeirinha faz as crianças rirem.
    Prague est ma capitale. | Praga é a minha capital.`),
  card('hungary', 'Hongrie', 'Hungria', [], `
    Ma langue est une cousine du finnois. | A minha língua é prima do finlandês.
    Un professeur de chez moi a inventé un cube de couleurs. | Um professor daqui inventou um cubo colorido.
    Le stylo à bille vient de László Bíró. | A caneta esferográfica vem de László Bíró.
    En 1954, mon équipe de foot était la meilleure, mais elle a perdu. | Em 1954, a minha seleção era a melhor, mas perdeu.
    Le père de Nicolas Sarkozy venait de chez moi. | O pai de Nicolas Sarkozy era daqui.
    On joue aux échecs dans l'eau chaude. | Joga-se xadrez na água quente.
    Liszt a écrit des rapsodies. | Liszt escreveu rapsódias.
    Mon paprika est rouge et doux. | A minha páprica é vermelha e suave.
    Le goulash est mon plat. | O goulash é o meu prato.
    Budapest est ma capitale. | Budapeste é a minha capital.`),
])
