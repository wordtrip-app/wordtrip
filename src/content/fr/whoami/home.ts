import { card, cards } from './helpers.ts'

// 🕵️ Qui suis-je ? · Objetos de casa. The names used in Quebec count too. Ids are stable.

export const HOME = cards('home', [
  card('refrigerator', 'Réfrigérateur', 'geladeira · no dia a dia: frigo', ['Frigo', 'Frigidaire'], `
    Une vieille marque américaine est devenue un de mes noms.
    Je ne dors jamais, même quand tu pars en vacances.
    On m'ouvre, on regarde, on me ferme, et on recommence.
    J'aime les aimants et les dessins d'enfants.
    La nuit, je fais un petit bruit dans la cuisine.
    Ma lumière s'allume quand tu as faim.
    Les légumes ont un tiroir chez moi.
    Mon voisin du haut est encore plus froid que moi.
    Le lait et le beurre habitent dans ma porte.
    Je garde ta nourriture au froid.`),
  card('oven', 'Four', 'forno', [], `
    Un spectacle raté porte mon nom.
    « On ne peut pas être à... et au moulin », dit le proverbe.
    Il faut souvent me préchauffer dix minutes.
    Je me nettoie moi-même, si je suis moderne.
    Mon frère rapide marche avec des ondes.
    Le boulanger se lève la nuit pour moi.
    Ma porte est en verre, pour surveiller.
    Attention, mets des gants !
    Le thermostat 6, c'est 180 degrés.
    Je cuis les gâteaux, les pizzas et les gratins.`),
  card('toaster', 'Grille-pain', 'torradeira', ['Toasteur', 'Grille pain'], `
    Dans les dessins animés, je lance mon repas jusqu'au plafond.
    Un tiroir garde toutes mes miettes.
    Mon bouton va de 1 à 6, et personne n'est d'accord.
    Ne mets jamais une fourchette dans moi !
    Au Québec, on me donne un nom presque anglais.
    J'ai souvent deux fentes.
    Je travaille surtout entre sept et neuf heures.
    Si tu m'oublies, ça sent le brûlé.
    Je rends les tartines croustillantes.
    Mon nom, c'est un verbe et un aliment, avec un trait d'union.`),
  card('washing-machine', 'Machine à laver', 'máquina de lavar · no Quebec: laveuse', ['Lave-linge', 'Laveuse', 'Machine'], `
    On me soupçonne de manger une chaussette sur deux.
    J'ai une fenêtre ronde comme un bateau.
    Je peux faire rétrécir ton pull préféré.
    À la fin, je tourne si vite que je tremble.
    Un chat aime bien me regarder travailler.
    J'ai un tiroir pour la lessive.
    Ne mélange pas le rouge et le blanc !
    À Paris, beaucoup de gens me retrouvent dans un magasin du quartier.
    Les jeans sales connaissent bien mon tambour.
    Je rends tes vêtements propres.`),
  card('vacuum-cleaner', 'Aspirateur', 'aspirador de pó · no Quebec: balayeuse', ['Balayeuse', 'Aspi'], `
    Les chiens me prennent pour un monstre.
    Des pièces de monnaie finissent parfois dans mon ventre.
    Mon premier modèle voyageait sur une voiture à cheval.
    Le voisin du dessous m'entend le dimanche.
    J'ai un long tuyau, comme une trompe.
    Ma version ronde se promène toute seule.
    Il faut vider mon sac ou mon bac.
    Mon fil est toujours trop court.
    Les tapis et moi, c'est une vieille histoire.
    J'avale la poussière.`),
  card('iron', 'Fer à repasser', 'ferro de passar roupa', ['Fer'], `
    Je me repose debout, jamais couché.
    Je crache de la vapeur comme un petit dragon.
    Je déteste la soie et j'aime le coton.
    Beaucoup de gens partent en voyage en se demandant si je suis éteint.
    Si tu m'oublies, je laisse une marque en triangle.
    Je travaille sur une planche.
    Je suis un métal qui a pris un métier.
    Les cols de chemise sont ma spécialité.
    J'ai une pointe et une semelle, mais je ne suis pas une chaussure.
    J'enlève les plis.`),
  card('corkscrew', 'Tire-bouchon', 'saca-rolhas', ['Tire bouchon', 'Sommelier'], `
    Sans moi, un pique-nique peut devenir une tragédie.
    Je danse toujours en tournant.
    Un petit cochon a la queue de la même forme que moi.
    Les bouteilles à vis me mettent au chômage.
    Un garçon de café me garde dans sa poche.
    Certains modèles lèvent les bras comme un gymnaste.
    Un escalier en spirale peut porter mon nom.
    À la fin de mon travail, on entend « pop ! ».
    Le liège n'a pas peur de moi, mais il devrait.
    J'ouvre les bouteilles de vin.`),
  card('dishwasher', 'Lave-vaisselle', 'lava-louças', ['Lave vaisselle'], `
    Chaque famille a un expert qui range mieux que les autres dans moi.
    Une femme, Joséphine Cochrane, m'a inventé pour protéger ses assiettes.
    Je consomme moins d'eau qu'une personne à l'évier.
    J'ai besoin de sel, mais je ne mange pas.
    Qui va me vider ? C'est la grande question du matin.
    Les couteaux dorment la pointe en bas chez moi.
    Ne mets pas ta poêle en fer dans moi !
    Une petite pastille me suffit.
    J'ai mis fin à beaucoup de disputes après le dîner.
    Je nettoie les assiettes et les verres tout seul.`),
  card('bed', 'Lit', 'cama', [], `
    La Seine en a un, comme tous les fleuves.
    Louis XIV recevait des gens importants dans le sien.
    Trois lettres suffisent pour m'écrire.
    « Comme on fait son..., on se couche », dit le proverbe.
    Superposé, je fais rêver les enfants.
    J'ai une tête et des pieds, mais je ne marche pas.
    Les monstres habitent dessous.
    Le lundi matin, tu ne veux pas me quitter.
    Je porte un matelas et des draps.
    Tu passes un tiers de ta vie sur moi.`),
  card('pillow', 'Oreiller', 'travesseiro', [], `
    La petite souris passe sous moi quand une dent tombe.
    En été, tu cherches toujours mon côté frais.
    On me serre très fort après une histoire d'amour triste.
    Une partie de ton visage a donné mon nom.
    Les confidences qu'on fait près de moi sont secrètes.
    Dans les soirées pyjama, je deviens une arme.
    Je suis parfois rempli de plumes.
    Dans l'avion, je suis minuscule.
    Je porte une taie.
    Tu poses ta tête sur moi pour dormir.`),
  card('duvet', 'Couette', 'edredom · no Quebec: douillette', ['Douillette', 'Duvet'], `
    Les petites filles en portent deux dans les cheveux.
    Mettre ma housse est un vrai sport.
    En France, je suis arrivée des pays du Nord.
    Dans un couple, l'un me vole toujours à l'autre.
    Je suis légère, mais je tiens très chaud.
    Le dimanche de pluie, on reste sous moi.
    Je suis pleine de plumes ou de fibres.
    Ma saison, c'est l'hiver.
    J'ai remplacé les vieilles couvertures.
    Je couvre tout le lit.`),
  card('mirror', 'Miroir', 'espelho', ['Glace'], `
    Alice m'a traversé pour visiter un autre monde.
    Dans un château près de Paris, une galerie entière porte mon nom.
    Me casser, c'est sept ans de malheur.
    Je confonds toujours la gauche et la droite.
    Les vampires ne s'intéressent pas à moi.
    Une reine jalouse me pose toujours la même question.
    Je ne mens jamais, et c'est bien le problème.
    Je rends les petites pièces plus grandes.
    Après la douche, je ne vois plus rien.
    Tu te regardes dans moi.`),
  card('toothbrush', 'Brosse à dents', 'escova de dentes', ['Brosse'], `
    Il faut me changer tous les trois mois.
    Me laisser chez quelqu'un, c'est une preuve d'amour sérieux.
    On m'oublie souvent quand on fait sa valise.
    Certaines de moi ont une batterie.
    Je vis dans un verre.
    Deux minutes avec moi, c'est l'idéal.
    On ne me prête à personne.
    J'ai une tête, un manche et des poils.
    Ma meilleure amie est dans un tube et sent la menthe.
    Je travaille dans ta bouche.`),
  card('towel', 'Serviette', 'toalha', ['Serviette de bain'], `
    Je suis aussi le sac d'un professeur ou d'un avocat.
    Sur la plage, je sers à réserver une place.
    À table, je suis petite et en papier ou en tissu.
    « Il ne faut pas mélanger les torchons et... », dit-on, et c'est moi.
    Plus je sèche, plus je suis mouillée.
    À l'hôtel, on me plie parfois en forme de cygne.
    Certains me gardent en souvenir, mais c'est du vol.
    Un chanteur demande aux gens de me faire tourner en l'air.
    Autour de la taille, je protège ta pudeur.
    Je t'attends à la sortie de la douche.`),
  card('umbrella', 'Parapluie', 'guarda-chuva', ['Pépin'], `
    M'ouvrir dans la maison porte malheur.
    Un film musical de Jacques Demy se passe dans une boutique de moi, à Cherbourg.
    On m'oublie dans le métro plus que tout autre objet.
    Quand il y a du vent, je me retourne.
    Mary Poppins voyage grâce à moi.
    Mon surnom est aussi la petite graine d'une pomme.
    Mon frère de la plage protège du soleil.
    J'ai des baleines, mais je ne vis pas dans la mer.
    En Bretagne, on dit que je ne sers qu'aux touristes.
    Je te garde au sec quand le ciel est gris.`),
  card('clock', 'Horloge', 'relógio de parede', ['Pendule'], `
    Baudelaire m'a appelée « dieu sinistre ».
    Celle du musée d'Orsay est énorme, et on voit Paris à travers.
    Biologique, je suis dans ton corps.
    À la gare, tout le monde me regarde.
    Deux fois par an, il faut me corriger.
    Ma cousine suisse fait « coucou ».
    La nuit, mon bruit régulier rend fou.
    Ma petite sœur vit sur ton poignet.
    J'ai des aiguilles, mais je ne couds pas.
    Je suis au mur et je donne l'heure.`),
  card('sofa', 'Canapé', 'sofá · no Quebec: divan, sofa', ['Sofa', 'Divan'], `
    Je suis aussi une petite tranche de pain pour l'apéritif.
    Les pièces de monnaie disparaissent entre mes coussins.
    Quand on se dispute, l'un des deux dort sur moi.
    Le chat fait ses griffes sur mon côté.
    Un psychanalyste a besoin d'un de mes cousins.
    Le livreur ne sait jamais comment me passer par la porte.
    Convertible, j'accueille les amis.
    J'ai deux ou trois places.
    La télé est en face de moi.
    Tout le salon tourne autour de moi.`),
  card('remote-control', 'Télécommande', 'controle remoto', ['Zapette', 'Manette'], `
    Celui qui me tient a le pouvoir dans la famille.
    Je suis souvent cachée sous un coussin.
    Mes piles meurent toujours au mauvais moment.
    J'ai cinquante boutons, et tu en utilises cinq.
    À l'hôtel, je suis l'objet le plus sale de la chambre.
    Le verbe « zapper » est né avec moi.
    Je tiens dans une main.
    Grâce à moi, plus personne ne se lève.
    Je monte et je baisse le son.
    Je change les chaînes de la télé.`),
  card('scissors', 'Ciseaux', 'tesoura', ['Paire de ciseaux'], `
    On ne nous offre pas en cadeau : ça coupe l'amitié.
    Au singulier, nous sommes l'outil du sculpteur.
    Les gauchers ont besoin d'un modèle spécial.
    À l'école, nos bouts sont ronds.
    Il ne faut jamais courir avec nous.
    La pierre nous bat, mais nous battons la feuille.
    Un homme très triste de Tim Burton nous a au bout des bras.
    Le couturier nous garde près de lui.
    Nous sommes deux lames, toujours ensemble.
    Nous coupons le papier et les cheveux.`),
  card('broom', 'Balai', 'vassoura', ['Balais'], `
    « Du... ! » crie-t-on pour chasser quelqu'un.
    Avoir vingt..., en argot, c'est avoir vingt ans.
    Un voisin fâché tape au plafond avec moi.
    Mickey a eu de gros problèmes avec des centaines de moi.
    Je me range derrière la porte.
    J'ai une longue jambe et des cheveux raides.
    La pelle est ma partenaire.
    Je ne fais pas de bruit, au contraire de mon rival électrique.
    Les sorcières me conduisent sans permis.
    Je pousse la poussière.`),
  card('key', 'Clé', 'chave', ['Clef', 'Clés'], `
    J'ai deux orthographes, et les deux sont correctes.
    En musique, je suis au début de la partition.
    Des amoureux m'ont jetée dans la Seine depuis un pont.
    « Mettre... sous la porte », c'est faire faillite.
    USB, je garde tes fichiers.
    Barbe-Bleue m'a donnée à sa femme, avec une interdiction.
    Je suis toujours tout au fond de ton sac.
    On me laisse parfois sous le paillasson.
    Mon double est chez la voisine.
    J'ouvre et je ferme la porte.`),
  card('candle', 'Bougie', 'vela', ['Bougies', 'Chandelle'], `
    Une voiture à essence a besoin de plusieurs de moi.
    Une ville d'Algérie m'a donné son nom.
    Avant l'électricité, je coûtais cher.
    Je pleure sans être triste.
    Quand le courant est coupé, on me cherche partout.
    Parfumée, je suis un cadeau facile.
    Pour faire un vœu, il faut me souffler.
    Je rends un dîner romantique.
    Chaque année, il y en a une de plus sur ton gâteau.
    J'ai une mèche et je suis en cire.`),
  card('frying-pan', 'Poêle', 'frigideira', ['Poêle à frire'], `
    Au masculin, je chauffe la maison ; au féminin, je travaille dans la cuisine.
    Raiponce me préfère à une épée.
    Mon manche dépasse, attention aux enfants !
    Un revêtement noir m'aide beaucoup.
    Ne me gratte pas avec du métal.
    Je fais chanter le beurre.
    On me tient d'une main pour la Chandeleur.
    Je suis plate, pas comme la casserole.
    Les steaks et les omelettes me connaissent.
    Je sers à faire frire.`),
  card('curtain', 'Rideau', 'cortina', ['Rideaux'], `
    En fer, j'ai coupé l'Europe en deux.
    Au théâtre, tout commence quand je me lève.
    Un assassin de Hitchcock m'a ouvert dans une douche.
    Un enfant se cache derrière moi, mais on voit ses pieds.
    Le chat grimpe sur moi.
    Je suis pendu, mais je ne souffre pas.
    Les voisins curieux me poussent un peu du doigt.
    Je glisse sur une tringle.
    Le soir, on me tire.
    Je suis un tissu devant la fenêtre.`),
  card('hanger', 'Cintre', 'cabide', [], `
    En architecture, je suis la courbe d'une voûte.
    À l'hôtel, je suis parfois attaché pour qu'on ne me vole pas.
    Il y a toujours trop de moi, ou pas assez.
    J'ai un seul crochet et deux épaules.
    En fil de fer, je répare un peu tout.
    Le pressing me donne gratuitement.
    Avec moi, pas besoin de repasser.
    Je peux avoir des pinces pour les pantalons.
    Je vis dans l'armoire, avec tous mes frères.
    Je porte tes chemises et tes vestes.`),
  card('doorbell', 'Sonnette', 'campainha', ['Sonnerie'], `
    Un serpent dangereux a la mienne au bout de la queue.
    Les enfants m'utilisent et partent en courant.
    Le facteur de l'histoire s'en sert toujours deux fois.
    Sur un vélo, je suis petite et je fais « dring ».
    À Paris, un code m'a souvent remplacée.
    Le chien m'entend et devient fou.
    Je fais « ding dong ».
    Mon nom est écrit à côté d'un autre : le tien.
    Il suffit d'un doigt.
    Je dis que quelqu'un attend devant la porte.`),
  card('trash-can', 'Poubelle', 'lixeira', ['Poubelles', 'Corbeille'], `
    Mon nom est celui d'un homme : c'était un préfet de Paris.
    Il a obligé chaque immeuble à m'avoir, en 1884.
    La jaune et la verte ne mangent pas la même chose.
    Sur ton ordinateur, je garde les fichiers un moment.
    Les ratons laveurs me visitent la nuit.
    En été, je sens mauvais.
    C'est à toi de me descendre ce soir !
    J'ai un couvercle et souvent une pédale.
    Je porte un sac en plastique.
    On jette tout dans moi.`),
  card('light-bulb', 'Ampoule', 'lâmpada', [], `
    Je suis aussi une bulle douloureuse sur ton pied après une longue marche.
    Dans une caserne américaine, l'une de moi brille depuis 1901.
    Dans les bandes dessinées, je suis une bonne idée.
    Combien de personnes faut-il pour me changer ? C'est une vieille blague.
    Avant de me toucher, coupe le courant.
    LED, je dure des années.
    J'ai un culot, mais je suis polie.
    Je suis en verre et très fragile.
    Edison m'a rendue célèbre.
    Je me visse au plafond et j'éclaire la pièce.`),
  card('toilet-paper', 'Papier toilette', 'papel higiênico', ['Papier hygiénique', 'PQ', 'Papier wc'], `
    Au début de la pandémie, on s'est battu pour moi.
    Dessus ou dessous ? Les familles se disputent encore.
    On ne pense à moi que quand je manque.
    Deux lettres, un P et un Q, sont mon surnom familier.
    À Halloween, je fais une très bonne momie.
    Mon cœur est un tube en carton.
    J'ai deux, trois ou quatre épaisseurs.
    Les petits chiens des publicités adorent me dérouler.
    On m'achète par douze.
    Je vis dans la plus petite pièce de la maison.`),
  card('glass', 'Verre', 'copo (e também vidro)', ['Verres'], `
    Je suis un objet et aussi une matière.
    Mon nom se prononce comme celui d'une couleur et d'un animal du jardin.
    Cendrillon a perdu une chaussure faite de moi, dit-on.
    Quand on m'invite « à prendre... », c'est pour passer un moment ensemble.
    Je suis à moitié plein ou à moitié vide : à toi de voir.
    J'ai parfois un pied, mais une seule jambe.
    À la cantine, les enfants lisent leur « âge » sur mon fond.
    On me lève pour dire « santé ! ».
    Si tu me lâches, balaie vite.
    On boit dans moi.`),
])
