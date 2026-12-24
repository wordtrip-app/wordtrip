import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { losRoquesTalk } from '../phrases/b1-los-roques.ts'

// City 30: Los Roques. An archipelago of white sand: sea, fishing, boats and the calm of the
// islands.

const s = spanishSense('B1')

export const phase30: Phase = {
  id: 'es:b1:06',
  number: 30,
  cefr: 'B1',
  city: 'Los Roques',
  region: 'Venezuela',
  arrival: 'Um aviãozinho pousa numa ilha sem carros, de ruas de areia. O mar tem tantos azuis que falta nome para todos, e o jantar de hoje ainda está nadando. Aprenda a falar como quem vive na água.',
  senses: [
    s('océano', 'noun', {
      definition: 'mar muy grande, como el Atlántico',
      definitionPt: 'mar muito grande, como o Atlântico',
      translationPt: 'oceano', english: 'ocean', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ empieza detrás de los corales.', 'océano', 'O oceano começa atrás dos corais.'),
        x('Cruzó el ____ en un velero.', 'océano', 'Atravessou o oceano em um veleiro.', 'pp'),
        x('Los ____ guardan muchos secretos.', 'océanos', 'Os oceanos guardam muitos segredos.'),
      ],
    }),
    s('bahía', 'noun', {
      definition: 'entrada del mar en la costa',
      definitionPt: 'entrada do mar na costa',
      translationPt: 'baía', english: 'bay', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ está llena de barcos.', 'bahía', 'A baía está cheia de barcos.'),
        x('Nadamos en una ____ sin olas.', 'bahía', 'Nadamos em uma baía sem ondas.'),
        x('Hay ____ para cada viento.', 'bahías', 'Há baías para cada vento.'),
      ],
    }),
    s('orilla', 'noun', {
      definition: 'parte de la tierra que toca el agua',
      definitionPt: 'parte da terra que toca a água',
      translationPt: 'margem, beira', english: 'shore, bank', gender: 'f', topics: ['nature'],
      examples: [
        x('Paseamos por la ____ del mar.', 'orilla', 'Passeamos pela beira do mar.'),
        x('El bote está en la otra ____.', 'orilla', 'O barco está na outra margem.'),
        x('Las ____ son de arena blanca.', 'orillas', 'As margens são de areia branca.'),
      ],
    }),
    s('marea', 'noun', {
      definition: 'movimiento del mar que sube y baja cada día',
      definitionPt: 'movimento do mar que sobe e desce todo dia',
      translationPt: 'maré', english: 'tide', gender: 'f', topics: ['nature'],
      examples: [
        x('Salimos con la ____ alta.', 'marea', 'Saímos com a maré alta.'),
        x('La ____ se llevó mis sandalias.', 'marea', 'A maré levou as minhas sandálias.', 'pp'),
        x('Los pescadores conocen las ____.', 'mareas', 'Os pescadores conhecem as marés.'),
      ],
    }),
    s('pesca', 'noun', {
      definition: 'acción de sacar peces del agua',
      definitionPt: 'ação de tirar peixes da água',
      translationPt: 'pesca', english: 'fishing', gender: 'f', topics: ['work', 'hobbies'],
      examples: [
        x('La isla vive de la ____.', 'pesca', 'A ilha vive da pesca.'),
        x('Hoy la ____ fue mala.', 'pesca', 'Hoje a pesca foi ruim.', 'pp'),
        x('La ____ está prohibida en mayo.', 'pesca', 'A pesca é proibida em maio.'),
      ],
    }),
    s('pescador', 'noun', {
      definition: 'persona que saca peces del mar',
      definitionPt: 'pessoa que tira peixes do mar',
      translationPt: 'pescador', english: 'fisherman', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ arregla la red.', 'pescador', 'O pescador conserta a rede.'),
        x('Los ____ salen de noche.', 'pescadores', 'Os pescadores saem à noite.'),
        x('Mi abuelo era ____ de langosta.', 'pescador', 'Meu avô era pescador de lagosta.', 'im'),
      ],
    }),
    s('tiburón', 'noun', {
      definition: 'pez grande con muchos dientes',
      definitionPt: 'peixe grande com muitos dentes',
      translationPt: 'tubarão', english: 'shark', gender: 'm', topics: ['animals'],
      examples: [
        x('Vi un ____ pequeño bajo el bote.', 'tiburón', 'Vi um tubarão pequeno embaixo do barco.', 'pp'),
        x('Los ____ de aquí no atacan.', 'tiburones', 'Os tubarões daqui não atacam.'),
        x('El ____ nunca deja de nadar.', 'tiburón', 'O tubarão nunca para de nadar.'),
      ],
    }),
    s('tortuga', 'noun', {
      definition: 'animal lento que lleva su casa encima',
      definitionPt: 'animal lento que carrega a casa nas costas',
      translationPt: 'tartaruga', english: 'turtle', gender: 'f', topics: ['animals'],
      examples: [
        x('La ____ deja sus huevos en la arena.', 'tortuga', 'A tartaruga deixa os ovos na areia.'),
        x('Aquí protegen a las ____.', 'tortugas', 'Aqui protegem as tartarugas.'),
        x('Una ____ nadó a mi lado.', 'tortuga', 'Uma tartaruga nadou ao meu lado.', 'pp'),
      ],
    }),
    s('coral', 'noun', {
      definition: 'animales pequeños del mar que forman una especie de roca de colores',
      definitionPt: 'animais pequenos do mar que formam uma espécie de rocha colorida',
      translationPt: 'coral', english: 'coral', gender: 'm', topics: ['nature'],
      examples: [
        x('No pises el ____.', 'coral', 'Não pise no coral.'),
        x('Los ____ sufren con el calor.', 'corales', 'Os corais sofrem com o calor.'),
        x('El ____ rojo es muy raro.', 'coral', 'O coral vermelho é muito raro.'),
      ],
    }),
    s('concha', 'noun', {
      definition: 'parte dura de algunos animales del mar que queda en la playa',
      definitionPt: 'parte dura de alguns animais do mar que fica na praia',
      translationPt: 'concha', english: 'shell', gender: 'f', topics: ['nature'],
      examples: [
        x('Mi hija junta ____ en la playa.', 'conchas', 'Minha filha junta conchas na praia.'),
        x('Se oye el mar en esta ____.', 'concha', 'Ouve-se o mar nesta concha.'),
        x('Encontré una ____ rosada.', 'concha', 'Encontrei uma concha rosada.', 'pp'),
      ],
      note: 'Cuidado: na Argentina, no Uruguai e no Chile é palavrão. Lá se diz caracol ou almeja.',
    }),
    s('marinero', 'noun', {
      definition: 'persona que trabaja en un barco',
      definitionPt: 'pessoa que trabalha em um barco',
      translationPt: 'marinheiro', english: 'sailor', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ canta mientras limpia.', 'marinero', 'O marinheiro canta enquanto limpa.'),
        x('Los ____ miran las nubes.', 'marineros', 'Os marinheiros olham as nuvens.'),
        x('Se casó con un ____.', 'marinero', 'Casou-se com um marinheiro.', 'pp'),
      ],
    }),
    s('buque', 'noun', {
      definition: 'barco muy grande',
      definitionPt: 'barco muito grande',
      translationPt: 'navio', english: 'ship', gender: 'm', topics: ['transport'],
      examples: [
        x('Un ____ trae el agua a la isla.', 'buque', 'Um navio traz a água para a ilha.'),
        x('Los ____ no entran en la bahía.', 'buques', 'Os navios não entram na baía.'),
        x('El ____ tiene ocho pisos.', 'buque', 'O navio tem oito andares.'),
      ],
      note: 'Navio é buque ou barco; navío é palavra antiga.',
    }),
    s('tripulación', 'noun', {
      definition: 'grupo de personas que trabajan en un barco o avión',
      definitionPt: 'grupo de pessoas que trabalham em um barco ou avião',
      translationPt: 'tripulação', english: 'crew', gender: 'f', topics: ['transport', 'work'],
      examples: [
        x('La ____ habla tres idiomas.', 'tripulación', 'A tripulação fala três idiomas.'),
        x('Somos una ____ de cuatro.', 'tripulación', 'Somos uma tripulação de quatro.'),
        x('Las ____ descansan en tierra.', 'tripulaciones', 'As tripulações descansam em terra.'),
      ],
    }),
    s('rumbo', 'noun', {
      definition: 'camino que sigue un barco o una persona',
      definitionPt: 'caminho que um barco ou uma pessoa segue',
      translationPt: 'rumo', english: 'course, direction', gender: 'm', topics: ['transport'],
      examples: [
        x('El capitán cambió de ____.', 'rumbo', 'O capitão mudou de rumo.', 'pp'),
        x('Vamos ____ al norte.', 'rumbo', 'Vamos rumo ao norte.'),
        x('Su vida perdió el ____.', 'rumbo', 'A vida dele perdeu o rumo.', 'pp'),
      ],
    }),
    s('delfín', 'noun', {
      definition: 'animal del mar, gris y muy inteligente',
      definitionPt: 'animal do mar, cinza e muito inteligente',
      translationPt: 'golfinho', english: 'dolphin', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ saltó junto al bote.', 'delfín', 'Um golfinho pulou ao lado do barco.', 'pp'),
        x('Los ____ siguen a los barcos.', 'delfines', 'Os golfinhos seguem os barcos.'),
        x('Dibujó un ____ en la arena.', 'delfín', 'Desenhou um golfinho na areia.', 'pp'),
      ],
    }),
    s('tabla', 'noun', {
      definition: 'trozo de madera plano; también, cuadro con datos',
      definitionPt: 'pedaço de madeira plano; também, quadro com dados',
      translationPt: 'tábua, prancha; tabela', english: 'board; table (chart)', gender: 'f', topics: ['home', 'sports'],
      examples: [
        x('Corta el pescado sobre la ____.', 'tabla', 'Corte o peixe sobre a tábua.', 'i'),
        x('Alquilan ____ de surf.', 'tablas', 'Alugam pranchas de surfe.'),
        x('Mira los precios en la ____.', 'tabla', 'Veja os preços na tabela.', 'i'),
      ],
      note: 'Mesa é mesa; tabla é tábua, prancha ou tabela.',
    }),
    s('gafas', 'noun', {
      definition: 'objeto de cristales para ver mejor o para el sol',
      definitionPt: 'objeto de lentes para ver melhor ou para o sol',
      translationPt: 'óculos', english: 'glasses', gender: 'f', topics: ['health', 'home'],
      examples: [
        x('¿Dónde están mis ____ de sol?', 'gafas', 'Onde estão os meus óculos de sol?', 'p', { wrong: ['zapatillas', 'ventanas', 'llaves'] }),
        x('Sin ____ no veo la orilla.', 'gafas', 'Sem óculos não vejo a beira.', 'p', { wrong: ['sandalias', 'cortinas', 'tazas'] }),
        x('Se le cayeron las ____ al mar.', 'gafas', 'Os óculos dele caíram no mar.', 'pp', { wrong: ['cartas', 'flores', 'cucharas'] }),
      ],
      note: 'Na América Latina: lentes ou anteojos.',
    }),
    s('submarino', 'noun', {
      definition: 'barco que va por debajo del agua',
      definitionPt: 'barco que vai por baixo da água',
      translationPt: 'submarino', english: 'submarine', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ baja a mil metros.', 'submarino', 'O submarino desce a mil metros.'),
        x('Encontraron un ____ de la guerra.', 'submarino', 'Encontraram um submarino da guerra.', 'pp'),
        x('Los ____ no hacen ruido.', 'submarinos', 'Os submarinos não fazem barulho.'),
      ],
    }),
    s('ave', 'noun', {
      definition: 'animal con plumas y alas',
      definitionPt: 'animal com penas e asas',
      translationPt: 'ave', english: 'bird', gender: 'f', topics: ['animals'],
      synonyms: { pájaro: 'pássaro' },
      examples: [
        x('El pelícano es un ____ muy torpe en tierra.', 'ave', 'O pelicano é uma ave muito desajeitada em terra.'),
        x('Las ____ duermen en los manglares.', 'aves', 'As aves dormem nos manguezais.'),
        x('Cada ____ tiene su canto.', 'ave', 'Cada ave tem o seu canto.'),
      ],
      note: 'Feminina, mas no singular: el ave, un ave. Plural: las aves.',
    }),
    s('nudo', 'noun', {
      definition: 'lo que hacemos al atar una cuerda',
      definitionPt: 'o que fazemos ao amarrar uma corda',
      translationPt: 'nó', english: 'knot', gender: 'm', topics: ['home', 'transport'],
      examples: [
        x('Este ____ no se suelta nunca.', 'nudo', 'Este nó não se solta nunca.'),
        x('El marinero me enseñó tres ____.', 'nudos', 'O marinheiro me ensinou três nós.', 'pp'),
        x('Tengo un ____ en la garganta.', 'nudo', 'Estou com um nó na garganta.'),
      ],
    }),
    s('borde', 'noun', {
      definition: 'parte final de algo, donde termina',
      definitionPt: 'parte final de algo, onde termina',
      translationPt: 'borda, beira', english: 'edge', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Siéntate en el ____ del muelle.', 'borde', 'Sente-se na beira do cais.', 'i'),
        x('El plato tiene el ____ azul.', 'borde', 'O prato tem a borda azul.'),
        x('Los ____ del coral cortan.', 'bordes', 'As bordas do coral cortam.'),
      ],
    }),
    s('brisa', 'noun', {
      definition: 'viento suave',
      definitionPt: 'vento suave',
      translationPt: 'brisa', english: 'breeze', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ refresca la tarde.', 'brisa', 'A brisa refresca a tarde.'),
        x('Dormimos con la ____ del mar.', 'brisa', 'Dormimos com a brisa do mar.'),
        x('Hoy no hay ni una ____.', 'brisa', 'Hoje não tem nem uma brisa.'),
      ],
    }),
    s('cabo', 'noun', {
      definition: 'punta de tierra que entra en el mar; también, cuerda de barco',
      definitionPt: 'ponta de terra que entra no mar; também, corda de barco',
      translationPt: 'cabo', english: 'cape; rope', gender: 'm', topics: ['nature', 'transport'],
      examples: [
        x('El faro está en el ____.', 'cabo', 'O farol fica no cabo.'),
        x('Suelta los ____ y vámonos.', 'cabos', 'Solte os cabos e vamos embora.', 'i'),
        x('Rodeamos el ____ al amanecer.', 'cabo', 'Contornamos o cabo ao amanhecer.', 'pp'),
      ],
      note: 'Llevar a cabo = realizar; al fin y al cabo = no fim das contas. O cabo da panela é mango.',
    }),
    s('capa', 'noun', {
      definition: 'lo que cubre algo; también, ropa sin mangas que cubre la espalda',
      definitionPt: 'o que cobre algo; também, roupa sem mangas que cobre as costas',
      translationPt: 'camada; capa', english: 'layer; cape', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Ponte otra ____ de crema.', 'capa', 'Passe outra camada de creme.', 'i'),
        x('El pastel tiene tres ____.', 'capas', 'O bolo tem três camadas.'),
        x('El superhéroe perdió la ____.', 'capa', 'O super-herói perdeu a capa.', 'pp'),
      ],
      note: 'Capa de livro é tapa ou cubierta; capa de chuva é impermeable.',
    }),
    s('actividad', 'noun', {
      definition: 'cosa que se hace, como un deporte o un juego',
      definitionPt: 'coisa que se faz, como um esporte ou um jogo',
      translationPt: 'atividade', english: 'activity', gender: 'f', topics: ['actions', 'hobbies'],
      examples: [
        x('Mi ____ favorita es no hacer nada.', 'actividad', 'Minha atividade favorita é não fazer nada.'),
        x('El hotel ofrece ____ en el agua.', 'actividades', 'O hotel oferece atividades na água.'),
        x('Es una ____ para toda la familia.', 'actividad', 'É uma atividade para a família toda.'),
      ],
    }),
    s('situación', 'noun', {
      definition: 'lo que pasa en un momento y lugar',
      definitionPt: 'o que acontece em um momento e lugar',
      translationPt: 'situação', english: 'situation', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ está bajo control.', 'situación', 'A situação está sob controle.'),
        x('Conozco ____ peores.', 'situaciones', 'Conheço situações piores.'),
        x('¿Qué harías en mi ____?', 'situación', 'O que você faria na minha situação?'),
      ],
    }),
    s('masa', 'noun', {
      definition: 'mezcla de harina y agua; también, gran cantidad de algo',
      definitionPt: 'mistura de farinha e água; também, grande quantidade de algo',
      translationPt: 'massa', english: 'dough; mass', gender: 'f', topics: ['food', 'descriptions'],
      examples: [
        x('La ____ de las arepas es de maíz.', 'masa', 'A massa das arepas é de milho.'),
        x('Una ____ de aire frío llega mañana.', 'masa', 'Uma massa de ar frio chega amanhã.'),
        x('Deja descansar la ____ una hora.', 'masa', 'Deixe a massa descansar uma hora.', 'i'),
      ],
      note: 'Macarrão, lasanha: isso é pasta.',
    }),
    s('acceso', 'noun', {
      definition: 'entrada o camino para llegar a un lugar',
      definitionPt: 'entrada ou caminho para chegar a um lugar',
      translationPt: 'acesso', english: 'access', gender: 'm', topics: ['places'],
      examples: [
        x('El único ____ es por aire o por mar.', 'acceso', 'O único acesso é por ar ou por mar.'),
        x('No tengo ____ a internet.', 'acceso', 'Não tenho acesso à internet.'),
        x('Cerraron los ____ a la playa.', 'accesos', 'Fecharam os acessos à praia.', 'pp'),
      ],
    }),
    s('variedad', 'noun', {
      definition: 'cosas diferentes dentro de un grupo',
      definitionPt: 'coisas diferentes dentro de um grupo',
      translationPt: 'variedade', english: 'variety', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Hay gran ____ de peces.', 'variedad', 'Há grande variedade de peixes.'),
        x('Me aburre la falta de ____.', 'variedad', 'A falta de variedade me entedia.'),
        x('Cultivan tres ____ de mango.', 'variedades', 'Cultivam três variedades de manga.'),
      ],
    }),
    s('navegar', 'verb', {
      definition: 'ir en barco; también, usar internet',
      definitionPt: 'ir de barco; também, usar a internet',
      translationPt: 'navegar', english: 'to sail; to browse', topics: ['transport'],
      examples: [
        x('____ de isla en isla.', 'Navegamos', 'Navegamos de ilha em ilha.'),
        x('De joven ____ sin mapa.', 'navegaba', 'Quando jovem eu navegava sem mapa.', 'im'),
        x('Mi hijo ____ por internet todo el día.', 'navega', 'Meu filho navega na internet o dia todo.'),
      ],
    }),
    s('flotar', 'verb', {
      definition: 'quedarse sobre el agua sin bajar',
      definitionPt: 'ficar sobre a água sem descer',
      translationPt: 'flutuar, boiar', english: 'to float', topics: ['nature'],
      antonym: ['hundirse', 'afundar'],
      examples: [
        x('En agua salada yo ____ mejor.', 'floto', 'Em água salgada eu boio melhor.'),
        x('Una botella ____ en la bahía.', 'flota', 'Uma garrafa flutua na baía.'),
        x('Las hojas ____ en el agua.', 'flotaban', 'As folhas boiavam na água.', 'im'),
      ],
    }),
    s('pescar', 'verb', {
      definition: 'sacar peces del agua',
      definitionPt: 'tirar peixes da água',
      translationPt: 'pescar', english: 'to fish', topics: ['work', 'hobbies'],
      examples: [
        x('Hoy ____ tres langostas.', 'pescamos', 'Hoje pescamos três lagostas.'),
        x('Mi tío ____ sin hablar.', 'pesca', 'Meu tio pesca sem falar.'),
        x('Ayer no ____ nada.', 'pesqué', 'Ontem não pesquei nada.', 'pp'),
      ],
    }),
    s('hundir', 'verb', {
      definition: 'hacer que algo vaya al fondo',
      definitionPt: 'fazer algo ir para o fundo',
      translationPt: 'afundar', english: 'to sink', topics: ['actions', 'nature'],
      examples: [
        x('La tormenta ____ dos botes.', 'hundió', 'A tempestade afundou dois barcos.', 'pp'),
        x('Me ____ en la arena mojada.', 'hundo', 'Eu afundo na areia molhada.'),
        x('Las olas ____ el castillo de arena.', 'hunden', 'As ondas afundam o castelo de areia.'),
      ],
    }),
    s('soplar', 'verb', {
      definition: 'echar aire con la boca; también, moverse el viento',
      definitionPt: 'soltar ar com a boca; também, o vento se mover',
      translationPt: 'soprar', english: 'to blow', topics: ['nature', 'actions'],
      examples: [
        x('El viento ____ del este.', 'sopla', 'O vento sopra do leste.'),
        x('____ las velas y pide un deseo.', 'Sopla', 'Sopre as velas e faça um pedido.', 'i'),
        x('Anoche ____ muy fuerte.', 'soplaba', 'Ontem à noite soprava muito forte.', 'im'),
      ],
    }),
    s('atar', 'verb', {
      definition: 'unir algo con una cuerda',
      definitionPt: 'prender algo com uma corda',
      translationPt: 'amarrar', english: 'to tie', topics: ['actions'],
      antonym: ['soltar', 'soltar'],
      examples: [
        x('____ el bote al muelle.', 'Ata', 'Amarre o barco no cais.', 'i'),
        x('Yo me ____ los zapatos.', 'ato', 'Eu amarro os sapatos.'),
        x('El pescador ____ la red.', 'ató', 'O pescador amarrou a rede.', 'pp'),
      ],
    }),
    s('conservar', 'verb', {
      definition: 'guardar algo para que no cambie o no se pierda',
      definitionPt: 'guardar algo para que não mude ou não se perca',
      translationPt: 'conservar', english: 'to keep, to preserve', topics: ['actions'],
      synonyms: { guardar: 'guardar' },
      examples: [
        x('____ el pescado con sal.', 'Conservan', 'Conservam o peixe com sal.'),
        x('Yo ____ sus cartas.', 'conservo', 'Eu conservo as cartas dele.'),
        x('La isla ____ sus costumbres.', 'conserva', 'A ilha conserva os seus costumes.'),
      ],
    }),
    s('consistir', 'verb', {
      definition: 'estar formado por algo o ser algo',
      definitionPt: 'ser formado por algo ou ser algo',
      translationPt: 'consistir', english: 'to consist', topics: ['descriptions'],
      examples: [
        x('El plan ____ en no hacer planes.', 'consiste', 'O plano consiste em não fazer planos.'),
        x('¿En qué ____ tu trabajo?', 'consiste', 'Em que consiste o seu trabalho?'),
        x('La cena ____ en pan y pescado.', 'consistió', 'O jantar consistiu em pão e peixe.', 'pp'),
      ],
    }),
    s('mantener', 'verb', {
      definition: 'hacer que algo siga igual; también, pagar lo que alguien necesita',
      definitionPt: 'fazer algo continuar igual; também, pagar o que alguém precisa',
      translationPt: 'manter; sustentar', english: 'to keep, to maintain', topics: ['actions', 'money'],
      examples: [
        x('El hielo ____ fresco el pescado.', 'mantiene', 'O gelo mantém o peixe fresco.'),
        x('Yo ____ a mi familia.', 'mantengo', 'Eu sustento a minha família.'),
        x('Ellos ____ la calma.', 'mantuvieron', 'Eles mantiveram a calma.', 'pp'),
      ],
    }),
    s('contemplar', 'verb', {
      definition: 'mirar algo con calma durante un rato',
      definitionPt: 'olhar algo com calma por um tempo',
      translationPt: 'contemplar', english: 'to contemplate', topics: ['nature'],
      examples: [
        x('____ las estrellas desde el muelle.', 'Contemplamos', 'Contemplamos as estrelas do cais.'),
        x('Mi abuela ____ el mar en silencio.', 'contempla', 'Minha avó contempla o mar em silêncio.'),
        x('Me gusta ____ la lluvia.', 'contemplar', 'Gosto de contemplar a chuva.', 'inf'),
      ],
    }),
    s('agotar', 'verb', {
      definition: 'cansar mucho; también, usar algo hasta que no queda',
      definitionPt: 'cansar muito; também, usar algo até não sobrar',
      translationPt: 'esgotar', english: 'to exhaust, to use up', topics: ['actions', 'health'],
      examples: [
        x('Nadar en el mar me ____.', 'agota', 'Nadar no mar me esgota.'),
        x('____ el agua en dos días.', 'Agotamos', 'Esgotamos a água em dois dias.', 'pp'),
        x('Las entradas se ____.', 'agotaron', 'Os ingressos se esgotaram.', 'pp'),
      ],
    }),
    s('transparente', 'adjective', {
      definition: 'que deja ver lo que hay detrás',
      definitionPt: 'que deixa ver o que há atrás',
      translationPt: 'transparente', english: 'transparent', topics: ['descriptions'],
      examples: [
        x('El agua es tan ____ que asusta.', 'transparente', 'A água é tão transparente que assusta.'),
        x('Las medusas son casi ____.', 'transparentes', 'As águas-vivas são quase transparentes.'),
        x('Guarda la comida en una bolsa ____.', 'transparente', 'Guarde a comida em um saco transparente.', 'i'),
      ],
    }),
    s('abundante', 'adjective', {
      definition: 'en gran cantidad',
      definitionPt: 'em grande quantidade',
      translationPt: 'abundante', english: 'abundant', topics: ['descriptions'],
      antonym: ['escaso', 'escasso'],
      examples: [
        x('El desayuno es ____.', 'abundante', 'O café da manhã é abundante.'),
        x('Tuvimos lluvias ____ en julio.', 'abundantes', 'Tivemos chuvas abundantes em julho.', 'pp'),
        x('La pesca fue ____.', 'abundante', 'A pesca foi abundante.', 'pp'),
      ],
    }),
    s('escaso', 'adjective', {
      definition: 'que hay poco',
      definitionPt: 'que existe em pouca quantidade',
      translationPt: 'escasso', english: 'scarce', topics: ['descriptions'],
      antonym: ['abundante', 'abundante'],
      examples: [
        x('El agua dulce es ____.', 'escasa', 'A água doce é escassa.'),
        x('Los recursos son ____.', 'escasos', 'Os recursos são escassos.'),
        x('Tenemos un tiempo muy ____.', 'escaso', 'Temos um tempo muito escasso.'),
      ],
    }),
    s('permanente', 'adjective', {
      definition: 'que dura siempre',
      definitionPt: 'que dura sempre',
      translationPt: 'permanente', english: 'permanent', topics: ['time'],
      antonym: ['temporal', 'temporário'],
      examples: [
        x('Es mi dirección ____.', 'permanente', 'É o meu endereço permanente.'),
        x('La isla tiene pocos habitantes ____.', 'permanentes', 'A ilha tem poucos habitantes permanentes.'),
        x('Busco un trabajo ____.', 'permanente', 'Procuro um trabalho permanente.'),
      ],
    }),
    s('estable', 'adjective', {
      definition: 'que no cambia ni se mueve',
      definitionPt: 'que não muda nem se mexe',
      translationPt: 'estável', english: 'stable', topics: ['descriptions'],
      examples: [
        x('El bote no es muy ____.', 'estable', 'O barco não é muito estável.'),
        x('Tienen una relación ____.', 'estable', 'Têm uma relação estável.'),
        x('Los precios están ____.', 'estables', 'Os preços estão estáveis.'),
      ],
    }),
    s('suelto', 'adjective', {
      definition: 'que no está atado; también, dinero en monedas',
      definitionPt: 'que não está amarrado; também, dinheiro em moedas',
      translationPt: 'solto; trocado', english: 'loose; loose change', topics: ['descriptions', 'money'],
      examples: [
        x('Lleva el pelo ____.', 'suelto', 'Está com o cabelo solto.'),
        x('¿Tienes ____ para el café?', 'suelto', 'Você tem trocado para o café?'),
        x('Hay dos caballos ____ en la playa.', 'sueltos', 'Tem dois cavalos soltos na praia.'),
      ],
    }),
    s('cálido', 'adjective', {
      definition: 'con calor agradable',
      definitionPt: 'com calor agradável',
      translationPt: 'quente, caloroso', english: 'warm', topics: ['descriptions', 'nature'],
      antonym: ['frío', 'frio'],
      examples: [
        x('El agua es ____ todo el año.', 'cálida', 'A água é quentinha o ano todo.'),
        x('Nos dieron un saludo ____.', 'cálido', 'Eles nos deram uma saudação calorosa.', 'pp'),
        x('Prefiero los colores ____.', 'cálidos', 'Prefiro as cores quentes.'),
      ],
    }),
    s('fijo', 'adjective', {
      definition: 'que no se mueve o no cambia',
      definitionPt: 'que não se mexe ou não muda',
      translationPt: 'fixo', english: 'fixed', topics: ['descriptions'],
      examples: [
        x('No tengo un horario ____.', 'fijo', 'Não tenho um horário fixo.'),
        x('La mesa está ____ al suelo.', 'fija', 'A mesa está fixa no chão.'),
        x('Los precios son ____.', 'fijos', 'Os preços são fixos.'),
      ],
    }),
    s('numeroso', 'adjective', {
      definition: 'que son muchos',
      definitionPt: 'que são muitos',
      translationPt: 'numeroso', english: 'numerous', topics: ['descriptions'],
      examples: [
        x('Vengo de una familia ____.', 'numerosa', 'Venho de uma família numerosa.'),
        x('Hay ____ islas sin nombre.', 'numerosas', 'Há numerosas ilhas sem nome.'),
        x('Los turistas son ____ en agosto.', 'numerosos', 'Os turistas são numerosos em agosto.'),
      ],
    }),
    s('constantemente', 'adverb', {
      definition: 'todo el tiempo, sin parar',
      definitionPt: 'o tempo todo, sem parar',
      translationPt: 'constantemente', english: 'constantly', topics: ['time'],
      examples: [
        x('El color del mar cambia ____.', 'constantemente', 'A cor do mar muda constantemente.'),
        x('Mi madre me llama ____.', 'constantemente', 'Minha mãe me liga constantemente.'),
        x('El viento sopla ____.', 'constantemente', 'O vento sopra constantemente.'),
      ],
    }),
  ],
  ...losRoquesTalk,
}
