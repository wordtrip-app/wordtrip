import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 18: Torres del Paine. The great hike: effort, camp, the body in motion and planning the
// route.

const s = spanishSense('A2')

export const phase18: Phase = {
  id: 'es:a2:06',
  number: 18,
  cefr: 'A2',
  city: 'Torres del Paine',
  region: 'Chile',
  arrival: 'Três torres de granito furam as nuvens, e a trilha até elas sobe sem pena. No Chile o motorhome fica no estacionamento: hoje é mochila nas costas, mapa na mão e um passo de cada vez.',
  senses: [
    s('practicar', 'verb', {
      definition: 'hacer algo muchas veces para hacerlo mejor',
      definitionPt: 'fazer algo muitas vezes para fazer melhor',
      translationPt: 'praticar, treinar', english: 'to practice', topics: ['sports', 'hobbies'],
      examples: [
        x('Yo ____ español con los otros viajeros.', 'practico', 'Eu pratico espanhol com os outros viajantes.'),
        x('Mis hijas ____ escalada.', 'practican', 'Minhas filhas praticam escalada.'),
        x('Ayer ____ dos horas con la guitarra.', 'practiqué', 'Ontem pratiquei duas horas no violão.', 'pp'),
      ],
    }),
    s('entrenar', 'verb', {
      definition: 'preparar el cuerpo para un deporte',
      definitionPt: 'preparar o corpo para um esporte',
      translationPt: 'treinar', english: 'to train', topics: ['sports'],
      examples: [
        x('Sergio ____ para el maratón.', 'entrena', 'O Sergio treina para a maratona.'),
        x('Yo ____ seis meses para esta caminata.', 'entrené', 'Eu treinei seis meses para esta caminhada.', 'pp'),
        x('Las chicas ____ bajo la lluvia.', 'entrenan', 'As garotas treinam na chuva.'),
      ],
    }),
    s('empujar', 'verb', {
      definition: 'mover algo con las manos hacia adelante',
      definitionPt: 'mover algo com as mãos para a frente',
      translationPt: 'empurrar', english: 'to push', topics: ['actions'],
      antonym: ['tirar', 'puxar'],
      examples: [
        x('Todos ____ el coche.', 'empujamos', 'Todos nós empurramos o carro.'),
        x('Un hombre me ____ en la cola.', 'empujó', 'Um homem me empurrou na fila.', 'pp'),
        x('Para entrar, ____ la puerta.', 'empuja', 'Para entrar, empurre a porta.', 'i'),
      ],
      note: 'Nas portas: Empuje (empurre) e Tire (puxe).',
    }),
    s('cargar', 'verb', {
      definition: 'llevar algo pesado; también, dar energía a un teléfono',
      definitionPt: 'levar algo pesado; também, dar energia a um telefone',
      translationPt: 'carregar', english: 'to carry; to charge', topics: ['actions', 'transport'],
      examples: [
        x('Los burros ____ la leña.', 'cargan', 'Os burros carregam a lenha.'),
        x('Yo ____ su mochila hasta el refugio.', 'cargué', 'Eu carreguei a mochila dela até o refúgio.', 'pp'),
        x('¿Dónde puedo ____ el móvil?', 'cargar', 'Onde posso carregar o celular?', 'inf'),
      ],
    }),
    s('señalar', 'verb', {
      definition: 'mostrar algo con el dedo',
      definitionPt: 'mostrar algo com o dedo',
      translationPt: 'apontar, indicar', english: 'to point out', topics: ['communication'],
      synonyms: { indicar: 'indicar' },
      examples: [
        x('El guía ____ la torre más alta.', 'señala', 'O guia aponta a torre mais alta.'),
        x('Una flecha ____ el camino.', 'señalaba', 'Uma seta indicava o caminho.', 'im'),
        x('Yo ____ nuestro refugio en el mapa.', 'señalo', 'Eu aponto o nosso refúgio no mapa.'),
      ],
    }),
    s('recorrer', 'verb', {
      definition: 'ir por todo un lugar, de un lado a otro',
      definitionPt: 'ir por um lugar todo, de um lado a outro',
      translationPt: 'percorrer', english: 'to travel through', topics: ['transport', 'places'],
      examples: [
        x('____ el parque en cinco días.', 'Recorrimos', 'Percorremos o parque em cinco dias.', 'pp'),
        x('El autobús ____ toda la isla.', 'recorre', 'O ônibus percorre a ilha toda.'),
        x('Yo quiero ____ Chile de norte a sur.', 'recorrer', 'Eu quero percorrer o Chile de norte a sul.', 'inf'),
      ],
    }),
    s('montar', 'verb', {
      definition: 'poner las partes de algo juntas; también, ir a caballo o en bicicleta',
      definitionPt: 'juntar as partes de algo; também, andar a cavalo ou de bicicleta',
      translationPt: 'montar; andar (a cavalo)', english: 'to set up; to ride', topics: ['actions', 'hobbies'],
      antonym: ['desmontar', 'desmontar'],
      examples: [
        x('Nosotros ____ la tienda antes de la lluvia.', 'montamos', 'Nós montamos a barraca antes da chuva.'),
        x('Mi hermana ____ a caballo muy bien.', 'monta', 'Minha irmã anda muito bem a cavalo.'),
        x('Yo ____ ese armario en dos horas.', 'monté', 'Eu montei esse armário em duas horas.', 'pp'),
      ],
    }),
    s('equivocarse', 'verb', {
      definition: 'hacer o decir algo que no es correcto',
      definitionPt: 'fazer ou dizer algo que não é correto',
      translationPt: 'errar, enganar-se', english: 'to make a mistake', topics: ['actions'],
      examples: [
        x('Perdón, me ____ de sendero.', 'equivoqué', 'Desculpe, errei a trilha.', 'pp'),
        x('Todos nos ____ alguna vez.', 'equivocamos', 'Todos nós erramos alguma vez.'),
        x('Tú nunca te ____, ¿verdad?', 'equivocas', 'Você nunca erra, não é?'),
      ],
      note: 'É o "errar" de todo dia. Errar o número: me equivoqué de número.',
    }),
    s('relajarse', 'verb', {
      definition: 'estar tranquilo y descansar',
      definitionPt: 'ficar tranquilo e descansar',
      translationPt: 'relaxar', english: 'to relax', topics: ['feelings', 'health'],
      examples: [
        x('Los caminantes se ____ junto al fuego.', 'relajan', 'Os caminhantes relaxam perto do fogo.'),
        x('Yo me ____ con un té caliente.', 'relajo', 'Eu relaxo com um chá quente.'),
        x('En el lago por fin me ____.', 'relajé', 'No lago finalmente relaxei.', 'pp'),
      ],
    }),
    s('planear', 'verb', {
      definition: 'pensar antes cómo vamos a hacer algo',
      definitionPt: 'pensar antes como vamos fazer algo',
      translationPt: 'planejar', english: 'to plan', topics: ['time', 'actions'],
      synonyms: { planificar: 'planejar' },
      examples: [
        x('Yo ____ cada etapa la noche anterior.', 'planeo', 'Eu planejo cada etapa na noite anterior.'),
        x('Mis amigos ____ este viaje durante años.', 'planearon', 'Meus amigos planejaram esta viagem durante anos.', 'pp'),
        x('¿Qué ____ hacer mañana?', 'planeas', 'O que você planeja fazer amanhã?'),
      ],
    }),
    s('cubrir', 'verb', {
      definition: 'poner algo encima de otra cosa',
      definitionPt: 'pôr algo em cima de outra coisa',
      translationPt: 'cobrir', english: 'to cover', topics: ['actions', 'home'],
      synonyms: { tapar: 'tampar' },
      examples: [
        x('La nieve ____ el sendero.', 'cubre', 'A neve cobre a trilha.'),
        x('Las nubes ____ las torres.', 'cubrían', 'As nuvens cobriam as torres.', 'im'),
        x('Yo ____ la leña con un plástico.', 'cubro', 'Eu cubro a lenha com um plástico.'),
      ],
      note: 'O particípio é cubierto: el cielo está cubierto (céu encoberto).',
    }),
    s('organizar', 'verb', {
      definition: 'preparar algo y poner cada cosa en su lugar',
      definitionPt: 'preparar algo e pôr cada coisa no seu lugar',
      translationPt: 'organizar', english: 'to organize', topics: ['work', 'actions'],
      examples: [
        x('El club ____ una caminata cada mes.', 'organiza', 'O clube organiza uma caminhada todo mês.'),
        x('Yo ____ la comida en bolsas.', 'organicé', 'Eu organizei a comida em sacolas.', 'pp'),
        x('¿Quiénes ____ la excursión?', 'organizan', 'Quem organiza a excursão?'),
      ],
    }),
    s('lanzar', 'verb', {
      definition: 'mandar algo por el aire con fuerza',
      definitionPt: 'mandar algo pelo ar com força',
      translationPt: 'lançar, jogar', english: 'to throw, to launch', topics: ['sports', 'actions'],
      synonyms: { tirar: 'jogar' },
      examples: [
        x('Me ____ una manzana desde lejos.', 'lanzó', 'Ele me jogou uma maçã de longe.', 'pp'),
        x('Los niños ____ bolas de nieve.', 'lanzan', 'As crianças jogam bolas de neve.'),
        x('La jugadora ____ la pelota con fuerza.', 'lanza', 'A jogadora lança a bola com força.'),
      ],
    }),
    s('sostener', 'verb', {
      definition: 'tener algo para que no caiga',
      definitionPt: 'segurar algo para que não caia',
      translationPt: 'segurar, sustentar', english: 'to hold', topics: ['actions'],
      examples: [
        x('Yo ____ la cuerda y tú subes.', 'sostengo', 'Eu seguro a corda e você sobe.'),
        x('Cuatro palos ____ el techo.', 'sostienen', 'Quatro paus sustentam o teto.'),
        x('El guía ____ la escalera.', 'sostuvo', 'O guia segurou a escada.', 'pp'),
      ],
    }),
    s('evitar', 'verb', {
      definition: 'hacer que algo malo no pase',
      definitionPt: 'fazer com que algo ruim não aconteça',
      translationPt: 'evitar', english: 'to avoid', topics: ['health', 'actions'],
      examples: [
        x('Yo ____ caminar de noche.', 'evito', 'Eu evito caminhar à noite.'),
        x('Los puentes ____ accidentes.', 'evitan', 'As pontes evitam acidentes.'),
        x('Salimos temprano para ____ el viento.', 'evitar', 'Saímos cedo para evitar o vento.', 'inf'),
      ],
    }),
    s('directamente', 'adverb', {
      definition: 'sin parar en otro lugar ni pasar por otra persona',
      definitionPt: 'sem parar em outro lugar nem passar por outra pessoa',
      translationPt: 'diretamente, direto', english: 'directly', topics: ['transport', 'communication'],
      examples: [
        x('Fuimos ____ al campamento.', 'directamente', 'Fomos direto para o acampamento.', 'pp'),
        x('Habla ____ con el guardaparque.', 'directamente', 'Fale diretamente com o guarda do parque.', 'i'),
        x('El sendero va ____ al lago.', 'directamente', 'A trilha vai direto para o lago.'),
      ],
    }),
    s('perfectamente', 'adverb', {
      definition: 'muy bien, sin ningún error',
      definitionPt: 'muito bem, sem nenhum erro',
      translationPt: 'perfeitamente', english: 'perfectly', topics: ['descriptions'],
      examples: [
        x('Te entiendo ____.', 'perfectamente', 'Entendo você perfeitamente.'),
        x('Desde aquí se ven ____ las tres torres.', 'perfectamente', 'Daqui dá para ver perfeitamente as três torres.'),
        x('Mis botas funcionan ____ en el barro.', 'perfectamente', 'Minhas botas funcionam perfeitamente no barro.'),
      ],
    }),
    s('simplemente', 'adverb', {
      definition: 'nada más que eso, sin complicaciones',
      definitionPt: 'nada mais que isso, sem complicações',
      translationPt: 'simplesmente', english: 'simply', topics: ['communication'],
      examples: [
        x('Hoy ____ quiero dormir.', 'simplemente', 'Hoje eu simplesmente quero dormir.'),
        x('Es ____ el parque más bonito de Chile.', 'simplemente', 'É simplesmente o parque mais bonito do Chile.'),
        x('____ sigue las marcas rojas.', 'Simplemente', 'Simplesmente siga as marcas vermelhas.', 'i'),
      ],
    }),
    s('salvo', 'preposition', {
      definition: 'todos menos',
      definitionPt: 'todos menos',
      translationPt: 'salvo, exceto', english: 'except', topics: ['descriptions'],
      synonyms: { excepto: 'exceto' },
      examples: [
        x('Todos llegaron, ____ Matías.', 'salvo', 'Todos chegaram, exceto o Matías.', 'pp', { wrong: ['hacia', 'sin', 'durante'] }),
        x('El refugio abre siempre, ____ en julio.', 'salvo', 'O refúgio abre sempre, exceto em julho.', 'p', { wrong: ['desde', 'hasta', 'según'] }),
        x('Llevo de todo, ____ paraguas.', 'salvo', 'Levo de tudo, menos guarda-chuva.', 'p', { wrong: ['según', 'contra', 'durante'] }),
      ],
      note: 'Salvo que = a não ser que. Sano y salvo = são e salvo.',
    }),
    s('capaz', 'adjective', {
      definition: 'que puede hacer algo',
      definitionPt: 'que pode fazer algo',
      translationPt: 'capaz', english: 'capable', topics: ['people'],
      examples: [
        x('¿Eres ____ de subir sin parar?', 'capaz', 'Você é capaz de subir sem parar?'),
        x('No fui ____ de decir que no.', 'capaz', 'Não fui capaz de dizer que não.', 'pp'),
        x('Son guías muy ____.', 'capaces', 'São guias muito capazes.'),
      ],
      note: 'Na Argentina, no Uruguai e no Chile, capaz (que) também é "talvez": capaz llueve.',
    }),
    s('físico', 'adjective', {
      definition: 'que es del cuerpo',
      definitionPt: 'que é do corpo',
      translationPt: 'físico', english: 'physical', topics: ['health', 'sports'],
      antonym: ['mental', 'mental'],
      examples: [
        x('Es un trabajo muy ____.', 'físico', 'É um trabalho muito físico.'),
        x('La preparación ____ es importante.', 'física', 'A preparação física é importante.'),
        x('Los límites ____ están en la mente.', 'físicos', 'Os limites físicos estão na mente.'),
      ],
    }),
    s('impresionante', 'adjective', {
      definition: 'que nos deja con la boca abierta',
      definitionPt: 'que nos deixa de boca aberta',
      translationPt: 'impressionante', english: 'impressive', topics: ['descriptions'],
      examples: [
        x('La vista es ____.', 'impresionante', 'A vista é impressionante.'),
        x('Subió en un tiempo ____.', 'impresionante', 'Subiu em um tempo impressionante.', 'pp'),
        x('Hay glaciares ____ en el parque.', 'impresionantes', 'Tem geleiras impressionantes no parque.'),
      ],
    }),
    s('útil', 'adjective', {
      definition: 'que sirve para algo',
      definitionPt: 'que serve para algo',
      translationPt: 'útil', english: 'useful', topics: ['descriptions'],
      antonym: ['inútil', 'inútil'],
      examples: [
        x('Un cuchillo pequeño es muy ____.', 'útil', 'Uma faca pequena é muito útil.'),
        x('Me diste consejos muy ____.', 'útiles', 'Você me deu conselhos muito úteis.', 'pp'),
        x('La linterna fue más ____ que el mapa.', 'útil', 'A lanterna foi mais útil que o mapa.', 'pp'),
      ],
    }),
    s('firme', 'adjective', {
      definition: 'que no se mueve ni cambia',
      definitionPt: 'que não se mexe nem muda',
      translationPt: 'firme', english: 'firm, steady', topics: ['descriptions'],
      examples: [
        x('Pon el pie en una piedra ____.', 'firme', 'Ponha o pé em uma pedra firme.', 'i'),
        x('Camina con pasos ____.', 'firmes', 'Caminha com passos firmes.'),
        x('Mi decisión es ____.', 'firme', 'Minha decisão é firme.'),
      ],
    }),
    s('preparado', 'adjective', {
      definition: 'que ya tiene todo lo necesario',
      definitionPt: 'que já tem tudo o que é necessário',
      translationPt: 'preparado, pronto', english: 'prepared, ready', topics: ['descriptions'],
      synonyms: { listo: 'pronto' },
      examples: [
        x('¿Están ____ para la subida?', 'preparados', 'Estão preparados para a subida?'),
        x('La cena está ____.', 'preparada', 'O jantar está pronto.'),
        x('No estaba ____ para tanto frío.', 'preparado', 'Eu não estava preparado para tanto frio.', 'im'),
      ],
    }),
    s('sencillo', 'adjective', {
      definition: 'que no es difícil ni tiene adornos',
      definitionPt: 'que não é difícil nem tem enfeites',
      translationPt: 'simples', english: 'simple', topics: ['descriptions'],
      synonyms: { simple: 'simples' }, antonym: ['complicado', 'complicado'],
      examples: [
        x('Es un sendero ____ para empezar.', 'sencillo', 'É uma trilha simples para começar.'),
        x('Cocinamos cosas ____.', 'sencillas', 'Cozinhamos coisas simples.'),
        x('Mi abuelo era un hombre ____.', 'sencillo', 'Meu avô era um homem simples.', 'im'),
      ],
    }),
    s('complicado', 'adjective', {
      definition: 'difícil, con muchas partes',
      definitionPt: 'difícil, com muitas partes',
      translationPt: 'complicado', english: 'complicated', topics: ['descriptions'],
      synonyms: { difícil: 'difícil' }, antonym: ['sencillo', 'simples'],
      examples: [
        x('Cruzar el río es ____.', 'complicado', 'Atravessar o rio é complicado.'),
        x('Es una historia muy ____.', 'complicada', 'É uma história muito complicada.'),
        x('Los mapas viejos son ____.', 'complicados', 'Os mapas velhos são complicados.'),
      ],
    }),
    s('entero', 'adjective', {
      definition: 'con todas sus partes, de principio a fin',
      definitionPt: 'com todas as suas partes, do começo ao fim',
      translationPt: 'inteiro', english: 'whole', topics: ['descriptions'],
      examples: [
        x('Caminamos el día ____.', 'entero', 'Caminhamos o dia inteiro.'),
        x('Me comí una pizza ____.', 'entera', 'Comi uma pizza inteira.', 'pp'),
        x('Pasamos noches ____ mirando el cielo.', 'enteras', 'Passamos noites inteiras olhando o céu.'),
      ],
    }),
    s('ligero', 'adjective', {
      definition: 'que pesa poco',
      definitionPt: 'que pesa pouco',
      translationPt: 'leve', english: 'light', topics: ['descriptions'],
      synonyms: { liviano: 'leve' }, antonym: ['pesado', 'pesado'],
      examples: [
        x('Mi tienda es muy ____.', 'ligera', 'Minha barraca é muito leve.'),
        x('Por la noche comemos algo ____.', 'ligero', 'À noite comemos algo leve.'),
        x('Llevo zapatos ____ para correr.', 'ligeros', 'Uso sapatos leves para correr.'),
      ],
      note: 'Falso amigo: ligeiro (rápido) é rápido. Na América do Sul se diz muito liviano.',
    }),
    s('mochila', 'noun', {
      definition: 'bolsa que se lleva en la espalda',
      definitionPt: 'bolsa que se leva nas costas',
      translationPt: 'mochila', english: 'backpack', gender: 'f', topics: ['transport', 'hobbies'],
      examples: [
        x('Mi ____ pesa doce kilos.', 'mochila', 'Minha mochila pesa doze quilos.'),
        x('Dejamos las ____ en el refugio.', 'mochilas', 'Deixamos as mochilas no refúgio.'),
        x('Lleva la guitarra y una ____ pequeña.', 'mochila', 'Leva o violão e uma mochila pequena.'),
      ],
    }),
    s('campamento', 'noun', {
      definition: 'lugar con tiendas para dormir en la naturaleza',
      definitionPt: 'lugar com barracas para dormir na natureza',
      translationPt: 'acampamento', english: 'camp', gender: 'm', topics: ['hobbies', 'places'],
      examples: [
        x('El ____ está junto al lago.', 'campamento', 'O acampamento fica ao lado do lago.'),
        x('Hay tres ____ en la ruta.', 'campamentos', 'Tem três acampamentos no caminho.'),
        x('En el ____ cantamos hasta tarde.', 'campamento', 'No acampamento cantamos até tarde.'),
      ],
    }),
    s('sendero', 'noun', {
      definition: 'camino estrecho para ir a pie',
      definitionPt: 'caminho estreito para ir a pé',
      translationPt: 'trilha', english: 'trail, path', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x('El ____ cruza un bosque quemado.', 'sendero', 'A trilha atravessa uma floresta queimada.'),
        x('Los ____ están bien marcados.', 'senderos', 'As trilhas estão bem marcadas.'),
        x('No salgas del ____.', 'sendero', 'Não saia da trilha.'),
      ],
      note: 'Fazer trilha é hacer senderismo (Espanha) ou hacer trekking (América do Sul).',
    }),
    s('cuerda', 'noun', {
      definition: 'hilo grueso y fuerte para atar o subir',
      definitionPt: 'fio grosso e forte para amarrar ou subir',
      translationPt: 'corda', english: 'rope', gender: 'f', topics: ['sports', 'hobbies'],
      examples: [
        x('Baja con una ____.', 'cuerda', 'Desce com uma corda.'),
        x('La guitarra tiene seis ____.', 'cuerdas', 'O violão tem seis cordas.'),
        x('La ____ se rompió de repente.', 'cuerda', 'A corda arrebentou de repente.', 'pp'),
      ],
    }),
    s('lago', 'noun', {
      definition: 'agua dulce rodeada de tierra',
      definitionPt: 'água doce cercada de terra',
      translationPt: 'lago', english: 'lake', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ tiene un color increíble.', 'lago', 'O lago tem uma cor incrível.'),
        x('Los ____ del sur son muy fríos.', 'lagos', 'Os lagos do sul são muito frios.'),
        x('Navegamos por el ____ en silencio.', 'lago', 'Navegamos pelo lago em silêncio.'),
      ],
    }),
    s('valle', 'noun', {
      definition: 'tierra baja entre dos montañas',
      definitionPt: 'terra baixa entre duas montanhas',
      translationPt: 'vale', english: 'valley', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ está lleno de flores.', 'valle', 'O vale está cheio de flores.'),
        x('Un río cruza el ____.', 'valle', 'Um rio cruza o vale.'),
        x('Los ____ del norte dan buen vino.', 'valles', 'Os vales do norte dão bom vinho.'),
      ],
    }),
    s('bosque', 'noun', {
      definition: 'lugar con muchos árboles',
      definitionPt: 'lugar com muitas árvores',
      translationPt: 'bosque, floresta', english: 'forest, woods', gender: 'm', topics: ['nature'],
      examples: [
        x('Caperucita cruza el ____ sola.', 'bosque', 'Chapeuzinho atravessa a floresta sozinha.'),
        x('Los ____ nos dan aire limpio.', 'bosques', 'As florestas nos dão ar limpo.'),
        x('Nos perdimos en el ____.', 'bosque', 'Nós nos perdemos na floresta.', 'pp'),
      ],
      note: 'É a palavra para "floresta" em geral, não só um bosquinho.',
    }),
    s('roca', 'noun', {
      definition: 'piedra muy grande',
      definitionPt: 'pedra muito grande',
      translationPt: 'rocha', english: 'rock', gender: 'f', topics: ['nature'],
      examples: [
        x('Un cóndor descansa en la ____.', 'roca', 'Um condor descansa na rocha.'),
        x('Las ____ están mojadas y resbalan.', 'rocas', 'As rochas estão molhadas e escorregam.'),
        x('La torre es de ____ gris.', 'roca', 'A torre é de rocha cinza.'),
      ],
    }),
    s('ruta', 'noun', {
      definition: 'camino que seguimos en un viaje',
      definitionPt: 'caminho que seguimos em uma viagem',
      translationPt: 'rota, trajeto', english: 'route', gender: 'f', topics: ['transport', 'places'],
      examples: [
        x('Esta ____ tiene forma de W.', 'ruta', 'Esta rota tem a forma de um W.'),
        x('Estudio la ____ en el mapa.', 'ruta', 'Estudo a rota no mapa.'),
        x('Hay ____ para todas las edades.', 'rutas', 'Tem rotas para todas as idades.'),
      ],
      note: 'Na Argentina e no Uruguai, ruta também é a estrada.',
    }),
    s('paso', 'noun', {
      definition: 'movimiento del pie al caminar',
      definitionPt: 'movimento do pé ao andar',
      translationPt: 'passo', english: 'step', gender: 'm', topics: ['actions'],
      examples: [
        x('Un ____ más y llegamos.', 'paso', 'Mais um passo e chegamos.'),
        x('Doy diez mil ____ al día.', 'pasos', 'Dou dez mil passos por dia.'),
        x('El primer ____ es el más difícil.', 'paso', 'O primeiro passo é o mais difícil.'),
      ],
    }),
    s('fuerza', 'noun', {
      definition: 'lo que usamos para levantar algo pesado',
      definitionPt: 'o que usamos para levantar algo pesado',
      translationPt: 'força', english: 'strength', gender: 'f', topics: ['health', 'sports'],
      examples: [
        x('No tengo ____ en las piernas.', 'fuerza', 'Não tenho força nas pernas.'),
        x('Tira de la cuerda con ____.', 'fuerza', 'Puxe a corda com força.', 'i'),
        x('Saqué ____ de donde no había.', 'fuerzas', 'Tirei forças de onde não havia.', 'pp'),
      ],
    }),
    s('energía', 'noun', {
      definition: 'lo que necesitamos para movernos o para encender la luz',
      definitionPt: 'o que precisamos para nos mover ou para acender a luz',
      translationPt: 'energia', english: 'energy', gender: 'f', topics: ['health'],
      examples: [
        x('El chocolate me da ____.', 'energía', 'O chocolate me dá energia.'),
        x('El refugio usa ____ del sol.', 'energía', 'O refúgio usa energia do sol.'),
        x('Llegué sin ____ al final.', 'energías', 'Cheguei sem energias ao final.', 'pp'),
      ],
    }),
    s('esfuerzo', 'noun', {
      definition: 'trabajo grande del cuerpo o de la mente',
      definitionPt: 'trabalho grande do corpo ou da mente',
      translationPt: 'esforço', english: 'effort', gender: 'm', topics: ['sports', 'work'],
      examples: [
        x('Subir fue un gran ____.', 'esfuerzo', 'Subir foi um grande esforço.', 'pp'),
        x('Todos mis ____ valieron la pena.', 'esfuerzos', 'Todos os meus esforços valeram a pena.', 'pp'),
        x('Un ____ más, ya casi estamos.', 'esfuerzo', 'Mais um esforço, já estamos quase lá.'),
      ],
    }),
    s('rodilla', 'noun', {
      definition: 'parte del medio de la pierna, que se dobla',
      definitionPt: 'parte do meio da perna, que se dobra',
      translationPt: 'joelho', english: 'knee', gender: 'f', topics: ['health'],
      examples: [
        x('Me duele la ____ al bajar.', 'rodilla', 'Meu joelho dói na descida.'),
        x('Pidió la mano de su novia de ____.', 'rodillas', 'Pediu a namorada em casamento de joelhos.', 'pp'),
        x('El niño se lastimó la ____.', 'rodilla', 'O menino machucou o joelho.', 'pp'),
      ],
    }),
    s('hombro', 'noun', {
      definition: 'parte del cuerpo entre el cuello y el brazo',
      definitionPt: 'parte do corpo entre o pescoço e o braço',
      translationPt: 'ombro', english: 'shoulder', gender: 'm', topics: ['health'],
      examples: [
        x('La mochila me lastima el ____.', 'hombro', 'A mochila machuca o meu ombro.'),
        x('Lleva al niño en los ____.', 'hombros', 'Leva o menino nos ombros.'),
        x('Puso la mano en mi ____.', 'hombro', 'Pôs a mão no meu ombro.', 'pp'),
      ],
    }),
    s('cuello', 'noun', {
      definition: 'parte del cuerpo que une la cabeza y los hombros',
      definitionPt: 'parte do corpo que une a cabeça e os ombros',
      translationPt: 'pescoço; gola', english: 'neck; collar', gender: 'm', topics: ['health'],
      examples: [
        x('Lleva una bufanda en el ____.', 'cuello', 'Usa um cachecol no pescoço.'),
        x('Las jirafas tienen el ____ muy largo.', 'cuello', 'As girafas têm o pescoço muito comprido.'),
        x('Los ____ de estas camisas son duros.', 'cuellos', 'As golas destas camisas são duras.'),
      ],
    }),
    s('descanso', 'noun', {
      definition: 'tiempo sin trabajar ni caminar',
      definitionPt: 'tempo sem trabalhar nem andar',
      translationPt: 'descanso, pausa', english: 'rest, break', gender: 'm', topics: ['health', 'time'],
      synonyms: { pausa: 'pausa' },
      examples: [
        x('Hacemos un ____ cada hora.', 'descanso', 'Fazemos uma pausa a cada hora.'),
        x('Necesito unos días de ____.', 'descanso', 'Preciso de uns dias de descanso.'),
        x('Los ____ son de diez minutos.', 'descansos', 'As pausas são de dez minutos.'),
      ],
    }),
    s('ejercicio', 'noun', {
      definition: 'movimiento que hacemos por la salud; también, tarea de clase',
      definitionPt: 'movimento que fazemos pela saúde; também, tarefa de aula',
      translationPt: 'exercício', english: 'exercise', gender: 'm', topics: ['sports', 'health'],
      examples: [
        x('Hago ____ tres veces por semana.', 'ejercicio', 'Faço exercício três vezes por semana.'),
        x('Hay seis ____ en esta página.', 'ejercicios', 'Tem seis exercícios nesta página.'),
        x('Caminar es el mejor ____.', 'ejercicio', 'Caminhar é o melhor exercício.'),
      ],
    }),
    s('sombra', 'noun', {
      definition: 'lugar donde no llega el sol',
      definitionPt: 'lugar onde o sol não chega',
      translationPt: 'sombra', english: 'shade, shadow', gender: 'f', topics: ['nature'],
      examples: [
        x('Descansamos a la ____ de un árbol.', 'sombra', 'Descansamos à sombra de uma árvore.'),
        x('Mi ____ es muy larga por la tarde.', 'sombra', 'Minha sombra é muito comprida à tarde.'),
        x('Las ____ de la noche me asustan.', 'sombras', 'As sombras da noite me assustam.'),
      ],
    }),
    s('meta', 'noun', {
      definition: 'punto donde termina una carrera; también, lo que queremos lograr',
      definitionPt: 'ponto onde termina uma corrida; também, o que queremos conseguir',
      translationPt: 'linha de chegada; meta', english: 'finish line; goal', gender: 'f', topics: ['sports'],
      synonyms: { objetivo: 'objetivo' },
      examples: [
        x('Cruzó la ____ en primer lugar.', 'meta', 'Cruzou a linha de chegada em primeiro lugar.', 'pp'),
        x('Mi ____ es llegar a España.', 'meta', 'Minha meta é chegar à Espanha.'),
        x('Escribe tus ____ en un papel.', 'metas', 'Escreva as suas metas em um papel.', 'i'),
      ],
    }),
    s('carrera', 'noun', {
      definition: 'competición para ver quién es más rápido; también, estudios en la universidad',
      definitionPt: 'competição para ver quem é mais rápido; também, estudos na universidade',
      translationPt: 'corrida; curso superior; carreira', english: 'race; career', gender: 'f', topics: ['sports', 'work'],
      examples: [
        x('Gané la ____ de los cien metros.', 'carrera', 'Ganhei a corrida dos cem metros.', 'pp'),
        x('¿Qué ____ estudia tu hija?', 'carrera', 'Que curso a sua filha faz?'),
        x('Mañana hay ____ de caballos.', 'carreras', 'Amanhã tem corridas de cavalos.'),
      ],
    }),
  ],
}
