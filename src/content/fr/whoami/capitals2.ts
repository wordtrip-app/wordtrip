import { card, cards } from './helpers.ts'

// 🕵️ Qui suis-je ? · Capitais 2 (shop deck, 🎁 Premium): the hard ones.
// Each line: the clue | its Portuguese translation.

export const CAPITALS_2 = cards('capitals-2', [
  card('paraguay', 'Asuncion', 'Assunção', ['Asunción', 'Assomption'], `
    D'autres villes sont nées de moi : on m'appelle « mère des villes ». | Outras cidades nasceram de mim: me chamam de "mãe das cidades".
    Mon nom est une fête catholique du 15 août. | Meu nome é uma festa católica de 15 de agosto.
    Une fausse église des Invalides garde mes héros. | Uma cópia da igreja dos Inválidos guarda os meus heróis.
    La chaleur dépasse souvent quarante degrés. | O calor passa muito dos quarenta graus.
    Une baie est devenue ma promenade. | Uma baía virou o meu calçadão.
    Loma San Jerónimo a des escaliers colorés. | Loma San Jerónimo tem escadas coloridas.
    On boit le tereré sur tous les bancs. | Toma-se tereré em todos os bancos.
    Mon palais regarde un grand fleuve. | O meu palácio olha para um grande rio.
    L'Argentine est juste en face. | A Argentina fica bem em frente.
    Je suis la capitale du Paraguay. | Sou a capital do Paraguai.`),
  card('ecuador', 'Quito', 'Quito', [], `
    L'Unesco m'a choisie dans son tout premier groupe, en 1978. | A Unesco me escolheu no primeiríssimo grupo, em 1978.
    Une vierge avec des ailes me regarde d'en haut. | Uma Virgem com asas me olha do alto.
    Un volcan, le Pichincha, est mon voisin. | Um vulcão, o Pichincha, é meu vizinho.
    Je suis longue et étroite entre les montagnes. | Sou comprida e estreita entre as montanhas.
    Une église est couverte de feuilles d'or. | Uma igreja é coberta de folhas de ouro.
    Mes gargouilles sont des iguanes et des tortues. | As minhas gárgulas são iguanas e tartarugas.
    On respire mal à 2 850 mètres. | Custa respirar a 2.850 metros.
    On peut mettre un pied dans chaque hémisphère. | Dá para pôr um pé em cada hemisfério.
    La rue La Ronda est pleine de musique. | A rua La Ronda é cheia de música.
    Je suis la capitale de l'Équateur. | Sou a capital do Equador.`),
  card('venezuela', 'Caracas', 'Caracas', [], `
    Je suis née sous le nom de Santiago de León. | Nasci com o nome de Santiago de León.
    Des perroquets bleus et jaunes mangent sur les balcons. | Araras azuis e amarelas comem nas sacadas.
    La mer est tout près, mais une montagne la cache. | O mar fica bem perto, mas uma montanha o esconde.
    Cette montagne s'appelle l'Ávila. | Essa montanha se chama Ávila.
    J'ai deux tours jumelles de 1979. | Tenho duas torres gêmeas de 1979.
    Une tour jamais finie a été habitée par des familles. | Uma torre inacabada foi ocupada por famílias.
    Mon université est un chef-d'œuvre moderne. | A minha universidade é uma obra-prima moderna.
    La maison de Bolívar est un musée. | A casa de Bolívar é um museu.
    On mange des arepas à toute heure. | Comem-se arepas a qualquer hora.
    Je suis la capitale du Venezuela. | Sou a capital da Venezuela.`),
  card('sweden', 'Stockholm', 'Estocolmo', [], `
    Des otages ont aimé leurs voleurs chez moi, en 1973. | Reféns gostaram dos ladrões aqui, em 1973.
    Descartes y est mort, à cause du froid et des cours à cinq heures. | Descartes morreu aqui, por causa do frio e das aulas às cinco da manhã.
    Je suis construite sur quatorze îles. | Fui construída sobre quatorze ilhas.
    Un bateau de 1628 a coulé après vingt minutes. | Um navio de 1628 afundou depois de vinte minutos.
    Mon métro est une longue galerie d'art. | O meu metrô é uma longa galeria de arte.
    On peut chanter avec ABBA dans un musée. | Dá para cantar com o ABBA num museu.
    La vieille ville s'appelle Gamla Stan. | A cidade velha se chama Gamla Stan.
    Le banquet du Nobel se passe à l'hôtel de ville. | O banquete do Nobel acontece na prefeitura.
    Skansen est un musée en plein air. | Skansen é um museu ao ar livre.
    Je suis la capitale de la Suède. | Sou a capital da Suécia.`),
  card('norway', 'Oslo', 'Oslo', [], `
    Je me suis appelée Christiania pendant trois siècles. | Eu me chamei Christiania por três séculos.
    Le prix Nobel de la paix est remis chez moi. | O Nobel da Paz é entregue aqui.
    On marche sur le toit de mon Opéra. | Anda-se no telhado da minha Ópera.
    Vigeland a fait deux cents statues nues pour un parc. | Vigeland fez duzentas estátuas nuas para um parque.
    Un petit garçon de bronze est très fâché. | Um menininho de bronze está muito bravo.
    Une forêt garde des livres à lire en 2114. | Uma floresta guarda livros para ler em 2114.
    Le métro mène aux pistes de ski. | O metrô leva às pistas de esqui.
    Un tremplin blanc domine la ville. | Uma rampa branca domina a cidade.
    Le Cri a été volé dans l'un de mes musées. | O Grito foi roubado de um dos meus museus.
    Je suis la capitale de la Norvège. | Sou a capital da Noruega.`),
  card('denmark', 'Copenhague', 'Copenhague', [], `
    Un quartier, Christiania, se croit un pays libre. | Um bairro, Christiania, se acha um país livre.
    On skie sur le toit d'une usine. | Esquia-se no telhado de uma usina.
    Mon restaurant Noma sert des fourmis. | O meu restaurante Noma serve formigas.
    Le parc Tivoli a inspiré Walt Disney. | O parque Tivoli inspirou Walt Disney.
    Un pont mène directement en Suède. | Uma ponte leva direto à Suécia.
    Le philosophe Kierkegaard y marchait chaque jour. | O filósofo Kierkegaard caminhava aqui todo dia.
    Il y a plus de vélos que de voitures. | Há mais bicicletas que carros.
    Le port de Nyhavn a des maisons de toutes les couleurs. | O porto de Nyhavn tem casas de todas as cores.
    La Petite Sirène est plus petite qu'on le croit. | A Pequena Sereia é menor do que se pensa.
    Je suis la capitale du Danemark. | Sou a capital da Dinamarca.`),
  card('finland', 'Helsinki', 'Helsinque', [], `
    Une église ronde est creusée dans la roche. | Uma igreja redonda foi escavada na rocha.
    J'ai joué Moscou dans plusieurs films. | Fiz o papel de Moscou em vários filmes.
    Les Jeux olympiques de 1952 étaient chez moi. | Os Jogos Olímpicos de 1952 foram aqui.
    Une grande roue a une cabine de sauna. | Uma roda-gigante tem uma cabine de sauna.
    Suomenlinna est ma forteresse sur l'eau. | Suomenlinna é a minha fortaleza na água.
    Le ferry pour Tallinn prend deux heures. | A balsa para Tallinn leva duas horas.
    Ma bibliothèque Oodi a des imprimantes 3D. | A minha biblioteca Oodi tem impressoras 3D.
    La mer gèle devant le marché. | O mar congela em frente ao mercado.
    La cathédrale est blanche avec un dôme vert. | A catedral é branca com uma cúpula verde.
    Je suis la capitale de la Finlande. | Sou a capital da Finlândia.`),
  card('iceland', 'Reykjavik', 'Reykjavík', ['Reykjavík'], `
    Je suis la capitale la plus au nord d'un pays indépendant. | Sou a capital mais ao norte de um país independente.
    Mon nom veut dire « baie des fumées ». | Meu nome quer dizer "baía das fumaças".
    Un musée montre des pénis de baleine, de souris et d'homme. | Um museu mostra pênis de baleia, de rato e de homem.
    Mon stand de hot-dogs est une institution. | A minha barraquinha de cachorro-quente é uma instituição.
    Reagan et Gorbatchev s'y sont rencontrés. | Reagan e Gorbachev se encontraram aqui.
    Un humoriste a été maire. | Um humorista foi prefeito.
    Une église ressemble à une fusée. | Uma igreja parece um foguete.
    Les piscines chaudes sont ouvertes sous la neige. | As piscinas quentes ficam abertas na neve.
    On part de chez moi pour voir les aurores. | Sai-se daqui para ver as auroras.
    Je suis la capitale de l'Islande. | Sou a capital da Islândia.`),
  card('belgium', 'Bruxelles', 'Bruxelas', [], `
    Victor Hugo, Marx et Rodin ont vécu chez moi. | Victor Hugo, Marx e Rodin moraram aqui.
    Un petit garçon qui fait pipi a mille costumes. | Um menininho que faz xixi tem mil roupas.
    Verlaine a tiré sur Rimbaud dans un de mes hôtels. | Verlaine atirou em Rimbaud num dos meus hotéis.
    Mes murs racontent des bandes dessinées. | As minhas paredes contam histórias em quadrinhos.
    Tous mes panneaux sont écrits en deux langues. | Todas as minhas placas são escritas em duas línguas.
    L'Art nouveau de Victor Horta est ici. | O Art Nouveau de Victor Horta fica aqui.
    Des petits choux verts portent mon nom. | Umas couvezinhas verdes levam o meu nome.
    La Commission européenne travaille chez moi. | A Comissão Europeia trabalha aqui.
    L'Atomium brille au nord. | O Atomium brilha no norte.
    Je suis la capitale de la Belgique. | Sou a capital da Bélgica.`),
  card('poland', 'Varsovie', 'Varsóvia', [], `
    On m'a reconstruite avec les tableaux de Canaletto. | Me reconstruíram usando os quadros de Canaletto.
    Une sirène avec une épée est sur mon blason. | Uma sereia com espada está no meu brasão.
    Le cœur de Chopin est dans une de mes églises. | O coração de Chopin está numa das minhas igrejas.
    Mon palais de la Culture était un cadeau de Staline. | O meu Palácio da Cultura foi presente de Stálin.
    En 1944, je me suis soulevée pendant 63 jours. | Em 1944, eu me levantei por 63 dias.
    Le Pianiste, de Polanski, raconte mon ghetto. | O Pianista, de Polanski, conta o meu gueto.
    J'ai la maison la plus étroite du monde. | Tenho a casa mais estreita do mundo.
    Un faux palmier est au milieu d'un carrefour. | Uma palmeira falsa fica no meio de um cruzamento.
    La Vistule me traverse. | O Vístula me atravessa.
    Je suis la capitale de la Pologne. | Sou a capital da Polônia.`),
  card('czech-republic', 'Prague', 'Praga', [], `
    On a jeté des gens par mes fenêtres, plusieurs fois. | Jogaram pessoas pelas minhas janelas, várias vezes.
    Une horloge de 1410 montre la Mort qui sonne. | Um relógio de 1410 mostra a Morte tocando o sino.
    Un géant d'argile, le Golem, protégeait un quartier. | Um gigante de barro, o Golem, protegia um bairro.
    Une maison danse, avec des murs tordus. | Uma casa dança, com paredes tortas.
    Kafka y travaillait dans les assurances. | Kafka trabalhava com seguros aqui.
    Mozart y a présenté Don Giovanni. | Mozart apresentou aqui Don Giovanni.
    J'ai eu un « printemps » en 1968. | Tive uma "primavera" em 1968.
    Trente statues gardent le pont Charles. | Trinta estátuas guardam a ponte Carlos.
    On m'appelle « la ville aux cent clochers ». | Me chamam de "a cidade das cem torres".
    Je suis la capitale de la République tchèque. | Sou a capital da República Tcheca.`),
  card('hungary', 'Budapest', 'Budapeste', [], `
    J'étais deux villes, une sur chaque rive. | Eu era duas cidades, uma em cada margem.
    Des chaussures de fer sont posées au bord de l'eau. | Sapatos de ferro estão na beira da água.
    J'ai le premier métro du continent. | Tenho o primeiro metrô do continente.
    Eiffel a construit une de mes gares. | Eiffel construiu uma das minhas estações.
    On fait la fête dans des bars en ruine. | Faz-se festa em bares em ruínas.
    Mon Parlement a presque sept cents pièces. | O meu Parlamento tem quase setecentas salas.
    Le bastion des Pêcheurs semble sortir d'un conte. | O Bastião dos Pescadores parece saído de um conto.
    On joue aux échecs dans les bains Széchenyi. | Joga-se xadrez nos banhos Széchenyi.
    Le Danube me coupe en deux. | O Danúbio me corta em duas.
    Je suis la capitale de la Hongrie. | Sou a capital da Hungria.`),
  card('ukraine', 'Kiev', 'Kiev', ['Kyiv'], `
    Trois frères et une sœur m'ont fondée. | Três irmãos e uma irmã me fundaram.
    J'ai la station de métro la plus profonde. | Tenho a estação de metrô mais funda.
    Une statue d'acier lève une épée et un bouclier. | Uma estátua de aço levanta uma espada e um escudo.
    Moussorgski a mis ma « grande porte » en musique. | Mussorgsky pôs a minha "grande porta" em música.
    Des moines dorment dans des grottes. | Monges descansam em grutas.
    Un poulet pané au beurre porte mon nom. | Um frango empanado com manteiga leva o meu nome.
    La place Maïdan a fait partir un président. | A praça Maidan derrubou um presidente.
    Sainte-Sophie a des coupoles d'or. | Santa Sofia tem cúpulas de ouro.
    En 2022, des chars se sont arrêtés à ma porte. | Em 2022, tanques pararam à minha porta.
    Je suis la capitale de l'Ukraine. | Sou a capital da Ucrânia.`),
  card('morocco', 'Rabat', 'Rabat', [], `
    Des pirates vivaient dans la ville d'en face, Salé. | Piratas viviam na cidade em frente, Salé.
    Une tour attend sa mosquée depuis huit siècles. | Uma torre espera a mesquita dela há oito séculos.
    Des cigognes habitent dans mes ruines de Chellah. | Cegonhas moram nas minhas ruínas de Chellah.
    Le maréchal Lyautey m'a choisie en 1912. | O marechal Lyautey me escolheu em 1912.
    La kasbah des Oudayas est bleue et blanche. | A casbá dos Oudayas é azul e branca.
    Mon festival de musique s'appelle Mawazine. | O meu festival de música se chama Mawazine.
    Un nouveau théâtre de Zaha Hadid ressemble à une vague. | Um novo teatro de Zaha Hadid parece uma onda.
    Je suis au bord de l'Atlantique. | Fico à beira do Atlântico.
    Casablanca est plus grande, mais le roi est chez moi. | Casablanca é maior, mas o rei está aqui.
    Je suis la capitale du Maroc. | Sou a capital de Marrocos.`),
  card('kenya', 'Nairobi', 'Nairóbi', [], `
    Je suis née avec un chemin de fer, en 1899. | Nasci com uma ferrovia, em 1899.
    Mon nom veut dire « eau fraîche ». | Meu nome quer dizer "água fresca".
    Des lions vivent avec des immeubles derrière eux. | Leões vivem com prédios ao fundo.
    Des girafes passent la tête par la fenêtre d'un hôtel. | Girafas enfiam a cabeça pela janela de um hotel.
    Karen Blixen avait une ferme près de chez moi. | Karen Blixen tinha uma fazenda perto daqui.
    On m'appelle « Silicon Savannah ». | Me chamam de "Silicon Savannah".
    Un orphelinat s'occupe de bébés éléphants. | Um orfanato cuida de bebês elefantes.
    Kibera est l'un des plus grands bidonvilles d'Afrique. | Kibera é uma das maiores favelas da África.
    Les minibus matatus sont pleins de musique. | Os micro-ônibus matatus são cheios de música.
    Je suis la capitale du Kenya. | Sou a capital do Quênia.`),
  card('nigeria', 'Abuja', 'Abuja', [], `
    Je suis capitale seulement depuis 1991. | Sou capital só desde 1991.
    Un architecte japonais, Kenzo Tange, a dessiné mon centre. | Um arquiteto japonês, Kenzo Tange, desenhou o meu centro.
    Un énorme rocher, Aso, garde le palais. | Uma rocha enorme, Aso, guarda o palácio.
    On m'a mise au centre pour ne pas créer de jaloux. | Me puseram no centro para não dar ciúme.
    J'ai une grande mosquée et une grande église, presque face à face. | Tenho uma grande mesquita e uma grande igreja, quase frente a frente.
    Le rocher de Zuma semble avoir un visage. | A rocha de Zuma parece ter um rosto.
    Avant moi, c'était un port immense et bruyant. | Antes de mim, era um porto imenso e barulhento.
    Je suis née sur le papier, comme Brasília. | Nasci no papel, como Brasília.
    On répond presque toujours Lagos. | Quase sempre respondem Lagos.
    Je suis la capitale du Nigeria. | Sou a capital da Nigéria.`),
  card('saudi-arabia', 'Riyad', 'Riad', ['Riyadh'], `
    Mon nom veut dire « les jardins ». | Meu nome quer dizer "os jardins".
    J'ai commencé avec un fort en terre, le Masmak. | Comecei com um forte de barro, o Masmak.
    Une tour ressemble à un ouvre-bouteille. | Uma torre parece um abridor de garrafas.
    J'ai construit tout un métro d'un seul coup, six lignes. | Construí um metrô inteiro de uma vez, seis linhas.
    « Le bord du monde » est une falaise près de moi. | "A borda do mundo" é um penhasco perto de mim.
    Cristiano Ronaldo est venu jouer à Al-Nassr. | Cristiano Ronaldo veio jogar no Al-Nassr.
    Les cinémas ont rouvert en 2018. | Os cinemas reabriram em 2018.
    J'aurai l'Exposition universelle en 2030. | Terei a Exposição Universal em 2030.
    La Mecque est à neuf cents kilomètres. | Meca fica a novecentos quilômetros.
    Je suis la capitale de l'Arabie saoudite. | Sou a capital da Arábia Saudita.`),
  card('united-arab-emirates', 'Abou Dabi', 'Abu Dhabi', ['Abu Dhabi', 'Abou Dhabi'], `
    Mon nom veut dire « père de la gazelle ». | Meu nome quer dizer "pai da gazela".
    J'ai un hôpital réservé aux faucons. | Tenho um hospital só para falcões.
    On pêchait des perles avant le pétrole. | Pescavam-se pérolas antes do petróleo.
    Jean Nouvel a fait une coupole qui laisse passer la lumière. | Jean Nouvel fez uma cúpula que deixa passar a luz.
    Garfield a envoyé Nermal chez moi dans les dessins. | Garfield mandava o Nermal para cá nos quadrinhos.
    La Sorbonne a une école chez moi. | A Sorbonne tem uma escola aqui.
    La saison de Formule 1 finit sur l'île de Yas. | A temporada da Fórmula 1 termina na ilha de Yas.
    Ma grande mosquée est toute blanche. | A minha grande mesquita é toda branca.
    Dubaï est plus connue que moi. | Dubai é mais conhecida que eu.
    Je suis la capitale des Émirats. | Sou a capital dos Emirados.`),
  card('vietnam', 'Hanoï', 'Hanói', ['Hanoi'], `
    Un train passe entre les maisons, tout près des tables. | Um trem passa entre as casas, coladinho nas mesas.
    Mon Opéra est une petite copie de celui de Paris. | A minha Ópera é uma pequena cópia da de Paris.
    Une tortue a repris une épée dans un lac. | Uma tartaruga pegou de volta uma espada num lago.
    On met un œuf battu dans le café. | Põe-se ovo batido no café.
    Mon université vieille de mille ans honore Confucius. | A minha universidade de mil anos homenageia Confúcio.
    Des marionnettes dansent sur l'eau. | Marionetes dançam na água.
    Chaque rue du vieux quartier vendait un seul produit. | Cada rua do bairro antigo vendia um só produto.
    Hô Chi Minh dort dans un mausolée. | Ho Chi Minh descansa num mausoléu.
    La baie d'Along est à deux heures. | A baía de Ha Long fica a duas horas.
    Je suis la capitale du Viêt Nam. | Sou a capital do Vietnã.`),
  card('indonesia', 'Jakarta', 'Jacarta', ['Djakarta'], `
    Je m'enfonce dans la mer un peu plus chaque année. | Afundo no mar um pouco mais a cada ano.
    Les Hollandais m'appelaient Batavia. | Os holandeses me chamavam de Batávia.
    On prépare ma retraite : une autre ville est en construction. | Preparam a minha aposentadoria: outra cidade está em construção.
    Mes embouteillages sont parmi les pires. | Os meus engarrafamentos estão entre os piores.
    Barack Obama a été écolier chez moi. | Barack Obama foi aluno de uma escola daqui.
    La plus grande mosquée d'Asie du Sud-Est est ici. | A maior mesquita do Sudeste Asiático fica aqui.
    Une cathédrale est juste en face d'elle. | Uma catedral fica bem em frente a ela.
    Mon monument porte une flamme en or. | O meu monumento tem uma chama de ouro.
    Je suis sur l'île de Java. | Fico na ilha de Java.
    Je suis la capitale de l'Indonésie. | Sou a capital da Indonésia.`),
  card('philippines', 'Manille', 'Manila', [], `
    Les cigares et les enveloppes jaunes portent mon nom en anglais. | Charutos e envelopes amarelos levam o meu nome em inglês.
    Ali et Frazier s'y sont battus en 1975. | Ali e Frazier lutaram aqui em 1975.
    La vieille ville, Intramuros, a des murs espagnols. | A cidade velha, Intramuros, tem muralhas espanholas.
    J'ai le plus ancien quartier chinois du monde. | Tenho o bairro chinês mais antigo do mundo.
    Un jeu de cartes porte aussi mon nom en France. | Um jogo de cartas também leva o meu nome na França.
    Des galions partaient de chez moi pour Acapulco. | Galeões saíam daqui para Acapulco.
    Je suis l'une des villes les plus serrées de la planète. | Sou uma das cidades mais apertadas do planeta.
    Le coucher de soleil sur ma baie est célèbre. | O pôr do sol na minha baía é famoso.
    Les jeepneys klaxonnent partout. | Os jeepneys buzinam por toda parte.
    Je suis la capitale des Philippines. | Sou a capital das Filipinas.`),
  card('new-zealand', 'Wellington', 'Wellington', [], `
    Je porte le nom du vainqueur de Waterloo. | Tenho o nome do vencedor de Waterloo.
    Je suis la capitale la plus au sud du monde. | Sou a capital mais ao sul do mundo.
    C'est la ville la plus venteuse, dit-on. | É a cidade com mais vento, dizem.
    Un petit funiculaire rouge monte au jardin botanique. | Um funicular vermelho sobe ao jardim botânico.
    Les Orques et Gollum ont été fabriqués dans mes ateliers. | Os Orcs e o Gollum foram feitos nas minhas oficinas.
    Mon Parlement a la forme d'une ruche. | O meu Parlamento tem a forma de uma colmeia.
    Te Papa est mon grand musée gratuit. | Te Papa é o meu grande museu gratuito.
    Un tremblement de terre peut arriver à tout moment. | Um terremoto pode chegar a qualquer momento.
    Auckland est plus grande que moi. | Auckland é maior que eu.
    Je suis la capitale de la Nouvelle-Zélande. | Sou a capital da Nova Zelândia.`),
  card('iran', 'Téhéran', 'Teerã', [], `
    Roosevelt, Churchill et Staline s'y sont vus en 1943. | Roosevelt, Churchill e Stálin se viram aqui em 1943.
    On skie à une heure du centre. | Esquia-se a uma hora do centro.
    Des diplomates américains y sont restés 444 jours. | Diplomatas americanos ficaram aqui 444 dias.
    Le film Argo raconte cette histoire. | O filme Argo conta essa história.
    Les joyaux des chahs sont dans une banque. | As joias dos xás ficam num banco.
    Persepolis, de Marjane Satrapi, commence chez moi. | Persépolis, de Marjane Satrapi, começa aqui.
    Le mont Damavand se voit par temps clair. | O monte Damavand aparece quando o céu está limpo.
    La tour Azadi est en marbre blanc. | A torre Azadi é de mármore branco.
    Mon grand bazar a dix kilomètres d'allées. | O meu grande bazar tem dez quilômetros de corredores.
    Je suis la capitale de l'Iran. | Sou a capital do Irã.`),
  card('nepal', 'Katmandou', 'Katmandu', [], `
    Une petite fille y est adorée comme une déesse. | Uma menininha é adorada aqui como deusa.
    Les hippies arrivaient chez moi en bus. | Os hippies chegavam aqui de ônibus.
    Bob Seger et Cat Stevens m'ont chantée. | Bob Seger e Cat Stevens cantaram sobre mim.
    Un grand séisme m'a blessée en 2015. | Um grande terremoto me feriu em 2015.
    Des singes habitent un temple sur la colline. | Macacos moram num templo na colina.
    Deux yeux peints regardent depuis le stupa. | Dois olhos pintados observam do alto da estupa.
    On brûle les morts au bord de la Bagmati. | Queimam-se os mortos na beira do Bagmati.
    Thamel vend des chaussures de montagne. | Thamel vende botas de montanha.
    On passe par moi avant l'Everest. | Passa-se por mim antes do Everest.
    Je suis la capitale du Népal. | Sou a capital do Nepal.`),
  card('ethiopia', 'Addis-Abeba', 'Adis Abeba', ['Addis Abeba'], `
    Mon nom veut dire « nouvelle fleur ». | Meu nome quer dizer "nova flor".
    Lucy, vieille de trois millions d'années, dort dans mon musée. | Lucy, de três milhões de anos, descansa no meu museu.
    L'Union africaine a son siège chez moi. | A União Africana tem a sede aqui.
    Un train français partait de Djibouti pour venir chez moi. | Um trem francês saía de Djibuti para vir até mim.
    Je suis à plus de 2 300 mètres. | Fico a mais de 2.300 metros.
    Le Mercato est un marché immense. | O Mercato é um mercado imenso.
    On fait griller le café devant l'invité. | Torra-se o café na frente do convidado.
    Haïlé Sélassié y repose dans une cathédrale. | Haile Selassie descansa aqui numa catedral.
    On mange l'injera avec les doigts. | Come-se injera com os dedos.
    Je suis la capitale de l'Éthiopie. | Sou a capital da Etiópia.`),
  card('angola', 'Luanda', 'Luanda', [], `
    J'ai été la ville la plus chère du monde pour les étrangers. | Já fui a cidade mais cara do mundo para estrangeiros.
    Les Portugais m'ont fondée en 1576. | Os portugueses me fundaram em 1576.
    Mon île est une longue bande de sable avec des restaurants. | A minha ilha é uma longa faixa de areia com restaurantes.
    Un musée de l'esclavage regarde l'océan. | Um museu da escravidão olha para o oceano.
    Un mausolée pointu ressemble à une fusée. | Um mausoléu pontudo parece um foguete.
    Le kuduro fait danser mes quartiers. | O kuduro faz os meus bairros dançarem.
    La telenovela brésilienne est un rendez-vous. | A novela brasileira é um compromisso.
    Je parle portugais. | Falo português.
    Ma baie a de nouvelles tours de verre. | A minha baía tem novas torres de vidro.
    Je suis la capitale de l'Angola. | Sou a capital de Angola.`),
  card('qatar', 'Doha', 'Doha', [], `
    Un musée a la forme d'une rose des sables. | Um museu tem a forma de uma rosa do deserto.
    La chaîne Al Jazeera parle depuis chez moi. | O canal Al Jazeera fala daqui.
    Un ours jaune géant attend à l'aéroport. | Um urso amarelo gigante espera no aeroporto.
    J'ai peint une route en bleu contre la chaleur. | Pintei uma rua de azul contra o calor.
    Le musée d'Art islamique est de Pei, comme la pyramide du Louvre. | O museu de Arte Islâmica é de Pei, como a pirâmide do Louvre.
    Le souk Waqif vend des faucons. | O souk Waqif vende falcões.
    Des stades étaient climatisés en plein air. | Estádios tinham ar-condicionado a céu aberto.
    Mbappé a marqué trois buts tout près, et il a perdu. | Mbappé fez três gols aqui perto, e perdeu.
    J'ai eu ma Coupe du monde en 2022. | Tive a minha Copa em 2022.
    Je suis la capitale du Qatar. | Sou a capital do Catar.`),
  card('jamaica', 'Kingston', 'Kingston', [], `
    Je suis née après un tremblement de terre qui a noyé ma voisine. | Nasci depois de um terremoto que afundou a minha vizinha.
    Mon nom veut dire « ville du roi ». | Meu nome quer dizer "cidade do rei".
    Une ville canadienne s'appelle comme moi. | Uma cidade canadense se chama como eu.
    Trenchtown a été chantée dans No Woman, No Cry. | Trenchtown foi cantada em No Woman, No Cry.
    Tuff Gong est un studio de musique. | Tuff Gong é um estúdio de música.
    Devon House a les meilleures glaces. | Devon House tem os melhores sorvetes.
    J'ai un très grand port naturel. | Tenho um enorme porto natural.
    Les Montagnes bleues sont derrière moi. | As Montanhas Azuis ficam atrás de mim.
    La maison de Bob Marley est un musée. | A casa de Bob Marley é um museu.
    Je suis la capitale de la Jamaïque. | Sou a capital da Jamaica.`),
  card('costa-rica', 'San José', 'San José', ['San Jose'], `
    Je porte le nom du père de Jésus. | Tenho o nome do pai de Jesus.
    Une ville de Californie s'appelle presque comme moi. | Uma cidade da Califórnia se chama quase como eu.
    Mon Théâtre national a été payé par le café. | O meu Teatro Nacional foi pago pelo café.
    J'ai eu l'électricité dans les rues très tôt, en 1884. | Tive luz elétrica nas ruas bem cedo, em 1884.
    On donne les adresses avec « deux cents mètres au nord de l'église ». | Dão-se os endereços com "duzentos metros ao norte da igreja".
    Le musée du Jade est l'un de mes trésors. | O museu do Jade é um dos meus tesouros.
    Une ancienne caserne est devenue un musée. | Um antigo quartel virou museu.
    Les touristes repartent vite vers les plages et les volcans. | Os turistas logo partem para as praias e os vulcões.
    Le gallo pinto se mange au marché central. | O gallo pinto se come no mercado central.
    Je suis la capitale du Costa Rica. | Sou a capital da Costa Rica.`),
  card('romania', 'Bucarest', 'Bucareste', [], `
    J'ai mon propre arc de triomphe, et on m'appelait « le petit Paris ». | Tenho meu próprio arco do triunfo, e me chamavam de "a pequena Paris".
    Une église entière a été déplacée sur des rails. | Uma igreja inteira foi deslocada sobre trilhos.
    Michael Jackson a salué le nom d'une autre ville depuis mon balcon. | Michael Jackson saudou o nome de outra cidade da minha sacada.
    Un dictateur s'est enfui en hélicoptère en 1989. | Um ditador fugiu de helicóptero em 1989.
    Mon Parlement est le bâtiment le plus lourd du monde. | O meu Parlamento é o prédio mais pesado do mundo.
    Un lac de la ville est devenu un parc sauvage. | Um lago da cidade virou um parque selvagem.
    Lipscani est ma vieille rue des marchands. | Lipscani é a minha antiga rua dos comerciantes.
    Vlad l'Empaleur y avait une cour. | Vlad, o Empalador, tinha uma corte aqui.
    On me confond avec la capitale de la Hongrie. | Me confundem com a capital da Hungria.
    Je suis la capitale de la Roumanie. | Sou a capital da Romênia.`),
])
