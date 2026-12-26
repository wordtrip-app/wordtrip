import { card, cards } from './helpers.ts'

// 🕵️ Qui suis-je ? · Filmes e séries: almost half from French-speaking countries, the rest by the title
// they have in French (Quebec's own title counts too: Star Wars, La guerre des étoiles).

export const SCREEN = cards('screen', [
  card('amelie', "Le Fabuleux Destin d'Amélie Poulain", 'O Fabuloso Destino de Amélie Poulain', ['Amélie Poulain', 'Amélie', "Le Fabuleux Destin d'Amélie"], `
    Un nain de jardin envoie des photos du monde entier.
    Un homme fragile peint toujours le même tableau de Renoir.
    La musique est de Yann Tiersen, avec beaucoup d'accordéon.
    Un inconnu collectionne les photos déchirées des photomatons.
    Tout commence avec une vieille boîte cachée dans un mur.
    L'image est verte, rouge et jaune, comme un vieux souvenir.
    Mon héroïne est serveuse au Café des Deux Moulins.
    Elle aime casser la croûte des crèmes brûlées.
    Audrey Tautou me doit sa célébrité.
    Une jeune femme de Montmartre décide de rendre les gens heureux.`),
  card('intouchables', 'Intouchables', 'Intocáveis', ['Les Intouchables'], `
    Mon histoire vraie s'est passée avec Philippe Pozzo di Borgo.
    Une course en Maserati ouvre le bal.
    Un œuf de Fabergé disparaît.
    Quelqu'un peint un tableau en dix minutes et le vend très cher.
    « Pas de bras, pas de chocolat », dit une blague.
    Tout le monde danse sur Earth, Wind & Fire.
    Il voulait seulement une signature pour le chômage.
    Omar Sy a gagné un César grâce à moi.
    Un homme riche ne peut plus bouger ses jambes.
    Une amitié naît entre un aristocrate et son aide de banlieue.`),
  card('lupin', 'Lupin', 'Lupin', ['Arsène Lupin'], `
    Mon premier vol se passe pendant une vente aux enchères au Louvre.
    Les livres de Maurice Leblanc sont le cadeau le plus important.
    Un père est accusé à tort.
    Le collier de la Reine est au centre de tout.
    Les falaises d'Étretat jouent un rôle.
    La famille Pellegrini est l'ennemie.
    Le héros change de visage et de métier sans arrêt.
    Un policier lecteur comprend avant les autres.
    Omar Sy est Assane Diop.
    Je suis une série de Netflix sur un gentleman cambrioleur moderne.`),
  card('call-my-agent', 'Dix pour cent', 'Dix Pour Cent', ['10 pour cent', '10%', 'Dix pour cent (Call My Agent)'], `
    Mon titre est un chiffre qu'on paie à quelqu'un.
    À l'étranger, on m'appelle Call My Agent.
    Le grand patron meurt en avalant une guêpe.
    Un petit chien, Jean Gabin, dort au bureau.
    Des stars jouent leur propre rôle, et elles sont insupportables.
    Juliette Binoche a un problème de robe à Cannes.
    Mathias, Andréa, Gabriel et Arlette se disputent.
    Camille cache qui est son père.
    Tout se passe à l'agence ASK, à Paris.
    Je suis une série sur les agents des acteurs.`),
  card('la-haine', 'La Haine', 'O Ódio', ['Haine'], `
    Mon histoire dure vingt heures, avec l'heure écrite sur l'écran.
    Une vache se promène entre les immeubles.
    Un homme tombe de cinquante étages et se répète une phrase.
    « L'important, c'est pas la chute, c'est l'atterrissage. »
    Un DJ met la tête à la fenêtre et fait chanter tout le quartier.
    Un policier a perdu son arme.
    Mathieu Kassovitz m'a filmé en noir et blanc.
    Vinz, Saïd et Hubert ne se quittent pas.
    Vincent Cassel parle à son miroir.
    Je suis un film de 1995 sur la banlieue, et mon titre est le contraire de l'amour.`),
  card('les-choristes', 'Les Choristes', 'A Voz do Coração', ['Choristes'], `
    Un vieux chef d'orchestre reçoit un journal intime.
    « Fond de l'étang » est le nom de l'établissement.
    Le directeur adore les punitions.
    « Action, réaction ! »
    Le petit Pépinot attend le samedi.
    Un voyou a une voix d'ange.
    Un surveillant écrit de la musique la nuit.
    Gérard Jugnot est Clément Mathieu.
    « Vois sur ton chemin » est devenue une chanson célèbre.
    Des garçons difficiles apprennent à chanter ensemble après la guerre.`),
  card('the-artist', 'The Artist', 'O Artista', [], `
    Un petit chien nommé Uggie est la vraie star.
    J'ai gagné cinq Oscars, presque sans dire un mot.
    Une femme passe son bras dans la manche d'un manteau vide.
    Un cauchemar est plein de bruits, tout à coup.
    Le héros refuse la nouveauté et perd tout.
    Peppy Miller monte pendant que lui descend.
    Je finis avec des claquettes.
    Jean Dujardin porte une fine moustache.
    Hollywood, 1927 : le parlant arrive.
    Je suis un film muet en noir et blanc de 2011.`),
  card('asterix-cleopatra', 'Astérix et Obélix : Mission Cléopâtre', 'Asterix e Obelix: Missão Cleópatra', ['Mission Cléopâtre', 'Astérix et Obélix', 'Astérix', 'Astérix Mission Cléopâtre'], `
    « C'est une bonne situation, ça, scribe ? »
    Un long monologue d'Otis parle de la vie et des rencontres.
    Numérobis a trois mois pour finir, sinon : crocodiles.
    Une langouste apparaît au milieu, sans aucune raison.
    Alain Chabat m'a écrit et joue aussi Jules César.
    Le nez du Sphinx a un accident.
    Monica Bellucci est la reine.
    Les pirates coulent encore une fois.
    Une potion rend tout le monde très fort.
    Deux Gaulois partent en Égypte pour construire un palais.`),
  card('ratatouille-film', 'Ratatouille', 'Ratatouille', [], `
    Un critique terrible habite dans un bureau en forme de cercueil.
    Un simple goût le ramène chez sa mère.
    « Tout le monde peut cuisiner. »
    Le fantôme d'un grand chef donne des conseils.
    La cuisine a été dessinée après des visites dans de vrais restaurants de Paris.
    Un jeune homme maladroit est dirigé par les cheveux.
    La vieille dame sort le fusil.
    Un inspecteur de l'hygiène va avoir une surprise.
    Mon titre est un plat de légumes.
    Mon héros est un petit rat qui rêve d'être chef.`),
  card('taxi', 'Taxi', 'Táxi', [], `
    Marseille est mon décor.
    Luc Besson m'a écrit très vite.
    Le héros quitte la pizza pour un autre volant.
    Il change son véhicule en appuyant sur un bouton.
    Émilien a raté son permis huit fois.
    Le commissaire Gibert crie et se trompe toujours.
    Les méchants allemands conduisent des Mercedes.
    Marion Cotillard joue la petite amie, avant sa gloire.
    La Peugeot 406 blanche va plus vite que la police.
    Daniel conduit des clients, et mon titre est son métier sur le toit.`),
  card('les-visiteurs', 'Les Visiteurs', 'Os Visitantes', ['Visiteurs'], `
    Une sorcière oublie un ingrédient dans la potion.
    Un facteur voit sa voiture jaune attaquée à l'épée.
    « Okaaay ! »
    L'eau des toilettes sert à se laver le visage.
    Un grand château est devenu un hôtel de luxe.
    Jacquouille la Fripouille sent très mauvais.
    Clavier joue deux rôles.
    Jean Reno est Godefroy le Hardi.
    Ils viennent de l'an 1123.
    Deux hommes du Moyen Âge arrivent dans la France de 1992.`),
  card('ch-tis', 'Bienvenue chez les Ch\'tis', 'A Riviera Não é Aqui', ['Les Ch\'tis', 'Les Chtis', 'Bienvenue chez les Chtis'], `
    Le héros fait semblant d'être handicapé pour vivre au soleil.
    Sa femme croit qu'il vit un enfer, et il ne dit rien.
    Le vieux-lille sent si fort qu'il faut le tremper dans le café.
    « Quand un étranger vient ici, il pleure deux fois. »
    Deux facteurs boivent un verre à chaque maison.
    Le gendarme arrête une voiture trop lente.
    Un homme amoureux joue des cloches.
    Dany Boon est devant et derrière la caméra.
    Tout le monde dit « biloute ».
    Un directeur de La Poste est envoyé dans le Nord.`),
  card('incendies', 'Incendies', 'Incêndios', ['Incendie'], `
    Une chanson de Radiohead accompagne mes premières images.
    Un notaire garde deux lettres fermées.
    Un plus un peuvent faire un.
    On rase la tête des enfants, et l'un d'eux porte trois points sur le talon.
    Une piscine du Québec est le lieu d'une découverte.
    Mon pays en guerre n'est jamais nommé.
    Wajdi Mouawad m'a d'abord écrit pour le théâtre.
    Denis Villeneuve m'a réalisé avant Dune.
    Des jumeaux cherchent leur père et leur frère.
    Mon titre parle de feu, au pluriel.`),
  card('petit-nicolas', 'Le Petit Nicolas', 'O Pequeno Nicolau', ['Petit Nicolas'], `
    Je viens d'un livre dessiné par Sempé.
    Un garçon de la bande mange sans arrêt.
    Agnan est le préféré, et on ne peut pas le frapper à cause de ses lunettes.
    Le Bouillon surveille la cour.
    Le père invite son patron à dîner : catastrophe.
    Une bande veut engager un gangster.
    Le héros croit que ses parents vont l'abandonner dans la forêt.
    Tout se passe dans la France des années cinquante.
    Goscinny a inventé ce garçon et aussi Astérix.
    Le héros est un écolier, et mon titre dit qu'il n'est pas grand.`),
  card('titanic', 'Titanic', 'Titanic', [], `
    La réplique construite au Mexique était presque grandeur nature.
    Le dessin a été fait par la main du réalisateur lui-même.
    Une vieille dame jette un trésor à l'eau.
    Les riches et les pauvres ne mangent pas au même étage.
    Une main glisse sur une vitre pleine de buée.
    « Je vole, Jack ! »
    Il manque des canots.
    Céline Dion, la Québécoise, chante à la fin.
    Leonardo DiCaprio a froid.
    Un glaçon géant gâche le voyage.`),
  card('the-lion-king', 'Le Roi lion', 'O Rei Leão', ['Roi lion'], `
    Hamlet a prêté son histoire à des animaux.
    Au théâtre Mogador, à Paris, je remplis la salle depuis des années.
    « Soyez prêtes », chante le méchant.
    Un singe frappe la tête de quelqu'un pour lui apprendre le passé.
    Un oiseau très poli donne les nouvelles du matin.
    Un père apparaît dans les nuages.
    On présente un bébé du haut d'un rocher.
    Un phacochère et un suricate vivent sans soucis.
    « L'histoire de la vie » ouvre mon film.
    Simba doit reprendre la place de Mufasa.`),
  card('harry-potter', 'Harry Potter', 'Harry Potter', [], `
    En français, mon école s'appelle Poudlard.
    La maison des méchants est Serpentard.
    Dans une de mes parties, une élégante école française arrive en carrosse volant.
    « Tu-Sais-Qui » n'a pas de nez.
    Un chapeau, le Choixpeau, parle et chante.
    Le professeur Rogue a l'air méchant.
    On joue au Quidditch.
    Hagrid adore les animaux dangereux.
    Ron et Hermione sont toujours là.
    Je suis l'histoire d'un sorcier à lunettes.`),
  card('the-godfather', 'Le Parrain', 'O Poderoso Chefão', ['Parrain'], `
    Le studio ne voulait pas de mon acteur principal, trop difficile.
    Une tête de cheval arrive dans un lit.
    Il ne faut jamais prendre parti contre la famille.
    Le chanteur du mariage a besoin d'un service.
    Nino Rota a écrit ma musique triste.
    Un héros de guerre devient pire que son père.
    L'oranger porte malheur chez moi.
    Coppola m'a fait en trois parties.
    Don Corleone caresse un chat.
    Mon titre est aussi l'homme qu'on choisit pour un baptême.`),
  card('back-to-the-future', 'Retour vers le futur', 'De Volta para o Futuro', [], `
    On donne un prospectus pour sauver une horloge.
    « Nom de Zeus ! », crie quelqu'un en version française.
    Le frère disparaît de la photo, puis la sœur.
    La guitare de Chuck Berry arrive trois ans trop tôt.
    Le chien s'appelle Einstein.
    Un skate devient volant dans ma deuxième partie.
    Le maire de demain nettoie un café.
    Il faut 2,21 gigowatts.
    La voiture a des portes qui s'ouvrent vers le haut.
    Marty rencontre ses parents quand ils sont jeunes.`),
  card('toy-story', 'Toy Story', 'Toy Story', ['Histoire de jouets'], `
    Au Québec, mon titre est entièrement traduit.
    J'ai changé l'histoire du dessin animé en 1995.
    « Je suis ton ami », dit ma chanson.
    Une grue pleine de petits hommes verts est presque une religion.
    Le chien d'à côté s'appelle Scud.
    L'un des héros croit pouvoir voler, et tombe.
    Un cochon garde les pièces et fait des blagues.
    Chaque anniversaire est un moment de panique.
    « Vers l'infini et au-delà ! »
    Un cow-boy et un ranger de l'espace vivent dans la chambre d'Andy.`),
  card('frozen', 'La Reine des neiges', 'Frozen', ['Reine des neiges'], `
    « Libérée, délivrée » a rendu fous les parents français.
    Une porte reste fermée pendant toute une enfance.
    On ne se marie pas avec quelqu'un qu'on vient de rencontrer.
    Des gants cachent un secret.
    Sven a des bois sur la tête et mange des carottes.
    Le royaume s'appelle Arendelle.
    Un personnage aime les gros câlins et perd son nez.
    Le prince Hans est un menteur.
    Andersen a écrit le conte d'origine.
    Anna veut sauver sa sœur Elsa.`),
  card('the-simpsons', 'Les Simpson', 'Os Simpsons', ['Les Simpsons', 'Simpson'], `
    Au Québec, mes personnages ont l'accent de là-bas.
    Le père dit « T'oh ! », traduction du « D'oh ! ».
    Le voisin est trop gentil, et ça énerve tout le monde.
    Mon générique change à chaque épisode, sur le canapé.
    Le patron de la centrale a plus de cent ans.
    Personne ne grandit depuis 1989.
    Le bébé ne parle pas et suce sa tétine.
    Un garçon fait du skate et déteste l'école.
    On boit de la bière chez Moe.
    Toute la famille est jaune.`),
  card('game-of-thrones', 'Game of Thrones', 'Game of Thrones', ['Le Trône de fer', 'Trône de fer'], `
    En français, les livres ont un titre avec un métal.
    Le héros de la première saison perd la tête, vraiment.
    « Hodor » veut dire quelque chose de très triste.
    Une fille sans nom apprend à tuer.
    Un Lannister paie toujours ses dettes.
    Ne va jamais à un mariage dans ce pays.
    « Tu ne sais rien, Jon Snow. »
    « L'hiver vient. »
    Une reine blonde voyage avec trois dragons.
    Sept familles veulent la même chaise.`),
  card('forrest-gump', 'Forrest Gump', 'Forrest Gump', ['Forrest'], `
    On a mis mon héros dans de vraies images de Kennedy.
    La plume a été ajoutée par ordinateur.
    Une entreprise « de fruits » l'a rendu très riche.
    Sa mère a une phrase pour chaque situation.
    Un bateau porte le nom de celle qu'il aime.
    Il court pendant trois ans, puis il dit : « Je suis fatigué. »
    Enfant, il portait des appareils aux jambes.
    Il raconte tout à des inconnus à un arrêt de bus.
    Tom Hanks a eu un Oscar pour moi.
    La vie est comme une boîte de chocolats.`),
  card('home-alone', "Maman, j'ai raté l'avion", 'Esqueceram de Mim', ["J'ai raté l'avion", "Maman j'ai raté l'avion !"], `
    John Hughes m'a écrit, et Chris Columbus m'a réalisé.
    La famille va passer Noël à Paris.
    Un compte rapide se trompe d'un enfant.
    Le pire, c'est l'oncle Frank.
    Une fausse fête avec un carton de basketteur trompe les voleurs.
    Un vieux film de gangsters sert d'arme.
    Le fer à repasser tombe sur une tête.
    Marv et Harry laissent l'eau couler.
    Macaulay Culkin met ses mains sur ses joues.
    Kevin, huit ans, est seul à la maison.`),
  card('the-matrix', 'Matrix', 'Matrix', ['La Matrice', 'The Matrix'], `
    « Suis le lapin blanc. »
    Le philosophe français Jean Baudrillard a un livre dans une scène.
    « Il n'y a pas de cuillère. »
    Le Mérovingien adore jurer en français, dans ma deuxième partie.
    Un chat noir annonce un problème.
    Le héros apprend le kung-fu en quelques secondes.
    L'agent Smith porte une oreillette.
    La pluie est verte et faite de chiffres.
    Il faut choisir entre deux pilules.
    Neo découvre que son monde est un programme.`),
  card('jaws', 'Les Dents de la mer', 'Tubarão', ['Dents de la mer'], `
    Mon titre français ne parle pas d'une bouche humaine.
    Le monstre s'appelait Bruce, entre collègues.
    Le chef de la police a peur de l'eau.
    Le maire porte une veste avec des ancres.
    On attend le 4 juillet et les touristes.
    Quint gratte le tableau avec ses ongles.
    Une fausse nageoire fait paniquer tout le monde.
    John Williams a gagné un Oscar avec deux notes.
    Steven Spielberg avait vingt-sept ans.
    Un requin énorme mange les baigneurs.`),
  card('et', "E.T., l'extra-terrestre", 'E.T., o Extraterrestre', ['E.T.', 'ET', "E.T. l'extraterrestre"], `
    Mon personnage a été créé par un artiste italien, Carlo Rambaldi.
    Il boit de la bière, et c'est un enfant qui a mal à la tête.
    Des bonbons servent de chemin.
    Il porte une robe et une perruque.
    Il fabrique une radio avec un parapluie et un jouet.
    Des hommes avec des clés le cherchent.
    Une fleur meurt et revient à la vie.
    Des vélos s'envolent devant la lune.
    Son long doigt brille.
    « Téléphone... maison. »`),
  card('shrek', 'Shrek', 'Shrek', [], `
    J'ai reçu le tout premier Oscar du film d'animation.
    Cannes m'a invité en compétition en 2001.
    Le lit de la princesse est en haut d'une tour.
    Des créatures de contes sont chassées de chez elles.
    Un biscuit perd ses jambes et crache.
    Alain Chabat prête sa voix au héros, en France.
    L'âne parle, et c'est bien le problème.
    Lord Farquaad cherche une épouse dans un miroir.
    La princesse change quand le soleil se couche.
    Un ogre vert veut récupérer son marais.`),
  card('finding-nemo', 'Le Monde de Nemo', 'Procurando Nemo', ['Nemo', 'Trouver Nemo'], `
    Je porte le nom d'un capitaine de Jules Verne.
    « P. Sherman, 42 Wallaby Way, Sydney. »
    Les mouettes ne connaissent qu'un seul mot.
    Franck Dubosc parle pour le père, en français.
    Un requin végétarien pleure en pensant à son enfance.
    La nièce du dentiste secoue le sac.
    Une tortue de cent cinquante ans surfe.
    « Nage droit devant toi. »
    Dory perd la mémoire toutes les cinq minutes.
    Un poisson-clown cherche son fils dans tout l'océan.`),
])
