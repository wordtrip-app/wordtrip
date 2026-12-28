import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 7: Assunção. The first border: greetings, documents, the street and the languages of a new
// country.

const s = spanishSense('A1')

export const phase07: Phase = {
  id: 'es:a1:07',
  number: 7,
  cefr: 'A1',
  city: 'Assunção',
  region: 'Paraguai',
  arrival: 'Primeira fronteira! O guarda carimba o passaporte, sorri e responde em guarani e em espanhol. Agora é para valer: cumprimentar, mostrar os documentos e achar o ônibus.',
  senses: [
    s('contar', 'verb', {
      definition: 'decir números en orden; también, narrar una historia',
      definitionPt: 'dizer números em ordem; também, narrar uma história',
      translationPt: 'contar', english: 'to count; to tell', topics: ['communication'],
      examples: [
        x('Mi abuela ____ historias de la guerra.', 'cuenta', 'Minha avó conta histórias da guerra.'),
        x('Yo ____ hasta diez y me calmo.', 'cuento', 'Eu conto até dez e me acalmo.'),
        x('Los guías ____ leyendas en guaraní.', 'cuentan', 'Os guias contam lendas em guarani.'),
      ],
    }),
    s('explicar', 'verb', {
      definition: 'decir algo con claridad para que otro lo entienda',
      definitionPt: 'dizer algo com clareza para que o outro entenda',
      translationPt: 'explicar', english: 'to explain', topics: ['communication'],
      examples: [
        x('La guía ____ el origen del palacio.', 'explica', 'A guia explica a origem do palácio.'),
        x('¿Me puedes ____ este mapa?', 'explicar', 'Você pode me explicar este mapa?', 'inf'),
        x('Yo ____ las reglas del juego.', 'explico', 'Eu explico as regras do jogo.'),
      ],
    }),
    s('mostrar', 'verb', {
      definition: 'poner algo delante de alguien para que lo vea',
      definitionPt: 'pôr algo diante de alguém para que veja',
      translationPt: 'mostrar', english: 'to show', topics: ['communication'],
      synonyms: { enseñar: 'mostrar' }, antonym: ['esconder', 'esconder'],
      examples: [
        x('Yo ____ mi pasaporte al policía.', 'muestro', 'Eu mostro o meu passaporte ao policial.'),
        x('El reloj ____ la hora de dos ciudades.', 'muestra', 'O relógio mostra a hora de duas cidades.'),
        x('Las fotos ____ la calle en 1900.', 'muestran', 'As fotos mostram a rua em 1900.'),
      ],
    }),
    s('aprender', 'verb', {
      definition: 'llegar a saber algo nuevo',
      definitionPt: 'chegar a saber algo novo',
      translationPt: 'aprender', english: 'to learn', topics: ['hobbies'],
      antonym: ['olvidar', 'esquecer'],
      examples: [
        x('Yo ____ tres frases por día.', 'aprendo', 'Eu aprendo três frases por dia.'),
        x('Mi hijo ____ a leer.', 'aprende', 'Meu filho está aprendendo a ler.'),
        x('Los loros ____ palabras muy rápido.', 'aprenden', 'Os papagaios aprendem palavras muito rápido.'),
      ],
    }),
    s('enseñar', 'verb', {
      definition: 'ayudar a alguien a saber algo',
      definitionPt: 'ajudar alguém a saber algo',
      translationPt: 'ensinar', english: 'to teach', topics: ['work', 'communication'],
      synonyms: { mostrar: 'mostrar' },
      examples: [
        x('Mi tía ____ matemáticas en un colegio.', 'enseña', 'Minha tia ensina matemática em um colégio.'),
        x('¿Quién te ____ guaraní?', 'enseña', 'Quem te ensina guarani?'),
        x('Yo ____ a mis hijos a cocinar.', 'enseño', 'Eu ensino meus filhos a cozinhar.'),
      ],
    }),
    s('llamar', 'verb', {
      definition: 'hablar con alguien por teléfono, o decir su nombre para que venga',
      definitionPt: 'falar com alguém por telefone, ou dizer o nome para que venha',
      translationPt: 'ligar; chamar', english: 'to call', topics: ['communication'],
      examples: [
        x('Yo ____ a mi madre los domingos.', 'llamo', 'Eu ligo para a minha mãe aos domingos.'),
        x('El conductor ____ a los pasajeros.', 'llama', 'O motorista chama os passageiros.'),
        x('¿Puedes ____ un taxi?', 'llamar', 'Você pode chamar um táxi?', 'inf'),
      ],
    }),
    s('cruzar', 'verb', {
      definition: 'pasar de un lado al otro',
      definitionPt: 'passar de um lado para o outro',
      translationPt: 'atravessar, cruzar', english: 'to cross', topics: ['actions', 'transport'],
      synonyms: { atravesar: 'atravessar' },
      examples: [
        x('Los peatones ____ la avenida.', 'cruzan', 'Os pedestres atravessam a avenida.'),
        x('Yo ____ el puente en bicicleta.', 'cruzo', 'Eu atravesso a ponte de bicicleta.'),
        x('El barco ____ el río en diez minutos.', 'cruza', 'O barco atravessa o rio em dez minutos.'),
      ],
    }),
    s('viajar', 'verb', {
      definition: 'ir de un lugar a otro que está lejos',
      definitionPt: 'ir de um lugar a outro que fica longe',
      translationPt: 'viajar', english: 'to travel', topics: ['transport', 'hobbies'],
      examples: [
        x('Yo ____ con una mochila pequeña.', 'viajo', 'Eu viajo com uma mochila pequena.'),
        x('Mis padres ____ en autobús.', 'viajan', 'Meus pais viajam de ônibus.'),
        x('Me gusta ____ de noche.', 'viajar', 'Gosto de viajar à noite.', 'inf'),
      ],
    }),
    s('visitar', 'verb', {
      definition: 'ir a ver a una persona o un lugar',
      definitionPt: 'ir ver uma pessoa ou um lugar',
      translationPt: 'visitar', english: 'to visit', topics: ['places', 'people'],
      examples: [
        x('Mañana ____ el museo del barro.', 'visitamos', 'Amanhã visitamos o museu do barro.'),
        x('Yo ____ a mi tío en el hospital.', 'visito', 'Eu visito o meu tio no hospital.'),
        x('Muchos turistas ____ el palacio.', 'visitan', 'Muitos turistas visitam o palácio.'),
      ],
    }),
    s('saludar', 'verb', {
      definition: 'decir hola o dar la mano a alguien',
      definitionPt: 'dizer oi ou dar a mão a alguém',
      translationPt: 'cumprimentar', english: 'to greet', topics: ['communication', 'people'],
      antonym: ['despedirse', 'despedir-se'],
      examples: [
        x('El portero ____ a todos por su nombre.', 'saluda', 'O porteiro cumprimenta todos pelo nome.'),
        x('Aquí los amigos se ____ con dos besos.', 'saludan', 'Aqui os amigos se cumprimentam com dois beijos.'),
        x('Yo ____ a mis vecinos en el ascensor.', 'saludo', 'Eu cumprimento os meus vizinhos no elevador.'),
      ],
    }),
    s('repetir', 'verb', {
      definition: 'decir o hacer algo otra vez',
      definitionPt: 'dizer ou fazer algo outra vez',
      translationPt: 'repetir', english: 'to repeat', topics: ['communication'],
      examples: [
        x('¿Puede ____, por favor?', 'repetir', 'Pode repetir, por favor?', 'inf'),
        x('El loro ____ todo lo que digo.', 'repite', 'O papagaio repete tudo o que eu digo.'),
        x('Yo ____ la palabra en voz alta.', 'repito', 'Eu repito a palavra em voz alta.'),
      ],
    }),
    s('significar', 'verb', {
      definition: 'tener un sentido',
      definitionPt: 'ter um sentido',
      translationPt: 'significar', english: 'to mean', topics: ['communication'],
      examples: [
        x('¿Qué ____ esa señal?', 'significa', 'O que significa essa placa?'),
        x('Estas palabras ____ lo mismo.', 'significan', 'Estas palavras significam a mesma coisa.'),
        x('En guaraní, "y" ____ agua.', 'significa', 'Em guarani, "y" significa água.'),
      ],
    }),
    s('nuestro', 'adjective', {
      definition: 'que es de nosotros',
      definitionPt: 'que é nosso',
      translationPt: 'nosso', english: 'our', topics: ['people'],
      examples: [
        x('____ hotel está frente al río.', 'Nuestro', 'Nosso hotel fica em frente ao rio.', 'p', { wrong: ['Nuestra', 'Nuestros', 'Nuestras'] }),
        x('____ guía se llama Yolanda.', 'Nuestra', 'Nossa guia se chama Yolanda.', 'p', { wrong: ['Nuestro', 'Nuestras', 'Nuestros'] }),
        x('¿Dónde están ____ maletas?', 'nuestras', 'Onde estão as nossas malas?', 'p', { wrong: ['nuestros', 'nuestra', 'nuestro'] }),
      ],
    }),
    s('tuyo', 'adjective', {
      definition: 'que es de la persona con quien hablo',
      definitionPt: 'que é da pessoa com quem falo',
      translationPt: 'teu, seu', english: 'yours', topics: ['people'],
      antonym: ['mío', 'meu'],
      examples: [
        x('¿Este bolígrafo es ____, Marta?', 'tuyo', 'Esta caneta é sua, Marta?', 'p', { wrong: ['tuya', 'tuyos', 'tú'] }),
        x('Mi maleta es negra; ¿la ____ es azul?', 'tuya', 'Minha mala é preta; a sua é azul?', 'p', { wrong: ['tuyo', 'tuyas', 'tu'] }),
        x('Estos billetes son ____, amigo.', 'tuyos', 'Estas passagens são suas, amigo.', 'p', { wrong: ['tuyo', 'tuyas', 'tus'] }),
      ],
    }),
    s('cuánto', 'pronoun', {
      definition: 'palabra para preguntar por un número o un precio',
      definitionPt: 'palavra para perguntar por um número ou um preço',
      translationPt: 'quanto', english: 'how much, how many', topics: ['money'],
      examples: [
        x('¿____ cuesta el billete?', 'Cuánto', 'Quanto custa a passagem?', 'p', { wrong: ['Cuál', 'Quién', 'Cuándo'] }),
        x('¿____ años tienes?', 'Cuántos', 'Quantos anos você tem?', 'p', { wrong: ['Cuántas', 'Cuánta', 'Cuánto'] }),
        x('¿____ personas viven aquí?', 'Cuántas', 'Quantas pessoas moram aqui?', 'p', { wrong: ['Cuántos', 'Cuánto', 'Cuánta'] }),
      ],
    }),
    s('aunque', 'conjunction', {
      definition: 'une una idea con otra contraria, que no la impide',
      definitionPt: 'une uma ideia a outra contrária, que não a impede',
      translationPt: 'embora, mesmo que', english: 'although, even though', topics: ['communication'],
      examples: [
        x('Salgo a correr ____ llueve.', 'aunque', 'Saio para correr, embora esteja chovendo.', 'p', { wrong: ['porque', 'si', 'ni'] }),
        x('____ es tarde, no tengo sueño.', 'Aunque', 'Embora seja tarde, não estou com sono.', 'p', { wrong: ['Porque', 'Si', 'Ni'] }),
        x('El hotel es bueno, ____ pequeño.', 'aunque', 'O hotel é bom, embora pequeno.', 'p', { wrong: ['porque', 'que', 'ni'] }),
      ],
    }),
    s('hacia', 'preposition', {
      definition: 'en dirección a un lugar',
      definitionPt: 'em direção a um lugar',
      translationPt: 'em direção a, para', english: 'toward', topics: ['places'],
      examples: [
        x('Caminamos ____ el puerto.', 'hacia', 'Caminhamos em direção ao porto.', 'p', { wrong: ['durante', 'entre', 'sin'] }),
        x('El avión vuela ____ el norte.', 'hacia', 'O avião voa para o norte.', 'p', { wrong: ['durante', 'entre', 'contra'] }),
        x('Mira ____ la izquierda.', 'hacia', 'Olhe para a esquerda.', 'p', { wrong: ['sin', 'entre', 'durante'] }),
      ],
    }),
    s('hola', 'interjection', {
      definition: 'palabra para saludar a alguien al llegar',
      definitionPt: 'palavra para cumprimentar alguém ao chegar',
      translationPt: 'oi, olá', english: 'hello, hi', topics: ['communication'],
      antonym: ['adiós', 'tchau'],
      examples: [
        x('¡____, Rubén! ¿Qué tal?', 'Hola', 'Oi, Rubén! Tudo bem?', 'p', { wrong: ['Adiós', 'Gracias', 'Perdón'] }),
        x('—¡____! ¿Hablas español? —Un poco.', 'Hola', '— Oi! Você fala espanhol? — Um pouco.', 'p', { wrong: ['Adiós', 'Perdón', 'Gracias'] }),
        x('Entra y dice "____" a todos.', 'hola', 'Entra e diz "oi" para todo mundo.', 'p', { wrong: ['adiós', 'gracias', 'perdón'] }),
      ],
    }),
    s('adiós', 'interjection', {
      definition: 'palabra para despedirse',
      definitionPt: 'palavra para se despedir',
      translationPt: 'tchau, adeus', english: 'goodbye', topics: ['communication'],
      synonyms: { chao: 'tchau' }, antonym: ['hola', 'oi'],
      examples: [
        x('¡____, abuela! ¡Hasta el domingo!', 'Adiós', 'Tchau, vó! Até domingo!', 'p', { wrong: ['Hola', 'Gracias', 'Perdón'] }),
        x('Nos dice ____ desde la ventana.', 'adiós', 'Ele nos dá tchau da janela.', 'p', { wrong: ['hola', 'gracias', 'perdón'] }),
        x('Bueno, me voy. ¡____ a todos!', 'Adiós', 'Bom, vou indo. Tchau para todos!', 'p', { wrong: ['Hola', 'Perdón', 'Gracias'] }),
      ],
    }),
    s('fuera', 'adverb', {
      definition: 'en la parte exterior',
      definitionPt: 'na parte exterior',
      translationPt: 'fora', english: 'outside, out', topics: ['places'],
      synonyms: { afuera: 'lá fora' }, antonym: ['dentro', 'dentro'],
      examples: [
        x('Hace calor dentro y frío ____.', 'fuera', 'Faz calor dentro e frio fora.'),
        x('Hoy cenamos ____, en un restaurante.', 'fuera', 'Hoje jantamos fora, em um restaurante.'),
        x('Deja los zapatos ____ de la casa.', 'fuera', 'Deixe os sapatos fora da casa.'),
      ],
    }),
    s('bastante', 'adverb', {
      definition: 'en cantidad suficiente o más',
      definitionPt: 'em quantidade suficiente ou mais',
      translationPt: 'bastante', english: 'quite, enough', topics: ['descriptions'],
      examples: [
        x('El guaraní es ____ difícil.', 'bastante', 'O guarani é bastante difícil.'),
        x('Hoy no he dormido ____.', 'bastante', 'Hoje não dormi o bastante.'),
        x('La frontera está ____ lejos.', 'bastante', 'A fronteira fica bastante longe.'),
      ],
    }),
    s('tampoco', 'adverb', {
      definition: 'palabra para decir no a algo, igual que antes',
      definitionPt: 'palavra para dizer não a algo, igual a antes',
      translationPt: 'também não', english: 'neither, not either', topics: ['communication'],
      antonym: ['también', 'também'],
      examples: [
        x('Yo ____ entiendo el mapa.', 'tampoco', 'Eu também não entendo o mapa.'),
        x('—No tengo monedas. —Yo ____.', 'tampoco', '— Não tenho moedas. — Eu também não.'),
        x('Hoy no llueve y ayer ____.', 'tampoco', 'Hoje não chove e ontem também não.'),
      ],
    }),
    s('temprano', 'adverb', {
      definition: 'en las primeras horas del día, o antes de lo normal',
      definitionPt: 'nas primeiras horas do dia, ou antes do normal',
      translationPt: 'cedo', english: 'early', topics: ['time'],
      antonym: ['tarde', 'tarde'],
      examples: [
        x('Me levanto muy ____.', 'temprano', 'Eu me levanto muito cedo.'),
        x('Llegamos ____ y no había nadie.', 'temprano', 'Chegamos cedo e não havia ninguém.'),
        x('El autobús sale ____, a las cinco.', 'temprano', 'O ônibus sai cedo, às cinco.'),
      ],
    }),
    s('despacio', 'adverb', {
      definition: 'a poca velocidad',
      definitionPt: 'em pouca velocidade',
      translationPt: 'devagar', english: 'slowly', topics: ['actions'],
      synonyms: { lentamente: 'lentamente' }, antonym: ['rápido', 'rápido'],
      examples: [
        x('Más ____, por favor: no entiendo.', 'despacio', 'Mais devagar, por favor: não entendo.'),
        x('El abuelo camina ____.', 'despacio', 'O vovô anda devagar.'),
        x('Conduce ____, hay niebla.', 'despacio', 'Dirija devagar, tem neblina.'),
      ],
    }),
    s('extranjero', 'adjective', {
      definition: 'que es de otro país',
      definitionPt: 'que é de outro país',
      translationPt: 'estrangeiro', english: 'foreign', topics: ['people', 'places'],
      examples: [
        x('En mi clase hay dos alumnos ____.', 'extranjeros', 'Na minha turma há dois alunos estrangeiros.'),
        x('Colecciono monedas ____.', 'extranjeras', 'Coleciono moedas estrangeiras.'),
        x('Este vino ____ es muy caro.', 'extranjero', 'Este vinho estrangeiro é muito caro.'),
      ],
    }),
    s('antiguo', 'adjective', {
      definition: 'que existe desde hace mucho tiempo',
      definitionPt: 'que existe há muito tempo',
      translationPt: 'antigo', english: 'old, ancient', topics: ['descriptions'],
      antonym: ['moderno', 'moderno'],
      examples: [
        x('La estación ____ ahora es un museo.', 'antigua', 'A estação antiga agora é um museu.'),
        x('Mi vecino arregla coches ____.', 'antiguos', 'Meu vizinho conserta carros antigos.'),
        x('Es el árbol más ____ del parque.', 'antiguo', 'É a árvore mais antiga do parque.'),
      ],
    }),
    s('amable', 'adjective', {
      definition: 'que trata bien a los demás',
      definitionPt: 'que trata bem os demais',
      translationPt: 'gentil', english: 'kind', topics: ['people'],
      antonym: ['antipático', 'antipático'],
      examples: [
        x('El policía es muy ____ con los turistas.', 'amable', 'O policial é muito gentil com os turistas.'),
        x('¡Qué gente tan ____!', 'amable', 'Que gente gentil!'),
        x('Mis suegros son muy ____.', 'amables', 'Meus sogros são muito gentis.'),
      ],
    }),
    s('rápido', 'adjective', {
      definition: 'que va a mucha velocidad',
      definitionPt: 'que vai em grande velocidade',
      translationPt: 'rápido', english: 'fast', topics: ['descriptions', 'transport'],
      antonym: ['lento', 'lento'],
      examples: [
        x('Este tren es muy ____.', 'rápido', 'Este trem é muito rápido.'),
        x('Necesito una respuesta ____.', 'rápida', 'Preciso de uma resposta rápida.'),
        x('Los caballos más ____ corren hoy.', 'rápidos', 'Os cavalos mais rápidos correm hoje.'),
      ],
    }),
    s('lento', 'adjective', {
      definition: 'que va a poca velocidad',
      definitionPt: 'que vai em pouca velocidade',
      translationPt: 'lento', english: 'slow', topics: ['descriptions'],
      antonym: ['rápido', 'rápido'],
      examples: [
        x('El internet del hotel es muy ____.', 'lento', 'A internet do hotel é muito lenta.'),
        x('Las tortugas son ____.', 'lentas', 'As tartarugas são lentas.'),
        x('Bailamos una canción ____.', 'lenta', 'Dançamos uma música lenta.'),
      ],
    }),
    s('próximo', 'adjective', {
      definition: 'que viene después de este',
      definitionPt: 'que vem depois deste',
      translationPt: 'próximo', english: 'next', topics: ['time'],
      examples: [
        x('La ____ parada es la nuestra.', 'próxima', 'A próxima parada é a nossa.'),
        x('Nos vemos el ____ martes.', 'próximo', 'A gente se vê na próxima terça.'),
        x('Los ____ días van a ser calurosos.', 'próximos', 'Os próximos dias vão ser quentes.'),
      ],
    }),
    s('igual', 'adjective', {
      definition: 'que no tiene ninguna diferencia',
      definitionPt: 'que não tem nenhuma diferença',
      translationPt: 'igual', english: 'equal, the same', topics: ['descriptions'],
      antonym: ['diferente', 'diferente'],
      examples: [
        x('Tu mochila es ____ a la mía.', 'igual', 'Sua mochila é igual à minha.'),
        x('Los dos hermanos son ____.', 'iguales', 'Os dois irmãos são iguais.'),
        x('Todas las casas de esta calle son ____.', 'iguales', 'Todas as casas desta rua são iguais.'),
      ],
    }),
    s('diferente', 'adjective', {
      definition: 'que no es como otro',
      definitionPt: 'que não é como outro',
      translationPt: 'diferente', english: 'different', topics: ['descriptions'],
      synonyms: { distinto: 'diferente' }, antonym: ['igual', 'igual'],
      examples: [
        x('Este mate tiene un sabor ____.', 'diferente', 'Este mate tem um sabor diferente.'),
        x('Hablan dos idiomas muy ____.', 'diferentes', 'Falam dois idiomas muito diferentes.'),
        x('Hoy quiero hacer algo ____.', 'diferente', 'Hoje quero fazer algo diferente.'),
      ],
    }),
    s('frontera', 'noun', {
      definition: 'línea que separa dos países',
      definitionPt: 'linha que separa dois países',
      translationPt: 'fronteira', english: 'border', gender: 'f', topics: ['places'],
      examples: [
        x('Cruzamos la ____ a pie.', 'frontera', 'Atravessamos a fronteira a pé.'),
        x('Brasil tiene ____ con diez países.', 'fronteras', 'O Brasil tem fronteiras com dez países.'),
        x('En la ____ revisan los documentos.', 'frontera', 'Na fronteira conferem os documentos.'),
      ],
    }),
    s('idioma', 'noun', {
      definition: 'conjunto de palabras y reglas que habla un pueblo',
      definitionPt: 'conjunto de palavras e regras que um povo fala',
      translationPt: 'idioma, língua', english: 'language', gender: 'm', topics: ['communication'],
      synonyms: { lengua: 'língua' },
      examples: [
        x('Paraguay tiene dos ____ oficiales.', 'idiomas', 'O Paraguai tem dois idiomas oficiais.'),
        x('¿Qué ____ hablan tus vecinos?', 'idioma', 'Que idioma os seus vizinhos falam?'),
        x('El español es un ____ muy bonito.', 'idioma', 'O espanhol é um idioma muito bonito.'),
      ],
    }),
    s('pasaporte', 'noun', {
      definition: 'documento para viajar a otros países',
      definitionPt: 'documento para viajar a outros países',
      translationPt: 'passaporte', english: 'passport', gender: 'm', topics: ['transport'],
      examples: [
        x('Mi ____ tiene veinte sellos.', 'pasaporte', 'Meu passaporte tem vinte carimbos.'),
        x('Los ____, por favor.', 'pasaportes', 'Os passaportes, por favor.'),
        x('No encuentro el ____ en la mochila.', 'pasaporte', 'Não acho o passaporte na mochila.'),
      ],
    }),
    s('maleta', 'noun', {
      definition: 'caja con asa para llevar la ropa en un viaje',
      definitionPt: 'caixa com alça para levar a roupa em uma viagem',
      translationPt: 'mala', english: 'suitcase', gender: 'f', topics: ['transport'],
      examples: [
        x('Mi ____ pesa quince kilos.', 'maleta', 'Minha mala pesa quinze quilos.'),
        x('¿De quién son estas ____?', 'maletas', 'De quem são estas malas?'),
        x('Hago la ____ la noche antes.', 'maleta', 'Faço a mala na noite anterior.'),
      ],
    }),
    s('capital', 'noun', {
      definition: 'ciudad donde está el gobierno',
      definitionPt: 'cidade onde fica o governo',
      translationPt: 'capital', english: 'capital', gender: 'f', topics: ['places'],
      examples: [
        x('Asunción es la ____ de Paraguay.', 'capital', 'Assunção é a capital do Paraguai.'),
        x('¿Cuál es la ____ de Bolivia?', 'capital', 'Qual é a capital da Bolívia?'),
        x('Sabe de memoria las ____ de América.', 'capitales', 'Sabe de cor as capitais da América.'),
      ],
    }),
    s('palacio', 'noun', {
      definition: 'casa enorme de un rey o de un presidente',
      definitionPt: 'casa enorme de um rei ou de um presidente',
      translationPt: 'palácio', english: 'palace', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ se ilumina de noche.', 'palacio', 'O palácio se ilumina à noite.'),
        x('En Europa visité muchos ____.', 'palacios', 'Na Europa visitei muitos palácios.'),
        x('El presidente trabaja en ese ____.', 'palacio', 'O presidente trabalha nesse palácio.'),
      ],
    }),
    s('río', 'noun', {
      definition: 'agua que corre por la tierra hasta el mar',
      definitionPt: 'água que corre pela terra até o mar',
      translationPt: 'rio', english: 'river', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ separa los dos países.', 'río', 'O rio separa os dois países.'),
        x('En este ____ hay muchos peces.', 'río', 'Neste rio tem muitos peixes.'),
        x('Los ____ bajan llenos en verano.', 'ríos', 'Os rios descem cheios no verão.'),
      ],
    }),
    s('puente', 'noun', {
      definition: 'construcción para pasar por encima del agua',
      definitionPt: 'construção para passar por cima da água',
      translationPt: 'ponte', english: 'bridge', gender: 'm', topics: ['places', 'transport'],
      examples: [
        x('El ____ une las dos ciudades.', 'puente', 'A ponte une as duas cidades.'),
        x('Mi ciudad tiene siete ____.', 'puentes', 'Minha cidade tem sete pontes.'),
        x('Hay mucho tráfico en el ____.', 'puente', 'Tem muito trânsito na ponte.'),
      ],
    }),
    s('plaza', 'noun', {
      definition: 'espacio abierto en el centro de un pueblo, con bancos',
      definitionPt: 'espaço aberto no centro de uma cidadezinha, com bancos',
      translationPt: 'praça', english: 'square', gender: 'f', topics: ['places'],
      examples: [
        x('Los abuelos juegan al ajedrez en la ____.', 'plaza', 'Os avós jogam xadrez na praça.'),
        x('La ____ está llena de palomas.', 'plaza', 'A praça está cheia de pombos.'),
        x('Las ____ del centro tienen wifi gratis.', 'plazas', 'As praças do centro têm wi-fi grátis.'),
      ],
    }),
    s('edificio', 'noun', {
      definition: 'construcción alta con muchos pisos',
      definitionPt: 'construção alta com muitos andares',
      translationPt: 'prédio', english: 'building', gender: 'm', topics: ['places'],
      examples: [
        x('Vivo en ese ____ blanco.', 'edificio', 'Moro naquele prédio branco.'),
        x('El ____ más alto tiene cuarenta pisos.', 'edificio', 'O prédio mais alto tem quarenta andares.'),
        x('Los ____ nuevos tapan el río.', 'edificios', 'Os prédios novos tapam o rio.'),
      ],
    }),
    s('policía', 'noun', {
      definition: 'persona que cuida la seguridad en la calle',
      definitionPt: 'pessoa que cuida da segurança na rua',
      translationPt: 'policial', english: 'police officer', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ dirige el tráfico.', 'policía', 'O policial orienta o trânsito.'),
        x('Dos ____ entran en el banco.', 'policías', 'Dois policiais entram no banco.'),
        x('Pregunta al ____ de la esquina.', 'policía', 'Pergunte ao policial da esquina.'),
      ],
    }),
    s('autobús', 'noun', {
      definition: 'vehículo grande para muchos pasajeros',
      definitionPt: 'veículo grande para muitos passageiros',
      translationPt: 'ônibus', english: 'bus', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ llega a las siete y diez.', 'autobús', 'O ônibus chega às sete e dez.'),
        x('Los ____ de aquí tienen colores alegres.', 'autobuses', 'Os ônibus daqui têm cores alegres.'),
        x('Voy al trabajo en ____.', 'autobús', 'Vou para o trabalho de ônibus.'),
      ],
    }),
    s('parada', 'noun', {
      definition: 'lugar donde se espera el autobús',
      definitionPt: 'lugar onde se espera o ônibus',
      translationPt: 'ponto, parada', english: 'stop', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ está frente al cine.', 'parada', 'O ponto fica em frente ao cinema.'),
        x('Faltan tres ____ para el centro.', 'paradas', 'Faltam três paradas para o centro.'),
        x('Hay mucha gente en la ____.', 'parada', 'Tem muita gente no ponto.'),
      ],
    }),
    s('esquina', 'noun', {
      definition: 'punto donde se juntan dos calles',
      definitionPt: 'ponto onde duas ruas se encontram',
      translationPt: 'esquina', english: 'corner', gender: 'f', topics: ['places'],
      examples: [
        x('La farmacia está en la ____.', 'esquina', 'A farmácia fica na esquina.'),
        x('Gira a la derecha en la próxima ____.', 'esquina', 'Vire à direita na próxima esquina.'),
        x('En las ____ venden chipa caliente.', 'esquinas', 'Nas esquinas vendem chipa quente.'),
      ],
    }),
    s('moneda', 'noun', {
      definition: 'pieza redonda de metal que sirve para pagar',
      definitionPt: 'peça redonda de metal que serve para pagar',
      translationPt: 'moeda', english: 'coin; currency', gender: 'f', topics: ['money'],
      examples: [
        x('Tengo una ____ de cada país.', 'moneda', 'Tenho uma moeda de cada país.'),
        x('El niño guarda sus ____ en un bote.', 'monedas', 'O menino guarda as moedas em um pote.'),
        x('La ____ de Paraguay es el guaraní.', 'moneda', 'A moeda do Paraguai é o guarani.'),
      ],
    }),
    s('precio', 'noun', {
      definition: 'dinero que cuesta algo',
      definitionPt: 'dinheiro que algo custa',
      translationPt: 'preço', english: 'price', gender: 'm', topics: ['money'],
      examples: [
        x('El ____ incluye el desayuno.', 'precio', 'O preço inclui o café da manhã.'),
        x('Los ____ de este mercado son buenos.', 'precios', 'Os preços deste mercado são bons.'),
        x('¿Cuál es el ____ de la entrada?', 'precio', 'Qual é o preço do ingresso?'),
      ],
    }),
    s('apellido', 'noun', {
      definition: 'nombre de la familia, que va después del nombre propio',
      definitionPt: 'nome da família, que vem depois do nome próprio',
      translationPt: 'sobrenome', english: 'last name', gender: 'm', topics: ['people'],
      examples: [
        x('¿Cómo se escribe su ____?', 'apellido', 'Como se escreve o seu sobrenome?'),
        x('Mi primer ____ es Benítez.', 'apellido', 'Meu primeiro sobrenome é Benítez.'),
        x('En español usamos dos ____.', 'apellidos', 'Em espanhol usamos dois sobrenomes.'),
      ],
    }),
    s('mapa', 'noun', {
      definition: 'dibujo que muestra países, calles o caminos',
      definitionPt: 'desenho que mostra países, ruas ou caminhos',
      translationPt: 'mapa', english: 'map', gender: 'm', topics: ['places', 'transport'],
      examples: [
        x('Busco la calle en el ____.', 'mapa', 'Procuro a rua no mapa.'),
        x('Mi abuelo colecciona ____ antiguos.', 'mapas', 'Meu avô coleciona mapas antigos.'),
        x('¿Tiene un ____ de la ciudad?', 'mapa', 'O senhor tem um mapa da cidade?'),
      ],
    }),
  ],
}
