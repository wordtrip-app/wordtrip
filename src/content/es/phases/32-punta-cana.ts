import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { puntaCanaTalk } from '../phrases/b1-punta-cana.ts'

// City 32: Punta Cana. A beach hotel under the palms: booking, comfort, service and complaints.

const s = spanishSense('B1')

export const phase32: Phase = {
  id: 'es:b1:08',
  number: 32,
  cefr: 'B1',
  city: 'Punta Cana',
  region: 'República Dominicana',
  arrival: 'O motorhome ganha folga e você, um quarto de hotel com vista para os coqueiros. Tem piscina, bufê e música às sete da manhã. É hora de saber reservar, pedir, agradecer e, se o chuveiro pingar, reclamar com educação.',
  senses: [
    s('recepción', 'noun', {
      definition: 'lugar de un hotel donde nos dan la llave',
      definitionPt: 'lugar de um hotel onde nos dão a chave',
      translationPt: 'recepção', english: 'reception', gender: 'f', topics: ['places'],
      examples: [
        x('Pregunte en la ____.', 'recepción', 'Pergunte na recepção.', 'i'),
        x('La ____ abre toda la noche.', 'recepción', 'A recepção abre a noite toda.'),
        x('Dejé la llave en ____.', 'recepción', 'Deixei a chave na recepção.', 'pp'),
      ],
    }),
    s('reserva', 'noun', {
      definition: 'acuerdo para guardar una mesa o una habitación; también, lugar natural protegido',
      definitionPt: 'acordo para guardar uma mesa ou um quarto; também, lugar natural protegido',
      translationPt: 'reserva', english: 'reservation; reserve', gender: 'f', topics: ['transport', 'nature'],
      examples: [
        x('Tengo una ____ a nombre de Souza.', 'reserva', 'Tenho uma reserva no nome de Souza.'),
        x('Cancelaron las ____ de enero.', 'reservas', 'Cancelaram as reservas de janeiro.', 'pp'),
        x('Es una ____ natural.', 'reserva', 'É uma reserva natural.'),
      ],
    }),
    s('huésped', 'noun', {
      definition: 'persona que duerme en un hotel o en casa de otro',
      definitionPt: 'pessoa que dorme em um hotel ou na casa de outro',
      translationPt: 'hóspede', english: 'guest', gender: 'm', topics: ['people', 'transport'],
      examples: [
        x('El ____ del cuarto diez canta de noche.', 'huésped', 'O hóspede do quarto dez canta à noite.'),
        x('Los ____ desayunan hasta las diez.', 'huéspedes', 'Os hóspedes tomam café até as dez.'),
        x('Somos ____ del hotel.', 'huéspedes', 'Somos hóspedes do hotel.'),
      ],
    }),
    s('piscina', 'noun', {
      definition: 'lugar con agua para nadar',
      definitionPt: 'lugar com água para nadar',
      translationPt: 'piscina', english: 'swimming pool', gender: 'f', topics: ['places', 'hobbies'],
      examples: [
        x('La ____ cierra a las ocho.', 'piscina', 'A piscina fecha às oito.'),
        x('Los niños no salen de la ____.', 'piscina', 'As crianças não saem da piscina.'),
        x('El hotel tiene cinco ____.', 'piscinas', 'O hotel tem cinco piscinas.'),
      ],
      note: 'No México, alberca; na Argentina, pileta.',
    }),
    s('ascensor', 'noun', {
      definition: 'máquina que nos sube y baja en un edificio',
      definitionPt: 'máquina que nos sobe e desce em um prédio',
      translationPt: 'elevador', english: 'elevator', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ no funciona.', 'ascensor', 'O elevador não funciona.'),
        x('Nos quedamos en el ____ una hora.', 'ascensor', 'Ficamos uma hora no elevador.', 'pp'),
        x('Los ____ están a la derecha.', 'ascensores', 'Os elevadores ficam à direita.'),
      ],
      note: 'Em boa parte da América Latina se diz elevador, como em português.',
    }),
    s('turista', 'noun', {
      definition: 'persona que viaja para conocer lugares',
      definitionPt: 'pessoa que viaja para conhecer lugares',
      translationPt: 'turista', english: 'tourist', gender: 'm', topics: ['people', 'transport'],
      examples: [
        x('El ____ se puso rojo como un tomate.', 'turista', 'O turista ficou vermelho como um tomate.', 'pp'),
        x('Los ____ piden otro mojito.', 'turistas', 'Os turistas pedem outro mojito.'),
        x('Aquí todos somos ____.', 'turistas', 'Aqui todos somos turistas.'),
      ],
    }),
    s('turismo', 'noun', {
      definition: 'actividad de viajar por placer',
      definitionPt: 'atividade de viajar por prazer',
      translationPt: 'turismo', english: 'tourism', gender: 'm', topics: ['transport', 'work'],
      examples: [
        x('La isla vive del ____.', 'turismo', 'A ilha vive do turismo.'),
        x('Estudia ____ en la capital.', 'turismo', 'Estuda turismo na capital.'),
        x('El ____ bajó con la tormenta.', 'turismo', 'O turismo caiu com a tempestade.', 'pp'),
      ],
    }),
    s('temporada', 'noun', {
      definition: 'parte del año buena para algo; también, episodios de una serie en un año',
      definitionPt: 'parte do ano boa para algo; também, episódios de uma série em um ano',
      translationPt: 'temporada', english: 'season', gender: 'f', topics: ['time', 'transport'],
      examples: [
        x('En ____ alta todo es más caro.', 'temporada', 'Na alta temporada tudo é mais caro.'),
        x('Vimos dos ____ en una noche.', 'temporadas', 'Vimos duas temporadas em uma noite.', 'pp'),
        x('Es ____ de mangos.', 'temporada', 'É temporada de mangas.'),
      ],
    }),
    s('paraíso', 'noun', {
      definition: 'lugar perfecto y muy bonito',
      definitionPt: 'lugar perfeito e muito bonito',
      translationPt: 'paraíso', english: 'paradise', gender: 'm', topics: ['places'],
      examples: [
        x('Esta playa es un ____.', 'paraíso', 'Esta praia é um paraíso.'),
        x('Para mí, el ____ es una hamaca.', 'paraíso', 'Para mim, o paraíso é uma rede.'),
        x('Buscaban el ____ en la Tierra.', 'paraíso', 'Procuravam o paraíso na Terra.', 'im'),
      ],
    }),
    s('lujo', 'noun', {
      definition: 'cosas caras y muy cómodas que no son necesarias',
      definitionPt: 'coisas caras e muito confortáveis que não são necessárias',
      translationPt: 'luxo', english: 'luxury', gender: 'm', topics: ['money'],
      examples: [
        x('Dormir hasta tarde es un ____.', 'lujo', 'Dormir até tarde é um luxo.'),
        x('Es un hotel de ____.', 'lujo', 'É um hotel de luxo.'),
        x('No necesito tantos ____.', 'lujos', 'Não preciso de tantos luxos.'),
      ],
    }),
    s('propina', 'noun', {
      definition: 'dinero extra que damos al camarero',
      definitionPt: 'dinheiro extra que damos ao garçom',
      translationPt: 'gorjeta', english: 'tip', gender: 'f', topics: ['money'],
      examples: [
        x('Deja una buena ____.', 'propina', 'Deixe uma boa gorjeta.', 'i'),
        x('La ____ no está incluida.', 'propina', 'A gorjeta não está incluída.'),
        x('Vive de las ____.', 'propinas', 'Vive das gorjetas.'),
      ],
      note: 'Falso amigo: propina, em espanhol, é a gorjeta honesta. A propina brasileira é soborno ou coima.',
    }),
    s('siesta', 'noun', {
      definition: 'sueño corto después de comer',
      definitionPt: 'sono curto depois de comer',
      translationPt: 'sesta, soneca', english: 'nap', gender: 'f', topics: ['time', 'home'],
      examples: [
        x('Después del almuerzo, ____.', 'siesta', 'Depois do almoço, soneca.'),
        x('Duermo la ____ bajo una palmera.', 'siesta', 'Durmo a sesta embaixo de um coqueiro.'),
        x('Las ____ largas me dan dolor de cabeza.', 'siestas', 'As sonecas longas me dão dor de cabeça.'),
      ],
    }),
    s('masaje', 'noun', {
      definition: 'acción de tocar los músculos para descansarlos',
      definitionPt: 'ação de tocar os músculos para descansá-los',
      translationPt: 'massagem', english: 'massage', gender: 'm', topics: ['health'],
      examples: [
        x('Pedí un ____ para la espalda.', 'masaje', 'Pedi uma massagem para as costas.', 'pp'),
        x('Los ____ cuestan una fortuna aquí.', 'masajes', 'As massagens custam uma fortuna aqui.'),
        x('Me dormí durante el ____.', 'masaje', 'Dormi durante a massagem.', 'pp'),
      ],
    }),
    s('camarero', 'noun', {
      definition: 'persona que sirve en un restaurante',
      definitionPt: 'pessoa que serve em um restaurante',
      translationPt: 'garçom', english: 'waiter', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ recuerda mi nombre.', 'camarero', 'O garçom lembra o meu nome.'),
        x('Los ____ bailan entre las mesas.', 'camareros', 'Os garçons dançam entre as mesas.'),
        x('Fui ____ un verano.', 'camarero', 'Fui garçom por um verão.', 'pp'),
      ],
      note: 'Mozo na Argentina, mesero no México e na Colômbia.',
    }),
    s('piso', 'noun', {
      definition: 'cada nivel de un edificio; en España, apartamento',
      definitionPt: 'cada nível de um prédio; na Espanha, apartamento',
      translationPt: 'andar; apartamento', english: 'floor; apartment', gender: 'm', topics: ['home', 'places'],
      examples: [
        x('Mi cuarto está en el quinto ____.', 'piso', 'Meu quarto fica no quinto andar.'),
        x('El hotel tiene pocos ____.', 'pisos', 'O hotel tem poucos andares.'),
        x('El ____ está mojado, cuidado.', 'piso', 'O chão está molhado, cuidado.'),
      ],
      note: 'Andar de prédio nunca é andar (que é "caminhar").',
    }),
    s('balcón', 'noun', {
      definition: 'espacio fuera de la ventana, con vista a la calle',
      definitionPt: 'espaço do lado de fora da janela, com vista para a rua',
      translationPt: 'sacada, varanda', english: 'balcony', gender: 'm', topics: ['home'],
      examples: [
        x('Desayuno en el ____.', 'balcón', 'Tomo café na sacada.'),
        x('Los ____ están llenos de toallas.', 'balcones', 'As sacadas estão cheias de toalhas.'),
        x('Desde el ____ se ve el mar.', 'balcón', 'Da sacada se vê o mar.'),
      ],
      note: 'Falso amigo: o balcão da loja é mostrador; o do bar, barra.',
    }),
    s('terraza', 'noun', {
      definition: 'lugar abierto con mesas, en un bar o encima de una casa',
      definitionPt: 'lugar aberto com mesas, em um bar ou em cima de uma casa',
      translationPt: 'terraço, área externa', english: 'terrace', gender: 'f', topics: ['home', 'places'],
      examples: [
        x('Cenamos en la ____ del bar.', 'terraza', 'Jantamos na área externa do bar.'),
        x('La ____ tiene música en vivo.', 'terraza', 'O terraço tem música ao vivo.'),
        x('Las ____ se llenan los viernes.', 'terrazas', 'Os terraços enchem às sextas.'),
      ],
    }),
    s('ducha', 'noun', {
      definition: 'aparato para lavarse de pie con agua que cae',
      definitionPt: 'aparelho para se lavar de pé com água que cai',
      translationPt: 'chuveiro, ducha', english: 'shower', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ gotea toda la noche.', 'ducha', 'O chuveiro pinga a noite toda.'),
        x('Me doy una ____ y bajo.', 'ducha', 'Tomo uma ducha e desço.'),
        x('Hay ____ junto a la playa.', 'duchas', 'Tem chuveiros ao lado da praia.'),
      ],
    }),
    s('sábana', 'noun', {
      definition: 'tela fina que cubre la cama',
      definitionPt: 'tecido fino que cobre a cama',
      translationPt: 'lençol', english: 'sheet', gender: 'f', topics: ['home'],
      examples: [
        x('Cambian las ____ cada día.', 'sábanas', 'Trocam os lençóis todo dia.'),
        x('La ____ tiene arena.', 'sábana', 'O lençol está com areia.'),
        x('Se escondió bajo la ____.', 'sábana', 'Escondeu-se embaixo do lençol.', 'pp'),
      ],
    }),
    s('almohada', 'noun', {
      definition: 'cosa blanda donde ponemos la cabeza al dormir',
      definitionPt: 'coisa macia onde pomos a cabeça ao dormir',
      translationPt: 'travesseiro', english: 'pillow', gender: 'f', topics: ['home'],
      examples: [
        x('Necesito otra ____.', 'almohada', 'Preciso de outro travesseiro.'),
        x('Viajo con mi ____.', 'almohada', 'Viajo com o meu travesseiro.'),
        x('Pelean con las ____.', 'almohadas', 'Brigam com os travesseiros.'),
      ],
    }),
    s('limpieza', 'noun', {
      definition: 'acción de quitar lo sucio',
      definitionPt: 'ação de tirar a sujeira',
      translationPt: 'limpeza', english: 'cleaning', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ es a las once.', 'limpieza', 'A limpeza é às onze.'),
        x('Trabaja en la ____ del hotel.', 'limpieza', 'Trabalha na limpeza do hotel.'),
        x('Hoy toca ____ general.', 'limpieza', 'Hoje é dia de faxina geral.'),
      ],
    }),
    s('queja', 'noun', {
      definition: 'lo que decimos cuando algo no nos gusta',
      definitionPt: 'o que dizemos quando não gostamos de algo',
      translationPt: 'reclamação, queixa', english: 'complaint', gender: 'f', topics: ['communication'],
      examples: [
        x('Tengo una ____ sobre el ruido.', 'queja', 'Tenho uma reclamação sobre o barulho.'),
        x('Recibimos pocas ____.', 'quejas', 'Recebemos poucas reclamações.'),
        x('La ____ llegó al director.', 'queja', 'A reclamação chegou ao diretor.', 'pp'),
      ],
    }),
    s('recibo', 'noun', {
      definition: 'papel que dice que hemos pagado',
      definitionPt: 'papel que diz que pagamos',
      translationPt: 'recibo', english: 'receipt', gender: 'm', topics: ['money'],
      examples: [
        x('Guarde el ____, por favor.', 'recibo', 'Guarde o recibo, por favor.', 'i'),
        x('Perdí el ____ del taxi.', 'recibo', 'Perdi o recibo do táxi.', 'pp'),
        x('Junto todos los ____ del viaje.', 'recibos', 'Junto todos os recibos da viagem.'),
      ],
    }),
    s('placer', 'noun', {
      definition: 'sensación muy agradable',
      definitionPt: 'sensação muito agradável',
      translationPt: 'prazer', english: 'pleasure', gender: 'm', topics: ['feelings'],
      examples: [
        x('Es un ____ estar aquí.', 'placer', 'É um prazer estar aqui.'),
        x('Viajo por ____, no por trabajo.', 'placer', 'Viajo por prazer, não a trabalho.'),
        x('Son los pequeños ____ de la vida.', 'placeres', 'São os pequenos prazeres da vida.'),
      ],
    }),
    s('instalación', 'noun', {
      definition: 'acción de poner un aparato; en plural, edificios y espacios de un lugar',
      definitionPt: 'ação de colocar um aparelho; no plural, prédios e espaços de um lugar',
      translationPt: 'instalação', english: 'installation; facilities', gender: 'f', topics: ['home', 'places'],
      examples: [
        x('Las ____ del hotel son nuevas.', 'instalaciones', 'As instalações do hotel são novas.'),
        x('La ____ del aire tardó un día.', 'instalación', 'A instalação do ar levou um dia.', 'pp'),
        x('Revisan la ____ eléctrica.', 'instalación', 'Verificam a instalação elétrica.'),
      ],
    }),
    s('bebida', 'noun', {
      definition: 'lo que tomamos cuando tenemos sed',
      definitionPt: 'o que tomamos quando temos sede',
      translationPt: 'bebida', english: 'drink', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ está incluida.', 'bebida', 'A bebida está incluída.'),
        x('Las ____ frías están allí.', 'bebidas', 'As bebidas geladas estão ali.'),
        x('Mi ____ favorita es el agua de coco.', 'bebida', 'Minha bebida favorita é a água de coco.'),
      ],
    }),
    s('excursión', 'noun', {
      definition: 'viaje corto de un día',
      definitionPt: 'viagem curta de um dia',
      translationPt: 'passeio, excursão', english: 'day trip', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ sale a las siete.', 'excursión', 'O passeio sai às sete.'),
        x('Hay ____ a la isla Saona.', 'excursiones', 'Há passeios para a ilha Saona.'),
        x('Me perdí la ____ por dormir.', 'excursión', 'Perdi o passeio por dormir.', 'pp'),
      ],
    }),
    s('cargo', 'noun', {
      definition: 'puesto importante en un trabajo',
      definitionPt: 'posto importante em um trabalho',
      translationPt: 'cargo', english: 'position, post', gender: 'm', topics: ['work'],
      examples: [
        x('Tiene un ____ importante en el hotel.', 'cargo', 'Tem um cargo importante no hotel.'),
        x('Dejó su ____ para viajar.', 'cargo', 'Deixou o cargo para viajar.', 'pp'),
        x('¿Quién está a ____ aquí?', 'cargo', 'Quem é o responsável aqui?'),
      ],
      note: 'Estar a cargo de = ser responsável por. Na conta, um cargo é uma cobrança.',
    }),
    s('disculpa', 'noun', {
      definition: 'palabras para pedir perdón',
      definitionPt: 'palavras para pedir perdão',
      translationPt: 'desculpa', english: 'apology', gender: 'f', topics: ['communication'],
      examples: [
        x('Te debo una ____.', 'disculpa', 'Eu te devo uma desculpa.'),
        x('Aceptamos sus ____.', 'disculpas', 'Aceitamos as suas desculpas.'),
        x('Mandó flores como ____.', 'disculpa', 'Mandou flores como desculpa.', 'pp'),
      ],
      note: 'Desculpa esfarrapada, pretexto, é excusa.',
    }),
    s('gusto', 'noun', {
      definition: 'placer; también, lo que nos parece bonito o bueno',
      definitionPt: 'prazer; também, o que achamos bonito ou bom',
      translationPt: 'gosto, prazer', english: 'pleasure; taste', gender: 'm', topics: ['feelings'],
      examples: [
        x('Mucho ____, soy Ana.', 'gusto', 'Muito prazer, sou a Ana.'),
        x('Tiene buen ____ para la ropa.', 'gusto', 'Tem bom gosto para roupa.'),
        x('Para ____, los colores.', 'gustos', 'Gosto não se discute.'),
      ],
    }),
    s('visita', 'noun', {
      definition: 'acción de ir a ver a alguien o un lugar',
      definitionPt: 'ação de ir ver alguém ou um lugar',
      translationPt: 'visita', english: 'visit', gender: 'f', topics: ['people', 'transport'],
      examples: [
        x('La ____ al faro es gratis.', 'visita', 'A visita ao farol é grátis.'),
        x('Tenemos ____ en casa.', 'visitas', 'Temos visitas em casa.'),
        x('Fue una ____ muy corta.', 'visita', 'Foi uma visita muito curta.', 'pp'),
      ],
    }),
    s('lista', 'noun', {
      definition: 'nombres o cosas escritas una debajo de otra',
      definitionPt: 'nomes ou coisas escritas uma embaixo da outra',
      translationPt: 'lista', english: 'list', gender: 'f', topics: ['communication'],
      examples: [
        x('Mi nombre no está en la ____.', 'lista', 'Meu nome não está na lista.'),
        x('Hago ____ para todo.', 'listas', 'Faço listas para tudo.'),
        x('¿Me pasas la ____ de precios?', 'lista', 'Você me passa a lista de preços?'),
      ],
    }),
    s('reservar', 'verb', {
      definition: 'pedir que nos guarden una mesa o una habitación',
      definitionPt: 'pedir que nos guardem uma mesa ou um quarto',
      translationPt: 'reservar', english: 'to book', topics: ['transport'],
      examples: [
        x('____ dos noches.', 'Reservamos', 'Reservamos duas noites.'),
        x('Quisiera ____ una mesa.', 'reservar', 'Eu gostaria de reservar uma mesa.', 'inf'),
        x('Mi marido ____ el hotel equivocado.', 'reservó', 'Meu marido reservou o hotel errado.', 'pp'),
      ],
    }),
    s('alojarse', 'verb', {
      definition: 'dormir en un hotel o en casa de alguien',
      definitionPt: 'dormir em um hotel ou na casa de alguém',
      translationPt: 'hospedar-se', english: 'to stay (at)', topics: ['transport'],
      examples: [
        x('¿Dónde te ____?', 'alojas', 'Onde você está hospedado?'),
        x('Nos ____ cerca del mar.', 'alojamos', 'Nós nos hospedamos perto do mar.'),
        x('Me ____ en casa de unos amigos.', 'alojé', 'Eu me hospedei na casa de uns amigos.', 'pp'),
      ],
    }),
    s('cancelar', 'verb', {
      definition: 'decir que algo ya no se va a hacer',
      definitionPt: 'dizer que algo não vai mais ser feito',
      translationPt: 'cancelar', english: 'to cancel', topics: ['work', 'communication'],
      examples: [
        x('____ el vuelo por la tormenta.', 'Cancelaron', 'Cancelaram o voo por causa da tempestade.', 'pp'),
        x('¿Puedo ____ sin pagar?', 'cancelar', 'Posso cancelar sem pagar?', 'inf'),
        x('Si llueve, ____ la excursión.', 'cancelamos', 'Se chover, cancelamos o passeio.'),
      ],
    }),
    s('confirmar', 'verb', {
      definition: 'decir que algo es seguro',
      definitionPt: 'dizer que algo é certo',
      translationPt: 'confirmar', english: 'to confirm', topics: ['communication'],
      examples: [
        x('Le ____ su reserva.', 'confirmo', 'Eu confirmo a sua reserva.'),
        x('El hotel ____ por correo.', 'confirmó', 'O hotel confirmou por e-mail.', 'pp'),
        x('Falta ____ la hora.', 'confirmar', 'Falta confirmar a hora.', 'inf'),
      ],
    }),
    s('quejarse', 'verb', {
      definition: 'decir que algo no nos gusta',
      definitionPt: 'dizer que não gostamos de algo',
      translationPt: 'reclamar, queixar-se', english: 'to complain', topics: ['communication'],
      examples: [
        x('Mi suegro se ____ de todo.', 'queja', 'Meu sogro reclama de tudo.'),
        x('Me ____ del aire acondicionado.', 'quejé', 'Reclamei do ar-condicionado.', 'pp'),
        x('No te ____, estamos en la playa.', 'quejes', 'Não reclame, estamos na praia.', 's'),
      ],
      note: 'Reclamar, em espanhol, é exigir um direito. Reclamar da vida é quejarse.',
    }),
    s('solicitar', 'verb', {
      definition: 'pedir algo de manera formal',
      definitionPt: 'pedir algo de maneira formal',
      translationPt: 'solicitar', english: 'to request', topics: ['work', 'communication'],
      synonyms: { pedir: 'pedir' },
      examples: [
        x('____ una cama más.', 'Solicité', 'Solicitei uma cama extra.', 'pp'),
        x('Los huéspedes ____ silencio.', 'solicitan', 'Os hóspedes solicitam silêncio.'),
        x('Puede ____ un taxi aquí.', 'solicitar', 'O senhor pode solicitar um táxi aqui.', 'inf'),
      ],
    }),
    s('agradecer', 'verb', {
      definition: 'decir gracias',
      definitionPt: 'dizer obrigado',
      translationPt: 'agradecer', english: 'to thank', topics: ['communication'],
      examples: [
        x('Le ____ su ayuda.', 'agradezco', 'Agradeço a sua ajuda.'),
        x('____ el servicio con una carta.', 'Agradecieron', 'Agradeceram o serviço com uma carta.', 'pp'),
        x('Hay que ____ cada día.', 'agradecer', 'É preciso agradecer cada dia.', 'inf'),
      ],
      note: 'Em espanhol se agradece a coisa sem "por": te agradezco la ayuda.',
    }),
    s('incluir', 'verb', {
      definition: 'poner algo dentro de un grupo o de un precio',
      definitionPt: 'pôr algo dentro de um grupo ou de um preço',
      translationPt: 'incluir', english: 'to include', topics: ['money'],
      antonym: ['excluir', 'excluir'],
      examples: [
        x('El precio ____ el desayuno.', 'incluye', 'O preço inclui o café da manhã.'),
        x('____ mi nombre en la lista.', 'Incluyeron', 'Incluíram o meu nome na lista.', 'pp'),
        x('¿Qué ____ las excursiones?', 'incluyen', 'O que os passeios incluem?'),
      ],
    }),
    s('agradar', 'verb', {
      definition: 'parecer bien, gustar',
      definitionPt: 'parecer bom, agradar',
      translationPt: 'agradar', english: 'to please', topics: ['feelings'],
      synonyms: { gustar: 'gostar' },
      examples: [
        x('Me ____ este silencio.', 'agrada', 'Este silêncio me agrada.'),
        x('No puedes ____ a todos.', 'agradar', 'Você não pode agradar a todos.', 'inf'),
        x('La sorpresa le ____ mucho.', 'agradó', 'A surpresa lhe agradou muito.', 'pp'),
      ],
    }),
    s('agradable', 'adjective', {
      definition: 'que nos hace sentir bien',
      definitionPt: 'que nos faz sentir bem',
      translationPt: 'agradável', english: 'pleasant', topics: ['descriptions'],
      antonym: ['desagradable', 'desagradável'],
      examples: [
        x('La brisa es muy ____.', 'agradable', 'A brisa é muito agradável.'),
        x('Fue una tarde ____.', 'agradable', 'Foi uma tarde agradável.', 'pp'),
        x('Los vecinos son ____.', 'agradables', 'Os vizinhos são agradáveis.'),
      ],
    }),
    s('disponible', 'adjective', {
      definition: 'que está libre para usarse',
      definitionPt: 'que está livre para ser usado',
      translationPt: 'disponível', english: 'available', topics: ['descriptions'],
      examples: [
        x('¿Hay habitaciones ____?', 'disponibles', 'Há quartos disponíveis?'),
        x('El gerente no está ____.', 'disponible', 'O gerente não está disponível.'),
        x('Queda una mesa ____.', 'disponible', 'Resta uma mesa disponível.'),
      ],
    }),
    s('encantador', 'adjective', {
      definition: 'muy simpático o muy bonito',
      definitionPt: 'muito simpático ou muito bonito',
      translationPt: 'encantador', english: 'charming', topics: ['people', 'descriptions'],
      examples: [
        x('Es un pueblo ____.', 'encantador', 'É um povoado encantador.'),
        x('El dueño y su hijo son ____.', 'encantadores', 'O dono e o filho dele são encantadores.'),
        x('¡Qué bebé tan ____!', 'encantador', 'Que bebê encantador!'),
      ],
    }),
    s('turístico', 'adjective', {
      definition: 'hecho para los que viajan por placer',
      definitionPt: 'feito para quem viaja por prazer',
      translationPt: 'turístico', english: 'touristy, tourist', topics: ['transport'],
      examples: [
        x('Es una zona muy ____.', 'turística', 'É uma área muito turística.'),
        x('Evito los restaurantes ____.', 'turísticos', 'Evito os restaurantes turísticos.'),
        x('Compré un mapa ____.', 'turístico', 'Comprei um mapa turístico.', 'pp'),
      ],
    }),
    s('incómodo', 'adjective', {
      definition: 'que no deja descansar o sentirse bien',
      definitionPt: 'que não deixa descansar ou se sentir bem',
      translationPt: 'desconfortável, incômodo', english: 'uncomfortable', topics: ['descriptions'],
      antonym: ['cómodo', 'confortável'],
      examples: [
        x('La cama es muy ____.', 'incómoda', 'A cama é muito desconfortável.'),
        x('Hubo un silencio ____.', 'incómodo', 'Houve um silêncio constrangedor.', 'pp'),
        x('Los zapatos nuevos son ____.', 'incómodos', 'Os sapatos novos são desconfortáveis.'),
      ],
    }),
    s('molesto', 'adjective', {
      definition: 'enojado; también, que da problemas',
      definitionPt: 'chateado; também, que incomoda',
      translationPt: 'chateado; incômodo', english: 'upset; annoying', topics: ['feelings'],
      examples: [
        x('Estoy ____ por el ruido.', 'molesto', 'Estou chateado com o barulho.'),
        x('Es una situación ____.', 'molesta', 'É uma situação incômoda.'),
        x('Los mosquitos son ____.', 'molestos', 'Os mosquitos são incômodos.'),
      ],
    }),
    s('dispuesto', 'adjective', {
      definition: 'que quiere hacer algo y está listo',
      definitionPt: 'que quer fazer algo e está pronto',
      translationPt: 'disposto', english: 'willing', topics: ['people'],
      examples: [
        x('Estoy ____ a pagar más.', 'dispuesto', 'Estou disposto a pagar mais.'),
        x('Mi mujer está ____ a quedarse.', 'dispuesta', 'Minha mulher está disposta a ficar.'),
        x('Siempre están ____ a ayudar.', 'dispuestos', 'Estão sempre dispostos a ajudar.'),
      ],
    }),
    s('fantástico', 'adjective', {
      definition: 'muy, muy bueno',
      definitionPt: 'muito, muito bom',
      translationPt: 'fantástico', english: 'fantastic', topics: ['descriptions'],
      examples: [
        x('El bufé es ____.', 'fantástico', 'O bufê é fantástico.'),
        x('Tuvimos unas vacaciones ____.', 'fantásticas', 'Tivemos umas férias fantásticas.', 'pp'),
        x('¡____, hay sol!', 'Fantástico', 'Fantástico, tem sol!'),
      ],
    }),
    s('personalmente', 'adverb', {
      definition: 'uno mismo, en persona; también, en mi opinión',
      definitionPt: 'a própria pessoa, em pessoa; também, na minha opinião',
      translationPt: 'pessoalmente', english: 'personally', topics: ['communication'],
      examples: [
        x('El gerente vino ____.', 'personalmente', 'O gerente veio pessoalmente.', 'pp'),
        x('____, prefiero la montaña.', 'Personalmente', 'Pessoalmente, prefiro a montanha.'),
        x('La conozco ____.', 'personalmente', 'Eu a conheço pessoalmente.'),
      ],
    }),
  ],
  ...puntaCanaTalk,
}
