import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { jerezTalk } from '../phrases/b2-jerez.ts'

// City 54: Jerez. The school of the dancing horses: discipline, patience and character.

const s = spanishSense('B2')

export const phase54: Phase = {
  id: 'es:b2:04',
  number: 54,
  cefr: 'B2',
  city: 'Jerez de la Frontera',
  region: 'Espanha',
  arrival: 'O ar cheira a couro, feno e vinho guardado em barril. Na escola real, os cavalos andaluzes dançam ao som de música clássica. Aqui ninguém manda no cavalo: primeiro é preciso merecer a confiança dele.',
  senses: [
    s('establo', 'noun', {
      definition: 'lugar donde duermen los caballos y las vacas',
      definitionPt: 'lugar onde dormem os cavalos e as vacas',
      translationPt: 'estábulo', english: 'stable', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ huele a hierba seca.', 'establo', 'O estábulo cheira a capim seco.'),
        x('Limpian los ____ antes del amanecer.', 'establos', 'Limpam os estábulos antes do amanhecer.'),
        x('Encerró el caballo en el ____.', 'establo', 'Trancou o cavalo no estábulo.', 'pp'),
      ],
    }),
    s('rienda', 'noun', {
      definition: 'correa con la que se dirige un caballo',
      definitionPt: 'correia com que se dirige um cavalo',
      translationPt: 'rédea', english: 'rein', gender: 'f', topics: ['animals'],
      examples: [
        x('No tires de las ____.', 'riendas', 'Não puxe as rédeas.', 's'),
        x('Sujeta la ____ con dos dedos.', 'rienda', 'Segure a rédea com dois dedos.', 'i'),
        x('Tomó las ____ del negocio familiar.', 'riendas', 'Tomou as rédeas do negócio da família.', 'pp'),
      ],
    }),
    s('raza', 'noun', {
      definition: 'grupo de animales con las mismas características',
      definitionPt: 'grupo de animais com as mesmas características',
      translationPt: 'raça', english: 'breed, race', gender: 'f', topics: ['animals'],
      examples: [
        x('¿De qué ____ es tu perro?', 'raza', 'De que raça é o seu cachorro?'),
        x('Es una ____ noble y tranquila.', 'raza', 'É uma raça nobre e tranquila.'),
        x('Cruzaron dos ____ de ovejas.', 'razas', 'Cruzaram duas raças de ovelhas.', 'pp'),
      ],
    }),
    s('postura', 'noun', {
      definition: 'manera de poner el cuerpo; también, opinión sobre un tema',
      definitionPt: 'maneira de pôr o corpo; também, opinião sobre um tema',
      translationPt: 'postura, posição', english: 'posture, stance', gender: 'f', topics: ['health', 'communication'],
      examples: [
        x('Corrige tu ____: espalda recta.', 'postura', 'Corrija a sua postura: costas retas.', 'i'),
        x('Es una ____ difícil de defender.', 'postura', 'É uma posição difícil de defender.'),
        x('Cambia de ____ cada cinco minutos.', 'postura', 'Muda de posição a cada cinco minutos.'),
      ],
    }),
    s('elegancia', 'noun', {
      definition: 'buen gusto al vestir o al moverse',
      definitionPt: 'bom gosto ao se vestir ou se mover',
      translationPt: 'elegância', english: 'elegance', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Camina con ____ y sin prisa.', 'elegancia', 'Anda com elegância e sem pressa.'),
        x('La ____ no está en el precio.', 'elegancia', 'A elegância não está no preço.'),
        x('Perdió el partido con ____.', 'elegancia', 'Perdeu o jogo com elegância.', 'pp'),
      ],
    }),
    s('vocación', 'noun', {
      definition: 'deseo profundo de dedicarse a algo',
      definitionPt: 'desejo profundo de se dedicar a algo',
      translationPt: 'vocação', english: 'vocation, calling', gender: 'f', topics: ['work'],
      examples: [
        x('Es médica por ____.', 'vocación', 'É médica por vocação.'),
        x('Descubrió su ____ a los cincuenta.', 'vocación', 'Descobriu a sua vocação aos cinquenta.', 'pp'),
        x('Sin ____ nadie aguanta este horario.', 'vocación', 'Sem vocação ninguém aguenta este horário.'),
      ],
    }),
    s('disciplina', 'noun', {
      definition: 'orden y constancia para cumplir reglas o metas',
      definitionPt: 'ordem e constância para cumprir regras ou metas',
      translationPt: 'disciplina', english: 'discipline', gender: 'f', topics: ['work', 'actions'],
      examples: [
        x('La ____ empieza a las seis.', 'disciplina', 'A disciplina começa às seis.'),
        x('Con ____ y cariño aprenden todo.', 'disciplina', 'Com disciplina e carinho aprendem tudo.'),
        x('Me falta ____ para estudiar.', 'disciplina', 'Falta-me disciplina para estudar.'),
      ],
    }),
    s('instinto', 'noun', {
      definition: 'impulso natural, sin pensar',
      definitionPt: 'impulso natural, sem pensar',
      translationPt: 'instinto', english: 'instinct', gender: 'm', topics: ['animals', 'feelings'],
      examples: [
        x('El ____ del caballo es huir.', 'instinto', 'O instinto do cavalo é fugir.'),
        x('Seguí mi ____ y acerté.', 'instinto', 'Segui o meu instinto e acertei.', 'pp'),
        x('Los gatos conservan sus ____.', 'instintos', 'Os gatos conservam os seus instintos.'),
      ],
    }),
    s('temperamento', 'noun', {
      definition: 'forma de ser y de reaccionar',
      definitionPt: 'jeito de ser e de reagir',
      translationPt: 'temperamento', english: 'temperament', gender: 'm', topics: ['people'],
      synonyms: { carácter: 'gênio' },
      examples: [
        x('Tiene un ____ fuerte.', 'temperamento', 'Tem um temperamento forte.'),
        x('Su ____ tranquilo ayuda al grupo.', 'temperamento', 'O temperamento calmo dela ajuda o grupo.'),
        x('Los dos hermanos tienen ____ opuestos.', 'temperamentos', 'Os dois irmãos têm temperamentos opostos.'),
      ],
    }),
    s('pasto', 'noun', {
      definition: 'hierba que comen los animales',
      definitionPt: 'capim que os animais comem',
      translationPt: 'pasto', english: 'pasture, grass', gender: 'm', topics: ['nature'],
      examples: [
        x('Las vacas buscan ____ fresco.', 'pasto', 'As vacas procuram pasto fresco.'),
        x('Este año hay poco ____.', 'pasto', 'Este ano há pouco pasto.'),
        x('Quemaron los ____ viejos.', 'pastos', 'Queimaram os pastos velhos.', 'pp'),
      ],
    }),
    s('granjero', 'noun', {
      definition: 'persona que cría animales y trabaja el campo',
      definitionPt: 'pessoa que cria animais e trabalha no campo',
      translationPt: 'fazendeiro, granjeiro', english: 'farmer', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ vende huevos en la puerta.', 'granjero', 'O fazendeiro vende ovos na porta.'),
        x('Unos ____ adoptaron el burro.', 'granjeros', 'Uns fazendeiros adotaram o burro.', 'pp'),
        x('Mi tío era ____ en Badajoz.', 'granjero', 'Meu tio era fazendeiro em Badajoz.', 'im'),
      ],
    }),
    s('veterinario', 'noun', {
      definition: 'médico de animales',
      definitionPt: 'médico de animais',
      translationPt: 'veterinário', english: 'vet', gender: 'm', topics: ['work', 'animals'],
      examples: [
        x('El ____ llega en diez minutos.', 'veterinario', 'O veterinário chega em dez minutos.'),
        x('Llevé al gato al ____.', 'veterinario', 'Levei o gato ao veterinário.', 'pp'),
        x('La ____ revisa las patas.', 'veterinaria', 'A veterinária examina as patas.', 'p', { wrong: ['bailarina', 'enfermera', 'viajera'] }),
      ],
    }),
    s('cualidad', 'noun', {
      definition: 'característica buena de alguien o algo',
      definitionPt: 'característica boa de alguém ou algo',
      translationPt: 'qualidade', english: 'quality, trait', gender: 'f', topics: ['people'],
      synonyms: { virtud: 'virtude' }, antonym: ['defecto', 'defeito'],
      examples: [
        x('Su mejor ____ es la paciencia.', 'cualidad', 'A melhor qualidade dele é a paciência.'),
        x('Tiene muchas ____, pero llega tarde.', 'cualidades', 'Tem muitas qualidades, mas chega atrasado.'),
        x('¿Qué ____ buscas en un amigo?', 'cualidad', 'Que qualidade você procura em um amigo?'),
      ],
      note: 'Cualidad é característica boa; calidad é o nível de um produto: ropa de calidad.',
    }),
    s('lealtad', 'noun', {
      definition: 'cuando nunca traicionas a los tuyos',
      definitionPt: 'quando você nunca trai os seus',
      translationPt: 'lealdade', english: 'loyalty', gender: 'f', topics: ['people'],
      antonym: ['traición', 'traição'],
      examples: [
        x('Premiaron su ____ a la empresa.', 'lealtad', 'Premiaram a lealdade dele à empresa.', 'pp'),
        x('Un perro da ____ sin pedir nada.', 'lealtad', 'Um cachorro dá lealdade sem pedir nada.'),
        x('Dudo de su ____.', 'lealtad', 'Duvido da lealdade dele.'),
      ],
    }),
    s('valentía', 'noun', {
      definition: 'fuerza para enfrentar el miedo',
      definitionPt: 'força para enfrentar o medo',
      translationPt: 'valentia, coragem', english: 'bravery', gender: 'f', topics: ['people', 'feelings'],
      synonyms: { valor: 'coragem' }, antonym: ['cobardía', 'covardia'],
      examples: [
        x('Montó con ____ tras la caída.', 'valentía', 'Montou com coragem depois da queda.', 'pp'),
        x('Hace falta ____ para pedir perdón.', 'valentía', 'É preciso coragem para pedir perdão.'),
        x('La medalla premia la ____.', 'valentía', 'A medalha premia a coragem.'),
      ],
    }),
    s('cabalgar', 'verb', {
      definition: 'ir a caballo',
      definitionPt: 'andar a cavalo',
      translationPt: 'cavalgar', english: 'to ride', topics: ['animals', 'sports'],
      examples: [
        x('____ por la playa al atardecer.', 'Cabalgamos', 'Cavalgamos pela praia ao entardecer.', 'pp'),
        x('Aprendió a ____ antes que a leer.', 'cabalgar', 'Aprendeu a cavalgar antes de ler.', 'inf'),
        x('Los reyes ____ delante.', 'cabalgaban', 'Os reis cavalgavam na frente.', 'im'),
      ],
    }),
    s('obedecer', 'verb', {
      definition: 'hacer lo que otro manda',
      definitionPt: 'fazer o que outro manda',
      translationPt: 'obedecer', english: 'to obey', topics: ['actions'],
      antonym: ['desobedecer', 'desobedecer'],
      examples: [
        x('Este caballo solo ____ a su dueño.', 'obedece', 'Este cavalo só obedece ao dono.'),
        x('____ cuando me explican por qué.', 'Obedezco', 'Obedeço quando me explicam por quê.'),
        x('No ____ la señal de alto.', 'obedeció', 'Não obedeceu à placa de pare.', 'pp'),
      ],
    }),
    s('educar', 'verb', {
      definition: 'enseñar a alguien a vivir y a portarse bien',
      definitionPt: 'ensinar alguém a viver e a se comportar bem',
      translationPt: 'educar', english: 'to educate, to bring up', topics: ['people', 'work'],
      examples: [
        x('____ no es gritar.', 'Educar', 'Educar não é gritar.', 'inf'),
        x('Sus abuelos lo ____ en el campo.', 'educaron', 'Os avós dele o educaram no campo.', 'pp'),
        x('Se ____ con el ejemplo.', 'educa', 'Educa-se com o exemplo.'),
      ],
    }),
    s('cepillar', 'verb', {
      definition: 'limpiar o peinar con un cepillo',
      definitionPt: 'limpar ou pentear com uma escova',
      translationPt: 'escovar', english: 'to brush', topics: ['actions'],
      examples: [
        x('____ el caballo antes de montar.', 'Cepilla', 'Escove o cavalo antes de montar.', 'i'),
        x('Se ____ los dientes tres veces al día.', 'cepilla', 'Escova os dentes três vezes ao dia.'),
        x('Ayer ____ el abrigo de lana.', 'cepillé', 'Ontem escovei o casaco de lã.', 'pp'),
      ],
    }),
    s('guiar', 'verb', {
      definition: 'mostrar el camino',
      definitionPt: 'mostrar o caminho',
      translationPt: 'guiar', english: 'to guide', topics: ['actions'],
      examples: [
        x('Las estrellas ____ a los marineros.', 'guiaban', 'As estrelas guiavam os marinheiros.', 'im'),
        x('____ al caballo con la voz.', 'Guía', 'Guie o cavalo com a voz.', 'i'),
        x('El perro ____ a su dueño ciego.', 'guía', 'O cachorro guia o seu dono cego.'),
      ],
    }),
    s('tranquilizar', 'verb', {
      definition: 'hacer que alguien deje de estar nervioso',
      definitionPt: 'fazer com que alguém deixe de ficar nervoso',
      translationPt: 'acalmar, tranquilizar', english: 'to calm, to reassure', topics: ['feelings'],
      synonyms: { calmar: 'acalmar' },
      examples: [
        x('La música ____ a los potros.', 'tranquiliza', 'A música acalma os potros.'),
        x('Tus palabras me ____.', 'tranquilizan', 'As suas palavras me tranquilizam.'),
        x('Intenté ____ a la madre.', 'tranquilizar', 'Tentei acalmar a mãe.', 'inf'),
      ],
    }),
    s('acomodar', 'verb', {
      definition: 'poner algo o a alguien en un lugar cómodo o adecuado',
      definitionPt: 'pôr algo ou alguém num lugar confortável ou adequado',
      translationPt: 'acomodar', english: 'to settle, to arrange', topics: ['actions'],
      examples: [
        x('____ a los invitados en primera fila.', 'Acomodaron', 'Acomodaram os convidados na primeira fila.', 'pp'),
        x('El gato se ____ en mi silla.', 'acomoda', 'O gato se acomoda na minha cadeira.'),
        x('Falta ____ la silla de montar.', 'acomodar', 'Falta ajeitar a sela.', 'inf'),
      ],
    }),
    s('presumir', 'verb', {
      definition: 'mostrar con orgullo lo que uno tiene',
      definitionPt: 'mostrar com orgulho o que se tem',
      translationPt: 'exibir-se, gabar-se', english: 'to show off', topics: ['people', 'communication'],
      examples: [
        x('____ de coche nuevo.', 'Presume', 'Ele se gaba do carro novo.'),
        x('No me gusta ____, pero gané.', 'presumir', 'Não gosto de me gabar, mas ganhei.', 'inf'),
        x('Los caballos también ____.', 'presumen', 'Os cavalos também se exibem.'),
      ],
    }),
    s('leal', 'adjective', {
      definition: 'que nunca traiciona a sus amigos',
      definitionPt: 'que nunca trai os amigos',
      translationPt: 'leal', english: 'loyal', topics: ['people'],
      synonyms: { fiel: 'fiel' }, antonym: ['traidor', 'traidor'],
      examples: [
        x('Es un amigo ____.', 'leal', 'É um amigo leal.'),
        x('Fueron ____ hasta el final.', 'leales', 'Foram leais até o fim.', 'pp'),
        x('Busco una compañera ____ para el viaje.', 'leal', 'Procuro uma companheira leal para a viagem.'),
      ],
    }),
    s('terco', 'adjective', {
      definition: 'que no cambia de idea aunque se equivoque',
      definitionPt: 'que não muda de ideia mesmo se estiver errado',
      translationPt: 'teimoso', english: 'stubborn', topics: ['people'],
      examples: [
        x('El burro es ____, y yo también.', 'terco', 'O burro é teimoso, e eu também.'),
        x('¡Qué ____ eres!', 'terca', 'Como você é teimosa!'),
        x('Son tan ____ que no se hablan.', 'tercos', 'São tão teimosos que não se falam.'),
      ],
    }),
    s('rebelde', 'adjective', {
      definition: 'que no acepta órdenes',
      definitionPt: 'que não aceita ordens',
      translationPt: 'rebelde', english: 'rebellious, rebel', topics: ['people'],
      antonym: ['dócil', 'dócil'],
      examples: [
        x('Fue una alumna ____ y brillante.', 'rebelde', 'Foi uma aluna rebelde e brilhante.', 'pp'),
        x('Tengo el pelo ____.', 'rebelde', 'Tenho o cabelo rebelde.'),
        x('Los más ____ aprenden mejor con juegos.', 'rebeldes', 'Os mais rebeldes aprendem melhor com jogos.'),
      ],
    }),
    s('firmemente', 'adverb', {
      definition: 'con fuerza y seguridad',
      definitionPt: 'com força e segurança',
      translationPt: 'firmemente', english: 'firmly', topics: ['actions'],
      examples: [
        x('Sujete ____ la cuerda.', 'firmemente', 'Segure firmemente a corda.', 'i'),
        x('Creo ____ en este equipo.', 'firmemente', 'Acredito firmemente nesta equipe.'),
        x('Se negó ____ a usar el látigo.', 'firmemente', 'Recusou-se firmemente a usar o chicote.', 'pp'),
      ],
    }),
    s('atentamente', 'adverb', {
      definition: 'con mucho cuidado; también, para cerrar una carta formal',
      definitionPt: 'com muito cuidado; também, para fechar uma carta formal',
      translationPt: 'atentamente', english: 'carefully; yours sincerely', topics: ['actions', 'communication'],
      examples: [
        x('Observa ____ las orejas del caballo.', 'atentamente', 'Observe atentamente as orelhas do cavalo.', 'i'),
        x('Escucho ____ sus consejos.', 'atentamente', 'Ouço atentamente os seus conselhos.'),
        x('Lea ____ antes de firmar.', 'atentamente', 'Leia atentamente antes de assinar.', 'i'),
      ],
    }),
    s('carro', 'noun', {
      definition: 'vehículo de madera tirado por animales',
      definitionPt: 'veículo de madeira puxado por animais',
      translationPt: 'carroça', english: 'cart', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ iba lleno de uvas.', 'carro', 'A carroça ia cheia de uvas.', 'im'),
        x('Dos bueyes tiran del ____.', 'carro', 'Dois bois puxam a carroça.'),
        x('En la feria pasean en ____ con flores.', 'carros', 'Na feira passeiam em carroças com flores.'),
      ],
      note: 'Na América Latina, carro é o automóvel; na Espanha o automóvel é coche.',
    }),
    s('látigo', 'noun', {
      definition: 'cuerda larga para golpear, que usaban los domadores',
      definitionPt: 'corda comprida para bater, que os domadores usavam',
      translationPt: 'chicote', english: 'whip', gender: 'm', topics: ['animals'],
      examples: [
        x('Aquí está prohibido el ____.', 'látigo', 'Aqui o chicote é proibido.'),
        x('El domador soltó el ____.', 'látigo', 'O domador largou o chicote.', 'pp'),
        x('Se oyó un golpe de ____.', 'látigo', 'Ouviu-se um estalo de chicote.', 'pp'),
      ],
    }),
    s('manada', 'noun', {
      definition: 'grupo de animales que viven juntos',
      definitionPt: 'grupo de animais que vivem juntos',
      translationPt: 'manada', english: 'herd, pack', gender: 'f', topics: ['animals'],
      examples: [
        x('Una ____ cruzó el río.', 'manada', 'Uma manada cruzou o rio.', 'pp'),
        x('El líder de la ____ suele ser una yegua.', 'manada', 'O líder da manada costuma ser uma égua.'),
        x('Los lobos cazan en ____.', 'manada', 'Os lobos caçam em alcateia.'),
      ],
    }),
    s('cachorro', 'noun', {
      definition: 'hijo pequeño de una perra, una leona o una osa',
      definitionPt: 'filhote de uma cadela, uma leoa ou uma ursa',
      translationPt: 'filhote', english: 'puppy, cub', gender: 'm', topics: ['animals'],
      examples: [
        x('La perra cuida a sus ____.', 'cachorros', 'A cadela cuida dos seus filhotes.'),
        x('El ____ se durmió en mi zapato.', 'cachorro', 'O filhote dormiu no meu sapato.', 'pp'),
        x('Adoptamos un ____ de dos meses.', 'cachorro', 'Adotamos um filhote de dois meses.', 'pp'),
      ],
      note: 'Falso amigo: o cachorro adulto é perro.',
    }),
    s('acostumbrado', 'adjective', {
      definition: 'que ya no se sorprende de algo porque lo hace siempre',
      definitionPt: 'que já não estranha algo porque faz sempre',
      translationPt: 'acostumado', english: 'used to', topics: ['descriptions'],
      examples: [
        x('Está ____ al ruido.', 'acostumbrado', 'Está acostumado ao barulho.'),
        x('No estoy ____ a cenar tan tarde.', 'acostumbrada', 'Não estou acostumada a jantar tão tarde.'),
        x('Son animales ____ a la gente.', 'acostumbrados', 'São animais acostumados com as pessoas.'),
      ],
    }),
    s('delicado', 'adjective', {
      definition: 'que se rompe o se enferma con facilidad; también, fino',
      definitionPt: 'que quebra ou adoece com facilidade; também, fino',
      translationPt: 'delicado', english: 'delicate', topics: ['descriptions'],
      antonym: ['resistente', 'resistente'],
      examples: [
        x('Las patas son la parte más ____.', 'delicada', 'As patas são a parte mais delicada.'),
        x('Es un tema ____.', 'delicado', 'É um assunto delicado.'),
        x('Hizo un gesto ____ con la mano.', 'delicado', 'Fez um gesto delicado com a mão.', 'pp'),
      ],
    }),
    s('impaciente', 'adjective', {
      definition: 'que no sabe esperar',
      definitionPt: 'que não sabe esperar',
      translationPt: 'impaciente', english: 'impatient', topics: ['people'],
      antonym: ['paciente', 'paciente'],
      examples: [
        x('El público está ____.', 'impaciente', 'O público está impaciente.'),
        x('No seas ____: el caballo lo nota.', 'impaciente', 'Não seja impaciente: o cavalo percebe.', 's'),
        x('Los niños ____ patean la valla.', 'impacientes', 'As crianças impacientes chutam a cerca.'),
      ],
    }),
    s('feroz', 'adjective', {
      definition: 'muy agresivo y salvaje',
      definitionPt: 'muito agressivo e selvagem',
      translationPt: 'feroz', english: 'fierce', topics: ['animals', 'descriptions'],
      examples: [
        x('Tenía un hambre ____.', 'feroz', 'Estava com uma fome feroz.', 'im'),
        x('El perro parece ____, pero es un bebé.', 'feroz', 'O cachorro parece feroz, mas é um bebê.'),
        x('Fueron críticas ____.', 'feroces', 'Foram críticas ferozes.', 'pp'),
      ],
    }),
    s('muscular', 'adjective', {
      definition: 'de los músculos',
      definitionPt: 'dos músculos',
      translationPt: 'muscular', english: 'muscular', topics: ['health'],
      examples: [
        x('Tengo un dolor ____ en la pierna.', 'muscular', 'Estou com uma dor muscular na perna.'),
        x('El masaje quita la tensión ____.', 'muscular', 'A massagem tira a tensão muscular.'),
        x('Sufre problemas ____ desde la caída.', 'musculares', 'Sofre problemas musculares desde a queda.'),
      ],
    }),
    s('sujetar', 'verb', {
      definition: 'agarrar algo para que no se caiga ni se escape',
      definitionPt: 'agarrar algo para que não caia nem escape',
      translationPt: 'segurar', english: 'to hold', topics: ['actions'],
      synonyms: { agarrar: 'agarrar' }, antonym: ['soltar', 'soltar'],
      examples: [
        x('¿Me ____ el sombrero?', 'sujetas', 'Você segura o meu chapéu?'),
        x('____ al niño por el brazo.', 'Sujetó', 'Segurou o menino pelo braço.', 'pp'),
        x('Sirve para ____ la puerta.', 'sujetar', 'Serve para segurar a porta.', 'inf'),
      ],
    }),
    s('amarrar', 'verb', {
      definition: 'unir algo con una cuerda para que no se mueva',
      definitionPt: 'prender algo com uma corda para que não se mexa',
      translationPt: 'amarrar', english: 'to tie up', topics: ['actions'],
      synonyms: { atar: 'atar' }, antonym: ['desatar', 'desamarrar'],
      examples: [
        x('____ el barco al muelle.', 'Amarra', 'Amarre o barco no cais.', 'i'),
        x('El caballo está ____ a un árbol.', 'amarrado', 'O cavalo está amarrado a uma árvore.'),
        x('____ las maletas en el techo.', 'Amarraron', 'Amarraram as malas no teto.', 'pp'),
      ],
    }),
    s('frotar', 'verb', {
      definition: 'pasar la mano o un paño muchas veces con fuerza',
      definitionPt: 'passar a mão ou um pano muitas vezes com força',
      translationPt: 'esfregar', english: 'to rub', topics: ['actions'],
      examples: [
        x('Se ____ las manos de frío.', 'frotaba', 'Esfregava as mãos de frio.', 'im'),
        x('____ la mancha con limón.', 'Frota', 'Esfregue a mancha com limão.', 'i'),
        x('Le ____ el cuello al potro.', 'froté', 'Esfreguei o pescoço do potro.', 'pp'),
      ],
    }),
    s('torpe', 'adjective', {
      definition: 'que se mueve mal o rompe cosas sin querer',
      definitionPt: 'que se move mal ou quebra coisas sem querer',
      translationPt: 'desajeitado', english: 'clumsy', topics: ['people'],
      antonym: ['hábil', 'habilidoso'],
      examples: [
        x('Soy muy ____ bailando.', 'torpe', 'Sou muito desajeitado dançando.'),
        x('El potro da pasos ____.', 'torpes', 'O potro dá passos desajeitados.'),
        x('¡Qué ____! Se me cayó otra copa.', 'torpe', 'Que desajeitado! Deixei cair outra taça.', 'pp'),
      ],
      note: 'Falso amigo: não quer dizer indecente, só desajeitado ou lento.',
    }),
    s('destreza', 'noun', {
      definition: 'habilidad para hacer algo con las manos o el cuerpo',
      definitionPt: 'habilidade para fazer algo com as mãos ou o corpo',
      translationPt: 'destreza', english: 'skill, dexterity', gender: 'f', topics: ['actions'],
      synonyms: { habilidad: 'habilidade' }, antonym: ['torpeza', 'falta de jeito'],
      examples: [
        x('Maneja el lazo con ____.', 'destreza', 'Maneja o laço com destreza.'),
        x('La ____ se gana practicando.', 'destreza', 'A destreza se ganha praticando.'),
        x('Me sorprendió su ____ con el cuchillo.', 'destreza', 'A destreza dele com a faca me surpreendeu.', 'pp'),
      ],
    }),
    s('agachar', 'verb', {
      definition: 'bajar la cabeza o el cuerpo',
      definitionPt: 'baixar a cabeça ou o corpo',
      translationPt: 'abaixar', english: 'to bow, to duck', topics: ['actions'],
      examples: [
        x('____ la cabeza, la puerta es baja.', 'Agacha', 'Abaixe a cabeça, a porta é baixa.', 'i'),
        x('El caballo ____ la cabeza.', 'agachó', 'O cavalo abaixou a cabeça.', 'pp'),
        x('Me duele la espalda si me ____.', 'agacho', 'Minhas costas doem se eu me abaixo.'),
      ],
    }),
    s('mérito', 'noun', {
      definition: 'lo que hace que alguien merezca un premio',
      definitionPt: 'o que faz alguém merecer um prêmio',
      translationPt: 'mérito', english: 'merit, credit', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ es del caballo.', 'mérito', 'O mérito é do cavalo.'),
        x('Ganó por ____ propios.', 'méritos', 'Ganhou por méritos próprios.', 'pp'),
        x('Tiene ____ empezar a tu edad.', 'mérito', 'Tem mérito começar na sua idade.'),
      ],
    }),
    s('ágil', 'adjective', {
      definition: 'que se mueve rápido y con facilidad',
      definitionPt: 'que se move rápido e com facilidade',
      translationPt: 'ágil', english: 'agile', topics: ['descriptions'],
      antonym: ['lento', 'lento'],
      examples: [
        x('Es ____ a pesar de su tamaño.', 'ágil', 'É ágil apesar do tamanho.'),
        x('Mi abuela tiene una mente ____.', 'ágil', 'Minha avó tem uma mente ágil.'),
        x('Saltan ____ sobre las barreras.', 'ágiles', 'Saltam ágeis sobre as barreiras.'),
      ],
    }),
    s('rebeldía', 'noun', {
      definition: 'actitud de quien no acepta órdenes',
      definitionPt: 'atitude de quem não aceita ordens',
      translationPt: 'rebeldia', english: 'rebelliousness', gender: 'f', topics: ['people', 'feelings'],
      antonym: ['obediencia', 'obediência'],
      examples: [
        x('La ____ se cura con tiempo.', 'rebeldía', 'A rebeldia se cura com o tempo.'),
        x('Fue un acto de ____.', 'rebeldía', 'Foi um ato de rebeldia.', 'pp'),
        x('A los quince años, la ____ es normal.', 'rebeldía', 'Aos quinze anos, a rebeldia é normal.'),
      ],
    }),
    s('obediente', 'adjective', {
      definition: 'que hace lo que le mandan',
      definitionPt: 'que faz o que mandam',
      translationPt: 'obediente', english: 'obedient', topics: ['people'],
      antonym: ['desobediente', 'desobediente'],
      examples: [
        x('Mi perro es ____ solo si hay comida.', 'obediente', 'Meu cachorro só é obediente se tiver comida.'),
        x('Fui un niño ____.', 'obediente', 'Fui um menino obediente.', 'pp'),
        x('Quieren caballos ____, no asustados.', 'obedientes', 'Querem cavalos obedientes, não assustados.'),
      ],
    }),
    s('domar', 'verb', {
      definition: 'enseñar a un animal salvaje a aceptar a las personas',
      definitionPt: 'ensinar um animal selvagem a aceitar as pessoas',
      translationPt: 'domar', english: 'to tame', topics: ['animals'],
      examples: [
        x('____ un caballo lleva meses.', 'Domar', 'Domar um cavalo leva meses.', 'inf'),
        x('____ al potro sin gritos.', 'Domaron', 'Domaram o potro sem gritos.', 'pp'),
        x('Nadie ____ mi pelo por la mañana.', 'doma', 'Ninguém doma o meu cabelo de manhã.'),
      ],
    }),
    s('dócil', 'adjective', {
      definition: 'tranquilo y fácil de manejar',
      definitionPt: 'tranquilo e fácil de lidar',
      translationPt: 'dócil', english: 'docile', topics: ['animals'],
      antonym: ['rebelde', 'rebelde'],
      examples: [
        x('Es una yegua ____, ideal para niños.', 'dócil', 'É uma égua dócil, ideal para crianças.'),
        x('Parecía ____ hasta que oyó el trueno.', 'dócil', 'Parecia dócil até ouvir o trovão.', 'im'),
        x('Los más ____ van delante.', 'dóciles', 'Os mais dóceis vão na frente.'),
      ],
    }),
    s('galope', 'noun', {
      definition: 'la forma más rápida de correr de un caballo',
      definitionPt: 'a forma mais rápida de um cavalo correr',
      translationPt: 'galope', english: 'gallop', gender: 'm', topics: ['animals'],
      examples: [
        x('Salió al ____ hacia la playa.', 'galope', 'Saiu a galope em direção à praia.', 'pp'),
        x('El ____ se oye desde lejos.', 'galope', 'O galope se ouve de longe.'),
        x('Del trote pasó al ____.', 'galope', 'Do trote passou ao galope.', 'pp'),
      ],
    }),
  ],
  ...jerezTalk,
}
