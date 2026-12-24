import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { picosDeEuropaTalk } from '../phrases/b2-picos-de-europa.ts'

// City 73: Picos de Europa. Wolves, shepherds and high mountains.

const s = spanishSense('B2')

export const phase73: Phase = {
  id: 'es:b2:23',
  number: 73,
  cefr: 'B2',
  city: 'Picos de Europa',
  region: 'Espanha',
  arrival: 'Montanhas tão altas que os marinheiros as viam antes da costa. Lá em cima há lobos, águias e um queijo azul que amadurece em grutas e cheira mais longe que o farol. Leve bastão e pregador para o nariz!',
  senses: [
    s('lobo', 'noun', {
      definition: 'animal salvaje parecido a un perro que vive en grupo',
      definitionPt: 'animal selvagem parecido com um cachorro que vive em grupo',
      translationPt: 'lobo', english: 'wolf', gender: 'm', topics: ['animals'],
      examples: [
        x('Anoche oímos un ____.', 'lobo', 'Ontem à noite ouvimos um lobo.', 'pp'),
        x('Los ____ bajan en invierno.', 'lobos', 'Os lobos descem no inverno.'),
        x('Una ____ cuidaba de tres crías.', 'loba', 'Uma loba cuidava de três filhotes.', 'im', { wrong: ['cocinera', 'abogada', 'bailarina'] }),
      ],
    }),
    s('zorro', 'noun', {
      definition: 'animal salvaje pequeño, de cola larga, con fama de listo',
      definitionPt: 'animal selvagem pequeno, de cauda comprida, com fama de esperto',
      translationPt: 'raposa', english: 'fox', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ robó dos gallinas.', 'zorro', 'A raposa roubou duas galinhas.', 'pp'),
        x('Vimos un ____ rojo en la nieve.', 'zorro', 'Vimos uma raposa vermelha na neve.', 'pp'),
        x('Mi tío es un viejo ____.', 'zorro', 'Meu tio é uma velha raposa.'),
      ],
      note: 'Em espanhol, raposa é masculino: el zorro.',
    }),
    s('águila', 'noun', {
      definition: 'ave grande con muy buena vista',
      definitionPt: 'ave grande com ótima visão',
      translationPt: 'águia', english: 'eagle', gender: 'f', topics: ['animals'],
      examples: [
        x('El ____ voló sobre el valle.', 'águila', 'A águia voou sobre o vale.', 'pp'),
        x('Las ____ viven en pareja.', 'águilas', 'As águias vivem em casal.'),
        x('Tiene ojos de ____.', 'águila', 'Tem olhos de águia.'),
      ],
      note: 'É feminina, mas no singular se diz el águila, como el agua.',
    }),
    s('buitre', 'noun', {
      definition: 'ave grande que come animales muertos',
      definitionPt: 'ave grande que come animais mortos',
      translationPt: 'urubu, abutre', english: 'vulture', gender: 'm', topics: ['animals'],
      examples: [
        x('Los ____ daban vueltas en el cielo.', 'buitres', 'Os abutres davam voltas no céu.', 'im'),
        x('Un ____ limpia el monte gratis.', 'buitre', 'Um abutre limpa o monte de graça.'),
        x('Los abogados cayeron como ____.', 'buitres', 'Os advogados caíram em cima como abutres.', 'pp'),
      ],
    }),
    s('presa', 'noun', {
      definition: 'animal que otro quiere comer; también, muro que detiene un río',
      definitionPt: 'animal que outro quer comer; também, muro que segura um rio',
      translationPt: 'presa; represa', english: 'prey; dam', gender: 'f', topics: ['animals', 'places'],
      examples: [
        x('El lince espera a su ____.', 'presa', 'O lince espera a sua presa.'),
        x('La ____ guarda agua para el verano.', 'presa', 'A represa guarda água para o verão.'),
        x('Somos ____ fáciles para los mosquitos.', 'presas', 'Somos presas fáceis para os mosquitos.'),
      ],
    }),
    s('depredador', 'noun', {
      definition: 'animal que vive de comerse a otros',
      definitionPt: 'animal que vive de comer outros',
      translationPt: 'predador', english: 'predator', gender: 'm', topics: ['animals'],
      examples: [
        x('El oso es un gran ____.', 'depredador', 'O urso é um grande predador.'),
        x('Sin ____, hay demasiados ciervos.', 'depredadores', 'Sem predadores, há cervos demais.'),
        x('El gato es un ____ de sofá.', 'depredador', 'O gato é um predador de sofá.'),
      ],
    }),
    s('rebaño', 'noun', {
      definition: 'grupo grande de ovejas o cabras',
      definitionPt: 'grupo grande de ovelhas ou cabras',
      translationPt: 'rebanho', english: 'flock, herd', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ ocupa toda la carretera.', 'rebaño', 'O rebanho ocupa a estrada toda.'),
        x('Guía el ____ con un silbido.', 'rebaño', 'Guia o rebanho com um assobio.'),
        x('Los ____ suben en mayo.', 'rebaños', 'Os rebanhos sobem em maio.'),
      ],
    }),
    s('pastor', 'noun', {
      definition: 'persona que cuida ovejas o cabras; también, religioso protestante',
      definitionPt: 'pessoa que cuida de ovelhas ou cabras; também, religioso protestante',
      translationPt: 'pastor', english: 'shepherd; pastor', gender: 'm', topics: ['work', 'animals'],
      examples: [
        x('El ____ conoce a cada oveja.', 'pastor', 'O pastor conhece cada ovelha.'),
        x('Una ____ joven hace este queso.', 'pastora', 'Uma pastora jovem faz este queijo.', 'p', { wrong: ['vecina', 'profesora', 'periodista'] }),
        x('Los ____ duermen en la montaña.', 'pastores', 'Os pastores dormem na montanha.'),
      ],
    }),
    s('ladrar', 'verb', {
      definition: 'hacer su ruido el perro',
      definitionPt: 'o cachorro fazer o seu som',
      translationPt: 'latir', english: 'to bark', topics: ['animals'],
      examples: [
        x('El perro ____ a las nubes.', 'ladra', 'O cachorro late para as nuvens.'),
        x('____ toda la noche.', 'Ladraron', 'Latiram a noite toda.', 'pp'),
        x('Deja de ____, es el cartero.', 'ladrar', 'Pare de latir, é o carteiro.', 'i'),
      ],
    }),
    s('hábitat', 'noun', {
      definition: 'lugar natural donde vive un animal o una planta',
      definitionPt: 'lugar natural onde vive um animal ou uma planta',
      translationPt: 'habitat', english: 'habitat', gender: 'm', topics: ['nature'],
      examples: [
        x('El oso perdió su ____.', 'hábitat', 'O urso perdeu o seu habitat.', 'pp'),
        x('Este bosque es el ____ del lobo.', 'hábitat', 'Esta floresta é o habitat do lobo.'),
        x('El sofá es mi ____ natural.', 'hábitat', 'O sofá é o meu habitat natural.'),
      ],
    }),
    s('ecosistema', 'noun', {
      definition: 'conjunto de seres vivos y del lugar que comparten',
      definitionPt: 'conjunto de seres vivos e do lugar que dividem',
      translationPt: 'ecossistema', english: 'ecosystem', gender: 'm', topics: ['nature'],
      examples: [
        x('Un lago es un ____ frágil.', 'ecosistema', 'Um lago é um ecossistema frágil.'),
        x('Hay dos ____ en el valle.', 'ecosistemas', 'Há dois ecossistemas no vale.'),
        x('El plástico daña el ____.', 'ecosistema', 'O plástico danifica o ecossistema.'),
      ],
    }),
    s('protegido', 'adjective', {
      definition: 'que está cuidado por la ley o por alguien',
      definitionPt: 'que é cuidado pela lei ou por alguém',
      translationPt: 'protegido', english: 'protected', topics: ['nature', 'descriptions'],
      examples: [
        x('El oso es una especie ____.', 'protegida', 'O urso é uma espécie protegida.'),
        x('Aparcamos en un lugar ____ del viento.', 'protegido', 'Estacionamos num lugar protegido do vento.', 'pp'),
        x('Son zonas ____.', 'protegidas', 'São áreas protegidas.'),
      ],
    }),
    s('silvestre', 'adjective', {
      definition: 'que crece en el campo sin cuidados',
      definitionPt: 'que cresce no campo sem cuidados',
      translationPt: 'silvestre', english: 'wild', topics: ['nature'],
      antonym: ['cultivado', 'cultivado'],
      examples: [
        x('Cogimos fresas ____.', 'silvestres', 'Colhemos morangos silvestres.', 'pp'),
        x('Es una flor ____.', 'silvestre', 'É uma flor silvestre.'),
        x('Alimenta a los gatos ____.', 'silvestres', 'Alimenta os gatos selvagens.'),
      ],
    }),
    s('fauna', 'noun', {
      definition: 'conjunto de animales de un lugar',
      definitionPt: 'conjunto de animais de um lugar',
      translationPt: 'fauna', english: 'wildlife, fauna', gender: 'f', topics: ['nature', 'animals'],
      examples: [
        x('La ____ del parque es variada.', 'fauna', 'A fauna do parque é variada.'),
        x('No molestes a la ____.', 'fauna', 'Não incomode a fauna.', 'i'),
        x('¡Qué ____ hay en este bar!', 'fauna', 'Que fauna tem neste bar!'),
      ],
    }),
    s('flora', 'noun', {
      definition: 'conjunto de plantas de un lugar',
      definitionPt: 'conjunto de plantas de um lugar',
      translationPt: 'flora', english: 'flora, plant life', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ cambia con la altura.', 'flora', 'A flora muda com a altitude.'),
        x('Dibuja la ____ de la región.', 'flora', 'Desenha a flora da região.'),
        x('El yogur ayuda a la ____ intestinal.', 'flora', 'O iogurte ajuda a flora intestinal.'),
      ],
    }),
    s('reproducirse', 'verb', {
      definition: 'tener crías; también, extenderse',
      definitionPt: 'ter filhotes; também, espalhar-se',
      translationPt: 'reproduzir-se', english: 'to reproduce', topics: ['animals', 'nature'],
      examples: [
        x('Los osos se ____ en primavera.', 'reproducen', 'Os ursos se reproduzem na primavera.'),
        x('Los conejos se ____ sin control.', 'reprodujeron', 'Os coelhos se reproduziram sem controle.', 'pp'),
        x('Necesitan calma para ____.', 'reproducirse', 'Precisam de calma para se reproduzir.', 'inf'),
      ],
    }),
    s('reproducción', 'noun', {
      definition: 'acción de tener crías; también, copia de una obra o de un sonido',
      definitionPt: 'ação de ter filhotes; também, cópia de uma obra ou de um som',
      translationPt: 'reprodução', english: 'reproduction', gender: 'f', topics: ['nature', 'hobbies'],
      examples: [
        x('Es época de ____.', 'reproducción', 'É época de reprodução.'),
        x('El cuadro es una ____ barata.', 'reproducción', 'O quadro é uma reprodução barata.'),
        x('Paró la ____ del vídeo.', 'reproducción', 'Parou a reprodução do vídeo.', 'pp'),
      ],
    }),
    s('nido', 'noun', {
      definition: 'casa que hacen los pájaros para sus huevos',
      definitionPt: 'casa que os pássaros fazem para os seus ovos',
      translationPt: 'ninho', english: 'nest', gender: 'm', topics: ['animals', 'home'],
      examples: [
        x('Hay un ____ en la chimenea.', 'nido', 'Há um ninho na chaminé.'),
        x('Los hijos dejaron el ____.', 'nido', 'Os filhos deixaram o ninho.', 'pp'),
        x('No toques los ____.', 'nidos', 'Não mexa nos ninhos.', 'i'),
      ],
    }),
    s('garra', 'noun', {
      definition: 'mano o pie de un animal con uñas fuertes',
      definitionPt: 'mão ou pata de um animal com unhas fortes',
      translationPt: 'garra', english: 'claw', gender: 'f', topics: ['animals'],
      examples: [
        x('El águila abrió las ____.', 'garras', 'A águia abriu as garras.', 'pp'),
        x('Jugó con mucha ____.', 'garra', 'Jogou com muita garra.', 'pp'),
        x('Tiene una ____ rota.', 'garra', 'Está com uma garra quebrada.'),
      ],
    }),
    s('rastreador', 'noun', {
      definition: 'persona que sigue huellas; también, aparato que muestra dónde está algo',
      definitionPt: 'pessoa que segue pegadas; também, aparelho que mostra onde algo está',
      translationPt: 'rastreador', english: 'tracker', gender: 'm', topics: ['people', 'descriptions'],
      examples: [
        x('El ____ encontró pelo de oso.', 'rastreador', 'O rastreador encontrou pelo de urso.', 'pp'),
        x('La loba lleva un ____ en el cuello.', 'rastreador', 'A loba leva um rastreador no pescoço.'),
        x('Contrataron a dos ____.', 'rastreadores', 'Contrataram dois rastreadores.', 'pp'),
      ],
    }),
    s('pradera', 'noun', {
      definition: 'campo grande cubierto de hierba',
      definitionPt: 'campo grande coberto de capim',
      translationPt: 'campina, pradaria', english: 'meadow, prairie', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ se llenó de flores.', 'pradera', 'A campina se encheu de flores.', 'pp'),
        x('Dormimos la siesta en una ____.', 'pradera', 'Dormimos a sesta numa campina.', 'pp'),
        x('Las vacas comen en las ____ altas.', 'praderas', 'As vacas pastam nas campinas altas.'),
      ],
    }),
    s('arroyo', 'noun', {
      definition: 'río muy pequeño',
      definitionPt: 'rio muito pequeno',
      translationPt: 'riacho, córrego', english: 'stream', gender: 'm', topics: ['nature'],
      examples: [
        x('Bebimos agua de un ____.', 'arroyo', 'Bebemos água de um riacho.', 'pp'),
        x('Cruza el ____ por las piedras.', 'arroyo', 'Atravesse o riacho pelas pedras.', 'i'),
        x('Los ____ bajan helados.', 'arroyos', 'Os riachos descem gelados.'),
      ],
    }),
    s('bastón', 'noun', {
      definition: 'palo que ayuda a caminar',
      definitionPt: 'pau que ajuda a caminhar',
      translationPt: 'bengala, bastão', english: 'walking stick, cane', gender: 'm', topics: ['descriptions', 'sports'],
      examples: [
        x('El ____ me salvó en la bajada.', 'bastón', 'O bastão me salvou na descida.', 'pp'),
        x('Mi abuela amenaza con su ____.', 'bastón', 'Minha avó ameaça com a bengala.'),
        x('Alquilan ____ en el refugio.', 'bastones', 'Alugam bastões no abrigo.'),
      ],
    }),
    s('escalar', 'verb', {
      definition: 'subir una montaña o una pared con manos y pies',
      definitionPt: 'subir uma montanha ou parede com mãos e pés',
      translationPt: 'escalar', english: 'to climb', topics: ['sports', 'actions'],
      synonyms: { trepar: 'trepar' },
      examples: [
        x('____ la pared en tres días.', 'Escalaron', 'Escalaram a parede em três dias.', 'pp'),
        x('Aprendí a ____ en un gimnasio.', 'escalar', 'Aprendi a escalar numa academia.', 'pp'),
        x('Mi hija ____ mejor que yo.', 'escala', 'Minha filha escala melhor que eu.'),
      ],
    }),
    s('escalada', 'noun', {
      definition: 'deporte de subir montañas o paredes; también, aumento rápido',
      definitionPt: 'esporte de subir montanhas ou paredes; também, aumento rápido',
      translationPt: 'escalada', english: 'climbing; escalation', gender: 'f', topics: ['sports'],
      examples: [
        x('La ____ exige calma.', 'escalada', 'A escalada exige calma.'),
        x('Preocupa la ____ de precios.', 'escalada', 'Preocupa a escalada de preços.'),
        x('Es su primera ____ en roca.', 'escalada', 'É a primeira escalada dela em rocha.'),
      ],
    }),
    s('aldea', 'noun', {
      definition: 'pueblo muy pequeño',
      definitionPt: 'povoado muito pequeno',
      translationPt: 'aldeia', english: 'hamlet, small village', gender: 'f', topics: ['places'],
      examples: [
        x('En la ____ viven nueve personas.', 'aldea', 'Na aldeia moram nove pessoas.'),
        x('Las ____ se vacían en invierno.', 'aldeas', 'As aldeias se esvaziam no inverno.'),
        x('Compraron una ____ entera.', 'aldea', 'Compraram uma aldeia inteira.', 'pp'),
      ],
    }),
    s('parcialmente', 'adverb', {
      definition: 'solo en una parte',
      definitionPt: 'só em uma parte',
      translationPt: 'parcialmente', english: 'partly', topics: ['descriptions'],
      antonym: ['totalmente', 'totalmente'],
      examples: [
        x('El camino está ____ cerrado.', 'parcialmente', 'O caminho está parcialmente fechado.'),
        x('Tienes razón, pero solo ____.', 'parcialmente', 'Você tem razão, mas só parcialmente.'),
        x('El sol se ocultó ____.', 'parcialmente', 'O sol se escondeu parcialmente.', 'pp'),
      ],
    }),
    s('forestal', 'adjective', {
      definition: 'relacionado con los bosques',
      definitionPt: 'relacionado com as florestas',
      translationPt: 'florestal', english: 'forest (related)', topics: ['nature'],
      examples: [
        x('Mi primo es guarda ____.', 'forestal', 'Meu primo é guarda florestal.'),
        x('Apagaron un incendio ____.', 'forestal', 'Apagaram um incêndio florestal.', 'pp'),
        x('Abrieron caminos ____.', 'forestales', 'Abriram caminhos florestais.', 'pp'),
      ],
    }),
    s('ardilla', 'noun', {
      definition: 'animal pequeño de cola grande que vive en los árboles',
      definitionPt: 'animal pequeno de cauda grande que vive nas árvores',
      translationPt: 'esquilo', english: 'squirrel', gender: 'f', topics: ['animals'],
      examples: [
        x('La ____ me robó una nuez.', 'ardilla', 'O esquilo me roubou uma noz.', 'pp'),
        x('Las ____ olvidan dónde guardan todo.', 'ardillas', 'Os esquilos esquecem onde guardam tudo.'),
        x('Trepa como una ____.', 'ardilla', 'Sobe em árvore como um esquilo.'),
      ],
    }),
    s('cerro', 'noun', {
      definition: 'monte pequeño',
      definitionPt: 'monte pequeno',
      translationPt: 'morro, colina', english: 'hill', gender: 'm', topics: ['nature', 'places'],
      synonyms: { colina: 'colina' },
      examples: [
        x('Desde el ____ se ve el mar.', 'cerro', 'Do morro se vê o mar.'),
        x('Subimos el ____ corriendo.', 'cerro', 'Subimos o morro correndo.', 'pp'),
        x('Hay cruces en los ____.', 'cerros', 'Há cruzes nos morros.'),
      ],
    }),
    s('escopeta', 'noun', {
      definition: 'arma larga que se usa para cazar',
      definitionPt: 'arma comprida usada para caçar',
      translationPt: 'espingarda', english: 'shotgun', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ del abuelo está descargada.', 'escopeta', 'A espingarda do avô está descarregada.'),
        x('Se oyó una ____ a lo lejos.', 'escopeta', 'Ouviu-se uma espingarda ao longe.', 'pp'),
        x('Guardan las ____ bajo llave.', 'escopetas', 'Guardam as espingardas trancadas.'),
      ],
    }),
    s('leña', 'noun', {
      definition: 'madera para hacer fuego',
      definitionPt: 'madeira para fazer fogo',
      translationPt: 'lenha', english: 'firewood', gender: 'f', topics: ['home', 'nature'],
      examples: [
        x('Corta ____ para el invierno.', 'leña', 'Corta lenha para o inverno.'),
        x('La ____ mojada hace humo.', 'leña', 'A lenha molhada faz fumaça.'),
        x('Se acabó la ____ en febrero.', 'leña', 'A lenha acabou em fevereiro.', 'pp'),
      ],
    }),
    s('cabaña', 'noun', {
      definition: 'casa pequeña de madera en el campo',
      definitionPt: 'casa pequena de madeira no campo',
      translationPt: 'cabana, chalé', english: 'cabin, hut', gender: 'f', topics: ['places', 'home'],
      examples: [
        x('La ____ no tiene luz.', 'cabaña', 'A cabana não tem luz.'),
        x('Pasamos la tormenta en una ____.', 'cabaña', 'Passamos a tempestade numa cabana.', 'pp'),
        x('Alquilan ____ junto al lago.', 'cabañas', 'Alugam chalés ao lado do lago.'),
      ],
    }),
    s('corral', 'noun', {
      definition: 'sitio cerrado donde se guardan los animales',
      definitionPt: 'lugar cercado onde se guardam os animais',
      translationPt: 'curral, cercado', english: 'farmyard, pen', gender: 'm', topics: ['animals', 'places'],
      examples: [
        x('Las gallinas corren por el ____.', 'corral', 'As galinhas correm pelo cercado.'),
        x('Cierra el ____ al anochecer.', 'corral', 'Feche o curral ao anoitecer.', 'i'),
        x('Hicieron dos ____ de piedra.', 'corrales', 'Fizeram dois currais de pedra.', 'pp'),
      ],
    }),
    s('césped', 'noun', {
      definition: 'hierba corta y cuidada de un jardín',
      definitionPt: 'grama curta e cuidada de um jardim',
      translationPt: 'gramado, grama', english: 'lawn, grass', gender: 'm', topics: ['nature', 'home'],
      examples: [
        x('Prohibido pisar el ____.', 'césped', 'Proibido pisar na grama.'),
        x('Las ovejas cortan el ____ gratis.', 'césped', 'As ovelhas cortam a grama de graça.'),
        x('Se tumbó en el ____.', 'césped', 'Deitou-se na grama.', 'pp'),
      ],
    }),
    s('tejado', 'noun', {
      definition: 'parte de arriba de una casa, por fuera',
      definitionPt: 'parte de cima de uma casa, por fora',
      translationPt: 'telhado', english: 'roof', gender: 'm', topics: ['home'],
      examples: [
        x('La nieve hundió el ____.', 'tejado', 'A neve afundou o telhado.', 'pp'),
        x('Los gatos pasean por los ____.', 'tejados', 'Os gatos passeiam pelos telhados.'),
        x('Arreglaron el ____ antes de octubre.', 'tejado', 'Consertaram o telhado antes de outubro.', 'pp'),
      ],
    }),
    s('paja', 'noun', {
      definition: 'tallos secos de cereales',
      definitionPt: 'talos secos de cereais',
      translationPt: 'palha', english: 'straw', gender: 'f', topics: ['nature', 'animals'],
      examples: [
        x('La vaca duerme sobre la ____.', 'paja', 'A vaca dorme sobre a palha.'),
        x('Mi abuelo hacía sombreros de ____.', 'paja', 'Meu avô fazia chapéus de palha.', 'im'),
        x('Quita la ____ y ve al grano.', 'paja', 'Tire a enrolação e vá direto ao ponto.', 'i'),
      ],
      note: 'Cuidado: em vários países hacerse una paja é vulgar.',
    }),
    s('cubo', 'noun', {
      definition: 'recipiente con asa para llevar agua; también, forma de seis caras iguales',
      definitionPt: 'recipiente com alça para levar água; também, forma de seis lados iguais',
      translationPt: 'balde; cubo', english: 'bucket; cube', gender: 'm', topics: ['home', 'descriptions'],
      examples: [
        x('Llena el ____ en la fuente.', 'cubo', 'Encha o balde na fonte.', 'i'),
        x('Hacen falta tres ____ de leche.', 'cubos', 'São necessários três baldes de leite.'),
        x('Corta el queso en ____.', 'cubos', 'Corte o queijo em cubos.', 'i'),
      ],
    }),
    s('quema', 'noun', {
      definition: 'acción de destruir algo con fuego',
      definitionPt: 'ação de destruir algo com fogo',
      translationPt: 'queima', english: 'burning', gender: 'f', topics: ['actions', 'nature'],
      examples: [
        x('La ____ de basura está prohibida.', 'quema', 'A queima de lixo é proibida.'),
        x('Controlan las ____ en invierno.', 'quemas', 'Controlam as queimadas no inverno.'),
        x('Tras la ____ creció hierba nueva.', 'quema', 'Depois da queimada cresceu capim novo.', 'pp'),
      ],
    }),
    s('incendiar', 'verb', {
      definition: 'hacer que algo arda sin control',
      definitionPt: 'fazer algo pegar fogo sem controle',
      translationPt: 'incendiar', english: 'to set on fire', topics: ['actions'],
      synonyms: { apagar: 'apagar' },
      examples: [
        x('Un rayo ____ el bosque.', 'incendió', 'Um raio incendiou a floresta.', 'pp'),
        x('Su discurso ____ las redes.', 'incendió', 'O discurso dele incendiou as redes.', 'pp'),
        x('Una colilla puede ____ el monte.', 'incendiar', 'Uma ponta de cigarro pode incendiar o monte.', 'inf'),
      ],
    }),
    s('monte', 'noun', {
      definition: 'elevación de tierra, a veces con bosque',
      definitionPt: 'elevação de terra, às vezes com mata',
      translationPt: 'monte, mata', english: 'mountain, woodland', gender: 'm', topics: ['nature'],
      examples: [
        x('Se perdió en el ____.', 'monte', 'Perdeu-se no monte.', 'pp'),
        x('Los ____ estaban blancos.', 'montes', 'Os montes estavam brancos.', 'im'),
        x('No todo el ____ es para subir corriendo.', 'monte', 'Nem todo monte é para subir correndo.'),
      ],
    }),
    s('seta', 'noun', {
      definition: 'ser vivo con forma de paraguas que sale en el bosque; algunas se comen (España)',
      definitionPt: 'ser vivo em forma de guarda-chuva que nasce na floresta; alguns se comem (Espanha)',
      translationPt: 'cogumelo', english: 'mushroom', gender: 'f', topics: ['nature', 'food'],
      examples: [
        x('Esa ____ roja es venenosa.', 'seta', 'Esse cogumelo vermelho é venenoso.'),
        x('Fuimos a buscar ____.', 'setas', 'Fomos procurar cogumelos.', 'pp'),
        x('Pidió arroz con ____.', 'setas', 'Pediu arroz com cogumelos.', 'pp'),
      ],
      note: 'Na América Latina se diz hongo.',
    }),
    s('salpicar', 'verb', {
      definition: 'mojar con gotas',
      definitionPt: 'molhar com gotas',
      translationPt: 'respingar, espirrar', english: 'to splash', topics: ['actions'],
      examples: [
        x('El coche me ____ de barro.', 'salpicó', 'O carro me respingou de barro.', 'pp'),
        x('El escándalo ____ al alcalde.', 'salpica', 'O escândalo respinga no prefeito.'),
        x('Cuidado, el aceite puede ____.', 'salpicar', 'Cuidado, o óleo pode espirrar.', 'inf'),
      ],
    }),
    s('roer', 'verb', {
      definition: 'cortar algo duro poco a poco con los dientes',
      definitionPt: 'cortar algo duro pouco a pouco com os dentes',
      translationPt: 'roer', english: 'to gnaw', topics: ['actions', 'animals'],
      examples: [
        x('El ratón ____ la madera.', 'roe', 'O rato rói a madeira.'),
        x('El perro ____ un hueso.', 'roía', 'O cachorro roía um osso.', 'im'),
        x('La duda no deja de ____ su paz.', 'roer', 'A dúvida não para de roer a paz dele.', 'inf'),
      ],
    }),
    s('ahuyentar', 'verb', {
      definition: 'hacer que alguien o algo se vaya por miedo',
      definitionPt: 'fazer alguém ou algo ir embora por medo',
      translationPt: 'espantar, afugentar', english: 'to scare away', topics: ['actions'],
      synonyms: { atraer: 'atrair' },
      examples: [
        x('El fuego ____ a los animales.', 'ahuyenta', 'O fogo afugenta os animais.'),
        x('Canto para ____ las penas.', 'ahuyentar', 'Canto para espantar as mágoas.', 'inf'),
        x('El ruido ____ a los pájaros.', 'ahuyentó', 'O barulho espantou os pássaros.', 'pp'),
      ],
    }),
    s('colmillo', 'noun', {
      definition: 'diente largo y con punta',
      definitionPt: 'dente comprido e pontudo',
      translationPt: 'canino, presa', english: 'fang, tusk', gender: 'm', topics: ['animals', 'health'],
      examples: [
        x('El perro enseñó los ____.', 'colmillos', 'O cachorro mostrou os caninos.', 'pp'),
        x('Se me rompió un ____.', 'colmillo', 'Quebrei um canino.', 'pp'),
        x('El jabalí tiene ____ afilados.', 'colmillos', 'O javali tem presas afiadas.'),
      ],
    }),
    s('ganadería', 'noun', {
      definition: 'cría de vacas, ovejas y otros animales',
      definitionPt: 'criação de vacas, ovelhas e outros animais',
      translationPt: 'pecuária, criação de gado', english: 'livestock farming', gender: 'f', topics: ['work', 'animals'],
      examples: [
        x('Viven de la ____.', 'ganadería', 'Vivem da criação de gado.'),
        x('La ____ pierde jóvenes.', 'ganadería', 'A pecuária perde jovens.'),
        x('Heredó una ____ de toros.', 'ganadería', 'Herdou uma criação de touros.', 'pp'),
      ],
    }),
    s('furtivo', 'adjective', {
      definition: 'que se hace a escondidas',
      definitionPt: 'que se faz às escondidas',
      translationPt: 'furtivo, clandestino', english: 'furtive, illegal', topics: ['descriptions'],
      examples: [
        x('Detuvieron a un cazador ____.', 'furtivo', 'Prenderam um caçador clandestino.', 'pp'),
        x('Me echó una mirada ____.', 'furtiva', 'Ela me lançou um olhar furtivo.', 'pp'),
        x('Fueron besos ____.', 'furtivos', 'Foram beijos furtivos.', 'pp'),
      ],
    }),
    s('subsistir', 'verb', {
      definition: 'seguir vivo o existiendo con poco',
      definitionPt: 'continuar vivo ou existindo com pouco',
      translationPt: 'subsistir, sobreviver', english: 'to subsist, to survive', topics: ['actions'],
      synonyms: { sobrevivir: 'sobreviver' },
      examples: [
        x('____ con lo que da la huerta.', 'Subsisten', 'Subsistem com o que a horta dá.'),
        x('La costumbre ____ en tres aldeas.', 'subsiste', 'O costume subsiste em três aldeias.'),
        x('Es difícil ____ con esa pensión.', 'subsistir', 'É difícil sobreviver com essa pensão.'),
      ],
    }),
    s('ganadero', 'noun', {
      definition: 'persona que cría vacas, ovejas u otros animales',
      definitionPt: 'pessoa que cria vacas, ovelhas ou outros animais',
      translationPt: 'pecuarista, criador de gado', english: 'livestock farmer, rancher', gender: 'm', topics: ['work', 'animals'],
      examples: [
        x('El ____ perdió tres terneros.', 'ganadero', 'O criador perdeu três bezerros.', 'pp'),
        x('Los ____ cortaron la carretera.', 'ganaderos', 'Os pecuaristas bloquearam a estrada.', 'pp'),
        x('Mi prima es ____ y poeta.', 'ganadera', 'Minha prima é criadora de gado e poeta.', 'p', { wrong: ['vecina', 'profesora', 'periodista'] }),
      ],
    }),
  ],
  ...picosDeEuropaTalk,
}
