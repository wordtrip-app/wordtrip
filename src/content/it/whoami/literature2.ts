import { card, cards } from './helpers.ts'

// 🕵️ Chi sono? · Literatura 2 (shop deck): half Italian classics, half books known by their Italian title. Ids are stable.
// Each line: the clue | its Portuguese translation.

export const LITERATURE_2 = cards('literature-2', [
  card('divine-comedy', 'La Divina Commedia', 'A Divina Comédia', ['Commedia', 'Divina Commedia'], `
    Il mio aggettivo l'ha aggiunto Boccaccio. | O meu adjetivo foi acrescentado por Boccaccio.
    Ho cento canti e quasi quindicimila versi. | Tenho cem cantos e quase quinze mil versos.
    Ogni mia parte finisce con la parola "stelle". | Cada parte minha termina com a palavra "estrelas".
    Il conte Ugolino morde una testa nel ghiaccio. | O conde Ugolino morde uma cabeça no gelo.
    Paolo e Francesca volano insieme per sempre. | Paolo e Francesca voam juntos para sempre.
    Tre animali sbarrano la strada in una selva oscura. | Três animais barram o caminho numa selva escura.
    Beatrice aspetta in alto. | Beatriz espera no alto.
    Virgilio fa da guida. | Virgílio serve de guia.
    Lasciate ogni speranza, voi ch'entrate! | Deixai toda esperança, vós que entrais!
    Inferno, Purgatorio e Paradiso. | Inferno, Purgatório e Paraíso.`),
  card('the-betrothed', 'I promessi sposi', 'Os Noivos', ['Promessi sposi'], `
    L'autore mi ha riscritto dopo aver "sciacquato i panni in Arno". | O autor me reescreveu depois de "lavar as roupas no Arno".
    Ogni studente italiano mi legge, a volte senza amore. | Todo estudante italiano me lê, às vezes sem amor.
    Dico di venire da un manoscritto del Seicento. | Digo que venho de um manuscrito do século 17.
    L'Azzeccagarbugli non aiuta i poveri. | O doutor Azzeccagarbugli não ajuda os pobres.
    "La sventurata rispose": è la monaca di Monza. | "A desventurada respondeu": é a monja de Monza.
    L'Innominato cambia vita in una notte. | O Inominado muda de vida numa noite.
    La peste arriva a Milano. | A peste chega a Milão.
    Don Abbondio non è un leone. | Dom Abbondio não é um leão.
    Don Rodrigo vuole impedire un matrimonio. | Dom Rodrigo quer impedir um casamento.
    Manzoni racconta di Renzo e Lucia. | Manzoni conta a história de Renzo e Lucia.`),
  card('decameron', 'Decameron', 'Decamerão', ['Il Decameron'], `
    Il mio titolo greco parla di dieci giorni. | O meu título grego fala de dez dias.
    Pasolini mi ha portato al cinema nel 1971. | Pasolini me levou ao cinema em 1971.
    Calandrino crede di essere invisibile. | Calandrino acredita que é invisível.
    Un falcone finisce in padella per amore. | Um falcão vai para a panela por amor.
    Ser Ciappelletto, un bugiardo, diventa santo. | Ser Ciappelletto, um mentiroso, vira santo.
    Un re o una regina sceglie il tema del giorno. | Um rei ou uma rainha escolhe o tema do dia.
    Chichibio dice che le gru hanno una gamba sola. | Chichibio diz que os grous têm uma perna só.
    Sette ragazze e tre ragazzi si chiudono in una villa. | Sete moças e três rapazes se fecham numa casa de campo.
    Fuori c'è la peste del 1348. | Lá fora há a peste de 1348.
    Boccaccio mi ha riempito di cento novelle. | Boccaccio me encheu de cem novelas.`),
  card('pinocchio', 'Le avventure di Pinocchio', 'As Aventuras de Pinóquio', ['Pinocchio'], `
    Nella prima versione finivo male, appeso a una quercia. | Na primeira versão, eu acabava mal, pendurado num carvalho.
    Un grillo riceve una martellata. | Um grilo leva uma martelada.
    Mastro Ciliegia sente una voce nel legno. | Mestre Cereja ouve uma voz na madeira.
    Il Campo dei miracoli promette alberi di monete. | O Campo dos Milagres promete árvores de moedas.
    Mangiafuoco starnutisce quando si commuove. | Mangiafuoco espirra quando se comove.
    Il Gatto e la Volpe sono pessimi amici. | O Gato e a Raposa são péssimos amigos.
    Lucignolo porta il protagonista nel Paese dei balocchi. | Pavio leva o protagonista ao País dos Brinquedos.
    Un pescecane inghiotte Geppetto. | Um tubarão engole Gepeto.
    Carlo Collodi mi ha scritto. | Carlo Collodi me escreveu.
    Un naso cresce a ogni bugia. | Um nariz cresce a cada mentira.`),
  card('the-leopard', 'Il Gattopardo', 'O Leopardo', [], `
    Un editore mi rifiutò, e il mio autore morì senza vedermi stampato. | Um editor me recusou, e o meu autor morreu sem me ver impresso.
    Un cane impagliato vola dalla finestra nell'ultima pagina. | Um cachorro empalhado voa pela janela na última página.
    Il protagonista guarda le stelle con il telescopio. | O protagonista olha as estrelas com o telescópio.
    Un timballo di maccheroni fa tacere tutti a tavola. | Um timbale de macarrão faz todos se calarem à mesa.
    Garibaldi sbarca, e una famiglia capisce che è finita. | Garibaldi desembarca, e uma família entende que acabou.
    Luchino Visconti filmò il mio ballo per quasi un'ora. | Luchino Visconti filmou o meu baile por quase uma hora.
    Tancredi sposa Angelica, bella e ricca. | Tancredi se casa com Angelica, bela e rica.
    Il principe di Salina è alto e malinconico. | O príncipe de Salina é alto e melancólico.
    Tutto deve cambiare perché tutto resti com'è. | Tudo deve mudar para que tudo fique como está.
    Tomasi di Lampedusa scrisse solo questo romanzo. | Tomasi di Lampedusa só escreveu este romance.`),
  card('if-this-is-a-man', 'Se questo è un uomo', 'É Isto um Homem?', [], `
    All'inizio c'è una poesia che comanda di ricordare. | No começo há um poema que manda lembrar.
    Un grande editore mi disse no nel 1947. | Uma grande editora me disse não em 1947.
    Il canto di Ulisse torna in mente durante la fila per la zuppa. | O canto de Ulisses volta à memória na fila da sopa.
    Lorenzo, un muratore, porta del pane di nascosto. | Lorenzo, um pedreiro, leva pão escondido.
    Un esame di chimica decide chi vive. | Uma prova de química decide quem vive.
    La tregua è il mio seguito. | A Trégua é a minha continuação.
    Il protagonista diventa il numero 174517. | O protagonista vira o número 174517.
    Non c'è odio, ma domande. | Não há ódio, mas perguntas.
    Racconto Auschwitz. | Conto Auschwitz.
    Primo Levi mi ha scritto appena tornato. | Primo Levi me escreveu assim que voltou.`),
  card('the-name-of-the-rose', 'Il nome della rosa', 'O Nome da Rosa', [], `
    Finisco con una frase in latino che nessuno traduce. | Termino com uma frase em latim que ninguém traduz.
    Il mio autore era un professore di semiotica. | O meu autor era professor de semiótica.
    Tutto dura sette giorni, nel 1327. | Tudo dura sete dias, em 1327.
    Il protagonista porta occhiali, che pochi hanno visto. | O protagonista usa óculos, que poucos já viram.
    Jorge, cieco, odia le risate. | Jorge, cego, odeia o riso.
    Un libro perduto di Aristotele uccide. | Um livro perdido de Aristóteles mata.
    Le dita dei morti sono nere. | Os dedos dos mortos são pretos.
    Una biblioteca è un labirinto. | Uma biblioteca é um labirinto.
    Sean Connery fu il frate al cinema. | Sean Connery foi o frade no cinema.
    Umberto Eco inventò Guglielmo da Baskerville. | Umberto Eco inventou Guilherme de Baskerville.`),
  card('invisible-cities', 'Le città invisibili', 'As Cidades Invisíveis', [], `
    Tutti i miei luoghi hanno nomi di donna. | Todos os meus lugares têm nomes de mulher.
    Zaira è fatta di misure e di passato. | Zaíra é feita de medidas e de passado.
    A Eutropia, quando sei stanco, cambi vita e strada. | Em Eutrópia, quando você se cansa, muda de vida e de rua.
    Una si regge su fili sopra un precipizio. | Uma se sustenta por fios sobre um precipício.
    Gli architetti mi adorano. | Os arquitetos me adoram.
    Cinquantacinque descrizioni, brevi come poesie. | Cinquenta e cinco descrições, curtas como poemas.
    Un imperatore ascolta e gioca a scacchi. | Um imperador escuta e joga xadrez.
    In fondo, chi racconta parla sempre di Venezia. | No fundo, quem conta fala sempre de Veneza.
    Marco Polo parla con Kublai Khan. | Marco Polo conversa com Kublai Khan.
    Italo Calvino mi ha pubblicato nel 1972. | Italo Calvino me publicou em 1972.`),
  card('the-baron-in-the-trees', 'Il barone rampante', 'O Barão nas Árvores', [], `
    Tutto comincia con un piatto di lumache rifiutato. | Tudo começa com um prato de caracóis recusado.
    La sorella Battista cucina cose orribili. | A irmã Battista cozinha coisas horríveis.
    Il bassotto si chiama Ottimo Massimo. | O bassê se chama Ottimo Massimo.
    Un brigante si appassiona ai romanzi. | Um bandido se apaixona por romances.
    Il fratello minore, Biagio, racconta. | O irmão mais novo, Biagio, conta a história.
    Napoleone viene a salutare il protagonista. | Napoleão vem cumprimentar o protagonista.
    Viola lo fa innamorare e disperare. | Viola o faz se apaixonar e se desesperar.
    Sono parte di una trilogia con un visconte e un cavaliere. | Faço parte de uma trilogia com um visconde e um cavaleiro.
    Italo Calvino inventò Ombrosa. | Italo Calvino inventou Ombrosa.
    Cosimo sale su un albero e non scende più. | Cosimo sobe numa árvore e não desce mais.`),
  card('zenos-conscience', 'La coscienza di Zeno', 'A Consciência de Zeno', [], `
    Joyce insegnava inglese al mio autore, e lo incoraggiò. | Joyce dava aulas de inglês ao meu autor, e o incentivou.
    Il dottor S. mi pubblica per vendetta. | O doutor S. me publica por vingança.
    Uno schiaffo del padre morente resta un mistero. | Um tapa do pai moribundo fica um mistério.
    Il protagonista chiede la mano a tre sorelle. | O protagonista pede a mão de três irmãs.
    Alla fine sposa quella che non voleva. | No fim, casa-se com a que não queria.
    Segue il funerale sbagliato. | Ele segue o enterro errado.
    Tutto succede a Trieste. | Tudo acontece em Trieste.
    La psicoanalisi arriva nel romanzo italiano. | A psicanálise chega ao romance italiano.
    Italo Svevo aveva un altro cognome. | Italo Svevo tinha outro sobrenome.
    "U.S.": l'ultima sigaretta non è mai l'ultima. | "U.C.": o último cigarro nunca é o último.`),
  card('the-late-mattia-pascal', 'Il fu Mattia Pascal', 'O Falecido Mattia Pascal', [], `
    Un bibliotecario lavora in una chiesa piena di topi. | Um bibliotecário trabalha numa igreja cheia de ratos.
    L'occhio del protagonista guarda da un'altra parte. | O olho do protagonista olha para outro lado.
    A Montecarlo, la roulette lo fa ricco. | Em Monte Carlo, a roleta o deixa rico.
    Un cadavere nel mulino viene riconosciuto per errore. | Um cadáver no moinho é reconhecido por engano.
    Adriano Meis è un nome inventato in treno. | Adriano Meis é um nome inventado no trem.
    Senza documenti non può nemmeno denunciare un furto. | Sem documentos, ele não pode nem denunciar um roubo.
    Quando torna, sua moglie ha un altro marito. | Quando volta, a mulher tem outro marido.
    Un uomo porta fiori sulla propria tomba. | Um homem leva flores ao próprio túmulo.
    Uscii nel 1904, a puntate. | Saí em 1904, em capítulos.
    Pirandello mi scrisse prima di Sei personaggi. | Pirandello me escreveu antes de Seis Personagens.`),
  card('the-prince', 'Il Principe', 'O Príncipe', ['Principe'], `
    Sono corto, ma ho fatto parlare per cinquecento anni. | Sou curto, mas faço falar há quinhentos anos.
    La Chiesa mi mise nella lista dei libri proibiti. | A Igreja me pôs na lista dos livros proibidos.
    Il mio autore mi scrisse in esilio, la sera, ben vestito. | O meu autor me escreveu no exílio, à noite, bem-vestido.
    Un aggettivo un po' cattivo viene dal suo cognome. | Um adjetivo meio maldoso vem do sobrenome dele.
    Cesare Borgia è un mio modello. | César Bórgia é um modelo meu.
    Bisogna essere volpe e leone. | É preciso ser raposa e leão.
    È meglio essere temuti o amati? | É melhor ser temido ou amado?
    La fortuna, dico, decide metà delle nostre azioni. | A sorte, digo, decide metade das nossas ações.
    "Il fine giustifica i mezzi" non c'è, ma tutti lo citano. | "Os fins justificam os meios" não está em mim, mas todos citam.
    Niccolò Machiavelli mi dedicò a un Medici. | Nicolau Maquiavel me dedicou a um Médici.`),
  card('christ-stopped-at-eboli', 'Cristo si è fermato a Eboli', 'Cristo Parou em Eboli', [], `
    Il mio autore era medico e pittore. | O meu autor era médico e pintor.
    Il cane del protagonista si chiama Barone. | O cachorro do protagonista se chama Barone.
    I bambini chiedono il chinino, non le caramelle. | As crianças pedem quinino, não balas.
    La sorella racconta le grotte di Matera. | A irmã conta das grutas de Matera.
    Giulia sa fare magie e cucinare. | Giulia sabe fazer magias e cozinhar.
    Francesco Rosi mi portò sullo schermo. | Francesco Rosi me levou à tela.
    Il fascismo manda un torinese al confino. | O fascismo manda um turinense para o exílio interno.
    I contadini di Gagliano non si sentono cristiani, cioè uomini. | Os camponeses de Gagliano não se sentem cristãos, isto é, gente.
    Racconto la Lucania del 1935. | Conto a Lucânia de 1935.
    Carlo Levi è il mio autore. | Carlo Levi é o meu autor.`),
  card('heart', 'Cuore', 'Coração', [], `
    Sono uscito il primo giorno di scuola del 1886. | Saí no primeiro dia de aula de 1886.
    Gli emigrati mi portarono in Sudamerica. | Os emigrantes me levaram para a América do Sul.
    Un tamburino sardo perde una gamba. | Um tamborzinho sardo perde uma perna.
    Franti ride quando non dovrebbe. | Franti ri quando não deveria.
    Garrone è grande e buono. | Garrone é grande e bom.
    Il maestro Perboni non ha famiglia: gli alunni sono la sua. | O professor Perboni não tem família: os alunos são a dele.
    Ogni mese c'è un racconto speciale. | Todo mês há um conto especial.
    Marco parte da Genova e arriva alle Ande. | Marco parte de Gênova e chega aos Andes.
    Sono il diario di Enrico, scolaro di Torino. | Sou o diário de Enrico, aluno de Turim.
    Edmondo De Amicis fa piangere da più di cento anni. | Edmondo De Amicis faz chorar há mais de cem anos.`),
  card('the-tigers-of-mompracem', 'Le tigri di Mompracem', 'Os Tigres de Mompracem', ['Sandokan'], `
    Il mio autore non vide quasi mai i mari che descriveva. | O meu autor quase nunca viu os mares que descrevia.
    Uscii a puntate su un giornale di Verona. | Saí em capítulos num jornal de Verona.
    Un portoghese fuma sempre e non perde la calma. | Um português fuma sempre e não perde a calma.
    James Brooke è il nemico. | James Brooke é o inimigo.
    Kabir Bedi mi rese famoso in televisione. | Kabir Bedi me tornou famoso na televisão.
    La Perla di Labuan ha i capelli d'oro. | A Pérola de Labuan tem cabelos de ouro.
    I praho attaccano le navi inglesi. | Os praos atacam os navios ingleses.
    Yanez è il fratello scelto. | Yanez é o irmão escolhido.
    Un principe del Borneo diventa pirata. | Um príncipe de Bornéu vira pirata.
    Emilio Salgari sognava da Torino. | Emilio Salgari sonhava em Turim.`),
  card('wuthering-heights', 'Cime tempestose', 'O Morro dos Ventos Uivantes', [], `
    La mia autrice morì un anno dopo avermi pubblicato. | A minha autora morreu um ano depois de me publicar.
    Una governante racconta quasi tutto. | Uma governanta conta quase tudo.
    Un fantasma bussa alla finestra in una notte di neve. | Um fantasma bate na janela numa noite de neve.
    Kate Bush mi cantò a diciannove anni. | Kate Bush me cantou aos dezenove anos.
    La brughiera è sempre battuta dal vento. | A charneca é sempre batida pelo vento.
    Un trovatello viene da Liverpool. | Um menino abandonado vem de Liverpool.
    Lei sposa Edgar, ma ama un altro. | Ela se casa com Edgar, mas ama outro.
    "Io sono Heathcliff", dice Catherine. | "Eu sou Heathcliff", diz Catherine.
    Le famiglie sono due: Earnshaw e Linton. | As famílias são duas: Earnshaw e Linton.
    Emily è la meno allegra delle sorelle Brontë. | Emily é a menos alegre das irmãs Brontë.`),
  card('pride-and-prejudice', 'Orgoglio e pregiudizio', 'Orgulho e Preconceito', [], `
    Uno scapolo ricco, si sa, deve cercare moglie. | Um solteiro rico, como se sabe, deve procurar esposa.
    Il cugino Collins si inchina troppo. | O primo Collins se curva demais.
    Colin Firth uscì bagnato da un lago. | Colin Firth saiu molhado de um lago.
    La signora Bennet soffre di nervi. | A senhora Bennet sofre dos nervos.
    La casa passerà a un uomo: è la legge. | A casa passará para um homem: é a lei.
    Lydia scappa con un ufficiale. | Lydia foge com um oficial.
    Cinque sorelle hanno bisogno di un marito. | Cinco irmãs precisam de um marido.
    Una prima proposta di matrimonio va malissimo. | Um primeiro pedido de casamento dá muito errado.
    Elizabeth cambia idea sul signor Darcy. | Elizabeth muda de ideia sobre o senhor Darcy.
    Jane Austen mi pubblicò senza firmare. | Jane Austen me publicou sem assinar.`),
  card('the-little-prince', 'Il piccolo principe', 'O Pequeno Príncipe', ['Piccolo principe'], `
    Sono dedicato a Léon Werth, quando era bambino. | Sou dedicado a Léon Werth, quando ele era criança.
    Un cappello, in realtà, è un boa che digerisce un elefante. | Um chapéu, na verdade, é uma jiboia que digere um elefante.
    I baobab sono un pericolo per i pianeti piccoli. | Os baobás são um perigo para os planetas pequenos.
    Un ubriacone beve per dimenticare che beve. | Um bêbado bebe para esquecer que bebe.
    "Disegnami una pecora!" | "Desenha um carneiro para mim!"
    Una volpe chiede di essere addomesticata. | Uma raposa pede para ser cativada.
    Una rosa ha quattro spine e molta vanità. | Uma rosa tem quatro espinhos e muita vaidade.
    Il mio autore volava, e sparì in mare. | O meu autor voava, e sumiu no mar.
    Tutto succede nel deserto, accanto a un aereo rotto. | Tudo acontece no deserto, ao lado de um avião quebrado.
    L'essenziale è invisibile agli occhi. | O essencial é invisível aos olhos.`),
  card('the-old-man-and-the-sea', 'Il vecchio e il mare', 'O Velho e o Mar', [], `
    Fernanda Pivano amava molto il mio autore. | Fernanda Pivano gostava muito do meu autor.
    Il protagonista sogna i leoni sulla spiaggia. | O protagonista sonha com leões na praia.
    Joe DiMaggio è il suo eroe. | Joe DiMaggio é o herói dele.
    Ottantaquattro giorni senza prendere niente. | Oitenta e quatro dias sem pescar nada.
    Manolin è un ragazzo fedele. | Manolin é um menino fiel.
    Gli squali arrivano uno dopo l'altro. | Os tubarões chegam um depois do outro.
    Un uomo può essere distrutto, ma non sconfitto. | Um homem pode ser destruído, mas não derrotado.
    Santiago è un pescatore cubano. | Santiago é um pescador cubano.
    Un marlin enorme tira la barca per tre giorni. | Um marlim enorme puxa o barco por três dias.
    Hemingway vinse il Nobel poco dopo di me. | Hemingway ganhou o Nobel pouco depois de mim.`),
  card('animal-farm', 'La fattoria degli animali', 'A Revolução dos Bichos', [], `
    Quattro editori mi rifiutarono per non offendere Stalin. | Quatro editores me recusaram para não ofender Stálin.
    Un corvo parla del Monte Zuccherocandito. | Um corvo fala da Montanha de Açúcar-Cande.
    Gondrano dice sempre: "Lavorerò di più". | Sansão sempre diz: "Vou trabalhar mais".
    Il mulino a vento crolla più volte. | O moinho de vento desaba várias vezes.
    Le pecore ripetono: "Quattro gambe, buono!" | As ovelhas repetem: "Quatro pernas, bom!"
    Il signor Jones beve e dimentica le bestie. | O senhor Jones bebe e esquece os bichos.
    Sette comandamenti cambiano di notte. | Sete mandamentos mudam à noite.
    I maiali imparano a camminare su due zampe. | Os porcos aprendem a andar em duas patas.
    Tutti sono uguali, ma alcuni sono più uguali. | Todos são iguais, mas alguns são mais iguais.
    Orwell mi scrisse prima di 1984. | Orwell me escreveu antes de 1984.`),
  card('to-kill-a-mockingbird', 'Il buio oltre la siepe', 'O Sol É para Todos', [], `
    Il mio titolo italiano non parla dell'uccello dell'originale. | O meu título italiano não fala do pássaro do original.
    Il piccolo Dill somiglia a Truman Capote da bambino. | O pequeno Dill parece com Truman Capote criança.
    Qualcuno lascia regali nel buco di un albero. | Alguém deixa presentes no buraco de uma árvore.
    Un vestito da prosciutto salva una bambina. | Uma fantasia de presunto salva uma menina.
    Jem si rompe un braccio. | Jem quebra um braço.
    Boo Radley non esce mai di casa. | Boo Radley nunca sai de casa.
    Siamo in Alabama negli anni Trenta. | Estamos no Alabama nos anos 30.
    Tom Robinson è innocente, ma è nero. | Tom Robinson é inocente, mas é negro.
    Atticus Finch difende chi nessuno vuole difendere. | Atticus Finch defende quem ninguém quer defender.
    Harper Lee vinse il Pulitzer con me. | Harper Lee ganhou o Pulitzer comigo.`),
  card('the-catcher-in-the-rye', 'Il giovane Holden', 'O Apanhador no Campo de Centeio', [], `
    Il mio titolo originale non si può tradurre, dicono gli italiani. | O meu título original não dá para traduzir, dizem os italianos.
    Dove vanno le anatre quando il lago gela? | Para onde vão os patos quando o lago congela?
    L'autore visse nascosto fino a novantun anni. | O autor viveu escondido até os noventa e um anos.
    Un berretto rosso da caccia si porta al contrario. | Um boné vermelho de caça se usa ao contrário.
    Un disco si rompe prima di arrivare alla sorellina. | Um disco quebra antes de chegar à irmãzinha.
    Phoebe è l'unica che lo capisce. | Phoebe é a única que o entende.
    Tutti sono falsi, dice lui. | Todos são falsos, diz ele.
    Lo hanno cacciato dalla scuola prima di Natale. | Ele foi expulso da escola antes do Natal.
    Vuole salvare i bambini che corrono verso il precipizio. | Ele quer salvar as crianças que correm para o precipício.
    Salinger mi pubblicò nel 1951. | Salinger me publicou em 1951.`),
  card('brave-new-world', 'Il mondo nuovo', 'Admirável Mundo Novo', [], `
    Il mio titolo viene da una frase della Tempesta. | O meu título vem de uma frase de A Tempestade.
    Gli anni si contano da Ford. | Os anos se contam a partir de Ford.
    Le parole madre e padre fanno arrossire. | As palavras mãe e pai fazem corar.
    Bernard è troppo basso per la sua classe. | Bernard é baixo demais para a sua classe.
    Un selvaggio legge Shakespeare in una riserva. | Um selvagem lê Shakespeare numa reserva.
    Alfa, beta, gamma, delta, epsilon. | Alfa, beta, gama, delta, épsilon.
    Si impara dormendo. | Aprende-se dormindo.
    I bambini nascono in bottiglia. | Os bebês nascem em garrafas.
    Una pillola, il soma, cancella la tristezza. | Uma pílula, o soma, apaga a tristeza.
    Aldous Huxley mi pubblicò nel 1932. | Aldous Huxley me publicou em 1932.`),
  card('gone-with-the-wind', 'Via col vento', 'E o Vento Levou', [], `
    La mia autrice pubblicò solo questo romanzo. | A minha autora só publicou este romance.
    La prima frase dice che la protagonista non era bella. | A primeira frase diz que a protagonista não era bonita.
    Una tenda verde diventa un vestito. | Uma cortina verde vira vestido.
    Bonnie cade da cavallo. | Bonnie cai do cavalo.
    Ashley sposa Melania, purtroppo. | Ashley se casa com Melanie, infelizmente.
    Atlanta brucia. | Atlanta pega fogo.
    "Francamente, me ne infischio." | "Francamente, querida, eu não dou a mínima."
    Tara è una terra da salvare. | Tara é uma terra a salvar.
    Rossella sposa tre uomini e ne capisce uno tardi. | Scarlett se casa com três homens e entende um tarde demais.
    Domani è un altro giorno. | Amanhã é outro dia.`),
  card('crime-and-punishment', 'Delitto e castigo', 'Crime e Castigo', [], `
    Il mio autore scriveva in fretta, per pagare i debiti di gioco. | O meu autor escrevia depressa, para pagar as dívidas de jogo.
    Un cavallo picchiato torna in sogno. | Um cavalo espancado volta em sonho.
    Marmeladov beve lo stipendio. | Marmeládov bebe o salário.
    Un'ascia è nascosta sotto il cappotto. | Um machado está escondido debaixo do casaco.
    Il giudice Porfirij sa, e aspetta. | O juiz Porfíri sabe, e espera.
    Napoleone aveva il diritto, pensa lui. | Napoleão tinha o direito, pensa ele.
    Fa caldissimo a San Pietroburgo. | Faz muito calor em São Petersburgo.
    Una vecchia usuraia muore, e non da sola. | Uma velha agiota morre, e não sozinha.
    Sonja legge il Vangelo a uno studente. | Sônia lê o Evangelho a um estudante.
    Raskolnikov non dorme più. | Raskólnikov não dorme mais.`),
  card('little-women', 'Piccole donne', 'Mulherzinhas', [], `
    "Natale non sarà Natale senza regali", comincio così. | "O Natal não será Natal sem presentes", começo assim.
    Il padre è lontano, in guerra. | O pai está longe, na guerra.
    Una di loro vende i suoi capelli. | Uma delas vende os seus cabelos.
    Amy brucia un manoscritto per rabbia. | Amy queima um manuscrito de raiva.
    Il vicino Laurie si innamora di quella sbagliata. | O vizinho Laurie se apaixona pela errada.
    Beth suona il piano e fa piangere tutti. | Beth toca piano e faz todos chorarem.
    La zia March è ricca e severa. | A tia March é rica e severa.
    Jo vuole scrivere, non sposarsi. | Jo quer escrever, não se casar.
    Meg, Jo, Beth e Amy sono sorelle. | Meg, Jo, Beth e Amy são irmãs.
    Louisa May Alcott aveva davvero tre sorelle. | Louisa May Alcott tinha mesmo três irmãs.`),
  card('lord-of-the-flies', 'Il signore delle mosche', 'O Senhor das Moscas', [], `
    Il mio autore insegnava in una scuola maschile, e si vede. | O meu autor dava aulas numa escola de meninos, e dá para notar.
    Gli Iron Maiden hanno una canzone con il mio nome. | O Iron Maiden tem uma música com o meu nome.
    Un paracadutista morto sembra una bestia. | Um paraquedista morto parece uma fera.
    Gli occhiali di Piggy accendono il fuoco. | Os óculos de Porquinho acendem o fogo.
    Chi ha la conchiglia può parlare. | Quem está com a concha pode falar.
    Ralph vuole regole, Jack vuole la caccia. | Ralph quer regras, Jack quer a caça.
    Una testa di maiale sta su un bastone. | Uma cabeça de porco está num pau.
    I volti si dipingono, e la paura cresce. | Os rostos se pintam, e o medo cresce.
    Un aereo cade, e nessun adulto si salva. | Um avião cai, e nenhum adulto se salva.
    Dei ragazzi restano soli su un'isola. | Uns meninos ficam sozinhos numa ilha.`),
  card('treasure-island', "L'isola del tesoro", 'A Ilha do Tesouro', [], `
    Sono nata da una mappa disegnata per un ragazzino. | Nasci de um mapa desenhado para um menino.
    Una macchia nera è una condanna. | Uma mancha preta é uma condenação.
    Ben Gunn sogna un pezzo di formaggio. | Ben Gunn sonha com um pedaço de queijo.
    Un barile di mele nasconde chi ascolta. | Um barril de maçãs esconde quem escuta.
    La locanda si chiama Ammiraglio Benbow. | A estalagem se chama Almirante Benbow.
    Quindici uomini sulla cassa del morto! | Quinze homens no baú do morto!
    L'Hispaniola è la nave. | O Hispaniola é o navio.
    Il pappagallo grida "pezzi da otto!" | O papagaio grita "peças de oito!"
    Long John Silver ha una gamba di legno. | Long John Silver tem uma perna de pau.
    Stevenson raccontò il viaggio di Jim Hawkins. | Stevenson contou a viagem de Jim Hawkins.`),
  card('around-the-world-in-eighty-days', 'Il giro del mondo in ottanta giorni', 'A Volta ao Mundo em 80 Dias', ['Giro del mondo in 80 giorni'], `
    Un rubinetto del gas resta aperto dall'inizio alla fine. | Um bico de gás fica aberto do começo ao fim.
    Una scommessa al Reform Club vale ventimila sterline. | Uma aposta no Reform Club vale vinte mil libras.
    Un elefante si compra a caro prezzo. | Um elefante se compra a preço alto.
    Auda è salvata dal rogo. | Auda é salva da fogueira.
    Il detective Fix insegue l'uomo sbagliato. | O detetive Fix persegue o homem errado.
    Una slitta a vela attraversa la neve. | Um trenó a vela atravessa a neve.
    Andando verso est, si guadagna un giorno. | Indo para o leste, ganha-se um dia.
    Passepartout ha un nome che apre ogni porta. | Passepartout tem um nome que abre todas as portas.
    Phileas Fogg non arriva mai in ritardo. | Phileas Fogg nunca chega atrasado.
    Jules Verne mi pubblicò nel 1873. | Júlio Verne me publicou em 1873.`),
  card('don-quixote', 'Don Chisciotte', 'Dom Quixote', ['Don Chisciotte della Mancia'], `
    Una falsa seconda parte fece arrabbiare il mio autore. | Uma falsa segunda parte irritou o meu autor.
    Il curato e il barbiere bruciano molti libri. | O padre e o barbeiro queimam muitos livros.
    Una bacinella da barbiere diventa un elmo. | Uma bacia de barbeiro vira um elmo.
    Guccini mi ha dedicato una canzone. | Guccini me dedicou uma canção.
    Un'isola è promessa a un contadino. | Uma ilha é prometida a um camponês.
    Ronzinante è un cavallo molto magro. | Rocinante é um cavalo muito magro.
    Dulcinea, in realtà, si chiama Aldonza. | Dulcineia, na verdade, se chama Aldonza.
    Il mio autore perse l'uso di una mano a Lepanto. | O meu autor perdeu o uso de uma mão em Lepanto.
    Sancio Panza parla per proverbi. | Sancho Pança fala por provérbios.
    Un cavaliere attacca i mulini a vento. | Um cavaleiro ataca os moinhos de vento.`),
])
