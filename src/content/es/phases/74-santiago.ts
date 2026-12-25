import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { santiagoTalk } from '../phrases/b2-santiago.ts'

// City 74: Santiago de Compostela. The end of the Way: effort and reward.

const s = spanishSense('B2')

export const phase74: Phase = {
  id: 'es:b2:24',
  number: 74,
  cefr: 'B2',
  city: 'Santiago de Compostela',
  region: 'Espanha',
  arrival: 'Centenas de quilômetros a pé terminam nesta praça de pedra molhada. Uns choram, outros tiram a bota e ficam olhando para a catedral. Você veio de motorhome, mas deu a volta no quarteirão a pé, por respeito.',
  senses: [
    s('albergue', 'noun', {
      definition: 'alojamiento sencillo y barato para viajeros',
      definitionPt: 'hospedagem simples e barata para viajantes',
      translationPt: 'albergue', english: 'hostel', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ cierra a las diez.', 'albergue', 'O albergue fecha às dez.'),
        x('En los ____ siempre ronca alguien.', 'albergues', 'Nos albergues sempre alguém ronca.'),
        x('Dormimos en un ____ de monjas.', 'albergue', 'Dormimos num albergue de freiras.', 'pp'),
      ],
    }),
    s('sellar', 'verb', {
      definition: 'poner una marca oficial en un papel; también, cerrar bien',
      definitionPt: 'pôr uma marca oficial num papel; também, fechar bem',
      translationPt: 'carimbar; selar', english: 'to stamp; to seal', topics: ['actions', 'communication'],
      examples: [
        x('Me ____ el pasaporte del peregrino.', 'sellaron', 'Carimbaram o meu passaporte de peregrino.', 'pp'),
        x('____ bien la caja.', 'Sella', 'Lacre bem a caixa.', 'i'),
        x('Hay que ____ el papel en cada pueblo.', 'sellar', 'É preciso carimbar o papel em cada cidadezinha.', 'inf'),
      ],
    }),
    s('flecha', 'noun', {
      definition: 'señal que muestra una dirección; también, palo con punta que se lanza con un arco',
      definitionPt: 'sinal que mostra uma direção; também, vareta com ponta que se lança com um arco',
      translationPt: 'flecha, seta', english: 'arrow', gender: 'f', topics: ['transport', 'descriptions'],
      examples: [
        x('Sigue la ____ amarilla.', 'flecha', 'Siga a seta amarela.', 'i'),
        x('Las ____ están pintadas en los árboles.', 'flechas', 'As setas estão pintadas nas árvores.'),
        x('La ____ dio en el centro.', 'flecha', 'A flecha acertou o centro.', 'pp'),
      ],
    }),
    s('esforzarse', 'verb', {
      definition: 'poner mucha energía para lograr algo',
      definitionPt: 'pôr muita energia para conseguir algo',
      translationPt: 'esforçar-se', english: 'to make an effort', topics: ['actions'],
      examples: [
        x('Se ____ hasta el último día.', 'esforzó', 'Esforçou-se até o último dia.', 'pp'),
        x('Hay que ____ un poco más.', 'esforzarse', 'É preciso se esforçar um pouco mais.'),
        x('Los niños se ____ mucho.', 'esfuerzan', 'As crianças se esforçam muito.'),
      ],
    }),
    s('constancia', 'noun', {
      definition: 'capacidad de seguir con algo sin dejarlo; también, prueba escrita',
      definitionPt: 'capacidade de continuar com algo sem largar; também, prova escrita',
      translationPt: 'constância; registro', english: 'perseverance; record', gender: 'f', topics: ['people', 'communication'],
      synonyms: { perseverancia: 'perseverança' },
      examples: [
        x('Con ____ se aprende todo.', 'constancia', 'Com constância se aprende tudo.'),
        x('Admiro su ____.', 'constancia', 'Admiro a constância dela.'),
        x('No quedó ____ del pago.', 'constancia', 'Não ficou registro do pagamento.', 'pp'),
      ],
    }),
    s('voluntad', 'noun', {
      definition: 'capacidad de decidir y hacer algo aunque cueste; también, deseo',
      definitionPt: 'capacidade de decidir e fazer algo mesmo que custe; também, desejo',
      translationPt: 'vontade, força de vontade', english: 'will, willpower', gender: 'f', topics: ['people', 'feelings'],
      examples: [
        x('Tiene una ____ de hierro.', 'voluntad', 'Tem uma vontade de ferro.'),
        x('Lo hizo por su propia ____.', 'voluntad', 'Fez por vontade própria.', 'pp'),
        x('Respetaron la última ____ del abuelo.', 'voluntad', 'Respeitaram a última vontade do avô.', 'pp'),
      ],
    }),
    s('motivación', 'noun', {
      definition: 'razón o ganas que te hacen actuar',
      definitionPt: 'razão ou vontade que te faz agir',
      translationPt: 'motivação', english: 'motivation', gender: 'f', topics: ['feelings', 'actions'],
      examples: [
        x('Perdí la ____ en febrero.', 'motivación', 'Perdi a motivação em fevereiro.', 'pp'),
        x('¿Cuál es tu ____?', 'motivación', 'Qual é a sua motivação?'),
        x('El café es su única ____.', 'motivación', 'O café é a única motivação dela.'),
      ],
    }),
    s('motivar', 'verb', {
      definition: 'dar ganas de hacer algo; también, ser la causa de algo',
      definitionPt: 'dar vontade de fazer algo; também, ser a causa de algo',
      translationPt: 'motivar', english: 'to motivate', topics: ['feelings', 'actions'],
      synonyms: { animar: 'animar' }, antonym: ['desanimar', 'desanimar'],
      examples: [
        x('La música me ____ a correr.', 'motiva', 'A música me motiva a correr.'),
        x('El entrenador nos ____ con un chiste.', 'motivó', 'O treinador nos motivou com uma piada.', 'pp'),
        x('Es difícil ____ a quien no quiere.', 'motivar', 'É difícil motivar quem não quer.'),
      ],
    }),
    s('abandono', 'noun', {
      definition: 'acción de dejar algo o a alguien solo o sin cuidar',
      definitionPt: 'ação de deixar algo ou alguém sozinho ou sem cuidado',
      translationPt: 'abandono', english: 'abandonment, neglect', gender: 'm', topics: ['actions', 'feelings'],
      examples: [
        x('El pueblo muestra años de ____.', 'abandono', 'A cidadezinha mostra anos de abandono.'),
        x('El ____ de perros es un delito.', 'abandono', 'O abandono de cachorros é crime.'),
        x('Perdió por ____.', 'abandono', 'Perdeu por desistência.', 'pp'),
      ],
    }),
    s('solidario', 'adjective', {
      definition: 'que ayuda a los demás en los malos momentos',
      definitionPt: 'que ajuda os outros nos maus momentos',
      translationPt: 'solidário', english: 'supportive, caring', topics: ['people'],
      antonym: ['egoísta', 'egoísta'],
      examples: [
        x('Los vecinos fueron muy ____.', 'solidarios', 'Os vizinhos foram muito solidários.', 'pp'),
        x('Organizan una cena ____.', 'solidaria', 'Organizam um jantar beneficente.'),
        x('Es un gesto ____.', 'solidario', 'É um gesto solidário.'),
      ],
    }),
    s('solidaridad', 'noun', {
      definition: 'ayuda a los demás en los malos momentos',
      definitionPt: 'ajuda aos outros nos maus momentos',
      translationPt: 'solidariedade', english: 'solidarity', gender: 'f', topics: ['people', 'feelings'],
      examples: [
        x('La ____ llegó en camiones.', 'solidaridad', 'A solidariedade chegou em caminhões.', 'pp'),
        x('Dio su cama por ____.', 'solidaridad', 'Deu a cama dele por solidariedade.', 'pp'),
        x('Sin ____ no hay camino.', 'solidaridad', 'Sem solidariedade não há caminho.'),
      ],
    }),
    s('barro', 'noun', {
      definition: 'mezcla de tierra y agua',
      definitionPt: 'mistura de terra e água',
      translationPt: 'barro, lama', english: 'mud; clay', gender: 'm', topics: ['nature'],
      examples: [
        x('Llegué con ____ hasta las rodillas.', 'barro', 'Cheguei com barro até os joelhos.', 'pp'),
        x('Hace platos de ____.', 'barro', 'Faz pratos de barro.'),
        x('La bota se quedó en el ____.', 'barro', 'A bota ficou na lama.', 'pp'),
      ],
    }),
    s('reliquia', 'noun', {
      definition: 'resto de un santo; también, objeto muy antiguo y querido',
      definitionPt: 'resto de um santo; também, objeto muito antigo e querido',
      translationPt: 'relíquia', english: 'relic', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ está bajo el altar.', 'reliquia', 'A relíquia está embaixo do altar.'),
        x('Mi radio es una ____.', 'reliquia', 'Meu rádio é uma relíquia.'),
        x('Vendían ____ falsas.', 'reliquias', 'Vendiam relíquias falsas.', 'im'),
      ],
    }),
    s('emocionado', 'adjective', {
      definition: 'que siente algo muy fuerte, a veces con lágrimas',
      definitionPt: 'que sente algo muito forte, às vezes com lágrimas',
      translationPt: 'emocionado', english: 'moved, excited', topics: ['feelings'],
      antonym: ['indiferente', 'indiferente'],
      examples: [
        x('Me abrazó muy ____.', 'emocionado', 'Ele me abraçou muito emocionado.', 'pp'),
        x('Estaba ____ y no podía hablar.', 'emocionada', 'Estava emocionada e não conseguia falar.', 'im'),
        x('Los padres, ____, grababan todo.', 'emocionados', 'Os pais, emocionados, gravavam tudo.', 'im'),
      ],
    }),
    s('recompensa', 'noun', {
      definition: 'premio por algo bien hecho',
      definitionPt: 'prêmio por algo bem feito',
      translationPt: 'recompensa', english: 'reward', gender: 'f', topics: ['actions', 'money'],
      antonym: ['castigo', 'castigo'],
      examples: [
        x('La vista es la ____.', 'recompensa', 'A vista é a recompensa.'),
        x('Ofrecen una ____ por el gato.', 'recompensa', 'Oferecem uma recompensa pelo gato.'),
        x('Trabaja sin esperar ____.', 'recompensas', 'Trabalha sem esperar recompensas.'),
      ],
    }),
    s('recompensar', 'verb', {
      definition: 'dar un premio por algo bien hecho',
      definitionPt: 'dar um prêmio por algo bem feito',
      translationPt: 'recompensar', english: 'to reward', topics: ['actions'],
      synonyms: { premiar: 'premiar' }, antonym: ['castigar', 'castigar'],
      examples: [
        x('El esfuerzo se ____.', 'recompensa', 'O esforço é recompensado.'),
        x('Me ____ con un pastel.', 'recompensaron', 'Eles me recompensaram com um bolo.', 'pp'),
        x('Quiso ____ al taxista honesto.', 'recompensar', 'Quis recompensar o taxista honesto.', 'inf'),
      ],
    }),
    s('satisfecho', 'adjective', {
      definition: 'contento con lo que tiene o ha hecho',
      definitionPt: 'contente com o que tem ou fez',
      translationPt: 'satisfeito', english: 'satisfied', topics: ['feelings'],
      antonym: ['insatisfecho', 'insatisfeito'],
      examples: [
        x('Estoy ____ con el resultado.', 'satisfecho', 'Estou satisfeito com o resultado.'),
        x('Nunca está ____ con nada.', 'satisfecha', 'Nunca está satisfeita com nada.'),
        x('Salieron ____ del restaurante.', 'satisfechos', 'Saíram satisfeitos do restaurante.', 'pp'),
      ],
    }),
    s('prolongar', 'verb', {
      definition: 'hacer que algo dure más o sea más largo',
      definitionPt: 'fazer algo durar mais ou ser mais comprido',
      translationPt: 'prolongar', english: 'to extend, to prolong', topics: ['time', 'actions'],
      synonyms: { alargar: 'alongar' }, antonym: ['acortar', 'encurtar'],
      examples: [
        x('____ la fiesta hasta las seis.', 'Prolongaron', 'Prolongaram a festa até as seis.', 'pp'),
        x('No quiero ____ esta discusión.', 'prolongar', 'Não quero prolongar esta discussão.'),
        x('La sombra se ____ al atardecer.', 'prolonga', 'A sombra se prolonga ao entardecer.'),
      ],
    }),
    s('interminable', 'adjective', {
      definition: 'que parece que no va a acabar nunca',
      definitionPt: 'que parece que não vai acabar nunca',
      translationPt: 'interminável', english: 'endless', topics: ['time', 'descriptions'],
      antonym: ['breve', 'breve'],
      examples: [
        x('Fue una subida ____.', 'interminable', 'Foi uma subida interminável.', 'pp'),
        x('Tuvimos una reunión ____.', 'interminable', 'Tivemos uma reunião interminável.', 'pp'),
        x('Cuenta historias ____.', 'interminables', 'Conta histórias intermináveis.'),
      ],
    }),
    s('voluntario', 'noun', {
      definition: 'persona que ayuda sin cobrar',
      definitionPt: 'pessoa que ajuda sem receber',
      translationPt: 'voluntário', english: 'volunteer', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Una ____ me curó los pies.', 'voluntaria', 'Uma voluntária cuidou dos meus pés.', 'pp', { wrong: ['enfermera', 'viajera', 'vendedora'] }),
        x('Buscan ____ para la cocina.', 'voluntarios', 'Procuram voluntários para a cozinha.'),
        x('El ____ más joven tiene quince años.', 'voluntario', 'O voluntário mais jovem tem quinze anos.'),
      ],
    }),
    s('voluntariamente', 'adverb', {
      definition: 'porque uno quiere, sin que nadie obligue',
      definitionPt: 'porque a pessoa quer, sem que ninguém obrigue',
      translationPt: 'voluntariamente', english: 'voluntarily', topics: ['actions'],
      antonym: ['a la fuerza', 'à força'],
      examples: [
        x('Se levantó ____ a las cinco.', 'voluntariamente', 'Levantou-se voluntariamente às cinco.', 'pp'),
        x('Devolvió el dinero ____.', 'voluntariamente', 'Devolveu o dinheiro voluntariamente.', 'pp'),
        x('Nadie limpia el baño ____.', 'voluntariamente', 'Ninguém limpa o banheiro voluntariamente.'),
      ],
    }),
    s('fatiga', 'noun', {
      definition: 'cansancio muy grande',
      definitionPt: 'cansaço muito grande',
      translationPt: 'fadiga, cansaço', english: 'fatigue', gender: 'f', topics: ['health'],
      synonyms: { cansancio: 'cansaço' },
      examples: [
        x('La ____ llegó en el kilómetro veinte.', 'fatiga', 'A fadiga chegou no quilômetro vinte.', 'pp'),
        x('Sus ojos mostraban ____.', 'fatiga', 'Os olhos dela mostravam fadiga.', 'im'),
        x('La comida caliente quita la ____.', 'fatiga', 'A comida quente tira o cansaço.'),
      ],
    }),
    s('lesión', 'noun', {
      definition: 'daño en el cuerpo, sobre todo por hacer deporte',
      definitionPt: 'dano no corpo, sobretudo por praticar esporte',
      translationPt: 'lesão', english: 'injury', gender: 'f', topics: ['health', 'sports'],
      examples: [
        x('La ____ lo dejó sin jugar.', 'lesión', 'A lesão o deixou sem jogar.', 'pp'),
        x('Tuvo tres ____ en un año.', 'lesiones', 'Teve três lesões em um ano.', 'pp'),
        x('Volvió de su ____ más fuerte.', 'lesión', 'Voltou da lesão mais forte.', 'pp'),
      ],
    }),
    s('lesionarse', 'verb', {
      definition: 'hacerse daño en el cuerpo, sobre todo en el deporte',
      definitionPt: 'machucar o corpo, sobretudo no esporte',
      translationPt: 'lesionar-se, machucar-se', english: 'to get injured', topics: ['health', 'sports'],
      examples: [
        x('Se ____ la rodilla bailando.', 'lesionó', 'Lesionou o joelho dançando.', 'pp'),
        x('Calienta para no ____.', 'lesionarse', 'Aquece para não se lesionar.'),
        x('Muchos se ____ el primer día.', 'lesionan', 'Muitos se lesionam no primeiro dia.'),
      ],
    }),
    s('caminata', 'noun', {
      definition: 'paseo largo a pie',
      definitionPt: 'passeio longo a pé',
      translationPt: 'caminhada', english: 'hike, long walk', gender: 'f', topics: ['sports', 'hobbies'],
      examples: [
        x('La ____ de hoy es de veinte kilómetros.', 'caminata', 'A caminhada de hoje é de vinte quilômetros.'),
        x('Tras la ____, un baño frío.', 'caminata', 'Depois da caminhada, um banho frio.'),
        x('Hacemos ____ los domingos.', 'caminatas', 'Fazemos caminhadas aos domingos.'),
      ],
    }),
    s('destinar', 'verb', {
      definition: 'usar algo para un fin concreto; también, mandar a alguien a un puesto',
      definitionPt: 'usar algo para um fim específico; também, mandar alguém a um posto',
      translationPt: 'destinar; designar', english: 'to allocate; to post, to assign', topics: ['work', 'money'],
      examples: [
        x('____ el dinero a reparar caminos.', 'Destinan', 'Destinam o dinheiro ao conserto de caminhos.'),
        x('Lo ____ a una isla.', 'destinaron', 'Ele foi designado para uma ilha.', 'pp'),
        x('Van a ____ una sala a los ciclistas.', 'destinar', 'Vão destinar uma sala aos ciclistas.', 'inf'),
      ],
    }),
    s('proseguir', 'verb', {
      definition: 'continuar con algo que se había empezado',
      definitionPt: 'continuar algo que tinha sido começado',
      translationPt: 'prosseguir', english: 'to continue', topics: ['actions', 'time'],
      synonyms: { continuar: 'continuar' }, antonym: ['detenerse', 'parar'],
      examples: [
        x('____ su viaje al amanecer.', 'Prosiguió', 'Prosseguiu a viagem ao amanhecer.', 'pp'),
        x('No puedo ____ con este dolor.', 'proseguir', 'Não posso prosseguir com esta dor.'),
        x('La búsqueda ____ de noche.', 'prosigue', 'A busca prossegue à noite.'),
      ],
    }),
    s('tramo', 'noun', {
      definition: 'parte de un camino o de una escalera',
      definitionPt: 'parte de um caminho ou de uma escada',
      translationPt: 'trecho; lance', english: 'stretch, section', gender: 'm', topics: ['transport', 'places'],
      examples: [
        x('El último ____ es cuesta arriba.', 'tramo', 'O último trecho é ladeira acima.'),
        x('Hay ____ sin sombra.', 'tramos', 'Há trechos sem sombra.'),
        x('Hizo el ____ final en silencio.', 'tramo', 'Fez o trecho final em silêncio.', 'pp'),
      ],
    }),
    s('cansar', 'verb', {
      definition: 'quitar las fuerzas; también, aburrir',
      definitionPt: 'tirar as forças; também, entediar',
      translationPt: 'cansar', english: 'to tire', topics: ['health', 'feelings'],
      antonym: ['descansar', 'descansar'],
      examples: [
        x('Me ____ esperar de pie.', 'cansa', 'Fico cansado de esperar em pé.'),
        x('El asfalto ____ más que la tierra.', 'cansa', 'O asfalto cansa mais que a terra.'),
        x('La subida ____ hasta al perro.', 'cansó', 'A subida cansou até o cachorro.', 'pp'),
      ],
    }),
    s('sello', 'noun', {
      definition: 'marca oficial en un papel; también, papelito para mandar cartas',
      definitionPt: 'marca oficial num papel; também, papelzinho para mandar cartas',
      translationPt: 'carimbo; selo', english: 'stamp', gender: 'm', topics: ['communication', 'descriptions'],
      examples: [
        x('Me falta el ____ de ayer.', 'sello', 'Falta o carimbo de ontem.'),
        x('Colecciona ____ de Cuba.', 'sellos', 'Coleciona selos de Cuba.'),
        x('Cada bar tiene su propio ____.', 'sello', 'Cada bar tem o seu próprio carimbo.'),
      ],
    }),
    s('rozar', 'verb', {
      definition: 'tocar apenas algo; también, hacer daño a la piel por contacto repetido',
      definitionPt: 'tocar de leve em algo; também, machucar a pele por contato repetido',
      translationPt: 'roçar, encostar de leve; esfolar', english: 'to brush against; to rub', topics: ['actions', 'health'],
      examples: [
        x('Su mano ____ la mía.', 'rozó', 'A mão dela roçou a minha.', 'pp'),
        x('Las botas nuevas me ____.', 'rozan', 'As botas novas estão me machucando.'),
        x('El avión ____ los árboles.', 'rozaba', 'O avião quase encostava nas árvores.', 'im'),
      ],
    }),
    s('refresco', 'noun', {
      definition: 'bebida fría sin alcohol',
      definitionPt: 'bebida fria sem álcool',
      translationPt: 'refrigerante, refresco', english: 'soft drink', gender: 'm', topics: ['food'],
      examples: [
        x('Pidió un ____ con mucho hielo.', 'refresco', 'Pediu um refrigerante com muito gelo.', 'pp'),
        x('Los ____ están en la nevera.', 'refrescos', 'Os refrigerantes estão na geladeira.'),
        x('Te cambio mi ____ por agua.', 'refresco', 'Troco o meu refrigerante por água.'),
      ],
    }),
    s('cordón', 'noun', {
      definition: 'cuerda fina para atar los zapatos',
      definitionPt: 'corda fina para amarrar os sapatos',
      translationPt: 'cadarço, cordão', english: 'shoelace, cord', gender: 'm', topics: ['descriptions', 'home'],
      examples: [
        x('Se me rompió un ____.', 'cordón', 'Meu cadarço arrebentou.', 'pp'),
        x('Átate los ____ antes de correr.', 'cordones', 'Amarre os cadarços antes de correr.', 'i'),
        x('Tropezó con su propio ____.', 'cordón', 'Tropeçou no próprio cadarço.', 'pp'),
      ],
    }),
    s('desviar', 'verb', {
      definition: 'hacer cambiar de dirección',
      definitionPt: 'fazer mudar de direção',
      translationPt: 'desviar', english: 'to divert', topics: ['actions', 'transport'],
      examples: [
        x('____ el camino por las obras.', 'Desviaron', 'Desviaram o caminho por causa das obras.', 'pp'),
        x('No ____ la mirada.', 'desvíes', 'Não desvie o olhar.', 'i'),
        x('Un cartel puede ____ a cien peregrinos.', 'desviar', 'Uma placa pode desviar cem peregrinos.', 'inf'),
      ],
    }),
    s('impulsar', 'verb', {
      definition: 'empujar hacia adelante o ayudar a crecer',
      definitionPt: 'empurrar para a frente ou ajudar a crescer',
      translationPt: 'impulsionar', english: 'to drive, to boost', topics: ['actions', 'work'],
      synonyms: { frenar: 'frear' },
      examples: [
        x('El viento ____ la barca.', 'impulsa', 'O vento impulsiona o barco.'),
        x('La ruta ____ el turismo.', 'impulsó', 'A rota impulsionou o turismo.', 'pp'),
        x('Quieren ____ la música gallega.', 'impulsar', 'Querem impulsionar a música galega.', 'inf'),
      ],
    }),
    s('alojamiento', 'noun', {
      definition: 'lugar donde se duerme en un viaje',
      definitionPt: 'lugar onde se dorme numa viagem',
      translationPt: 'hospedagem, acomodação', english: 'accommodation, lodging', gender: 'm', topics: ['places'],
      examples: [
        x('Buscamos ____ para dos noches.', 'alojamiento', 'Procuramos hospedagem para duas noites.'),
        x('El ____ incluye desayuno.', 'alojamiento', 'A hospedagem inclui café da manhã.'),
        x('En julio no quedan ____.', 'alojamientos', 'Em julho não sobram hospedagens.'),
      ],
    }),
    s('posada', 'noun', {
      definition: 'hotel pequeño y sencillo, a menudo antiguo',
      definitionPt: 'hotel pequeno e simples, muitas vezes antigo',
      translationPt: 'pousada, estalagem', english: 'inn', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ tiene cuatro cuartos.', 'posada', 'A pousada tem quatro quartos.'),
        x('Pararon en una ____ del camino.', 'posada', 'Pararam numa pousada do caminho.', 'pp'),
        x('Las ____ antiguas tenían establo.', 'posadas', 'As pousadas antigas tinham estábulo.', 'im'),
      ],
    }),
    s('apóstol', 'noun', {
      definition: 'cada uno de los doce compañeros de Jesús',
      definitionPt: 'cada um dos doze companheiros de Jesus',
      translationPt: 'apóstolo', english: 'apostle', gender: 'm', topics: ['people'],
      examples: [
        x('Dicen que aquí está enterrado el ____.', 'apóstol', 'Dizem que aqui está enterrado o apóstolo.'),
        x('Doce ____ decoran la puerta.', 'apóstoles', 'Doze apóstolos decoram a porta.'),
        x('Abrazó la estatua del ____.', 'apóstol', 'Abraçou a estátua do apóstolo.', 'pp'),
      ],
    }),
    s('credencial', 'noun', {
      definition: 'documento que demuestra quién eres o qué puedes hacer',
      definitionPt: 'documento que mostra quem você é ou o que pode fazer',
      translationPt: 'credencial', english: 'credential, pass', gender: 'f', topics: ['descriptions', 'communication'],
      examples: [
        x('Enseña la ____ para entrar.', 'credencial', 'Mostre a credencial para entrar.', 'i'),
        x('Mi ____ está llena de sellos.', 'credencial', 'Minha credencial está cheia de carimbos.'),
        x('Las ____ cuestan dos euros.', 'credenciales', 'As credenciais custam dois euros.'),
      ],
    }),
    s('ampolla', 'noun', {
      definition: 'bolsa de líquido que sale en la piel al rozar',
      definitionPt: 'bolha de líquido que sai na pele pelo atrito',
      translationPt: 'bolha', english: 'blister', gender: 'f', topics: ['health'],
      examples: [
        x('Tengo una ____ en cada pie.', 'ampolla', 'Estou com uma bolha em cada pé.'),
        x('No te revientes las ____.', 'ampollas', 'Não estoure as bolhas.', 'i'),
        x('La ____ se curó en dos días.', 'ampolla', 'A bolha sarou em dois dias.', 'pp'),
      ],
    }),
    s('agotamiento', 'noun', {
      definition: 'cansancio total, sin más fuerzas',
      definitionPt: 'cansaço total, sem mais forças',
      translationPt: 'esgotamento, exaustão', english: 'exhaustion', gender: 'm', topics: ['health'],
      examples: [
        x('Lloró de ____.', 'agotamiento', 'Chorou de exaustão.', 'pp'),
        x('El ____ del suelo preocupa.', 'agotamiento', 'O esgotamento do solo preocupa.'),
        x('Trabajó hasta el ____.', 'agotamiento', 'Trabalhou até a exaustão.', 'pp'),
      ],
    }),
    s('litera', 'noun', {
      definition: 'dos camas, una encima de otra',
      definitionPt: 'duas camas, uma em cima da outra',
      translationPt: 'beliche', english: 'bunk bed', gender: 'f', topics: ['home'],
      examples: [
        x('Me tocó la ____ de arriba.', 'litera', 'Fiquei com o beliche de cima.', 'pp'),
        x('La ____ cruje toda la noche.', 'litera', 'O beliche range a noite toda.'),
        x('Duermen en ____ como marineros.', 'literas', 'Dormem em beliches como marinheiros.'),
      ],
    }),
    s('superación', 'noun', {
      definition: 'acción de vencer una dificultad y mejorar',
      definitionPt: 'ação de vencer uma dificuldade e melhorar',
      translationPt: 'superação', english: 'overcoming, self-improvement', gender: 'f', topics: ['actions', 'feelings'],
      examples: [
        x('Es un ejemplo de ____.', 'superación', 'É um exemplo de superação.'),
        x('La ____ del miedo lleva tiempo.', 'superación', 'A superação do medo leva tempo.'),
        x('Cuenta una historia de ____.', 'superación', 'Conta uma história de superação.'),
      ],
    }),
    s('caminante', 'noun', {
      definition: 'persona que anda por gusto o por necesidad',
      definitionPt: 'pessoa que anda por gosto ou por necessidade',
      translationPt: 'caminhante, andarilho', english: 'walker', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ saluda a las vacas.', 'caminante', 'O caminhante cumprimenta as vacas.'),
        x('Dos ____ pidieron agua.', 'caminantes', 'Dois caminhantes pediram água.', 'pp'),
        x('Una ____ coreana cantaba bajito.', 'caminante', 'Uma caminhante coreana cantava baixinho.', 'im'),
      ],
    }),
    s('cojear', 'verb', {
      definition: 'andar mal por un daño en un pie o pierna',
      definitionPt: 'andar mal por causa de um machucado no pé ou na perna',
      translationPt: 'mancar', english: 'to limp', topics: ['health'],
      examples: [
        x('____ desde el lunes.', 'Cojeo', 'Estou mancando desde segunda.'),
        x('El caballo ____ un poco.', 'cojeaba', 'O cavalo mancava um pouco.', 'im'),
        x('Llegó a la plaza ____.', 'cojeando', 'Chegou à praça mancando.'),
      ],
    }),
    s('ida', 'noun', {
      definition: 'viaje hacia un lugar, sin contar la vuelta',
      definitionPt: 'viagem até um lugar, sem contar a volta',
      translationPt: 'ida', english: 'outbound trip', gender: 'f', topics: ['transport'],
      antonym: ['vuelta', 'volta'],
      examples: [
        x('Compré solo la ____.', 'ida', 'Comprei só a ida.', 'pp'),
        x('Un billete de ____ y vuelta, por favor.', 'ida', 'Uma passagem de ida e volta, por favor.'),
        x('La ____ se me hizo corta.', 'ida', 'A ida me pareceu curta.', 'pp'),
      ],
    }),
    s('afrontar', 'verb', {
      definition: 'hacer cara a un problema o peligro',
      definitionPt: 'encarar um problema ou perigo',
      translationPt: 'enfrentar, encarar', english: 'to face', topics: ['actions', 'feelings'],
      synonyms: { enfrentar: 'enfrentar' }, antonym: ['evitar', 'evitar'],
      examples: [
        x('____ la enfermedad con humor.', 'Afrontó', 'Enfrentou a doença com humor.', 'pp'),
        x('Hay que ____ los gastos juntos.', 'afrontar', 'É preciso enfrentar as despesas juntos.', 'inf'),
        x('Cada día ____ nuevas dudas.', 'afrontan', 'Todo dia enfrentam novas dúvidas.'),
      ],
    }),
    s('padecer', 'verb', {
      definition: 'tener una enfermedad o pasar por algo malo',
      definitionPt: 'ter uma doença ou passar por algo ruim',
      translationPt: 'sofrer de, padecer', english: 'to suffer from', topics: ['health'],
      synonyms: { sufrir: 'sofrer' },
      examples: [
        x('____ del corazón.', 'Padece', 'Sofre do coração.'),
        x('____ hambre y frío.', 'Padecieron', 'Sofreram fome e frio.', 'pp'),
        x('Nadie debería ____ tanto.', 'padecer', 'Ninguém deveria sofrer tanto.', 'inf'),
      ],
    }),
    s('parroquia', 'noun', {
      definition: 'iglesia de un barrio o pueblo',
      definitionPt: 'igreja de um bairro ou cidadezinha',
      translationPt: 'paróquia', english: 'parish', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ ofrece sopa caliente.', 'parroquia', 'A paróquia oferece sopa quente.'),
        x('Se casaron en la ____ del barrio.', 'parroquia', 'Casaram-se na paróquia do bairro.', 'pp'),
        x('Hay tres ____ en el valle.', 'parroquias', 'Há três paróquias no vale.'),
      ],
    }),
    s('fortalecer', 'verb', {
      definition: 'dar más fuerza',
      definitionPt: 'dar mais força',
      translationPt: 'fortalecer', english: 'to strengthen', topics: ['actions', 'health'],
      antonym: ['debilitar', 'enfraquecer'],
      examples: [
        x('Nadar ____ la espalda.', 'fortalece', 'Nadar fortalece as costas.'),
        x('El viaje ____ su amistad.', 'fortaleció', 'A viagem fortaleceu a amizade deles.', 'pp'),
        x('Quiero ____ las piernas.', 'fortalecer', 'Quero fortalecer as pernas.'),
      ],
    }),
  ],
  ...santiagoTalk,
}
