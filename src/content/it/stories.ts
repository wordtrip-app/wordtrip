import type { Cefr } from '../types.ts'
import type { CityStory } from '../en/stories.ts'

// The characters of the Italian trip, all different from the ones of the other courses.

export const CUSTOMS_OFFICERS: Record<Cefr, { name: string; about: string }> = {
  A1: { name: 'Sargento Iolanda, da ponte de São Borja', about: 'Depois das ruínas de São Miguel, a estrada cruza o rio Uruguai para a Argentina. Antes de levantar a cancela, ela confere todo o italiano que você juntou no Brasil dos imigrantes.' },
  A2: { name: 'Contramestre Nando, do porto de Fremantle', about: 'Neto de pescadores italianos, guarda a rampa do navio para o Mar Vermelho. Só sobe a bordo quem mostra, por escrito, todo o italiano da Argentina à Austrália.' },
  B1: { name: 'Inspetora Ornella, da fronteira de Chiasso', about: 'Tem um relógio em cada pulso e nenhuma pressa. Do outro lado da cancela está a Itália, e ela quer ver todo o italiano do trecho, do Mar Vermelho à Suíça.' },
  B2: { name: 'Centurião Cássio, do portão do Coliseu', about: 'Carimba o último visto da viagem com o cabo da espada. Antes, confere por escrito todo o italiano da Itália, do Lago de Como a Roma.' },
}

export const FINAL_BOSS = {
  icon: '📖',
  name: 'Dante e Virgílio, da Divina Comédia',
  about: 'Dante escreveu o livro que ajudou a formar o italiano; Virgílio foi o guia dele. Os dois esperam no centro do Coliseu e só mostram a saída a quem responde a tudo o que a viagem ensinou, do Brasil a Roma.',
}

