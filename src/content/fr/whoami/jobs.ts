import { card, cards } from './helpers.ts'

// 🕵️ Qui suis-je ? · Profissões. The masculine and the feminine names both count. Ids are stable.

export const JOBS = cards('jobs', [
  card('doctor', 'Médecin', 'médico, médica', ['Docteur', 'Docteure', 'Doctoresse', 'Toubib', 'Généraliste'], `
    Molière s'est beaucoup moqué de moi.
    Knock, un personnage de théâtre, a réussi à rendre malade tout un village.
    Le concours pour entrer dans mes études est terrible.
    Je signe des papiers pour ton patron quand tu restes au lit.
    Dans ma salle d'attente, les magazines ont trois ans.
    Je te demande de dire « trente-trois ».
    Tu me montres ta carte Vitale.
    « Respirez fort », voilà ma phrase.
    J'écris une ordonnance que seul le pharmacien comprend.
    Tu viens me voir quand tu as de la fièvre.`),
  card('nurse', 'Infirmier', 'enfermeiro, enfermeira', ['Infirmière'], `
    En France, je peux passer chez toi à six heures du matin.
    En 2020, on m'applaudissait tous les soirs à vingt heures.
    Je connais les nuits blanches mieux que les fêtards.
    Je cherche ta veine avec un doigt.
    Je sais refaire un lit avec quelqu'un dedans.
    Je sonne l'alerte quand la machine fait « bip ».
    Mes chaussures sont confortables : je marche toute la journée.
    Je change les pansements.
    « Ça va piquer un peu. »
    Je travaille à l'hôpital, à côté du médecin.`),
  card('teacher', 'Professeur', 'professor, professora', ['Professeure', 'Prof', 'Enseignant', 'Enseignante', 'Instituteur', 'Institutrice', 'Maître', 'Maîtresse'], `
    Marcel Pagnol a raconté la vie de son père, qui faisait mon métier.
    Robin Williams a joué l'un de nous, debout sur une table.
    Le dimanche soir, j'ai une pile de copies devant moi.
    On croit que je suis toujours en vacances.
    Je connais toutes les excuses, même celle du chien.
    Le Petit Nicolas et ses copains me rendent fou.
    J'écris au tableau.
    Je mets des notes sur vingt.
    Je demande le silence vingt fois par jour.
    Sans moi, pas de cours.`),
  card('firefighter', 'Pompier', 'bombeiro, bombeira', ['Sapeur-pompier', 'Pompière', 'Sapeur pompier'], `
    À Paris et à Marseille, je suis militaire.
    J'organise un grand bal le 13 juillet.
    En décembre, je vends des calendriers de porte en porte.
    En France, je viens aussi pour un malaise, pas seulement pour les flammes.
    Mon numéro est le 18.
    Je sauve parfois un chat trop curieux.
    Mon casque brille.
    Je glisse le long d'une barre.
    Mon camion est rouge et il a une grande échelle.
    J'éteins les incendies.`),
  card('police-officer', 'Policier', 'policial', ['Policière', 'Flic', 'Agent de police', 'Gendarme'], `
    Un genre de roman et de film porte mon nom.
    Au théâtre de Guignol, à Lyon, je reçois toujours des coups de bâton.
    À la campagne, un collègue militaire fait mon travail.
    Louis de Funès a joué un collègue à Saint-Tropez.
    Mon numéro est le 17.
    Je peux te demander tes papiers.
    Je siffle au milieu du carrefour.
    Ma voiture a une lumière bleue.
    Le commissaire est mon chef.
    J'arrête les voleurs.`),
  card('pilot', 'Pilote', 'piloto', ['Pilote de ligne', "Pilote d'avion"], `
    L'auteur du Petit Prince faisait mon métier.
    Je peux aussi travailler sur un circuit, avec un casque.
    J'ai un collègue assis à ma droite, prêt à prendre ma place.
    Le décalage horaire est mon ennemi.
    Avant de partir, je lis une longue liste.
    Je parle à une tour, mais elle ne bouge pas.
    J'annonce la température à l'arrivée.
    Les passagers m'applaudissent parfois quand on touche le sol.
    Mon bureau a la plus belle vue du monde.
    Je suis dans le cockpit.`),
  card('chef', 'Cuisinier', 'cozinheiro, cozinheira', ['Cuisinière', 'Chef', 'Cheffe', 'Chef cuisinier'], `
    François Vatel est mort parce que le poisson n'arrivait pas.
    Mon chapeau aurait cent plis, un par façon de préparer les œufs.
    Je travaille quand les autres s'amusent.
    Un guide rouge peut me rendre célèbre ou malheureux.
    Je rêve d'étoiles, mais pas celles du ciel.
    Je goûte tout avec une petite cuillère.
    J'ai mes propres couteaux, et personne n'y touche.
    Je crie « chaud devant ! ».
    Je porte une toque.
    Je prépare les plats du restaurant.`),
  card('dentist', 'Dentiste', 'dentista', ['Chirurgien-dentiste'], `
    Je te pose des questions quand tu ne peux pas répondre.
    Mes ancêtres travaillaient sur les places, et ils mentaient beaucoup, dit une expression.
    Tu ne regardes que ma lampe et mon plafond.
    J'adore les gens qui mangent des bonbons, en secret.
    J'ai une fraise, mais elle n'est pas bonne à manger.
    Je mets un masque et des gants.
    « Ouvrez grand ! »
    J'endors ta joue avec une piqûre.
    Je répare les caries.
    Je m'occupe de ta bouche.`),
  card('lawyer', 'Avocat', 'advogado, advogada', ['Avocate'], `
    Je porte le même nom qu'un fruit vert.
    On m'appelle « Maître », même si je n'ai pas d'élèves.
    Je dois garder tous tes secrets.
    Je peux commencer ma phrase par « Objection ! », mais surtout dans les films américains.
    Je porte une robe noire, même si je suis un homme.
    Robespierre faisait mon métier avant la Révolution.
    Je parle debout et longtemps.
    Un divorce, un accident, un vol : tu m'appelles.
    Je connais le code civil.
    Je te défends devant le juge.`),
  card('farmer', 'Agriculteur', 'agricultor, agricultora', ['Agricultrice', 'Paysan', 'Paysanne', 'Fermier', 'Fermière'], `
    Une émission de télé m'aide à trouver l'amour.
    Une fois par an, je monte à Paris avec mes animaux pour un grand salon.
    Quand je suis en colère, je bloque les routes.
    Mes vacances dépendent des vaches.
    Je regarde le ciel plus souvent que mon téléphone.
    Je me lève avant le soleil.
    La sécheresse et la grêle me font peur.
    Mon véhicule est lent et tout le monde me double.
    Je sème et je récolte.
    Je produis ce que tu manges.`),
  card('plumber', 'Plombier', 'encanador, encanadora', ['Plombière'], `
    Un métal lourd et gris se cache dans mon nom.
    En 2005, un collègue polonais a fait très peur aux politiques français.
    Mon représentant le plus célèbre saute sur des tortues.
    Le dimanche, je coûte deux fois plus cher.
    Je travaille souvent couché sous un meuble.
    Je retrouve des bagues perdues.
    Tu m'appelles les pieds dans l'eau.
    Ma clé n'ouvre aucune porte.
    Je répare les fuites.
    Les tuyaux et les robinets, c'est moi.`),
  card('electrician', 'Électricien', 'eletricista', ['Électricienne'], `
    Mon pire ennemi est le bricoleur du dimanche.
    Je commence toujours par tout éteindre.
    Dans mon métier, un petit oubli peut être mortel.
    Un tournevis spécial me dit si je peux toucher.
    Je connais la différence entre le bleu et le rouge.
    Le 220 volts est mon quotidien.
    Sur un tournage de film, je m'occupe des projecteurs.
    Je fais passer des câbles dans les murs.
    J'installe des prises.
    Grâce à moi, il y a du courant.`),
  card('mechanic', 'Mécanicien', 'mecânico, mecânica', ['Mécanicienne', 'Mécano', 'Garagiste'], `
    Avant, on donnait mon nom à celui qui conduisait la locomotive.
    J'ai les mains noires, même le dimanche.
    J'écoute un bruit et je devine la maladie.
    Je travaille allongé, mais je ne dors pas.
    Mes clients ne comprennent jamais ma facture.
    En course, je travaille en deux secondes.
    Je dis « ah là là... » avant de donner le prix.
    Je change l'huile et les freins.
    Je soulève le capot.
    Je répare les voitures.`),
  card('architect', 'Architecte', 'arquiteto, arquiteta', [], `
    Le Corbusier était le plus connu d'entre nous en France, et il était né en Suisse.
    Gustave Eiffel n'était pas l'un de nous : il était ingénieur.
    Ieoh Ming Pei a fait scandale avec une pyramide de verre.
    Une femme, Zaha Hadid, a gagné notre plus grand prix.
    Je fabrique des mondes en miniature, en carton blanc.
    Le client veut toujours une fenêtre de plus.
    Je visite les chantiers avec un casque.
    Mon travail reste debout après ma mort, si tout va bien.
    Je dessine des plans.
    J'imagine les maisons et les immeubles.`),
  card('journalist', 'Journaliste', 'jornalista', ['Reporter'], `
    Tintin est l'un de nous, mais on ne le voit presque jamais écrire.
    Je ne donne jamais le nom de ma source.
    Émile Zola a été l'un de nous, et son article « J'accuse » a changé l'histoire.
    Mon heure la plus dure, c'est celle du bouclage.
    J'ai une carte de presse.
    Je cours après les ministres dans les couloirs.
    J'ai toujours un micro ou un carnet.
    Je déteste les fausses nouvelles.
    Je pose des questions et j'écris les réponses.
    Je travaille pour la télé, la radio ou un quotidien.`),
  card('pharmacist', 'Pharmacien', 'farmacêutico, farmacêutica', ['Pharmacienne'], `
    Monsieur Homais, dans Madame Bovary, fait mon métier.
    En France, tu peux m'apporter tes champignons de la forêt.
    Autrefois, on m'appelait apothicaire.
    Je lis une écriture que personne d'autre ne comprend.
    Il y a toujours l'un de nous de garde, la nuit.
    Je porte une blouse blanche, mais je ne t'examine pas.
    Je vends aussi des crèmes pour le visage.
    Une croix verte brille devant chez moi.
    « Une fois par jour, pendant le repas. »
    Je vends des médicaments.`),
  card('veterinarian', 'Vétérinaire', 'veterinário, veterinária', ['Véto'], `
    Mes patients ne me disent jamais où ils ont mal.
    Certains essaient de me mordre.
    Je sais mettre un énorme cornet autour d'un cou.
    À la campagne, je mets le bras entier là où tu ne veux pas savoir.
    Je travaille aussi au zoo.
    Dans ma salle d'attente, tout le monde se renifle.
    Je peux soigner un éléphant et un hamster.
    Beaucoup d'enfants veulent faire mon métier.
    Je vaccine contre la rage.
    Je soigne les chiens et les chats.`),
  card('carpenter', 'Menuisier', 'marceneiro, carpinteiro', ['Menuisière', 'Charpentier', 'Ébéniste'], `
    Gepetto faisait à peu près mon métier.
    Le père de Jésus aussi, dit-on.
    J'ai toujours un crayon derrière l'oreille.
    Je mesure deux fois et je coupe une fois.
    Mon atelier sent très bon.
    Je connais la différence entre le chêne et le pin.
    La sciure couvre mes chaussures.
    Le marteau et la scie sont mes amis.
    Je fais des portes, des fenêtres et des tables.
    Je travaille le bois.`),
  card('flight-attendant', "Hôtesse de l'air", 'comissária de bordo (homem: steward)', ['Hôtesse', 'Steward', 'Personnel de bord'], `
    Je fais tous les jours la même danse avec les bras.
    Presque personne ne regarde mon spectacle.
    Je peux prendre mon petit déjeuner à Dakar et mon dîner à Montréal.
    Mon uniforme a parfois été dessiné par Christian Lacroix.
    Je connais dix façons de dire « asseyez-vous ».
    Je pousse un chariot dans un couloir très étroit.
    « Poulet ou pâtes ? »
    Je sais évacuer deux cents personnes en quatre-vingt-dix secondes.
    Je vérifie ta ceinture.
    Je travaille dans le ciel, mais je ne pilote pas.`),
  card('waiter', 'Serveur', 'garçom, garçonete', ['Serveuse', 'Garçon', 'Garçon de café'], `
    Je suis aussi une grosse machine d'Internet.
    À Paris, on m'accuse de ne jamais sourire.
    Une fois par an, à Paris, nous faisons une course avec un plateau.
    Mon ancien nom veut dire « petit homme », et il ne faut plus le dire.
    Amélie Poulain fait mon métier à Montmartre.
    Je retiens dix commandes sans rien écrire.
    Le pourboire est le bienvenu.
    « Vous avez choisi ? »
    J'apporte l'addition.
    Je sers les clients en terrasse.`),
  card('cashier', 'Caissier', 'caixa (a pessoa)', ['Caissière', 'Hôte de caisse', 'Hôtesse de caisse'], `
    Une d'entre nous, Anna Sam, a raconté son métier dans un livre à succès.
    Une machine me remplace un peu plus chaque année.
    Je dis bonjour trois cents fois par jour.
    J'entends « bip » même dans mes rêves.
    Le code-barres illisible est mon cauchemar.
    « Vous avez la carte du magasin ? »
    Le client pressé soupire derrière toi.
    Je suis sur une chaise, et les produits marchent vers moi.
    Je te demande si tu veux un sac.
    Je prends ton argent au supermarché.`),
  card('hairdresser', 'Coiffeur', 'cabeleireiro, cabeleireira', ['Coiffeuse'], `
    Figaro, le héros de Beaumarchais, était un collègue barbier.
    Mes salons ont souvent un nom avec un jeu de mots, comme « Diminu'tif ».
    Je sais tout sur la vie du quartier.
    Quand tu dis « juste un peu », j'entends « beaucoup ».
    Je te montre l'arrière de ta tête dans un petit miroir.
    Je suis fermé le lundi.
    Mes ciseaux sont très chers.
    Je te demande si l'eau est trop chaude.
    Je fais des brushings et des couleurs.
    Tu sors de chez moi avec une nouvelle tête.`),
  card('photographer', 'Photographe', 'fotógrafo, fotógrafa', [], `
    Un des miens, Doisneau, a immortalisé un baiser devant l'hôtel de ville.
    Nicéphore Niépce a eu besoin de plusieurs heures pour son premier résultat.
    Je me lève à l'aube pour la bonne lumière.
    Je peux attendre un oiseau pendant trois jours.
    Aux mariages, je dis à tout le monde où se mettre.
    Cartier-Bresson parlait de « l'instant décisif ».
    Maintenant, tout le monde pense faire mon travail avec un téléphone.
    Je déteste les yeux rouges.
    « Souriez ! »
    J'ai toujours un appareil autour du cou.`),
  card('astronaut', 'Astronaute', 'astronauta', ['Spationaute', 'Cosmonaute'], `
    En France, on m'a donné un nom à part, avec le mot « espace ».
    Je grandis de quelques centimètres au travail.
    Thomas Pesquet a joué du saxophone au bureau.
    Je vois seize levers de soleil par jour.
    Je bois de l'eau faite avec mon urine.
    Mon entraînement se passe souvent dans une piscine.
    Je dors attaché au mur.
    Mon costume pèse plus de cent kilos.
    Neil Armstrong est le plus célèbre d'entre nous.
    Je flotte dans une station, loin de la Terre.`),
  card('librarian', 'Bibliothécaire', 'bibliotecário, bibliotecária', [], `
    Ne me confonds pas avec le libraire : moi, je ne vends rien.
    Casanova a fini sa vie en faisant mon métier dans un château.
    Je connais un système de chiffres inventé par un certain Dewey.
    Je sais où est chaque chose parmi des milliers.
    Je retrouve des tickets de métro entre deux pages.
    J'envoie un petit message quand tu es en retard.
    Mon royaume est silencieux.
    « Chut ! »
    Je lis des histoires aux petits le mercredi.
    Je prête des livres.`),
  card('judge', 'Juge', 'juiz, juíza', ['Magistrat', 'Magistrate'], `
    Salomon, qui voulait couper un bébé en deux, est mon modèle le plus ancien.
    Celui qui enquête, en France, s'appelle « d'instruction ».
    Je ne peux pas m'occuper d'un procès où est mon cousin.
    Au tennis, je suis sur la ligne.
    À la télé, je note des danseurs ou des chanteurs.
    Tout le monde se lève quand j'entre.
    En France, je n'ai pas vraiment de marteau.
    J'écoute les deux côtés.
    Les avocats me parlent avec beaucoup de respect.
    Au tribunal, c'est moi qui décide.`),
  card('accountant', 'Comptable', 'contador, contadora', ['Expert-comptable'], `
    En avril et en mai, ne me propose pas de sortir.
    Je sais tout sur ton entreprise, même ce que tu ne veux pas voir.
    Je garde tes papiers pendant dix ans.
    Un centime de différence m'empêche de dormir.
    On me trouve ennuyeux, mais on m'appelle quand ça va mal.
    « Vous avez le reçu ? »
    Débit à gauche, crédit à droite.
    Excel est mon meilleur ami.
    Je prépare le bilan de l'année.
    Mon métier, ce sont les chiffres.`),
  card('translator', 'Traducteur', 'tradutor, tradutora', ['Traductrice', 'Interprète'], `
    Un proverbe italien me traite de traître.
    Saint Jérôme est mon patron.
    On ne voit mon nom qu'en tout petit, à l'intérieur.
    Baudelaire a fait mon travail pour Edgar Poe.
    Les jeux de mots me rendent malade.
    Je connais bien les faux amis.
    Une machine me fait de la concurrence, et elle se trompe souvent.
    Je travaille seul, avec beaucoup de dictionnaires.
    Grâce à moi, tu as lu Dostoïevski.
    Je fais passer un texte d'une langue à une autre.`),
  card('lifeguard', 'Maître-nageur', 'salva-vidas', ['Maître nageur', 'Sauveteur', 'Sauveteuse', 'Maître-nageuse'], `
    Je suis payé pour regarder les vacanciers.
    À la télé, je cours au ralenti en rouge.
    Je hisse un drapeau vert, jaune ou rouge.
    « Ne cours pas au bord ! »
    À la piscine, je donne aussi des cours.
    Je suis bronzé avant tout le monde.
    J'ai un sifflet et des jumelles.
    Je suis assis sur une très haute chaise.
    Je connais le bouche-à-bouche.
    Si tu te noies, je plonge.`),
  card('baker', 'Boulanger', 'padeiro, padeira', ['Boulangère', 'Boulanger-pâtissier'], `
    Pendant la Révolution, on a donné mon nom au roi, ramené de Versailles.
    Marcel Pagnol a fait un film sur ma femme.
    En 1998, une loi a défini qui a le droit de porter mon nom.
    Quand tu rentres de soirée, je commence ma journée.
    J'ai de la farine jusque dans les cheveux.
    Dans un petit village, si je ferme, tout le monde est triste.
    Le levain est mon vieux compagnon.
    Je fais aussi des chaussons aux pommes.
    Le dimanche matin, la queue sort de mon magasin.
    Je fais le pain.`),
])
