import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { sevilhaTalk } from '../phrases/b2-sevilha.ts'

// City 56: Seville. The April fair: good manners, invitations and flirting.

const s = spanishSense('B2')

export const phase56: Phase = {
  id: 'es:b2:06',
  number: 56,
  cefr: 'B2',
  city: 'Sevilha',
  region: 'Espanha',
  arrival: 'Cheiro de flor de laranjeira, vestidos de bolinhas e carruagens nas ruas. Na feira de abril cada família monta a sua barraca, e só entra quem é convidado. Hoje você aprende a arte de ser um bom convidado.',
  senses: [
    s('feria', 'noun', {
      definition: 'fiesta popular con casetas, música y comida; también, exposición de productos',
      definitionPt: 'festa popular com barracas, música e comida; também, exposição de produtos',
      translationPt: 'feira', english: 'fair', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ dura una semana entera.', 'feria', 'A feira dura uma semana inteira.'),
        x('Trabajo en la ____ del libro.', 'feria', 'Trabalho na feira do livro.'),
        x('En la ____ nadie duerme.', 'feria', 'Na feira ninguém dorme.'),
      ],
      note: 'A feira de verduras da rua é el mercadillo ou el mercado.',
    }),
    s('procesión', 'noun', {
      definition: 'grupo de gente que camina en orden detrás de una imagen religiosa',
      definitionPt: 'grupo de pessoas que caminha em ordem atrás de uma imagem religiosa',
      translationPt: 'procissão', english: 'procession', gender: 'f', topics: ['actions', 'people'],
      examples: [
        x('La ____ pasa por mi calle.', 'procesión', 'A procissão passa pela minha rua.'),
        x('Miles de velas iluminan la ____.', 'procesión', 'Milhares de velas iluminam a procissão.'),
        x('Llovió y suspendieron las ____.', 'procesiones', 'Choveu e suspenderam as procissões.', 'pp'),
      ],
    }),
    s('galán', 'noun', {
      definition: 'hombre guapo y elegante, o actor protagonista',
      definitionPt: 'homem bonito e elegante, ou ator principal',
      translationPt: 'galã', english: 'heartthrob, leading man', gender: 'm', topics: ['people'],
      examples: [
        x('Tu abuelo era un ____.', 'galán', 'O seu avô era um galã.', 'im'),
        x('Hizo de ____ en diez telenovelas.', 'galán', 'Fez papel de galã em dez novelas.', 'pp'),
        x('Los ____ de antes llevaban sombrero.', 'galanes', 'Os galãs de antigamente usavam chapéu.', 'im'),
      ],
    }),
    s('coquetear', 'verb', {
      definition: 'intentar gustar a alguien con miradas y sonrisas',
      definitionPt: 'tentar agradar alguém com olhares e sorrisos',
      translationPt: 'flertar, paquerar', english: 'to flirt', topics: ['actions', 'feelings'],
      synonyms: { ligar: 'paquerar' },
      examples: [
        x('¿Estás ____ conmigo?', 'coqueteando', 'Você está me paquerando?'),
        x('____ con todo el mundo.', 'Coquetea', 'Flerta com todo mundo.'),
        x('Se pasaron la noche ____.', 'coqueteando', 'Passaram a noite flertando.', 'pp'),
      ],
    }),
    s('cortesía', 'noun', {
      definition: 'buena educación al tratar a los demás',
      definitionPt: 'boa educação ao tratar os outros',
      translationPt: 'cortesia', english: 'courtesy', gender: 'f', topics: ['people', 'communication'],
      examples: [
        x('La ____ no cuesta nada.', 'cortesía', 'A cortesia não custa nada.'),
        x('La casa nos dio el vino por ____.', 'cortesía', 'A casa nos deu o vinho por cortesia.', 'pp'),
        x('Me saludó con fría ____.', 'cortesía', 'Cumprimentou-me com fria cortesia.', 'pp'),
      ],
    }),
    s('modales', 'noun', {
      definition: 'forma de portarse delante de otros',
      definitionPt: 'jeito de se comportar diante dos outros',
      translationPt: 'modos', english: 'manners', gender: 'm', topics: ['people'],
      examples: [
        x('¿Dónde están tus ____?', 'modales', 'Onde estão os seus modos?'),
        x('Tiene ____ de príncipe.', 'modales', 'Tem modos de príncipe.'),
        x('Aprendió buenos ____ en casa.', 'modales', 'Aprendeu bons modos em casa.', 'pp'),
      ],
    }),
    s('amabilidad', 'noun', {
      definition: 'forma de tratar bien a los demás',
      definitionPt: 'jeito de tratar bem os outros',
      translationPt: 'amabilidade, gentileza', english: 'kindness', gender: 'f', topics: ['people'],
      examples: [
        x('Gracias por su ____.', 'amabilidad', 'Obrigado pela sua gentileza.'),
        x('Contestó con ____.', 'amabilidad', 'Respondeu com amabilidade.', 'pp'),
        x('La ____ abre muchas puertas.', 'amabilidad', 'A gentileza abre muitas portas.'),
      ],
    }),
    s('simpatía', 'noun', {
      definition: 'cualidad de quien cae bien; también, cariño hacia alguien',
      definitionPt: 'qualidade de quem agrada; também, carinho por alguém',
      translationPt: 'simpatia', english: 'friendliness, liking', gender: 'f', topics: ['people', 'feelings'],
      examples: [
        x('Su ____ llena la casa.', 'simpatía', 'A simpatia dela enche a casa.'),
        x('Siento ____ por tu primo.', 'simpatía', 'Sinto simpatia pelo seu primo.'),
        x('Ganó el voto con ____.', 'simpatía', 'Ganhou o voto com simpatia.', 'pp'),
      ],
    }),
    s('invitación', 'noun', {
      definition: 'mensaje para pedirle a alguien que venga a una fiesta',
      definitionPt: 'mensagem para pedir que alguém venha a uma festa',
      translationPt: 'convite', english: 'invitation', gender: 'f', topics: ['communication'],
      examples: [
        x('Sin ____ no se entra.', 'invitación', 'Sem convite não se entra.'),
        x('Recibí la ____ ayer.', 'invitación', 'Recebi o convite ontem.', 'pp'),
        x('Mandaron doscientas ____.', 'invitaciones', 'Mandaram duzentos convites.', 'pp'),
      ],
    }),
    s('anfitrión', 'noun', {
      definition: 'persona que recibe gente en su casa',
      definitionPt: 'pessoa que recebe gente em casa',
      translationPt: 'anfitrião', english: 'host', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ sirve el primer vaso.', 'anfitrión', 'O anfitrião serve o primeiro copo.'),
        x('Eres un ____ perfecto.', 'anfitrión', 'Você é um anfitrião perfeito.'),
        x('Los ____ ya estaban dormidos.', 'anfitriones', 'Os anfitriões já estavam dormindo.', 'im'),
      ],
    }),
    s('invitado', 'noun', {
      definition: 'persona que va a una fiesta porque se lo han pedido',
      definitionPt: 'pessoa que vai a uma festa porque foi chamada',
      translationPt: 'convidado', english: 'guest', gender: 'm', topics: ['people'],
      examples: [
        x('Los ____ llegan a las tres.', 'invitados', 'Os convidados chegam às três.'),
        x('Fui el último ____ en irme.', 'invitado', 'Fui o último convidado a ir embora.', 'pp'),
        x('Hoy eres mi ____: no pagas nada.', 'invitado', 'Hoje você é meu convidado: não paga nada.'),
      ],
    }),
    s('conocido', 'noun', {
      definition: 'persona a la que tratas, pero que no es un amigo',
      definitionPt: 'pessoa com quem você lida, mas que não é um amigo',
      translationPt: 'conhecido', english: 'acquaintance', gender: 'm', topics: ['people'],
      antonym: ['desconocido', 'desconhecido'],
      examples: [
        x('Es solo un ____ del trabajo.', 'conocido', 'É só um conhecido do trabalho.'),
        x('Me encontré con una ____ en la feria.', 'conocida', 'Encontrei uma conhecida na feira.', 'pp', { wrong: ['escritora', 'vecina', 'profesora'] }),
        x('Tengo muchos ____ y pocos amigos.', 'conocidos', 'Tenho muitos conhecidos e poucos amigos.'),
      ],
    }),
    s('saludo', 'noun', {
      definition: 'palabra o gesto al encontrarse con alguien',
      definitionPt: 'palavra ou gesto ao encontrar alguém',
      translationPt: 'cumprimento, saudação', english: 'greeting', gender: 'm', topics: ['greetings', 'communication'],
      examples: [
        x('Dos besos son el ____ normal aquí.', 'saludo', 'Dois beijos são o cumprimento normal aqui.'),
        x('____ a tu madre.', 'Saludos', 'Lembranças à sua mãe.'),
        x('No respondió a mi ____.', 'saludo', 'Não respondeu ao meu cumprimento.', 'pp'),
      ],
    }),
    s('hospitalario', 'adjective', {
      definition: 'que recibe bien a los visitantes',
      definitionPt: 'que recebe bem os visitantes',
      translationPt: 'hospitaleiro', english: 'hospitable', topics: ['people'],
      examples: [
        x('Es un pueblo muy ____.', 'hospitalario', 'É um povo muito hospitaleiro.'),
        x('Su familia fue ____ conmigo.', 'hospitalaria', 'A família dele foi hospitaleira comigo.', 'pp'),
        x('Son gente alegre y ____.', 'hospitalaria', 'São gente alegre e hospitaleira.'),
      ],
    }),
    s('amablemente', 'adverb', {
      definition: 'con buena educación y cariño',
      definitionPt: 'com boa educação e carinho',
      translationPt: 'gentilmente, amavelmente', english: 'kindly', topics: ['people', 'communication'],
      examples: [
        x('Me explicó ____ el camino.', 'amablemente', 'Ela me explicou gentilmente o caminho.', 'pp'),
        x('Rechazó ____ el tercer plato.', 'amablemente', 'Recusou gentilmente o terceiro prato.', 'pp'),
        x('Pídeselo ____ y dirá que sí.', 'amablemente', 'Peça a ele gentilmente e ele dirá que sim.', 'i'),
      ],
    }),
    s('acompañante', 'noun', {
      definition: 'persona que va con otra',
      definitionPt: 'pessoa que vai com outra',
      translationPt: 'acompanhante', english: 'companion, escort', gender: 'm', topics: ['people'],
      examples: [
        x('Puede traer un ____.', 'acompañante', 'Pode trazer um acompanhante.'),
        x('Su ____ no paró de hablar.', 'acompañante', 'O acompanhante dela não parou de falar.', 'pp'),
        x('Cobran la mitad a los ____.', 'acompañantes', 'Cobram a metade dos acompanhantes.'),
      ],
    }),
    s('vestuario', 'noun', {
      definition: 'ropa de un espectáculo; también, lugar para cambiarse',
      definitionPt: 'roupa de um espetáculo; também, lugar para trocar de roupa',
      translationPt: 'figurino; vestiário', english: 'wardrobe; changing room', gender: 'm', topics: ['hobbies', 'sports'],
      examples: [
        x('El ____ de la obra es precioso.', 'vestuario', 'O figurino da peça é lindo.'),
        x('Olvidé las botas en el ____.', 'vestuario', 'Esqueci as chuteiras no vestiário.', 'pp'),
        x('Ganó un premio por el ____.', 'vestuario', 'Ganhou um prêmio pelo figurino.', 'pp'),
      ],
    }),
    s('gala', 'noun', {
      definition: 'fiesta elegante, a veces para dar premios',
      definitionPt: 'festa elegante, às vezes para dar prêmios',
      translationPt: 'gala', english: 'gala', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ empieza a las nueve.', 'gala', 'A gala começa às nove.'),
        x('Llevaba su vestido de ____.', 'gala', 'Usava o seu vestido de gala.', 'im'),
        x('Cantó en la ____ de los premios.', 'gala', 'Cantou na gala dos prêmios.', 'pp'),
      ],
    }),
    s('velada', 'noun', {
      definition: 'reunión agradable de noche',
      definitionPt: 'reunião agradável à noite',
      translationPt: 'noitada, serão', english: 'evening (gathering)', gender: 'f', topics: ['hobbies', 'time'],
      examples: [
        x('Fue una ____ inolvidable.', 'velada', 'Foi uma noite inesquecível.', 'pp'),
        x('La ____ terminó con guitarras.', 'velada', 'O serão terminou com violões.', 'pp'),
        x('Gracias por esta ____ tan bonita.', 'velada', 'Obrigado por esta noite tão bonita.'),
      ],
    }),
    s('brindis', 'noun', {
      definition: 'acto de levantar las copas por algo o alguien',
      definitionPt: 'ato de levantar as taças por algo ou alguém',
      translationPt: 'brinde', english: 'toast', gender: 'm', topics: ['communication', 'food'],
      examples: [
        x('Propongo un ____ por los novios.', 'brindis', 'Proponho um brinde aos noivos.'),
        x('Hizo un ____ larguísimo.', 'brindis', 'Fez um brinde compridíssimo.', 'pp'),
        x('Tras el ____, todos lloraban.', 'brindis', 'Depois do brinde, todos choravam.', 'im'),
      ],
      note: 'Não é o presente grátis: o brinde de loja é un regalo ou un obsequio.',
    }),
    s('brindar', 'verb', {
      definition: 'levantar la copa por alguien; también, ofrecer',
      definitionPt: 'levantar a taça por alguém; também, oferecer',
      translationPt: 'brindar; oferecer', english: 'to toast; to offer', topics: ['communication', 'food'],
      examples: [
        x('____ por la amistad.', 'Brindemos', 'Brindemos à amizade.', 's'),
        x('____ con agua porque conducían.', 'Brindaron', 'Brindaram com água porque iam dirigir.', 'pp'),
        x('Nos ____ su ayuda sin pedir nada.', 'brindó', 'Ofereceu-nos a sua ajuda sem pedir nada.', 'pp'),
      ],
    }),
    s('festejar', 'verb', {
      definition: 'hacer una fiesta por algo bueno',
      definitionPt: 'fazer uma festa por algo bom',
      translationPt: 'festejar', english: 'to celebrate', topics: ['hobbies', 'feelings'],
      synonyms: { celebrar: 'comemorar' },
      examples: [
        x('____ su ascenso con churros.', 'Festejamos', 'Festejamos a promoção dela com churros.', 'pp'),
        x('Aquí se ____ hasta la lluvia.', 'festeja', 'Aqui se festeja até a chuva.'),
        x('Hay que ____ el primer sueldo.', 'festejar', 'É preciso festejar o primeiro salário.', 'inf'),
      ],
    }),
    s('convivir', 'verb', {
      definition: 'vivir o pasar tiempo con otros en paz',
      definitionPt: 'viver ou passar tempo com outros em paz',
      translationPt: 'conviver', english: 'to live together, to coexist', topics: ['people', 'home'],
      examples: [
        x('____ con dos gatos y un músico.', 'Convivo', 'Convivo com dois gatos e um músico.'),
        x('En el patio ____ cinco familias.', 'conviven', 'No pátio convivem cinco famílias.'),
        x('No es fácil ____ con mi suegro.', 'convivir', 'Não é fácil conviver com o meu sogro.', 'inf'),
      ],
    }),
    s('acoger', 'verb', {
      definition: 'recibir a alguien y cuidarlo',
      definitionPt: 'receber alguém e cuidar dele',
      translationPt: 'acolher', english: 'to welcome, to take in', topics: ['people', 'home'],
      synonyms: { recibir: 'receber' },
      examples: [
        x('Me ____ como a un hijo.', 'acogieron', 'Acolheram-me como a um filho.', 'pp'),
        x('La ciudad ____ un congreso.', 'acoge', 'A cidade recebe um congresso.'),
        x('Decidió ____ a un perro viejo.', 'acoger', 'Decidiu acolher um cachorro velho.', 'inf'),
      ],
    }),
    s('complacer', 'verb', {
      definition: 'hacer que alguien esté contento',
      definitionPt: 'fazer com que alguém fique contente',
      translationPt: 'agradar', english: 'to please', topics: ['feelings'],
      synonyms: { agradar: 'agradar' },
      examples: [
        x('Es imposible ____ a todos.', 'complacer', 'É impossível agradar a todos.', 'inf'),
        x('Me ____ presentarles a mi tía.', 'complace', 'Tenho o prazer de lhes apresentar a minha tia.'),
        x('Lo hizo para ____ a su suegra.', 'complacer', 'Fez isso para agradar a sogra.', 'pp'),
      ],
    }),
    s('agradecido', 'adjective', {
      definition: 'que siente ganas de dar las gracias',
      definitionPt: 'que sente vontade de dizer obrigado',
      translationPt: 'agradecido, grato', english: 'grateful', topics: ['feelings'],
      examples: [
        x('Estoy muy ____ por todo.', 'agradecido', 'Estou muito grato por tudo.'),
        x('Es una mujer ____.', 'agradecida', 'É uma mulher grata.'),
        x('Se fueron ____ y sin hambre.', 'agradecidos', 'Foram embora gratos e sem fome.', 'pp'),
      ],
    }),
    s('puntual', 'adjective', {
      definition: 'que llega a la hora exacta',
      definitionPt: 'que chega na hora exata',
      translationPt: 'pontual', english: 'punctual', topics: ['time'],
      examples: [
        x('Sé ____: la feria no espera.', 'puntual', 'Seja pontual: a feira não espera.', 'i'),
        x('Mi tren nunca es ____.', 'puntual', 'Meu trem nunca é pontual.'),
        x('Los suizos tienen fama de ____.', 'puntuales', 'Os suíços têm fama de pontuais.'),
      ],
    }),
    s('aroma', 'noun', {
      definition: 'olor agradable',
      definitionPt: 'cheiro agradável',
      translationPt: 'aroma', english: 'aroma, scent', gender: 'm', topics: ['food', 'descriptions'],
      synonyms: { olor: 'cheiro' },
      examples: [
        x('El ____ del azahar llena las calles.', 'aroma', 'O aroma da flor de laranjeira enche as ruas.'),
        x('Me despertó el ____ del café.', 'aroma', 'O aroma do café me acordou.', 'pp'),
        x('Cada vino tiene su ____.', 'aroma', 'Cada vinho tem o seu aroma.'),
      ],
    }),
    s('perfume', 'noun', {
      definition: 'líquido que huele bien y se pone en la piel',
      definitionPt: 'líquido que cheira bem e se passa na pele',
      translationPt: 'perfume', english: 'perfume', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Se puso demasiado ____.', 'perfume', 'Passou perfume demais.', 'pp'),
        x('Reconozco ese ____.', 'perfume', 'Reconheço esse perfume.'),
        x('Le regaló un ____ de jazmín.', 'perfume', 'Deu a ela um perfume de jasmim.', 'pp'),
      ],
    }),
    s('volante', 'noun', {
      definition: 'rueda para conducir; también, adorno de tela ondulada en un vestido',
      definitionPt: 'roda para dirigir; também, enfeite de tecido ondulado num vestido',
      translationPt: 'volante; babado', english: 'steering wheel; ruffle', gender: 'm', topics: ['transport', 'descriptions'],
      examples: [
        x('El vestido tiene seis ____.', 'volantes', 'O vestido tem seis babados.'),
        x('Agarra el ____ con las dos manos.', 'volante', 'Segure o volante com as duas mãos.', 'i'),
        x('Se durmió al ____.', 'volante', 'Dormiu ao volante.', 'pp'),
      ],
    }),
    s('adorno', 'noun', {
      definition: 'cosa que se pone para que algo quede más bonito',
      definitionPt: 'coisa que se põe para algo ficar mais bonito',
      translationPt: 'enfeite', english: 'decoration, ornament', gender: 'm', topics: ['descriptions', 'home'],
      examples: [
        x('Los ____ de papel cuelgan del techo.', 'adornos', 'Os enfeites de papel pendem do teto.'),
        x('Lleva un ____ de flores en el pelo.', 'adorno', 'Usa um enfeite de flores no cabelo.'),
        x('Ese jarrón es puro ____.', 'adorno', 'Esse vaso é puro enfeite.'),
      ],
    }),
    s('adornar', 'verb', {
      definition: 'poner cosas bonitas en un lugar',
      definitionPt: 'pôr coisas bonitas num lugar',
      translationPt: 'enfeitar', english: 'to decorate', topics: ['descriptions', 'home'],
      synonyms: { decorar: 'decorar' },
      examples: [
        x('____ los caballos con campanillas.', 'Adornan', 'Enfeitam os cavalos com sininhos.'),
        x('____ la caseta anoche.', 'Adornamos', 'Enfeitamos a barraca ontem à noite.', 'pp'),
        x('Una flor ____ su sombrero.', 'adornaba', 'Uma flor enfeitava o chapéu dela.', 'im'),
      ],
    }),
    s('distinguido', 'adjective', {
      definition: 'elegante e importante',
      definitionPt: 'elegante e importante',
      translationPt: 'distinto, ilustre', english: 'distinguished', topics: ['people'],
      examples: [
        x('Es un señor muy ____.', 'distinguido', 'É um senhor muito distinto.'),
        x('____ invitados, la cena está lista.', 'Distinguidos', 'Ilustres convidados, o jantar está pronto.'),
        x('Viene de una familia ____.', 'distinguida', 'Vem de uma família ilustre.'),
      ],
    }),
    s('chico', 'noun', {
      definition: 'muchacho o hombre joven',
      definitionPt: 'rapaz ou homem jovem',
      translationPt: 'rapaz, menino', english: 'boy, young man', gender: 'm', topics: ['people'],
      synonyms: { muchacho: 'rapaz' },
      examples: [
        x('Ese ____ baila muy bien.', 'chico', 'Esse rapaz dança muito bem.'),
        x('Las ____ llevan flores en el pelo.', 'chicas', 'As moças usam flores no cabelo.', 'p', { wrong: ['abogadas', 'bailarinas', 'enfermeras'] }),
        x('¡Hola, ____! ¿Entráis?', 'chicos', 'Oi, pessoal! Vocês entram?'),
      ],
      note: 'Em boa parte da América, chico como adjetivo quer dizer pequeno.',
    }),
    s('señorito', 'noun', {
      definition: 'joven rico que no trabaja; palabra antigua o irónica',
      definitionPt: 'jovem rico que não trabalha; palavra antiga ou irônica',
      translationPt: 'filhinho de papai, patrãozinho', english: 'young gentleman, rich kid', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ no se hace la cama.', 'señorito', 'O patrãozinho não arruma a cama.'),
        x('Los ____ paseaban a caballo.', 'señoritos', 'Os filhinhos de papai passeavam a cavalo.', 'im'),
        x('Vive como un ____.', 'señorito', 'Vive como um patrãozinho.'),
      ],
    }),
    s('bienvenida', 'noun', {
      definition: 'saludo a alguien que acaba de llegar',
      definitionPt: 'saudação a alguém que acabou de chegar',
      translationPt: 'boas-vindas', english: 'welcome', gender: 'f', topics: ['greetings'],
      examples: [
        x('Nos dieron la ____ con palmas.', 'bienvenida', 'Deram-nos as boas-vindas com palmas.', 'pp'),
        x('Preparé una fiesta de ____.', 'bienvenida', 'Preparei uma festa de boas-vindas.', 'pp'),
        x('El alcalde leyó unas palabras de ____.', 'bienvenida', 'O prefeito leu umas palavras de boas-vindas.', 'pp'),
      ],
    }),
    s('enhorabuena', 'noun', {
      definition: 'palabra para felicitar a alguien (España)',
      definitionPt: 'palavra para parabenizar alguém (Espanha)',
      translationPt: 'parabéns', english: 'congratulations', gender: 'f', topics: ['greetings'],
      examples: [
        x('¡____ por el bebé!', 'Enhorabuena', 'Parabéns pelo bebê!'),
        x('Me dio la ____ por el examen.', 'enhorabuena', 'Ele me deu os parabéns pela prova.', 'pp'),
        x('Estáis de ____.', 'enhorabuena', 'Vocês estão de parabéns.'),
      ],
      note: 'Para aniversário se diz ¡felicidades!; na América Latina, felicitaciones.',
    }),
    s('tarta', 'noun', {
      definition: 'dulce grande y redondo para cumpleaños (España)',
      definitionPt: 'doce grande e redondo para aniversários (Espanha)',
      translationPt: 'bolo, torta doce', english: 'cake', gender: 'f', topics: ['food'],
      synonyms: { pastel: 'bolo' },
      examples: [
        x('Partimos la ____ a medianoche.', 'tarta', 'Cortamos o bolo à meia-noite.', 'pp'),
        x('¿Quién se comió mi trozo de ____?', 'tarta', 'Quem comeu o meu pedaço de bolo?', 'pp'),
        x('Hace unas ____ de queso increíbles.', 'tartas', 'Ela faz umas tortas de queijo incríveis.'),
      ],
    }),
    s('parecido', 'adjective', {
      definition: 'casi igual a otro',
      definitionPt: 'quase igual a outro',
      translationPt: 'parecido', english: 'similar, alike', topics: ['descriptions'],
      synonyms: { semejante: 'semelhante' }, antonym: ['distinto', 'distinto'],
      examples: [
        x('Tu vestido es ____ al mío.', 'parecido', 'O seu vestido é parecido com o meu.'),
        x('Son muy ____, pero no son hermanas.', 'parecidas', 'São muito parecidas, mas não são irmãs.'),
        x('Nunca vi nada ____.', 'parecido', 'Nunca vi nada parecido.', 'pp'),
      ],
    }),
    s('honrado', 'adjective', {
      definition: 'que no roba ni engaña',
      definitionPt: 'que não rouba nem engana',
      translationPt: 'honesto', english: 'honest', topics: ['people'],
      synonyms: { honesto: 'honesto' },
      examples: [
        x('Es un comerciante ____.', 'honrado', 'É um comerciante honesto.'),
        x('Una persona ____ devolvió mi cartera.', 'honrada', 'Uma pessoa honesta devolveu a minha carteira.', 'pp'),
        x('Me siento ____ de estar aquí.', 'honrado', 'Eu me sinto honrado de estar aqui.'),
      ],
    }),
    s('afeitar', 'verb', {
      definition: 'quitar la barba o el pelo con una cuchilla',
      definitionPt: 'tirar a barba ou o pelo com uma lâmina',
      translationPt: 'barbear, raspar', english: 'to shave', topics: ['actions'],
      examples: [
        x('Se ____ cada mañana.', 'afeita', 'Ele se barbeia toda manhã.'),
        x('Se ____ el bigode para la boda.', 'afeitó', 'Raspou o bigode para o casamento.', 'pp'),
        x('No me gusta ____ a nadie.', 'afeitar', 'Não gosto de barbear ninguém.', 'inf'),
      ],
    }),
    s('cabello', 'noun', {
      definition: 'pelo de la cabeza',
      definitionPt: 'pelo da cabeça',
      translationPt: 'cabelo', english: 'hair', gender: 'm', topics: ['people'],
      synonyms: { pelo: 'cabelo' },
      examples: [
        x('Tiene el ____ negro y largo.', 'cabello', 'Tem o cabelo preto e comprido.'),
        x('Se recogió el ____ con una flor.', 'cabello', 'Prendeu o cabelo com uma flor.', 'pp'),
        x('Este champú cuida tu ____.', 'cabello', 'Este xampu cuida do seu cabelo.'),
      ],
    }),
    s('adorable', 'adjective', {
      definition: 'tan simpático o bonito que todos lo quieren',
      definitionPt: 'tão simpático ou bonito que todos gostam',
      translationPt: 'adorável', english: 'adorable', topics: ['people', 'descriptions'],
      synonyms: { encantador: 'encantador' },
      examples: [
        x('Tu abuela es ____.', 'adorable', 'A sua avó é adorável.'),
        x('¡Qué gatitos tan ____!', 'adorables', 'Que gatinhos adoráveis!'),
        x('Tiene la ____ costumbre de cantar.', 'adorable', 'Tem o adorável costume de cantar.'),
      ],
    }),
    s('descarado', 'adjective', {
      definition: 'que no siente vergüenza de nada',
      definitionPt: 'que não sente vergonha de nada',
      translationPt: 'descarado, cara de pau', english: 'cheeky, shameless', topics: ['people'],
      synonyms: { atrevido: 'atrevido' },
      examples: [
        x('¡Qué ____! Se sentó en mi silla.', 'descarado', 'Que cara de pau! Sentou-se na minha cadeira.', 'pp'),
        x('Contó una mentira ____.', 'descarada', 'Contou uma mentira descarada.', 'pp'),
        x('Esas palomas son ____: comen de tu plato.', 'descaradas', 'Essas pombas são descaradas: comem do seu prato.'),
      ],
    }),
    s('deslumbrar', 'verb', {
      definition: 'impresionar mucho; también, no dejar ver por exceso de luz',
      definitionPt: 'impressionar muito; também, não deixar ver por excesso de luz',
      translationPt: 'deslumbrar, ofuscar', english: 'to dazzle', topics: ['feelings', 'descriptions'],
      examples: [
        x('Su baile ____ a todos.', 'deslumbró', 'A dança dela deslumbrou a todos.', 'pp'),
        x('Las luces del coche me ____.', 'deslumbran', 'As luzes do carro me ofuscam.'),
        x('La portada ____ de noche.', 'deslumbra', 'O portal deslumbra à noite.'),
      ],
    }),
    s('abanico', 'noun', {
      definition: 'objeto que se mueve con la mano para darse aire',
      definitionPt: 'objeto que se move com a mão para se refrescar',
      translationPt: 'leque', english: 'fan', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Abre el ____ con un golpe.', 'abanico', 'Abre o leque com um estalo.'),
        x('Compré un ____ pintado a mano.', 'abanico', 'Comprei um leque pintado à mão.', 'pp'),
        x('Hay un ____ de posibilidades.', 'abanico', 'Há um leque de possibilidades.'),
      ],
    }),
    s('caseta', 'noun', {
      definition: 'casa pequeña de tela o madera en una feria',
      definitionPt: 'casinha de tecido ou madeira numa feira',
      translationPt: 'barraca, tenda', english: 'stall, tent', gender: 'f', topics: ['places'],
      examples: [
        x('Nuestra ____ tiene techo de rayas.', 'caseta', 'A nossa barraca tem teto listrado.'),
        x('Hay más de mil ____.', 'casetas', 'Há mais de mil barracas.'),
        x('Quedamos en la ____ de tu tía.', 'caseta', 'Combinamos na barraca da sua tia.', 'pp'),
      ],
    }),
    s('sociable', 'adjective', {
      definition: 'que disfruta de estar con gente',
      definitionPt: 'que gosta de estar com pessoas',
      translationPt: 'sociável', english: 'sociable', topics: ['people'],
      antonym: ['tímido', 'tímido'],
      examples: [
        x('Soy ____ hasta las once.', 'sociable', 'Sou sociável até as onze.'),
        x('Es un perro muy ____.', 'sociable', 'É um cachorro muito sociável.'),
        x('Los gatos también son ____, a su manera.', 'sociables', 'Os gatos também são sociáveis, do jeito deles.'),
      ],
    }),
    s('coqueto', 'adjective', {
      definition: 'que cuida mucho su aspecto y quiere gustar',
      definitionPt: 'que cuida muito da aparência e quer agradar',
      translationPt: 'vaidoso', english: 'vain, flirtatious', topics: ['people'],
      examples: [
        x('Mi padre es más ____ que mi madre.', 'coqueto', 'Meu pai é mais vaidoso que minha mãe.'),
        x('Es una señora muy ____.', 'coqueta', 'É uma senhora muito vaidosa.'),
        x('Alquilé un apartamento pequeño y ____.', 'coqueto', 'Aluguei um apartamento pequeno e charmoso.', 'pp'),
      ],
    }),
    s('tímidamente', 'adverb', {
      definition: 'con vergüenza, sin atreverse mucho',
      definitionPt: 'com vergonha, sem se atrever muito',
      translationPt: 'timidamente', english: 'shyly', topics: ['feelings'],
      examples: [
        x('Levantó ____ la mano.', 'tímidamente', 'Levantou timidamente a mão.', 'pp'),
        x('Me sonrió ____ desde la barra.', 'tímidamente', 'Sorriu timidamente para mim do balcão.', 'pp'),
        x('Salía ____ el sol.', 'tímidamente', 'O sol saía timidamente.', 'im'),
      ],
    }),
  ],
  ...sevilhaTalk,
}
