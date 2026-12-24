import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { quitoTalk } from '../phrases/b1-quito.ts'

// City 25: Quito. The middle of the world: places, directions and measures on a line drawn on the
// ground.

const s = spanishSense('B1')

export const phase25: Phase = {
  id: 'es:b1:01',
  number: 25,
  cefr: 'B1',
  city: 'Quito',
  region: 'Equador',
  arrival: 'A Aduana ficou para trás e o motorhome sobe até Quito, a capital entre vulcões. Aqui a linha do Equador está pintada no chão: um pé no norte, outro no sul, e muita coisa para medir, comparar e localizar.',
  senses: [
    s('centro', 'noun', {
      definition: 'punto que está en el medio de algo; también, la parte más antigua de una ciudad',
      definitionPt: 'ponto que está no meio de algo; também, a parte mais antiga de uma cidade',
      translationPt: 'centro', english: 'center, downtown', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ de Quito está lleno de iglesias.', 'centro', 'O centro de Quito está cheio de igrejas.'),
        x('Vivo lejos del ____, pero hay metro.', 'centro', 'Moro longe do centro, mas tem metrô.'),
        x('Han abierto dos ____ comerciales aquí.', 'centros', 'Abriram dois shoppings aqui.', 'pf'),
      ],
      note: 'Shopping é centro comercial (na Argentina, shopping).',
    }),
    s('zona', 'noun', {
      definition: 'parte de una ciudad o de un país',
      definitionPt: 'parte de uma cidade ou de um país',
      translationPt: 'zona, área', english: 'area, zone', gender: 'f', topics: ['places'],
      synonyms: { área: 'área' },
      examples: [
        x('Es una ____ muy tranquila.', 'zona', 'É uma área muito tranquila.'),
        x('Las ____ altas son más frías.', 'zonas', 'As zonas altas são mais frias.'),
        x('Busco piso en esta ____.', 'zona', 'Procuro apartamento nesta área.'),
      ],
      note: 'Zona não tem sentido de bagunça: "que zona!" é ¡qué desorden!',
    }),
    s('mitad', 'noun', {
      definition: 'cada una de las dos partes iguales de algo',
      definitionPt: 'cada uma das duas partes iguais de algo',
      translationPt: 'metade, meio', english: 'half, middle', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Te doy la ____ de mi sándwich.', 'mitad', 'Te dou a metade do meu sanduíche.'),
        x('Estamos en la ____ del Mundo.', 'Mitad', 'Estamos na Metade do Mundo.'),
        x('Corta el papel en dos ____.', 'mitades', 'Corte o papel em duas metades.', 'i'),
      ],
    }),
    s('frente', 'noun', {
      definition: 'parte de la cara entre los ojos y el pelo; también, parte de delante',
      definitionPt: 'parte do rosto entre os olhos e o cabelo; também, parte da frente',
      translationPt: 'testa; frente', english: 'forehead; front', gender: 'f', topics: ['health'],
      examples: [
        x('Tiene la ____ caliente.', 'frente', 'Está com a testa quente.'),
        x('Se dio un golpe en la ____.', 'frente', 'Levou uma pancada na testa.', 'pp'),
        x('Tienen las ____ llenas de sudor.', 'frentes', 'Estão com as testas cheias de suor.'),
      ],
      note: 'La frente é a testa. Já "em frente a" é frente a ou enfrente de.',
    }),
    s('interior', 'noun', {
      definition: 'parte de dentro',
      definitionPt: 'parte de dentro',
      translationPt: 'interior', english: 'inside', gender: 'm', topics: ['places'],
      antonym: ['exterior', 'exterior'],
      examples: [
        x('El ____ de la iglesia es todo de oro.', 'interior', 'O interior da igreja é todo de ouro.'),
        x('Limpiamos los ____ del coche.', 'interiores', 'Limpamos os interiores do carro.'),
        x('En el ____ del volcán hay un lago.', 'interior', 'No interior do vulcão há um lago.'),
      ],
    }),
    s('izquierda', 'noun', {
      definition: 'lado donde está el corazón',
      definitionPt: 'lado onde está o coração',
      translationPt: 'esquerda', english: 'left', gender: 'f', topics: ['descriptions'],
      antonym: ['derecha', 'direita'],
      examples: [
        x('Gira a la ____ después del puente.', 'izquierda', 'Vire à esquerda depois da ponte.', 'i'),
        x('La farmacia está a tu ____.', 'izquierda', 'A farmácia está à sua esquerda.'),
        x('La ____ ganó las elecciones.', 'izquierda', 'A esquerda ganhou as eleições.', 'pp'),
      ],
    }),
    s('derecha', 'noun', {
      definition: 'lado contrario al del corazón',
      definitionPt: 'lado contrário ao do coração',
      translationPt: 'direita', english: 'right', gender: 'f', topics: ['descriptions'],
      antonym: ['izquierda', 'esquerda'],
      examples: [
        x('En Ecuador se conduce por la ____.', 'derecha', 'No Equador se dirige pela direita.'),
        x('Mi casa es la segunda a la ____.', 'derecha', 'Minha casa é a segunda à direita.'),
        x('Siéntate a mi ____.', 'derecha', 'Sente-se à minha direita.'),
      ],
      note: 'Não confunda: a la derecha (à direita), todo derecho (sempre em frente).',
    }),
    s('vista', 'noun', {
      definition: 'lo que vemos desde un lugar; también, la capacidad de ver',
      definitionPt: 'o que vemos de um lugar; também, a capacidade de ver',
      translationPt: 'vista; visão', english: 'view; eyesight', gender: 'f', topics: ['nature', 'health'],
      examples: [
        x('Desde el teleférico la ____ es increíble.', 'vista', 'Do teleférico a vista é incrível.'),
        x('Mi abuela está perdiendo la ____.', 'vista', 'Minha avó está perdendo a visão.'),
        x('Quiero un cuarto con ____ al parque.', 'vistas', 'Quero um quarto com vista para o parque.'),
      ],
      note: 'Hasta la vista = até a próxima.',
    }),
    s('fondo', 'noun', {
      definition: 'la parte más baja o más lejana de algo',
      definitionPt: 'a parte mais baixa ou mais distante de algo',
      translationPt: 'fundo', english: 'bottom, back', gender: 'm', topics: ['descriptions', 'places'],
      examples: [
        x('El baño está al ____ del pasillo.', 'fondo', 'O banheiro fica no fundo do corredor.'),
        x('Hay monedas en el ____ de la fuente.', 'fondo', 'Tem moedas no fundo da fonte.'),
        x('No tienen ____ para el proyecto.', 'fondos', 'Eles não têm fundos para o projeto.'),
      ],
    }),
    s('región', 'noun', {
      definition: 'parte grande de un país',
      definitionPt: 'parte grande de um país',
      translationPt: 'região', english: 'region', gender: 'f', topics: ['places'],
      examples: [
        x('La costa es la ____ más cálida.', 'región', 'O litoral é a região mais quente.'),
        x('Ecuador tiene cuatro ____.', 'regiones', 'O Equador tem quatro regiões.'),
        x('Cada ____ tiene su sopa.', 'región', 'Cada região tem a sua sopa.'),
      ],
    }),
    s('nación', 'noun', {
      definition: 'un país y toda su gente',
      definitionPt: 'um país e todo o seu povo',
      translationPt: 'nação', english: 'nation', gender: 'f', topics: ['people', 'places'],
      examples: [
        x('El presidente habló a la ____.', 'nación', 'O presidente falou à nação.', 'pp'),
        x('Las dos ____ firmaron la paz.', 'naciones', 'As duas nações assinaram a paz.', 'pp'),
        x('Somos una ____ joven.', 'nación', 'Somos uma nação jovem.'),
      ],
    }),
    s('república', 'noun', {
      definition: 'país con presidente, sin rey',
      definitionPt: 'país com presidente, sem rei',
      translationPt: 'república', english: 'republic', gender: 'f', topics: ['places', 'people'],
      examples: [
        x('España no es una ____.', 'república', 'A Espanha não é uma república.'),
        x('La ____ del Ecuador nació en 1830.', 'República', 'A República do Equador nasceu em 1830.', 'pp'),
        x('Muchas colonias se convirtieron en ____.', 'repúblicas', 'Muitas colônias se tornaram repúblicas.', 'pp'),
      ],
    }),
    s('territorio', 'noun', {
      definition: 'tierra que pertenece a un país o a un grupo',
      definitionPt: 'terra que pertence a um país ou a um grupo',
      translationPt: 'território', english: 'territory', gender: 'm', topics: ['places'],
      examples: [
        x('Las islas son ____ ecuatoriano.', 'territorio', 'As ilhas são território equatoriano.'),
        x('El perro cuida su ____.', 'territorio', 'O cachorro cuida do território dele.'),
        x('Luchan por sus ____.', 'territorios', 'Lutam pelos seus territórios.'),
      ],
    }),
    s('provincia', 'noun', {
      definition: 'cada una de las partes en que se organiza un país',
      definitionPt: 'cada uma das partes em que se organiza um país',
      translationPt: 'província', english: 'province', gender: 'f', topics: ['places'],
      examples: [
        x('Ecuador tiene veinticuatro ____.', 'provincias', 'O Equador tem vinte e quatro províncias.'),
        x('Mi ____ produce flores.', 'provincia', 'Minha província produz flores.'),
        x('Nació en una ____ del norte.', 'provincia', 'Nasceu em uma província do norte.', 'pp'),
      ],
    }),
    s('distrito', 'noun', {
      definition: 'parte oficial de una ciudad grande',
      definitionPt: 'parte oficial de uma cidade grande',
      translationPt: 'distrito', english: 'district', gender: 'm', topics: ['places'],
      examples: [
        x('Vivimos en el mismo ____.', 'distrito', 'Moramos no mesmo distrito.'),
        x('Cada ____ elige a sus jefes.', 'distrito', 'Cada distrito escolhe os seus chefes.'),
        x('Los ____ del sur tienen menos parques.', 'distritos', 'Os distritos do sul têm menos parques.'),
      ],
    }),
    s('medida', 'noun', {
      definition: 'número que dice cuánto mide algo; también, acción para resolver un problema',
      definitionPt: 'número que diz quanto algo mede; também, ação para resolver um problema',
      translationPt: 'medida', english: 'measure, measurement', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Necesito las ____ de la ventana.', 'medidas', 'Preciso das medidas da janela.'),
        x('Es una ____ contra el tráfico.', 'medida', 'É uma medida contra o trânsito.'),
        x('¿Qué ____ tiene la mesa?', 'medida', 'Qual é a medida da mesa?'),
      ],
      note: 'A medida que = à medida que. Hecho a medida = feito sob medida.',
    }),
    s('tamaño', 'noun', {
      definition: 'lo grande o pequeño que es algo',
      definitionPt: 'quanto algo é grande ou pequeno',
      translationPt: 'tamanho', english: 'size', gender: 'm', topics: ['descriptions'],
      examples: [
        x('¿De qué ____ es tu motorhome?', 'tamaño', 'De que tamanho é o seu motorhome?'),
        x('Hay papas de todos los ____.', 'tamaños', 'Tem batatas de todos os tamanhos.'),
        x('Son del mismo ____.', 'tamaño', 'São do mesmo tamanho.'),
      ],
      note: 'Para roupa se usa talla: ¿qué talla usas?',
    }),
    s('círculo', 'noun', {
      definition: 'figura redonda',
      definitionPt: 'figura redonda',
      translationPt: 'círculo', english: 'circle', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Los niños se sientan en ____.', 'círculo', 'As crianças se sentam em círculo.'),
        x('Dibuja un ____ con la mano.', 'círculo', 'Desenhe um círculo com a mão.', 'i'),
        x('El suelo tiene ____ amarillos.', 'círculos', 'O chão tem círculos amarelos.'),
      ],
    }),
    s('milla', 'noun', {
      definition: 'distancia de 1,6 kilómetros',
      definitionPt: 'distância de 1,6 quilômetro',
      translationPt: 'milha', english: 'mile', gender: 'f', topics: ['descriptions', 'transport'],
      examples: [
        x('Una ____ son mil seiscientos metros.', 'milla', 'Uma milha são mil e seiscentos metros.'),
        x('El barco está a diez ____ de la costa.', 'millas', 'O barco está a dez milhas da costa.'),
        x('Corrió la última ____ sin zapatos.', 'milla', 'Correu a última milha sem sapatos.', 'pp'),
      ],
    }),
    s('centímetro', 'noun', {
      definition: 'medida pequeña: cien hacen un metro',
      definitionPt: 'medida pequena: cem fazem um metro',
      translationPt: 'centímetro', english: 'centimeter', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Mi hijo creció tres ____.', 'centímetros', 'Meu filho cresceu três centímetros.', 'pp'),
        x('Falta un ____ para cerrar la puerta.', 'centímetro', 'Falta um centímetro para fechar a porta.'),
        x('La raya tiene cinco ____ de ancho.', 'centímetros', 'A linha tem cinco centímetros de largura.'),
      ],
    }),
    s('horizonte', 'noun', {
      definition: 'línea donde el cielo y la tierra parecen tocarse',
      definitionPt: 'linha onde o céu e a terra parecem se tocar',
      translationPt: 'horizonte', english: 'horizon', gender: 'm', topics: ['nature'],
      examples: [
        x('El sol sale por el ____.', 'horizonte', 'O sol sai pelo horizonte.'),
        x('Se ven tres volcanes en el ____.', 'horizonte', 'Veem-se três vulcões no horizonte.'),
        x('Viajar abre nuevos ____.', 'horizontes', 'Viajar abre novos horizontes.'),
      ],
    }),
    s('globo', 'noun', {
      definition: 'bolsa de aire de colores para fiestas; también, la Tierra',
      definitionPt: 'bolsa de ar colorida para festas; também, a Terra',
      translationPt: 'balão, bexiga; globo', english: 'balloon; globe', gender: 'm', topics: ['hobbies', 'places'],
      examples: [
        x('Compré ____ para el cumpleaños.', 'globos', 'Comprei balões para o aniversário.', 'pp'),
        x('La niña perdió su ____ rojo.', 'globo', 'A menina perdeu o balão vermelho dela.', 'pp'),
        x('Busca Quito en el ____ de la escuela.', 'globo', 'Procure Quito no globo da escola.', 'i'),
      ],
      note: 'O balão de voar também é globo.',
    }),
    s('avenida', 'noun', {
      definition: 'calle grande y ancha',
      definitionPt: 'rua grande e larga',
      translationPt: 'avenida', english: 'avenue', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ termina en un parque.', 'avenida', 'A avenida termina em um parque.'),
        x('Las ____ están cerradas los domingos.', 'avenidas', 'As avenidas ficam fechadas aos domingos.'),
        x('Cruza la ____ con cuidado.', 'avenida', 'Atravesse a avenida com cuidado.', 'i'),
      ],
    }),
    s('base', 'noun', {
      definition: 'parte de abajo que sostiene algo',
      definitionPt: 'parte de baixo que sustenta algo',
      translationPt: 'base', english: 'base', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ del monumento es de piedra.', 'base', 'A base do monumento é de pedra.'),
        x('Tienes una buena ____ de español.', 'base', 'Você tem uma boa base de espanhol.'),
        x('Las ____ del puente son nuevas.', 'bases', 'As bases da ponte são novas.'),
      ],
    }),
    s('punta', 'noun', {
      definition: 'parte final y fina de algo',
      definitionPt: 'parte final e fina de algo',
      translationPt: 'ponta', english: 'tip, point', gender: 'f', topics: ['descriptions'],
      examples: [
        x('El lápiz no tiene ____.', 'punta', 'O lápis está sem ponta.'),
        x('Vive en la otra ____ de la ciudad.', 'punta', 'Mora na outra ponta da cidade.'),
        x('Córtame solo las ____.', 'puntas', 'Corte só as pontas.', 'i'),
      ],
    }),
    s('habitante', 'noun', {
      definition: 'persona que vive en un lugar',
      definitionPt: 'pessoa que mora em um lugar',
      translationPt: 'habitante', english: 'inhabitant', gender: 'm', topics: ['people'],
      examples: [
        x('Quito tiene casi tres millones de ____.', 'habitantes', 'Quito tem quase três milhões de habitantes.'),
        x('Cada ____ recibe un árbol.', 'habitante', 'Cada habitante recebe uma árvore.'),
        x('El primer ____ llegó hace siglos.', 'habitante', 'O primeiro habitante chegou há séculos.', 'pp'),
      ],
    }),
    s('visitante', 'noun', {
      definition: 'persona que va a conocer un lugar',
      definitionPt: 'pessoa que vai conhecer um lugar',
      translationPt: 'visitante', english: 'visitor', gender: 'm', topics: ['people', 'transport'],
      examples: [
        x('Los ____ saltan sobre la línea.', 'visitantes', 'Os visitantes pulam sobre a linha.'),
        x('Cada ____ recibe un sello.', 'visitante', 'Cada visitante recebe um carimbo.'),
        x('Usted es el ____ número mil.', 'visitante', 'O senhor é o visitante número mil.'),
      ],
    }),
    s('división', 'noun', {
      definition: 'acción de partir algo en partes',
      definitionPt: 'ação de partir algo em partes',
      translationPt: 'divisão', english: 'division', gender: 'f', topics: ['descriptions', 'work'],
      examples: [
        x('La línea marca la ____ del planeta.', 'división', 'A linha marca a divisão do planeta.'),
        x('No entiendo las ____ con decimales.', 'divisiones', 'Não entendo as divisões com decimais.'),
        x('El equipo subió a primera ____.', 'división', 'O time subiu para a primeira divisão.', 'pp'),
      ],
    }),
    s('posición', 'noun', {
      definition: 'lugar o manera en que está algo',
      definitionPt: 'lugar ou maneira em que algo está',
      translationPt: 'posição', english: 'position', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Dormí en una mala ____.', 'posición', 'Dormi em uma posição ruim.', 'pp'),
        x('¿Cuál es nuestra ____ en el mapa?', 'posición', 'Qual é a nossa posição no mapa?'),
        x('Cambiaron de ____ para la foto.', 'posición', 'Mudaram de posição para a foto.', 'pp'),
      ],
    }),
    s('sitio', 'noun', {
      definition: 'lugar',
      definitionPt: 'lugar',
      translationPt: 'lugar, local', english: 'place, site', gender: 'm', topics: ['places'],
      synonyms: { lugar: 'lugar' },
      examples: [
        x('Conozco un ____ barato para comer.', 'sitio', 'Conheço um lugar barato para comer.'),
        x('¿Hay ____ para uno más?', 'sitio', 'Tem lugar para mais um?'),
        x('Los mejores ____ no salen en la guía.', 'sitios', 'Os melhores lugares não aparecem no guia.'),
      ],
      note: 'Falso amigo: sítio no campo é finca ou granja. Sitio web é "site".',
    }),
    s('dirección', 'noun', {
      definition: 'calle y número de una casa; también, hacia dónde va algo',
      definitionPt: 'rua e número de uma casa; também, para onde algo vai',
      translationPt: 'endereço; direção', english: 'address; direction', gender: 'f', topics: ['places', 'transport'],
      examples: [
        x('¿Me das tu ____?', 'dirección', 'Você me dá o seu endereço?'),
        x('Vamos en ____ contraria.', 'dirección', 'Estamos indo na direção contrária.'),
        x('Guardé las dos ____ en el celular.', 'direcciones', 'Salvei os dois endereços no celular.', 'pp'),
      ],
    }),
    s('ubicar', 'verb', {
      definition: 'encontrar o poner algo en un lugar',
      definitionPt: 'encontrar ou pôr algo em um lugar',
      translationPt: 'localizar, situar', english: 'to locate, to place', topics: ['places', 'actions'],
      synonyms: { situar: 'situar' },
      examples: [
        x('No ____ esa calle en el mapa.', 'ubico', 'Não localizo essa rua no mapa.'),
        x('Ellos ____ el hotel enseguida.', 'ubicaron', 'Eles localizaram o hotel na hora.', 'pp'),
        x('Me cuesta ____ el norte.', 'ubicar', 'Tenho dificuldade de localizar o norte.', 'inf'),
      ],
      note: 'É muito usado na América Latina: ¿lo ubicas? = você sabe quem ou onde é?',
    }),
    s('marcar', 'verb', {
      definition: 'poner una señal; también, tocar los números del teléfono',
      definitionPt: 'pôr um sinal; também, tocar os números do telefone',
      translationPt: 'marcar; discar', english: 'to mark; to dial', topics: ['actions', 'communication'],
      examples: [
        x('La raya amarilla ____ el ecuador.', 'marca', 'A linha amarela marca o equador.'),
        x('____ mal el número.', 'Marqué', 'Disquei o número errado.', 'pp'),
        x('____ con una cruz tu respuesta.', 'Marca', 'Marque com um xis a sua resposta.', 'i'),
      ],
      note: 'Marcar um encontro ou consulta não é marcar: é quedar ou pedir cita.',
    }),
    s('indicar', 'verb', {
      definition: 'mostrar algo con una señal o con palabras',
      definitionPt: 'mostrar algo com um sinal ou com palavras',
      translationPt: 'indicar', english: 'to indicate', topics: ['communication'],
      synonyms: { señalar: 'apontar' },
      examples: [
        x('El GPS ____ otra ruta.', 'indica', 'O GPS indica outra rota.'),
        x('Un policía nos ____ la salida.', 'indicó', 'Um policial nos indicou a saída.', 'pp'),
        x('Las flechas ____ el camino.', 'indican', 'As setas indicam o caminho.'),
      ],
    }),
    s('dividir', 'verb', {
      definition: 'partir algo en partes',
      definitionPt: 'partir algo em partes',
      translationPt: 'dividir', english: 'to divide', topics: ['actions'],
      antonym: ['unir', 'unir'],
      examples: [
        x('La línea ____ el mundo en dos.', 'divide', 'A linha divide o mundo em dois.'),
        x('____ la cuenta entre todos.', 'Dividimos', 'Dividimos a conta entre todos.'),
        x('El río ____ las dos fincas.', 'dividía', 'O rio dividia as duas fazendas.', 'im'),
      ],
    }),
    s('comparar', 'verb', {
      definition: 'mirar en qué se parecen dos cosas',
      definitionPt: 'olhar em que duas coisas se parecem',
      translationPt: 'comparar', english: 'to compare', topics: ['descriptions'],
      examples: [
        x('Siempre me ____ con mi hermano.', 'comparan', 'Sempre me comparam com o meu irmão.'),
        x('Yo ____ precios antes de comprar.', 'comparo', 'Eu comparo preços antes de comprar.'),
        x('No puedes ____ Quito con la playa.', 'comparar', 'Você não pode comparar Quito com a praia.', 'inf'),
      ],
    }),
    s('limitar', 'verb', {
      definition: 'poner un final a algo; también, tocar otro país en el mapa',
      definitionPt: 'pôr um fim a algo; também, encostar em outro país no mapa',
      translationPt: 'limitar; fazer fronteira', english: 'to limit; to border', topics: ['places'],
      examples: [
        x('Ecuador ____ con Colombia y Perú.', 'limita', 'O Equador faz fronteira com a Colômbia e o Peru.'),
        x('El médico me ____ el café.', 'limitó', 'O médico limitou o meu café.', 'pp'),
        x('Los miedos nos ____.', 'limitan', 'Os medos nos limitam.'),
      ],
    }),
    s('coincidir', 'verb', {
      definition: 'ser igual o pasar al mismo tiempo; encontrarse por casualidad',
      definitionPt: 'ser igual ou acontecer ao mesmo tempo; encontrar-se por acaso',
      translationPt: 'coincidir', english: 'to coincide', topics: ['time', 'people'],
      examples: [
        x('Mis vacaciones ____ con las tuyas.', 'coinciden', 'Minhas férias coincidem com as suas.'),
        x('____ en el avión.', 'Coincidimos', 'Por acaso nos encontramos no avião.', 'pp'),
        x('Tu versión no ____ con la suya.', 'coincide', 'Sua versão não coincide com a dele.'),
      ],
    }),
    s('atravesar', 'verb', {
      definition: 'ir de un lado al otro',
      definitionPt: 'ir de um lado ao outro',
      translationPt: 'atravessar', english: 'to go across', topics: ['transport'],
      synonyms: { cruzar: 'atravessar' },
      examples: [
        x('La carretera ____ los Andes.', 'atraviesa', 'A estrada atravessa os Andes.'),
        x('____ el parque a pie.', 'Atravesamos', 'Atravessamos o parque a pé.'),
        x('Los incas ____ ríos sin puentes.', 'atravesaban', 'Os incas atravessavam rios sem pontes.', 'im'),
      ],
    }),
    s('establecer', 'verb', {
      definition: 'crear algo para que dure',
      definitionPt: 'criar algo para que dure',
      translationPt: 'estabelecer', english: 'to establish', topics: ['work'],
      examples: [
        x('La ley ____ un salario mínimo.', 'establece', 'A lei estabelece um salário mínimo.'),
        x('Los franceses ____ la línea en 1736.', 'establecieron', 'Os franceses estabeleceram a linha em 1736.', 'pp'),
        x('Quiero ____ un horario fijo.', 'establecer', 'Quero estabelecer um horário fixo.', 'inf'),
      ],
    }),
    s('americano', 'adjective', {
      definition: 'del continente que va de Canadá a Chile',
      definitionPt: 'do continente que vai do Canadá ao Chile',
      translationPt: 'americano', english: 'American', topics: ['places', 'people'],
      examples: [
        x('El maíz es una planta ____.', 'americana', 'O milho é uma planta americana.'),
        x('Los países ____ se reunieron en Quito.', 'americanos', 'Os países americanos se reuniram em Quito.', 'pp'),
        x('Soy ____: nací en Brasil.', 'americano', 'Sou americano: nasci no Brasil.'),
      ],
      note: 'Em espanhol, americano é de toda a América. Dos Estados Unidos: estadounidense.',
    }),
    s('europeo', 'adjective', {
      definition: 'de España, Francia o Italia, por ejemplo',
      definitionPt: 'da Espanha, França ou Itália, por exemplo',
      translationPt: 'europeu', english: 'European', topics: ['places', 'people'],
      examples: [
        x('Un equipo ____ ganó la copa.', 'europeo', 'Um time europeu ganhou a taça.', 'pp'),
        x('La arquitectura ____ llegó en barco.', 'europea', 'A arquitetura europeia chegou de navio.', 'pp'),
        x('Muchos turistas ____ suben al volcán.', 'europeos', 'Muitos turistas europeus sobem o vulcão.'),
      ],
    }),
    s('occidental', 'adjective', {
      definition: 'del lado por donde se pone el sol',
      definitionPt: 'do lado onde o sol se põe',
      translationPt: 'ocidental', english: 'western', topics: ['places'],
      antonym: ['oriental', 'oriental'],
      examples: [
        x('La costa ____ da al Pacífico.', 'occidental', 'A costa ocidental dá para o Pacífico.'),
        x('Los barrios ____ están más altos.', 'occidentales', 'Os bairros ocidentais ficam mais no alto.'),
        x('Es una idea muy ____.', 'occidental', 'É uma ideia muito ocidental.'),
      ],
    }),
    s('central', 'adjective', {
      definition: 'que está en el medio o es el más importante',
      definitionPt: 'que está no meio ou é o mais importante',
      translationPt: 'central', english: 'central', topics: ['places', 'descriptions'],
      examples: [
        x('La plaza ____ tiene una fuente.', 'central', 'A praça central tem uma fonte.'),
        x('El hotel es muy ____.', 'central', 'O hotel é bem central.'),
        x('Son los personajes ____ de la historia.', 'centrales', 'São os personagens centrais da história.'),
      ],
    }),
    s('regional', 'adjective', {
      definition: 'de una parte del país',
      definitionPt: 'de uma parte do país',
      translationPt: 'regional', english: 'regional', topics: ['places'],
      examples: [
        x('Probamos la comida ____.', 'regional', 'Provamos a comida regional.'),
        x('El acento ____ me gusta.', 'regional', 'Gosto do sotaque regional.'),
        x('Los trenes ____ son lentos.', 'regionales', 'Os trens regionais são lentos.'),
      ],
    }),
    s('amplio', 'adjective', {
      definition: 'con mucho espacio',
      definitionPt: 'com muito espaço',
      translationPt: 'amplo', english: 'spacious, wide', topics: ['descriptions', 'home'],
      antonym: ['estrecho', 'estreito'],
      examples: [
        x('La sala es ____ y tiene mucha luz.', 'amplia', 'A sala é ampla e tem muita luz.'),
        x('Tiene un vocabulario ____.', 'amplio', 'Tem um vocabulário amplo.'),
        x('Los asientos son muy ____.', 'amplios', 'Os assentos são muito amplos.'),
      ],
    }),
    s('inferior', 'adjective', {
      definition: 'que está más abajo o vale menos',
      definitionPt: 'que está mais abaixo ou vale menos',
      translationPt: 'inferior', english: 'lower, inferior', topics: ['descriptions'],
      antonym: ['superior', 'superior'],
      examples: [
        x('Vive en el piso ____.', 'inferior', 'Mora no andar de baixo.'),
        x('Nadie es ____ a nadie.', 'inferior', 'Ninguém é inferior a ninguém.'),
        x('Mira en los cajones ____.', 'inferiores', 'Olhe nas gavetas de baixo.', 'i'),
      ],
    }),
    s('superior', 'adjective', {
      definition: 'que está más arriba o vale más',
      definitionPt: 'que está mais acima ou vale mais',
      translationPt: 'superior', english: 'upper, superior', topics: ['descriptions'],
      antonym: ['inferior', 'inferior'],
      examples: [
        x('Le duele el labio ____.', 'superior', 'O lábio superior dele dói.'),
        x('Tiene estudios ____.', 'superiores', 'Tem ensino superior.'),
        x('La calidad es muy ____.', 'superior', 'A qualidade é muito superior.'),
      ],
    }),
    s('exterior', 'adjective', {
      definition: 'que está fuera',
      definitionPt: 'que está fora',
      translationPt: 'externo, exterior', english: 'outer, outside', topics: ['descriptions'],
      antonym: ['interior', 'interior'],
      examples: [
        x('La pared ____ es blanca.', 'exterior', 'A parede externa é branca.'),
        x('Los baños son ____.', 'exteriores', 'Os banheiros são externos.'),
        x('Quiero una habitación ____.', 'exterior', 'Quero um quarto com janela para a rua.'),
      ],
    }),
    s('universal', 'adjective', {
      definition: 'que vale para todo el mundo',
      definitionPt: 'que vale para todo o mundo',
      translationPt: 'universal', english: 'universal', topics: ['descriptions'],
      examples: [
        x('La música es una lengua ____.', 'universal', 'A música é uma língua universal.'),
        x('Son derechos ____.', 'universales', 'São direitos universais.'),
        x('El amor es un tema ____.', 'universal', 'O amor é um tema universal.'),
      ],
    }),
  ],
  ...quitoTalk,
}