export const STORIES: Record<string, CityStory> = {
  'it:a1:01': {
    boss: { name: 'Nonna Assunta, da cantina da esquina', icon: '👵🏻', about: 'Faz macarrão à mão todo domingo e fala com as mãos cheias de farinha. Tem na gaveta o mapa da estrada até Roma, mas só o entrega a quem conversar com ela em italiano até o café.' },
    curiosity: {
      pt: 'Você já fala um pouco de italiano sem saber: "tchau" vem de "ciao", e nhoque, lasanha e mozarela vêm de "gnocchi", "lasagna" e "mozzarella". Só que, na Itália, "ciao" também serve para dizer oi.',
      it: 'Parli già un po\' di italiano senza saperlo: « tchau » viene da « ciao », e « nhoque », « lasanha » e « mozarela » vengono da « gnocchi », « lasagna » e « mozzarella ». Però in Italia « ciao » si dice anche quando si arriva.',
    },
  },
  'it:a1:02': {
    boss: { name: 'Seu Ruschel, guardião dos beija-flores', icon: '👴🏼', about: 'Pendura bebedouros de água doce em todas as árvores e conhece cada beija-flor pelo nome. Só conta onde eles fazem ninho a quem pergunta em italiano, e bem baixinho.' },
    curiosity: {
      pt: 'Santa Teresa é a terra de Augusto Ruschi, o naturalista que estudou os beija-flores e as orquídeas da Mata Atlântica. Ele era filho de imigrantes italianos. Em italiano, beija-flor é « colibrì », com o acento no fim.',
      it: 'Santa Teresa è la terra di Augusto Ruschi, il naturalista che ha studiato i colibrì e le orchidee della Mata Atlântica. Era figlio di immigrati italiani. In italiano il « beija-flor » si chiama « colibrì », con l\'accento alla fine.',
    },
  },
  'it:a1:03': {
    boss: { name: 'Tia Gema, da panela gigante', icon: '👩🏻‍🍳', about: 'Mexe a polenta com um remo de madeira e nunca larga o fogão. Quem errar o nome de um talher em italiano ganha o remo e mexe até o fim da festa.' },
    curiosity: {
      pt: 'Na Festa da Polenta, a grande atração é o tombo: uma panela enorme vira de uma vez e a polenta cai inteira na mesa. Durante séculos, a polenta foi a comida de todo dia no norte da Itália, de onde veio boa parte dos imigrantes.',
      it: 'Alla Festa della Polenta il momento più atteso è il « tombo »: una pentola enorme si rovescia e la polenta cade tutta sul tavolo. Per secoli la polenta è stata il cibo di ogni giorno nel nord d\'Italia, da dove sono venuti molti immigrati.',
    },
  },
  'it:a1:04': {
    boss: { name: 'Dona Celeste, guia da Pampulha', icon: '👩🏽‍🦱', about: 'Faz o passeio da lagoa de costas, sem tropeçar, para olhar os turistas nos olhos. No fim, pergunta em italiano onde fica cada coisa. Quem se perder dá outra volta na lagoa.' },
    curiosity: {
      pt: 'A igreja da Pampulha, de Oscar Niemeyer, ficou pronta em 1943, mas a Igreja Católica achou o prédio moderno demais e só aceitou rezar missa lá em 1959. Os painéis são de Candido Portinari, filho de imigrantes do Vêneto.',
      it: 'La chiesa di Pampulha, di Oscar Niemeyer, è pronta dal 1943, ma per la Chiesa cattolica era troppo moderna: la prima messa è arrivata solo nel 1959. I pannelli sono di Candido Portinari, figlio di immigrati veneti.',
    },
  },
  'it:a1:05': {
    boss: { name: 'Doutor Ampélio, das termas', icon: '👨🏻‍⚕️', about: 'Receita banho quente para tudo, de dor nas costas a coração partido. A consulta é dentro da banheira, e ele só entende os sintomas em italiano.' },
    curiosity: {
      pt: 'Em Poços de Caldas a água sai quente da terra e tem cheiro de enxofre. A cidade fica dentro de uma grande caldeira, o que sobrou de um vulcão extinto há milhões de anos. Os antigos romanos também adoravam banhos assim: eram as « terme ».',
      it: 'A Poços de Caldas l\'acqua esce calda dalla terra e ha odore di zolfo. La città è dentro una grande caldera, quello che resta di un vulcano spento da milioni di anni. Anche gli antichi romani amavano questi bagni: erano le terme.',
    },
  },
  'it:a1:06': {
    boss: { name: 'Madame Fiorella, da loja de malhas', icon: '🧣', about: 'Tricota um cachecol sem fim que já dá a volta na praça. Acerta o seu tamanho de olho, mas só baixa o preço para quem pechincha em italiano.' },
    curiosity: {
      pt: 'Campos do Jordão é a cidade mais alta do Brasil, a mais de 1.600 metros. No inverno, a temperatura às vezes cai abaixo de zero e a grama amanhece branca. Não é neve: é geada, em italiano « brina ».',
      it: 'Campos do Jordão è la città più alta del Brasile, a più di 1.600 metri. In inverno la temperatura a volte scende sotto zero e al mattino l\'erba è bianca. Non è neve: è « geada », in italiano « brina ».',
    },
  },
  'it:a1:07': {
    boss: { name: 'Capitão Salvatore, do último cargueiro', icon: '👨🏼‍✈️', about: 'Atravessou o Atlântico tantas vezes que toma café de pé, balançando. Deixa subir no navio quem souber dizer em italiano para onde vai, quando e com quantas malas.' },
    curiosity: {
      pt: 'Milhares de imigrantes italianos desembarcaram no porto de Santos e dali subiram a serra de trem para trabalhar nas fazendas de café. O antigo prédio da Bolsa do Café, de 1922, hoje é um museu.',
      it: 'Migliaia di immigrati italiani sono arrivati al porto di Santos e da lì sono saliti in treno per lavorare nelle piantagioni di caffè. Il vecchio palazzo della Borsa del Caffè, del 1922, oggi è un museo.',
    },
  },
  'it:a1:08': {
    boss: { name: 'Irmã Benedetta, sineira do santuário', icon: '⛪', about: 'Conhece a árvore genealógica de todas as famílias do vale e nunca esquece um primo. Antes de tocar o sino, quer que você apresente a sua família em italiano.' },
    curiosity: {
      pt: 'Santa Paulina, a primeira santa do Brasil, nasceu na Itália, no Trentino, com o nome de Amabile Visintainer. Chegou criança a Santa Catarina com a família e foi declarada santa em 2002.',
      it: 'Santa Paulina, la prima santa del Brasile, è nata in Italia, in Trentino, con il nome di Amabile Visintainer. È arrivata da bambina a Santa Catarina con la famiglia ed è diventata santa nel 2002.',
    },
  },
  'it:a1:09': {
    boss: { name: 'O Mascarado da Gôndola', icon: '🎭', about: 'Ninguém sabe quem é: aparece todo carnaval, de capa preta, e só fala italiano. Dizem que tira a máscara para quem responder a tudo sem rir.' },
    curiosity: {
      pt: 'A gôndola da praça de Nova Veneza veio de Veneza, na Itália, de presente. A cidade também faz um carnaval de máscaras no estilo veneziano. A palavra « carnevale » costuma ser explicada por « carnem levare »: tirar a carne, antes da Quaresma.',
      it: 'La gondola nella piazza di Nova Veneza è arrivata da Venezia, in regalo. La città fa anche un carnevale in maschera, come i veneziani. Di solito la parola « carnevale » si spiega con « carnem levare »: togliere la carne, prima della Quaresima.',
    },
  },
  'it:a1:10': {
    boss: { name: 'Nono Ângelo, carpinteiro das casas', icon: '👴🏻', about: 'Construiu metade das casas da praça sem usar um só prego. Bate na madeira e escuta: se o seu italiano soar oco, ele manda refazer.' },
    curiosity: {
      pt: 'Antônio Prado guarda cerca de cinquenta casas dos imigrantes, quase todas de madeira, protegidas como patrimônio. Ali foram gravadas cenas do filme O Quatrilho, indicado ao Oscar. O nome vem de um jogo de cartas dos imigrantes.',
      it: 'Antônio Prado conserva circa cinquanta case degli immigrati, quasi tutte di legno, protette come patrimonio. Qui sono state girate scene del film « O Quatrilho », candidato all\'Oscar. Il nome viene da un gioco di carte degli immigrati.',
    },
  },
  'it:a1:11': {
    boss: { name: 'Maquinista Beppo, da Maria Fumaça', icon: '🚂', about: 'Alimenta a caldeira com lenha de parreira e apita no ritmo da tarantela. Só para o trem na sua vinícola se você pedir a parada em italiano, antes da curva.' },
    curiosity: {
      pt: 'O Vale dos Vinhedos, em Bento Gonçalves, foi a primeira região do Brasil com denominação de origem para o vinho. Muitos descendentes de italianos da serra ainda falam talian, uma língua que nasceu do vêneto misturado com o português.',
      it: 'Il Vale dos Vinhedos, a Bento Gonçalves, è stata la prima zona del Brasile con una denominazione di origine per il vino. Molti discendenti di italiani della zona parlano ancora il talian, una lingua nata dal veneto mescolato al portoghese.',
    },
  },
  'it:a1:12': {
    boss: { name: 'Cacique Tibiriá, guardião das ruínas', icon: '🏹', about: 'Conta a história das missões à noite, com as pedras iluminadas atrás dele. Aprendeu italiano com os livros dos jesuítas e quer ouvir a sua viagem inteira antes de mostrar a estrada da ponte.' },
    curiosity: {
      pt: 'A igreja de São Miguel, do século 18, foi projetada por um jesuíta italiano, Gian Battista Primoli, nascido em Milão, e construída pelos guaranis. Desde 1983 as ruínas são Patrimônio Mundial da Unesco.',
      it: 'La chiesa di São Miguel, del Settecento, è il progetto di un gesuita italiano, Gian Battista Primoli, nato a Milano, ed è stata costruita dai guaraní. Dal 1983 le rovine sono Patrimonio Mondiale dell\'Unesco.',
    },
  },
  'it:a2:01': {
    boss: { name: 'Guarda-parque Itatí, dos Esteros', icon: '🛶', about: 'Empurra a canoa com uma vara de três metros e fala baixo para não acordar os jacarés. Quer cada bicho do caminho no nome certo, em italiano, antes de encostar na margem.' },
    curiosity: {
      pt: 'Iberá vem do guarani e quer dizer “água que brilha”. É um dos maiores pântanos do mundo. A onça-pintada tinha sumido dali fazia cerca de setenta anos: voltou a viver solta nos Esteros em 2021, graças a um projeto de reintrodução.',
      it: 'Iberá viene dal guaraní e vuol dire « acqua che brilla ». È una delle paludi più grandi del mondo. Il giaguaro era sparito da circa settant\'anni: è tornato a vivere libero negli Esteros nel 2021, grazie a un progetto di reintroduzione.',
    },
  },
  'it:a2:02': {
    boss: { name: 'Nonna Catine, rainha do salame', icon: '🥓', about: 'Corta o salame na faca, sempre na diagonal, e não dá a receita a ninguém. Se o seu pedido vier com a palavra errada, ela serve só o pão.' },
    curiosity: {
      pt: 'Colonia Caroya foi fundada em 1878 por famílias do Friul, no nordeste da Itália. O salame da cidade tem indicação geográfica, um selo que diz de onde ele vem, e alguns moradores ainda falam friulano.',
      it: 'Colonia Caroya è stata fondata nel 1878 da famiglie del Friuli, nel nord-est dell\'Italia. Il salame della città ha un\'indicazione geografica, un marchio che dice da dove viene, e alcuni abitanti parlano ancora il friulano.',
    },
  },
  'it:a2:03': {
    boss: { name: 'Professora Amelia Ferraris, do museu', icon: '🦕', about: 'Limpa ossos de dinossauro com um pincel e corrige provas com a mesma calma. Para ela, um erro bem explicado vale mais que uma resposta chutada.' },
    curiosity: {
      pt: 'La Plata nasceu no papel: foi desenhada inteira antes de ser construída, em 1882, como um quadrado cortado por diagonais, com uma praça a cada seis quarteirões. Milhares de italianos vieram construí-la, e muitos ficaram.',
      it: 'La Plata è nata sulla carta: è stata disegnata tutta prima di essere costruita, nel 1882, come un quadrato tagliato da diagonali, con una piazza ogni sei isolati. Migliaia di italiani sono venuti a costruirla, e molti sono rimasti.',
    },
  },
  'it:a2:04': {
    boss: { name: 'Salva-vidas Tano, da praia Bristol', icon: '🏖️', about: 'Apita para quem entra no mar e para quem conjuga errado. Passou quarenta verões na mesma cadeira alta e só libera a onda boa a quem pede direito.' },
    curiosity: {
      pt: 'O compositor Astor Piazzolla, que reinventou o tango, nasceu em Mar del Plata em 1921, em uma família de origem italiana. Na orla, dois leões-marinhos de pedra enormes são a foto obrigatória de quem visita a cidade.',
      it: 'Il compositore Astor Piazzolla, che ha reinventato il tango, è nato a Mar del Plata nel 1921, in una famiglia di origine italiana. Sul lungomare, due enormi leoni marini di pietra sono la foto obbligatoria di chi visita la città.',
    },
  },
  'it:a2:05': {
    boss: { name: 'Ayelén, guia do vulcão', icon: '🌋', about: 'Já subiu o Villarrica mais de duzentas vezes e escuta a montanha com a mão no chão. Só entrega o capacete a quem entende um aviso em italiano na primeira vez.' },
    curiosity: {
      pt: 'O Villarrica é um dos vulcões mais ativos do Chile e um dos poucos do mundo com um lago de lava na cratera. O povo mapuche o chama de Rucapillán, a casa do pillán, um espírito poderoso.',
      it: 'Il Villarrica è uno dei vulcani più attivi del Cile e uno dei pochi al mondo con un lago di lava nel cratere. Il popolo mapuche lo chiama Rucapillán, la casa del pillán, uno spirito potente.',
    },
  },
  'it:a2:06': {
    boss: { name: 'Dona Ermínia, da casa dos imigrantes', icon: '👵🏼', about: 'Guarda as cartas de amor e as brigas de três gerações numa lata de biscoito. Lê uma por dia, em voz alta, e pede que você termine a frase.' },
    curiosity: {
      pt: 'Capitán Pastene foi fundada no começo do século 20 por famílias da região de Módena, em pleno território mapuche. O nome homenageia Giovanni Battista Pastene, navegador genovês que explorou a costa do Chile no século 16.',
      it: 'Capitán Pastene è stata fondata all\'inizio del Novecento da famiglie della zona di Modena, in pieno territorio mapuche. Il nome ricorda Giovanni Battista Pastene, navigatore genovese che ha esplorato la costa del Cile nel Cinquecento.',
    },
  },
  'it:a2:07': {
    boss: { name: 'Mestre Lautaro, carpinteiro das palafitas', icon: '🔨', about: 'Constrói igrejas e barcos do mesmo jeito: madeira, encaixe e paciência. Diz que já viu o navio-fantasma e só conta como foi a quem arruma a casa em italiano.' },
    curiosity: {
      pt: 'Em Chiloé, quando uma família muda de lugar, às vezes a casa vai junto: os vizinhos a puxam com bois e troncos, e a recompensa é um grande almoço. O costume se chama minga. Dezesseis igrejas de madeira das ilhas são Patrimônio Mundial.',
      it: 'A Chiloé, quando una famiglia si trasferisce, a volte la casa va con lei: i vicini la tirano con buoi e tronchi, e il premio è un grande pranzo. L\'usanza si chiama minga. Sedici chiese di legno delle isole sono Patrimonio Mondiale.',
    },
  },
  'it:a2:08': {
    boss: { name: 'Maestra Violetta Crane, da Opera House', icon: '🎼', about: 'Rege a orquestra com uma mão e silencia celulares com a outra. Garante que, na ópera, uma vogal italiana errada quebra taças no camarote.' },
    curiosity: {
      pt: 'O arquiteto da Opera House, o dinamarquês Jørn Utzon, deixou o projeto em 1966, antes do fim da obra, e nunca voltou para ver o prédio pronto. O telhado tem mais de um milhão de azulejos. Palavras como piano, soprano e opera são italianas no mundo todo.',
      it: 'L\'architetto dell\'Opera House, il danese Jørn Utzon, ha lasciato il progetto nel 1966, prima della fine dei lavori, e non è mai tornato a vedere l\'edificio finito. Il tetto ha più di un milione di piastrelle. Parole come piano, soprano e opera sono italiane in tutto il mondo.',
    },
  },
  'it:a2:09': {
    boss: { name: 'Seu Bepi Rossetto, dono dos laranjais', icon: '🍊', about: 'Conta as caixas de cabeça e os centavos em voz alta. Paga em dia, mas só assina o contrato de quem negocia em italiano sem gaguejar.' },
    curiosity: {
      pt: 'Griffith foi planejada por Walter Burley Griffin, o mesmo arquiteto que desenhou Camberra, a capital da Austrália. Boa parte dos moradores tem origem italiana, principalmente do Vêneto e da Calábria.',
      it: 'Griffith è stata progettata da Walter Burley Griffin, lo stesso architetto che ha disegnato Canberra, la capitale dell\'Australia. Buona parte degli abitanti ha origini italiane, soprattutto del Veneto e della Calabria.',
    },
  },
  'it:a2:10': {
    boss: { name: 'Barista Gino Lazzaro, da Lygon Street', icon: '☕', about: 'Desenha corações na espuma e sabe a fofoca de cada mesa. O café sai rápido; a conversa, só com quem dá opinião em italiano e aguenta a resposta.' },
    curiosity: {
      pt: 'Melbourne tem a maior rede de bondes do mundo. Os italianos que chegaram depois da Segunda Guerra ajudaram a espalhar o café espresso pela cidade, e a Lygon Street, no bairro de Carlton, virou a sua Little Italy.',
      it: 'Melbourne ha la rete di tram più grande del mondo. Gli italiani arrivati dopo la Seconda guerra mondiale hanno aiutato a diffondere il caffè espresso in città, e Lygon Street, nel quartiere di Carlton, è diventata la sua Little Italy.',
    },
  },
  'it:a2:11': {
    boss: { name: 'Tia Marlene, guardiã das histórias', icon: '🌌', about: 'Conhece cada poço, cada estrela e cada silêncio em volta da rocha. Conta uma parte da história, para, e espera que você diga em italiano o que aprendeu a respeitar.' },
    curiosity: {
      pt: 'Uluru foi devolvida ao povo Anangu em 1985, e desde outubro de 2019 é proibido subir na rocha, que para eles é sagrada. Ela tem 348 metros de altura, e a maior parte está escondida debaixo da terra.',
      it: 'Uluru è stata restituita al popolo Anangu nel 1985, e dall\'ottobre del 2019 è vietato salire sulla roccia, che per loro è sacra. È alta 348 metri, e la maggior parte è nascosta sotto terra.',
    },
  },
  'it:a2:12': {
    boss: { name: 'Capitã Rosaria, da frota de Fremantle', icon: '⚓', about: 'Neta de pescadores de Molfetta, comanda o navio que leva o motorhome ao Mar Vermelho. Confere cada papel e só sopra o apito depois de uma despedida em bom italiano.' },
    curiosity: {
      pt: 'Todo ano, em outubro, Fremantle benze os seus barcos de pesca. A festa foi trazida em 1948 por pescadores italianos, muitos deles de Molfetta, na Puglia, e de Capo d\'Orlando, na Sicília.',
      it: 'Ogni anno, a ottobre, Fremantle benedice le sue barche da pesca. La festa è stata portata nel 1948 dai pescatori italiani, molti di loro di Molfetta, in Puglia, e di Capo d\'Orlando, in Sicilia.',
    },
  },
  'it:b1:01': {
    boss: { name: 'Zula, chefe do cais de Massaua', icon: '🏗️', about: 'Manda no porto com um apito e uma grua que canta. Desconfia de toda carga, mas nunca deixa ninguém sem um chá.' },
    curiosity: {
      pt: 'Boa parte do centro antigo de Massaua fica em duas ilhas, ligadas à terra firme por aterros. Muitas casas foram construídas com blocos de coral tirados do mar.',
      it: 'Gran parte del centro antico di Massaua sta su due isole, collegate alla terraferma da strade sul mare. Molte case sono state costruite con blocchi di corallo presi dal mare.',
    },
  },
  'it:b1:02': {
    boss: { name: 'Haile, ciclista e barista de Asmara', icon: '🚴🏿', about: 'Sobe até Asmara de bicicleta antes do café da manhã e tira o melhor macchiato da cidade. Só serve quem sabe pedir.' },
    curiosity: {
      pt: 'Asmara fica a mais de 2.300 metros de altitude e é Patrimônio Mundial da UNESCO desde 2017 pela sua arquitetura modernista. Um posto de gasolina dos anos 1930, o Fiat Tagliero, tem a forma de um avião.',
      it: 'Asmara si trova a più di 2.300 metri di altitudine ed è Patrimonio mondiale dell\'UNESCO dal 2017 per la sua architettura modernista. Un distributore di benzina degli anni Trenta, il Fiat Tagliero, ha la forma di un aereo.',
    },
  },
  'it:b1:03': {
    boss: { name: 'Nadia, engenheira do templo', icon: '👷🏽‍♀️', about: 'Neta de um dos operários que mudaram o templo de lugar. Mede tudo duas vezes, inclusive as suas respostas.' },
    curiosity: {
      pt: 'Nos anos 1960, os templos de Abu Simbel foram cortados em blocos e remontados cerca de 65 metros mais alto, para não ficarem debaixo da água da represa de Assuã. Empresas de vários países trabalharam juntas, e uma italiana estava entre elas.',
      it: 'Negli anni Sessanta i templi di Abu Simbel sono stati tagliati in blocchi e rimontati circa 65 metri più in alto, per non finire sotto l\'acqua della diga di Assuan. Hanno lavorato insieme imprese di vari Paesi, e una era italiana.',
    },
  },
  'it:b1:04': {
    boss: { name: 'Ahmose, a múmia insone', icon: '🧟', about: 'Dormiu três mil anos e agora não consegue mais pegar no sono. Conversa com quem passa pelo vale e conhece todos os ladrões pelo nome.' },
    curiosity: {
      pt: 'O arqueólogo Howard Carter encontrou o túmulo de Tutancâmon no Vale dos Reis em 1922. Ele levou cerca de dez anos para tirar e catalogar mais de cinco mil objetos.',
      it: 'L\'archeologo Howard Carter ha trovato la tomba di Tutankhamon nella Valle dei Re nel 1922. Ci sono voluti circa dieci anni per portare fuori e catalogare più di cinquemila oggetti.',
    },
  },
  'it:b1:05': {
    boss: { name: 'Nefer, a Esfinge entediada', icon: '🦁', about: 'Faz a mesma pergunta há milênios e já cansou da resposta certa. Quem erra não é devorado: só ouve a pergunta outra vez.' },
    curiosity: {
      pt: 'A Grande Pirâmide de Gizé foi a construção mais alta do mundo por mais de 3.800 anos. Ela tem cerca de 2,3 milhões de blocos de pedra.',
      it: 'La Grande Piramide di Giza è stata la costruzione più alta del mondo per più di 3.800 anni. È fatta di circa 2,3 milioni di blocchi di pietra.',
    },
  },
  'it:b1:06': {
    boss: { name: 'Selene, bibliotecária fantasma', icon: '👻', about: 'Cuida há dois mil anos de uma lista de livros atrasados. Fala baixinho e perdoa tudo, menos página dobrada.' },
    curiosity: {
      pt: 'A antiga Biblioteca de Alexandria foi uma das maiores do mundo antigo. A nova, a Bibliotheca Alexandrina, abriu em 2002, e a sua parede de granito tem letras de cerca de 120 escritas.',
      it: 'L\'antica Biblioteca di Alessandria era una delle più grandi del mondo antico. Quella nuova, la Bibliotheca Alexandrina, ha aperto nel 2002, e il suo muro di granito porta lettere di circa 120 scritture.',
    },
  },
  'it:b1:07': {
    boss: { name: 'Fra Guglielmo, cavaleiro aposentado', icon: '🗡️', about: 'Ainda usa armadura para ir à padaria e desafia todo mundo para um duelo de palavras. Perde a espada uma vez por semana.' },
    curiosity: {
      pt: 'Valeta leva o nome de Jean de Valette, o grão-mestre que resistiu ao Grande Cerco de 1565. O italiano foi língua oficial de Malta até 1934, e cerca de metade do vocabulário maltês vem do italiano e do siciliano.',
      it: 'La Valletta prende il nome da Jean de Valette, il gran maestro che ha resistito al Grande Assedio del 1565. L\'italiano è stato lingua ufficiale di Malta fino al 1934, e circa metà del vocabolario maltese viene dall\'italiano e dal siciliano.',
    },
  },
  'it:b1:08': {
    boss: { name: 'Condessa Violante, a mais discreta de Mdina', icon: '🪭', about: 'Jura que nunca escuta atrás da porta, mas sabe tudo de todos. Conta cada segredo uma vez só, e bem baixinho.' },
    curiosity: {
      pt: 'Mdina é chamada de "cidade silenciosa". Dentro das muralhas moram poucas centenas de pessoas, e só alguns carros, como os dos moradores, podem entrar.',
      it: 'Mdina è chiamata "la città silenziosa". Dentro le mura abitano poche centinaia di persone, e possono entrare solo poche auto, come quelle dei residenti.',
    },
  },
  'it:b1:09': {
    boss: { name: 'Nonna Karmena, rendeira de Gozo', icon: '🧶', about: 'Faz renda, queijo e sal, tudo no mesmo dia. Puxa conversa com as cabras e corrige quem fala com pressa.' },
    curiosity: {
      pt: 'Os templos de Ġgantija, em Gozo, têm mais de 5.500 anos: são mais velhos que as pirâmides do Egito. O nome vem de "gigante", porque se dizia que gigantes tinham erguido aquelas pedras.',
      it: 'I templi di Ġgantija, a Gozo, hanno più di 5.500 anni: sono più vecchi delle piramidi d\'Egitto. Il nome viene da "gigante", perché si diceva che quelle pietre le avessero alzate i giganti.',
    },
  },
  'it:b1:10': {
    boss: { name: 'Afrodite, fotógrafa de casais', icon: '📸', about: 'Já fotografou mil pedidos de casamento no mesmo degrau. Chora em todos eles e cobra por lágrima.' },
    curiosity: {
      pt: 'A forma de meia-lua de Santorini é o que restou de um vulcão. Uma enorme erupção, há cerca de 3.600 anos, fez afundar o centro da ilha.',
      it: 'La forma a mezzaluna di Santorini è quello che resta di un vulcano. Un\'enorme eruzione, circa 3.600 anni fa, ha fatto sprofondare il centro dell\'isola.',
    },
  },
  'it:b1:11': {
    boss: { name: 'Doutora Kalliope, médica do hospital dos cavaleiros', icon: '🩺', about: 'Atende turistas queimados de sol e cavaleiros imaginários. Receita sombra, água e três frases em italiano por dia.' },
    curiosity: {
      pt: 'Em Rodes, os cavaleiros hospitalários construíram no século XV um grande hospital, que hoje é o museu arqueológico. O Colosso, uma das sete maravilhas do mundo antigo, também ficava nesta ilha.',
      it: 'A Rodi i cavalieri ospitalieri hanno costruito nel Quattrocento un grande ospedale, che oggi è il museo archeologico. Anche il Colosso, una delle sette meraviglie del mondo antico, era su quest\'isola.',
    },
  },
  'it:b1:12': {
    boss: { name: 'Kyria Eleni, cozinheira de Chania', icon: '👩‍🍳', about: 'Não aceita "estou satisfeito" como resposta. Mede azeite em litros e carinho em porções.' },
    curiosity: {
      pt: 'Em Vouves, perto de Chania, uma oliveira ainda dá azeitonas com pelo menos dois mil anos de idade. O porto da cidade foi construído pelos venezianos, que ficaram em Creta por mais de quatro séculos.',
      it: 'A Vouves, vicino a Chania, un ulivo di almeno duemila anni dà ancora olive. Il porto della città è stato costruito dai veneziani, rimasti a Creta per più di quattro secoli.',
    },
  },
  'it:b1:13': {
    boss: { name: 'Spiros, técnico de todos os esportes', icon: '🏏', about: 'Treina críquete, futebol, natação e até o seu italiano. Apita quando você erra e quando ele está com fome.' },
    curiosity: {
      pt: 'Em Corfu joga-se críquete desde 1823, uma herança dos ingleses. O campo ficava bem no centro, na Spianada, uma das maiores praças da Grécia.',
      it: 'A Corfù si gioca a cricket dal 1823, un\'eredità degli inglesi. Il campo era in pieno centro, sulla Spianada, una delle piazze più grandi della Grecia.',
    },
  },
  'it:b1:14': {
    boss: { name: 'Nonna Drita, vigia das mil janelas', icon: '🪟', about: 'Vê a cidade inteira sem sair da poltrona. Sabe quem se mudou, quem pintou a parede e quem deixou a luz acesa.' },
    curiosity: {
      pt: 'Berat é chamada de "cidade das mil janelas", pelas casas otomanas cheias de janelas que sobem o morro. No castelo, lá em cima, ainda mora gente.',
      it: 'Berat è chiamata "la città delle mille finestre", per le case ottomane piene di finestre che salgono sulla collina. Nel castello, lassù, vive ancora della gente.',
    },
  },
  'it:b1:15': {
    boss: { name: 'Arben, candidato a tudo', icon: '🎤', about: 'Já disputou todas as eleições de Tirana, até a de síndico. Promete muito, mas quer ouvir a sua opinião primeiro.' },
    curiosity: {
      pt: 'A Albânia tem mais de cem mil bunkers do tempo da ditadura, que durou até o começo dos anos 1990. Alguns viraram museus em Tirana. Muitos albaneses aprenderam italiano vendo a TV da Itália às escondidas.',
      it: 'In Albania ci sono più di centomila bunker del tempo della dittatura, finita all\'inizio degli anni Novanta. Alcuni sono diventati musei a Tirana. Molti albanesi hanno imparato l\'italiano guardando di nascosto la TV italiana.',
    },
  },
  'it:b1:16': {
    boss: { name: 'Baffone, o gato capitão', icon: '😼', about: 'Dorme sobre a muralha e comanda todos os gatos de Kotor. Aceita sardinhas, mas não aceita erro de gramática.' },
    curiosity: {
      pt: 'Kotor é famosa pelos seus gatos e tem até um museu dedicado a eles. A muralha sobe a montanha por cerca de 1.350 degraus.',
      it: 'Kotor è famosa per i suoi gatti e ha perfino un museo dedicato a loro. Le mura salgono sulla montagna con circa 1.350 gradini.',
    },
  },
  'it:b1:17': {
    boss: { name: 'Orsola, embaixadora de Ragusa', icon: '🕊️', about: 'Resolve qualquer briga com três frases e um sorriso. Nunca perdeu uma negociação, nem com o próprio gato.' },
    curiosity: {
      pt: 'Dubrovnik, a antiga Ragusa, criou em 1377 uma das primeiras quarentenas do mundo: quem vinha de lugares com peste esperava trinta dias antes de entrar. O italiano era uma das línguas dos documentos da república.',
      it: 'Dubrovnik, l\'antica Ragusa, ha creato nel 1377 una delle prime quarantene del mondo: chi veniva da luoghi con la peste aspettava trenta giorni prima di entrare. L\'italiano era una delle lingue dei documenti della repubblica.',
    },
  },
  'it:b1:18': {
    boss: { name: 'Diocleziano, imperador aposentado', icon: '🥬', about: 'Largou o Império Romano para plantar repolhos. Mostra a horta a todo mundo e só fala de política depois da sopa.' },
    curiosity: {
      pt: 'O imperador Diocleciano deixou o poder em 305 e foi morar no palácio que hoje é o centro de Split. Quando pediram que ele voltasse, conta-se que respondeu falando dos repolhos da sua horta.',
      it: 'L\'imperatore Diocleziano ha lasciato il potere nel 305 ed è andato a vivere nel palazzo che oggi è il centro di Spalato. Quando gli hanno chiesto di tornare, si racconta che abbia risposto parlando dei cavoli del suo orto.',
    },
  },
  'it:b1:19': {
    boss: { name: 'Vesna, afinadora do mar', icon: '🎶', about: 'Escuta as ondas com um diapasão e anota cada nota. Fica brava com quem joga plástico na orquestra dela.' },
    curiosity: {
      pt: 'O Órgão do Mar de Zadar, de 2005, tem 35 tubos escondidos sob os degraus da orla: são as ondas que tocam. Ao lado, a Saudação ao Sol guarda a luz do dia e se acende à noite.',
      it: 'L\'Organo marino di Zara, del 2005, ha 35 canne nascoste sotto i gradini del lungomare: a suonare sono le onde. Accanto, il Saluto al Sole raccoglie la luce del giorno e si accende di notte.',
    },
  },
  'it:b1:20': {
    boss: { name: 'Mestre Bepi, pescador de palavras', icon: '🛶', about: 'Pesca de manhã e dá aula de tarde, em duas línguas e um dialeto. Joga de volta ao mar toda palavra mal pronunciada.' },
    curiosity: {
      pt: 'Em Rovinj, o italiano é oficial ao lado do croata: as placas trazem os dois nomes, Rovinj e Rovigno. A batana, o barquinho de pesca de fundo chato, tem até um museu.',
      it: 'A Rovigno l\'italiano è lingua ufficiale accanto al croato: i cartelli portano i due nomi, Rovinj e Rovigno. La batana, la piccola barca da pesca dal fondo piatto, ha perfino un museo.',
    },
  },
  'it:b1:21': {
    boss: { name: 'Giuseppe, violinista fantasma', icon: '🎻', about: 'Toca à meia-noite na praça e procura há séculos a nota que ouviu em sonho. Aplaude quem acerta a pronúncia.' },
    curiosity: {
      pt: 'O violinista Giuseppe Tartini nasceu em Piran em 1692. Ele contava que tinha sonhado com o diabo tocando violino ao pé da sua cama, e assim nasceu a sonata "O trilo do diabo".',
      it: 'Il violinista Giuseppe Tartini è nato a Pirano nel 1692. Raccontava di avere sognato il diavolo che suonava il violino ai piedi del suo letto, e così è nata la sonata "Il trillo del diavolo".',
    },
  },
  'it:b1:22': {
    boss: { name: 'Tone, barqueiro dos noivos', icon: '🚣', about: 'Leva noivos à ilha há quarenta anos e já ouviu todas as promessas. Só rema de volta quando você toca o sino.' },
    curiosity: {
      pt: 'Para se casar na ilha de Bled, o noivo deve subir 99 degraus com a noiva no colo, em silêncio. Dentro da igreja há um sino dos desejos.',
      it: 'Per sposarsi sull\'isola di Bled, lo sposo deve salire 99 scalini con la sposa in braccio, in silenzio. Dentro la chiesa c\'è una campana dei desideri.',
    },
  },
  'it:b1:23': {
    boss: { name: 'Battista, maquinista do Bernina', icon: '🚂', about: 'Conhece cada curva pelo nome e nunca chegou atrasado. Para o trem por uma vaca, mas não por um turista.' },
    curiosity: {
      pt: 'O trem do Bernina sobe até 2.253 metros sem cremalheira e desce até o vale de Poschiavo. No viaduto de Brusio, ele dá uma volta completa para perder altura.',
      it: 'Il treno del Bernina sale fino a 2.253 metri senza cremagliera e scende fino alla valle di Poschiavo. Sul viadotto di Brusio fa un giro completo per perdere quota.',
    },
  },
  'it:b1:24': {
    boss: { name: 'Goffredo, juiz dos três castelos', icon: '👨‍⚖️', about: 'Julga tudo, do roubo de queijo ao sotaque dos turistas. Bate o martelo com força, mas adora uma boa desculpa.' },
    curiosity: {
      pt: 'Bellinzona tem três castelos medievais, Patrimônio Mundial da UNESCO desde 2000. É a capital do Ticino, o único cantão suíço em que só o italiano é língua oficial.',
      it: 'Bellinzona ha tre castelli medievali, Patrimonio mondiale dell\'UNESCO dal 2000. È la capitale del Ticino, l\'unico cantone svizzero dove solo l\'italiano è lingua ufficiale.',
    },
  },
  'it:b1:25': {
    boss: { name: 'Pardino, leopardo crítico de cinema', icon: '🐆', about: 'Viu todos os filmes do festival e dormiu em metade deles. Dá notas com a cauda e detesta final previsível.' },
    curiosity: {
      pt: 'O festival de Locarno nasceu em 1946 e é um dos mais antigos do mundo. À noite, até oito mil pessoas veem os filmes ao ar livre na Piazza Grande, e o prêmio é um leopardo de ouro.',
      it: 'Il festival di Locarno è nato nel 1946 ed è uno dei più antichi del mondo. La sera fino a ottomila persone guardano i film all\'aperto in Piazza Grande, e il premio è un pardo d\'oro.',
    },
  },
  'it:b1:26': {
    boss: { name: 'Fiorenza, banqueira de Lugano', icon: '👩🏻‍💼', about: 'Guarda cofres, segredos e uma coleção de chocolates. Empresta tudo, menos o guarda-chuva.' },
    curiosity: {
      pt: 'Lugano é a maior cidade do Ticino e um importante centro bancário da Suíça. A primeira edição do festival Eurovision aconteceu aqui, em 1956.',
      it: 'Lugano è la città più grande del Ticino e un importante centro bancario della Svizzera. La prima edizione dell\'Eurovision si è tenuta qui, nel 1956.',
    },
  },
  'it:b2:01': {
    boss: { name: 'Donna Ortensia, herdeira de uma villa em Como', icon: '👒', about: 'Mora numa villa de quarenta quartos e só usa a cozinha. Aluga a vista para o lago por minuto e perdoa tudo, menos sapato no tapete.' },
    curiosity: {
      pt: 'O lago de Como tem a forma de um Y de cabeça para baixo e passa dos 400 metros de profundidade. A cidade de Como é famosa pela seda há séculos.',
      it: 'Il lago di Como ha la forma di una Y rovesciata e supera i 400 metri di profondità. La città di Como è famosa per la seta da secoli.',
    },
  },
  'it:b2:02': {
    boss: { name: 'Gaspare, alfaiate do Quadrilátero', icon: '🪡', about: 'Mede as pessoas com os olhos e nunca erra um centímetro. Diz que a moda passa, mas a barra malfeita fica.' },
    curiosity: {
      pt: 'O Duomo de Milão começou a ser construído em 1386 e só ficou pronto no século 20. No alto da guglia principal está a Madonnina, uma estátua dourada de cerca de quatro metros.',
      it: 'I lavori del Duomo di Milano sono cominciati nel 1386 e sono finiti solo nel Novecento. In cima alla guglia più alta c\'è la Madonnina, una statua dorata di circa quattro metri.',
    },
  },
  'it:b2:03': {
    boss: { name: 'Engenheira Tosca, inventora de Turim', icon: '👩🏻‍🔧', about: 'Trabalhou trinta anos numa fábrica de carros e agora constrói máquinas de fazer chocolate. Aperta parafusos enquanto conversa.' },
    curiosity: {
      pt: 'Turim foi a primeira capital da Itália unificada, de 1861 a 1865. A Mole Antonelliana, símbolo da cidade, abriga hoje o Museu Nacional do Cinema.',
      it: 'Torino è stata la prima capitale dell\'Italia unita, dal 1861 al 1865. La Mole Antonelliana, simbolo della città, ospita oggi il Museo Nazionale del Cinema.',
    },
  },
  'it:b2:04': {
    boss: { name: 'Baciccia, velho lobo do mar de Gênova', icon: '⚓', about: 'Deu a volta ao mundo três vezes e nunca pagou uma rodada. Conhece cada peixe do aquário pelo sobrenome.' },
    curiosity: {
      pt: 'A Lanterna de Gênova, o farol do porto, tem 77 metros de altura e a torre atual é de 1543. Do porto da cidade partiram milhares de emigrantes italianos para a América do Sul.',
      it: 'La Lanterna di Genova, il faro del porto, è alta 77 metri e la torre attuale è del 1543. Dal porto della città sono partiti migliaia di emigranti italiani per il Sud America.',
    },
  },
  'it:b2:05': {
    boss: { name: 'Gemma, vinhateira das Cinque Terre', icon: '🧺', about: 'Sobe a encosta com um cesto nas costas desde os seis anos. Acha que turista que reclama de escada devia nascer peixe.' },
    curiosity: {
      pt: 'As Cinque Terre são cinco vilas entre o mar e a montanha: Monterosso, Vernazza, Corniglia, Manarola e Riomaggiore. Os muros de pedra seca que seguram os vinhedos somam milhares de quilômetros.',
      it: 'Le Cinque Terre sono cinque borghi tra il mare e la montagna: Monterosso, Vernazza, Corniglia, Manarola e Riomaggiore. I muretti a secco che reggono le vigne sono lunghi migliaia di chilometri.',
    },
  },
  'it:b2:06': {
    boss: { name: 'Professor Pendolini, físico torto de Pisa', icon: '🧑🏻‍🔬', about: 'Nasceu ao lado da torre e anda inclinado uns quatro graus. Joga coisas pela janela em nome da ciência.' },
    curiosity: {
      pt: 'A torre de Pisa começou a inclinar já durante a construção, no século 12, por causa do terreno macio. Entre 1990 e 2001 ela ficou fechada, e os engenheiros a endireitaram uns 40 centímetros.',
      it: 'La torre di Pisa ha cominciato a inclinarsi già durante i lavori, nel XII secolo, per colpa del terreno molle. Tra il 1990 e il 2001 è rimasta chiusa, e gli ingegneri l\'hanno raddrizzata di circa 40 centimetri.',
    },
  },
  'it:b2:07': {
    boss: { name: 'Mona Lina, retratista de Florença', icon: '👩🏻‍🎨', about: 'Prima distante de um sorriso famoso, pinta quem para na frente dela. Se você piscar, sai de olho fechado.' },
    curiosity: {
      pt: 'A cúpula da catedral de Florença, de Filippo Brunelleschi, foi terminada em 1436 e ainda é a maior cúpula de tijolos do mundo. O Davi de Michelangelo tem mais de cinco metros de altura.',
      it: 'La cupola del duomo di Firenze, di Filippo Brunelleschi, è stata completata nel 1436 ed è ancora la più grande cupola in mattoni del mondo. Il David di Michelangelo è alto più di cinque metri.',
    },
  },
  'it:b2:08': {
    boss: { name: 'Saetta, cavalo aposentado do Palio', icon: '🐴', about: 'Ganhou o Palio de 1998 sem o jóquei, que caiu na primeira curva. Conta a história todos os dias, e a curva cresce.' },
    curiosity: {
      pt: 'O Palio de Siena é corrido duas vezes por ano, em 2 de julho e 16 de agosto, na Piazza del Campo. Dez das dezessete contradas participam, e o cavalo pode vencer mesmo sem o jóquei.',
      it: 'Il Palio di Siena si corre due volte l\'anno, il 2 luglio e il 16 agosto, in Piazza del Campo. Partecipano dieci delle diciassette contrade, e il cavallo può vincere anche senza fantino.',
    },
  },
  'it:b2:09': {
    boss: { name: 'Reitora Sfoglia, professora de massa em Bolonha', icon: '👩🏻‍🏫', about: 'Dá aula de filosofia e de tortellini na mesma sala. Reprova quem põe creme de leite no ragù.' },
    curiosity: {
      pt: 'A Universidade de Bolonha nasceu, segundo a tradição, em 1088, e é considerada a mais antiga do mundo ocidental. Os pórticos da cidade somam dezenas de quilômetros e são Patrimônio Mundial da UNESCO.',
      it: 'L\'Università di Bologna è nata, secondo la tradizione, nel 1088, ed è considerata la più antica del mondo occidentale. I portici della città sono lunghi decine di chilometri e sono Patrimonio mondiale dell\'UNESCO.',
    },
  },
  'it:b2:10': {
    boss: { name: 'Dona Capuleti, secretária da Julieta', icon: '💌', about: 'Responde às cartas de amor que chegam do mundo todo e chora em todas. Nunca respondeu à que recebeu em 1974.' },
    curiosity: {
      pt: 'Todo ano chegam a Verona milhares de cartas para Julieta, e um grupo de voluntários responde. A Arena da cidade é um anfiteatro romano onde se canta ópera nas noites de verão.',
      it: 'Ogni anno arrivano a Verona migliaia di lettere per Giulietta, e un gruppo di volontari risponde. L\'Arena della città è un anfiteatro romano dove si canta l\'opera nelle sere d\'estate.',
    },
  },
  'it:b2:11': {
    boss: { name: 'Tita, guia dos picos cor-de-rosa', icon: '🧗🏻‍♂️', about: 'Fala com as montanhas em ladino e com as pessoas só quando precisa. Já perdeu três dedos de paciência com turistas de sandália.' },
    curiosity: {
      pt: 'Ao nascer e ao pôr do sol, as Dolomitas ficam rosadas: em ladino, a língua local, isso se chama "enrosadira". A rocha contém fósseis de um antigo mar tropical.',
      it: 'All\'alba e al tramonto le Dolomiti diventano rosa: in ladino, la lingua locale, si dice "enrosadira". La roccia contiene fossili di un antico mare tropicale.',
    },
  },
  'it:b2:12': {
    boss: { name: 'Sior Anzolo, gondoleiro mascarado de Veneza', icon: '🎭', about: 'Usa máscara o ano inteiro e diz que ninguém nunca viu o rosto dele, nem a esposa. Rema de costas para mostrar que sabe.' },
    curiosity: {
      pt: 'Veneza foi construída sobre mais de cem ilhotas, com milhões de estacas de madeira cravadas na lama. Uma gôndola é assimétrica: um lado é mais largo que o outro, para compensar o peso de quem rema.',
      it: 'Venezia è stata costruita su più di cento isolette, con milioni di pali di legno piantati nel fango. Una gondola è asimmetrica: un lato è più largo dell\'altro, per compensare il peso di chi rema.',
    },
  },
  'it:b2:13': {
    boss: { name: 'Capitã Marina, chefe de Estado por seis meses', icon: '👩🏻‍⚖️', about: 'Governa um país que ela atravessa de bicicleta antes do almoço. Leva cada vírgula da lei a sério, até a da multa do próprio primo.' },
    curiosity: {
      pt: 'San Marino se considera a república mais antiga do mundo: segundo a tradição, nasceu em 301. Tem dois chefes de Estado ao mesmo tempo, os Capitães Regentes, trocados a cada seis meses.',
      it: 'San Marino si considera la repubblica più antica del mondo: secondo la tradizione, è nata nel 301. Ha due capi di Stato insieme, i Capitani Reggenti, che cambiano ogni sei mesi.',
    },
  },
  'it:b2:14': {
    boss: { name: 'Fratel Lupo, lobo convertido de Assis', icon: '🐺', about: 'Assustava aldeias inteiras até um frade pedir por favor. Hoje come pão, medita e só rosna para quem joga lixo no chão.' },
    curiosity: {
      pt: 'São Francisco nasceu em Assis por volta de 1181. O "Cântico das Criaturas", que ele escreveu na língua do povo, é um dos textos poéticos mais antigos da literatura italiana.',
      it: 'San Francesco è nato ad Assisi verso il 1181. Il "Cantico delle creature", scritto da lui nella lingua del popolo, è uno dei testi poetici più antichi della letteratura italiana.',
    },
  },
  'it:b2:15': {
    boss: { name: 'Zia Nunzia, dona de um trullo', icon: '👵🏽', about: 'Mora num cone de pedra e nunca encontrou um armário que coubesse. Desmonta a casa em pensamento toda vez que ouve a palavra "imposto".' },
    curiosity: {
      pt: 'Os trulli de Alberobello são feitos de pedra seca, sem cimento. Conta-se que assim era fácil desmontá-los quando chegava o fiscal do rei, para não pagar imposto.',
      it: 'I trulli di Alberobello sono fatti di pietra a secco, senza cemento. Si racconta che così era facile smontarli quando arrivava l\'ispettore del re, per non pagare le tasse.',
    },
  },
  'it:b2:16': {
    boss: { name: 'Eustachio, guardião das grutas de Matera', icon: '🕯️', about: 'Nasceu numa gruta com nove irmãos, uma avó e uma mula. Hoje a gruta é hotel de luxo, e ele cobra para contar como era.' },
    curiosity: {
      pt: 'Nos anos 1950, uma lei obrigou milhares de pessoas a deixar os Sassi, as casas-gruta de Matera, por causa da miséria. Em 2019 a cidade foi Capital Europeia da Cultura.',
      it: 'Negli anni Cinquanta una legge ha obbligato migliaia di persone a lasciare i Sassi, le case-grotta di Matera, per la miseria. Nel 2019 la città è stata Capitale europea della cultura.',
    },
  },
  'it:b2:17': {
    boss: { name: 'Donna Agata, vulcanóloga de chinelos', icon: '🌋', about: 'Mora a dez quilômetros da cratera e varre cinza da varanda como quem varre folhas. Chama o vulcão de "a senhora".' },
    curiosity: {
      pt: 'O Etna é o vulcão ativo mais alto da Europa, com mais de 3.300 metros. Os sicilianos o chamam também de Mongibello, e muitos falam dele no feminino, "a Muntagna".',
      it: 'L\'Etna è il vulcano attivo più alto d\'Europa, con più di 3.300 metri. I siciliani lo chiamano anche Mongibello, e molti ne parlano al femminile, "a Muntagna".',
    },
  },
  'it:b2:18': {
    boss: { name: 'Archimede, gênio de roupão', icon: '🛁', about: 'Resolve problemas na banheira e sai correndo sem toalha. Discute com atores, ondas e triângulos.' },
    curiosity: {
      pt: 'Arquimedes nasceu e morreu em Siracusa. Segundo a lenda, ele descobriu no banho por que as coisas boiam e saiu nu pela rua gritando "Eureka!", que em grego quer dizer "achei!".',
      it: 'Archimede è nato e morto a Siracusa. Secondo la leggenda, ha scoperto nel bagno perché le cose galleggiano ed è uscito nudo per strada gridando "Eureka!", che in greco significa "ho trovato!".',
    },
  },
  'it:b2:19': {
    boss: { name: 'Demetra, deusa da colheita desempregada', icon: '🌾', about: 'Mora entre os templos e reclama que ninguém mais deixa oferendas. Faz crescer amendoeiras quando está de bom humor.' },
    curiosity: {
      pt: 'O Vale dos Templos de Agrigento fica, na verdade, sobre uma colina. O Templo da Concórdia, do século 5 a.C., é um dos templos gregos mais bem conservados do mundo.',
      it: 'La Valle dei Templi di Agrigento si trova, in realtà, su una collina. Il Tempio della Concordia, del V secolo a.C., è uno dei templi greci meglio conservati del mondo.',
    },
  },
  'it:b2:20': {
    boss: { name: 'Orlando, paladino de madeira', icon: '🗡️', about: 'Marionete de Palermo, luta todas as noites às seis e perde a cabeça às seis e meia. É corajoso, mas tem medo de cupim.' },
    curiosity: {
      pt: 'A Opera dei Pupi, o teatro de marionetes siciliano, conta as aventuras dos paladinos e é patrimônio cultural da UNESCO. Em Palermo, o mercado de Ballarò é um dos mais antigos da cidade.',
      it: 'L\'Opera dei Pupi, il teatro di marionette siciliano, racconta le avventure dei paladini ed è patrimonio culturale dell\'UNESCO. A Palermo il mercato di Ballarò è uno dei più antichi della città.',
    },
  },
  'it:b2:21': {
    boss: { name: 'Zia Bonaria, pastora centenária', icon: '🐑', about: 'Tem 103 anos, noventa ovelhas e nenhuma pressa. O segredo, diz ela, é um copo de vinho e não ouvir conselho de ninguém.' },
    curiosity: {
      pt: 'A Sardenha tem cerca de sete mil nuragues, torres de pedra da Idade do Bronze que só existem lá. A ilha também é famosa pelo grande número de pessoas que passam dos cem anos.',
      it: 'In Sardegna ci sono circa settemila nuraghi, torri di pietra dell\'Età del Bronzo che esistono solo lì. L\'isola è famosa anche per il gran numero di persone che superano i cento anni.',
    },
  },
  'it:b2:22': {
    boss: { name: 'Don Ciro, pizzaiolo supersticioso de Nápoles', icon: '🍕', about: 'Põe um chifrinho vermelho em cada forno e não acende o fogo se vir um gato preto. Discute futebol com a massa.' },
    curiosity: {
      pt: 'A arte do pizzaiolo napolitano é patrimônio da UNESCO desde 2017. Em Nápoles existe o "caffè sospeso": você paga dois cafés e toma um; o outro fica para quem não pode pagar.',
      it: 'L\'arte del pizzaiuolo napoletano è patrimonio dell\'UNESCO dal 2017. A Napoli esiste il "caffè sospeso": si pagano due caffè e se ne beve uno; l\'altro resta per chi non può pagare.',
    },
  },
  'it:b2:23': {
    boss: { name: 'Lola, paparazza de Capri', icon: '📸', about: 'Reconhece um famoso pelo barulho dos óculos escuros. Fotografa tudo, publica pouco e guarda o resto para o Natal.' },
    curiosity: {
      pt: 'Dentro da Gruta Azul de Capri, a luz do sol entra por baixo da água e deixa tudo azul. A entrada tem cerca de um metro de altura: é preciso deitar no barco.',
      it: 'Dentro la Grotta Azzurra di Capri la luce del sole entra da sotto l\'acqua e colora tutto di azzurro. L\'ingresso è alto circa un metro: bisogna sdraiarsi sulla barca.',
    },
  },
  'it:b2:24': {
    boss: { name: 'Zi\' Totò, motorista de ônibus na Costa Amalfitana', icon: '🚌', about: 'Faz a curva mais fechada da estrada comendo um limão. Buzina em três idiomas e nunca riscou o ônibus, só os outros.' },
    curiosity: {
      pt: 'A estrada da Costa Amalfitana tem tantas curvas que os ônibus buzinam antes de cada uma. Os limões da região, os "sfusati", são compridos e perfumados, e viram limoncello.',
      it: 'La strada della Costiera Amalfitana ha così tante curve che gli autobus suonano il clacson prima di ognuna. I limoni della zona, gli "sfusati", sono lunghi e profumati, e diventano limoncello.',
    },
  },
  'it:b2:25': {
    boss: { name: 'Marco Fabio, fantasma padeiro de Pompeia', icon: '👻', about: 'Deixou oitenta pães no forno no ano 79 e ainda quer saber se queimaram. Fala com quem para na porta da padaria.' },
    curiosity: {
      pt: 'Na erupção do Vesúvio de 79 d.C., as cinzas cobriram Pompeia e a conservaram por quase 1.700 anos. Nos fornos de uma padaria foram encontrados pães carbonizados, com a forma perfeita.',
      it: 'Nell\'eruzione del Vesuvio del 79 d.C. le ceneri hanno coperto Pompei e l\'hanno conservata per quasi 1.700 anni. Nel forno di una panetteria sono stati trovati dei pani carbonizzati, con la forma perfetta.',
    },
  },
  'it:b2:26': {
    boss: { name: 'Monsenhor Prudenzio, guardião das chaves', icon: '🗝️', about: 'Abre a Capela Sistina todas as manhãs, uma chave de cada vez, e são quase três mil. Sabe todos os segredos e muda de assunto com elegância.' },
    curiosity: {
      pt: 'O Vaticano é o menor Estado do mundo, com menos de meio quilômetro quadrado. Michelangelo pintou o teto da Capela Sistina entre 1508 e 1512, quase sempre em pé, com a cabeça para trás.',
      it: 'Il Vaticano è lo Stato più piccolo del mondo, con meno di mezzo chilometro quadrato. Michelangelo ha dipinto la volta della Cappella Sistina tra il 1508 e il 1512, quasi sempre in piedi, con la testa all\'indietro.',
    },
  },
  'it:b2:27': {
    boss: { name: 'Apollonia, faxineira do Panteão', icon: '🧹', about: 'Enxuga a chuva que cai pelo buraco do teto há trinta anos. Lê as horas no raio de sol e nunca comprou relógio.' },
    curiosity: {
      pt: 'A cúpula do Panteão de Roma tem quase dois mil anos e ainda é a maior do mundo em concreto não armado. No centro há uma abertura de cerca de nove metros: quando chove, chove dentro.',
      it: 'La cupola del Pantheon di Roma ha quasi duemila anni ed è ancora la più grande del mondo in calcestruzzo non armato. Al centro c\'è un\'apertura di circa nove metri: quando piove, piove dentro.',
    },
  },
  'it:b2:28': {
    boss: { name: 'Pasquino, estátua que fala mal de todos', icon: '🗿', about: 'Há quinhentos anos cola bilhetes contra os poderosos no próprio peito. Perdeu o nariz e os braços, mas nunca a língua.' },
    curiosity: {
      pt: 'Perto da Piazza Navona fica Pasquino, uma "estátua falante": desde o século 16 os romanos penduram nela versos anônimos contra os poderosos. A praça tem a forma do antigo estádio de Domiciano.',
      it: 'Vicino a Piazza Navona c\'è Pasquino, una "statua parlante": dal Cinquecento i romani ci attaccano versi anonimi contro i potenti. La piazza ha la forma dell\'antico stadio di Domiziano.',
    },
  },
  'it:b2:29': {
    boss: { name: 'Tritone, contador da fonte', icon: '🪙', about: 'Soprava uma concha, mas foi promovido a contar moedas. Sabe o desejo de cada uma e já não se espanta com nada.' },
    curiosity: {
      pt: 'Quem joga uma moeda na Fontana di Trevi, de costas, volta a Roma: é o que diz a tradição. As moedas recolhidas vão para a Caritas, que ajuda pessoas pobres.',
      it: 'Chi lancia una moneta nella Fontana di Trevi, di spalle, torna a Roma: così dice la tradizione. Le monete raccolte vanno alla Caritas, che aiuta le persone povere.',
    },
  },
  'it:b2:30': {
    boss: { name: 'Massimo, gladiador aposentado', icon: '🏟️', about: 'Lutou uma vez só, contra um leão com sono. Hoje guarda a porta do Coliseu e abraça quem chega ao fim da viagem.' },
    curiosity: {
      pt: 'O Coliseu foi inaugurado no ano 80 e podia receber cerca de 50 mil pessoas, que entravam e saíam em poucos minutos. O nome verdadeiro é Anfiteatro Flávio.',
      it: 'Il Colosseo è stato inaugurato nell\'anno 80 e poteva ospitare circa 50.000 persone, che entravano e uscivano in pochi minuti. Il suo vero nome è Anfiteatro Flavio.',
    },
  },
}
