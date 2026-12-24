import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { madridTalk } from '../phrases/b2-madrid.ts'

// City 79: Madrid. News, politics and big city life.

const s = spanishSense('B2')

export const phase79: Phase = {
  id: 'es:b2:29',
  number: 79,
  cefr: 'B2',
  city: 'Madri',
  region: 'Espanha',
  arrival: 'O quilômetro zero da Espanha fica numa placa no chão, e todo mundo quer pisar nela. Aqui se janta às dez, se discute futebol às onze e o jornal da manhã já está velho ao meio-dia. Respire: tem parque!',
  senses: [
    s('ayuntamiento', 'noun', {
      definition: 'grupo que gobierna una ciudad; también, su edificio',
      definitionPt: 'grupo que governa uma cidade; também, o seu prédio',
      translationPt: 'prefeitura', english: 'city hall', gender: 'm', topics: ['places', 'communication'],
      examples: [
        x('El ____ cerró la calle al tráfico.', 'ayuntamiento', 'A prefeitura fechou a rua ao trânsito.', 'pp'),
        x('Se casaron en el ____.', 'ayuntamiento', 'Casaram-se na prefeitura.', 'pp'),
        x('Los ____ pequeños no tienen dinero.', 'ayuntamientos', 'As prefeituras pequenas não têm dinheiro.'),
      ],
    }),
    s('diputado', 'noun', {
      definition: 'persona elegida para votar las leyes',
      definitionPt: 'pessoa eleita para votar as leis',
      translationPt: 'deputado', english: 'congressman, deputy', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ se durmió en directo.', 'diputado', 'O deputado dormiu ao vivo.', 'pp'),
        x('Una ____ dio el pecho en la sala.', 'diputada', 'Uma deputada amamentou na sala.', 'pp', { wrong: ['profesora', 'periodista', 'dentista'] }),
        x('Los ____ votan el jueves.', 'diputados', 'Os deputados votam na quinta.'),
      ],
    }),
    s('embajada', 'noun', {
      definition: 'oficina que representa a un país en otro',
      definitionPt: 'escritório que representa um país em outro',
      translationPt: 'embaixada', english: 'embassy', gender: 'f', topics: ['places'],
      examples: [
        x('Perdí el pasaporte y fui a la ____.', 'embajada', 'Perdi o passaporte e fui à embaixada.', 'pp'),
        x('La ____ cierra los viernes.', 'embajada', 'A embaixada fecha às sextas.'),
        x('Hay cien ____ en la capital.', 'embajadas', 'Há cem embaixadas na capital.'),
      ],
    }),
    s('embajador', 'noun', {
      definition: 'persona que representa a su país en otro',
      definitionPt: 'pessoa que representa o seu país em outro',
      translationPt: 'embaixador', english: 'ambassador', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ probó los churros.', 'embajador', 'O embaixador provou os churros.', 'pp'),
        x('La ____ habla seis idiomas.', 'embajadora', 'A embaixadora fala seis idiomas.', 'p', { wrong: ['bailarina', 'enfermera', 'viajera'] }),
        x('Los ____ cenaron juntos.', 'embajadores', 'Os embaixadores jantaram juntos.', 'pp'),
      ],
    }),
    s('titular', 'noun', {
      definition: 'frase grande que resume una noticia; también, jugador que empieza el partido',
      definitionPt: 'frase grande que resume uma notícia; também, jogador que começa o jogo',
      translationPt: 'manchete; titular', english: 'headline; starter', gender: 'm', topics: ['communication', 'sports'],
      examples: [
        x('Solo leí el ____.', 'titular', 'Só li a manchete.', 'pp'),
        x('Los ____ exageran siempre.', 'titulares', 'As manchetes sempre exageram.'),
        x('Es ____ desde los dieciocho años.', 'titular', 'É titular desde os dezoito anos.'),
      ],
    }),
    s('portada', 'noun', {
      definition: 'primera página de un periódico o revista',
      definitionPt: 'primeira página de um jornal ou revista',
      translationPt: 'capa, primeira página', english: 'front page, cover', gender: 'f', topics: ['communication'],
      examples: [
        x('Su foto salió en ____.', 'portada', 'A foto dela saiu na primeira página.', 'pp'),
        x('La ____ del disco es una sandía.', 'portada', 'A capa do disco é uma melancia.'),
        x('Compara las ____ cada mañana.', 'portadas', 'Compara as primeiras páginas toda manhã.'),
      ],
    }),
    s('redactor', 'noun', {
      definition: 'persona que escribe noticias o textos por trabajo',
      definitionPt: 'pessoa que escreve notícias ou textos por trabalho',
      translationPt: 'redator', english: 'editor, writer', gender: 'm', topics: ['work', 'communication'],
      examples: [
        x('El ____ escribió el texto en un taxi.', 'redactor', 'O redator escreveu o texto num táxi.', 'pp'),
        x('La ____ borró la última frase.', 'redactora', 'A redatora apagou a última frase.', 'pp', { wrong: ['bailarina', 'enfermera', 'viajera'] }),
        x('Buscan ____ con buen humor.', 'redactores', 'Procuram redatores com bom humor.'),
      ],
    }),
    s('redacción', 'noun', {
      definition: 'oficina donde se hace un periódico; también, texto escrito para la escuela',
      definitionPt: 'escritório onde se faz um jornal; também, texto escrito para a escola',
      translationPt: 'redação', english: 'newsroom; essay', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x('La ____ nunca apaga la luz.', 'redacción', 'A redação nunca apaga a luz.'),
        x('Escribió una ____ sobre su perro.', 'redacción', 'Escreveu uma redação sobre o cachorro.', 'pp'),
        x('Corrige veinte ____ al día.', 'redacciones', 'Corrige vinte redações por dia.'),
      ],
    }),
    s('reportero', 'noun', {
      definition: 'periodista que busca noticias en la calle',
      definitionPt: 'jornalista que procura notícias na rua',
      translationPt: 'repórter', english: 'reporter', gender: 'm', topics: ['work', 'communication'],
      examples: [
        x('El ____ salió volando con su paraguas.', 'reportero', 'O repórter saiu voando com o guarda-chuva.', 'pp'),
        x('Una ____ entrevistó al ladrón.', 'reportera', 'Uma repórter entrevistou o ladrão.', 'pp', { wrong: ['vecina', 'profesora', 'periodista'] }),
        x('Los ____ esperan bajo la lluvia.', 'reporteros', 'Os repórteres esperam na chuva.'),
      ],
    }),
    s('reportaje', 'noun', {
      definition: 'trabajo largo sobre un tema para la tele o la prensa',
      definitionPt: 'trabalho longo sobre um tema para a TV ou a imprensa',
      translationPt: 'reportagem', english: 'report, feature', gender: 'm', topics: ['communication'],
      examples: [
        x('Vi un ____ sobre los abuelos.', 'reportaje', 'Vi uma reportagem sobre os avós.', 'pp'),
        x('El ____ cambió su vida.', 'reportaje', 'A reportagem mudou a vida dele.', 'pp'),
        x('Hace ____ de viajes.', 'reportajes', 'Faz reportagens de viagem.'),
      ],
    }),
    s('corresponsal', 'noun', {
      definition: 'periodista que informa desde otro país o ciudad',
      definitionPt: 'jornalista que informa de outro país ou cidade',
      translationPt: 'correspondente', english: 'correspondent', gender: 'm', topics: ['work', 'communication'],
      examples: [
        x('Fue ____ en Moscú.', 'corresponsal', 'Foi correspondente em Moscou.', 'pp'),
        x('La ____ habla desde un tejado.', 'corresponsal', 'A correspondente fala de um telhado.'),
        x('Dos ____ comparten casa.', 'corresponsales', 'Dois correspondentes dividem casa.'),
      ],
    }),
    s('comunicado', 'noun', {
      definition: 'mensaje oficial para el público',
      definitionPt: 'mensagem oficial para o público',
      translationPt: 'comunicado', english: 'statement, press release', gender: 'm', topics: ['communication'],
      examples: [
        x('El club publicó un ____.', 'comunicado', 'O clube publicou um comunicado.', 'pp'),
        x('El ____ no explica nada.', 'comunicado', 'O comunicado não explica nada.'),
        x('Mandan tres ____ por semana.', 'comunicados', 'Mandam três comunicados por semana.'),
      ],
    }),
    s('portavoz', 'noun', {
      definition: 'persona que habla en nombre de un grupo',
      definitionPt: 'pessoa que fala em nome de um grupo',
      translationPt: 'porta-voz', english: 'spokesperson', gender: 'm', topics: ['communication', 'work'],
      examples: [
        x('El ____ no contestó la pregunta.', 'portavoz', 'O porta-voz não respondeu à pergunta.', 'pp'),
        x('Mi hija es la ____ de la clase.', 'portavoz', 'Minha filha é a porta-voz da turma.'),
        x('Los ____ salieron por detrás.', 'portavoces', 'Os porta-vozes saíram pelos fundos.', 'pp'),
      ],
    }),
    s('emisora', 'noun', {
      definition: 'empresa que hace programas para escuchar; también, su canal',
      definitionPt: 'empresa que faz programas para ouvir; também, o seu canal',
      translationPt: 'emissora, rádio', english: 'radio station', gender: 'f', topics: ['music', 'communication'],
      examples: [
        x('Pon la ____ de siempre.', 'emisora', 'Ponha a emissora de sempre.', 'i'),
        x('Trabaja en una ____ de barrio.', 'emisora', 'Trabalha numa rádio de bairro.'),
        x('Varias ____ pusieron la canción.', 'emisoras', 'Várias rádios tocaram a música.', 'pp'),
      ],
    }),
    s('cadena', 'noun', {
      definition: 'serie de aros de metal unidos; también, canal de televisión o grupo de tiendas',
      definitionPt: 'série de elos de metal unidos; também, canal de televisão ou grupo de lojas',
      translationPt: 'corrente; rede, canal', english: 'chain; TV network', gender: 'f', topics: ['descriptions', 'communication'],
      examples: [
        x('Se salió la ____ de la bici.', 'cadena', 'A corrente da bicicleta saiu.', 'pp'),
        x('Cambia de ____, por favor.', 'cadena', 'Mude de canal, por favor.', 'i'),
        x('Es una ____ de hoteles.', 'cadena', 'É uma rede de hotéis.'),
      ],
    }),
    s('programa', 'noun', {
      definition: 'espectáculo de radio o televisión; también, instrucciones para una computadora o plan',
      definitionPt: 'espetáculo de rádio ou televisão; também, instruções para um computador ou plano',
      translationPt: 'programa', english: 'show, program', gender: 'm', topics: ['communication', 'hobbies'],
      examples: [
        x('El ____ empieza a las nueve.', 'programa', 'O programa começa às nove.'),
        x('Instala el ____ otra vez.', 'programa', 'Instale o programa de novo.', 'i'),
        x('Los ____ de cocina me dan hambre.', 'programas', 'Os programas de culinária me dão fome.'),
      ],
    }),
    s('presentador', 'noun', {
      definition: 'persona que habla y guía un espectáculo de televisión',
      definitionPt: 'pessoa que fala e conduz um espetáculo de televisão',
      translationPt: 'apresentador', english: 'TV host, anchor', gender: 'm', topics: ['work', 'communication'],
      examples: [
        x('El ____ se rio en plena noticia.', 'presentador', 'O apresentador riu no meio da notícia.', 'pp'),
        x('La ____ leyó su propio despido.', 'presentadora', 'A apresentadora leu a própria demissão.', 'pp', { wrong: ['vecina', 'profesora', 'periodista'] }),
        x('Los ____ llegan a las cinco.', 'presentadores', 'Os apresentadores chegam às cinco.'),
      ],
    }),
    s('informativo', 'noun', {
      definition: 'espacio de radio o televisión que da las noticias',
      definitionPt: 'espaço de rádio ou televisão que dá as notícias',
      translationPt: 'telejornal, noticiário', english: 'news program', gender: 'm', topics: ['communication'],
      examples: [
        x('Cenamos viendo el ____.', 'informativo', 'Jantamos vendo o telejornal.'),
        x('El ____ abrió con el incendio.', 'informativo', 'O telejornal abriu com o incêndio.', 'pp'),
        x('Todos los ____ dicen lo mismo.', 'informativos', 'Todos os telejornais dizem a mesma coisa.'),
      ],
    }),
    s('censura', 'noun', {
      definition: 'control que prohíbe decir o publicar ciertas cosas',
      definitionPt: 'controle que proíbe dizer ou publicar certas coisas',
      translationPt: 'censura', english: 'censorship', gender: 'f', topics: ['communication'],
      antonym: ['libertad', 'liberdade'],
      examples: [
        x('La ____ cortó el beso.', 'censura', 'A censura cortou o beijo.', 'pp'),
        x('Escribía entre líneas para evitar la ____.', 'censura', 'Escrevia nas entrelinhas para evitar a censura.', 'im'),
        x('Luchó contra la ____ toda su vida.', 'censura', 'Lutou contra a censura a vida toda.', 'pp'),
      ],
    }),
    s('desmentir', 'verb', {
      definition: 'decir que algo publicado no es verdad',
      definitionPt: 'dizer que algo publicado não é verdade',
      translationPt: 'desmentir', english: 'to deny', topics: ['communication'],
      antonym: ['confirmar', 'confirmar'],
      examples: [
        x('El actor ____ su propia muerte.', 'desmintió', 'O ator desmentiu a própria morte.', 'pp'),
        x('Tuvieron que ____ la noticia.', 'desmentir', 'Tiveram que desmentir a notícia.', 'inf'),
        x('Los hechos lo ____.', 'desmienten', 'Os fatos o desmentem.'),
      ],
    }),
    s('manipulación', 'noun', {
      definition: 'acción de cambiar algo para engañar; también, uso con las manos',
      definitionPt: 'ação de mudar algo para enganar; também, uso com as mãos',
      translationPt: 'manipulação', english: 'manipulation; handling', gender: 'f', topics: ['communication', 'actions'],
      examples: [
        x('La foto es una ____.', 'manipulación', 'A foto é uma manipulação.'),
        x('Denuncian la ____ de los datos.', 'manipulación', 'Denunciam a manipulação dos dados.'),
        x('Hizo un curso de ____ de alimentos.', 'manipulación', 'Fez um curso de manipulação de alimentos.', 'pp'),
      ],
    }),
    s('parcial', 'adjective', {
      definition: 'incompleto; también, que no es justo porque prefiere a un lado',
      definitionPt: 'incompleto; também, que não é justo porque prefere um lado',
      translationPt: 'parcial', english: 'partial; biased', topics: ['descriptions', 'communication'],
      antonym: ['imparcial', 'imparcial'],
      examples: [
        x('Es una victoria ____.', 'parcial', 'É uma vitória parcial.'),
        x('El árbitro fue ____.', 'parcial', 'O árbitro foi parcial.', 'pp'),
        x('Son resultados ____.', 'parciales', 'São resultados parciais.'),
      ],
    }),
    s('difundir', 'verb', {
      definition: 'hacer que una noticia o idea llegue a mucha gente',
      definitionPt: 'fazer uma notícia ou ideia chegar a muita gente',
      translationPt: 'divulgar, difundir', english: 'to spread', topics: ['communication', 'actions'],
      examples: [
        x('____ el vídeo en minutos.', 'Difundieron', 'Divulgaram o vídeo em minutos.', 'pp'),
        x('No ____ rumores.', 'difundas', 'Não espalhe boatos.', 'i'),
        x('La radio ____ música local.', 'difunde', 'A rádio divulga música local.'),
      ],
    }),
    s('difusión', 'noun', {
      definition: 'acción de hacer llegar algo a mucha gente',
      definitionPt: 'ação de fazer algo chegar a muita gente',
      translationPt: 'divulgação, difusão', english: 'spread, broadcasting', gender: 'f', topics: ['communication'],
      examples: [
        x('El cartel tuvo mucha ____.', 'difusión', 'O cartaz teve muita divulgação.', 'pp'),
        x('Falta ____ de la cultura local.', 'difusión', 'Falta divulgação da cultura local.'),
        x('La ____ del vídeo es un delito.', 'difusión', 'A divulgação do vídeo é crime.'),
      ],
    }),
    s('tráfico', 'noun', {
      definition: 'movimiento de coches por la calle; también, venta ilegal',
      definitionPt: 'movimento de carros pela rua; também, venda ilegal',
      translationPt: 'trânsito; tráfico', english: 'traffic; trafficking', gender: 'm', topics: ['transport'],
      examples: [
        x('Hay mucho ____ a esta hora.', 'tráfico', 'Tem muito trânsito nesta hora.'),
        x('El ____ no baja ni de noche.', 'tráfico', 'O trânsito não diminui nem à noite.'),
        x('Luchan contra el ____ de animales.', 'tráfico', 'Lutam contra o tráfico de animais.'),
      ],
    }),
    s('prisa', 'noun', {
      definition: 'necesidad de hacer algo rápido',
      definitionPt: 'necessidade de fazer algo rápido',
      translationPt: 'pressa', english: 'hurry', gender: 'f', topics: ['time'],
      antonym: ['calma', 'calma'],
      examples: [
        x('Tengo ____, hablamos luego.', 'prisa', 'Estou com pressa, falamos depois.'),
        x('La ____ no deja ver la ciudad.', 'prisa', 'A pressa não deixa ver a cidade.'),
        x('Come sin ____.', 'prisas', 'Coma sem pressa.', 'i'),
      ],
    }),
    s('agenda', 'noun', {
      definition: 'libro o lista donde se apuntan citas; también, planes de alguien',
      definitionPt: 'livro ou lista onde se anotam compromissos; também, planos de alguém',
      translationPt: 'agenda', english: 'planner, schedule', gender: 'f', topics: ['time', 'descriptions'],
      examples: [
        x('Mi ____ está llena hasta mayo.', 'agenda', 'Minha agenda está cheia até maio.'),
        x('Apúntalo en la ____.', 'agenda', 'Anote na agenda.', 'i'),
        x('Perdió la ____ con todos los números.', 'agenda', 'Perdeu a agenda com todos os números.', 'pp'),
      ],
    }),
    s('rutina', 'noun', {
      definition: 'costumbre de hacer siempre lo mismo',
      definitionPt: 'costume de fazer sempre a mesma coisa',
      translationPt: 'rotina', english: 'routine', gender: 'f', topics: ['time'],
      examples: [
        x('La ____ empieza con un café.', 'rutina', 'A rotina começa com um café.'),
        x('Rompimos la ____ con un picnic.', 'rutina', 'Quebramos a rotina com um piquenique.', 'pp'),
        x('Cada barrio tiene sus ____.', 'rutinas', 'Cada bairro tem as suas rotinas.'),
      ],
    }),
    s('rutinario', 'adjective', {
      definition: 'que se hace siempre igual',
      definitionPt: 'que se faz sempre igual',
      translationPt: 'rotineiro', english: 'routine', topics: ['time', 'descriptions'],
      examples: [
        x('Fue un control ____.', 'rutinario', 'Foi um controle rotineiro.', 'pp'),
        x('Hace un trabajo ____.', 'rutinario', 'Faz um trabalho rotineiro.'),
        x('Son preguntas ____.', 'rutinarias', 'São perguntas rotineiras.'),
      ],
    }),
    s('estrés', 'noun', {
      definition: 'tensión por demasiado trabajo o problemas',
      definitionPt: 'tensão por excesso de trabalho ou problemas',
      translationPt: 'estresse', english: 'stress', gender: 'm', topics: ['health', 'feelings'],
      examples: [
        x('El ____ me quita el sueño.', 'estrés', 'O estresse me tira o sono.'),
        x('Se fue al campo por ____.', 'estrés', 'Foi para o campo por causa do estresse.', 'pp'),
        x('Regar plantas baja el ____.', 'estrés', 'Regar plantas diminui o estresse.'),
      ],
    }),
    s('estresado', 'adjective', {
      definition: 'que tiene mucha tensión por el trabajo o los problemas',
      definitionPt: 'que tem muita tensão por causa do trabalho ou dos problemas',
      translationPt: 'estressado', english: 'stressed', topics: ['feelings', 'health'],
      antonym: ['relajado', 'relaxado'],
      examples: [
        x('Estoy ____ por la mudanza.', 'estresado', 'Estou estressado com a mudança.'),
        x('La gente va ____ en el metro.', 'estresada', 'As pessoas andam estressadas no metrô.'),
        x('Vienen ____ y se van contentos.', 'estresados', 'Vêm estressados e vão embora contentes.'),
      ],
    }),
    s('forastero', 'noun', {
      definition: 'persona que viene de otro lugar',
      definitionPt: 'pessoa que vem de outro lugar',
      translationPt: 'forasteiro', english: 'outsider, stranger', gender: 'm', topics: ['people'],
      examples: [
        x('En Madrid nadie es ____.', 'forastero', 'Em Madri ninguém é forasteiro.'),
        x('Una ____ preguntó por el parque.', 'forastera', 'Uma forasteira perguntou pelo parque.', 'pp', { wrong: ['enfermera', 'viajera', 'vendedora'] }),
        x('Miraban a los ____ desde la ventana.', 'forasteros', 'Olhavam para os forasteiros da janela.', 'im'),
      ],
    }),
    s('acogedor', 'adjective', {
      definition: 'que hace sentir como en casa',
      definitionPt: 'que faz sentir-se em casa',
      translationPt: 'acolhedor', english: 'cozy, welcoming', topics: ['descriptions', 'home'],
      antonym: ['frío', 'frio'],
      examples: [
        x('Es un bar pequeño y ____.', 'acogedor', 'É um bar pequeno e acolhedor.'),
        x('La ciudad es muy ____.', 'acogedora', 'A cidade é muito acolhedora.'),
        x('Tienen cuartos ____.', 'acogedores', 'Têm quartos acolhedores.'),
      ],
    }),
    s('azotea', 'noun', {
      definition: 'parte plana en lo más alto de un edificio, donde se puede estar',
      definitionPt: 'parte plana no alto de um prédio, onde se pode ficar',
      translationPt: 'terraço, laje', english: 'rooftop', gender: 'f', topics: ['places', 'home'],
      examples: [
        x('Cenamos en la ____ con velas.', 'azotea', 'Jantamos no terraço com velas.', 'pp'),
        x('Desde la ____ se ve la sierra.', 'azotea', 'Do terraço se vê a serra.'),
        x('Tienden la ropa en las ____.', 'azoteas', 'Estendem a roupa nos terraços.'),
      ],
    }),
    s('sucesivamente', 'adverb', {
      definition: 'uno detrás de otro',
      definitionPt: 'um depois do outro',
      translationPt: 'sucessivamente', english: 'successively, one after another', topics: ['time'],
      examples: [
        x('Uno paga, otro invita, y así ____.', 'sucesivamente', 'Um paga, outro convida, e assim sucessivamente.'),
        x('Fue camarero, taxista y actor, ____.', 'sucesivamente', 'Foi garçom, taxista e ator, sucessivamente.', 'pp'),
        x('Las luces se apagaron ____.', 'sucesivamente', 'As luzes se apagaram sucessivamente.', 'pp'),
      ],
    }),
    s('radio', 'noun', {
      definition: 'aparato o medio para escuchar programas; también, distancia del centro al borde de un círculo',
      definitionPt: 'aparelho ou meio para ouvir programas; também, distância do centro à borda de um círculo',
      translationPt: 'rádio; raio', english: 'radio; radius', gender: 'f', topics: ['music', 'communication'],
      examples: [
        x('La ____ me despierta a las siete.', 'radio', 'O rádio me acorda às sete.'),
        x('Lo oí en la ____.', 'radio', 'Ouvi no rádio.', 'pp'),
        x('Hay tres ____ en el taller.', 'radios', 'Há três rádios na oficina.'),
      ],
    }),
    s('parque', 'noun', {
      definition: 'lugar con árboles y hierba en la ciudad',
      definitionPt: 'lugar com árvores e grama na cidade',
      translationPt: 'parque', english: 'park', gender: 'm', topics: ['places', 'nature'],
      examples: [
        x('El ____ tiene un lago con barcas.', 'parque', 'O parque tem um lago com barcos.'),
        x('Corro en el ____ al amanecer.', 'parque', 'Corro no parque ao amanhecer.'),
        x('Los ____ se llenan los domingos.', 'parques', 'Os parques enchem aos domingos.'),
      ],
    }),
    s('fútbol', 'noun', {
      definition: 'deporte de once contra once con un balón',
      definitionPt: 'esporte de onze contra onze com uma bola',
      translationPt: 'futebol', english: 'soccer', gender: 'm', topics: ['sports'],
      examples: [
        x('En la cena no se habla de ____.', 'fútbol', 'No jantar não se fala de futebol.'),
        x('El ____ divide a mi familia.', 'fútbol', 'O futebol divide a minha família.'),
        x('Juega al ____ los martes.', 'fútbol', 'Joga futebol às terças.'),
      ],
    }),
    s('club', 'noun', {
      definition: 'grupo de personas con un interés común, o su local',
      definitionPt: 'grupo de pessoas com um interesse comum, ou o seu local',
      translationPt: 'clube', english: 'club', gender: 'm', topics: ['people', 'sports'],
      examples: [
        x('El ____ vendió a su mejor jugador.', 'club', 'O clube vendeu o seu melhor jogador.', 'pp'),
        x('Fundamos un ____ de lectura.', 'club', 'Fundamos um clube de leitura.', 'pp'),
        x('Es socia del ____ desde niña.', 'club', 'É sócia do clube desde menina.'),
      ],
    }),
    s('camarada', 'noun', {
      definition: 'compañero de ideas, de trabajo o de armas',
      definitionPt: 'companheiro de ideias, de trabalho ou de armas',
      translationPt: 'camarada', english: 'comrade', gender: 'm', topics: ['people'],
      synonyms: { compañero: 'companheiro' },
      examples: [
        x('Un viejo ____ vino a verlo.', 'camarada', 'Um velho camarada veio vê-lo.', 'pp'),
        x('¡____, hoy invito yo!', 'Camaradas', 'Camaradas, hoje eu pago!'),
        x('Fue mi ____ en el ejército.', 'camarada', 'Foi meu camarada no exército.', 'pp'),
      ],
    }),
    s('alboroto', 'noun', {
      definition: 'ruido y desorden de mucha gente',
      definitionPt: 'barulho e desordem de muita gente',
      translationPt: 'alvoroço, algazarra', english: 'commotion, racket', gender: 'm', topics: ['descriptions', 'people'],
      synonyms: { jaleo: 'algazarra' }, antonym: ['silencio', 'silêncio'],
      examples: [
        x('¿Qué es ese ____ en la escalera?', 'alboroto', 'Que algazarra é essa na escada?'),
        x('Se armó un gran ____.', 'alboroto', 'Armou-se um grande alvoroço.', 'pp'),
        x('El ____ despertó al portero.', 'alboroto', 'A algazarra acordou o porteiro.', 'pp'),
      ],
    }),
    s('editorial', 'noun', {
      definition: 'empresa que publica libros',
      definitionPt: 'empresa que publica livros',
      translationPt: 'editora', english: 'publishing house', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x('La ____ rechazó la novela.', 'editorial', 'A editora recusou o romance.', 'pp'),
        x('Trabaja en una ____ infantil.', 'editorial', 'Trabalha numa editora infantil.'),
        x('Tres ____ quieren su libro.', 'editoriales', 'Três editoras querem o livro dela.'),
      ],
      note: 'El editorial (masculino) é o artigo de opinião do jornal.',
    }),
    s('publicación', 'noun', {
      definition: 'acción de sacar un texto al público; también, revista o mensaje en redes',
      definitionPt: 'ação de levar um texto ao público; também, revista ou postagem em redes',
      translationPt: 'publicação, postagem', english: 'publication, post', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ del libro se retrasó.', 'publicación', 'A publicação do livro atrasou.', 'pp'),
        x('Borró la ____ en un minuto.', 'publicación', 'Apagou a postagem em um minuto.', 'pp'),
        x('Lee ____ científicas.', 'publicaciones', 'Lê publicações científicas.'),
      ],
    }),
    s('sección', 'noun', {
      definition: 'cada una de las partes de un periódico, una tienda o un grupo',
      definitionPt: 'cada uma das partes de um jornal, de uma loja ou de um grupo',
      translationPt: 'seção', english: 'section', gender: 'f', topics: ['descriptions', 'communication'],
      examples: [
        x('Empiezo por la ____ de deportes.', 'sección', 'Começo pela seção de esportes.'),
        x('La ____ de quesos está al fondo.', 'sección', 'A seção de queijos fica no fundo.'),
        x('El examen tiene cuatro ____.', 'secciones', 'A prova tem quatro seções.'),
      ],
    }),
    s('filtración', 'noun', {
      definition: 'acción de contar un secreto a la prensa; también, paso de agua por una pared',
      definitionPt: 'ação de contar um segredo à imprensa; também, passagem de água por uma parede',
      translationPt: 'vazamento; infiltração', english: 'leak', gender: 'f', topics: ['communication', 'home'],
      examples: [
        x('La ____ vino de su equipo.', 'filtración', 'O vazamento veio da equipe dele.', 'pp'),
        x('Hay ____ en el techo.', 'filtraciones', 'Há infiltrações no teto.'),
        x('Investigan la ____ del examen.', 'filtración', 'Investigam o vazamento da prova.'),
      ],
    }),
    s('estresante', 'adjective', {
      definition: 'que causa mucha tensión',
      definitionPt: 'que causa muita tensão',
      translationPt: 'estressante', english: 'stressful', topics: ['feelings'],
      antonym: ['relajante', 'relaxante'],
      examples: [
        x('Mudarse es ____.', 'estresante', 'Mudar-se é estressante.'),
        x('Fue una semana ____.', 'estresante', 'Foi uma semana estressante.', 'pp'),
        x('Evita las reuniones ____.', 'estresantes', 'Evite as reuniões estressantes.', 'i'),
      ],
    }),
    s('objetividad', 'noun', {
      definition: 'capacidad de juzgar sin dejarse llevar por los gustos propios',
      definitionPt: 'capacidade de julgar sem se deixar levar pelos próprios gostos',
      translationPt: 'objetividade', english: 'objectivity', gender: 'f', topics: ['communication'],
      antonym: ['subjetividad', 'subjetividade'],
      examples: [
        x('Es difícil hablar de tu hijo con ____.', 'objetividad', 'É difícil falar do próprio filho com objetividade.'),
        x('La ____ total no existe.', 'objetividad', 'A objetividade total não existe.'),
        x('Perdió la ____ por amor.', 'objetividad', 'Perdeu a objetividade por amor.', 'pp'),
      ],
    }),
    s('imparcial', 'adjective', {
      definition: 'que juzga sin preferir a ningún lado',
      definitionPt: 'que julga sem preferir nenhum lado',
      translationPt: 'imparcial', english: 'impartial', topics: ['communication', 'people'],
      antonym: ['parcial', 'parcial'],
      examples: [
        x('Necesitamos un juez ____.', 'imparcial', 'Precisamos de um juiz imparcial.'),
        x('Una abuela nunca es ____.', 'imparcial', 'Uma avó nunca é imparcial.'),
        x('Pidieron observadores ____.', 'imparciales', 'Pediram observadores imparciais.', 'pp'),
      ],
    }),
    s('atasco', 'noun', {
      definition: 'gran cantidad de coches parados',
      definitionPt: 'grande quantidade de carros parados',
      translationPt: 'engarrafamento, congestionamento', english: 'traffic jam', gender: 'm', topics: ['transport'],
      examples: [
        x('Llegué tarde por un ____.', 'atasco', 'Cheguei tarde por causa de um engarrafamento.', 'pp'),
        x('Los ____ empiezan a las siete.', 'atascos', 'Os engarrafamentos começam às sete.'),
        x('En el ____ terminé el libro.', 'atasco', 'No engarrafamento terminei o livro.', 'pp'),
      ],
    }),
    s('noticiario', 'noun', {
      definition: 'espacio que cuenta lo que pasó en el día',
      definitionPt: 'espaço que conta o que aconteceu no dia',
      translationPt: 'noticiário, jornal', english: 'newscast', gender: 'm', topics: ['communication'],
      examples: [
        x('El ____ de las tres es corto.', 'noticiario', 'O noticiário das três é curto.'),
        x('Salí en el ____ cinco segundos.', 'noticiario', 'Apareci no noticiário por cinco segundos.', 'pp'),
        x('Dos ____ dieron el dato mal.', 'noticiarios', 'Dois noticiários deram o dado errado.', 'pp'),
      ],
    }),
  ],
  ...madridTalk,
}
