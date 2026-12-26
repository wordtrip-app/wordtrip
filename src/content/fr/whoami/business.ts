import { card, cards } from './helpers.ts'

// 🕵️ Qui suis-je ? · Negócios e finanças. Ids are stable.

export const BUSINESS = cards('business', [
  card('invoice', 'Facture', 'fatura, nota (a conta a pagar)', ['Factures'], `
    « Qui va payer... ? », demande-t-on après une crise, et c'est moi.
    J'ai un numéro, une date et souvent un taux de TVA.
    Je peux être salée sans avoir de goût.
    Le comptable me garde dix ans.
    J'arrive toujours après le travail, jamais avant.
    Le devis est mon grand frère : il passe le premier.
    Le client espère que je vais me perdre à la poste.
    D'électricité, je grimpe en hiver.
    En bas, tu lis « total à payer ».
    Je dis combien tu dois et pourquoi.`),
  card('mortgage', 'Crédit immobilier', 'financiamento imobiliário', ['Prêt immobilier', 'Hypothèque', 'Crédit'], `
    Je vais probablement vivre avec toi plus longtemps que ton chien.
    Au Québec, mon nom commence par un h.
    On me signe pour vingt ou vingt-cinq ans.
    Il te faut un apport, des papiers et de la patience.
    La banque veut aussi une assurance, si tu meurs.
    Fixe ou variable ? Réfléchis bien.
    Un notaire est là le jour où je commence.
    Avec moi, tu dis « chez moi », mais la banque sourit.
    Je prends environ un tiers de ton salaire chaque mois.
    Je t'aide à acheter une maison.`),
  card('budget', 'Budget', 'orçamento', [], `
    Je viens de l'anglais, qui m'avait pris à l'ancien français « bougette », un petit sac.
    Les députés se disputent sur moi chaque automne.
    Un film à gros... coûte des millions, et je manque dans la phrase.
    On m'établit le 1er janvier et on m'oublie le 15.
    Un tableau à deux colonnes me suffit.
    Les imprévus sont mes ennemis.
    Pour les vacances, on me dépasse presque toujours.
    « Ce n'est pas dans... », répond le patron.
    Je t'aide à ne pas finir le mois à zéro.
    Je prévois l'argent qui entre et l'argent qui sort.`),
  card('profit', 'Bénéfice', 'lucro', ['Profit', 'Bénéfices', 'Profits'], `
    Le doute m'a aussi, dans une phrase célèbre.
    Je suis la dernière ligne, celle que tout le monde regarde.
    Une association ne me cherche pas.
    Les actionnaires m'attendent avec le sourire.
    Quand je suis trop grand, on parle de moi au journal télévisé.
    L'État prend une partie de moi.
    Pour m'augmenter, on vend plus ou on dépense moins.
    Une jeune entreprise peut m'attendre pendant des années.
    Je suis le contraire de la perte.
    Je suis ce qui reste quand on a tout payé.`),
  card('salary', 'Salaire', 'salário', ['Paie', 'Paye', 'Salaires'], `
    Mon origine est le sel des soldats romains, raconte-t-on.
    En France, on ne parle pas de moi à table.
    Brut, je suis beau ; net, je suis triste.
    Le film « Le ... de la peur » parle d'un camion d'explosifs, et je suis dans son titre.
    Un treizième comme moi arrive parfois en décembre.
    Je disparais toujours avant le 30.
    Le SMIC est mon niveau le plus bas.
    On me discute pendant l'entretien d'embauche.
    Je suis écrit sur une fiche.
    Ton employeur me verse chaque mois.`),
  card('tax', 'Impôt', 'imposto', ['Impôts', 'Taxe'], `
    Il n'y a que deux choses certaines : la mort et moi.
    Sous les rois, je m'appelais taille ou gabelle.
    On a vraiment compté les fenêtres pour me calculer.
    Certaines stars s'installent en Belgique ou en Suisse à cause de moi.
    Depuis 2019, on me prend directement à la source.
    Au printemps, tu fais une déclaration, mais pas d'amour.
    Un paradis est un endroit où je suis petit.
    Personne ne m'aime, mais tout le monde veut des hôpitaux.
    Je paie les écoles et les routes.
    Je suis l'argent que tu donnes à l'État.`),
  card('loan', 'Prêt', 'empréstimo', ['Emprunt'], `
    Mon homonyme veut dire « on peut partir ».
    Les bibliothèques me pratiquent gratuitement.
    La fourmi de La Fontaine me refuse à la cigale.
    Étudiant, je te suis jusqu'à trente-cinq ans.
    Entre amis, je suis dangereux.
    La banque demande d'abord tes trois dernières fiches de paie.
    On me rembourse petit à petit.
    Celui qui me donne veut toujours un peu plus à la fin.
    Je me termine un jour, et c'est la fête.
    Je suis de l'argent qui n'est pas vraiment à toi.`),
  card('interest', 'Intérêt', 'juros', ['Intérêts'], `
    Je suis aussi la curiosité qu'on a pour une matière à l'école.
    « Tu as... à te dépêcher ! », dit une mère fâchée, et c'est moi.
    Pendant longtemps, l'Église a interdit de me demander.
    Un mariage peut être d'amour... ou de moi.
    Composé, je fais des miracles avec le temps.
    La Banque centrale joue avec mon taux.
    Sur le livret A, je suis tout petit.
    Sur une carte de crédit, je suis énorme.
    Le prêteur vit grâce à moi.
    Je suis le prix de l'argent.`),
  card('stock-market', 'Bourse', 'bolsa de valores · também: bolsa de estudos', ['Marché boursier'], `
    À Paris, mon ancien palais a des colonnes comme un temple grec.
    Les étudiants aussi peuvent me recevoir, s'ils sont bons ou pauvres.
    « La... ou la vie ! », criaient les bandits, et c'était moi.
    Le lundi, je peux être noire.
    Un taureau et un ours sont mes animaux.
    Je n'ouvre pas le week-end.
    Une rumeur suffit pour me faire tomber.
    Le CAC 40 mesure ma santé.
    Des écrans verts et rouges me racontent.
    On y achète et on y vend des actions.`),
  card('dividend', 'Dividende', 'dividendo', ['Dividendes'], `
    En mathématiques, je suis le nombre qu'on partage.
    Je tombe souvent en mai ou en juin.
    Certaines entreprises de la tech refusent de me donner.
    « Toucher les... de son travail », dit-on, et c'est moi au pluriel.
    Les syndicats trouvent que je suis trop gros.
    On peut vivre de moi, si on est très riche.
    L'assemblée générale vote sur moi.
    Il faut avoir une action pour me recevoir.
    Si l'année est mauvaise, je n'arrive pas.
    Je suis la part de bénéfice donnée aux actionnaires.`),
  card('inflation', 'Inflation', 'inflação', [], `
    En Allemagne, en 1923, à cause de moi, on transportait les billets en brouette.
    Je mange ton argent sans toucher à ton portefeuille.
    Les grands-parents me racontent : « de mon temps, ça coûtait un franc ».
    La Banque centrale européenne me veut autour de deux pour cent.
    Dans l'univers, une version de moi a suivi le Big Bang.
    Les Brésiliens des années quatre-vingt me connaissent trop bien.
    Quand je cours, les salaires marchent.
    L'INSEE me calcule avec un panier.
    La même baguette, dix centimes de plus.
    Je suis la hausse des prix.`),
  card('bankruptcy', 'Faillite', 'falência', ['Banqueroute', 'Dépôt de bilan'], `
    On dit aussi « mettre la clé sous la porte ».
    Lehman Brothers m'a rendue mondiale en 2008.
    Balzac me connaissait : son imprimerie n'a pas marché.
    Un tribunal de commerce me prononce.
    Les fournisseurs me craignent autant que le patron.
    Après moi, il y a souvent une grande vente aux enchères.
    Une idée peut aussi en connaître une.
    Au Monopoly, je termine ta partie.
    J'arrive quand les dettes sont trop hautes.
    Je suis la fin d'une entreprise.`),
  card('strike', 'Grève', 'greve', ['Grèves', 'Débrayage'], `
    À Paris, mon nom vient d'une place au bord de la Seine où l'on cherchait du travail.
    Je suis aussi une plage de sable et de cailloux.
    Germinal, de Zola, raconte l'une de moi, chez les mineurs.
    De la faim, je suis un geste de protestation très grave.
    En France, il faut souvent m'annoncer cinq jours avant.
    Les touristes me découvrent devant une station fermée.
    Mon jour préféré est le jeudi, disent les mauvaises langues.
    Pendant moi, on n'est pas payé.
    Les syndicats m'organisent.
    Les employés arrêtent le travail tous ensemble.`),
  card('branch', 'Succursale', 'filial, sucursal', ['Filiale', 'Agence', 'Succursales'], `
    Au Québec, on m'utilise pour les banques et les magasins d'alcool.
    J'ai la même enseigne que ma mère.
    Je suis loin de la maison, mais j'obéis.
    Mon directeur doit téléphoner avant de décider.
    Quand tout va bien, on en ouvre dix.
    Quand tout va mal, on me ferme la première.
    On me trouve dans chaque grande ville.
    Je ne suis pas le siège social.
    Ne me confonds pas avec une franchise : j'appartiens à la maison.
    Je suis un établissement qui dépend d'une entreprise principale.`),
  card('receipt', 'Reçu', 'recibo, comprovante', ['Ticket de caisse', 'Ticket', 'Quittance'], `
    Je suis aussi le mot d'un étudiant heureux après l'examen.
    L'encre s'efface sur moi après quelques mois.
    Je dors au fond des sacs et des poches.
    Depuis 2023, en France, on ne m'imprime plus automatiquement.
    Sans moi, pas d'échange.
    Le chauffeur de taxi te demande si tu me veux.
    Ton patron me réclame après un voyage.
    Je suis petit, long et en papier fin.
    Je viens après l'argent, pas avant.
    Je suis la preuve que tu as payé.`),
  card('refund', 'Remboursement', 'reembolso', [], `
    La Sécurité sociale fait de moi son métier.
    « Satisfait ou... », dit la publicité, et je ne suis pas loin.
    Le vendeur préfère te proposer un bon d'achat.
    Il faut remplir un formulaire, puis un autre.
    J'arrive « sous quatorze jours », en théorie.
    On me réclame quand le train a trois heures de retard.
    Après un concert annulé, tout le monde m'attend.
    Entre amis, on me promet pour demain.
    Garde bien ton ticket si tu me veux !
    Je te rends ton argent.`),
  card('discount', 'Réduction', 'desconto', ['Remise', 'Rabais', 'Ristourne', 'Promo', 'Promotion'], `
    En cuisine, je suis une sauce qui a perdu son eau.
    Les étudiants et les seniors me demandent poliment.
    En janvier et en juin, je suis dans toutes les vitrines.
    On monte parfois le prix juste avant de m'annoncer.
    Un code de lettres et de chiffres me fait apparaître.
    À cause de moi, tu achètes ce dont tu n'as pas besoin.
    Je peux dire « moins trente », sans parler de la météo.
    Les soldes sont ma grande saison.
    J'aime le signe %.
    Je fais baisser le prix.`),
  card('contract', 'Contrat', 'contrato', ['Contrats'], `
    Rousseau en a imaginé un entre les gens et la société.
    Un tueur de film en a souvent un sur quelqu'un.
    CDI, je suis le rêve ; CDD, je suis une étape.
    Faust m'a signé avec le diable.
    Ma partie la plus importante est écrite en tout petit.
    Il faut écrire « lu et approuvé ».
    On met ses initiales en bas de chacune de mes pages.
    Me rompre peut coûter cher.
    On me fait en deux exemplaires.
    Je suis un accord écrit entre deux personnes.`),
  card('insurance', 'Assurance', 'seguro (e também confiança)', ['Assurances'], `
    Celui qui parle bien en public en a beaucoup, dans un autre sens.
    Je suis née en partie dans les ports, pour les bateaux.
    Des stars m'ont prise pour leurs jambes ou leur voix.
    On me paie en espérant ne jamais m'utiliser.
    J'envoie un expert pour regarder les dégâts.
    La franchise, c'est la partie que je ne paie pas.
    « Non, ce n'est pas couvert. »
    Bonus si tu es prudent, malus si tu ne l'es pas.
    En France, une voiture sans moi est interdite.
    Je te protège en cas d'accident ou de vol.`),
  card('pension', 'Retraite', 'aposentadoria', ['Pension'], `
    En Russie, Napoléon en a connu une terrible, dans la neige.
    Un moine ou un yogi me fait pour réfléchir.
    Les gouvernements ont peur de me changer.
    Soixante-deux ? Soixante-quatre ? Tout le monde se dispute.
    Certains m'attendent dès leur premier jour de travail.
    Il faut des trimestres, beaucoup de trimestres.
    Le premier lundi avec moi est très étrange.
    Les collègues t'offrent un vélo ou une montre.
    Enfin du temps pour le jardin et les petits-enfants !
    Je commence quand le travail finit pour toujours.`),
  card('revenue', "Chiffre d'affaires", 'faturamento, receita', ['CA', 'Recettes', 'Revenus'], `
    Deux lettres suffisent aux comptables pour m'écrire.
    Je suis grand, mais je ne prouve pas que tu gagnes de l'argent.
    La boulangerie me regarde chaque soir.
    Le Black Friday me fait du bien.
    Les journaux me comparent toujours à l'année dernière.
    On me calcule sans la TVA.
    Je suis tout en haut du compte de résultat.
    Si je baisse, le patron convoque les vendeurs.
    Prix multiplié par quantité : me voilà.
    Je suis le total des ventes d'une entreprise.`),
  card('investor', 'Investisseur', 'investidor', ['Investisseuse', 'Business angel', 'Investisseurs'], `
    Je peux être un « ange », mais je veux mes ailes en or.
    J'écoute des présentations de cinq minutes toute la journée.
    « Et vous gagnez de l'argent comment ? »
    Je ne mets pas tous mes œufs dans le même panier.
    Le risque m'excite, mais je le calcule.
    J'ai dit non à une idée géniale, et je le regrette encore.
    À la télé, je suis assis dans un grand fauteuil devant des candidats.
    Je veux un pourcentage de ta société.
    Warren Buffett est mon modèle.
    Je mets mon argent dans des projets pour en gagner plus.`),
  card('credit-card', 'Carte bancaire', 'cartão de crédito, cartão do banco', ['Carte bleue', 'Carte de crédit', 'CB', 'Carte'], `
    Un ingénieur français, Roland Moreno, m'a donné une mémoire.
    Une couleur est devenue mon surnom en France.
    Je n'ai que trois ans devant moi, parfois quatre.
    Mon secret a quatre chiffres.
    Au dos, trois autres chiffres servent sur Internet.
    « Sans contact ? »
    Les distributeurs m'avalent parfois.
    Si on me vole, il faut faire opposition tout de suite.
    Je suis en plastique et je dors dans le portefeuille.
    Je paie sans pièces ni billets.`),
  card('savings', 'Épargne', 'poupança, economias', ['Économies'], `
    L'écureuil est mon symbole dans une banque française.
    La fourmi me connaît, la cigale non.
    Le livret A est ma maison la plus populaire.
    Certains me cachent encore sous le matelas.
    Les Français sont champions d'Europe dans mon domaine.
    L'inflation me grignote.
    On me garde « au cas où ».
    Un petit cochon rose m'apprend aux enfants.
    Je grandis si tu résistes aux soldes.
    Je suis l'argent que tu mets de côté.`),
  card('debt', 'Dette', 'dívida', ['Dettes'], `
    Un philosophe grec, avant de mourir, en a laissé une d'un coq.
    « Qui paie... s'enrichit », dit un proverbe, et c'est moi.
    Publique, je compte des milliards.
    Balzac fuyait par la porte de derrière à cause de moi.
    De sommeil, je te rends de mauvaise humeur.
    De jeu, je suis une question d'honneur.
    Des huissiers viennent parfois à cause de moi.
    Je grandis toute seule si on m'ignore.
    Un crédit de trop, et je fais boule de neige.
    Je suis l'argent que tu dois.`),
  card('merger', 'Fusion', 'fusão', ['Fusions'], `
    Dans le soleil, je produis de la lumière.
    En jazz, je suis un style qui mélange tout.
    Les glaciers me craignent de plus en plus.
    Peugeot et Fiat-Chrysler m'ont faite pour devenir Stellantis.
    On me prépare en secret pendant des mois.
    Les autorités de la concurrence peuvent me refuser.
    Après moi, il y a deux directeurs pour une seule chaise.
    Les employés ont peur des « doublons ».
    Un nouveau logo naît souvent avec moi.
    Je transforme deux sociétés en une seule.`),
  card('auction', 'Vente aux enchères', 'leilão', ['Enchère', 'Enchères'], `
    À Paris, l'hôtel Drouot vit de moi.
    Une œuvre de Banksy s'est détruite toute seule pendant l'une de moi.
    Ne te gratte pas le nez au mauvais moment !
    Des gens très riches y participent par téléphone.
    Les objets changent de maison après un mort ou un divorce.
    Le site eBay a mis mon principe sur Internet.
    « Une fois, deux fois... »
    Un petit marteau met fin au suspense.
    Le prix monte, monte, monte.
    Le dernier qui lève la main gagne.`),
  card('start-up', 'Start-up', 'startup', ['Startup', 'Jeune pousse', 'Start up'], `
    L'Académie préfère un nom français, avec une plante.
    Licorne, je vaux plus d'un milliard.
    À Paris, la Station F en réunit mille comme moi.
    Mes bureaux ont un baby-foot et des plantes vertes.
    Neuf fois sur dix, je ne fête pas mon dixième anniversaire.
    On se tutoie tous, même le patron.
    Je suis née dans un garage, si on croit la légende.
    J'ai besoin de « lever des fonds ».
    Je veux changer le monde avec une application.
    Je suis une petite entreprise qui veut grandir très vite.`),
  card('trade-union', 'Syndicat', 'sindicato', ['Syndicats'], `
    J'ai été interdit en France jusqu'en 1884.
    À Paris, les ballons géants des manifestations sont à moi.
    CGT, CFDT, FO : j'aime les lettres.
    D'initiative, j'étais l'ancien nom de l'office de tourisme.
    Le 1er mai est mon grand jour.
    Je négocie pendant des nuits entières.
    J'ai un délégué dans l'usine.
    Le patron préfère que je me taise.
    Ma cotisation est petite, mais elle compte.
    Je défends les droits des travailleurs.`),
  card('franchise', 'Franchise', 'franquia (e também franqueza)', ['Franchises'], `
    Dire la vérité en face, c'est parler avec moi.
    Dans une assurance, je suis la partie qui reste pour toi.
    À Hollywood, je suis une série de films qui ne finit jamais.
    Une chaîne de hamburgers a grandi dans le monde entier avec moi.
    Tu es ton propre patron, mais tu suis un gros manuel.
    Il faut payer un droit d'entrée.
    Le magasin est à toi, mais pas la marque.
    Même décor, même menu, même uniforme partout.
    Chaque mois, tu verses un pourcentage.
    Avec moi, tu ouvres un commerce sous une enseigne connue.`),
])
