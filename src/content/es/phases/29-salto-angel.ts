import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { saltoAngelTalk } from '../phrases/b1-salto-angel.ts'

// City 29: Salto Ángel. By helicopter and canoe to the highest waterfall in the world: adventure,
// danger and jungle animals.

const s = spanishSense('B1')

export const phase29: Phase = {
  id: 'es:b1:05',
  number: 29,
  cefr: 'B1',
  city: 'Salto Ángel',
  region: 'Venezuela',
  arrival: 'O motorhome fica na última cidade com estrada; dali em diante, só avião pequeno e canoa. A água cai de quase um quilômetro de altura e vira névoa antes de tocar o chão. Na selva, cada barulho tem um nome.',
  senses: [
    s('selva', 'noun', {
      definition: 'bosque muy grande, caliente y húmedo',
      definitionPt: 'floresta muito grande, quente e úmida',
      translationPt: 'selva', english: 'jungle', gender: 'f', topics: ['nature'],
      examples: [
        x('Dormimos una noche en la ____.', 'selva', 'Dormimos uma noite na selva.', 'pp'),
        x('Las ____ guardan miles de especies.', 'selvas', 'As selvas guardam milhares de espécies.'),
        x('En la ____ nunca hay silencio.', 'selva', 'Na selva nunca há silêncio.'),
      ],
    }),
    s('cascada', 'noun', {
      definition: 'agua de un río que cae desde lo alto',
      definitionPt: 'água de um rio que cai do alto',
      translationPt: 'cachoeira', english: 'waterfall', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ cae casi un kilómetro.', 'cascada', 'A cachoeira cai quase um quilômetro.'),
        x('Nos bañamos bajo la ____.', 'cascada', 'Tomamos banho debaixo da cachoeira.', 'pp'),
        x('Hay ____ que solo existen cuando llueve.', 'cascadas', 'Há cachoeiras que só existem quando chove.'),
      ],
      note: 'Também se diz salto, como em Salto Ángel, ou catarata.',
    }),
    s('expedición', 'noun', {
      definition: 'viaje de un grupo a un lugar difícil',
      definitionPt: 'viagem de um grupo a um lugar difícil',
      translationPt: 'expedição', english: 'expedition', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ sale de madrugada.', 'expedición', 'A expedição sai de madrugada.'),
        x('Necesito botas para la ____.', 'expedición', 'Preciso de botas para a expedição.'),
        x('Participó en tres ____.', 'expediciones', 'Participou de três expedições.', 'pp'),
      ],
    }),
    s('acción', 'noun', {
      definition: 'algo que hacemos; también, movimiento y aventuras',
      definitionPt: 'algo que fazemos; também, movimento e aventuras',
      translationPt: 'ação', english: 'action', gender: 'f', topics: ['actions'],
      examples: [
        x('Me gustan las películas de ____.', 'acción', 'Gosto de filmes de ação.'),
        x('Cada ____ tiene su resultado.', 'acción', 'Cada ação tem o seu resultado.'),
        x('Sus ____ salvaron al grupo.', 'acciones', 'As ações dele salvaram o grupo.', 'pp'),
      ],
    }),
    s('helicóptero', 'noun', {
      definition: 'aparato que vuela y puede quedarse quieto en el aire',
      definitionPt: 'aparelho que voa e pode ficar parado no ar',
      translationPt: 'helicóptero', english: 'helicopter', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ no puede aterrizar aquí.', 'helicóptero', 'O helicóptero não consegue pousar aqui.'),
        x('Vimos la cascada desde un ____.', 'helicóptero', 'Vimos a cachoeira de um helicóptero.', 'pp'),
        x('Los ____ asustan a los monos.', 'helicópteros', 'Os helicópteros assustam os macacos.'),
      ],
    }),
    s('corriente', 'noun', {
      definition: 'movimiento del agua, el aire o la electricidad',
      definitionPt: 'movimento da água, do ar ou da eletricidade',
      translationPt: 'corrente, correnteza', english: 'current', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ es muy fuerte.', 'corriente', 'A correnteza é muito forte.'),
        x('Cierra la puerta, que hay ____.', 'corriente', 'Feche a porta, que tem corrente de ar.', 'i'),
        x('Las ____ del río cambian cada día.', 'corrientes', 'As correntes do rio mudam todo dia.'),
      ],
      note: 'Como adjetivo, corriente é "comum": un día corriente.',
    }),
    s('gota', 'noun', {
      definition: 'parte muy pequeña de agua',
      definitionPt: 'parte muito pequena de água',
      translationPt: 'gota', english: 'drop', gender: 'f', topics: ['nature'],
      examples: [
        x('No queda ni una ____ de café.', 'gota', 'Não sobrou nem uma gota de café.'),
        x('Caen ____ frías de los árboles.', 'gotas', 'Caem gotas frias das árvores.'),
        x('Ponte una ____ en cada ojo.', 'gota', 'Pingue uma gota em cada olho.', 'i'),
      ],
    }),
    s('serpiente', 'noun', {
      definition: 'animal largo y sin patas',
      definitionPt: 'animal comprido e sem patas',
      translationPt: 'cobra, serpente', english: 'snake', gender: 'f', topics: ['animals'],
      examples: [
        x('Hay una ____ en el camino.', 'serpiente', 'Tem uma cobra no caminho.'),
        x('Las ____ tienen más miedo que tú.', 'serpientes', 'As cobras têm mais medo que você.'),
        x('El guía cogió la ____ con un palo.', 'serpiente', 'O guia pegou a cobra com um pau.', 'pp'),
      ],
      note: 'Falso amigo: cobra, em espanhol, é só a naja. As outras são serpiente ou culebra.',
    }),
    s('tigre', 'noun', {
      definition: 'animal grande y salvaje, de la familia del gato',
      definitionPt: 'animal grande e selvagem, da família do gato',
      translationPt: 'tigre', english: 'tiger', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ duerme de día.', 'tigre', 'O tigre dorme de dia.'),
        x('Aquí llaman ____ al jaguar.', 'tigre', 'Aqui chamam a onça de tigre.'),
        x('Los ____ nadan muy bien.', 'tigres', 'Os tigres nadam muito bem.'),
      ],
      note: 'Na Venezuela e em outros países, tigre pode ser a onça (jaguar).',
    }),
    s('araña', 'noun', {
      definition: 'animal de ocho patas que hace una red',
      definitionPt: 'animal de oito patas que faz uma teia',
      translationPt: 'aranha', english: 'spider', gender: 'f', topics: ['animals'],
      examples: [
        x('Una ____ cayó en mi sombrero.', 'araña', 'Uma aranha caiu no meu chapéu.', 'pp'),
        x('Las ____ de aquí son enormes.', 'arañas', 'As aranhas daqui são enormes.'),
        x('No mates a la ____.', 'araña', 'Não mate a aranha.'),
      ],
    }),
    s('condición', 'noun', {
      definition: 'estado de algo; también, lo que tiene que pasar para que haya acuerdo',
      definitionPt: 'estado de algo; também, o que tem que acontecer para haver acordo',
      translationPt: 'condição', english: 'condition', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Voy con una ____: tú remas.', 'condición', 'Vou com uma condição: você rema.'),
        x('La canoa está en malas ____.', 'condiciones', 'A canoa está em más condições.'),
        x('Su ____ física es excelente.', 'condición', 'A condição física dele é excelente.'),
      ],
    }),
    s('rana', 'noun', {
      definition: 'animal verde y pequeño que salta cerca del agua',
      definitionPt: 'animal verde e pequeno que pula perto da água',
      translationPt: 'rã, sapo', english: 'frog', gender: 'f', topics: ['animals'],
      examples: [
        x('La ____ cabe en una moneda.', 'rana', 'A rã cabe em uma moeda.'),
        x('Las ____ cantan toda la noche.', 'ranas', 'As rãs cantam a noite toda.'),
        x('No toques esa ____ amarilla.', 'rana', 'Não toque nessa rã amarela.'),
      ],
    }),
    s('pata', 'noun', {
      definition: 'pierna de un animal o de un mueble',
      definitionPt: 'perna de um animal ou de um móvel',
      translationPt: 'pata; pé (de móvel)', english: 'paw, leg', gender: 'f', topics: ['animals', 'home'],
      examples: [
        x('El perro se cortó una ____.', 'pata', 'O cachorro cortou uma pata.', 'pp'),
        x('La silla tiene una ____ rota.', 'pata', 'A cadeira está com um pé quebrado.'),
        x('La araña tiene ocho ____.', 'patas', 'A aranha tem oito patas.'),
      ],
      note: 'Meter la pata = dar um fora.',
    }),
    s('huella', 'noun', {
      definition: 'marca que deja un pie o un dedo',
      definitionPt: 'marca que um pé ou um dedo deixa',
      translationPt: 'pegada; impressão digital', english: 'footprint; fingerprint', gender: 'f', topics: ['nature'],
      examples: [
        x('Hay ____ de jaguar en el barro.', 'huellas', 'Tem pegadas de onça na lama.'),
        x('La lluvia borró la ____.', 'huella', 'A chuva apagou a pegada.', 'pp'),
        x('El ladrón dejó sus ____.', 'huellas', 'O ladrão deixou as impressões digitais.', 'pp'),
      ],
    }),
    s('rastro', 'noun', {
      definition: 'señal que deja algo al pasar',
      definitionPt: 'sinal que algo deixa ao passar',
      translationPt: 'rastro', english: 'trace, trail', gender: 'm', topics: ['nature'],
      examples: [
        x('Seguimos el ____ del animal.', 'rastro', 'Seguimos o rastro do animal.'),
        x('El avión desapareció sin dejar ____.', 'rastro', 'O avião desapareceu sem deixar rastro.', 'pp'),
        x('Los perros encontraron ____ de sangre.', 'rastros', 'Os cães encontraram rastros de sangue.', 'pp'),
      ],
    }),
    s('profundidad', 'noun', {
      definition: 'distancia desde la superficie hasta el fondo',
      definitionPt: 'distância da superfície até o fundo',
      translationPt: 'profundidade', english: 'depth', gender: 'f', topics: ['descriptions'],
      examples: [
        x('El río tiene seis metros de ____.', 'profundidad', 'O rio tem seis metros de profundidade.'),
        x('Estudia el tema en ____.', 'profundidad', 'Estuda o tema em profundidade.'),
        x('Hay peces ciegos en las ____.', 'profundidades', 'Há peixes cegos nas profundezas.'),
      ],
    }),
    s('caída', 'noun', {
      definition: 'acción de ir al suelo; también, bajada fuerte',
      definitionPt: 'ação de ir ao chão; também, descida forte',
      translationPt: 'queda', english: 'fall', gender: 'f', topics: ['actions'],
      examples: [
        x('Tuvo una ____ en el sendero.', 'caída', 'Teve uma queda na trilha.', 'pp'),
        x('La ____ del agua se oye de lejos.', 'caída', 'A queda da água se ouve de longe.'),
        x('Las ____ son peligrosas a su edad.', 'caídas', 'As quedas são perigosas na idade dele.'),
      ],
    }),
    s('cumbre', 'noun', {
      definition: 'parte más alta de una montaña',
      definitionPt: 'parte mais alta de uma montanha',
      translationPt: 'cume, topo', english: 'summit', gender: 'f', topics: ['nature'],
      synonyms: { cima: 'cume' },
      examples: [
        x('La ____ está cubierta de nubes.', 'cumbre', 'O cume está coberto de nuvens.'),
        x('Llegamos a la ____ sin aire.', 'cumbre', 'Chegamos ao cume sem fôlego.', 'pp'),
        x('Las ____ de aquí son planas.', 'cumbres', 'Os cumes daqui são planos.'),
      ],
    }),
    s('cima', 'noun', {
      definition: 'punto más alto de algo',
      definitionPt: 'ponto mais alto de algo',
      translationPt: 'topo, cume', english: 'top', gender: 'f', topics: ['nature'],
      synonyms: { cumbre: 'cume' },
      examples: [
        x('Desde la ____ se ve la selva entera.', 'cima', 'Do topo se vê a selva inteira.'),
        x('Está en la ____ de su carrera.', 'cima', 'Está no topo da carreira.'),
        x('Las ____ tienen plantas únicas.', 'cimas', 'Os topos têm plantas únicas.'),
      ],
      note: '"Em cima de" é encima de ou sobre: encima de la mesa.',
    }),
    s('riesgo', 'noun', {
      definition: 'posibilidad de que pase algo malo',
      definitionPt: 'possibilidade de que aconteça algo ruim',
      translationPt: 'risco', english: 'risk', gender: 'm', topics: ['nature', 'work'],
      examples: [
        x('No vale la pena el ____.', 'riesgo', 'Não vale a pena o risco.'),
        x('Hay ____ de lluvia fuerte.', 'riesgo', 'Há risco de chuva forte.'),
        x('Un piloto conoce los ____.', 'riesgos', 'Um piloto conhece os riscos.'),
      ],
    }),
    s('coraje', 'noun', {
      definition: 'valor ante el peligro; en México, también, rabia',
      definitionPt: 'valentia diante do perigo; no México, também, raiva',
      translationPt: 'coragem', english: 'courage', gender: 'm', topics: ['feelings'],
      examples: [
        x('Hace falta ____ para cruzar.', 'coraje', 'É preciso coragem para atravessar.'),
        x('Tuvo el ____ de decir la verdad.', 'coraje', 'Teve a coragem de dizer a verdade.', 'pp'),
        x('Me da ____ tanta basura.', 'coraje', 'Tanto lixo me dá raiva.'),
      ],
      note: 'No México, me da coraje = me dá raiva.',
    }),
    s('pánico', 'noun', {
      definition: 'miedo muy fuerte',
      definitionPt: 'medo muito forte',
      translationPt: 'pânico', english: 'panic', gender: 'm', topics: ['feelings'],
      examples: [
        x('Sentí ____ en el avión.', 'pánico', 'Senti pânico no avião.', 'pp'),
        x('Que no cunda el ____.', 'pánico', 'Que o pânico não se espalhe.'),
        x('Le tengo ____ a las arañas.', 'pánico', 'Tenho pânico de aranhas.'),
      ],
    }),
    s('bote', 'noun', {
      definition: 'barco pequeño',
      definitionPt: 'barco pequeno',
      translationPt: 'barco, bote', english: 'small boat', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ sube el río en cuatro horas.', 'bote', 'O barco sobe o rio em quatro horas.'),
        x('Los ____ llevan chalecos.', 'botes', 'Os barcos levam coletes.'),
        x('Empujamos el ____ entre las piedras.', 'bote', 'Empurramos o barco entre as pedras.', 'pp'),
      ],
    }),
    s('veneno', 'noun', {
      definition: 'sustancia que puede matar',
      definitionPt: 'substância que pode matar',
      translationPt: 'veneno', english: 'poison, venom', gender: 'm', topics: ['health', 'animals'],
      examples: [
        x('Esa rana tiene ____.', 'veneno', 'Essa rã tem veneno.'),
        x('Hay ____ que curan.', 'venenos', 'Há venenos que curam.'),
        x('Pusieron ____ para las ratas.', 'veneno', 'Puseram veneno para os ratos.', 'pp'),
      ],
    }),
    s('obstáculo', 'noun', {
      definition: 'algo que no nos deja pasar',
      definitionPt: 'algo que não nos deixa passar',
      translationPt: 'obstáculo', english: 'obstacle', gender: 'm', topics: ['actions'],
      examples: [
        x('Un árbol caído es un ____.', 'obstáculo', 'Uma árvore caída é um obstáculo.'),
        x('Superamos todos los ____.', 'obstáculos', 'Superamos todos os obstáculos.'),
        x('El idioma no fue un ____.', 'obstáculo', 'O idioma não foi um obstáculo.', 'pp'),
      ],
    }),
    s('cueva', 'noun', {
      definition: 'agujero grande dentro de una montaña',
      definitionPt: 'buraco grande dentro de uma montanha',
      translationPt: 'caverna, gruta', english: 'cave', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ está llena de murciélagos.', 'cueva', 'A caverna está cheia de morcegos.'),
        x('Pasaron la tormenta en una ____.', 'cueva', 'Passaram a tempestade em uma caverna.', 'pp'),
        x('Las ____ tienen dibujos antiguos.', 'cuevas', 'As cavernas têm desenhos antigos.'),
      ],
    }),
    s('cinturón', 'noun', {
      definition: 'tira que sujeta el pantalón o el cuerpo en el coche',
      definitionPt: 'tira que segura a calça ou o corpo no carro',
      translationPt: 'cinto', english: 'belt', gender: 'm', topics: ['home', 'transport'],
      examples: [
        x('Abróchate el ____.', 'cinturón', 'Aperte o cinto.'),
        x('Lleva el cuchillo en el ____.', 'cinturón', 'Leva a faca no cinto.'),
        x('Revisen los ____ antes de despegar.', 'cinturones', 'Verifiquem os cintos antes de decolar.'),
      ],
    }),
    s('fila', 'noun', {
      definition: 'personas o cosas una detrás de otra',
      definitionPt: 'pessoas ou coisas uma atrás da outra',
      translationPt: 'fila, fileira', english: 'line, row', gender: 'f', topics: ['descriptions'],
      synonyms: { cola: 'fila' },
      examples: [
        x('Caminamos en ____ por la selva.', 'fila', 'Caminhamos em fila pela selva.'),
        x('Me senté en la última ____.', 'fila', 'Sentei na última fileira.', 'pp'),
        x('Hay tres ____ de asientos.', 'filas', 'Tem três fileiras de assentos.'),
      ],
    }),
    s('supervivencia', 'noun', {
      definition: 'hecho de seguir vivo en una situación difícil',
      definitionPt: 'fato de continuar vivo em uma situação difícil',
      translationPt: 'sobrevivência', english: 'survival', gender: 'f', topics: ['nature'],
      examples: [
        x('Hizo un curso de ____.', 'supervivencia', 'Fez um curso de sobrevivência.', 'pp'),
        x('La ____ depende del agua.', 'supervivencia', 'A sobrevivência depende da água.'),
        x('Es un manual de ____.', 'supervivencia', 'É um manual de sobrevivência.'),
      ],
    }),
    s('temor', 'noun', {
      definition: 'miedo',
      definitionPt: 'medo',
      translationPt: 'temor, medo', english: 'fear', gender: 'm', topics: ['feelings'],
      synonyms: { miedo: 'medo' },
      examples: [
        x('No habla por ____ a su jefe.', 'temor', 'Não fala por temor ao chefe.'),
        x('Mis ____ desaparecieron en el aire.', 'temores', 'Meus temores desapareceram no ar.', 'pp'),
        x('Mira la selva con ____.', 'temor', 'Olha a selva com temor.'),
      ],
    }),
    s('agujero', 'noun', {
      definition: 'espacio vacío en algo',
      definitionPt: 'espaço vazio em algo',
      translationPt: 'buraco, furo', english: 'hole', gender: 'm', topics: ['descriptions'],
      examples: [
        x('El bote tiene un ____.', 'agujero', 'O barco tem um furo.'),
        x('La serpiente salió de su ____.', 'agujero', 'A cobra saiu do buraco dela.', 'pp'),
        x('Mis calcetines están llenos de ____.', 'agujeros', 'Minhas meias estão cheias de furos.'),
      ],
    }),
    s('explorar', 'verb', {
      definition: 'recorrer un lugar para conocerlo',
      definitionPt: 'percorrer um lugar para conhecê-lo',
      translationPt: 'explorar', english: 'to explore', topics: ['transport', 'nature'],
      examples: [
        x('Mañana ____ la cueva.', 'exploramos', 'Amanhã exploramos a caverna.'),
        x('Un piloto ____ la zona buscando oro.', 'exploraba', 'Um piloto explorava a área procurando ouro.', 'im'),
        x('Me encanta ____ sin mapa.', 'explorar', 'Adoro explorar sem mapa.', 'inf'),
      ],
    }),
    s('descender', 'verb', {
      definition: 'ir hacia abajo',
      definitionPt: 'ir para baixo',
      translationPt: 'descer', english: 'to descend', topics: ['actions'],
      synonyms: { bajar: 'descer' }, antonym: ['ascender', 'subir'],
      examples: [
        x('El helicóptero ____ despacio.', 'desciende', 'O helicóptero desce devagar.'),
        x('____ con cuerdas.', 'Descendimos', 'Descemos com cordas.', 'pp'),
        x('La temperatura ____ por la noche.', 'desciende', 'A temperatura cai à noite.'),
      ],
    }),
    s('ascender', 'verb', {
      definition: 'ir hacia arriba; también, conseguir un puesto mejor',
      definitionPt: 'ir para cima; também, conseguir um cargo melhor',
      translationPt: 'subir; ser promovido', english: 'to ascend; to be promoted', topics: ['actions', 'work'],
      synonyms: { subir: 'subir' }, antonym: ['descender', 'descer'],
      examples: [
        x('La niebla ____ desde el río.', 'asciende', 'A névoa sobe do rio.'),
        x('Me ____ a jefe de guías.', 'ascendieron', 'Eles me promoveram a chefe dos guias.', 'pp'),
        x('Es difícil ____ sin cuerda.', 'ascender', 'É difícil subir sem corda.', 'inf'),
      ],
    }),
    s('arrastrar', 'verb', {
      definition: 'llevar algo por el suelo tirando de él',
      definitionPt: 'levar algo pelo chão puxando',
      translationPt: 'arrastar', english: 'to drag', topics: ['actions'],
      examples: [
        x('El río ____ troncos enormes.', 'arrastra', 'O rio arrasta troncos enormes.'),
        x('____ la canoa por la arena.', 'Arrastramos', 'Arrastamos a canoa pela areia.'),
        x('La corriente lo ____ veinte metros.', 'arrastró', 'A correnteza o arrastou vinte metros.', 'pp'),
      ],
    }),
    s('ahogarse', 'verb', {
      definition: 'morir o casi morir por falta de aire, en el agua por ejemplo',
      definitionPt: 'morrer ou quase morrer por falta de ar, na água por exemplo',
      translationPt: 'afogar-se; sufocar', english: 'to drown', topics: ['health', 'nature'],
      examples: [
        x('Casi me ____ en la cascada.', 'ahogo', 'Quase me afogo na cachoeira.'),
        x('El perro no se ____ por suerte.', 'ahogó', 'O cachorro não se afogou, por sorte.', 'pp'),
        x('Se ____ en un vaso de agua.', 'ahoga', 'Ele se afoga em um copo d\'água.'),
      ],
      note: 'Ahogarse en un vaso de agua = fazer tempestade em copo d\'água.',
    }),
    s('resbalar', 'verb', {
      definition: 'perder el equilibrio en un suelo mojado',
      definitionPt: 'perder o equilíbrio em um chão molhado',
      translationPt: 'escorregar', english: 'to slip', topics: ['actions'],
      examples: [
        x('____ en una piedra mojada.', 'Resbalé', 'Escorreguei em uma pedra molhada.', 'pp'),
        x('Cuidado, el suelo ____.', 'resbala', 'Cuidado, o chão escorrega.'),
        x('Los caballos ____ en el barro.', 'resbalan', 'Os cavalos escorregam na lama.'),
      ],
    }),
    s('rescatar', 'verb', {
      definition: 'sacar a alguien de un peligro',
      definitionPt: 'tirar alguém de um perigo',
      translationPt: 'resgatar', english: 'to rescue', topics: ['actions'],
      synonyms: { salvar: 'salvar' },
      examples: [
        x('El helicóptero ____ a los turistas.', 'rescató', 'O helicóptero resgatou os turistas.', 'pp'),
        x('Los bomberos ____ gatos y personas.', 'rescatan', 'Os bombeiros resgatam gatos e pessoas.'),
        x('Vinieron a ____ el avión.', 'rescatar', 'Vieram resgatar o avião.', 'inf'),
      ],
    }),
    s('arriesgar', 'verb', {
      definition: 'poner algo en peligro',
      definitionPt: 'pôr algo em perigo',
      translationPt: 'arriscar', english: 'to risk', topics: ['actions'],
      examples: [
        x('No ____ la vida por una foto.', 'arriesgues', 'Não arrisque a vida por uma foto.', 's', { wrong: ['guardes', 'pierdas', 'cuentes'] }),
        x('El piloto ____ mucho con esta niebla.', 'arriesga', 'O piloto arrisca muito com esta neblina.'),
        x('____ todo su dinero.', 'Arriesgó', 'Arriscou todo o dinheiro dele.', 'pp'),
      ],
    }),
    s('rodar', 'verb', {
      definition: 'moverse dando vueltas; también, hacer una película',
      definitionPt: 'mover-se dando voltas; também, fazer um filme',
      translationPt: 'rolar; filmar', english: 'to roll; to film', topics: ['actions'],
      examples: [
        x('Una piedra ____ hacia nosotros.', 'rueda', 'Uma pedra rola em nossa direção.'),
        x('Aquí ____ una película.', 'rodaron', 'Aqui filmaram um filme.', 'pp'),
        x('El sombrero ____ colina abajo.', 'rodó', 'O chapéu rolou colina abaixo.', 'pp'),
      ],
    }),
    s('depender', 'verb', {
      definition: 'necesitar de algo o de alguien',
      definitionPt: 'precisar de algo ou de alguém',
      translationPt: 'depender', english: 'to depend', topics: ['descriptions'],
      examples: [
        x('Todo ____ del tiempo.', 'depende', 'Tudo depende do tempo.'),
        x('No quiero ____ de nadie.', 'depender', 'Não quero depender de ninguém.', 'inf'),
        x('Los pueblos ____ del río.', 'dependen', 'Os povoados dependem do rio.'),
      ],
      note: 'Sempre com de: depende de ti.',
    }),
    s('atrapar', 'verb', {
      definition: 'coger algo que se mueve o quiere escapar',
      definitionPt: 'pegar algo que se mexe ou quer escapar',
      translationPt: 'apanhar, prender', english: 'to catch, to trap', topics: ['actions'],
      examples: [
        x('La araña ____ moscas.', 'atrapa', 'A aranha apanha moscas.'),
        x('La lluvia nos ____ en la cueva.', 'atrapó', 'A chuva nos prendeu na caverna.', 'pp'),
        x('El gato ____ un ratón.', 'atrapó', 'O gato apanhou um rato.', 'pp'),
      ],
    }),
    s('remoto', 'adjective', {
      definition: 'que está muy lejos',
      definitionPt: 'que está muito longe',
      translationPt: 'remoto', english: 'remote', topics: ['descriptions', 'places'],
      synonyms: { lejano: 'distante' }, antonym: ['cercano', 'próximo'],
      examples: [
        x('Viven en una aldea ____.', 'remota', 'Vivem em uma aldeia remota.'),
        x('¿Dónde está el control ____?', 'remoto', 'Onde está o controle remoto?'),
        x('Los lugares ____ no tienen señal.', 'remotos', 'Os lugares remotos não têm sinal.'),
      ],
    }),
    s('tropical', 'adjective', {
      definition: 'de los países cálidos del centro del mundo',
      definitionPt: 'dos países quentes do centro do mundo',
      translationPt: 'tropical', english: 'tropical', topics: ['nature'],
      examples: [
        x('Me gusta la fruta ____.', 'tropical', 'Gosto de frutas tropicais.'),
        x('Las tormentas ____ pasan rápido.', 'tropicales', 'As tempestades tropicais passam rápido.'),
        x('El clima es ____ todo el año.', 'tropical', 'O clima é tropical o ano todo.'),
      ],
    }),
    s('intenso', 'adjective', {
      definition: 'muy fuerte',
      definitionPt: 'muito forte',
      translationPt: 'intenso', english: 'intense', topics: ['descriptions'],
      synonyms: { fuerte: 'forte' },
      examples: [
        x('El verde aquí es muy ____.', 'intenso', 'O verde aqui é muito intenso.'),
        x('Fue una semana ____.', 'intensa', 'Foi uma semana intensa.', 'pp'),
        x('Los olores son ____ después de la lluvia.', 'intensos', 'Os cheiros são intensos depois da chuva.'),
      ],
    }),
    s('inmediato', 'adjective', {
      definition: 'que pasa ahora mismo, sin esperar',
      definitionPt: 'que acontece agora mesmo, sem esperar',
      translationPt: 'imediato', english: 'immediate', topics: ['time'],
      examples: [
        x('El peligro es ____.', 'inmediato', 'O perigo é imediato.'),
        x('Necesito una respuesta ____.', 'inmediata', 'Preciso de uma resposta imediata.'),
        x('Salimos de ____.', 'inmediato', 'Saímos imediatamente.'),
      ],
      note: 'De inmediato = imediatamente.',
    }),
    s('ciego', 'adjective', {
      definition: 'que no puede ver',
      definitionPt: 'que não consegue ver',
      translationPt: 'cego', english: 'blind', topics: ['health'],
      examples: [
        x('El murciélago no es ____.', 'ciego', 'O morcego não é cego.'),
        x('Mi perra es vieja y casi ____.', 'ciega', 'Minha cachorra é velha e quase cega.'),
        x('Cruzamos la niebla medio ____.', 'ciegos', 'Atravessamos a neblina meio cegos.', 'pp'),
      ],
    }),
    s('oculto', 'adjective', {
      definition: 'que no se ve porque está escondido',
      definitionPt: 'que não se vê porque está escondido',
      translationPt: 'oculto, escondido', english: 'hidden', topics: ['descriptions'],
      examples: [
        x('Hay una cueva ____ detrás del agua.', 'oculta', 'Tem uma caverna oculta atrás da água.'),
        x('El tesoro sigue ____.', 'oculto', 'O tesouro continua oculto.'),
        x('Busca los mensajes ____.', 'ocultos', 'Procure as mensagens ocultas.', 'i'),
      ],
    }),
    s('aéreo', 'adjective', {
      definition: 'del aire o de los aviones',
      definitionPt: 'do ar ou dos aviões',
      translationPt: 'aéreo', english: 'air, aerial', topics: ['transport'],
      examples: [
        x('Perdieron el equipaje en la línea ____.', 'aérea', 'Perderam a bagagem na companhia aérea.', 'pp'),
        x('El transporte ____ es el único posible.', 'aéreo', 'O transporte aéreo é o único possível.'),
        x('Hizo fotos ____ de la cascada.', 'aéreas', 'Fez fotos aéreas da cachoeira.', 'pp'),
      ],
    }),
    s('afortunado', 'adjective', {
      definition: 'que tiene buena suerte',
      definitionPt: 'que tem boa sorte',
      translationPt: 'sortudo, afortunado', english: 'lucky', topics: ['feelings'],
      examples: [
        x('Soy ____: hoy no hay nubes.', 'afortunado', 'Sou sortudo: hoje não tem nuvens.'),
        x('Fueron ____ de salir vivos.', 'afortunados', 'Tiveram sorte de sair vivos.', 'pp'),
        x('La ____ ganadora es Elena.', 'afortunada', 'A sortuda ganhadora é a Elena.'),
      ],
    }),
  ],
  ...saltoAngelTalk,
}
