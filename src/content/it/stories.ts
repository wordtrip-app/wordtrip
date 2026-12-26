import type { Cefr } from '../types.ts'
import type { CityStory } from '../en/stories.ts'

// The characters of the Italian trip, all different from the ones of the other courses.

export const CUSTOMS_OFFICERS: Record<Cefr, { name: string; about: string }> = {
  A1: { name: 'Sargento Iolanda, da ponte de São Borja', about: 'Depois das ruínas de São Miguel, a estrada cruza o rio Uruguai para a Argentina. Antes de levantar a cancela, ela confere todo o italiano que você juntou no Brasil dos imigrantes.' },
  A2: { name: 'Contramestre Nando, do porto de Fremantle', about: 'Neto de pescadores italianos, guarda a rampa do navio para o Mar Vermelho. Só sobe a bordo quem mostra, por escrito, todo o italiano da Argentina à Austrália.' },
  B1: { name: 'Inspetora Ornella, da fronteira de Chiasso', about: 'Tem um relógio em cada pulso e nenhuma pressa. Do outro lado da cancela está a Itália, e ela quer ver todo o italiano do trecho, do Mar Vermelho à Suíça.' },
  B2: { name: 'Centurião Massimo, do portão do Coliseu', about: 'Carimba o último visto da viagem com o cabo da espada. Antes, confere por escrito todo o italiano da Itália, do Lago de Como a Roma.' },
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
}
