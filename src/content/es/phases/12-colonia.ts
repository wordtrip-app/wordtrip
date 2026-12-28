import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 12: Colônia do Sacramento. The last stop of the leg, at sunset: feelings, messages and
// goodbyes before the ferry.

const s = spanishSense('A1')

export const phase12: Phase = {
  id: 'es:a1:12',
  number: 12,
  cefr: 'A1',
  city: 'Colônia do Sacramento',
  region: 'Uruguai',
  arrival: 'O farol acende, o sol cai no rio da Prata e, do outro lado, brilham as luzes da Argentina. É a última cidade do trecho: hora de mandar notícias, falar do que sente e se despedir. Depois vem a primeira Aduana.',
  senses: [
    s('enviar', 'verb', {
      definition: 'hacer que algo llegue a otra persona',
      definitionPt: 'fazer algo chegar a outra pessoa',
      translationPt: 'enviar', english: 'to send', topics: ['communication'],
      synonyms: { mandar: 'mandar' }, antonym: ['recibir', 'receber'],
      examples: [
        x('Yo ____ una postal desde cada ciudad.', 'envío', 'Eu envio um cartão-postal de cada cidade.'),
        x('La empresa ____ el paquete mañana.', 'envía', 'A empresa envia o pacote amanhã.'),
        x('¿Me puedes ____ la dirección?', 'enviar', 'Você pode me enviar o endereço?', 'inf'),
      ],
    }),
    s('despedirse', 'verb', {
      definition: 'decir adiós',
      definitionPt: 'dizer tchau',
      translationPt: 'despedir-se', english: 'to say goodbye', topics: ['people', 'communication'],
      antonym: ['saludar', 'cumprimentar'],
      examples: [
        x('Los viajeros se ____ en el puerto.', 'despiden', 'Os viajantes se despedem no porto.'),
        x('Yo me ____ siempre con un abrazo.', 'despido', 'Eu sempre me despeço com um abraço.'),
        x('Mi abuela se ____ desde el balcón.', 'despide', 'Minha avó se despede da varanda.'),
      ],
    }),
    s('extrañar', 'verb', {
      definition: 'sentir tristeza porque alguien no está',
      definitionPt: 'sentir tristeza porque alguém não está',
      translationPt: 'sentir saudade', english: 'to miss', topics: ['feelings'],
      examples: [
        x('Yo ____ la comida de mi casa.', 'extraño', 'Eu sinto saudade da comida de casa.'),
        x('¿Tú ____ a tus amigos de Brasil?', 'extrañas', 'Você sente saudade dos seus amigos do Brasil?'),
        x('Los niños ____ a su perro.', 'extrañan', 'As crianças sentem saudade do cachorro.'),
      ],
    }),
    s('soñar', 'verb', {
      definition: 'ver historias en la mente al dormir; también, desear mucho algo',
      definitionPt: 'ver histórias na mente ao dormir; também, desejar muito algo',
      translationPt: 'sonhar', english: 'to dream', topics: ['feelings'],
      examples: [
        x('Yo ____ con viajar en globo.', 'sueño', 'Eu sonho em viajar de balão.'),
        x('Mi hijo ____ que vuela.', 'sueña', 'Meu filho sonha que voa.'),
        x('¿Con qué ____ los perros?', 'sueñan', 'Com o que os cachorros sonham?'),
      ],
    }),
    s('mover', 'verb', {
      definition: 'cambiar algo de lugar',
      definitionPt: 'mudar algo de lugar',
      translationPt: 'mover, mexer', english: 'to move', topics: ['actions'],
      examples: [
        x('El viento ____ las hojas.', 'mueve', 'O vento mexe as folhas.'),
        x('Yo no ____ ese armario sola.', 'muevo', 'Eu não movo esse armário sozinha.'),
        x('Los caballos ____ las orejas.', 'mueven', 'Os cavalos mexem as orelhas.'),
      ],
    }),
    s('perdonar', 'verb', {
      definition: 'no estar más enfadado con quien hizo algo malo',
      definitionPt: 'não ficar mais bravo com quem fez algo ruim',
      translationPt: 'perdoar', english: 'to forgive', topics: ['feelings', 'people'],
      synonyms: { disculpar: 'desculpar' },
      examples: [
        x('Yo te ____, pero no lo hagas más.', 'perdono', 'Eu te perdoo, mas não faça mais isso.'),
        x('Mi madre siempre me ____.', 'perdona', 'Minha mãe sempre me perdoa.'),
        x('____, ¿tienes hora?', 'Perdona', 'Desculpe, você tem horas?', 'i'),
      ],
    }),
    s('besar', 'verb', {
      definition: 'tocar con los labios a alguien que queremos',
      definitionPt: 'tocar com os lábios alguém de quem gostamos',
      translationPt: 'beijar', english: 'to kiss', topics: ['people', 'feelings'],
      examples: [
        x('La abuela ____ a sus nietos en la frente.', 'besa', 'A avó beija os netos na testa.'),
        x('Los actores se ____ al final de la película.', 'besan', 'Os atores se beijam no fim do filme.'),
        x('Yo ____ la foto antes de cada partido.', 'beso', 'Eu beijo a foto antes de cada jogo.'),
      ],
    }),
    s('prometer', 'verb', {
      definition: 'decir que vamos a hacer algo con seguridad',
      definitionPt: 'dizer que vamos fazer algo com certeza',
      translationPt: 'prometer', english: 'to promise', topics: ['communication'],
      examples: [
        x('Yo ____ volver el año que viene.', 'prometo', 'Eu prometo voltar no ano que vem.'),
        x('Los políticos ____ muchas cosas.', 'prometen', 'Os políticos prometem muitas coisas.'),
        x('Tú siempre ____ lo mismo.', 'prometes', 'Você sempre promete a mesma coisa.'),
      ],
    }),
    s('desear', 'verb', {
      definition: 'querer algo con muchas ganas',
      definitionPt: 'querer algo com muita vontade',
      translationPt: 'desejar', english: 'to wish', topics: ['feelings'],
      examples: [
        x('Te ____ un feliz viaje.', 'deseo', 'Eu te desejo uma boa viagem.'),
        x('¿Qué ____ tomar la señora?', 'desea', 'O que a senhora deseja tomar?'),
        x('Mis amigos me ____ suerte.', 'desean', 'Meus amigos me desejam sorte.'),
      ],
    }),
    s('faltar', 'verb', {
      definition: 'no estar, o ser necesario todavía',
      definitionPt: 'não estar, ou ser ainda necessário',
      translationPt: 'faltar', english: 'to be missing, to lack', topics: ['time', 'descriptions'],
      examples: [
        x('____ diez minutos para el barco.', 'Faltan', 'Faltam dez minutos para o barco.'),
        x('Me ____ una carta para ganar.', 'falta', 'Falta uma carta para eu ganhar.'),
        x('¿Quién ____? Somos nueve y no diez.', 'falta', 'Quem está faltando? Somos nove e não dez.'),
      ],
    }),
    s('devolver', 'verb', {
      definition: 'dar otra vez algo a su dueño',
      definitionPt: 'dar de volta algo ao dono',
      translationPt: 'devolver', english: 'to give back, to return', topics: ['actions', 'money'],
      antonym: ['prestar', 'emprestar'],
      examples: [
        x('Mañana te ____ el libro.', 'devuelvo', 'Amanhã eu te devolvo o livro.'),
        x('La máquina no ____ cambio.', 'devuelve', 'A máquina não dá troco.'),
        x('Tengo que ____ las llaves del hotel.', 'devolver', 'Tenho que devolver as chaves do hotel.', 'inf'),
      ],
    }),
    s('intentar', 'verb', {
      definition: 'hacer un esfuerzo para lograr algo',
      definitionPt: 'fazer um esforço para conseguir algo',
      translationPt: 'tentar', english: 'to try', topics: ['actions'],
      synonyms: { tratar: 'tratar (de), tentar' },
      examples: [
        x('Yo ____ dormir, pero hay ruido.', 'intento', 'Eu tento dormir, mas tem barulho.'),
        x('El gato ____ abrir la puerta.', 'intenta', 'O gato tenta abrir a porta.'),
        x('¿Por qué no lo ____ tú otra vez?', 'intentas', 'Por que você não tenta de novo?'),
      ],
    }),
    s('cualquiera', 'adjective', {
      definition: 'no importa cuál o quién',
      definitionPt: 'não importa qual ou quem',
      translationPt: 'qualquer (um)', english: 'any, anyone', topics: ['descriptions'],
      examples: [
        x('____ mesa está bien.', 'Cualquier', 'Qualquer mesa está bom.', 'p', { wrong: ['Ninguna', 'Ambos', 'Alguno'] }),
        x('Puedes llamar a ____ hora.', 'cualquier', 'Você pode ligar a qualquer hora.', 'p', { wrong: ['ninguna', 'algún', 'todas'] }),
        x('____ puede aprender a nadar.', 'Cualquiera', 'Qualquer um pode aprender a nadar.', 'p', { wrong: ['Alguno', 'Ambos', 'Varios'] }),
      ],
    }),
    s('según', 'preposition', {
      definition: 'de acuerdo con lo que alguien dice',
      definitionPt: 'de acordo com o que alguém diz',
      translationPt: 'segundo, de acordo com', english: 'according to', topics: ['communication'],
      examples: [
        x('____ el mapa, el faro está aquí.', 'Según', 'Segundo o mapa, o farol fica aqui.', 'p', { wrong: ['Contra', 'Hasta', 'Sin'] }),
        x('____ mi abuela, va a llover.', 'Según', 'Segundo a minha avó, vai chover.', 'p', { wrong: ['Durante', 'Sin', 'Contra'] }),
        x('Es el mejor helado, ____ los turistas.', 'según', 'É o melhor sorvete, segundo os turistas.', 'p', { wrong: ['durante', 'hacia', 'sin'] }),
      ],
    }),
    s('perdón', 'interjection', {
      definition: 'palabra para disculparse',
      definitionPt: 'palavra para se desculpar',
      translationPt: 'desculpa; com licença', english: 'sorry; excuse me', topics: ['communication'],
      examples: [
        x('¡____, no te vi!', 'Perdón', 'Desculpa, não te vi!', 'p', { wrong: ['Gracias', 'Hola', 'Adiós'] }),
        x('____, ¿el puerto está por aquí?', 'Perdón', 'Com licença, o porto fica por aqui?', 'p', { wrong: ['Gracias', 'Adiós', 'Ojalá'] }),
        x('Pide ____ a tu hermana.', 'perdón', 'Peça desculpa à sua irmã.', 'i', { wrong: ['hola', 'adiós', 'gracias'] }),
      ],
    }),
    s('ojalá', 'interjection', {
      definition: 'palabra para decir que queremos mucho que algo pase',
      definitionPt: 'palavra para dizer que queremos muito que algo aconteça',
      translationPt: 'tomara', english: 'hopefully', topics: ['feelings'],
      examples: [
        x('¡____ no llueva mañana!', 'Ojalá', 'Tomara que não chova amanhã!', 'p', { wrong: ['Gracias', 'Perdón', 'Hola'] }),
        x('____ volvamos a vernos.', 'Ojalá', 'Tomara que a gente se veja de novo.', 'p', { wrong: ['Adiós', 'Hola', 'Gracias'] }),
        x('—¿Vienes en verano? —¡____!', 'Ojalá', '— Você vem no verão? — Tomara!', 'p', { wrong: ['Hola', 'Adiós', 'Perdón'] }),
      ],
    }),
    s('triste', 'adjective', {
      definition: 'que tiene ganas de llorar',
      definitionPt: 'que está com vontade de chorar',
      translationPt: 'triste', english: 'sad', topics: ['feelings'],
      antonym: ['alegre', 'alegre'],
      examples: [
        x('Estoy ____ porque se acaba el viaje.', 'triste', 'Estou triste porque a viagem está acabando.'),
        x('Es una canción muy ____.', 'triste', 'É uma música muito triste.'),
        x('Los payasos tienen los ojos ____.', 'tristes', 'Os palhaços têm os olhos tristes.'),
      ],
    }),
    s('alegre', 'adjective', {
      definition: 'que está contento y ríe mucho',
      definitionPt: 'que está contente e ri muito',
      translationPt: 'alegre', english: 'cheerful', topics: ['feelings', 'people'],
      synonyms: { contento: 'contente' }, antonym: ['triste', 'triste'],
      examples: [
        x('Mi suegra es una mujer ____.', 'alegre', 'Minha sogra é uma mulher alegre.'),
        x('Pintan las casas con colores ____.', 'alegres', 'Pintam as casas com cores alegres.'),
        x('Tu risa es muy ____.', 'alegre', 'Sua risada é muito alegre.'),
      ],
    }),
    s('orgulloso', 'adjective', {
      definition: 'muy contento por algo que hizo él o su familia',
      definitionPt: 'muito contente por algo que ele ou a família fez',
      translationPt: 'orgulhoso', english: 'proud', topics: ['feelings'],
      examples: [
        x('Estoy ____ de ti, hijo.', 'orgulloso', 'Estou orgulhoso de você, filho.'),
        x('Mis padres están ____ de mi trabajo.', 'orgullosos', 'Meus pais estão orgulhosos do meu trabalho.'),
        x('La maestra está ____ de sus alumnos.', 'orgullosa', 'A professora está orgulhosa dos alunos.'),
      ],
    }),
    s('nervioso', 'adjective', {
      definition: 'que no está tranquilo',
      definitionPt: 'que não está tranquilo',
      translationPt: 'nervoso', english: 'nervous', topics: ['feelings'],
      antonym: ['tranquilo', 'tranquilo'],
      examples: [
        x('Me pongo ____ antes de los exámenes.', 'nervioso', 'Fico nervoso antes das provas.'),
        x('La novia está muy ____.', 'nerviosa', 'A noiva está muito nervosa.'),
        x('Los perros están ____ por los truenos.', 'nerviosos', 'Os cachorros estão nervosos por causa dos trovões.'),
      ],
    }),
    s('serio', 'adjective', {
      definition: 'que no ríe ni hace bromas; también, importante',
      definitionPt: 'que não ri nem faz piadas; também, importante',
      translationPt: 'sério', english: 'serious', topics: ['people'],
      antonym: ['divertido', 'divertido'],
      examples: [
        x('Mi profesor es muy ____.', 'serio', 'Meu professor é muito sério.'),
        x('Es un problema ____.', 'serio', 'É um problema sério.'),
        x('¿Por qué estás tan ____, Carla?', 'seria', 'Por que você está tão séria, Carla?'),
      ],
    }),
    s('ocupado', 'adjective', {
      definition: 'que tiene mucho que hacer; también, que alguien ya usa',
      definitionPt: 'que tem muito que fazer; também, que alguém já está usando',
      translationPt: 'ocupado', english: 'busy; taken', topics: ['work'],
      antonym: ['libre', 'livre'],
      examples: [
        x('Ahora estoy ____, te llamo luego.', 'ocupado', 'Agora estou ocupado, te ligo depois.'),
        x('¿Esta silla está ____?', 'ocupada', 'Esta cadeira está ocupada?'),
        x('Todos los baños están ____.', 'ocupados', 'Todos os banheiros estão ocupados.'),
      ],
    }),
    s('listo', 'adjective', {
      definition: 'que ya puede empezar; también, inteligente',
      definitionPt: 'que já pode começar; também, inteligente',
      translationPt: 'pronto; esperto', english: 'ready; smart', topics: ['descriptions'],
      examples: [
        x('¿Estás ____, Emilia? El barco no espera.', 'lista', 'Você está pronta, Emilia? O barco não espera.'),
        x('La cena está ____.', 'lista', 'O jantar está pronto.'),
        x('Tu perro es muy ____.', 'listo', 'Seu cachorro é muito esperto.'),
      ],
    }),
    s('oscuro', 'adjective', {
      definition: 'con poca luz',
      definitionPt: 'com pouca luz',
      translationPt: 'escuro', english: 'dark', topics: ['descriptions'],
      antonym: ['claro', 'claro'],
      examples: [
        x('La calle está muy ____ de noche.', 'oscura', 'A rua fica muito escura à noite.'),
        x('Me gusta el chocolate ____.', 'oscuro', 'Gosto de chocolate escuro.'),
        x('Lleva gafas ____.', 'oscuras', 'Está de óculos escuros.'),
      ],
    }),
    s('enorme', 'adjective', {
      definition: 'muy grande',
      definitionPt: 'muito grande',
      translationPt: 'enorme', english: 'huge', topics: ['descriptions'],
      synonyms: { gigante: 'gigante' }, antonym: ['pequeño', 'pequeno'],
      examples: [
        x('Un barco ____ entra en el puerto.', 'enorme', 'Um barco enorme entra no porto.'),
        x('Los árboles de la plaza son ____.', 'enormes', 'As árvores da praça são enormes.'),
        x('Tengo un hambre ____.', 'enorme', 'Estou com uma fome enorme.'),
      ],
    }),
    s('extraño', 'adjective', {
      definition: 'que no es normal o no lo conocemos',
      definitionPt: 'que não é normal ou que não conhecemos',
      translationPt: 'estranho', english: 'strange', topics: ['descriptions'],
      synonyms: { raro: 'estranho' }, antonym: ['normal', 'normal'],
      examples: [
        x('Oigo un ruido ____ en el motor.', 'extraño', 'Ouço um barulho estranho no motor.'),
        x('¡Qué historia tan ____!', 'extraña', 'Que história estranha!'),
        x('Aquí las noches son ____ y bellas.', 'extrañas', 'Aqui as noites são estranhas e belas.'),
      ],
    }),
    s('tonto', 'adjective', {
      definition: 'que piensa poco o hace cosas sin sentido',
      definitionPt: 'que pensa pouco ou faz coisas sem sentido',
      translationPt: 'bobo', english: 'silly, foolish', topics: ['people'],
      antonym: ['inteligente', 'inteligente'],
      examples: [
        x('¡Qué ____ soy! Olvidé el pasaporte.', 'tonto', 'Que bobo eu sou! Esqueci o passaporte.'),
        x('Es una pregunta ____, pero la hago.', 'tonta', 'É uma pergunta boba, mas vou fazer.'),
        x('Me río con chistes ____.', 'tontos', 'Eu rio de piadas bobas.'),
      ],
    }),
    s('faro', 'noun', {
      definition: 'torre con luz que guía a los barcos',
      definitionPt: 'torre com luz que guia os barcos',
      translationPt: 'farol', english: 'lighthouse', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ se enciende a las ocho.', 'faro', 'O farol se acende às oito.'),
        x('Subo al ____ para ver el río.', 'faro', 'Subo no farol para ver o rio.'),
        x('En esta costa hay tres ____.', 'faros', 'Nesta costa tem três faróis.'),
      ],
    }),
    s('luna', 'noun', {
      definition: 'lo que brilla en el cielo de noche, unas veces redondo y otras no',
      definitionPt: 'o que brilha no céu à noite, às vezes redondo e às vezes não',
      translationPt: 'lua', english: 'moon', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ llena ilumina la playa.', 'luna', 'A lua cheia ilumina a praia.'),
        x('Júpiter tiene muchas ____.', 'lunas', 'Júpiter tem muitas luas.'),
        x('Los lobos cantan a la ____.', 'luna', 'Os lobos cantam para a lua.'),
      ],
    }),
    s('cielo', 'noun', {
      definition: 'lo que vemos arriba, azul de día y negro de noche',
      definitionPt: 'o que vemos em cima, azul de dia e preto à noite',
      translationPt: 'céu', english: 'sky', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ está naranja sobre el río.', 'cielo', 'O céu está laranja sobre o rio.'),
        x('No hay una nube en el ____.', 'cielo', 'Não tem uma nuvem no céu.'),
        x('Pinta ____ llenos de estrellas.', 'cielos', 'Pinta céus cheios de estrelas.'),
      ],
    }),
    s('nube', 'noun', {
      definition: 'cosa blanca o gris del cielo que trae la lluvia',
      definitionPt: 'coisa branca ou cinza do céu que traz a chuva',
      translationPt: 'nuvem', english: 'cloud', gender: 'f', topics: ['nature'],
      examples: [
        x('Esa ____ parece un elefante.', 'nube', 'Essa nuvem parece um elefante.'),
        x('Las ____ tapan el sol.', 'nubes', 'As nuvens tapam o sol.'),
        x('Guardo las fotos en la ____.', 'nube', 'Guardo as fotos na nuvem.'),
      ],
    }),
    s('sueño', 'noun', {
      definition: 'historia que vemos al dormir; también, ganas de dormir',
      definitionPt: 'história que vemos ao dormir; também, vontade de dormir',
      translationPt: 'sonho; sono', english: 'dream; sleepiness', gender: 'm', topics: ['feelings', 'health'],
      examples: [
        x('Tengo mucho ____, me voy a la cama.', 'sueño', 'Estou com muito sono, vou para a cama.'),
        x('Mi ____ es conocer Toledo.', 'sueño', 'Meu sonho é conhecer Toledo.'),
        x('Cuenta sus ____ en un cuaderno.', 'sueños', 'Conta os sonhos em um caderno.'),
      ],
    }),
    s('recuerdo', 'noun', {
      definition: 'algo del pasado que tenemos en la mente; también, objeto que traemos de un viaje',
      definitionPt: 'algo do passado que temos na mente; também, objeto que trazemos de uma viagem',
      translationPt: 'lembrança', english: 'memory; souvenir', gender: 'm', topics: ['feelings'],
      examples: [
        x('Este viaje me deja buenos ____.', 'recuerdos', 'Esta viagem me deixa boas lembranças.'),
        x('Compro un ____ para mi hermana.', 'recuerdo', 'Compro uma lembrança para a minha irmã.'),
        x('Mi primer ____ es del mar.', 'recuerdo', 'Minha primeira lembrança é do mar.'),
      ],
    }),
    s('abrazo', 'noun', {
      definition: 'acción de rodear a alguien con los brazos',
      definitionPt: 'ação de envolver alguém com os braços',
      translationPt: 'abraço', english: 'hug', gender: 'm', topics: ['people', 'feelings'],
      examples: [
        x('Dame un ____.', 'abrazo', 'Me dá um abraço.'),
        x('Los ____ de mi abuela curan todo.', 'abrazos', 'Os abraços da minha avó curam tudo.'),
        x('Un ____ y hasta pronto.', 'abrazo', 'Um abraço e até logo.'),
      ],
    }),
    s('sonrisa', 'noun', {
      definition: 'gesto de la boca cuando estamos contentos',
      definitionPt: 'gesto da boca quando estamos contentes',
      translationPt: 'sorriso', english: 'smile', gender: 'f', topics: ['feelings'],
      examples: [
        x('Tienes una ____ preciosa.', 'sonrisa', 'Você tem um sorriso lindo.'),
        x('Nos recibe con una ____.', 'sonrisa', 'Ele nos recebe com um sorriso.'),
        x('Las ____ de los niños en la foto son reales.', 'sonrisas', 'Os sorrisos das crianças na foto são reais.'),
      ],
    }),
    s('miedo', 'noun', {
      definition: 'lo que sentimos ante un peligro',
      definitionPt: 'o que sentimos diante de um perigo',
      translationPt: 'medo', english: 'fear', gender: 'm', topics: ['feelings'],
      examples: [
        x('Tengo ____ de los aviones.', 'miedo', 'Tenho medo de avião.'),
        x('Mi hijo no tiene ____ a la oscuridad.', 'miedo', 'Meu filho não tem medo do escuro.'),
        x('En el diario cuenta sus ____.', 'miedos', 'No diário conta os seus medos.'),
      ],
    }),
    s('suerte', 'noun', {
      definition: 'lo que tiene quien gana la lotería',
      definitionPt: 'o que tem quem ganha na loteria',
      translationPt: 'sorte', english: 'luck', gender: 'f', topics: ['feelings'],
      examples: [
        x('¡Buena ____ en la aduana!', 'suerte', 'Boa sorte na aduana!'),
        x('Qué ____ tienes con el tiempo.', 'suerte', 'Que sorte você tem com o tempo.'),
        x('El trece me da mala ____.', 'suerte', 'O treze me dá azar.'),
      ],
    }),
    s('fin', 'noun', {
      definition: 'parte última de algo',
      definitionPt: 'parte última de algo',
      translationPt: 'fim', english: 'end', gender: 'm', topics: ['time'],
      synonyms: { final: 'final' }, antonym: ['principio', 'começo'],
      examples: [
        x('Es el ____ de la primera etapa.', 'fin', 'É o fim da primeira etapa.'),
        x('El ____ de semana viajamos.', 'fin', 'No fim de semana viajamos.'),
        x('Trabajo dos ____ de semana al mes.', 'fines', 'Trabalho dois fins de semana por mês.'),
      ],
    }),
    s('principio', 'noun', {
      definition: 'primera parte de algo',
      definitionPt: 'primeira parte de algo',
      translationPt: 'começo, princípio', english: 'beginning', gender: 'm', topics: ['time'],
      synonyms: { comienzo: 'começo' }, antonym: ['fin', 'fim'],
      examples: [
        x('El ____ del libro es lento.', 'principio', 'O começo do livro é lento.'),
        x('Al ____ no entendía nada.', 'principio', 'No começo eu não entendia nada.'),
        x('Una mujer de ____ no miente.', 'principios', 'Uma mulher de princípios não mente.'),
      ],
    }),
    s('cambio', 'noun', {
      definition: 'acción de hacer algo diferente; también, dinero que nos devuelven',
      definitionPt: 'ação de tornar algo diferente; também, dinheiro que nos devolvem',
      translationPt: 'mudança; troco', english: 'change', gender: 'm', topics: ['money', 'actions'],
      examples: [
        x('Aquí tiene su ____.', 'cambio', 'Aqui está o seu troco.'),
        x('Mudarme fue un gran ____.', 'cambio', 'Mudar de casa foi uma grande mudança.', 'pp'),
        x('No me gustan los ____ de planes.', 'cambios', 'Não gosto de mudanças de planos.'),
      ],
    }),
    s('carta', 'noun', {
      definition: 'papel que escribimos a alguien; también, lista de platos',
      definitionPt: 'papel que escrevemos para alguém; também, lista de pratos',
      translationPt: 'carta; cardápio', english: 'letter; menu', gender: 'f', topics: ['communication', 'food'],
      examples: [
        x('Le escribo una ____ a mi abuela.', 'carta', 'Escrevo uma carta para a minha avó.'),
        x('La ____, por favor.', 'carta', 'O cardápio, por favor.'),
        x('Jugamos a las ____ en el barco.', 'cartas', 'Jogamos cartas no barco.'),
      ],
    }),
    s('mensaje', 'noun', {
      definition: 'texto corto que enviamos a alguien',
      definitionPt: 'texto curto que enviamos a alguém',
      translationPt: 'mensagem', english: 'message', gender: 'm', topics: ['communication'],
      examples: [
        x('Tengo diez ____ sin leer.', 'mensajes', 'Tenho dez mensagens não lidas.'),
        x('Te mando un ____ al llegar.', 'mensaje', 'Te mando uma mensagem quando chegar.'),
        x('Su ____ dice solo "ya voy".', 'mensaje', 'A mensagem dele diz só "já vou".'),
      ],
    }),
    s('teléfono', 'noun', {
      definition: 'aparato para hablar con personas que están lejos',
      definitionPt: 'aparelho para falar com pessoas que estão longe',
      translationPt: 'telefone', english: 'phone', gender: 'm', topics: ['communication'],
      examples: [
        x('Suena el ____ y nadie contesta.', 'teléfono', 'Toca o telefone e ninguém atende.'),
        x('¿Me das tu número de ____?', 'teléfono', 'Você me dá o seu número de telefone?'),
        x('Los ____ deben estar apagados.', 'teléfonos', 'Os telefones devem estar desligados.'),
      ],
    }),
    s('salida', 'noun', {
      definition: 'lugar por donde se va hacia fuera',
      definitionPt: 'lugar por onde se vai para fora',
      translationPt: 'saída', english: 'exit', gender: 'f', topics: ['places', 'transport'],
      antonym: ['entrada', 'entrada'],
      examples: [
        x('¿Dónde está la ____?', 'salida', 'Onde fica a saída?'),
        x('El teatro tiene cuatro ____.', 'salidas', 'O teatro tem quatro saídas.'),
        x('Nos vemos en la ____ del metro.', 'salida', 'A gente se vê na saída do metrô.'),
      ],
    }),
    s('entrada', 'noun', {
      definition: 'lugar por donde pasamos hacia dentro; también, papel para ver un espectáculo',
      definitionPt: 'lugar por onde passamos para dentro; também, papel para ver um espetáculo',
      translationPt: 'entrada; ingresso', english: 'entrance; ticket', gender: 'f', topics: ['places', 'hobbies'],
      antonym: ['salida', 'saída'],
      examples: [
        x('La ____ al faro cuesta poco.', 'entrada', 'A entrada para o farol custa pouco.'),
        x('Compro dos ____ para el concierto.', 'entradas', 'Compro dois ingressos para o show.'),
        x('Hay un guardia en la ____.', 'entrada', 'Tem um guarda na entrada.'),
      ],
    }),
    s('abuelo', 'noun', {
      definition: 'padre de mi padre o de mi madre',
      definitionPt: 'pai do meu pai ou da minha mãe',
      translationPt: 'avô', english: 'grandfather', gender: 'm', topics: ['people'],
      examples: [
        x('Mi ____ pesca en el río.', 'abuelo', 'Meu avô pesca no rio.'),
        x('Mis ____ se conocieron en un baile.', 'abuelos', 'Meus avós se conheceram em um baile.', 'pp'),
        x('Llevo el reloj de mi ____.', 'abuelo', 'Uso o relógio do meu avô.'),
      ],
    }),
    s('sorpresa', 'noun', {
      definition: 'algo que no esperábamos',
      definitionPt: 'algo que não esperávamos',
      translationPt: 'surpresa', english: 'surprise', gender: 'f', topics: ['feelings'],
      examples: [
        x('¡Qué ____ verte aquí!', 'sorpresa', 'Que surpresa ver você aqui!'),
        x('La vida está llena de ____.', 'sorpresas', 'A vida é cheia de surpresas.'),
        x('Le preparan una fiesta ____.', 'sorpresa', 'Preparam uma festa surpresa para ele.'),
      ],
    }),
    s('paz', 'noun', {
      definition: 'estado sin guerra ni ruido',
      definitionPt: 'estado sem guerra nem barulho',
      translationPt: 'paz', english: 'peace', gender: 'f', topics: ['feelings'],
      antonym: ['guerra', 'guerra'],
      examples: [
        x('Este lugar me da mucha ____.', 'paz', 'Este lugar me dá muita paz.'),
        x('Los dos países firman la ____.', 'paz', 'Os dois países assinam a paz.'),
        x('Déjame en ____, por favor.', 'paz', 'Me deixe em paz, por favor.'),
      ],
    }),
    s('secreto', 'noun', {
      definition: 'algo que no contamos a nadie',
      definitionPt: 'algo que não contamos a ninguém',
      translationPt: 'segredo', english: 'secret', gender: 'm', topics: ['people', 'communication'],
      examples: [
        x('¿Sabes guardar un ____?', 'secreto', 'Você sabe guardar um segredo?'),
        x('La casa vieja tiene muchos ____.', 'secretos', 'A casa velha tem muitos segredos.'),
        x('El ____ de la receta es la canela.', 'secreto', 'O segredo da receita é a canela.'),
      ],
    }),
    s('vuelta', 'noun', {
      definition: 'paseo corto; también, acción de volver',
      definitionPt: 'passeio curto; também, ação de voltar',
      translationPt: 'volta', english: 'stroll; return', gender: 'f', topics: ['actions', 'transport'],
      examples: [
        x('Damos una ____ por el centro.', 'vuelta', 'Damos uma volta pelo centro.'),
        x('El billete de ida y ____ es más barato.', 'vuelta', 'A passagem de ida e volta é mais barata.'),
        x('La rueda da diez ____.', 'vueltas', 'A roda dá dez voltas.'),
      ],
    }),
  ],
}
