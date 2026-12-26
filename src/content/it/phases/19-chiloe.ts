import type { Phase } from '../../types.ts'
import { block, italianSense, why, x } from '../helpers.ts'

// City 19: Chiloé, the island of houses on stilts, wooden churches and legends. The rooms of a
// house, tools and chores, and a bit of magic.

const s = italianSense('A2')

export const phase19: Phase = {
  id: 'it:a2:07',
  number: 19,
  cefr: 'A2',
  city: 'Chiloé',
  region: 'Chile',
  arrival: 'Casas coloridas de pernas compridas esperam a maré, e dizem que um navio-fantasma passa nas noites de neblina. Você ganhou um quarto, um martelo e uma goteira para consertar.',
  senses: [
    // Verbs
    s('riparare', 'verb', {
      definition: 'fare funzionare di nuovo una cosa rotta',
      definitionPt: 'fazer funcionar de novo uma coisa quebrada',
      translationPt: 'consertar', english: 'to repair, to fix', topics: ['actions', 'home'],
      synonyms: { aggiustare: 'consertar' },
      antonym: ['rompere', 'quebrar'],
      examples: [
        x('Devo ____ il tetto prima della pioggia.', 'riparare', 'Preciso consertar o telhado antes da chuva.', 'inf'),
        x('Il falegname ha ____ la barca.', 'riparato', 'O carpinteiro consertou o barco.', 'pp'),
        x('Mio padre ____ radio e orologi.', 'riparava', 'Meu pai consertava rádios e relógios.', 'im'),
      ],
      explanation: why('Falso amigo: não é "reparar" (notar). É **consertar**. Notar é accorgersi.'),
    }),
    s('montare', 'verb', {
      definition: 'mettere insieme i pezzi di una cosa',
      definitionPt: 'juntar as peças de uma coisa',
      translationPt: 'montar', english: 'to assemble', topics: ['actions', 'home'],
      examples: [
        x('____ il letto senza istruzioni.', 'Montiamo', 'Montamos a cama sem instruções.'),
        x("Ho ____ l'armadio al contrario!", 'montato', 'Montei o armário ao contrário!', 'pp'),
        x('Chi ____ la tenda?', 'monterà', 'Quem vai montar a barraca?', 'f'),
      ],
      explanation: why('Clara em neve também: **montare** la panna é bater o creme até ficar firme.'),
    }),
    s('dipingere', 'verb', {
      definition: 'mettere il colore su un muro o su un quadro',
      definitionPt: 'pôr cor em uma parede ou quadro',
      translationPt: 'pintar', english: 'to paint', topics: ['hobbies', 'home'],
      examples: [
        x('Qui ____ le case ogni primavera.', 'dipingono', 'Aqui pintam as casas toda primavera.'),
        x('Ho ____ la porta di giallo.', 'dipinto', 'Pintei a porta de amarelo.', 'pp'),
        x('La maestra ____ solo barche.', 'dipingeva', 'A professora só pintava barcos.', 'im'),
      ],
      explanation: why('O particípio é **dipinto**, e un dipinto é uma pintura. A lata de tinta é la vernice.'),
    }),
    s('appendere', 'verb', {
      definition: 'mettere una cosa in alto, al muro o a un filo',
      definitionPt: 'pôr uma coisa no alto, na parede ou num fio',
      translationPt: 'pendurar', english: 'to hang', topics: ['actions', 'home'],
      examples: [
        x('____ il cappotto dietro la porta.', 'Appendo', 'Penduro o casaco atrás da porta.'),
        x('Abbiamo ____ le foto del viaggio.', 'appeso', 'Penduramos as fotos da viagem.', 'pp'),
        x('____ qui la chiave del bagno.', 'Appendi', 'Pendure aqui a chave do banheiro.', 'i'),
      ],
      explanation: why('Particípio **appeso**, com -s-, como preso e sceso.'),
    }),
    s('spostare', 'verb', {
      definition: 'mettere una cosa in un altro posto',
      definitionPt: 'pôr uma coisa em outro lugar',
      translationPt: 'mudar de lugar, deslocar', english: 'to move, to shift', topics: ['actions', 'home'],
      examples: [
        x('Mi aiuti a ____ il frigorifero?', 'spostare', 'Você me ajuda a mudar a geladeira de lugar?', 'inf'),
        x('Qui ____ intere case con i buoi!', 'spostano', 'Aqui mudam casas inteiras de lugar com bois!'),
        x('Hanno ____ la riunione a lunedì.', 'spostato', 'Mudaram a reunião para segunda.', 'pp'),
      ],
      explanation: why('Tira do **posto**: s-posto-are. Mudar de casa é trasferirsi.'),
    }),
    s('sistemare', 'verb', {
      definition: 'mettere in ordine',
      definitionPt: 'pôr em ordem',
      translationPt: 'arrumar', english: 'to tidy up, to arrange', topics: ['actions', 'home'],
      examples: [
        x('____ la tua camera, per favore!', 'Sistema', 'Arrume o seu quarto, por favor!', 'i'),
        x('Ho ____ i libri per colore.', 'sistemato', 'Arrumei os livros por cor.', 'pp'),
        x('Dopo cena ____ la cucina.', 'sistemiamo', 'Depois do jantar arrumamos a cozinha.'),
      ],
      explanation: why('De **sistema**: pôr as coisas no sistema. Arrumar um problema também é sistemare.'),
    }),
    s('stirare', 'verb', {
      definition: 'togliere le pieghe dai vestiti con il ferro caldo',
      definitionPt: 'tirar as dobras da roupa com o ferro quente',
      translationPt: 'passar (roupa)', english: 'to iron', topics: ['home'],
      examples: [
        x('Odio ____ le camicie!', 'stirare', 'Odeio passar camisas!', 'inf'),
        x('Il nonno si ____ i pantaloni da solo.', 'stirava', 'O vovô passava as próprias calças.', 'im'),
        x('Hai ____ la mia gonna?', 'stirato', 'Você passou a minha saia?', 'pp'),
      ],
      explanation: why('Um r só no meio, como "respirar". Os músculos também: **stirarsi** é espreguiçar-se.'),
    }),
    s('cucire', 'verb', {
      definition: 'unire due pezzi di stoffa con ago e filo',
      definitionPt: 'unir dois pedaços de tecido com agulha e linha',
      translationPt: 'costurar', english: 'to sew', topics: ['home', 'hobbies'],
      examples: [
        x('La nonna ____ vicino alla finestra.', 'cuce', 'A vovó costura perto da janela.'),
        x('Mi ____ questo bottone?', 'cuci', 'Você costura este botão para mim?'),
        x('Ha ____ lei tutte le tende.', 'cucito', 'Foi ela que costurou todas as cortinas.', 'pp'),
      ],
      explanation: why('Guarda o som "tch" sempre: io **cucio**, loro **cuciono**. Não confunda com cucinare.'),
    }),
    s('bussare', 'verb', {
      definition: 'battere piano alla porta prima di entrare',
      definitionPt: 'bater de leve na porta antes de entrar',
      translationPt: 'bater (na porta)', english: 'to knock', topics: ['actions'],
      examples: [
        x('Qualcuno ____, vai tu?', 'bussa', 'Alguém está batendo, você vai?'),
        x('Prima di entrare, ____!', 'bussate', 'Antes de entrar, batam!', 'i'),
        x("Ho ____, ma non c'era nessuno.", 'bussato', 'Bati, mas não havia ninguém.', 'pp'),
      ],
      explanation: why('Só para a **porta**, com a: bussare **alla** porta.'),
    }),
    s('affondare', 'verb', {
      definition: "andare sotto l'acqua fino in fondo",
      definitionPt: 'ir para baixo da água até o fundo',
      translationPt: 'afundar', english: 'to sink', topics: ['actions'],
      examples: [
        x('La vecchia nave è ____ qui davanti.', 'affondata', 'O velho navio afundou aqui em frente.', 'pp'),
        x('Aiuto, la barca ____!', 'affonda', 'Socorro, o barco está afundando!'),
        x('I pali non ____ nel fango.', 'affondano', 'As estacas não afundam na lama.'),
      ],
      explanation: why('Tem **fondo** dentro: ir ao fundo. Dois f.'),
    }),
    s('ospitare', 'verb', {
      definition: 'fare dormire qualcuno a casa propria',
      definitionPt: 'receber alguém para dormir na própria casa',
      translationPt: 'hospedar', english: 'to host, to put up', topics: ['home', 'people'],
      examples: [
        x('Vi ____ volentieri per una settimana.', 'ospito', 'Hospedo vocês com prazer por uma semana.'),
        x('Ci ha ____ una famiglia di pescatori.', 'ospitati', 'Uma família de pescadores nos hospedou.', 'pp'),
        x('La chiesa ____ i viaggiatori.', 'ospitava', 'A igreja hospedava os viajantes.', 'im'),
      ],
      explanation: why('De ospite. Um museu também "hospeda": il museo **ospita** una mostra.'),
    }),
    s('illuminare', 'verb', {
      definition: 'dare luce a un posto',
      definitionPt: 'dar luz a um lugar',
      translationPt: 'iluminar', english: 'to light up', topics: ['home', 'actions'],
      examples: [
        x('Una candela ____ la stanza.', 'illumina', 'Uma vela ilumina o cômodo.'),
        x('Il faro ____ la baia.', 'illuminava', 'O farol iluminava a baía.', 'im'),
        x('Hanno ____ tutta la chiesa.', 'illuminato', 'Iluminaram a igreja inteira.', 'pp'),
      ],
      explanation: why('Dois l no começo: i**ll**uminare. Luz mesmo é la luce.'),
    }),
    s('circondare', 'verb', {
      definition: 'stare tutto intorno a una cosa',
      definitionPt: 'ficar em toda a volta de uma coisa',
      translationPt: 'cercar, rodear', english: 'to surround', topics: ['actions', 'places'],
      examples: [
        x("Il mare ____ l'isola.", 'circonda', 'O mar cerca a ilha.'),
        x('Alberi altissimi ____ la casa.', 'circondavano', 'Árvores altíssimas rodeavam a casa.', 'im'),
        x('Mi piace essere ____ da amici.', 'circondato', 'Gosto de estar rodeado de amigos.', 'pp'),
      ],
      explanation: why('Pense em "círculo": **circo**ndare é fazer um círculo em volta.'),
    }),
    s('unire', 'verb', {
      definition: 'mettere insieme due o più cose',
      definitionPt: 'juntar duas ou mais coisas',
      translationPt: 'unir, juntar', english: 'to join, to unite', topics: ['actions'],
      antonym: ['separare', 'separar'],
      examples: [
        x("Un ponte ____ l'isola al continente.", 'unirà', 'Uma ponte vai unir a ilha ao continente.', 'f'),
        x('____ i tavoli, siamo in dodici!', 'Uniamo', 'Vamos juntar as mesas, somos doze!'),
        x('La musica ____ le persone.', 'unisce', 'A música une as pessoas.'),
      ],
      explanation: why('Do grupo com -isc-: un**isc**o, un**isc**i, un**isc**e. Os Estados Unidos: gli Stati Uniti.'),
    }),
    s('legare', 'verb', {
      definition: 'fermare o unire con una corda',
      definitionPt: 'prender ou unir com uma corda',
      translationPt: 'amarrar', english: 'to tie', topics: ['actions'],
      examples: [
        x('____ bene la barca al palo!', 'Lega', 'Amarre bem o barco na estaca!', 'i'),
        x('Ho ____ il cane davanti al negozio.', 'legato', 'Amarrei o cachorro na frente da loja.', 'pp'),
        x('Una lunga amicizia ____ le due famiglie.', 'lega', 'Uma longa amizade liga as duas famílias.'),
      ],
      explanation: why('Falso amigo: não é "legar" herança. É **amarrar**, e daí vem ligar.'),
    }),
    // Small words
    s('lassù', 'adverb', {
      definition: 'in quel posto in alto',
      definitionPt: 'naquele lugar no alto',
      translationPt: 'lá em cima', english: 'up there', topics: ['places'],
      antonym: ['laggiù', 'lá embaixo'],
      examples: [
        x('La casa più bella è ____.', 'lassù', 'A casa mais bonita é lá em cima.', 'p', { wrong: ['affatto', 'circa', 'altrimenti'] }),
        x('Chi ha messo il gatto ____?', 'lassù', 'Quem pôs o gato lá em cima?', 'pp', { wrong: ['affatto', 'circa', 'altrimenti'] }),
        x('____ si vede tutto il golfo.', 'Lassù', 'Lá de cima se vê todo o golfo.', 'p', { wrong: ['Affatto', 'Circa', 'Altrimenti'] }),
      ],
      explanation: why('**Là + su**, com dois s. O par é laggiù.'),
    }),
    s('qualcuno', 'pronoun', {
      definition: 'una persona, ma non so chi',
      definitionPt: 'uma pessoa, mas não sei quem',
      translationPt: 'alguém', english: 'someone, anyone', topics: ['people'],
      antonym: ['nessuno', 'ninguém'],
      examples: [
        x("C'è ____ in casa?", 'qualcuno', 'Tem alguém em casa?', 'p', { wrong: ['ognuno', 'quale', 'ciascuno'] }),
        x('____ ha mangiato la marmellata!', 'Qualcuno', 'Alguém comeu a geleia!', 'pp', { wrong: ['Ognuno', 'Quale', 'Ciascuno'] }),
        x('Aspettavo ____ sul molo.', 'qualcuno', 'Eu esperava alguém no cais.', 'im', { wrong: ['ognuno', 'quale', 'ciascuno'] }),
      ],
      explanation: why('**Qualcuno** para gente, **qualcosa** para coisa. Os dois ficam no singular.'),
    }),
    // Adjectives
    s('alcuno', 'adjective', {
      definition: 'più di uno ma non molti',
      definitionPt: 'mais de um, mas não muitos',
      translationPt: 'algum, alguns', english: 'some, a few', topics: ['communication'],
      examples: [
        x('____ case hanno cento anni.', 'Alcune', 'Algumas casas têm cem anos.'),
        x('Resto qui ____ giorni.', 'alcuni', 'Fico aqui alguns dias.'),
        x('Ho invitato ____ vicini.', 'alcuni', 'Convidei alguns vizinhos.', 'pp'),
      ],
      explanation: why('Vive no **plural**: alcuni, alcune. No singular, use qualche: qualche giorno.'),
    }),
    // Small words
    s('ciascuno', 'pronoun', {
      definition: 'ogni persona o cosa, una per una',
      definitionPt: 'cada pessoa ou coisa, uma por uma',
      translationPt: 'cada um', english: 'each one', topics: ['communication'],
      synonyms: { ognuno: 'cada um' },
      examples: [
        x('____ porta il suo martello.', 'Ciascuno', 'Cada um traz o seu martelo.', 'p', { wrong: ['Nulla', 'Quale', 'Chi'] }),
        x('Le camere costano venti euro ____.', 'ciascuna', 'Os quartos custam vinte euros cada um.', 'p', { wrong: ['quanta', 'nessuna', 'ogni'] }),
        x('Due biscotti per ____, non di più!', 'ciascuno', 'Dois biscoitos para cada um, não mais!', 'p', { wrong: ['nulla', 'quale', 'chi'] }),
      ],
      explanation: why('Força no KÚ: **tchas-KÚ-no**. Como ognuno, fica sempre no singular.'),
    }),
    // Adjectives
    s('parecchio', 'adjective', {
      definition: 'abbastanza, più di quello che si pensa',
      definitionPt: 'bastante, mais do que se pensa',
      translationPt: 'bastante, vários', english: 'quite a lot of, several', topics: ['communication'],
      synonyms: { molto: 'muito' },
      examples: [
        x("C'è ____ vento sul ponte.", 'parecchio', 'Há bastante vento na ponte.'),
        x('Ho ____ lavori da fare in casa.', 'parecchi', 'Tenho vários serviços para fazer em casa.'),
        x('Sono passate ____ ore.', 'parecchie', 'Passaram-se várias horas.', 'pp'),
      ],
      explanation: why('Falso amigo: nada a ver com "parecer" nem "parelho". É **bastante**. O ch soa "k".'),
    }),
    // Nouns
    s('pavimento', 'noun', {
      definition: 'la parte della casa dove mettiamo i piedi',
      definitionPt: 'a parte da casa onde pomos os pés',
      translationPt: 'piso, chão', english: 'floor', gender: 'm', topics: ['home'],
      antonym: ['soffitto', 'teto'],
      examples: [
        x('Il ____ di legno fa rumore.', 'pavimento', 'O piso de madeira faz barulho.'),
        x('Ho lavato il ____, non entrare!', 'pavimento', 'Lavei o chão, não entre!', 'pp'),
        x('I gatti dormono sul ____ caldo.', 'pavimento', 'Os gatos dormem no chão quente.'),
      ],
      explanation: why('É só o de **dentro** de casa. O chão da rua é la terra; o andar é il piano.'),
    }),
    s('soffitto', 'noun', {
      definition: 'la parte alta di una stanza, sopra la testa',
      definitionPt: 'a parte alta de um cômodo, acima da cabeça',
      translationPt: 'teto', english: 'ceiling', gender: 'm', topics: ['home'],
      antonym: ['pavimento', 'chão'],
      examples: [
        x("C'è una macchia sul ____.", 'soffitto', 'Há uma mancha no teto.'),
        x('Il ____ della chiesa è una barca rovesciata.', 'soffitto', 'O teto da igreja é um barco virado.'),
        x('Le camere hanno i ____ bassi.', 'soffitti', 'Os quartos têm teto baixo.'),
      ],
      explanation: why('Por dentro é **soffitto**; por fora, o telhado, é il tetto.'),
    }),
    s('parete', 'noun', {
      definition: 'lato di una stanza',
      definitionPt: 'lado de um cômodo',
      translationPt: 'parede', english: 'wall', gender: 'f', topics: ['home'],
      synonyms: { muro: 'muro' },
      examples: [
        x('Appendiamo il quadro a questa ____.', 'parete', 'Penduramos o quadro nesta parede.'),
        x('Le ____ sono sottili, si sente tutto.', 'pareti', 'As paredes são finas, dá para ouvir tudo.'),
        x('Ogni ____ ha un colore diverso.', 'parete', 'Cada parede tem uma cor diferente.'),
      ],
      explanation: why('Parede de **dentro** é la parete; muro de fora é il muro. O paredão da montanha também é parete.'),
    }),
    s('stanza', 'noun', {
      definition: 'una delle parti di una casa, con una porta',
      definitionPt: 'uma das partes de uma casa, com uma porta',
      translationPt: 'cômodo, quarto', english: 'room', gender: 'f', topics: ['home'],
      synonyms: { camera: 'quarto' },
      examples: [
        x("La casa ha tre ____ sull'acqua.", 'stanze', 'A casa tem três cômodos sobre a água.'),
        x('In questa ____ fa sempre freddo.', 'stanza', 'Neste cômodo sempre faz frio.'),
        x('La mia ____ guarda il porto.', 'stanza', 'O meu quarto dá para o porto.'),
      ],
      explanation: why('Falso amigo: não é estância. **Stanza** é qualquer cômodo; camera, o de dormir.'),
    }),
    s('soggiorno', 'noun', {
      definition: 'la parte della casa con il divano; anche, tempo passato in un posto',
      definitionPt: 'a parte da casa com o sofá; também, tempo passado em um lugar',
      translationPt: 'sala de estar; estadia', english: 'living room; stay', gender: 'm', topics: ['home', 'transport'],
      examples: [
        x('Il camino è in ____.', 'soggiorno', 'A lareira fica na sala.'),
        x('Buon ____ a Chiloé!', 'soggiorno', 'Boa estadia em Chiloé!'),
        x('Il nostro ____ è pieno di libri.', 'soggiorno', 'A nossa sala é cheia de livros.'),
      ],
      explanation: why('Tem **giorno** dentro: onde se passa o dia. A sala formal é il salotto.'),
    }),
    s('corridoio', 'noun', {
      definition: 'parte lunga e stretta della casa, con tante porte',
      definitionPt: 'parte comprida e estreita da casa, com muitas portas',
      translationPt: 'corredor', english: 'corridor, hallway', gender: 'm', topics: ['home'],
      examples: [
        x('Il bagno è in fondo al ____.', 'corridoio', 'O banheiro fica no fim do corredor.'),
        x('I bambini correvano nel ____.', 'corridoio', 'As crianças corriam no corredor.', 'im'),
        x('Finestrino o ____?', 'corridoio', 'Janela ou corredor?'),
      ],
      explanation: why('Acaba em **-oio**: kor-ri-DÓ-io. No avião também.'),
    }),
    s('cassetto', 'noun', {
      definition: 'parte del mobile che si apre tirando',
      definitionPt: 'parte do móvel que se abre puxando',
      translationPt: 'gaveta', english: 'drawer', gender: 'm', topics: ['home'],
      examples: [
        x('Le forbici sono nel primo ____.', 'cassetto', 'A tesoura está na primeira gaveta.'),
        x('Il ____ non si apre più.', 'cassetto', 'A gaveta não abre mais.'),
        x("Nei ____ c'è di tutto.", 'cassetti', 'Nas gavetas tem de tudo.'),
      ],
      explanation: why('É uma "caixinha": cassa + -etto. Un sogno nel **cassetto** é um sonho guardado.'),
    }),
    s('cuscino', 'noun', {
      definition: 'cosa morbida dove mettiamo la testa per dormire',
      definitionPt: 'coisa macia onde pomos a cabeça para dormir',
      translationPt: 'travesseiro, almofada', english: 'pillow, cushion', gender: 'm', topics: ['home'],
      examples: [
        x('Vorrei un altro ____, per favore.', 'cuscino', 'Eu queria outro travesseiro, por favor.'),
        x('Il gatto ha rubato il mio ____.', 'cuscino', 'O gato roubou o meu travesseiro.', 'pp'),
        x('Sul divano ci sono sei ____.', 'cuscini', 'No sofá há seis almofadas.'),
      ],
      explanation: why('O sci soa "sh": ku-SHÍ-no. Serve para a cama e para o **sofá**.'),
    }),
    s('lenzuolo', 'noun', {
      definition: 'grande telo bianco del letto',
      definitionPt: 'grande pano branco da cama',
      translationPt: 'lençol', english: 'sheet', gender: 'm', topics: ['home'],
      examples: [
        x('Il ____ profuma di sole.', 'lenzuolo', 'O lençol cheira a sol.'),
        x('Cambio le ____ ogni sabato.', 'lenzuola', 'Troco os lençóis todo sábado.', 'p', { wrong: ['finestre', 'pareti', 'scarpe'] }),
        x('Il fantasma era solo un ____!', 'lenzuolo', 'O fantasma era só um lençol!', 'im'),
      ],
      explanation: why('O par da cama muda de gênero: il lenzuolo, **le lenzuola**.'),
    }),
    s('tappeto', 'noun', {
      definition: 'tessuto grosso che si mette per terra',
      definitionPt: 'tecido grosso que se põe no chão',
      translationPt: 'tapete', english: 'rug, carpet', gender: 'm', topics: ['home'],
      examples: [
        x('Il cane si nasconde sotto il ____.', 'tappeto', 'O cachorro se esconde debaixo do tapete.'),
        x('Un ____ di lana scalda la stanza.', 'tappeto', 'Um tapete de lã aquece o cômodo.'),
        x('Abbiamo portato due ____ dal Perù.', 'tappeti', 'Trouxemos dois tapetes do Peru.', 'pp'),
      ],
      explanation: why('Dois p, e acaba em **-o**: tap-PÉ-to. O da porta é lo zerbino.'),
    }),
    s('forno', 'noun', {
      definition: 'macchina calda dove cuociono il pane e le torte',
      definitionPt: 'máquina quente onde assam o pão e os bolos',
      translationPt: 'forno', english: 'oven', gender: 'm', topics: ['home', 'food'],
      examples: [
        x("Il pesce è nel ____ da mezz'ora.", 'forno', 'O peixe está no forno há meia hora.'),
        x('In questa stanza sembra di stare in un ____!', 'forno', 'Neste cômodo parece que estamos num forno!'),
        x("In paese c'erano due ____.", 'forni', 'Na cidadezinha havia duas padarias.', 'im'),
      ],
      explanation: why('Também é a **padaria**: vado al forno (vou à padaria).'),
    }),
    s('frigorifero', 'noun', {
      definition: 'tiene freddi il latte e la carne',
      definitionPt: 'mantém frios o leite e a carne',
      translationPt: 'geladeira', english: 'refrigerator, fridge', gender: 'm', topics: ['home'],
      examples: [
        x('Il ____ è vuoto, usciamo?', 'frigorifero', 'A geladeira está vazia, vamos sair?'),
        x('Metti il pesce nel ____.', 'frigorifero', 'Ponha o peixe na geladeira.', 'i'),
        x("Sul ____ c'è un biglietto per te.", 'frigorifero', 'Na geladeira tem um bilhete para você.'),
      ],
      explanation: why('Comprido demais: em casa todos dizem **il frigo**.'),
    }),
    s('lavatrice', 'noun', {
      definition: 'macchina per i vestiti sporchi',
      definitionPt: 'máquina para a roupa suja',
      translationPt: 'máquina de lavar', english: 'washing machine', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ balla per tutta la cucina!', 'lavatrice', 'A máquina de lavar dança pela cozinha toda!'),
        x('Metto i calzini in ____.', 'lavatrice', 'Ponho as meias na máquina de lavar.'),
        x('Le nuove ____ sono silenziose.', 'lavatrici', 'As máquinas de lavar novas são silenciosas.'),
      ],
      explanation: why('De **lavare**, com o final feminino -trice (como attrice). A de louça é la lavastoviglie.'),
    }),
    s('chiodo', 'noun', {
      definition: 'piccolo ferro con la punta, per attaccare le cose',
      definitionPt: 'ferrinho com ponta, para prender as coisas',
      translationPt: 'prego', english: 'nail', gender: 'm', topics: ['home'],
      examples: [
        x('Serve un ____ per il quadro.', 'chiodo', 'É preciso um prego para o quadro.'),
        x('La chiesa è fatta senza ____.', 'chiodi', 'A igreja é feita sem pregos.'),
        x("Attento, c'è un ____ per terra!", 'chiodo', 'Cuidado, tem um prego no chão!'),
      ],
      explanation: why('Cuidado com **prego**, que em italiano é "de nada". O de martelar é chiodo.'),
    }),
    s('martello', 'noun', {
      definition: 'attrezzo per battere sul ferro o sul legno',
      definitionPt: 'ferramenta para bater no ferro ou na madeira',
      translationPt: 'martelo', english: 'hammer', gender: 'm', topics: ['home'],
      examples: [
        x('Mi passi il ____?', 'martello', 'Você me passa o martelo?'),
        x('Mi sono dato il ____ sul dito!', 'martello', 'Bati o martelo no dedo!', 'pp'),
        x('In casa abbiamo tre ____.', 'martelli', 'Em casa temos três martelos.'),
      ],
      explanation: why('Dois l: mar-TÈL-lo. A furadeira é **il trapano**.'),
    }),
    s('attrezzo', 'noun', {
      definition: 'cosa che si usa per lavorare con le mani',
      definitionPt: 'coisa que se usa para trabalhar com as mãos',
      translationPt: 'ferramenta', english: 'tool', gender: 'm', topics: ['home', 'work'],
      examples: [
        x('Che ____ ti serve?', 'attrezzo', 'De que ferramenta você precisa?'),
        x('Tengo gli ____ sotto il letto.', 'attrezzi', 'Guardo as ferramentas debaixo da cama.'),
        x('Un buon ____ dura tutta la vita.', 'attrezzo', 'Uma boa ferramenta dura a vida toda.'),
      ],
      explanation: why('Dois t e dois z ("ts"). A caixa é **la cassetta degli attrezzi**.'),
    }),
    s('filo', 'noun', {
      definition: 'cosa lunga e sottile per cucire',
      definitionPt: 'coisa comprida e fina para costurar',
      translationPt: 'fio, linha', english: 'thread, wire', gender: 'm', topics: ['home'],
      examples: [
        x('Mi serve del ____ bianco.', 'filo', 'Preciso de linha branca.'),
        x('Le camicie sono sul ____.', 'filo', 'As camisas estão no varal.'),
        x('I ____ della luce passano sopra il tetto.', 'fili', 'Os fios da luz passam por cima do telhado.'),
      ],
      explanation: why('Força de sempre no FÍ. Sem fio é **senza fili**: a rede e o telefone.'),
    }),
    s('ago', 'noun', {
      definition: 'piccolo ferro sottile per cucire',
      definitionPt: 'ferrinho fino para costurar',
      translationPt: 'agulha', english: 'needle', gender: 'm', topics: ['home', 'health'],
      examples: [
        x("Non trovo più l'____!", 'ago', 'Não acho mais a agulha!'),
        x('Ho paura degli ____ del dottore.', 'aghi', 'Tenho medo das agulhas do médico.'),
        x('Gli ____ del pino coprono il giardino.', 'aghi', 'As agulhas do pinheiro cobrem o jardim.'),
      ],
      explanation: why("Curtinho e masculino: **l'ago**, gli aghi. O pinheiro também tem.",
        block('No palheiro', 'Mesma imagem do português.', [['un **ago** in un pagliaio', 'uma agulha no palheiro']])),
    }),
    s('scopa', 'noun', {
      definition: 'serve per pulire per terra',
      definitionPt: 'serve para limpar o chão',
      translationPt: 'vassoura', english: 'broom', gender: 'f', topics: ['home'],
      examples: [
        x("Prendi la ____, c'è vetro per terra.", 'scopa', 'Pegue a vassoura, tem vidro no chão.', 'i'),
        x('Dietro la porta ci sono due ____.', 'scope', 'Atrás da porta há duas vassouras.'),
        x('La strega ha parcheggiato la ____.', 'scopa', 'A bruxa estacionou a vassoura.', 'pp'),
      ],
      explanation: why('Também é um jogo de cartas: a nossa **escopa** veio daí.'),
    }),
    s('palo', 'noun', {
      definition: 'legno lungo e dritto piantato nella terra',
      definitionPt: 'madeira comprida e reta fincada na terra',
      translationPt: 'poste, estaca', english: 'pole, post', gender: 'm', topics: ['home'],
      examples: [
        x('La casa sta su dodici ____ di legno.', 'pali', 'A casa fica sobre doze estacas de madeira.'),
        x('Un gabbiano dorme sul ____.', 'palo', 'Uma gaivota dorme na estaca.'),
        x('Il pallone ha colpito il ____!', 'palo', 'A bola bateu na trave!', 'pp'),
      ],
      explanation: why('No futebol é **a trave**. Com dois l, palla é bola.'),
    }),
    s('leggenda', 'noun', {
      definition: "storia antica, un po' vera e un po' no",
      definitionPt: 'história antiga, um pouco verdadeira e um pouco não',
      translationPt: 'lenda', english: 'legend', gender: 'f', topics: ['people'],
      examples: [
        x('Secondo la ____, una nave canta di notte.', 'leggenda', 'Segundo a lenda, um navio canta à noite.'),
        x("L'isola è piena di ____.", 'leggende', 'A ilha é cheia de lendas.'),
        x('È solo una ____, dormi!', 'leggenda', 'É só uma lenda, durma!'),
      ],
      explanation: why('De **leggere**: "coisa para ler". Também é a legenda de um mapa.'),
    }),
    s('strega', 'noun', {
      definition: 'donna delle favole che fa magie',
      definitionPt: 'mulher dos contos que faz magias',
      translationPt: 'bruxa', english: 'witch', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ vola sopra il porto.', 'strega', 'A bruxa voa sobre o porto.'),
        x('Le ____ abitavano in una grotta.', 'streghe', 'As bruxas moravam numa gruta.', 'im'),
        x('Mia zia si è vestita da ____.', 'strega', 'Minha tia se vestiu de bruxa.', 'pp'),
      ],
      explanation: why('A bruxa boa dos italianos é **la Befana**, que traz doces em 6 de janeiro.'),
    }),
    s('fantasma', 'noun', {
      definition: 'persona morta che torna di notte, nelle storie',
      definitionPt: 'pessoa morta que volta à noite, nas histórias',
      translationPt: 'fantasma', english: 'ghost', gender: 'm', topics: ['people'],
      examples: [
        x('Una nave ____ passa nella nebbia.', 'fantasma', 'Um navio-fantasma passa na neblina.'),
        x('Il ____ della casa si chiama Gino.', 'fantasma', 'O fantasma da casa se chama Gino.'),
        x('Mia nonna parlava con i ____.', 'fantasmi', 'Minha avó falava com os fantasmas.', 'im'),
      ],
      explanation: why('Acaba em -a, mas é masculino: il fantasma, **i fantasmi**. Como il problema.'),
    }),
    // Adjectives
    s('colorato', 'adjective', {
      definition: 'con molti colori',
      definitionPt: 'com muitas cores',
      translationPt: 'colorido', english: 'colorful, colored', topics: ['descriptions'],
      examples: [
        x('Le case ____ si vedono da lontano.', 'colorate', 'As casas coloridas são vistas de longe.'),
        x('Ha un maglione ____ e un cappello buffo.', 'colorato', 'Ele tem uma malha colorida e um chapéu engraçado.'),
        x('Usa carta ____ per i pacchi.', 'colorata', 'Ela usa papel colorido para os embrulhos.'),
      ],
      explanation: why('Lembre: "-ido" aqui é **-ato**: color**ato**.'),
    }),
    s('quadrato', 'adjective', {
      definition: 'con quattro lati uguali',
      definitionPt: 'com quatro lados iguais',
      translationPt: 'quadrado', english: 'square', topics: ['descriptions'],
      antonym: ['rotondo', 'redondo'],
      examples: [
        x('Il tavolo è ____, siamo in quattro.', 'quadrato', 'A mesa é quadrada, somos quatro.'),
        x('Che strana torta ____!', 'quadrata', 'Que bolo quadrado estranho!'),
        x('Le finestre sono piccole e ____.', 'quadrate', 'As janelas são pequenas e quadradas.'),
      ],
      explanation: why('Metro quadrado: **metro quadrato**. Quadro é outra coisa: a pintura.'),
    }),
    s('rotondo', 'adjective', {
      definition: 'che ha la forma di una palla o di un piatto',
      definitionPt: 'que tem a forma de uma bola ou de um prato',
      translationPt: 'redondo', english: 'round', topics: ['descriptions'],
      antonym: ['quadrato', 'quadrado'],
      examples: [
        x('La luna è ____ stasera.', 'rotonda', 'A lua está redonda hoje à noite.'),
        x('Un tappeto ____ è più allegro.', 'rotondo', 'Um tapete redondo é mais alegre.'),
        x('Il gatto ha gli occhi ____.', 'rotondi', 'O gato tem olhos redondos.'),
      ],
      explanation: why('Com **t**: ro**t**ondo. A rotatória das ruas é la rotonda.'),
    }),
    s('misterioso', 'adjective', {
      definition: 'che nessuno sa spiegare',
      definitionPt: 'que ninguém sabe explicar',
      translationPt: 'misterioso', english: 'mysterious', topics: ['descriptions'],
      examples: [
        x('Una luce ____ si muove sul mare.', 'misteriosa', 'Uma luz misteriosa se move no mar.'),
        x('Il vicino è un uomo ____.', 'misterioso', 'O vizinho é um homem misterioso.'),
        x('Sentivo dei rumori ____.', 'misteriosi', 'Eu ouvia uns barulhos misteriosos.', 'im'),
      ],
      explanation: why('Igual ao português. O mistério é **il mistero**, sem i no fim.'),
    }),
    s('magico', 'adjective', {
      definition: 'che non è di questo mondo, come nelle favole',
      definitionPt: 'que não é deste mundo, como nos contos',
      translationPt: 'mágico', english: 'magic, magical', topics: ['descriptions'],
      examples: [
        x('Le parole ____ sono « per favore ».', 'magiche', 'As palavras mágicas são "por favor".'),
        x("È un'isola ____, dicono.", 'magica', 'É uma ilha mágica, dizem.'),
        x('Il nonno aveva un cappello ____.', 'magico', 'O vovô tinha um chapéu mágico.', 'im'),
      ],
      explanation: why('Quem faz truques é **il mago**. O plural masculino amolece: magici.'),
    }),
    s('accogliente', 'adjective', {
      definition: 'dove ci si sente bene e benvenuti',
      definitionPt: 'onde a gente se sente bem e bem-vindo',
      translationPt: 'aconchegante, acolhedor', english: 'cozy, welcoming', topics: ['descriptions', 'home'],
      examples: [
        x('Che stanza ____!', 'accogliente', 'Que quarto aconchegante!'),
        x('Il rifugio è piccolo ma ____.', 'accogliente', 'O abrigo é pequeno, mas aconchegante.'),
        x('Gli abitanti sono molto ____.', 'accoglienti', 'Os moradores são muito acolhedores.'),
      ],
      explanation: why('De accogliere (acolher). O gl é "lh": ak-ko-**LHÈN**-te.'),
    }),
    s('solido', 'adjective', {
      definition: 'forte, che non si rompe facilmente',
      definitionPt: 'forte, que não se quebra com facilidade',
      translationPt: 'sólido, firme', english: 'solid, sturdy', topics: ['descriptions'],
      examples: [
        x('La casa è vecchia ma ____.', 'solida', 'A casa é velha, mas firme.'),
        x('Cerchiamo un legno ____ per i pali.', 'solido', 'Procuramos uma madeira firme para as estacas.'),
        x('Hanno basi ____.', 'solide', 'Eles têm bases sólidas.'),
      ],
      explanation: why('Um l só: **SÒ-li-do**. O dinheiro, i soldi, vem de uma moeda "sólida", o soldo.'),
    }),
  ],
}
