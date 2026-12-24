import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { veracruzTalk } from '../phrases/b1-veracruz.ts'

// City 50: Veracruz. The old gateway to the Atlantic: papers, luggage, ships and goodbyes.

const s = spanishSense('B1')

export const phase50: Phase = {
  id: 'es:b1:26',
  number: 50,
  cefr: 'B1',
  city: 'Veracruz',
  region: 'México',
  arrival: 'O último porto da América: cinco séculos de navios saíram daqui para a Espanha. Toma-se um café lechero batendo a colher no copo, o danzón toca na praça e o motorhome entra na fila do porto. Só falta uma coisa: a papelada.',
  senses: [
    s('aduana', 'noun', {
      definition: 'lugar donde revisan lo que entra y sale de un país',
      definitionPt: 'lugar onde revistam o que entra e sai de um país',
      translationPt: 'alfândega', english: 'customs', gender: 'f', topics: ['places', 'transport'],
      examples: [
        x('Nos pararon en la ____.', 'aduana', 'Pararam a gente na alfândega.', 'pp'),
        x('La ____ cierra a medianoche.', 'aduana', 'A alfândega fecha à meia-noite.'),
        x('Las ____ piden mil papeles.', 'aduanas', 'As alfândegas pedem mil papéis.'),
      ],
    }),
    s('equipaje', 'noun', {
      definition: 'maletas y bolsas de un viaje',
      definitionPt: 'malas e bolsas de uma viagem',
      translationPt: 'bagagem', english: 'luggage', gender: 'm', topics: ['transport'],
      examples: [
        x('Mi ____ cabe en una mochila.', 'equipaje', 'Minha bagagem cabe em uma mochila.'),
        x('Perdieron nuestro ____.', 'equipaje', 'Perderam a nossa bagagem.', 'pp'),
        x('Solo llevo ____ de mano.', 'equipaje', 'Só levo bagagem de mão.'),
      ],
    }),
    s('muelle', 'noun', {
      definition: 'lugar del puerto donde paran los barcos',
      definitionPt: 'lugar do porto onde param os navios',
      translationPt: 'cais, píer', english: 'dock, pier', gender: 'm', topics: ['places', 'transport'],
      examples: [
        x('El barco espera en el ____.', 'muelle', 'O navio espera no cais.'),
        x('Pescan desde el ____.', 'muelle', 'Pescam do cais.'),
        x('Los ____ huelen a sal y café.', 'muelles', 'Os cais cheiram a sal e café.'),
      ],
    }),
    s('crucero', 'noun', {
      definition: 'barco grande para viajes de placer',
      definitionPt: 'navio grande para viagens de lazer',
      translationPt: 'cruzeiro', english: 'cruise', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ trae tres mil turistas.', 'crucero', 'O cruzeiro traz três mil turistas.'),
        x('Mis suegros aman los ____.', 'cruceros', 'Meus sogros amam cruzeiros.'),
        x('Trabaja de músico en un ____.', 'crucero', 'Trabalha como músico em um cruzeiro.'),
      ],
    }),
    s('pasaje', 'noun', {
      definition: 'billete de viaje; también, parte de un texto',
      definitionPt: 'bilhete de viagem; também, parte de um texto',
      translationPt: 'passagem', english: 'ticket; passage', gender: 'm', topics: ['transport'],
      synonyms: { boleto: 'passagem' },
      examples: [
        x('Compré el ____ más barato.', 'pasaje', 'Comprei a passagem mais barata.', 'pp'),
        x('Los ____ se agotan en verano.', 'pasajes', 'As passagens se esgotam no verão.'),
        x('Leyó un ____ de la carta.', 'pasaje', 'Leu uma passagem da carta.', 'pp'),
      ],
      note: 'Na Espanha, billete; no México, boleto.',
    }),
    s('boleto', 'noun', {
      definition: 'papel para viajar o entrar a un espectáculo',
      definitionPt: 'papel para viajar ou entrar em um espetáculo',
      translationPt: 'passagem, ingresso', english: 'ticket', gender: 'm', topics: ['transport', 'hobbies'],
      synonyms: { entrada: 'ingresso' },
      examples: [
        x('¿Dónde dejé el ____?', 'boleto', 'Onde deixei a passagem?', 'pp'),
        x('Quedan dos ____ para hoy.', 'boletos', 'Restam dois ingressos para hoje.'),
        x('Muestre su ____, por favor.', 'boleto', 'Mostre a sua passagem, por favor.', 'i'),
      ],
      note: 'Falso amigo: boleto bancário não existe em espanhol; seria factura ou recibo.',
    }),
    s('permiso', 'noun', {
      definition: 'autorización para hacer algo',
      definitionPt: 'autorização para fazer algo',
      translationPt: 'permissão, licença', english: 'permission, permit', gender: 'm', topics: ['communication'],
      examples: [
        x('Necesito un ____ para el coche.', 'permiso', 'Preciso de uma permissão para o carro.'),
        x('Con ____, voy a pasar.', 'permiso', 'Com licença, vou passar.'),
        x('Los ____ tardan una semana.', 'permisos', 'As autorizações demoram uma semana.'),
      ],
    }),
    s('multa', 'noun', {
      definition: 'dinero que se paga como castigo',
      definitionPt: 'dinheiro que se paga como castigo',
      translationPt: 'multa', english: 'fine', gender: 'f', topics: ['money'],
      examples: [
        x('Me pusieron una ____.', 'multa', 'Levei uma multa.', 'pp'),
        x('La ____ es de mil pesos.', 'multa', 'A multa é de mil pesos.'),
        x('Colecciona ____ de tráfico.', 'multas', 'Coleciona multas de trânsito.'),
      ],
    }),
    s('carga', 'noun', {
      definition: 'lo que lleva un barco o camión',
      definitionPt: 'o que um navio ou caminhão leva',
      translationPt: 'carga', english: 'cargo, load', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ pesa veinte toneladas.', 'carga', 'A carga pesa vinte toneladas.'),
        x('Revisan la ____ con perros.', 'carga', 'Revistam a carga com cachorros.'),
        x('Los barcos traían ____ de seda.', 'cargas', 'Os navios traziam cargas de seda.', 'im'),
      ],
    }),
    s('contenedor', 'noun', {
      definition: 'caja enorme de metal para llevar cosas en barco',
      definitionPt: 'caixa enorme de metal para levar coisas de navio',
      translationPt: 'contêiner', english: 'container', gender: 'm', topics: ['transport'],
      examples: [
        x('La moto viaja en un ____.', 'contenedor', 'A moto viaja em um contêiner.'),
        x('Suben los ____ con una grúa.', 'contenedores', 'Sobem os contêineres com um guindaste.'),
        x('El ____ rojo es el nuestro.', 'contenedor', 'O contêiner vermelho é o nosso.'),
      ],
    }),
    s('favor', 'noun', {
      definition: 'ayuda que se da a alguien',
      definitionPt: 'ajuda que se dá a alguém',
      translationPt: 'favor', english: 'favor', gender: 'm', topics: ['people'],
      examples: [
        x('¿Me haces un ____?', 'favor', 'Você me faz um favor?'),
        x('Le debo varios ____.', 'favores', 'Devo vários favores a ele.'),
        x('Estoy a ____ de salir temprano.', 'favor', 'Sou a favor de sair cedo.'),
      ],
    }),
    s('partida', 'noun', {
      definition: 'acción de irse; también, cada juego',
      definitionPt: 'ação de ir embora; também, cada jogo',
      translationPt: 'partida', english: 'departure; game', gender: 'f', topics: ['transport', 'hobbies'],
      synonyms: { salida: 'saída' }, antonym: ['llegada', 'chegada'],
      examples: [
        x('La ____ es al amanecer.', 'partida', 'A partida é ao amanhecer.'),
        x('Jugamos una ____ de dominó.', 'partida', 'Jogamos uma partida de dominó.'),
        x('Perdí tres ____ seguidas.', 'partidas', 'Perdi três partidas seguidas.', 'pp'),
      ],
      note: 'Partida de futebol é partido.',
    }),
    s('llegada', 'noun', {
      definition: 'acción de alcanzar un lugar',
      definitionPt: 'ação de alcançar um lugar',
      translationPt: 'chegada', english: 'arrival', gender: 'f', topics: ['transport'],
      antonym: ['salida', 'saída'],
      examples: [
        x('La ____ está prevista para las seis.', 'llegada', 'A chegada está prevista para as seis.'),
        x('Nos recibieron a la ____.', 'llegada', 'Eles nos receberam na chegada.', 'pp'),
        x('Mira la pantalla de ____.', 'llegadas', 'Olhe o painel de chegadas.', 'i'),
      ],
    }),
    s('retraso', 'noun', {
      definition: 'tiempo que algo tarda de más',
      definitionPt: 'tempo que algo demora a mais',
      translationPt: 'atraso', english: 'delay', gender: 'm', topics: ['time'],
      examples: [
        x('El barco lleva dos días de ____.', 'retraso', 'O navio está com dois dias de atraso.'),
        x('Perdón por el ____.', 'retraso', 'Desculpe o atraso.'),
        x('Los ____ son normales aquí.', 'retrasos', 'Os atrasos são normais aqui.'),
      ],
    }),
    s('inmigrante', 'noun', {
      definition: 'persona que llega a vivir a otro país',
      definitionPt: 'pessoa que chega para morar em outro país',
      translationPt: 'imigrante', english: 'immigrant', gender: 'm', topics: ['people'],
      examples: [
        x('Mi bisabuelo fue ____.', 'inmigrante', 'Meu bisavô foi imigrante.', 'pp'),
        x('Los ____ entraban por este puerto.', 'inmigrantes', 'Os imigrantes entravam por este porto.', 'im'),
        x('Es una canción de un ____ gallego.', 'inmigrante', 'É uma canção de um imigrante galego.'),
      ],
    }),
    s('patria', 'noun', {
      definition: 'país donde uno nació',
      definitionPt: 'país onde a pessoa nasceu',
      translationPt: 'pátria', english: 'homeland', gender: 'f', topics: ['places'],
      examples: [
        x('Lloró al dejar su ____.', 'patria', 'Chorou ao deixar a pátria.', 'pp'),
        x('Mi ____ es donde está mi gente.', 'patria', 'Minha pátria é onde está a minha gente.'),
        x('Tiene dos ____ y un perro.', 'patrias', 'Tem duas pátrias e um cachorro.'),
      ],
    }),
    s('transporte', 'noun', {
      definition: 'acción o medio de llevar personas o cosas',
      definitionPt: 'ação ou meio de levar pessoas ou coisas',
      translationPt: 'transporte', english: 'transportation', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ del coche cuesta caro.', 'transporte', 'O transporte do carro custa caro.'),
        x('Uso el ____ público.', 'transporte', 'Uso o transporte público.'),
        x('Hay pocos ____ de noche.', 'transportes', 'Há poucos transportes à noite.'),
      ],
    }),
    s('aviso', 'noun', {
      definition: 'noticia o señal para informar a alguien',
      definitionPt: 'notícia ou sinal para informar alguém',
      translationPt: 'aviso', english: 'notice, warning', gender: 'm', topics: ['communication'],
      examples: [
        x('Salió sin ____.', 'aviso', 'Saiu sem aviso.', 'pp'),
        x('Lea los ____ del puerto.', 'avisos', 'Leia os avisos do porto.', 'i'),
        x('El último ____ es a las cinco.', 'aviso', 'O último aviso é às cinco.'),
      ],
    }),
    s('trámite', 'noun', {
      definition: 'paso oficial con papeles para conseguir algo',
      definitionPt: 'passo oficial com papéis para conseguir algo',
      translationPt: 'trâmite, burocracia', english: 'paperwork, procedure', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ tarda tres horas.', 'trámite', 'A burocracia demora três horas.'),
        x('Odio los ____.', 'trámites', 'Odeio burocracia.'),
        x('Falta un solo ____.', 'trámite', 'Falta só um trâmite.'),
      ],
    }),
    s('requisito', 'noun', {
      definition: 'condición necesaria para algo',
      definitionPt: 'condição necessária para algo',
      translationPt: 'requisito', english: 'requirement', gender: 'm', topics: ['work'],
      examples: [
        x('El pasaporte es un ____.', 'requisito', 'O passaporte é um requisito.'),
        x('No cumple los ____.', 'requisitos', 'Não cumpre os requisitos.'),
        x('Hay un ____ nuevo.', 'requisito', 'Há um requisito novo.'),
      ],
    }),
    s('oportunidad', 'noun', {
      definition: 'buen momento para hacer algo',
      definitionPt: 'bom momento para fazer algo',
      translationPt: 'oportunidade', english: 'opportunity', gender: 'f', topics: ['time'],
      examples: [
        x('Es la ____ de mi vida.', 'oportunidad', 'É a oportunidade da minha vida.'),
        x('Dame otra ____.', 'oportunidad', 'Me dê outra oportunidade.', 'i'),
        x('Las ____ pasan rápido.', 'oportunidades', 'As oportunidades passam rápido.'),
      ],
    }),
    s('paquete', 'noun', {
      definition: 'caja o cosa envuelta que se manda',
      definitionPt: 'caixa ou coisa embrulhada que se manda',
      translationPt: 'pacote', english: 'package', gender: 'm', topics: ['communication'],
      examples: [
        x('Llegó un ____ sin remitente.', 'paquete', 'Chegou um pacote sem remetente.', 'pp'),
        x('Abra el ____, por favor.', 'paquete', 'Abra o pacote, por favor.', 'i'),
        x('Manda ____ a su familia.', 'paquetes', 'Manda pacotes para a família.'),
      ],
    }),
    s('declaración', 'noun', {
      definition: 'lo que alguien dice o escribe de forma oficial',
      definitionPt: 'o que alguém diz ou escreve de forma oficial',
      translationPt: 'declaração', english: 'statement, declaration', gender: 'f', topics: ['communication'],
      examples: [
        x('Llene la ____ de bienes.', 'declaración', 'Preencha a declaração de bens.', 'i'),
        x('La ____ tiene tres páginas.', 'declaración', 'A declaração tem três páginas.'),
        x('Sus ____ salieron en la prensa.', 'declaraciones', 'As declarações dele saíram na imprensa.', 'pp'),
      ],
    }),
    s('camioneta', 'noun', {
      definition: 'vehículo más grande que un coche, para carga o familia',
      definitionPt: 'veículo maior que um carro, para carga ou família',
      translationPt: 'caminhonete', english: 'pickup truck, van', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ no arranca.', 'camioneta', 'A caminhonete não pega.'),
        x('Caben ocho en la ____.', 'camioneta', 'Cabem oito na caminhonete.'),
        x('Las ____ suben primero al barco.', 'camionetas', 'As caminhonetes sobem primeiro no navio.'),
      ],
    }),
    s('identificación', 'noun', {
      definition: 'documento que dice quién eres',
      definitionPt: 'documento que diz quem você é',
      translationPt: 'identificação, documento', english: 'identification', gender: 'f', topics: ['communication'],
      examples: [
        x('Muestre una ____.', 'identificación', 'Mostre um documento.', 'i'),
        x('Sin ____ no se entra.', 'identificación', 'Sem identificação não se entra.'),
        x('Revisan las ____ una por una.', 'identificaciones', 'Verificam as identificações uma por uma.'),
      ],
    }),
    s('zarpar', 'verb', {
      definition: 'salir un barco del puerto',
      definitionPt: 'um navio sair do porto',
      translationPt: 'zarpar', english: 'to set sail', topics: ['transport'],
      examples: [
        x('El barco ____ al amanecer.', 'zarpa', 'O navio zarpa ao amanhecer.'),
        x('____ mañana rumbo a Canarias.', 'Zarpamos', 'Zarpamos amanhã rumo às Canárias.'),
        x('____ sin nosotros.', 'Zarpó', 'Zarpou sem nós.', 'pp'),
      ],
    }),
    s('embarcar', 'verb', {
      definition: 'subir a un barco o avión',
      definitionPt: 'subir em um navio ou avião',
      translationPt: 'embarcar', english: 'to board', topics: ['transport'],
      synonyms: { abordar: 'embarcar' },
      examples: [
        x('____ a las siete.', 'Embarcamos', 'Embarcamos às sete.'),
        x('Ya ____ los coches.', 'embarcaron', 'Já embarcaram os carros.', 'pp'),
        x('Hay que ____ una hora antes.', 'embarcar', 'É preciso embarcar uma hora antes.', 'inf'),
      ],
    }),
    s('abordar', 'verb', {
      definition: 'subir a un avión o barco; también, tratar un tema',
      definitionPt: 'subir em um avião ou navio; também, tratar de um tema',
      translationPt: 'embarcar; abordar', english: 'to board; to address', topics: ['transport', 'communication'],
      synonyms: { embarcar: 'embarcar' },
      examples: [
        x('Los pasajeros ____ por la puerta dos.', 'abordan', 'Os passageiros embarcam pelo portão dois.'),
        x('El libro ____ la emigración.', 'aborda', 'O livro aborda a emigração.'),
        x('Vamos a ____ ese tema mañana.', 'abordar', 'Vamos abordar esse tema amanhã.', 'inf'),
      ],
    }),
    s('ayuda', 'noun', {
      definition: 'lo que se hace por alguien que lo necesita',
      definitionPt: 'o que se faz por alguém que precisa',
      translationPt: 'ajuda', english: 'help', gender: 'f', topics: ['people'],
      synonyms: { apoyo: 'apoio' },
      examples: [
        x('Necesito ____ con las maletas.', 'ayuda', 'Preciso de ajuda com as malas.'),
        x('Gracias por su ____.', 'ayuda', 'Obrigado pela sua ajuda.'),
        x('Pidió ____ a gritos.', 'ayuda', 'Pediu ajuda aos gritos.', 'pp'),
      ],
    }),
    s('trasladar', 'verb', {
      definition: 'llevar algo o a alguien de un lugar a otro',
      definitionPt: 'levar algo ou alguém de um lugar para outro',
      translationPt: 'transferir, transportar', english: 'to move, to transfer', topics: ['transport'],
      synonyms: { mover: 'mover' },
      examples: [
        x('____ los contenedores de noche.', 'Trasladan', 'Transportam os contêineres à noite.'),
        x('Me ____ a otra oficina.', 'trasladaron', 'Fui transferido para outro escritório.', 'pp'),
        x('Es caro ____ un barco.', 'trasladar', 'É caro transportar um barco.', 'inf'),
      ],
    }),
    s('autorizar', 'verb', {
      definition: 'dar permiso de forma oficial',
      definitionPt: 'dar permissão de forma oficial',
      translationPt: 'autorizar', english: 'to authorize', topics: ['communication'],
      synonyms: { permitir: 'permitir' }, antonym: ['prohibir', 'proibir'],
      examples: [
        x('La capitanía ____ la salida.', 'autoriza', 'A capitania autoriza a saída.'),
        x('¿Quién ____ esto?', 'autorizó', 'Quem autorizou isto?', 'pp'),
        x('No me ____ a pasar.', 'autorizan', 'Não me autorizam a passar.'),
      ],
    }),
    s('registrar', 'verb', {
      definition: 'buscar en algo con cuidado; también, escribir en una lista oficial',
      definitionPt: 'procurar em algo com cuidado; também, escrever em uma lista oficial',
      translationPt: 'revistar; registrar', english: 'to search; to register', topics: ['work'],
      examples: [
        x('El agente ____ toda la camioneta.', 'registró', 'O agente revistou a caminhonete toda.', 'pp'),
        x('____ cada barco que entra.', 'Registran', 'Registram cada navio que entra.'),
        x('Tengo que ____ mi equipaje.', 'registrar', 'Tenho que registrar a minha bagagem.', 'inf'),
      ],
    }),
    s('obligar', 'verb', {
      definition: 'hacer que alguien haga algo sin querer',
      definitionPt: 'fazer alguém fazer algo sem querer',
      translationPt: 'obrigar', english: 'to force', topics: ['actions'],
      examples: [
        x('Nadie te ____.', 'obliga', 'Ninguém te obriga.'),
        x('Me ____ a abrir la maleta.', 'obligaron', 'Eles me obrigaram a abrir a mala.', 'pp'),
        x('No puedes ____ a un gato.', 'obligar', 'Você não pode obrigar um gato.', 'inf'),
      ],
    }),
    s('permanecer', 'verb', {
      definition: 'seguir en un lugar o estado',
      definitionPt: 'continuar em um lugar ou estado',
      translationPt: 'permanecer', english: 'to remain, to stay', topics: ['actions'],
      synonyms: { quedarse: 'ficar' },
      examples: [
        x('____ sentado, por favor.', 'Permanezca', 'Permaneça sentado, por favor.', 's'),
        x('El barco ____ dos días aquí.', 'permanece', 'O navio permanece dois dias aqui.'),
        x('____ en silencio.', 'Permanecieron', 'Permaneceram em silêncio.', 'pp'),
      ],
    }),
    s('aprovechar', 'verb', {
      definition: 'usar bien algo o una ocasión',
      definitionPt: 'usar bem algo ou uma ocasião',
      translationPt: 'aproveitar', english: 'to take advantage of', topics: ['actions'],
      antonym: ['desperdiciar', 'desperdiçar'],
      examples: [
        x('____ el viento.', 'Aprovecha', 'Aproveite o vento.', 'i'),
        x('____ para dormir.', 'Aproveché', 'Aproveitei para dormir.', 'pp'),
        x('¡Que ____!', 'aproveche', 'Bom apetite!', 's'),
      ],
      note: '¡Que aproveche! ou ¡Buen provecho! = bom apetite.',
    }),
    s('insistir', 'verb', {
      definition: 'pedir o decir algo muchas veces',
      definitionPt: 'pedir ou dizer algo muitas vezes',
      translationPt: 'insistir', english: 'to insist', topics: ['communication'],
      examples: [
        x('Si ____, tomo otro café.', 'insistes', 'Se você insiste, tomo outro café.'),
        x('____ en pagar la cuenta.', 'Insistió', 'Insistiu em pagar a conta.', 'pp'),
        x('No vale la pena ____.', 'insistir', 'Não vale a pena insistir.', 'inf'),
      ],
    }),
    s('obtener', 'verb', {
      definition: 'conseguir algo',
      definitionPt: 'conseguir algo',
      translationPt: 'obter', english: 'to obtain', topics: ['actions'],
      synonyms: { conseguir: 'conseguir' },
      examples: [
        x('____ el permiso en un día.', 'Obtuvo', 'Obteve a permissão em um dia.', 'pp'),
        x('¿Dónde se ____ este sello?', 'obtiene', 'Onde se obtém este carimbo?'),
        x('Es difícil ____ una visa.', 'obtener', 'É difícil obter um visto.', 'inf'),
      ],
    }),
    s('ingresar', 'verb', {
      definition: 'entrar en un lugar o institución; también, poner dinero en el banco',
      definitionPt: 'entrar em um lugar ou instituição; também, pôr dinheiro no banco',
      translationPt: 'ingressar, entrar; depositar', english: 'to enter; to deposit', topics: ['actions', 'money'],
      synonyms: { entrar: 'entrar' },
      examples: [
        x('____ al país en 1950.', 'Ingresó', 'Entrou no país em 1950.', 'pp'),
        x('No pueden ____ con comida.', 'ingresar', 'Não podem entrar com comida.', 'inf'),
        x('____ el dinero en la cuenta.', 'Ingresé', 'Depositei o dinheiro na conta.', 'pp'),
      ],
    }),
    s('marítimo', 'adjective', {
      definition: 'del mar',
      definitionPt: 'do mar',
      translationPt: 'marítimo', english: 'maritime', topics: ['nature'],
      examples: [
        x('Es una ruta ____ muy antigua.', 'marítima', 'É uma rota marítima muito antiga.'),
        x('El transporte ____ es lento.', 'marítimo', 'O transporte marítimo é lento.'),
        x('Los paseos ____ se llenan al atardecer.', 'marítimos', 'As avenidas à beira-mar se enchem ao entardecer.'),
      ],
    }),
    s('prohibido', 'adjective', {
      definition: 'que no se puede hacer',
      definitionPt: 'que não se pode fazer',
      translationPt: 'proibido', english: 'forbidden', topics: ['communication'],
      antonym: ['permitido', 'permitido'],
      examples: [
        x('Está ____ nadar aquí.', 'prohibido', 'É proibido nadar aqui.'),
        x('Hay frutas ____ en el barco.', 'prohibidas', 'Há frutas proibidas no navio.'),
        x('Es una zona ____.', 'prohibida', 'É uma zona proibida.'),
      ],
    }),
    s('válido', 'adjective', {
      definition: 'que sirve de forma oficial',
      definitionPt: 'que serve de forma oficial',
      translationPt: 'válido', english: 'valid', topics: ['communication'],
      examples: [
        x('Su pasaporte no es ____.', 'válido', 'Seu passaporte não é válido.'),
        x('La visa es ____ por un año.', 'válida', 'O visto é válido por um ano.'),
        x('Los boletos son ____ hasta el domingo.', 'válidos', 'As passagens são válidas até domingo.'),
      ],
    }),
    s('pendiente', 'adjective', {
      definition: 'que falta por hacer o resolver',
      definitionPt: 'que falta fazer ou resolver',
      translationPt: 'pendente', english: 'pending', topics: ['work'],
      examples: [
        x('Tenemos una charla ____.', 'pendiente', 'Temos uma conversa pendente.'),
        x('Queda un pago ____.', 'pendiente', 'Resta um pagamento pendente.'),
        x('Hay dos asuntos ____.', 'pendientes', 'Há dois assuntos pendentes.'),
      ],
      note: 'Na Espanha, pendientes são também "brincos" (aretes na América).',
    }),
    s('obligatorio', 'adjective', {
      definition: 'que hay que hacer sin elección',
      definitionPt: 'que é preciso fazer sem escolha',
      translationPt: 'obrigatório', english: 'mandatory', topics: ['communication'],
      antonym: ['voluntario', 'voluntário'],
      examples: [
        x('El cinturón es ____.', 'obligatorio', 'O cinto é obrigatório.'),
        x('La visita médica es ____.', 'obligatoria', 'A consulta médica é obrigatória.'),
        x('Los chalecos son ____.', 'obligatorios', 'Os coletes são obrigatórios.'),
      ],
    }),
    s('ajeno', 'adjective', {
      definition: 'que es de otra persona',
      definitionPt: 'que é de outra pessoa',
      translationPt: 'alheio, dos outros', english: 'someone else\'s', topics: ['people'],
      antonym: ['propio', 'próprio'],
      examples: [
        x('No toques lo ____.', 'ajeno', 'Não mexa no que é dos outros.', 's'),
        x('Llora en bodas ____.', 'ajenas', 'Chora em casamentos alheios.'),
        x('Llevaba una maleta ____.', 'ajena', 'Levava uma mala alheia.', 'im'),
      ],
    }),
    s('cartel', 'noun', {
      definition: 'papel grande con un anuncio',
      definitionPt: 'papel grande com um anúncio',
      translationPt: 'cartaz, placa', english: 'poster, sign', gender: 'm', topics: ['communication'],
      examples: [
        x('El ____ dice "cerrado".', 'cartel', 'A placa diz "fechado".'),
        x('Pegaron ____ por todo el puerto.', 'carteles', 'Colaram cartazes por todo o porto.', 'pp'),
        x('Sigue los ____ azules.', 'carteles', 'Siga as placas azuis.', 'i'),
      ],
    }),
    s('revisión', 'noun', {
      definition: 'acción de mirar algo con cuidado',
      definitionPt: 'ação de olhar algo com cuidado',
      translationPt: 'revisão, vistoria', english: 'check, inspection', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ del coche es gratis.', 'revisión', 'A vistoria do carro é gratuita.'),
        x('Pasamos tres ____.', 'revisiones', 'Passamos por três vistorias.', 'pp'),
        x('El motor necesita una ____.', 'revisión', 'O motor precisa de uma revisão.'),
      ],
    }),
    s('personal', 'adjective', {
      definition: 'de una sola persona, privado',
      definitionPt: 'de uma só pessoa, privado',
      translationPt: 'pessoal', english: 'personal', topics: ['people'],
      examples: [
        x('Es un objeto ____.', 'personal', 'É um objeto pessoal.'),
        x('No es nada ____.', 'personal', 'Não é nada pessoal.'),
        x('Declare sus objetos ____.', 'personales', 'Declare os seus objetos pessoais.', 'i'),
      ],
    }),
    s('seguridad', 'noun', {
      definition: 'estado de estar sin peligro; también, confianza',
      definitionPt: 'estado de estar sem perigo; também, confiança',
      translationPt: 'segurança', english: 'safety, security', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Es por su ____.', 'seguridad', 'É para a sua segurança.'),
        x('Habla con mucha ____.', 'seguridad', 'Fala com muita segurança.'),
        x('Pase por el control de ____.', 'seguridad', 'Passe pelo controle de segurança.', 'i'),
      ],
    }),
    s('depósito', 'noun', {
      definition: 'lugar para guardar cosas; también, dinero que se entrega antes',
      definitionPt: 'lugar para guardar coisas; também, dinheiro que se entrega antes',
      translationPt: 'depósito', english: 'warehouse; deposit', gender: 'm', topics: ['places', 'money'],
      examples: [
        x('Dejamos un ____ de cien dólares.', 'depósito', 'Deixamos um depósito de cem dólares.', 'pp'),
        x('La carga está en el ____.', 'depósito', 'A carga está no depósito.'),
        x('Los ____ del puerto son enormes.', 'depósitos', 'Os depósitos do porto são enormes.'),
      ],
    }),
    s('recorrido', 'noun', {
      definition: 'camino que se hace de un punto a otro',
      definitionPt: 'caminho que se faz de um ponto a outro',
      translationPt: 'percurso, trajeto', english: 'route, tour', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ dura once días.', 'recorrido', 'O percurso dura onze dias.'),
        x('Hicimos un ____ por el fuerte.', 'recorrido', 'Fizemos um passeio pelo forte.', 'pp'),
        x('Hay dos ____ posibles.', 'recorridos', 'Há dois percursos possíveis.'),
      ],
    }),
  ],
  ...veracruzTalk,
}
