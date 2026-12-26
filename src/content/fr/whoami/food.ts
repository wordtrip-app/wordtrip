import { card, cards } from './helpers.ts'

// 🕵️ Qui suis-je ? · Comida: dishes of France, Quebec, Belgium, Switzerland and North Africa, and
// everyday food. Ids are stable.

export const FOOD = cards('food', [
  card('croissant', 'Croissant', 'croissant', ['Croissant au beurre'], `
    On raconte que je suis né à Vienne, pas à Paris.
    Mon nom est aussi une forme de la lune.
    Ma pâte est pliée plusieurs fois avant d'aller au four.
    En Italie, j'ai un cousin qui s'appelle cornetto.
    Je laisse des miettes partout sur ta chemise.
    Si je suis droit, je suis souvent au beurre ; si je suis courbé, pas toujours.
    Certains me trempent dans leur café.
    Avec du jambon et du fromage, je deviens un repas.
    On m'achète le matin à la boulangerie.
    Je suis la viennoiserie la plus célèbre de France.`),
  card('baguette', 'Baguette', 'baguete', ['Baguette de tradition', 'Pain'], `
    Depuis 2022, l'Unesco protège mon savoir-faire.
    Le meilleur artisan qui me prépare fournit le président pendant un an.
    Harry Potter a un objet qui porte le même nom que moi.
    Le lendemain, je suis dure comme du bois.
    On demande souvent « bien cuite » ou « pas trop cuite ».
    J'ai des coups de lame sur le dos.
    On mange souvent mon bout sur le chemin de la maison.
    On me porte sous le bras.
    Je suis longue et fine, avec une croûte qui chante.
    Coupée en deux, avec du jambon et du beurre, je fais un sandwich parisien.`),
  card('crepe', 'Crêpe', 'crepe', ['Crêpes', 'Galette'], `
    J'ai ma fête à moi : la Chandeleur, le 2 février.
    Pour avoir de la chance, on tient une pièce dans une main et la poêle dans l'autre.
    Ma pâte aime se reposer une heure avant la cuisson.
    La première est souvent ratée.
    On boit du cidre avec moi.
    Au sarrasin, je suis salée.
    Avec de l'orange et de l'alcool, je m'appelle Suzette.
    On me fait sauter en l'air pour me retourner.
    Je viens de Bretagne.
    Je suis ronde, très fine, et j'adore le sucre ou le chocolat.`),
  card('fondue', 'Fondue', 'fondue', ['Fondue savoyarde', 'Fondue suisse'], `
    Celui qui perd son morceau de pain doit payer un gage.
    On frotte d'abord le plat avec une gousse d'ail.
    Au fond, il reste une croûte délicieuse : la religieuse.
    Il faut me remuer en faisant des huit.
    Je contiens du vin blanc.
    On me partage à plusieurs, tous autour de la même casserole.
    Il faut de très longues fourchettes.
    Je suis parfaite après une journée de ski.
    La Suisse et la Savoie se disputent ma recette.
    Je suis un plat de fromage chaud où on trempe du pain.`),
  card('raclette', 'Raclette', 'raclette', [], `
    Mon nom vient du verbe « racler ».
    Avant, les bergers me préparaient près du feu, dans la montagne.
    Le lendemain, tout le salon sent encore mon odeur.
    Il me faut un appareil spécial, posé au milieu de la table.
    Chacun a sa petite poêle.
    Les cornichons m'accompagnent toujours.
    Je suis née dans le canton du Valais.
    On me mange en hiver, entre amis.
    Je coule sur des pommes de terre et de la charcuterie.
    Je suis un fromage fondu, mais je ne suis pas une fondue.`),
  card('ratatouille', 'Ratatouille', 'ratatouille', [], `
    Je suis meilleure réchauffée le lendemain.
    Autrefois, j'étais un plat de pauvres.
    Mon nom a longtemps voulu dire « mauvais ragoût ».
    On me sert chaude ou froide.
    Je viens de Nice.
    Je ne contiens aucune viande.
    Je sens le thym et l'huile d'olive.
    J'ai le goût de l'été : tomates, poivrons, oignons.
    Il me faut aussi des courgettes et des aubergines.
    Un petit rat de Pixar m'a rendue célèbre dans le monde entier.`),
  card('poutine', 'Poutine', 'poutine', [], `
    Un restaurateur a dit que j'allais faire un « maudit dégât ».
    Je suis née à la campagne dans les années cinquante.
    On me mange souvent à trois heures du matin.
    Mes grains doivent faire « couic » sous la dent.
    Mon nom ressemble à celui d'un président russe.
    Je ne suis pas bonne pour ton régime.
    On m'aime surtout quand il fait moins vingt.
    Une sauce brune me couvre.
    Je suis faite avec des frites et du fromage en grains.
    Je suis le plat le plus connu du Québec.`),
  card('couscous', 'Couscous', 'cuscuz marroquino', [], `
    L'Unesco m'a reconnu pour quatre pays à la fois.
    Dans mon pays d'origine, je suis le plat du vendredi.
    La semoule est ma base.
    On me cuit à la vapeur, dans un pot à deux étages.
    Les Français me mettent parmi leurs plats préférés.
    Traditionnellement, on me mange avec la main droite.
    Au Brésil, un plat de maïs porte presque mon nom.
    J'ai des pois chiches, des carottes et des navets.
    Royal, j'ai de l'agneau, du poulet et de la merguez.
    Je viens du Maghreb.`),
  card('macaron', 'Macaron', 'macaron', ['Macarons'], `
    J'ai une collerette, comme une robe ancienne.
    Je suis très difficile à réussir à la maison.
    Je suis venu d'Italie, mais c'est Paris qui m'a rendu élégant.
    J'existe à la rose, à la pistache, à la framboise.
    On me vend dans de très jolies boîtes.
    Je coûte cher pour ma taille.
    Je suis fait avec de la poudre d'amande.
    Ne me confonds pas avec les pâtes au fromage.
    J'ai deux coques et une crème au milieu.
    Je suis un petit gâteau rond de toutes les couleurs.`),
  card('creme-brulee', 'Crème brûlée', 'crème brûlée', [], `
    Amélie Poulain adore me casser avec sa cuillère.
    Il me faut un petit chalumeau.
    L'Espagne a une cousine à moi, la catalane.
    On me prépare la veille.
    J'ai besoin de jaunes d'œufs, pas de blancs.
    On me sert dans un petit plat rond, pas profond.
    Je sens la vanille.
    Je suis froide dedans et chaude dessus.
    Ma surface craque comme de la glace fine.
    Je suis un dessert au caramel, et mon nom dit qu'on m'a mis le feu.`),
  card('quiche', 'Quiche lorraine', 'quiche lorraine', ['Quiche'], `
    Mon nom vient peut-être de l'allemand Kuchen.
    Les puristes refusent le fromage dans ma recette.
    Je suis idéale pour un pique-nique.
    Avec une salade verte, je fais un déjeuner complet.
    On me mange chaude, tiède ou froide.
    J'ai une version végétarienne aux poireaux.
    Ma pâte est brisée, mais elle va très bien.
    Des œufs et de la crème remplissent mon ventre.
    Mes lardons viennent du cochon.
    Je suis la tarte salée de l'est de la France.`),
  card('escargots', 'Escargots', 'escargots (caracóis)', ['Escargot'], `
    Il faut nous laisser jeûner plusieurs jours avant la recette.
    On nous ramasse après la pluie.
    Pour nous manger, il faut une petite pince et une fourchette à deux dents.
    On nous commande souvent par six ou par douze.
    Les touristes nous goûtent pour pouvoir le raconter.
    Nous sommes une spécialité de Bourgogne.
    Le meilleur, c'est la sauce : beurre, ail et persil.
    Au jardin, nous mangeons tes salades.
    Nous portons notre maison sur le dos.
    Nous ne sommes vraiment pas rapides.`),
  card('maple-syrup', "Sirop d'érable", 'xarope de bordo (maple syrup)', ['Érable'], `
    Des voleurs ont pris trois mille tonnes de moi en 2012.
    Un pays garde une réserve stratégique de moi, comme du pétrole.
    Les peuples autochtones m'ont découvert les premiers.
    Il faut des nuits froides et des jours doux pour m'obtenir.
    Quarante litres de sève donnent un seul litre de moi.
    On me verse chaud sur la neige pour faire de la tire.
    On me fête au printemps, dans les cabanes à sucre.
    Je coule sur les crêpes du matin.
    La feuille de mon arbre est sur un drapeau.
    Je suis sucré, brun, liquide, et je viens du Québec.`),
  card('onion-soup', "Soupe à l'oignon", 'sopa de cebola', ['Soupe'], `
    Je soigne les fins de fête depuis des siècles.
    Les travailleurs des Halles me mangeaient avant l'aube.
    Celui qui me prépare pleure au début.
    Je demande de la patience : tout doit dorer lentement.
    Un peu de vin blanc me fait du bien.
    Je brûle toujours la langue des gens pressés.
    On me sert dans un bol qui sort du four.
    Une tranche de pain flotte sur moi.
    Je porte un chapeau de fromage gratiné.
    Je suis liquide, chaude, et mon légume fait pleurer.`),
  card('camembert', 'Camembert', 'camembert', [], `
    Dalí a pensé à moi quand il a peint ses montres molles.
    On dit que Marie Harel m'a inventé pendant la Révolution.
    Pendant la Première Guerre mondiale, on m'envoyait aux soldats.
    Les Français donnent mon nom aux graphiques ronds.
    Je continue de vivre dans le frigo, et ça se sent.
    On peut me mettre au four avec du miel.
    J'ai une croûte blanche comme du velours.
    Ma boîte est en bois léger.
    Je viens de Normandie, le pays des vaches.
    Je suis un fromage rond et mou, cousin du brie.`),
  card('waffle', 'Gaufre', 'waffle', ['Gaufres'], `
    Au Moyen Âge, on me vendait devant les églises.
    Celle de Liège n'est pas la même que celle de Bruxelles.
    L'odeur de mon stand te suit dans toute la rue.
    Des touristes me couvrent de fraises et de chantilly.
    En Belgique, on me mange debout, avec les doigts.
    Je suis croustillante dehors et douce dedans.
    Mon nom a donné « gaufrette ».
    Je n'ai pas besoin de poêle, mais d'un fer spécial.
    Le sucre glace me fait une petite neige.
    J'ai des carrés partout, comme une grille.`),
  card('champagne', 'Champagne', 'champanhe', [], `
    Un moine, dom Pérignon, a une statue grâce à moi.
    Mes bouteilles dorment des années dans des caves de craie.
    Les gagnants de Formule 1 me gaspillent.
    Une marraine casse ma bouteille contre un bateau neuf.
    On me boit dans une flûte, mais pas pour jouer de la musique.
    Il faut me servir très frais.
    Mon bouchon part comme une balle.
    À minuit, le 31 décembre, je suis partout.
    Mes bulles montent au nez.
    Je suis un vin de fête qui vient d'une seule région, près de Reims.`),
  card('egg', 'Œuf', 'ovo', ['Œufs', 'Oeufs'], `
    Mon pluriel ne se prononce pas comme mon singulier.
    On me cache dans le jardin, une fois par an.
    Pour savoir si je suis frais, mets-moi dans l'eau.
    Selon le temps de cuisson, je suis à la coque, mollet ou dur.
    « Va te faire cuire... » moi, dit-on à quelqu'un qui nous énerve.
    Avec de l'huile et de la moutarde, je deviens mayonnaise.
    Je suis fragile : ne me laisse pas tomber.
    On me casse pour faire une omelette.
    J'ai un blanc et un jaune.
    Une poule me fabrique presque chaque jour.`),
  card('apple', 'Pomme', 'maçã', ['Pommes'], `
    Isaac Newton me doit une grande idée.
    J'ai causé des problèmes à Adam et Ève.
    Guillaume Tell m'a percée sur la tête de son fils.
    « Tomber dans... », c'est s'évanouir, et je suis dedans.
    La tarte Tatin est née d'une erreur avec moi.
    En Normandie, je deviens du cidre.
    New York est ma grosse sœur.
    Un légume qui pousse sous la terre a pris mon nom.
    Une de moi par jour éloigne le médecin.
    Je suis rouge, verte ou jaune, et Blanche-Neige me regrette.`),
  card('lemon', 'Citron', 'limão-siciliano (o amarelo)', ['Citrons'], `
    À Menton, une fête me transforme en statues géantes, en février.
    Je protégeais les marins du scorbut.
    On écrit des messages secrets avec mon jus.
    Au Québec, une mauvaise voiture porte mon nom.
    Pressé, je suis une boisson de terrasse.
    J'empêche la pomme coupée de noircir.
    Ma cousine verte s'appelle lime.
    On me met en rondelle dans le thé.
    Avec une meringue, je fais une tarte excellente.
    Je suis jaune et très acide.`),
  card('pineapple', 'Ananas', 'abacaxi', [], `
    Louis XV me faisait pousser à Versailles, sous des vitres.
    J'étais autrefois un signe de grande richesse.
    Mon nom vient d'une langue indigène d'Amérique du Sud.
    Il me faut plus d'un an pour être prêt.
    J'attaque un peu la langue si tu me manges trop.
    Sur une pizza, je crée des disputes.
    Bob l'éponge habite dans moi.
    Je porte une couronne de feuilles.
    Ma peau pique et a des dessins réguliers.
    Je suis un fruit tropical, jaune à l'intérieur.`),
  card('garlic', 'Ail', 'alho', [], `
    Mon vieux pluriel, « aulx », ne sert presque plus.
    On m'accroche en tresses dans les marchés du Midi.
    Enlève mon petit germe vert si tu veux mieux dormir.
    Frotté sur du pain grillé, je parfume la soupe de poissons.
    Je fais des gousses, pas des graines.
    Avec de l'huile d'olive, je deviens aïoli.
    Je suis très bon pour le cœur, dit-on.
    Les vampires me détestent.
    Je donne une haleine terrible.
    Mon nom n'a que trois lettres.`),
  card('honey', 'Miel', 'mel', [], `
    On m'a trouvé dans des tombes d'Égypte, encore bon.
    Il faut des millions de fleurs pour un seul pot de moi.
    À Paris, on me produit même sur le toit de l'Opéra.
    Je calme la gorge, avec du citron et de l'eau chaude.
    De lavande, je viens de Provence.
    Quand il fait froid, je deviens dur.
    Je suis la base du pain d'épices.
    « Lune de... », dit-on des jeunes mariés, et je suis là.
    Les ours feraient tout pour moi.
    Les abeilles me fabriquent dans leur ruche.`),
  card('coffee', 'Café', 'café', ['Expresso', 'Petit noir'], `
    Une légende parle d'une chèvre éthiopienne trop joyeuse.
    Voltaire me buvait des dizaines de fois par jour.
    Je suis aussi un lieu, avec une terrasse et des chaises.
    Allongé, serré, noisette : tu choisis.
    On me sert avec un petit carré de chocolat.
    Je suis d'abord un fruit rouge, puis un grain vert, puis un grain brun.
    Le Brésil est mon plus gros producteur.
    Si tu me prends le soir, tu comptes les moutons.
    Avec du lait chaud, je deviens crème.
    Je suis noir et je réveille tout le monde le matin.`),
  card('chocolate', 'Chocolat', 'chocolate', [], `
    J'ai d'abord été une boisson amère avec du piment.
    La reine Anne d'Autriche m'a mis à la mode à la cour de France.
    Je suis un poison pour les chiens.
    À Pâques, je prends la forme d'une cloche.
    Les Suisses et les Belges se battent pour me faire mieux.
    Je me cache dans un petit pain, mais le Sud-Ouest m'y cache sous un autre nom.
    Une médaille de bronze porte aussi mon nom, pour rire.
    Fondu, je tache tout.
    Je viens du cacao.
    Je suis noir, au lait ou blanc.`),
  card('ice-cream', 'Glace', 'sorvete', ['Glaces', 'Crème glacée'], `
    Au Québec, on préfère me donner un nom avec le mot « crème ».
    Marco Polo m'a ramenée de Chine, dit une légende pas très vraie.
    À Paris, on fait la queue pour moi sur l'île Saint-Louis.
    Mon autre sens te regarde le matin dans la salle de bains.
    Italienne, je suis plus molle et je tourne.
    Sans lait, je m'appelle sorbet.
    Trois boules de moi, c'est beaucoup.
    Il faut me manger vite au soleil.
    Je tiens dans un cornet.
    Je suis froide, sucrée, et les enfants m'aiment l'été.`),
  card('strawberry', 'Fraise', 'morango', ['Fraises'], `
    Mes graines sont dehors, pas dedans.
    « Ramener sa... », c'est parler quand personne n'a rien demandé.
    Un officier appelé Frézier m'a rapportée du Chili.
    Le dentiste a un outil terrible qui porte mon nom.
    Celle qui s'appelle gariguette est la plus chic.
    J'aime la crème et le sucre.
    Au printemps, je remplis les marchés.
    Tagada, je suis un bonbon rose.
    On fait de moi la confiture préférée des enfants.
    Je suis petite, rouge, avec une tête verte.`),
  card('wine', 'Vin', 'vinho', ['Vin rouge', 'Vin blanc'], `
    Pasteur a étudié mes maladies.
    Un spécialiste me regarde, me sent, me goûte… et me crache.
    « Mettre de l'eau dans... », c'est devenir plus raisonnable.
    À table, il ne faut jamais remplir mon verre jusqu'en haut.
    Ma couleur dépend de la peau.
    En novembre, le Beaujolais nouveau arrive avec moi.
    Je vieillis mieux que les gens.
    Je dors dans une cave et dans des tonneaux.
    Bordeaux et Bourgogne sont mes grandes régions.
    Je suis fait avec du raisin.`),
  card('rice', 'Riz', 'arroz', [], `
    La Camargue est ma région française, avec ses chevaux blancs.
    J'aime avoir les pieds dans l'eau.
    On me jette sur les mariés à la sortie de l'église.
    En dessert, je cuis dans du lait avec de la vanille.
    Au Sénégal, je suis la base du thiéboudienne.
    Je suis la base de la cuisine de la moitié du monde.
    On me lave avant de me cuire.
    Au Japon, je sers à faire les sushis.
    J'ai des grains longs ou ronds.
    Au Brésil, je vis avec les haricots.`),
  card('milk', 'Lait', 'leite', [], `
    « Soupe au... », dit-on de quelqu'un qui se fâche vite.
    Il ne faut jamais me quitter des yeux sur le feu.
    Louis Pasteur a donné son nom à ma façon de durer.
    On me trouve demi-écrémé, avec un bouchon bleu.
    Les bébés ne connaissent que moi.
    Il y en a de coco, d'amande ou de soja.
    Je deviens yaourt, beurre ou crème.
    Je suis le premier ingrédient du fromage.
    Avec des céréales, je fais un petit-déjeuner.
    Je suis blanc et je viens de la vache.`),
])
