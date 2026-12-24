import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 16: Península Valdés. Whales, sea lions and penguins: animals, nature and danger.

const s = spanishSense('A2')

export const phase16: Phase = {
  id: 'es:a2:04',
  number: 16,
  cefr: 'A2',
  city: 'Península Valdés',
  region: 'Argentina',
  arrival: 'Uma cauda enorme sai da água, bate e some. Na Península Valdés as baleias-francas chegam pertinho da praia, e todo mundo fala baixo para não assustar os bichos. Hoje é dia de observar e contar o que você viu.',
  senses: [
    s('aparecer', 'verb', {
      definition: 'dejarse ver de repente',
      definitionPt: 'deixar-se ver de repente',
      translationPt: 'aparecer', english: 'to appear', topics: ['nature', 'actions'],
      antonym: ['desaparecer', 'desaparecer'],
      examples: [
        x('Una ballena ____ junto al barco.', 'apareció', 'Uma baleia apareceu ao lado do barco.', 'pp'),
        x('Los pingüinos ____ en septiembre.', 'aparecen', 'Os pinguins aparecem em setembro.'),
        x('Yo siempre ____ en las fotos con los ojos cerrados.', 'aparezco', 'Eu sempre apareço nas fotos de olhos fechados.'),
      ],
    }),
    s('desaparecer', 'verb', {
      definition: 'dejar de estar a la vista',
      definitionPt: 'deixar de estar à vista',
      translationPt: 'desaparecer', english: 'to disappear', topics: ['nature', 'actions'],
      antonym: ['aparecer', 'aparecer'],
      examples: [
        x('La niebla ____ con el sol.', 'desaparece', 'A neblina desaparece com o sol.'),
        x('Mis gafas ____ en el barco.', 'desaparecieron', 'Meus óculos desapareceram no barco.', 'pp'),
        x('Muchos animales van a ____ sin nuestra ayuda.', 'desaparecer', 'Muitos animais vão desaparecer sem a nossa ajuda.', 'inf'),
      ],
    }),
    s('observar', 'verb', {
      definition: 'mirar con mucha atención',
      definitionPt: 'olhar com muita atenção',
      translationPt: 'observar', english: 'to observe', topics: ['nature', 'hobbies'],
      synonyms: { mirar: 'olhar' },
      examples: [
        x('Desde la torre yo ____ las aves.', 'observo', 'Da torre eu observo as aves.'),
        x('Los científicos ____ a las orcas.', 'observaban', 'Os cientistas observavam as orcas.', 'im'),
        x('____ sus colas: cada una es diferente.', 'Observa', 'Observe as caudas: cada uma é diferente.', 'i'),
      ],
    }),
    s('proteger', 'verb', {
      definition: 'cuidar para que nada malo pase',
      definitionPt: 'cuidar para que nada ruim aconteça',
      translationPt: 'proteger', english: 'to protect', topics: ['nature'],
      synonyms: { cuidar: 'cuidar' }, antonym: ['atacar', 'atacar'],
      examples: [
        x('La ley ____ a las ballenas.', 'protege', 'A lei protege as baleias.'),
        x('Yo me ____ del viento con un gorro.', 'protejo', 'Eu me protejo do vento com um gorro.'),
        x('La madre ____ a su cría.', 'protegía', 'A mãe protegia o filhote.', 'im'),
      ],
    }),
    s('escapar', 'verb', {
      definition: 'salir de un lugar o de un peligro',
      definitionPt: 'sair de um lugar ou de um perigo',
      translationPt: 'escapar, fugir', english: 'to escape', topics: ['actions'],
      synonyms: { huir: 'fugir' },
      examples: [
        x('El pez ____ de la red.', 'escapó', 'O peixe escapou da rede.', 'pp'),
        x('Los conejos ____ del zorro.', 'escapan', 'Os coelhos escapam da raposa.'),
        x('No puedes ____ de tus problemas.', 'escapar', 'Você não pode fugir dos seus problemas.', 'inf'),
      ],
    }),
    s('morder', 'verb', {
      definition: 'cortar o apretar con los dientes',
      definitionPt: 'cortar ou apertar com os dentes',
      translationPt: 'morder', english: 'to bite', topics: ['animals'],
      examples: [
        x('Este perro ladra, pero no ____.', 'muerde', 'Este cachorro late, mas não morde.'),
        x('Un ratón me ____ el dedo.', 'mordió', 'Um rato mordeu o meu dedo.', 'pp'),
        x('Los cachorros ____ todos los zapatos.', 'muerden', 'Os filhotes mordem todos os sapatos.'),
      ],
    }),
    s('cazar', 'verb', {
      definition: 'buscar animales para matarlos o comerlos',
      definitionPt: 'procurar animais para matá-los ou comê-los',
      translationPt: 'caçar', english: 'to hunt', topics: ['animals', 'nature'],
      examples: [
        x('Las orcas ____ cerca de la playa.', 'cazan', 'As orcas caçam perto da praia.'),
        x('Mi gata ____ una mosca.', 'cazó', 'Minha gata caçou uma mosca.', 'pp'),
        x('Antes los hombres ____ ballenas aquí.', 'cazaban', 'Antes os homens caçavam baleias aqui.', 'im'),
      ],
      note: 'Não confunda com casar, que soa igual na América Latina.',
    }),
    s('volar', 'verb', {
      definition: 'ir por el aire',
      definitionPt: 'ir pelo ar',
      translationPt: 'voar', english: 'to fly', topics: ['animals', 'transport'],
      examples: [
        x('Los pingüinos no ____.', 'vuelan', 'Os pinguins não voam.'),
        x('Una gaviota ____ sobre nuestra comida.', 'voló', 'Uma gaivota voou sobre a nossa comida.', 'pp'),
        x('Mañana yo ____ a Trelew.', 'vuelo', 'Amanhã eu voo para Trelew.'),
      ],
    }),
    s('sobrevivir', 'verb', {
      definition: 'seguir con vida después de un peligro',
      definitionPt: 'continuar com vida depois de um perigo',
      translationPt: 'sobreviver', english: 'to survive', topics: ['nature', 'health'],
      examples: [
        x('Solo el más fuerte ____.', 'sobrevive', 'Só o mais forte sobrevive.'),
        x('Dos marineros ____ a la tormenta.', 'sobrevivieron', 'Dois marinheiros sobreviveram à tempestade.', 'pp'),
        x('¿Cómo ____ tú sin café?', 'sobrevives', 'Como você sobrevive sem café?'),
      ],
    }),
    s('asustar', 'verb', {
      definition: 'dar miedo',
      definitionPt: 'dar medo',
      translationPt: 'assustar', english: 'to scare', topics: ['feelings', 'animals'],
      examples: [
        x('El ruido del motor ____ a los delfines.', 'asusta', 'O barulho do motor assusta os golfinhos.'),
        x('Me ____ un lobo marino dormido.', 'asustó', 'Um lobo-marinho dormindo me assustou.', 'pp'),
        x('Las tormentas ____ a mi hija.', 'asustan', 'As tempestades assustam a minha filha.'),
      ],
    }),
    s('pertenecer', 'verb', {
      definition: 'ser de alguien o de un grupo',
      definitionPt: 'ser de alguém ou de um grupo',
      translationPt: 'pertencer', english: 'to belong', topics: ['people'],
      examples: [
        x('Esta playa no ____ a nadie.', 'pertenece', 'Esta praia não pertence a ninguém.'),
        x('Yo ____ a un club de buceo.', 'pertenezco', 'Eu pertenço a um clube de mergulho.'),
        x('El barco ____ a un pescador galés.', 'pertenecía', 'O barco pertencia a um pescador galês.', 'im'),
      ],
    }),
    s('atacar', 'verb', {
      definition: 'ir contra alguien para hacerle daño',
      definitionPt: 'ir contra alguém para fazer mal',
      translationPt: 'atacar', english: 'to attack', topics: ['animals'],
      antonym: ['defender', 'defender'],
      examples: [
        x('Las ballenas no ____ a las personas.', 'atacan', 'As baleias não atacam as pessoas.'),
        x('Una gaviota ____ a un turista por su bocadillo.', 'atacó', 'Uma gaivota atacou um turista por causa do sanduíche.', 'pp'),
        x('El león ____ de noche.', 'ataca', 'O leão ataca à noite.'),
      ],
    }),
    s('salvar', 'verb', {
      definition: 'sacar a alguien de un peligro',
      definitionPt: 'tirar alguém de um perigo',
      translationPt: 'salvar', english: 'to save', topics: ['health', 'nature'],
      examples: [
        x('Un vecino ____ a la ballena de la red.', 'salvó', 'Um vizinho salvou a baleia da rede.', 'pp'),
        x('Los médicos ____ vidas.', 'salvan', 'Os médicos salvam vidas.'),
        x('Queremos ____ este bosque.', 'salvar', 'Queremos salvar esta floresta.', 'inf'),
      ],
      note: 'Salvar arquivo no computador é guardar.',
    }),
    s('soltar', 'verb', {
      definition: 'dejar libre algo que teníamos en la mano',
      definitionPt: 'deixar livre algo que tínhamos na mão',
      translationPt: 'soltar', english: 'to let go', topics: ['actions'],
      synonyms: { liberar: 'libertar' },
      examples: [
        x('El pescador ____ los peces pequeños.', 'suelta', 'O pescador solta os peixes pequenos.'),
        x('Mi hijo ____ el globo sin querer.', 'soltó', 'Meu filho soltou o balão sem querer.', 'pp'),
        x('No voy a ____ tu mano.', 'soltar', 'Não vou soltar a sua mão.', 'inf'),
      ],
    }),
    s('lentamente', 'adverb', {
      definition: 'con poca velocidad',
      definitionPt: 'com pouca velocidade',
      translationPt: 'lentamente', english: 'slowly', topics: ['descriptions'],
      antonym: ['rápidamente', 'rapidamente'],
      examples: [
        x('La tortuga avanza ____.', 'lentamente', 'A tartaruga avança lentamente.'),
        x('El barco se acerca ____ a la ballena.', 'lentamente', 'O barco se aproxima lentamente da baleia.'),
        x('El sol bajó ____ sobre el mar.', 'lentamente', 'O sol baixou lentamente sobre o mar.', 'pp'),
      ],
    }),
    s('siquiera', 'adverb', {
      definition: 'al menos; con "ni", para decir que falta hasta lo más pequeño',
      definitionPt: 'ao menos; com "ni", para dizer que falta até o menor',
      translationPt: 'nem sequer; ao menos', english: 'even, at least', topics: ['descriptions'],
      examples: [
        x('Ni ____ vimos un pingüino.', 'siquiera', 'Nem sequer vimos um pinguim.', 'pp'),
        x('No me dijo ni ____ adiós.', 'siquiera', 'Não me disse nem mesmo tchau.', 'pp'),
        x('Dame ____ un minuto.', 'siquiera', 'Me dê ao menos um minuto.', 'i'),
      ],
    }),
    s('completamente', 'adverb', {
      definition: 'del todo, sin faltar nada',
      definitionPt: 'de todo, sem faltar nada',
      translationPt: 'completamente', english: 'completely', topics: ['descriptions'],
      examples: [
        x('La playa está ____ vacía.', 'completamente', 'A praia está completamente vazia.'),
        x('Me olvidé ____ de la hora.', 'completamente', 'Esqueci completamente da hora.', 'pp'),
        x('Salió del agua ____ mojado.', 'completamente', 'Saiu da água completamente molhado.', 'pp'),
      ],
    }),
    s('inmediatamente', 'adverb', {
      definition: 'sin esperar ni un segundo',
      definitionPt: 'sem esperar nem um segundo',
      translationPt: 'imediatamente', english: 'immediately', topics: ['time'],
      synonyms: { enseguida: 'já, na hora' },
      examples: [
        x('El guía apagó el motor ____.', 'inmediatamente', 'O guia desligou o motor imediatamente.', 'pp'),
        x('Si ves humo, llama ____.', 'inmediatamente', 'Se vir fumaça, ligue imediatamente.', 'i'),
        x('____ después salió el sol.', 'Inmediatamente', 'Imediatamente depois saiu o sol.', 'pp'),
      ],
    }),
    s('salvaje', 'adjective', {
      definition: 'que vive libre, sin el hombre',
      definitionPt: 'que vive livre, sem o homem',
      translationPt: 'selvagem', english: 'wild', topics: ['animals', 'nature'],
      antonym: ['doméstico', 'doméstico'],
      examples: [
        x('Vimos caballos ____ en la costa.', 'salvajes', 'Vimos cavalos selvagens na costa.'),
        x('El guanaco es un animal ____.', 'salvaje', 'O guanaco é um animal selvagem.'),
        x('Es una playa ____, sin hoteles.', 'salvaje', 'É uma praia selvagem, sem hotéis.'),
      ],
    }),
    s('curioso', 'adjective', {
      definition: 'que quiere saberlo todo; también, raro e interesante',
      definitionPt: 'que quer saber tudo; também, estranho e interessante',
      translationPt: 'curioso', english: 'curious', topics: ['descriptions'],
      examples: [
        x('Las ballenas son ____ y miran a la gente.', 'curiosas', 'As baleias são curiosas e olham para as pessoas.'),
        x('Mi gato es muy ____.', 'curioso', 'Meu gato é muito curioso.'),
        x('Es ____: aquí nadie usa paraguas.', 'curioso', 'É curioso: aqui ninguém usa guarda-chuva.'),
      ],
    }),
    s('gigante', 'adjective', {
      definition: 'mucho más grande que lo normal',
      definitionPt: 'muito maior que o normal',
      translationPt: 'gigante', english: 'giant', topics: ['descriptions'],
      synonyms: { enorme: 'enorme' }, antonym: ['pequeño', 'pequeno'],
      examples: [
        x('Encontraron un dinosaurio ____ en Trelew.', 'gigante', 'Encontraram um dinossauro gigante em Trelew.', 'pp'),
        x('Tiene unas orejas ____.', 'gigantes', 'Tem umas orelhas gigantes.'),
        x('Comimos una paella ____.', 'gigante', 'Comemos uma paella gigante.'),
      ],
    }),
    s('valiente', 'adjective', {
      definition: 'que hace cosas aunque dan miedo',
      definitionPt: 'que faz coisas mesmo que deem medo',
      translationPt: 'corajoso, valente', english: 'brave', topics: ['people'],
      antonym: ['cobarde', 'covarde'],
      examples: [
        x('La nadadora más ____ entró primero.', 'valiente', 'A nadadora mais corajosa entrou primeiro.', 'pp'),
        x('Los bomberos son muy ____.', 'valientes', 'Os bombeiros são muito corajosos.'),
        x('Sé ____ y di la verdad.', 'valiente', 'Seja corajoso e diga a verdade.', 'i'),
      ],
    }),
    s('inteligente', 'adjective', {
      definition: 'que aprende y entiende con facilidad',
      definitionPt: 'que aprende e entende com facilidade',
      translationPt: 'inteligente', english: 'intelligent', topics: ['people', 'animals'],
      synonyms: { listo: 'esperto' }, antonym: ['tonto', 'bobo'],
      examples: [
        x('Los delfines son muy ____.', 'inteligentes', 'Os golfinhos são muito inteligentes.'),
        x('Mi abuela era una mujer ____.', 'inteligente', 'Minha avó era uma mulher inteligente.', 'im'),
        x('Es una pregunta muy ____.', 'inteligente', 'É uma pergunta muito inteligente.'),
      ],
    }),
    s('maravilloso', 'adjective', {
      definition: 'que nos da mucha admiración',
      definitionPt: 'que nos dá muita admiração',
      translationPt: 'maravilhoso', english: 'wonderful', topics: ['descriptions'],
      examples: [
        x('Fue un día ____ en el mar.', 'maravilloso', 'Foi um dia maravilhoso no mar.', 'pp'),
        x('La naturaleza es ____.', 'maravillosa', 'A natureza é maravilhosa.'),
        x('Tengo recuerdos ____ de aquel viaje.', 'maravillosos', 'Tenho lembranças maravilhosas daquela viagem.'),
      ],
    }),
    s('raro', 'adjective', {
      definition: 'que no es normal o se ve pocas veces',
      definitionPt: 'que não é normal ou se vê poucas vezes',
      translationPt: 'estranho, esquisito; raro', english: 'strange; rare', topics: ['descriptions'],
      synonyms: { extraño: 'estranho' }, antonym: ['normal', 'normal'],
      examples: [
        x('Este pan tiene un sabor ____.', 'raro', 'Este pão tem um sabor estranho.'),
        x('Es una especie muy ____.', 'rara', 'É uma espécie muito rara.'),
        x('¡Qué ____ son tus vecinos!', 'raros', 'Como são estranhos os seus vizinhos!'),
      ],
      note: 'Quase sempre é "esquisito". Falso amigo: exquisito, em espanhol, é "delicioso".',
    }),
    s('gris', 'adjective', {
      definition: 'del color de las nubes de lluvia',
      definitionPt: 'da cor das nuvens de chuva',
      translationPt: 'cinza', english: 'gray', topics: ['descriptions'],
      examples: [
        x('El cielo está ____ esta mañana.', 'gris', 'O céu está cinza esta manhã.'),
        x('La ballena tiene la piel ____.', 'gris', 'A baleia tem a pele cinza.'),
        x('Me gustan los ojos ____.', 'grises', 'Gosto de olhos cinza.'),
      ],
    }),
    s('marino', 'adjective', {
      definition: 'que es del mar',
      definitionPt: 'que é do mar',
      translationPt: 'marinho', english: 'marine, sea', topics: ['nature', 'animals'],
      examples: [
        x('Los elefantes ____ duermen en la arena.', 'marinos', 'Os elefantes-marinhos dormem na areia.'),
        x('El aire ____ me abre el apetito.', 'marino', 'O ar marinho me abre o apetite.'),
        x('Estudia las plantas ____.', 'marinas', 'Estuda as plantas marinhas.'),
      ],
    }),
    s('húmedo', 'adjective', {
      definition: 'un poco mojado',
      definitionPt: 'um pouco molhado',
      translationPt: 'úmido', english: 'damp, humid', topics: ['nature', 'home'],
      antonym: ['seco', 'seco'],
      examples: [
        x('La ropa todavía está ____.', 'húmeda', 'A roupa ainda está úmida.'),
        x('El clima aquí no es ____.', 'húmedo', 'O clima aqui não é úmido.'),
        x('Caminamos sobre las piedras ____.', 'húmedas', 'Caminhamos sobre as pedras úmidas.'),
      ],
    }),
    s('vacío', 'adjective', {
      definition: 'sin nada ni nadie dentro',
      definitionPt: 'sem nada nem ninguém dentro',
      translationPt: 'vazio', english: 'empty', topics: ['descriptions'],
      antonym: ['lleno', 'cheio'],
      examples: [
        x('Mi vaso está ____.', 'vacío', 'Meu copo está vazio.'),
        x('En invierno las playas están ____.', 'vacías', 'No inverno as praias estão vazias.'),
        x('Encontramos una concha ____.', 'vacía', 'Encontramos uma concha vazia.'),
      ],
      note: '⚠️ Concha (de praia) é normal na Espanha, no México e no Caribe; na Argentina e no Uruguai é palavrão. Lá, diga caracol.',
    }),
    s('ballena', 'noun', {
      definition: 'el animal más grande del mar',
      definitionPt: 'o maior animal do mar',
      translationPt: 'baleia', english: 'whale', gender: 'f', topics: ['animals'],
      examples: [
        x('La ____ canta para llamar a su cría.', 'ballena', 'A baleia canta para chamar o filhote.'),
        x('Las ____ llegan en junio.', 'ballenas', 'As baleias chegam em junho.'),
        x('Una ____ pasó por debajo del barco.', 'ballena', 'Uma baleia passou por baixo do barco.', 'pp'),
      ],
    }),
    s('animal', 'noun', {
      definition: 'ser vivo como un perro, un pez o un pájaro',
      definitionPt: 'ser vivo como um cachorro, um peixe ou um pássaro',
      translationPt: 'animal', english: 'animal', gender: 'm', topics: ['animals'],
      examples: [
        x('No den comida a los ____.', 'animales', 'Não deem comida aos animais.'),
        x('¿Cuál es tu ____ favorito?', 'animal', 'Qual é o seu animal favorito?'),
        x('El guanaco es un ____ tímido.', 'animal', 'O guanaco é um animal tímido.'),
      ],
    }),
    s('gato', 'noun', {
      definition: 'mascota que caza ratones',
      definitionPt: 'bicho de estimação que caça ratos',
      translationPt: 'gato', english: 'cat', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ duerme sobre el teclado.', 'gato', 'O gato dorme sobre o teclado.'),
        x('Tengo dos ____ negros.', 'gatos', 'Tenho dois gatos pretos.'),
        x('El ____ del faro persigue gaviotas.', 'gato', 'O gato do farol persegue gaivotas.'),
      ],
    }),
    s('caballo', 'noun', {
      definition: 'animal grande que montamos para correr',
      definitionPt: 'animal grande que montamos para correr',
      translationPt: 'cavalo', english: 'horse', gender: 'm', topics: ['animals'],
      examples: [
        x('El gaucho habla con su ____.', 'caballo', 'O gaúcho conversa com o cavalo dele.'),
        x('Los ____ corren por la playa.', 'caballos', 'Os cavalos correm pela praia.'),
        x('Aprendí a montar a ____ a los diez años.', 'caballo', 'Aprendi a andar a cavalo aos dez anos.', 'pp'),
      ],
    }),
    s('vaca', 'noun', {
      definition: 'animal que nos da leche',
      definitionPt: 'animal que nos dá leite',
      translationPt: 'vaca', english: 'cow', gender: 'f', topics: ['animals'],
      examples: [
        x('Una ____ cruza la carretera sin prisa.', 'vaca', 'Uma vaca atravessa a estrada sem pressa.'),
        x('En esta granja hay cien ____.', 'vacas', 'Nesta fazenda tem cem vacas.'),
        x('La ____ mira pasar los coches.', 'vaca', 'A vaca olha os carros passarem.'),
      ],
    }),
    s('pájaro', 'noun', {
      definition: 'animal pequeño con alas que canta',
      definitionPt: 'animal pequeno com asas que canta',
      translationPt: 'pássaro', english: 'bird', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ hizo su nido en el motorhome.', 'pájaro', 'Um pássaro fez o ninho no motorhome.', 'pp'),
        x('Los ____ cantan al amanecer.', 'pájaros', 'Os pássaros cantam ao amanhecer.'),
        x('Dibujo un ____ azul.', 'pájaro', 'Desenho um pássaro azul.'),
      ],
    }),
    s('oveja', 'noun', {
      definition: 'animal que nos da lana',
      definitionPt: 'animal que nos dá lã',
      translationPt: 'ovelha', english: 'sheep', gender: 'f', topics: ['animals'],
      examples: [
        x('Las ____ tienen frío sin su lana.', 'ovejas', 'As ovelhas ficam com frio sem a lã.'),
        x('Soy la ____ negra de la familia.', 'oveja', 'Sou a ovelha negra da família.'),
        x('El perro cuida las ____.', 'ovejas', 'O cachorro cuida das ovelhas.'),
      ],
    }),
    s('oso', 'noun', {
      definition: 'animal grande y fuerte al que le gusta la miel',
      definitionPt: 'animal grande e forte que gosta de mel',
      translationPt: 'urso', english: 'bear', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ duerme todo el invierno.', 'oso', 'O urso dorme o inverno todo.'),
        x('En la Patagonia no hay ____.', 'osos', 'Na Patagônia não tem ursos.'),
        x('Mi hija duerme con un ____ de peluche.', 'oso', 'Minha filha dorme com um urso de pelúcia.'),
      ],
    }),
    s('mono', 'noun', {
      definition: 'animal que vive en los árboles y come plátanos',
      definitionPt: 'animal que vive nas árvores e come bananas',
      translationPt: 'macaco', english: 'monkey', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ me robó la gorra.', 'mono', 'O macaco roubou o meu boné.', 'pp'),
        x('Los ____ saltan de rama en rama.', 'monos', 'Os macacos pulam de galho em galho.'),
        x('Ese ____ imita a los turistas.', 'mono', 'Esse macaco imita os turistas.'),
      ],
      note: 'Na Espanha, como adjetivo, mono é "fofo, bonitinho": ¡qué mono!',
    }),
    s('cola', 'noun', {
      definition: 'parte de atrás de un animal; también, fila de personas',
      definitionPt: 'parte de trás de um animal; também, fila de pessoas',
      translationPt: 'cauda, rabo; fila', english: 'tail; line', gender: 'f', topics: ['animals', 'places'],
      examples: [
        x('La ballena levanta la ____.', 'cola', 'A baleia levanta a cauda.'),
        x('Hay mucha ____ para subir al barco.', 'cola', 'Tem muita fila para subir no barco.'),
        x('Los perros hablan con sus ____.', 'colas', 'Os cachorros falam com os rabos.'),
      ],
      note: 'Hacer cola = fazer fila. Falso amigo: a cola de papel é pegamento.',
    }),
    s('ala', 'noun', {
      definition: 'parte del cuerpo de un pájaro para volar',
      definitionPt: 'parte do corpo de um pássaro para voar',
      translationPt: 'asa', english: 'wing', gender: 'f', topics: ['animals', 'transport'],
      examples: [
        x('La gaviota abre las ____.', 'alas', 'A gaivota abre as asas.'),
        x('El pájaro tiene un ____ rota.', 'ala', 'O pássaro está com uma asa quebrada.'),
        x('Las ____ del avión se mueven con el viento.', 'alas', 'As asas do avião se mexem com o vento.'),
      ],
      note: 'É feminina, mas no singular leva el: el ala, las alas. Como el agua.',
    }),
    s('hueso', 'noun', {
      definition: 'parte dura y blanca dentro del cuerpo',
      definitionPt: 'parte dura e branca dentro do corpo',
      translationPt: 'osso', english: 'bone', gender: 'm', topics: ['health', 'animals'],
      examples: [
        x('El perro escondió su ____ en el jardín.', 'hueso', 'O cachorro escondeu o osso no jardim.', 'pp'),
        x('Encontraron ____ de dinosaurio.', 'huesos', 'Encontraram ossos de dinossauro.', 'pp'),
        x('Tengo frío hasta en los ____.', 'huesos', 'Estou com frio até nos ossos.'),
      ],
    }),
    s('costa', 'noun', {
      definition: 'tierra que está junto al mar',
      definitionPt: 'terra que fica junto ao mar',
      translationPt: 'costa, litoral', english: 'coast', gender: 'f', topics: ['nature', 'places'],
      examples: [
        x('Seguimos la ____ hacia el sur.', 'costa', 'Seguimos o litoral para o sul.'),
        x('Las ____ de Chile son muy largas.', 'costas', 'As costas do Chile são muito compridas.'),
        x('Hay un faro en la ____.', 'costa', 'Tem um farol na costa.'),
      ],
      note: 'As costas do corpo são la espalda.',
    }),
    s('especie', 'noun', {
      definition: 'grupo de animales o plantas iguales',
      definitionPt: 'grupo de animais ou plantas iguais',
      translationPt: 'espécie', english: 'species', gender: 'f', topics: ['nature', 'animals'],
      examples: [
        x('Es una ____ en peligro.', 'especie', 'É uma espécie em perigo.'),
        x('Aquí viven doscientas ____ de aves.', 'especies', 'Aqui vivem duzentas espécies de aves.'),
        x('La orca es una ____ de delfín.', 'especie', 'A orca é uma espécie de golfinho.'),
      ],
    }),
    s('planeta', 'noun', {
      definition: 'la Tierra, Marte o Júpiter, por ejemplo',
      definitionPt: 'a Terra, Marte ou Júpiter, por exemplo',
      translationPt: 'planeta', english: 'planet', gender: 'm', topics: ['nature'],
      examples: [
        x('Debemos cuidar el ____.', 'planeta', 'Devemos cuidar do planeta.'),
        x('Hay ocho ____ alrededor del Sol.', 'planetas', 'Há oito planetas em volta do Sol.'),
        x('Parece otro ____, sin árboles ni casas.', 'planeta', 'Parece outro planeta, sem árvores nem casas.'),
      ],
      note: 'Termina em a, mas é masculino, como em português: el planeta, el mapa, el problema.',
    }),
    s('naturaleza', 'noun', {
      definition: 'las plantas, los animales, el mar y las montañas',
      definitionPt: 'as plantas, os animais, o mar e as montanhas',
      translationPt: 'natureza', english: 'nature', gender: 'f', topics: ['nature'],
      examples: [
        x('Vivimos cerca de la ____.', 'naturaleza', 'Vivemos perto da natureza.'),
        x('La ____ no tiene prisa.', 'naturaleza', 'A natureza não tem pressa.'),
        x('Me gusta caminar solo por la ____.', 'naturaleza', 'Gosto de caminhar sozinho na natureza.'),
      ],
    }),
    s('peligro', 'noun', {
      definition: 'situación en la que algo malo puede pasar',
      definitionPt: 'situação em que algo ruim pode acontecer',
      translationPt: 'perigo', english: 'danger', gender: 'm', topics: ['nature', 'health'],
      examples: [
        x('¡____! No nadar.', 'Peligro', 'Perigo! Não nadar.'),
        x('El marinero conoce los ____ del mar.', 'peligros', 'O marinheiro conhece os perigos do mar.'),
        x('Las ballenas ya no están en ____.', 'peligro', 'As baleias já não estão em perigo.'),
      ],
    }),
    s('tormenta', 'noun', {
      definition: 'mal tiempo con mucha lluvia, viento y truenos',
      definitionPt: 'tempo ruim com muita chuva, vento e trovões',
      translationPt: 'tempestade', english: 'storm', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ llega desde el sur.', 'tormenta', 'A tempestade vem do sul.'),
        x('Anoche hubo una ____ terrible.', 'tormenta', 'Ontem à noite houve uma tempestade terrível.', 'pp'),
        x('En verano hay ____ por la tarde.', 'tormentas', 'No verão tem tempestades à tarde.'),
      ],
    }),
    s('guía', 'noun', {
      definition: 'persona o libro que explica un lugar',
      definitionPt: 'pessoa ou livro que explica um lugar',
      translationPt: 'guia', english: 'guide', gender: 'm', topics: ['people', 'places'],
      examples: [
        x('El ____ nos pide silencio.', 'guía', 'O guia nos pede silêncio.'),
        x('Los ____ conocen cada playa.', 'guías', 'Os guias conhecem cada praia.'),
        x('Nuestro ____ nació en Puerto Madryn.', 'guía', 'Nosso guia nasceu em Puerto Madryn.', 'pp'),
      ],
      note: 'El guía é a pessoa (la guía, se mulher); la guía também é o livro.',
    }),
    s('hierba', 'noun', {
      definition: 'planta pequeña y verde que cubre el campo',
      definitionPt: 'planta pequena e verde que cobre o campo',
      translationPt: 'grama, erva', english: 'grass, herb', gender: 'f', topics: ['nature'],
      synonyms: { pasto: 'grama' },
      examples: [
        x('Las ovejas comen ____.', 'hierba', 'As ovelhas comem grama.'),
        x('Mi abuela cura todo con ____.', 'hierbas', 'Minha avó cura tudo com ervas.'),
        x('Nos sentamos en la ____ húmeda.', 'hierba', 'Nós nos sentamos na grama úmida.'),
      ],
      note: 'Na América do Sul a grama é pasto ou césped. A erva do mate se escreve yerba.',
    }),
    s('pluma', 'noun', {
      definition: 'lo que cubre el cuerpo de un pájaro',
      definitionPt: 'o que cobre o corpo de um pássaro',
      translationPt: 'pena, pluma', english: 'feather', gender: 'f', topics: ['animals'],
      examples: [
        x('Encontré una ____ blanca en la arena.', 'pluma', 'Encontrei uma pena branca na areia.', 'pp'),
        x('Las ____ del pingüino no dejan pasar el agua.', 'plumas', 'As penas do pinguim não deixam passar a água.'),
        x('Antes se escribía con ____ y tinta.', 'pluma', 'Antes se escrevia com pena e tinta.', 'im'),
      ],
      note: 'Falso amigo: pena, em espanhol, é "tristeza". A pena do pássaro é pluma, que também é "caneta-tinteiro".',
    }),
  ],
}
