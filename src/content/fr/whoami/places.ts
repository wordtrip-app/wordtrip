import { card, cards } from './helpers.ts'

// 🕵️ Qui suis-je ? · Lugares do mundo francófono: France, Belgium, Switzerland, Luxembourg, Monaco,
// Quebec, the islands and Africa. Ids are stable.

export const PLACES = cards('places', [
  card('eiffel-tower', 'Tour Eiffel', 'Torre Eiffel', ['Dame de fer'], `
    Des artistes ont écrit une lettre furieuse contre moi avant ma naissance.
    Maupassant mangeait chez moi pour ne pas me voir.
    Je devais disparaître après vingt ans, mais la radio m'a sauvée.
    En été, je grandis de quelques centimètres.
    On me repeint à la main tous les sept ans environ.
    J'ai été construite pour l'Exposition de 1889.
    La nuit, je brille cinq minutes chaque heure.
    J'ai trois étages et beaucoup trop de touristes.
    On me vend en porte-clés sur tous les trottoirs.
    Je suis la dame de métal de Paris, haute de 330 mètres.`),
  card('mont-saint-michel', 'Mont-Saint-Michel', 'Monte Saint-Michel', ['Mont Saint Michel', 'Le Mont'], `
    Un archange a dû toucher le crâne d'un évêque pour qu'on me construise.
    J'ai été une prison après la Révolution.
    Une omelette très chère est ma spécialité.
    Les Anglais n'ont jamais réussi à me prendre.
    Mes voisins, des moutons, mangent de l'herbe salée.
    Autour de moi, les sables mouvants sont dangereux.
    Les Bretons disent que je devrais être à eux.
    Une abbaye est posée à mon sommet.
    La marée arrive, dit-on, à la vitesse d'un cheval au galop.
    Je suis une petite île de Normandie, selon l'heure.`),
  card('versailles', 'Château de Versailles', 'Palácio de Versalhes', ['Versailles'], `
    J'étais d'abord un simple pavillon de chasse.
    Une galerie de 357 miroirs est ma pièce la plus connue.
    Le traité de 1919 a été signé chez moi.
    On raconte que mes couloirs sentaient très mauvais.
    Une reine jouait à la fermière dans mon jardin.
    Le Nôtre a dessiné mes jardins au millimètre.
    En octobre 1789, des femmes de Paris sont venues chercher la famille royale.
    Mes fontaines dansent en musique l'été.
    Toute la cour vivait chez moi pour être surveillée.
    Louis XIV, le Roi-Soleil, m'a voulu immense.`),
  card('louvre', 'Louvre', 'Louvre', ['Musée du Louvre', 'Le Louvre'], `
    J'ai d'abord été une forteresse contre les Vikings et les Anglais.
    En 1911, un ouvrier italien est sorti de chez moi avec un trésor sous sa blouse.
    Il faudrait des mois pour tout voir, trente secondes par objet.
    J'ai un petit frère à Abou Dabi.
    Beyoncé et Jay-Z ont tourné un clip dans mes salles.
    Une femme sans bras m'attend dans une galerie.
    Avant, des rois habitaient chez moi.
    Une pyramide de verre est mon entrée.
    Tout le monde court voir la même petite femme qui sourit.
    Je suis le musée le plus visité du monde.`),
  card('notre-dame', 'Notre-Dame de Paris', 'Notre-Dame de Paris', ['Notre-Dame', 'Notre Dame'], `
    Je suis le point zéro des routes de France.
    Ma charpente s'appelait « la forêt ».
    Au XIXe siècle, un roman m'a sauvée de la ruine.
    Napoléon s'est couronné tout seul chez moi.
    Mes gargouilles crachent l'eau de pluie.
    Quasimodo sonnait mes cloches.
    Je suis sur l'île de la Cité.
    En avril 2019, le monde entier a pleuré devant sa télé.
    Ma flèche est tombée, puis elle est revenue.
    J'ai rouvert mes portes en décembre 2024.`),
  card('sacre-coeur', 'Sacré-Cœur', 'Basílica de Sacré-Cœur', ['Sacré Coeur', 'Basilique du Sacré-Cœur'], `
    Ma pierre devient plus blanche quand il pleut.
    La Commune de Paris a commencé tout près de moi.
    Beaucoup de Parisiens m'ont trouvée laide.
    Amélie joue à un jeu de piste sur mes marches.
    Un petit funiculaire évite de monter 222 marches.
    Des peintres veulent faire ton portrait à côté.
    Les vignes de Paris sont mes voisines.
    Au coucher du soleil, on joue de la guitare devant moi.
    J'ai des dômes, pas des tours pointues.
    Je domine Paris depuis la butte Montmartre.`),
  card('mont-blanc', 'Mont Blanc', 'Monte Branco', ['Mont-Blanc'], `
    On m'a vaincu pour la première fois en 1786.
    Un stylo de luxe a pris mon nom.
    Un dessert à la crème de marrons me ressemble.
    Ma taille change un peu chaque année.
    La France et l'Italie ne sont pas d'accord sur mon sommet.
    Un tunnel de onze kilomètres passe sous moi.
    La mer de Glace, à côté, recule de plus en plus.
    Chamonix dort à mes pieds.
    Je mesure un peu plus de 4 800 mètres.
    Je suis le toit des Alpes.`),
  card('pont-du-gard', 'Pont du Gard', 'Ponte do Gard', [], `
    Mes constructeurs n'ont pas utilisé de mortier pour mes grandes pierres.
    La pente de mon canal est minuscule, un vrai miracle de calcul.
    Des compagnons ont gravé leur nom sur moi pendant des siècles.
    Stendhal a dit que je faisais dans l'âme l'effet d'une musique.
    La ville de Nîmes buvait grâce à moi.
    On fait du canoë sous mes jambes.
    J'ai trois étages d'arches.
    J'ai environ deux mille ans.
    Les Romains m'ont bâti.
    Je traverse une rivière du sud de la France, mais je portais de l'eau.`),
  card('chambord', 'Château de Chambord', 'Castelo de Chambord', ['Chambord'], `
    Mon propriétaire n'a dormi chez moi que quelques semaines.
    J'ai 440 pièces et presque autant de cheminées.
    Une salamandre est sculptée partout.
    Pendant la guerre, la Joconde s'est cachée chez moi.
    Mon toit ressemble à une petite ville.
    Disney a pensé à moi pour La Belle et la Bête.
    Léonard de Vinci a peut-être imaginé mon escalier.
    Deux personnes peuvent le monter sans jamais se croiser.
    François Ier m'a fait construire pour chasser.
    Je suis le plus grand monument royal de la Loire.`),
  card('carcassonne-city', 'Cité de Carcassonne', 'Cidadela de Carcassonne', ['Carcassonne'], `
    Dame Carcas a jeté un cochon par-dessus mes murs, dit la légende.
    Un jeu de société avec des tuiles porte mon nom.
    Au XIXe siècle, on a failli me démolir.
    Viollet-le-Duc m'a mis des toits pointus, trop pointus pour certains.
    Les cathares se sont réfugiés chez moi.
    Le 14 juillet, on dirait que je prends feu.
    J'ai 52 tours et deux remparts.
    Le cassoulet se mange à mes pieds.
    Kevin Costner est venu tourner Robin des Bois chez moi.
    Je suis une ville du Moyen Âge du sud de la France, entourée de murs.`),
  card('dune-du-pilat', 'Dune du Pilat', 'Duna do Pilat', ['Dune du Pyla', 'Dune'], `
    J'avance de quelques mètres chaque année et je mange la forêt.
    Un hôtel et des maisons ont déjà disparu sous moi.
    On m'écrit avec un i ou avec un y.
    En 2022, un incendie est arrivé tout près de moi.
    L'été, on installe un escalier pour m'escalader.
    Les parapentes adorent mon vent.
    Tu gardes un peu de moi dans tes chaussures.
    Je sépare l'océan et les pins.
    Le bassin d'Arcachon et ses huîtres sont mes voisins.
    Je suis la plus haute montagne de sable d'Europe.`),
  card('etretat', "Falaises d'Étretat", 'Falésias de Étretat', ['Étretat', 'Etretat'], `
    Monet m'a peinte des dizaines de fois.
    Arsène Lupin cache un trésor dans mon aiguille creuse.
    Un golf est posé sur ma tête, au bord du vide.
    Maupassant me comparait à un éléphant qui boit.
    On ne doit pas emporter mes galets.
    Chaque année, un morceau de moi tombe à la mer.
    Je suis blanche comme de la craie.
    J'ai des arches naturelles.
    Mes cousines anglaises sont à Douvres.
    Je suis en Normandie, face à la Manche.`),
  card('disneyland-paris', 'Disneyland Paris', 'Disneyland Paris', ['Disneyland', 'Euro Disney'], `
    À mon ouverture, en 1992, des intellectuels ont crié au « Tchernobyl culturel ».
    J'ai changé de nom après des débuts difficiles.
    Au début, je ne vendais pas de vin, et c'était un drame.
    Un dragon dort sous mon château.
    On m'a construit au milieu des champs de betteraves.
    Le RER A s'arrête devant ma porte.
    Mon château est rose.
    On fait la queue une heure pour deux minutes.
    Ratatouille a son attraction chez moi.
    Une souris célèbre t'accueille en français.`),
  card('grand-place', 'Grand-Place de Bruxelles', 'Grand-Place de Bruxelas', ['Grand-Place', 'Grand Place'], `
    Les canons de Louis XIV m'ont détruite en trois jours, en 1695.
    Mes maisons s'appellent le Cygne, le Renard ou le Cornet.
    Karl Marx a travaillé dans l'une d'elles.
    Tous les deux ans, un tapis de fleurs me couvre.
    La tour de mon hôtel de ville n'est pas au milieu.
    Un petit garçon qui fait pipi habite à deux rues.
    Mes façades sont couvertes d'or.
    Victor Hugo m'a trouvée la plus belle du monde.
    Les boutiques de chocolat m'entourent.
    Je suis le cœur de la capitale belge.`),
  card('atomium', 'Atomium', 'Atomium', [], `
    Je devais vivre seulement six mois.
    Je suis une chose minuscule agrandie 165 milliards de fois.
    Je représente un cristal de fer.
    Des escaliers roulants traversent mes bras.
    Il y a un restaurant dans ma tête.
    J'ai neuf boules.
    Je suis née avec l'Exposition universelle de 1958.
    Un parc avec des monuments d'Europe en miniature est mon voisin.
    Je brille comme un miroir.
    Je suis le symbole brillant de Bruxelles.`),
  card('jet-deau', "Jet d'eau de Genève", "Jet d'eau de Genebra", ["Jet d'eau"], `
    Au début, je servais seulement à diminuer la pression d'une usine.
    Le vent décide si je travaille ou non.
    Au XIXe siècle, je faisais seulement trente mètres, et j'étais ailleurs.
    Je mets sept tonnes de liquide en l'air à chaque instant.
    Un gardien retraité m'allume chaque matin.
    Je monte à 140 mètres.
    Je deviens rose ou bleu pour les grandes causes.
    Si tu passes trop près, prends un parapluie.
    Les banques et les montres sont mes voisines.
    Je suis une immense fontaine sur un lac suisse.`),
  card('cervin', 'Cervin', 'Matterhorn (Cervino)', ['Mont Cervin', 'Matterhorn'], `
    La première équipe qui m'a vaincu a perdu quatre hommes en descendant.
    Un chocolat triangulaire m'a longtemps montré sur sa boîte.
    Les Allemands m'appellent autrement.
    J'ai quatre faces, une pour chaque point cardinal.
    À mon pied, un village refuse les voitures à essence.
    L'Italie est derrière moi.
    Je me regarde dans un petit lac le matin.
    Je suis presque une pyramide parfaite.
    Zermatt vit grâce à moi.
    Je suis la montagne la plus photographiée de Suisse.`),
  card('monte-carlo-casino', 'Casino de Monte-Carlo', 'Cassino de Monte Carlo', ['Casino', 'Monte-Carlo', 'Casino de Monte Carlo'], `
    Les habitants de mon pays n'ont pas le droit de venir jouer chez moi.
    Charles Garnier, l'architecte de l'Opéra de Paris, m'a dessiné.
    En 1913, le noir est sorti vingt-six fois de suite.
    J'ai sauvé une famille de princes de la ruine.
    James Bond y vient en smoking.
    Des voitures de Formule 1 passent devant ma porte une fois par an.
    Les curieux photographient les Ferrari garées dehors.
    Rien ne va plus !
    La roulette tourne toute la nuit.
    Je suis l'endroit où l'on perd son argent à Monaco.`),
  card('chateau-frontenac', 'Château Frontenac', 'Château Frontenac', ['Frontenac'], `
    On dit que je suis l'hôtel le plus photographié du monde.
    Churchill et Roosevelt ont préparé le débarquement chez moi.
    Mon nom vient d'un gouverneur de la Nouvelle-France.
    Alfred Hitchcock m'a filmé dans La Loi du silence.
    Une compagnie de train m'a construit pour ses riches voyageurs.
    Mon toit vert est en cuivre.
    Des musiciens jouent sur la terrasse Dufferin, à mes pieds.
    Je regarde le Saint-Laurent.
    Je n'ai jamais eu de roi, malgré mon nom.
    Je domine la vieille ville de Québec.`),
  card('montmorency-falls', 'Chute Montmorency', 'Cachoeira Montmorency', ['Chutes Montmorency', 'Montmorency'], `
    Champlain m'a donné le nom d'un amiral.
    Une dame blanche se promène près de moi, dit la légende.
    Un « pain de sucre » se forme à mes pieds en hiver.
    Des gens me grimpent avec des piolets.
    Un pont suspendu passe juste au-dessus de moi.
    Un feu d'artifice m'éclaire en été.
    Un téléphérique t'évite presque cinq cents marches.
    Je suis plus haute que celle du Niagara.
    L'île d'Orléans est en face de moi.
    Je suis de l'eau qui tombe, à dix minutes de Québec.`),
  card('perce-rock', 'Rocher Percé', 'Rochedo Percé', ['Percé'], `
    Je contiens des millions de fossiles.
    J'avais deux trous, mais une arche est tombée en 1845.
    André Breton a écrit un livre en me regardant.
    À marée basse, on pouvait venir me toucher.
    Des milliers de fous de Bassan nichent sur l'île d'en face.
    Je pèse environ cinq millions de tonnes.
    Je suis au bout de la Gaspésie.
    De loin, on dirait un bateau.
    La mer passe au milieu de moi.
    Je suis un immense caillou du Québec, avec une fenêtre.`),
  card('citadelle-laferriere', 'Citadelle Laferrière', 'Cidadela Laferrière', ['Citadelle'], `
    Vingt mille personnes ont travaillé pour me construire.
    Un roi, Christophe, m'a voulue après l'indépendance.
    J'attendais une armée qui n'est jamais revenue.
    Des centaines de canons sont encore chez moi.
    On monte jusqu'à moi à pied ou à cheval.
    Le palais Sans-Souci est en bas.
    Je suis sur des billets de banque caribéens.
    Je suis la plus grande forteresse des Amériques.
    Mon pays a été la première république noire.
    Je garde le nord d'Haïti depuis une montagne.`),
  card('montagne-pelee', 'Montagne Pelée', 'Monte Pelée', ['Pelée'], `
    Un prisonnier, Cyparis, a survécu grâce aux murs de son cachot.
    Une ville qu'on appelait « le petit Paris des Antilles » a disparu en deux minutes.
    Les scientifiques ont donné mon nom à un type de colère.
    C'était le 8 mai 1902, le jour de l'Ascension.
    Presque trente mille personnes sont mortes.
    Mon nom dit que je n'ai pas de cheveux.
    On me surveille jour et nuit.
    Des randonneurs montent dans mes nuages.
    Saint-Pierre est à mes pieds.
    Je suis le volcan de la Martinique.`),
  card('piton-de-la-fournaise', 'Piton de la Fournaise', 'Piton de la Fournaise', ['La Fournaise', 'Fournaise'], `
    Mon grand frère, le piton des Neiges, dort depuis longtemps.
    Je me mets en colère presque chaque année.
    En 1977, je me suis arrêté devant une église, et on crie encore au miracle.
    J'agrandis mon île dans la mer.
    Quand je m'énerve, les habitants viennent pique-niquer.
    Je traverse parfois la route nationale.
    Autour de moi, on se croirait sur la Lune.
    Je suis loin de l'Europe, mais encore en France.
    L'océan Indien m'entoure.
    Je suis le volcan très actif de La Réunion.`),
  card('ile-de-goree', 'Île de Gorée', 'Ilha de Gorée', ['Gorée'], `
    Les Portugais, les Hollandais, les Anglais et les Français m'ont voulue.
    Mes rues n'ont pas de voitures.
    Une « maison » avec une porte sur la mer fait pleurer les visiteurs.
    Barack Obama et Jean-Paul II sont venus se recueillir.
    Mes murs sont roses et jaunes, avec des bougainvillées.
    L'Unesco m'a choisie parmi ses tout premiers sites.
    Des artistes vendent des tableaux de sable.
    Le ferry met vingt minutes.
    Je rappelle l'histoire de la traite des esclaves.
    Je suis une petite terre en face de Dakar.`),
  card('baobabs', 'Allée des baobabs', 'Avenida dos Baobás', ['Baobabs', 'Allée des Baobab'], `
    Mes géants s'appellent « renala », la mère de la forêt.
    Autrefois, il y avait toute une forêt autour de nous.
    Deux d'entre nous se tiennent enlacés comme des amoureux.
    Le Petit Prince voulait nous arracher de sa planète.
    On dit que le diable nous a plantés la tête en bas.
    Nos troncs gardent l'eau.
    Les photographes arrivent au coucher du soleil.
    La piste est rouge et pleine de poussière.
    Morondava est la ville la plus proche.
    Nous sommes des arbres énormes de Madagascar.`),
  card('jemaa-el-fna', 'Place Jemaa el-Fna', 'Praça Jemaa el-Fna', ['Jemaa el-Fna', 'Jemaa el Fna', 'Djemaa el-Fna', 'Jemaa el fnaa'], `
    Mon nom veut peut-être dire « l'assemblée des morts ».
    L'Unesco a inventé le patrimoine oral en pensant à moi.
    Des conteurs parlent, et la foule fait un cercle.
    Le jour, je suis presque vide ; le soir, je fume.
    Attention, on va te mettre un singe sur l'épaule !
    Dix vendeurs de jus d'orange crient en même temps.
    La Koutoubia me regarde.
    Des charmeurs de serpents jouent de la flûte.
    Les souks commencent derrière moi.
    Je suis le cœur de Marrakech.`),
  card('sidi-bou-said', 'Sidi Bou Saïd', 'Sidi Bou Saïd', ['Sidi Bou Said'], `
    Un baron anglais amoureux de musique m'a protégé en 1915.
    Paul Klee et August Macke ont cherché la couleur chez moi.
    Un saint du XIIIe siècle m'a laissé son nom.
    On vend des cages à oiseaux en fil blanc.
    Il est interdit de peindre sa porte en rouge.
    Un thé aux pignons se boit au café des Nattes.
    Les ruines de Carthage sont tout près.
    Tous mes murs sont blancs.
    Mes portes et mes fenêtres sont bleues.
    Je suis le village le plus photographié de Tunisie.`),
  card('bora-bora', 'Bora-Bora', 'Bora-Bora', ['Bora Bora'], `
    Mon nom contient deux fois la même chose.
    Des soldats américains ont construit ma piste d'avion pendant la guerre.
    Mon ancien volcan s'appelle Otemanu.
    Je suis une adresse classique de lune de miel.
    On dort dans des maisons posées sur l'eau.
    Des raies nagent entre tes jambes.
    Mon lagon a sept bleus différents.
    Pour venir de Paris, il faut plus de vingt heures d'avion.
    Tahiti est ma grande voisine.
    Je suis l'île la plus rêvée de Polynésie française.`),
  card('bock-casemates', 'Casemates du Bock', 'Casamatas do Bock', ['Casemates', 'Bock'], `
    J'ai commencé avec un comte Sigefroi, en 963.
    Une sirène, Mélusine, est entrée dans ma pierre, dit la légende.
    On m'appelait « le Gibraltar du Nord ».
    J'ai eu des boulangeries et des ateliers sous la terre.
    Un traité de 1867 a obligé mon pays à me démolir en partie.
    Pendant la guerre, trente-cinq mille personnes se sont cachées chez moi.
    Il reste dix-sept kilomètres de galeries.
    Par mes trous de canon, on voit la rivière Alzette.
    Je suis froid et sombre, même en août.
    Je suis un labyrinthe de tunnels sous la ville de Luxembourg.`),
])
