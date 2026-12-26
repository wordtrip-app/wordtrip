import { card, cards } from './helpers.ts'

// 🕵️ Qui suis-je ? · Literatura 2 (shop deck, 🎁 Premium): half were born in French, half changed
// name on the way (Wuthering Heights is Les Hauts de Hurlevent). Each line: the clue | its translation.

export const LITERATURE_2 = cards('literature-2', [
  card('les-miserables', 'Les Misérables', 'Os Miseráveis', ['Misérables'], `
    Mon auteur était en exil sur une île anglaise. | Meu autor estava exilado numa ilha inglesa.
    L'évêque offre ses chandeliers à un voleur. | O bispo dá os castiçais a um ladrão.
    Une bataille célèbre occupe cinquante pages. | Uma batalha famosa ocupa cinquenta páginas.
    Un enfant chante sur une barricade. | Um menino canta numa barricada.
    On traverse les égouts avec un blessé sur le dos. | Atravessam-se os esgotos com um ferido nas costas.
    Fantine vend ses cheveux et ses dents. | Fantine vende os cabelos e os dentes.
    Les Thénardier maltraitent une petite fille. | Os Thénardier maltratam uma menininha.
    Javert ne pardonne jamais. | Javert nunca perdoa.
    Un homme va au bagne pour un pain. | Um homem vai preso por um pão.
    Victor Hugo raconte la vie de Jean Valjean. | Victor Hugo conta a vida de Jean Valjean.`),
  card('the-little-prince', 'Le Petit Prince', 'O Pequeno Príncipe', ['Petit Prince'], `
    J'ai d'abord été publié à New York. | Fui publicado primeiro em Nova York.
    Mon auteur a disparu avec son avion un an après. | O meu autor sumiu com o avião um ano depois.
    Un ivrogne boit pour oublier qu'il boit. | Um bêbado bebe para esquecer que bebe.
    Un allumeur de réverbères n'a jamais le temps de dormir. | Um acendedor de lampiões nunca tem tempo de dormir.
    Tout le monde voit un chapeau, mais c'est un boa. | Todo mundo vê um chapéu, mas é uma jiboia.
    Une rose orgueilleuse a quatre épines. | Uma rosa orgulhosa tem quatro espinhos.
    « S'il vous plaît... dessine-moi un mouton ! » | "Por favor... desenha-me um carneiro!"
    Un renard veut être apprivoisé. | Uma raposa quer ser cativada.
    « L'essentiel est invisible pour les yeux. » | "O essencial é invisível aos olhos."
    Un enfant blond vient d'une planète minuscule. | Um menino loiro vem de um planeta minúsculo.`),
  card('the-three-musketeers', 'Les Trois Mousquetaires', 'Os Três Mosqueteiros', ['Trois Mousquetaires'], `
    Un cheval jaune fait rire toute une ville. | Um cavalo amarelo faz uma cidade inteira rir.
    Trois duels sont prévus le même jour. | Três duelos são marcados para o mesmo dia.
    Une fleur de lys est cachée sur une épaule. | Uma flor de lis está escondida num ombro.
    Il faut rapporter douze ferrets de diamants. | É preciso trazer de volta doze agulhetas de diamante.
    Le cardinal de Richelieu a des espions partout. | O cardeal Richelieu tem espiões em todo lugar.
    Constance finit mal. | Constance acaba mal.
    Milady est belle et dangereuse. | Milady é bonita e perigosa.
    « Un pour tous, tous pour un ! » | "Um por todos, todos por um!"
    Mon titre compte mal : ils sont quatre. | Meu título conta errado: eles são quatro.
    Dumas envoie d'Artagnan à Paris. | Dumas manda d'Artagnan para Paris.`),
  card('the-count-of-monte-cristo', 'Le Comte de Monte-Cristo', 'O Conde de Monte Cristo', ['Comte de Monte-Cristo', 'Monte-Cristo', 'Le Comte de Monte Cristo'], `
    Un cigare cubain a pris mon nom, car on me lisait aux ouvriers. | Um charuto cubano pegou o meu nome, porque me liam aos operários.
    Un cadavre est remplacé dans un sac. | Um cadáver é trocado dentro de um saco.
    La prison est une île devant Marseille. | A prisão é uma ilha em frente a Marselha.
    L'abbé Faria sait tout et creuse mal. | O abade Faria sabe tudo e cava errado.
    Fernand est jaloux. | Fernand tem ciúmes.
    Mercédès reconnaît une voix. | Mercédès reconhece uma voz.
    Un trésor attend dans une grotte. | Um tesouro espera numa gruta.
    La vengeance prend plus de mille pages. | A vingança leva mais de mil páginas.
    Edmond Dantès est arrêté le jour de son mariage. | Edmond Dantès é preso no dia do casamento.
    Un homme riche et mystérieux punit ses ennemis. | Um homem rico e misterioso castiga os inimigos.`),
  card('madame-bovary', 'Madame Bovary', 'Madame Bovary', ['Bovary'], `
    Mon auteur a eu un procès à cause de moi. | O meu autor foi processado por minha causa.
    Il lisait ses phrases en criant, chez lui. | Ele lia as frases gritando, em casa.
    Une promenade en fiacre a fait rougir les juges. | Um passeio de carruagem fez os juízes corarem.
    Un pied opéré, et c'est la catastrophe. | Um pé operado, e é uma catástrofe.
    Le pharmacien Homais parle trop. | O farmacêutico Homais fala demais.
    Les romans d'amour lui ont tourné la tête. | Os romances de amor viraram a cabeça dela.
    Rodolphe écrit une lettre de rupture avec une fausse larme. | Rodolphe escreve uma carta de rompimento com uma lágrima falsa.
    Charles est gentil et ennuyeux. | Charles é bonzinho e sem graça.
    L'arsenic termine l'histoire. | O arsênico termina a história.
    Flaubert raconte l'ennui d'Emma en Normandie. | Flaubert conta o tédio de Emma na Normandia.`),
  card('the-stranger', "L'Étranger", 'O Estrangeiro', ["L'Etranger", 'Étranger'], `
    « Aujourd'hui, maman est morte. » | "Hoje, a mamãe morreu."
    Le héros boit un café au lait pendant la veillée. | O herói toma café com leite no velório.
    Un voisin frappe son chien, puis il pleure de l'avoir perdu. | Um vizinho bate no cachorro, depois chora porque o perdeu.
    Marie demande le mariage, et il répond « ça m'est égal ». | Marie pede casamento, e ele responde "para mim tanto faz".
    On le juge surtout parce qu'il n'a pas pleuré. | Julgam-no principalmente porque ele não chorou.
    Le soleil est presque coupable. | O sol é quase o culpado.
    Quatre coups de feu de trop. | Quatro tiros a mais.
    Tout se passe à Alger et sur une plage. | Tudo se passa em Argel e numa praia.
    Albert Camus m'a publié en 1942. | Albert Camus me publicou em 1942.
    Meursault ne se sent chez lui nulle part. | Meursault não se sente em casa em lugar nenhum.`),
  card('the-plague', 'La Peste', 'A Peste', ['Peste'], `
    On m'a beaucoup acheté en mars 2020. | Me compraram muito em março de 2020.
    Un homme recommence sans arrêt la première phrase de son roman. | Um homem recomeça sem parar a primeira frase do romance dele.
    Un vieux crache sur les chats depuis son balcon. | Um velho cospe nos gatos da sacada.
    Un juge perd son fils, et tout le monde se tait. | Um juiz perde o filho, e todos se calam.
    Le père Paneloux parle de punition. | O padre Paneloux fala de castigo.
    Les portes de la ville sont fermées. | As portas da cidade estão fechadas.
    Le docteur Rieux soigne sans croire aux miracles. | O doutor Rieux cuida sem acreditar em milagres.
    Je suis aussi une image de la guerre. | Sou também uma imagem da guerra.
    Tout se passe à Oran, en Algérie. | Tudo se passa em Orã, na Argélia.
    Des rats morts annoncent une maladie terrible. | Ratos mortos anunciam uma doença terrível.`),
  card('germinal', 'Germinal', 'Germinal', [], `
    Mon titre est un mois du calendrier de la Révolution. | Meu título é um mês do calendário da Revolução.
    Mon auteur est descendu sous la terre avant d'écrire. | O meu autor desceu ao subsolo antes de escrever.
    Un vieux cheval, Bataille, rêve du soleil. | Um cavalo velho, Bataille, sonha com o sol.
    À l'enterrement de mon auteur, on criait mon titre. | No enterro do meu autor, gritavam o meu título.
    Gérard Depardieu et Renaud ont joué dans mon film. | Gérard Depardieu e Renaud atuaram no meu filme.
    La famille Maheu a faim. | A família Maheu passa fome.
    Souvarine sabote tout. | Suvarine sabota tudo.
    « Du pain ! », crie la foule. | "Pão!", grita a multidão.
    Étienne Lantier découvre la mine. | Étienne Lantier conhece a mina.
    Zola raconte une grève de mineurs dans le Nord. | Zola conta uma greve de mineiros no Norte.`),
  card('candide', 'Candide', 'Cândido', ["Candide ou l'Optimisme"], `
    On m'a brûlé à Genève et interdit à Paris. | Me queimaram em Genebra e me proibiram em Paris.
    Une vieille n'a plus qu'une fesse. | Uma velha só tem uma nádega.
    Des moutons rouges portent des diamants. | Carneiros vermelhos carregam diamantes.
    Six rois sans royaume dînent à Venise. | Seis reis sem reino jantam em Veneza.
    Un tremblement de terre détruit Lisbonne. | Um terremoto destrói Lisboa.
    L'Eldorado est trop parfait pour y rester. | O Eldorado é perfeito demais para ficar.
    Pangloss voit toujours le bon côté. | Pangloss sempre vê o lado bom.
    Cunégonde devient laide. | Cunegundes fica feia.
    « Il faut cultiver notre jardin. » | "É preciso cultivar o nosso jardim."
    Voltaire se moque d'un jeune homme trop naïf. | Voltaire zomba de um jovem ingênuo demais.`),
  card('the-imaginary-invalid', 'Le Malade imaginaire', 'O Doente Imaginário', ['Malade imaginaire'], `
    Mon auteur s'est senti mal en me jouant, et il est mort le soir. | O meu autor passou mal me encenando e morreu naquela noite.
    À cause de moi, le jaune ou le vert porte malheur au théâtre. | Por minha causa, o amarelo ou o verde dá azar no teatro.
    Une servante se déguise en docteur. | Uma criada se disfarça de doutor.
    « Le poumon ! », répond-elle à tout. | "O pulmão!", responde ela a tudo.
    Une femme joue la veuve trop vite. | Uma mulher se faz de viúva rápido demais.
    Le père veut un gendre utile. | O pai quer um genro útil.
    Argan compte ses médicaments. | Argan conta os remédios.
    Toinette est la plus intelligente. | Toinette é a mais esperta.
    Molière m'a écrit en 1673. | Molière me escreveu em 1673.
    Un homme en bonne santé croit qu'il va mourir. | Um homem saudável acha que vai morrer.`),
  card('cyrano-de-bergerac', 'Cyrano de Bergerac', 'Cyrano de Bergerac', ['Cyrano'], `
    Mon héros a vraiment existé, au XVIIe siècle. | O meu herói existiu de verdade, no século XVII.
    Un pâtissier donne des gâteaux contre des poèmes. | Um confeiteiro troca bolos por poemas.
    On compose une ballade en se battant à l'épée. | Compõe-se uma balada lutando de espada.
    « À la fin de l'envoi, je touche ! » | "No fim da estrofe, eu acerto!"
    Le dernier mot est « panache ». | A última palavra é "panache".
    Christian est beau, mais il ne sait pas parler. | Christian é bonito, mas não sabe falar.
    Roxane écoute depuis son balcon. | Roxane escuta da sacada.
    « C'est un roc ! C'est un pic ! C'est un cap ! » | "É uma rocha! É um pico! É um cabo!"
    Edmond Rostand m'a écrit en 1897. | Edmond Rostand me escreveu em 1897.
    Mon héros a un très, très grand nez. | O meu herói tem um nariz muito, muito grande.`),
  card('around-the-world-in-eighty-days', 'Le Tour du monde en quatre-vingts jours', 'A Volta ao Mundo em 80 Dias', ['Tour du monde en 80 jours', 'Le Tour du monde en 80 jours'], `
    Je suis sorti en feuilleton dans un journal, en 1872. | Saí em folhetim num jornal, em 1872.
    Un pari au Reform Club lance tout. | Uma aposta no Reform Club dá início a tudo.
    On achète un éléphant très cher. | Compra-se um elefante caríssimo.
    Une veuve indienne est sauvée du feu. | Uma viúva indiana é salva do fogo.
    On brûle le bois du bateau pour avancer. | Queima-se a madeira do navio para avançar.
    Un policier, Fix, se trompe de voleur. | Um policial, Fix, erra de ladrão.
    La ligne de changement de date réserve une surprise. | A linha de mudança de data guarda uma surpresa.
    Passepartout est le domestique français. | Passepartout é o criado francês.
    Phileas Fogg est toujours à l'heure. | Phileas Fogg é sempre pontual.
    Jules Verne fait voyager un Anglais très vite. | Júlio Verne faz um inglês viajar bem rápido.`),
  card('twenty-thousand-leagues', 'Vingt mille lieues sous les mers', 'Vinte Mil Léguas Submarinas', ['20 000 lieues sous les mers', 'Vingt mille lieues'], `
    Mon titre parle d'une distance, pas d'une profondeur. | Meu título fala de uma distância, não de uma profundidade.
    Un professeur du Muséum de Paris raconte tout. | Um professor do Museu de Paris conta tudo.
    Conseil classe tous les poissons. | Conseil classifica todos os peixes.
    Le harponneur Ned Land veut s'enfuir. | O arpoador Ned Land quer fugir.
    On visite l'Atlantide à pied. | Visita-se a Atlântida a pé.
    Un orgue joue dans un salon rempli de tableaux. | Um órgão toca num salão cheio de quadros.
    Un calmar géant attaque. | Uma lula gigante ataca.
    Le Nautilus avance à l'électricité. | O Náutilus anda com eletricidade.
    Le capitaine Nemo déteste la terre. | O capitão Nemo odeia a terra firme.
    Jules Verne m'a mis dans un sous-marin. | Júlio Verne me pôs num submarino.`),
  card('the-red-and-the-black', 'Le Rouge et le Noir', 'O Vermelho e o Negro', ['Rouge et le Noir', 'Le rouge et noir'], `
    Un vrai fait divers m'a inspiré. | Um caso policial de verdade me inspirou.
    Un tir dans une église change tout. | Um tiro numa igreja muda tudo.
    Mon héros récite la Bible en latin par cœur. | O meu herói recita a Bíblia em latim de cor.
    Il cache un portrait de Napoléon sous son matelas. | Ele esconde um retrato de Napoleão embaixo do colchão.
    Il se force à prendre une main dans le noir. | Ele se obriga a pegar uma mão no escuro.
    Mathilde aime les têtes coupées. | Mathilde ama cabeças cortadas.
    Madame de Rênal est la mère des élèves. | Madame de Rênal é a mãe dos alunos.
    Le fils d'un charpentier veut monter très haut. | O filho de um carpinteiro quer subir muito.
    Stendhal m'a publié en 1830. | Stendhal me publicou em 1830.
    Mon titre, ce sont deux couleurs. | Meu título são duas cores.`),
  card('in-search-of-lost-time', 'À la recherche du temps perdu', 'Em Busca do Tempo Perdido', ['La Recherche', 'Recherche du temps perdu'], `
    Gide m'a refusé, puis il l'a beaucoup regretté. | Gide me recusou, depois se arrependeu muito.
    Mon auteur écrivait la nuit, dans une chambre couverte de liège. | O meu autor escrevia à noite, num quarto forrado de cortiça.
    L'une de mes phrases a plus de huit cents mots. | Uma das minhas frases tem mais de oitocentas palavras.
    Swann souffre pour Odette. | Swann sofre por Odette.
    Un enfant attend le baiser de sa mère. | Um menino espera o beijo da mãe.
    Combray est un village d'enfance. | Combray é um vilarejo da infância.
    « Longtemps, je me suis couché de bonne heure. » | "Por muito tempo, deitei-me cedo."
    J'ai sept volumes, et tout le monde s'arrête au premier. | Tenho sete volumes, e todo mundo para no primeiro.
    Une madeleine dans le thé réveille tout. | Uma madeleine no chá desperta tudo.
    Marcel Proust court après les années passées. | Marcel Proust corre atrás dos anos que passaram.`),
  card('bonjour-tristesse', 'Bonjour tristesse', 'Bom Dia, Tristeza', [], `
    Mon autrice avait dix-huit ans et roulait en voiture de sport. | A minha autora tinha dezoito anos e andava de carro esporte.
    Mon titre vient d'un poème de Paul Éluard. | Meu título vem de um poema de Paul Éluard.
    Otto Preminger m'a filmée avec Jean Seberg. | Otto Preminger me filmou com Jean Seberg.
    Le scandale de 1954, c'était moi. | O escândalo de 1954 fui eu.
    Tout se passe pendant un été sur la Côte d'Azur. | Tudo se passa durante um verão na Côte d'Azur.
    Elsa a des coups de soleil. | Elsa vive queimada de sol.
    Anne veut mettre de l'ordre. | Anne quer pôr ordem.
    Cécile invente un plan cruel. | Cécile inventa um plano cruel.
    Son père, Raymond, change souvent d'amie. | O pai dela, Raymond, troca muito de namorada.
    Françoise Sagan salue un sentiment dans mon titre. | Françoise Sagan cumprimenta um sentimento no meu título.`),
  card('wuthering-heights', 'Les Hauts de Hurlevent', 'O Morro dos Ventos Uivantes', ['Hauts de Hurlevent', 'Hurlevent'], `
    Mon autrice n'a écrit qu'un seul roman. | A minha autora escreveu um único romance.
    Kate Bush a chanté mon fantôme à dix-huit ans. | Kate Bush cantou o meu fantasma aos dezoito anos.
    Un visiteur dort mal et voit une main à la fenêtre. | Um visitante dorme mal e vê uma mão na janela.
    La gouvernante Nelly raconte l'histoire. | A governanta Nelly conta a história.
    Deux familles vivent sur la lande. | Duas famílias vivem na charneca.
    Le chien des Linton mord une cheville. | O cachorro dos Linton morde um tornozelo.
    « Je suis Heathcliff ! » | "Eu sou Heathcliff!"
    Un enfant trouvé devient un homme terrible. | Um menino achado vira um homem terrível.
    Catherine épouse le mauvais. | Catherine se casa com o errado.
    Emily Brontë m'a donné du vent jusque dans mon titre. | Emily Brontë me deu vento até no título.`),
  card('pride-and-prejudice', 'Orgueil et Préjugés', 'Orgulho e Preconceito', ['Orgueil et préjugé'], `
    Mon premier titre était Premières impressions. | Meu primeiro título era Primeiras Impressões.
    Une version récente a ajouté des zombies. | Uma versão recente acrescentou zumbis.
    Un cousin ridicule va hériter de la maison. | Um primo ridículo vai herdar a casa.
    La mère a toujours mal aux nerfs. | A mãe vive com os nervos à flor da pele.
    Lydia s'enfuit avec un militaire. | Lydia foge com um militar.
    Cinq sœurs doivent se marier. | Cinco irmãs precisam se casar.
    Une demande en mariage est refusée sous la pluie, au cinéma. | Um pedido de casamento é recusado na chuva, no cinema.
    Mr Darcy danse peu et parle mal. | Mr. Darcy dança pouco e fala mal.
    Elizabeth Bennet a toujours une réponse. | Elizabeth Bennet sempre tem uma resposta.
    Jane Austen a mis deux défauts dans mon titre. | Jane Austen pôs dois defeitos no meu título.`),
  card('the-old-man-and-the-sea', 'Le Vieil Homme et la Mer', 'O Velho e o Mar', ['Vieil Homme et la Mer'], `
    Je suis très court, et j'ai aidé à gagner un Nobel. | Sou bem curto, e ajudei a ganhar um Nobel.
    On rêve de lions sur une plage d'Afrique. | Sonha-se com leões numa praia da África.
    Un garçon apporte le café et les sardines. | Um menino traz o café e as sardinhas.
    Quatre-vingt-quatre jours sans rien prendre. | Oitenta e quatro dias sem pegar nada.
    Joe DiMaggio est un exemple. | Joe DiMaggio é um exemplo.
    La main gauche fait mal. | A mão esquerda dói.
    La lutte dure trois jours. | A luta dura três dias.
    Des requins mangent la récompense. | Tubarões comem a recompensa.
    Santiago pêche près de Cuba. | Santiago pesca perto de Cuba.
    Hemingway raconte un marin et un énorme poisson. | Hemingway conta um pescador e um peixe enorme.`),
  card('animal-farm', 'La Ferme des animaux', 'A Revolução dos Bichos', ['Ferme des animaux'], `
    Quatre éditeurs m'ont refusé pour ne pas fâcher un allié. | Quatro editoras me recusaram para não irritar um aliado.
    Un corbeau parle d'une montagne de sucre. | Um corvo fala de uma montanha de açúcar.
    Sept règles sont peintes sur un mur. | Sete regras estão pintadas numa parede.
    Le cheval Malabar répète « je vais travailler plus dur ». | O cavalo Sansão repete "vou trabalhar mais".
    Un moulin est construit deux fois. | Um moinho é construído duas vezes.
    « Quatre pattes, oui ! Deux pattes, non ! » | "Quatro pernas, sim! Duas pernas, não!"
    À la fin, on ne distingue plus les cochons des hommes. | No fim, não se distinguem mais os porcos dos homens.
    Napoléon est un cochon. | Napoleão é um porco.
    George Orwell parle de Staline sans le nommer. | George Orwell fala de Stálin sem dizer o nome.
    « Certains sont plus égaux que d'autres. » | "Alguns são mais iguais que outros."`),
  card('to-kill-a-mockingbird', "Ne tirez pas sur l'oiseau moqueur", 'O Sol É Para Todos', ["Oiseau moqueur", "L'oiseau moqueur"], `
    En français, on m'a donné un ordre comme titre. | Em francês, me deram uma ordem como título.
    Le petit voisin Dill, c'est l'écrivain Truman Capote. | O vizinho Dill é o escritor Truman Capote.
    Des cadeaux apparaissent dans un arbre. | Presentes aparecem numa árvore.
    Une vieille dame lutte contre la morphine. | Uma velha senhora luta contra a morfina.
    Un costume de jambon sauve une petite fille. | Uma fantasia de presunto salva uma menininha.
    Boo Radley ne sort jamais. | Boo Radley nunca sai.
    Scout et Jem grandissent en Alabama. | Scout e Jem crescem no Alabama.
    Tom Robinson est accusé à tort. | Tom Robinson é acusado injustamente.
    Un père avocat fait ce qui est juste. | Um pai advogado faz o que é justo.
    Harper Lee a créé Atticus Finch. | Harper Lee criou Atticus Finch.`),
  card('the-catcher-in-the-rye', "L'Attrape-cœurs", 'O Apanhador no Campo de Centeio', ["Attrape-cœurs", "L'attrape-coeur"], `
    Mon titre français ne parle plus de champ ni de céréale. | Meu título em francês não fala mais de campo nem de cereal.
    Mon auteur a vécu caché pendant cinquante ans. | O meu autor viveu escondido por cinquenta anos.
    Où vont les canards quand le lac gèle ? | Para onde vão os patos quando o lago congela?
    Une casquette rouge est portée à l'envers. | Um boné vermelho é usado ao contrário.
    L'assassin de John Lennon m'avait sur lui. | O assassino de John Lennon estava comigo na mão.
    La petite sœur, Phoebe, fait un tour de manège. | A irmãzinha, Phoebe, dá uma volta de carrossel.
    Tout le monde est « bidon ». | Todo mundo é "falso".
    Renvoyé de l'école, il n'ose pas rentrer. | Expulso da escola, ele não tem coragem de voltar.
    Holden Caulfield se promène dans New York. | Holden Caulfield anda por Nova York.
    J. D. Salinger m'a écrit en 1951. | J. D. Salinger me escreveu em 1951.`),
  card('brave-new-world', 'Le Meilleur des mondes', 'Admirável Mundo Novo', ['Meilleur des mondes'], `
    Mon titre français vient d'une phrase de Candide. | Meu título em francês vem de uma frase de Cândido.
    On compte les années à partir de Ford. | Contam-se os anos a partir de Ford.
    Personne n'a de père ni de mère. | Ninguém tem pai nem mãe.
    « Maman » est un gros mot. | "Mamãe" é palavrão.
    Les bébés apprennent à détester les fleurs. | Os bebês aprendem a odiar flores.
    Alpha, Bêta, Gamma, Delta, Epsilon : chacun sa place. | Alfa, Beta, Gama, Delta, Ípsilon: cada um no seu lugar.
    Un « sauvage » connaît Shakespeare par cœur. | Um "selvagem" sabe Shakespeare de cor.
    Une pilule, le soma, enlève la tristesse. | Um comprimido, o soma, tira a tristeza.
    Bernard Marx se sent différent. | Bernard Marx se sente diferente.
    Aldous Huxley imagine un futur trop heureux. | Aldous Huxley imagina um futuro feliz demais.`),
  card('gone-with-the-wind', 'Autant en emporte le vent', 'E o Vento Levou', [], `
    Mon autrice a commencé avec un pied cassé, pour s'occuper. | A minha autora começou com o pé machucado, para se distrair.
    Mon titre français vient d'un vieux poème de Villon. | Meu título em francês vem de um velho poema de Villon.
    Une robe est faite avec des rideaux verts. | Um vestido é feito com cortinas verdes.
    La sage Mélanie a toujours de la patience. | A bondosa Melanie sempre tem paciência.
    Ashley n'arrive pas à choisir. | Ashley não consegue escolher.
    Atlanta est en feu. | Atlanta está em chamas.
    « Je n'aurai plus jamais faim ! » | "Nunca mais passarei fome!"
    Tara est la terre de la famille. | Tara é a terra da família.
    Rhett Butler s'en moque, franchement. | Rhett Butler, francamente, não dá a mínima.
    Scarlett O'Hara pensera à tout ça demain. | Scarlett O'Hara vai pensar nisso tudo amanhã.`),
  card('crime-and-punishment', 'Crime et Châtiment', 'Crime e Castigo', [], `
    Mon auteur devait de l'argent à cause de la roulette. | O meu autor devia dinheiro por causa da roleta.
    Il fait très chaud à Saint-Pétersbourg. | Faz muito calor em São Petersburgo.
    Un cheval est battu à mort dans un rêve. | Um cavalo é espancado até a morte num sonho.
    Un étudiant croit que les grands hommes ont tous les droits. | Um estudante acha que os grandes homens têm todos os direitos.
    Une sœur arrive au mauvais moment. | Uma irmã chega na hora errada.
    Le juge Porphyre joue au chat et à la souris. | O juiz Porfíri brinca de gato e rato.
    Sonia lit l'histoire de Lazare. | Sônia lê a história de Lázaro.
    La Sibérie attend à la fin. | A Sibéria espera no fim.
    Raskolnikov tue une vieille prêteuse avec une hache. | Raskólnikov mata uma velha agiota com um machado.
    Dostoïevski raconte surtout la culpabilité. | Dostoiévski conta sobretudo a culpa.`),
  card('little-women', 'Les Quatre Filles du docteur March', 'Mulherzinhas', ['Quatre Filles du docteur March', 'Les Filles du docteur March'], `
    En français, mon titre a donné un métier au père, qui était pasteur. | Em francês, meu título deu uma profissão ao pai, que era pastor.
    On offre son petit déjeuner de Noël à des voisins pauvres. | Dá-se o café da manhã de Natal a vizinhos pobres.
    Un manuscrit est jeté au feu. | Um manuscrito é jogado no fogo.
    Des citrons confits causent des problèmes à l'école. | Limões em conserva causam problemas na escola.
    Laurie habite la grande maison d'à côté. | Laurie mora na casa grande ao lado.
    L'une vend ses longs cheveux. | Uma vende os longos cabelos.
    Beth joue du piano et tombe malade. | Beth toca piano e fica doente.
    Le père est à la guerre de Sécession. | O pai está na Guerra Civil americana.
    Jo veut devenir écrivaine. | Jo quer ser escritora.
    Louisa May Alcott a compté les sœurs dans mon titre français. | Louisa May Alcott criou as irmãs que meu título francês conta.`),
  card('lord-of-the-flies', 'Sa Majesté des mouches', 'O Senhor das Moscas', ['Majesté des mouches'], `
    Vingt et un éditeurs m'ont refusé. | Vinte e uma editoras me recusaram.
    Mon auteur était professeur : il connaissait les enfants. | O meu autor era professor: conhecia as crianças.
    Un coquillage donne le droit de parler. | Uma concha dá o direito de falar.
    Des lunettes servent à faire du feu. | Uns óculos servem para fazer fogo.
    Un parachutiste mort fait peur. | Um paraquedista morto dá medo.
    Simon a tout compris, trop tard. | Simon entendeu tudo, tarde demais.
    Une tête de cochon est plantée sur un bâton. | Uma cabeça de porco é fincada num pau.
    Jack préfère la chasse. | Jack prefere a caça.
    Ralph veut garder des règles. | Ralph quer manter regras.
    William Golding laisse des garçons seuls sur une île. | William Golding deixa meninos sozinhos numa ilha.`),
  card('treasure-island', "L'Île au trésor", 'A Ilha do Tesouro', ["Île au trésor", "L'Ile au trésor"], `
    Une carte dessinée avec un enfant a tout commencé. | Um mapa desenhado com uma criança começou tudo.
    Une « tache noire » annonce la mort. | Uma "mancha negra" anuncia a morte.
    Quelqu'un rêve de fromage depuis trois ans. | Alguém sonha com queijo há três anos.
    Un tonneau de pommes cache un espion. | Um barril de maçãs esconde um espião.
    Le bateau s'appelle l'Hispaniola. | O navio se chama Hispaniola.
    Quinze hommes sur le coffre du mort... | Quinze homens no baú do morto...
    « Pièces de huit ! », crie un perroquet. | "Peças de oito!", grita um papagaio.
    Jim Hawkins travaille dans une auberge. | Jim Hawkins trabalha numa hospedaria.
    Long John Silver n'a qu'une jambe. | Long John Silver tem uma perna só.
    Stevenson a inventé nos pirates avec moi. | Stevenson inventou os nossos piratas comigo.`),
  card('don-quixote', 'Don Quichotte', 'Dom Quixote', ['Don Quichotte de la Manche', 'Quichotte'], `
    Mon auteur a été prisonnier à Alger pendant cinq ans. | O meu autor foi prisioneiro em Argel por cinco anos.
    Jacques Brel m'a chanté dans une comédie musicale. | Jacques Brel me cantou num musical.
    On brûle la bibliothèque d'un homme. | Queimam a biblioteca de um homem.
    Une bassine de barbier devient un casque. | Uma bacia de barbeiro vira um elmo.
    Une auberge devient un château. | Uma hospedaria vira um castelo.
    Un paysan rêve de gouverner une île. | Um camponês sonha em governar uma ilha.
    Rossinante est un cheval bien maigre. | Rocinante é um cavalo bem magro.
    Dulcinée n'a rien demandé. | Dulcineia não pediu nada.
    Des moulins sont pris pour des géants. | Moinhos são confundidos com gigantes.
    Cervantès raconte un chevalier et Sancho Pança. | Cervantes conta um cavaleiro e Sancho Pança.`),
  card('one-hundred-years-of-solitude', 'Cent ans de solitude', 'Cem Anos de Solidão', [], `
    Mon auteur a vendu sa voiture pour finir de m'écrire. | O meu autor vendeu o carro para terminar de me escrever.
    Une pluie dure presque cinq ans. | Uma chuva dura quase cinco anos.
    Des papillons jaunes suivent un amoureux. | Borboletas amarelas seguem um apaixonado.
    Une fille trop belle monte au ciel avec les draps. | Uma moça bonita demais sobe ao céu com os lençóis.
    On oublie le nom des choses et on colle des étiquettes. | Esquece-se o nome das coisas e colam-se etiquetas.
    Un colonel fabrique de petits poissons en or. | Um coronel fabrica peixinhos de ouro.
    Le premier jour où l'on voit de la glace est inoubliable. | O dia em que se vê gelo pela primeira vez é inesquecível.
    Le village s'appelle Macondo. | O povoado se chama Macondo.
    Les Buendía ont toujours les mêmes prénoms. | Os Buendía têm sempre os mesmos nomes.
    García Márquez a mis un siècle dans mon titre. | García Márquez pôs um século no meu título.`),
])
