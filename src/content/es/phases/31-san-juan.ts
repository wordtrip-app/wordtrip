import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { sanJuanTalk } from '../phrases/b1-san-juan.ts'

// City 31: San Juan. The walls of El Morro: soldiers, pirates, battles and heroes.

const s = spanishSense('B1')

export const phase31: Phase = {
  id: 'es:b1:07',
  number: 31,
  cefr: 'B1',
  city: 'San Juan',
  region: 'Porto Rico',
  arrival: 'O motorhome para diante de uma muralha que já resistiu a piratas, ingleses e holandeses. No castelo de San Felipe del Morro, os canhões ainda apontam para o mar e as crianças soltam pipa no gramado. Todo portão tem uma batalha para contar.',
  senses: [
    s('castillo', 'noun', {
      definition: 'edificio antiguo con torres y muros para defenderse',
      definitionPt: 'prédio antigo com torres e muros para se defender',
      translationPt: 'castelo', english: 'castle', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ mira al mar.', 'castillo', 'O castelo olha para o mar.'),
        x('Los niños hacen ____ de arena.', 'castillos', 'As crianças fazem castelos de areia.'),
        x('El ____ tardó siglos en terminarse.', 'castillo', 'O castelo levou séculos para ser terminado.', 'pp'),
      ],
    }),
    s('fortaleza', 'noun', {
      definition: 'edificio fuerte para defender un lugar; también, fuerza',
      definitionPt: 'prédio forte para defender um lugar; também, força',
      translationPt: 'fortaleza', english: 'fortress; strength', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ protegía el puerto.', 'fortaleza', 'A fortaleza protegia o porto.', 'im'),
        x('Mi madre tiene una gran ____.', 'fortaleza', 'Minha mãe tem uma grande força.'),
        x('España construyó ____ en el Caribe.', 'fortalezas', 'A Espanha construiu fortalezas no Caribe.', 'pp'),
      ],
    }),
    s('muro', 'noun', {
      definition: 'pared gruesa por fuera',
      definitionPt: 'parede grossa do lado de fora',
      translationPt: 'muro, muralha', english: 'wall', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ tiene seis metros de ancho.', 'muro', 'A muralha tem seis metros de largura.'),
        x('Pintaron los ____ de azul.', 'muros', 'Pintaram os muros de azul.', 'pp'),
        x('El gato camina por el ____.', 'muro', 'O gato caminha pelo muro.'),
      ],
    }),
    s('soldado', 'noun', {
      definition: 'persona que lucha en una guerra',
      definitionPt: 'pessoa que luta em uma guerra',
      translationPt: 'soldado', english: 'soldier', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ escribe a su madre.', 'soldado', 'O soldado escreve para a mãe.'),
        x('Los ____ dormían en hamacas.', 'soldados', 'Os soldados dormiam em redes.', 'im'),
        x('Fue ____ solo tres meses.', 'soldado', 'Foi soldado só três meses.', 'pp'),
      ],
    }),
    s('ejército', 'noun', {
      definition: 'todos los militares de un país',
      definitionPt: 'todos os militares de um país',
      translationPt: 'exército', english: 'army', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ llegó por la noche.', 'ejército', 'O exército chegou à noite.', 'pp'),
        x('Entró en el ____ a los dieciocho.', 'ejército', 'Entrou no exército aos dezoito.', 'pp'),
        x('Los dos ____ descansaron en Navidad.', 'ejércitos', 'Os dois exércitos descansaram no Natal.', 'pp'),
      ],
    }),
    s('batalla', 'noun', {
      definition: 'lucha entre dos grupos en una guerra',
      definitionPt: 'luta entre dois grupos em uma guerra',
      translationPt: 'batalha', english: 'battle', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ duró dos días.', 'batalla', 'A batalha durou dois dias.', 'pp'),
        x('Ganaron la ____ pero no la guerra.', 'batalla', 'Ganharam a batalha mas não a guerra.', 'pp'),
        x('Los libros cuentan ____; yo busco amores.', 'batallas', 'Os livros contam batalhas; eu procuro amores.'),
      ],
    }),
    s('enemigo', 'noun', {
      definition: 'persona que está contra nosotros',
      definitionPt: 'pessoa que está contra nós',
      translationPt: 'inimigo', english: 'enemy', gender: 'm', topics: ['people'],
      antonym: ['amigo', 'amigo'],
      examples: [
        x('El ____ venía por mar.', 'enemigo', 'O inimigo vinha pelo mar.', 'im'),
        x('No tengo ____, creo.', 'enemigos', 'Não tenho inimigos, eu acho.'),
        x('Mi peor ____ es el despertador.', 'enemigo', 'Meu pior inimigo é o despertador.'),
      ],
    }),
    s('cañón', 'noun', {
      definition: 'arma grande y pesada de los barcos antiguos',
      definitionPt: 'arma grande e pesada dos barcos antigos',
      translationPt: 'canhão', english: 'cannon', gender: 'm', topics: ['places'],
      examples: [
        x('Cada ____ pesa dos toneladas.', 'cañón', 'Cada canhão pesa duas toneladas.'),
        x('Los ____ apuntan al agua.', 'cañones', 'Os canhões apontam para a água.'),
        x('Mi hijo se subió al ____.', 'cañón', 'Meu filho subiu no canhão.', 'pp'),
      ],
    }),
    s('espada', 'noun', {
      definition: 'arma larga de metal, como la de los piratas',
      definitionPt: 'arma comprida de metal, como a dos piratas',
      translationPt: 'espada', english: 'sword', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ está en el museo.', 'espada', 'A espada está no museu.'),
        x('Pelean con ____ de madera.', 'espadas', 'Lutam com espadas de madeira.'),
        x('Sacó la ____ sin decir nada.', 'espada', 'Puxou a espada sem dizer nada.', 'pp'),
      ],
    }),
    s('bala', 'noun', {
      definition: 'lo que sale de una pistola',
      definitionPt: 'o que sai de uma pistola',
      translationPt: 'bala (de arma)', english: 'bullet', gender: 'f', topics: ['actions'],
      examples: [
        x('Hay marcas de ____ en la pared.', 'balas', 'Tem marcas de balas na parede.'),
        x('La ____ no lo tocó.', 'bala', 'A bala não o atingiu.', 'pp'),
        x('Encontraron una ____ en el suelo.', 'bala', 'Encontraram uma bala no chão.', 'pp'),
      ],
      note: 'Falso amigo: bala de chupar é caramelo ou dulce.',
    }),
    s('pistola', 'noun', {
      definition: 'arma pequeña de mano',
      definitionPt: 'arma pequena de mão',
      translationPt: 'pistola', english: 'pistol, gun', gender: 'f', topics: ['actions'],
      examples: [
        x('El policía lleva ____.', 'pistola', 'O policial usa pistola.'),
        x('Juegan con ____ de agua.', 'pistolas', 'Brincam com pistolas de água.'),
        x('La ____ del pirata no funciona.', 'pistola', 'A pistola do pirata não funciona.'),
      ],
    }),
    s('escudo', 'noun', {
      definition: 'objeto que protege del golpe; también, dibujo que representa a un club o país',
      definitionPt: 'objeto que protege do golpe; também, desenho que representa um clube ou país',
      translationPt: 'escudo; brasão', english: 'shield; coat of arms', gender: 'm', topics: ['actions'],
      examples: [
        x('El ____ de Puerto Rico tiene un cordero.', 'escudo', 'O brasão de Porto Rico tem um cordeiro.'),
        x('Se protegió con un ____.', 'escudo', 'Protegeu-se com um escudo.', 'pp'),
        x('Los ____ eran de cuero.', 'escudos', 'Os escudos eram de couro.', 'im'),
      ],
    }),
    s('capitán', 'noun', {
      definition: 'persona que manda en un barco o en un equipo',
      definitionPt: 'pessoa que comanda um barco ou um time',
      translationPt: 'capitão', english: 'captain', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ conoce cada roca.', 'capitán', 'O capitão conhece cada rocha.'),
        x('Los ____ se dan la mano.', 'capitanes', 'Os capitães se dão as mãos.'),
        x('Mi hermana es la hija del ____.', 'capitán', 'Minha irmã é a filha do capitão.'),
      ],
    }),
    s('defensa', 'noun', {
      definition: 'acción de proteger; en fútbol, jugadores de atrás',
      definitionPt: 'ação de proteger; no futebol, jogadores de trás',
      translationPt: 'defesa', english: 'defense', gender: 'f', topics: ['actions', 'sports'],
      antonym: ['ataque', 'ataque'],
      examples: [
        x('La ____ del puerto era difícil.', 'defensa', 'A defesa do porto era difícil.', 'im'),
        x('Nuestro equipo no tiene ____.', 'defensa', 'Nosso time não tem defesa.'),
        x('El abogado preparó la ____.', 'defensa', 'O advogado preparou a defesa.', 'pp'),
      ],
    }),
    s('ataque', 'noun', {
      definition: 'acción de ir contra alguien',
      definitionPt: 'ação de ir contra alguém',
      translationPt: 'ataque', english: 'attack', gender: 'm', topics: ['actions'],
      antonym: ['defensa', 'defesa'],
      examples: [
        x('El ____ empezó de madrugada.', 'ataque', 'O ataque começou de madrugada.', 'pp'),
        x('Le dio un ____ de risa.', 'ataque', 'Teve um ataque de riso.', 'pp'),
        x('Resistieron cinco ____.', 'ataques', 'Resistiram a cinco ataques.', 'pp'),
      ],
    }),
    s('tropa', 'noun', {
      definition: 'grupo de militares',
      definitionPt: 'grupo de militares',
      translationPt: 'tropa', english: 'troop', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ cruzó el puente.', 'tropa', 'A tropa atravessou a ponte.', 'pp'),
        x('Las ____ no tenían agua.', 'tropas', 'As tropas não tinham água.', 'im'),
        x('El general habla con la ____.', 'tropa', 'O general fala com a tropa.'),
      ],
    }),
    s('victoria', 'noun', {
      definition: 'resultado del que gana',
      definitionPt: 'resultado de quem ganha',
      translationPt: 'vitória', english: 'victory', gender: 'f', topics: ['sports'],
      antonym: ['derrota', 'derrota'],
      examples: [
        x('La ____ fue de la ciudad.', 'victoria', 'A vitória foi da cidade.', 'pp'),
        x('Celebran la ____ con fuegos.', 'victoria', 'Comemoram a vitória com fogos.'),
        x('Lleva diez ____ seguidas.', 'victorias', 'Tem dez vitórias seguidas.'),
      ],
    }),
    s('derrota', 'noun', {
      definition: 'resultado del que pierde',
      definitionPt: 'resultado de quem perde',
      translationPt: 'derrota', english: 'defeat', gender: 'f', topics: ['sports'],
      antonym: ['victoria', 'vitória'],
      examples: [
        x('Nadie habla de la ____.', 'derrota', 'Ninguém fala da derrota.'),
        x('Aprendí mucho de mis ____.', 'derrotas', 'Aprendi muito com as minhas derrotas.', 'pp'),
        x('Aceptó la ____ con una sonrisa.', 'derrota', 'Aceitou a derrota com um sorriso.', 'pp'),
      ],
    }),
    s('héroe', 'noun', {
      definition: 'persona muy valiente que ayuda a otros',
      definitionPt: 'pessoa muito corajosa que ajuda os outros',
      translationPt: 'herói', english: 'hero', gender: 'm', topics: ['people'],
      examples: [
        x('Para mí, mi padre es un ____.', 'héroe', 'Para mim, meu pai é um herói.'),
        x('Los ____ también tienen miedo.', 'héroes', 'Os heróis também têm medo.'),
        x('La ciudad recuerda a su ____.', 'héroe', 'A cidade lembra o seu herói.'),
      ],
      note: 'O feminino é heroína, igual à palavra da droga.',
    }),
    s('guardia', 'noun', {
      definition: 'persona que cuida un lugar',
      definitionPt: 'pessoa que cuida de um lugar',
      translationPt: 'guarda, vigia', english: 'guard', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ cierra la puerta a las seis.', 'guardia', 'O guarda fecha o portão às seis.'),
        x('Los ____ cambian cada ocho horas.', 'guardias', 'Os guardas trocam a cada oito horas.'),
        x('Pregúntale al ____.', 'guardia', 'Pergunte ao guarda.', 'i'),
      ],
      note: 'La guardia é o serviço ou o plantão: farmacia de guardia.',
    }),
    s('conquista', 'noun', {
      definition: 'acción de ganar un territorio, o algo difícil',
      definitionPt: 'ação de ganhar um território, ou algo difícil',
      translationPt: 'conquista', english: 'conquest', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ cambió el Caribe.', 'conquista', 'A conquista mudou o Caribe.', 'pp'),
        x('Votar fue una ____ de las mujeres.', 'conquista', 'Votar foi uma conquista das mulheres.', 'pp'),
        x('Presume de sus ____.', 'conquistas', 'Gaba-se das suas conquistas.'),
      ],
    }),
    s('pirata', 'noun', {
      definition: 'ladrón del mar',
      definitionPt: 'ladrão do mar',
      translationPt: 'pirata', english: 'pirate', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ escondió el oro aquí.', 'pirata', 'O pirata escondeu o ouro aqui.', 'pp'),
        x('Los ____ atacaban de noche.', 'piratas', 'Os piratas atacavam à noite.', 'im'),
        x('Mi loro cree que soy un ____.', 'pirata', 'Meu papagaio acha que sou um pirata.'),
      ],
    }),
    s('túnel', 'noun', {
      definition: 'camino por debajo de la tierra',
      definitionPt: 'caminho por baixo da terra',
      translationPt: 'túnel', english: 'tunnel', gender: 'm', topics: ['places', 'transport'],
      examples: [
        x('El ____ une las dos torres.', 'túnel', 'O túnel une as duas torres.'),
        x('Hay ____ secretos bajo la ciudad.', 'túneles', 'Há túneis secretos embaixo da cidade.'),
        x('Vi una luz al final del ____.', 'túnel', 'Vi uma luz no fim do túnel.', 'pp'),
      ],
    }),
    s('prisionero', 'noun', {
      definition: 'persona que no puede salir porque la capturaron',
      definitionPt: 'pessoa que não pode sair porque foi capturada',
      translationPt: 'prisioneiro', english: 'prisoner', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ dibujó barcos en la pared.', 'prisionero', 'O prisioneiro desenhou barcos na parede.', 'pp'),
        x('Liberaron a los ____.', 'prisioneros', 'Libertaram os prisioneiros.', 'pp'),
        x('Fue ____ de los ingleses.', 'prisionero', 'Foi prisioneiro dos ingleses.', 'pp'),
      ],
    }),
    s('misión', 'noun', {
      definition: 'trabajo importante que alguien tiene que hacer',
      definitionPt: 'trabalho importante que alguém tem que fazer',
      translationPt: 'missão', english: 'mission', gender: 'f', topics: ['work', 'actions'],
      examples: [
        x('La ____ era proteger el agua.', 'misión', 'A missão era proteger a água.', 'im'),
        x('Tengo una ____ para ti.', 'misión', 'Tenho uma missão para você.'),
        x('Participó en ____ de paz.', 'misiones', 'Participou de missões de paz.', 'pp'),
      ],
    }),
    s('comandante', 'noun', {
      definition: 'militar que manda en un grupo; también, piloto principal',
      definitionPt: 'militar que comanda um grupo; também, piloto principal',
      translationPt: 'comandante', english: 'commander', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ no quiso rendirse.', 'comandante', 'O comandante não quis se render.', 'pp'),
        x('Les habla el ____: llegamos en diez minutos.', 'comandante', 'Aqui fala o comandante: chegamos em dez minutos.'),
        x('Los ____ miran el mapa.', 'comandantes', 'Os comandantes olham o mapa.'),
      ],
    }),
    s('coronel', 'noun', {
      definition: 'militar importante, por debajo del general',
      definitionPt: 'militar importante, abaixo do general',
      translationPt: 'coronel', english: 'colonel', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ espera una carta.', 'coronel', 'O coronel espera uma carta.'),
        x('Los ____ comen aparte.', 'coroneles', 'Os coronéis comem à parte.'),
        x('Su abuelo fue ____.', 'coronel', 'O avô dele foi coronel.', 'pp'),
      ],
      note: '"El coronel no tiene quien le escriba" é um romance de García Márquez.',
    }),
    s('honor', 'noun', {
      definition: 'respeto que alguien merece por hacer lo correcto',
      definitionPt: 'respeito que alguém merece por fazer o certo',
      translationPt: 'honra', english: 'honor', gender: 'm', topics: ['people'],
      examples: [
        x('Es un ____ conocerlo.', 'honor', 'É uma honra conhecê-lo.'),
        x('Luchó por el ____ de su familia.', 'honor', 'Lutou pela honra da família.', 'pp'),
        x('Hicieron una fiesta en su ____.', 'honor', 'Fizeram uma festa em sua honra.', 'pp'),
      ],
      note: 'Masculino em espanhol: el honor, un honor.',
    }),
    s('vigilancia', 'noun', {
      definition: 'acción de cuidar un lugar mirándolo todo el tiempo',
      definitionPt: 'ação de cuidar de um lugar olhando o tempo todo',
      translationPt: 'vigilância', english: 'surveillance', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ es de veinticuatro horas.', 'vigilancia', 'A vigilância é de vinte e quatro horas.'),
        x('Hay cámaras de ____.', 'vigilancia', 'Tem câmeras de vigilância.'),
        x('Escaparon por falta de ____.', 'vigilancia', 'Fugiram por falta de vigilância.', 'pp'),
      ],
    }),
    s('valor', 'noun', {
      definition: 'lo que vale algo; también, valentía',
      definitionPt: 'quanto algo vale; também, valentia',
      translationPt: 'valor; coragem', english: 'value; courage', gender: 'm', topics: ['money', 'feelings'],
      examples: [
        x('No tiene ____ económico.', 'valor', 'Não tem valor econômico.'),
        x('Hace falta ____ para decirlo.', 'valor', 'É preciso coragem para dizer isso.'),
        x('Me enseñaron buenos ____.', 'valores', 'Eles me ensinaram bons valores.', 'pp'),
      ],
    }),
    s('conquistar', 'verb', {
      definition: 'ganar un territorio, o el amor de alguien',
      definitionPt: 'ganhar um território, ou o amor de alguém',
      translationPt: 'conquistar', english: 'to conquer', topics: ['actions', 'feelings'],
      examples: [
        x('Nadie ____ este castillo.', 'conquistó', 'Ninguém conquistou este castelo.', 'pp'),
        x('Me ____ con su risa.', 'conquistó', 'Ele me conquistou com a risada dele.', 'pp'),
        x('Quieren ____ nuevos clientes.', 'conquistar', 'Querem conquistar novos clientes.', 'inf'),
      ],
    }),
    s('vencer', 'verb', {
      definition: 'ganar a alguien; también, llegar una fecha límite',
      definitionPt: 'ganhar de alguém; também, chegar uma data limite',
      translationPt: 'vencer', english: 'to defeat; to expire', topics: ['sports', 'actions'],
      examples: [
        x('Mi pasaporte ____ en mayo.', 'vence', 'Meu passaporte vence em maio.'),
        x('____ el miedo y entramos.', 'Vencimos', 'Vencemos o medo e entramos.', 'pp'),
        x('Yo siempre ____ a mi tío al ajedrez.', 'venzo', 'Eu sempre venço o meu tio no xadrez.'),
      ],
    }),
    s('derrotar', 'verb', {
      definition: 'ganar al enemigo o a otro equipo',
      definitionPt: 'vencer o inimigo ou outro time',
      translationPt: 'derrotar', english: 'to defeat', topics: ['sports', 'actions'],
      synonyms: { vencer: 'vencer' },
      examples: [
        x('____ a los piratas en 1595.', 'Derrotaron', 'Derrotaram os piratas em 1595.', 'pp'),
        x('Mi hija me ____ en las cartas.', 'derrota', 'Minha filha me derrota nas cartas.'),
        x('Es difícil ____ a este equipo.', 'derrotar', 'É difícil derrotar este time.', 'inf'),
      ],
    }),
    s('invadir', 'verb', {
      definition: 'entrar en un lugar sin permiso y por la fuerza',
      definitionPt: 'entrar em um lugar sem permissão e à força',
      translationPt: 'invadir', english: 'to invade', topics: ['actions'],
      examples: [
        x('Los turistas ____ la playa.', 'invaden', 'Os turistas invadem a praia.'),
        x('Quisieron ____ la isla cinco veces.', 'invadir', 'Quiseram invadir a ilha cinco vezes.', 'inf'),
        x('Las hormigas ____ la cocina.', 'invadieron', 'As formigas invadiram a cozinha.', 'pp'),
      ],
    }),
    s('disparar', 'verb', {
      definition: 'usar una pistola o un cañón',
      definitionPt: 'usar uma pistola ou um canhão',
      translationPt: 'disparar, atirar', english: 'to shoot', topics: ['actions'],
      examples: [
        x('El cañón ____ a las doce.', 'dispara', 'O canhão dispara ao meio-dia.'),
        x('No ____, somos amigos.', 'dispares', 'Não atire, somos amigos.', 's', { wrong: ['hables', 'vengas', 'entres'] }),
        x('Los ingleses ____ primero.', 'dispararon', 'Os ingleses atiraram primeiro.', 'pp'),
      ],
    }),
    s('vigilar', 'verb', {
      definition: 'mirar con atención para que no pase nada malo',
      definitionPt: 'olhar com atenção para que não aconteça nada de ruim',
      translationPt: 'vigiar', english: 'to watch, to guard', topics: ['work', 'actions'],
      examples: [
        x('Desde la torre ____ el mar.', 'vigilaban', 'Da torre vigiavam o mar.', 'im'),
        x('¿____ tú mi maleta un momento?', 'Vigilas', 'Você vigia a minha mala um momento?'),
        x('El perro ____ la entrada.', 'vigila', 'O cachorro vigia a entrada.'),
      ],
    }),
    s('rendirse', 'verb', {
      definition: 'dejar de luchar',
      definitionPt: 'parar de lutar',
      translationPt: 'render-se, desistir', english: 'to surrender, to give up', topics: ['actions'],
      examples: [
        x('El capitán no se ____.', 'rindió', 'O capitão não se rendeu.', 'pp'),
        x('Me ____, ¿cuál es la respuesta?', 'rindo', 'Eu desisto, qual é a resposta?'),
        x('Los soldados no se ____.', 'rinden', 'Os soldados não se rendem.'),
      ],
    }),
    s('combatir', 'verb', {
      definition: 'luchar contra algo o alguien',
      definitionPt: 'lutar contra algo ou alguém',
      translationPt: 'combater', english: 'to fight, to combat', topics: ['actions'],
      synonyms: { luchar: 'lutar' },
      examples: [
        x('____ con piedras y palos.', 'Combatieron', 'Combateram com pedras e paus.', 'pp'),
        x('Este té ____ el resfriado.', 'combate', 'Este chá combate o resfriado.'),
        x('Hay que ____ el hambre.', 'combatir', 'É preciso combater a fome.', 'inf'),
      ],
    }),
    s('herir', 'verb', {
      definition: 'hacer daño al cuerpo o a los sentimientos',
      definitionPt: 'machucar o corpo ou os sentimentos',
      translationPt: 'ferir', english: 'to wound, to hurt', topics: ['health', 'feelings'],
      examples: [
        x('Tus palabras me ____.', 'hieren', 'Suas palavras me ferem.'),
        x('Una bala ____ al capitán.', 'hirió', 'Uma bala feriu o capitão.', 'pp'),
        x('No quería ____ a nadie.', 'herir', 'Não queria ferir ninguém.', 'inf'),
      ],
    }),
    s('golpear', 'verb', {
      definition: 'dar un golpe',
      definitionPt: 'dar uma pancada',
      translationPt: 'bater, golpear', english: 'to hit', topics: ['actions'],
      synonyms: { pegar: 'bater' },
      examples: [
        x('Las olas ____ el muro.', 'golpean', 'As ondas batem na muralha.'),
        x('____ la puerta tres veces.', 'Golpeó', 'Bateu na porta três vezes.', 'pp'),
        x('La lluvia ____ la ventana.', 'golpeaba', 'A chuva batia na janela.', 'im'),
      ],
    }),
    s('ordenar', 'verb', {
      definition: 'decir a alguien lo que tiene que hacer; también, poner cada cosa en su lugar',
      definitionPt: 'dizer a alguém o que tem que fazer; também, pôr cada coisa no seu lugar',
      translationPt: 'ordenar; arrumar', english: 'to order; to tidy up', topics: ['home', 'work'],
      examples: [
        x('El general ____ cerrar el puerto.', 'ordenó', 'O general ordenou fechar o porto.', 'pp'),
        x('Los sábados yo ____ mi cuarto.', 'ordeno', 'Aos sábados eu arrumo o meu quarto.'),
        x('____ tus libros por tamaño.', 'Ordena', 'Arrume os seus livros por tamanho.', 'i'),
      ],
      note: 'No México e em outros países, também é "pedir" no restaurante.',
    }),
    s('destrozar', 'verb', {
      definition: 'romper algo en muchos trozos',
      definitionPt: 'quebrar algo em muitos pedaços',
      translationPt: 'destroçar, destruir', english: 'to wreck', topics: ['actions'],
      synonyms: { destruir: 'destruir' },
      examples: [
        x('El huracán ____ el techo.', 'destrozó', 'O furacão destroçou o telhado.', 'pp'),
        x('Mi perro ____ los zapatos.', 'destroza', 'Meu cachorro destrói os sapatos.'),
        x('La noticia lo ____.', 'destrozó', 'A notícia o arrasou.', 'pp'),
      ],
    }),
    s('militar', 'adjective', {
      definition: 'del ejército',
      definitionPt: 'do exército',
      translationPt: 'militar', english: 'military', topics: ['work'],
      examples: [
        x('Tiene una disciplina ____.', 'militar', 'Tem uma disciplina militar.'),
        x('Es una base ____.', 'militar', 'É uma base militar.'),
        x('Vimos dos aviones ____.', 'militares', 'Vimos dois aviões militares.', 'pp'),
      ],
    }),
    s('histórico', 'adjective', {
      definition: 'importante en el pasado',
      definitionPt: 'importante no passado',
      translationPt: 'histórico', english: 'historic, historical', topics: ['time'],
      examples: [
        x('Caminamos por el centro ____.', 'histórico', 'Caminhamos pelo centro histórico.'),
        x('Fue una noche ____.', 'histórica', 'Foi uma noite histórica.', 'pp'),
        x('Leo novelas ____.', 'históricas', 'Leio romances históricos.'),
      ],
    }),
    s('armado', 'adjective', {
      definition: 'que lleva una pistola u otra cosa para atacar',
      definitionPt: 'que leva uma pistola ou outra coisa para atacar',
      translationPt: 'armado', english: 'armed', topics: ['actions'],
      examples: [
        x('Los piratas iban ____.', 'armados', 'Os piratas iam armados.', 'im'),
        x('El guardia no está ____.', 'armado', 'O guarda não está armado.'),
        x('Es un grupo ____.', 'armado', 'É um grupo armado.'),
      ],
    }),
    s('poderoso', 'adjective', {
      definition: 'que tiene mucha fuerza o manda mucho',
      definitionPt: 'que tem muita força ou manda muito',
      translationPt: 'poderoso', english: 'powerful', topics: ['people', 'descriptions'],
      examples: [
        x('España era un país ____.', 'poderoso', 'A Espanha era um país poderoso.', 'im'),
        x('Es la mujer más ____ del Caribe.', 'poderosa', 'É a mulher mais poderosa do Caribe.'),
        x('Tienen amigos ____.', 'poderosos', 'Têm amigos poderosos.'),
      ],
    }),
    s('herido', 'adjective', {
      definition: 'que tiene un corte o un golpe',
      definitionPt: 'que tem um corte ou uma pancada',
      translationPt: 'ferido, machucado', english: 'injured, wounded', topics: ['health'],
      examples: [
        x('El capitán está ____.', 'herido', 'O capitão está ferido.'),
        x('Llevaron a los soldados ____.', 'heridos', 'Levaram os soldados feridos.', 'pp'),
        x('Encontré un pájaro ____.', 'herido', 'Encontrei um pássaro ferido.', 'pp'),
      ],
    }),
    s('cruel', 'adjective', {
      definition: 'que hace sufrir a otros sin pena',
      definitionPt: 'que faz os outros sofrerem sem dó',
      translationPt: 'cruel', english: 'cruel', topics: ['people', 'feelings'],
      examples: [
        x('Fue un pirata ____.', 'cruel', 'Foi um pirata cruel.', 'pp'),
        x('La vida a veces es ____.', 'cruel', 'A vida às vezes é cruel.'),
        x('Son palabras ____.', 'crueles', 'São palavras cruéis.'),
      ],
    }),
    s('sólido', 'adjective', {
      definition: 'duro y fuerte; que no es líquido ni gas',
      definitionPt: 'duro e forte; que não é líquido nem gás',
      translationPt: 'sólido', english: 'solid', topics: ['descriptions'],
      examples: [
        x('El muro es ____ como una roca.', 'sólido', 'O muro é sólido como uma rocha.'),
        x('Tenemos una amistad ____.', 'sólida', 'Temos uma amizade sólida.'),
        x('El bebé ya come alimentos ____.', 'sólidos', 'O bebê já come alimentos sólidos.'),
      ],
    }),
    s('valioso', 'adjective', {
      definition: 'que vale mucho',
      definitionPt: 'que vale muito',
      translationPt: 'valioso', english: 'valuable', topics: ['money', 'descriptions'],
      examples: [
        x('El mapa es muy ____.', 'valioso', 'O mapa é muito valioso.'),
        x('Me dio un consejo ____.', 'valioso', 'Ele me deu um conselho valioso.', 'pp'),
        x('Guarda las cosas ____ en la caja.', 'valiosas', 'Guarde as coisas valiosas no cofre.', 'i'),
      ],
    }),
  ],
  ...sanJuanTalk,
}
