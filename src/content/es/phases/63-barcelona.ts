import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { barcelonaTalk } from '../phrases/b2-barcelona.ts'

// City 63: Barcelona. The city under construction: buildings, streets and plans.

const s = spanishSense('B2')

export const phase63: Phase = {
  id: 'es:b2:13',
  number: 63,
  cefr: 'B2',
  city: 'Barcelona',
  region: 'Espanha',
  arrival: 'Uma igreja em obras há mais de cento e quarenta anos, prédios que parecem ossos e ruas em quadrados perfeitos. Nas placas há dois idiomas: catalão e espanhol. Os guindastes já fazem parte da paisagem.',
  senses: [
    s('arquitecto', 'noun', {
      definition: 'persona que diseña edificios',
      definitionPt: 'pessoa que projeta prédios',
      translationPt: 'arquiteto', english: 'architect', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ murió atropellado por un tranvía.', 'arquitecto', 'O arquiteto morreu atropelado por um bonde.', 'pp'),
        x('Una ____ dirige las obras.', 'arquitecta', 'Uma arquiteta dirige as obras.', 'p', { wrong: ['sobrina', 'escritora', 'vecina'] }),
        x('Los ____ discuten con los vecinos.', 'arquitectos', 'Os arquitetos discutem com os vizinhos.'),
      ],
    }),
    s('arquitectura', 'noun', {
      definition: 'arte de diseñar edificios',
      definitionPt: 'arte de projetar prédios',
      translationPt: 'arquitetura', english: 'architecture', gender: 'f', topics: ['hobbies', 'work'],
      examples: [
        x('Estudia ____ en Barcelona.', 'arquitectura', 'Estuda arquitetura em Barcelona.'),
        x('La ____ del barrio es modernista.', 'arquitectura', 'A arquitetura do bairro é modernista.'),
        x('Me gusta la ____ que deja pasar la luz.', 'arquitectura', 'Gosto da arquitetura que deixa a luz passar.'),
      ],
    }),
    s('grúa', 'noun', {
      definition: 'máquina alta para levantar cosas pesadas; también, vehículo que se lleva coches',
      definitionPt: 'máquina alta para levantar coisas pesadas; também, veículo que leva carros',
      translationPt: 'guindaste; guincho', english: 'crane; tow truck', gender: 'f', topics: ['work', 'transport'],
      examples: [
        x('Una ____ sube las piedras de la torre.', 'grúa', 'Um guindaste sobe as pedras da torre.'),
        x('La ____ se llevó mi coche.', 'grúa', 'O guincho levou o meu carro.', 'pp'),
        x('Hay más ____ que árboles.', 'grúas', 'Há mais guindastes que árvores.'),
      ],
    }),
    s('cemento', 'noun', {
      definition: 'polvo gris que con agua une ladrillos',
      definitionPt: 'pó cinza que com água une tijolos',
      translationPt: 'cimento', english: 'cement', gender: 'm', topics: ['work', 'home'],
      examples: [
        x('El ____ todavía está húmedo.', 'cemento', 'O cimento ainda está úmido.'),
        x('Cargó veinte sacos de ____.', 'cemento', 'Carregou vinte sacos de cimento.', 'pp'),
        x('Un gato pisó el ____ fresco.', 'cemento', 'Um gato pisou no cimento fresco.', 'pp'),
      ],
    }),
    s('construcción', 'noun', {
      definition: 'acción de levantar edificios; también, edificio',
      definitionPt: 'ação de levantar prédios; também, prédio',
      translationPt: 'construção', english: 'construction', gender: 'f', topics: ['work', 'places'],
      antonym: ['demolición', 'demolição'],
      examples: [
        x('La ____ empezó en 1882.', 'construcción', 'A construção começou em 1882.', 'pp'),
        x('Trabaja en la ____.', 'construcción', 'Trabalha na construção civil.'),
        x('Son ____ de piedra y vidrio.', 'construcciones', 'São construções de pedra e vidro.'),
      ],
    }),
    s('plano', 'noun', {
      definition: 'dibujo de una ciudad o edificio visto desde arriba',
      definitionPt: 'desenho de uma cidade ou prédio visto de cima',
      translationPt: 'planta, mapa', english: 'floor plan, map', gender: 'm', topics: ['work', 'places'],
      examples: [
        x('¿Tiene un ____ del metro?', 'plano', 'Tem um mapa do metrô?'),
        x('Dibujó los ____ en una noche.', 'planos', 'Desenhou as plantas em uma noite.', 'pp'),
        x('En el ____, el baño parece enorme.', 'plano', 'Na planta, o banheiro parece enorme.'),
      ],
      note: 'Un plan é uma intenção; un plano é o desenho.',
    }),
    s('curva', 'noun', {
      definition: 'línea o camino que no es recto',
      definitionPt: 'linha ou caminho que não é reto',
      translationPt: 'curva', english: 'curve, bend', gender: 'f', topics: ['descriptions', 'transport'],
      antonym: ['recta', 'reta'],
      examples: [
        x('Decía que la ____ es de Dios.', 'curva', 'Dizia que a curva é de Deus.', 'im'),
        x('Frena antes de la ____.', 'curva', 'Freie antes da curva.', 'i'),
        x('Las paredes tienen ____ como olas.', 'curvas', 'As paredes têm curvas como ondas.'),
      ],
    }),
    s('acera', 'noun', {
      definition: 'parte de la calle para caminar',
      definitionPt: 'parte da rua para caminhar',
      translationPt: 'calçada', english: 'sidewalk', gender: 'f', topics: ['places', 'transport'],
      examples: [
        x('La ____ está llena de mesas.', 'acera', 'A calçada está cheia de mesas.'),
        x('Camina por la ____, por favor.', 'acera', 'Ande pela calçada, por favor.', 'i'),
        x('Ensancharon las ____ del centro.', 'aceras', 'Alargaram as calçadas do centro.', 'pp'),
      ],
      note: 'Na Argentina, la vereda; no México, la banqueta.',
    }),
    s('carril', 'noun', {
      definition: 'parte de una vía para una fila de vehículos',
      definitionPt: 'parte de uma via para uma fila de veículos',
      translationPt: 'faixa, pista', english: 'lane', gender: 'm', topics: ['transport', 'places'],
      examples: [
        x('No camines por el ____ bici.', 'carril', 'Não ande pela ciclovia.', 's'),
        x('El camión cambió de ____.', 'carril', 'O caminhão mudou de faixa.', 'pp'),
        x('La avenida tiene seis ____.', 'carriles', 'A avenida tem seis pistas.'),
      ],
    }),
    s('urbano', 'adjective', {
      definition: 'de la ciudad',
      definitionPt: 'da cidade',
      translationPt: 'urbano', english: 'urban', topics: ['places'],
      antonym: ['rural', 'rural'],
      examples: [
        x('El transporte ____ funciona bien.', 'urbano', 'O transporte urbano funciona bem.'),
        x('Es una leyenda ____.', 'urbana', 'É uma lenda urbana.'),
        x('Los huertos ____ dan tomates.', 'urbanos', 'As hortas urbanas dão tomates.'),
      ],
    }),
    s('transformar', 'verb', {
      definition: 'cambiar algo en otra cosa',
      definitionPt: 'mudar algo em outra coisa',
      translationPt: 'transformar', english: 'to transform', topics: ['actions'],
      synonyms: { convertir: 'converter' },
      examples: [
        x('Los Juegos ____ la ciudad.', 'transformaron', 'Os Jogos transformaram a cidade.', 'pp'),
        x('Quiere ____ la fábrica en teatro.', 'transformar', 'Quer transformar a fábrica em teatro.', 'inf'),
        x('La luz ____ el interior.', 'transforma', 'A luz transforma o interior.'),
      ],
    }),
    s('ampliar', 'verb', {
      definition: 'hacer algo más grande o extenso',
      definitionPt: 'tornar algo maior ou mais extenso',
      translationPt: 'ampliar', english: 'to expand', topics: ['actions'],
      synonyms: { reducir: 'reduzir' },
      examples: [
        x('____ el metro hasta la playa.', 'Amplían', 'Ampliam o metrô até a praia.'),
        x('____ el horario de visitas.', 'Ampliaron', 'Ampliaram o horário de visitas.', 'pp'),
        x('Toca la foto para ____ el detalle.', 'ampliar', 'Toque na foto para ampliar o detalhe.', 'inf'),
      ],
    }),
    s('ampliación', 'noun', {
      definition: 'acción de hacer algo más grande',
      definitionPt: 'ação de tornar algo maior',
      translationPt: 'ampliação', english: 'expansion', gender: 'f', topics: ['actions', 'work'],
      antonym: ['reducción', 'redução'],
      examples: [
        x('La ____ del puerto costó millones.', 'ampliación', 'A ampliação do porto custou milhões.', 'pp'),
        x('Aprobaron la ____ del plazo.', 'ampliación', 'Aprovaram a ampliação do prazo.', 'pp'),
        x('Hay tres ____ en marcha.', 'ampliaciones', 'Há três ampliações em andamento.'),
      ],
    }),
    s('reformar', 'verb', {
      definition: 'arreglar y cambiar una casa o una ley',
      definitionPt: 'consertar e mudar uma casa ou uma lei',
      translationPt: 'reformar', english: 'to renovate, to reform', topics: ['home', 'actions'],
      examples: [
        x('Vamos a ____ la cocina.', 'reformar', 'Vamos reformar a cozinha.', 'inf'),
        x('____ el mercado sin cerrarlo.', 'Reformaron', 'Reformaram o mercado sem fechá-lo.', 'pp'),
        x('Cada gobierno ____ la escuela.', 'reforma', 'Cada governo reforma a escola.'),
      ],
    }),
    s('proyecto', 'noun', {
      definition: 'plan para hacer algo',
      definitionPt: 'plano para fazer algo',
      translationPt: 'projeto', english: 'project', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ cabe en una servilleta.', 'proyecto', 'O projeto cabe num guardanapo.'),
        x('Presentaron el ____ al alcalde.', 'proyecto', 'Apresentaram o projeto ao prefeito.', 'pp'),
        x('Tengo mil ____ a medias.', 'proyectos', 'Tenho mil projetos pela metade.'),
      ],
    }),
    s('proyectar', 'verb', {
      definition: 'lanzar una imagen o luz sobre algo; también, planear una obra',
      definitionPt: 'lançar uma imagem ou luz sobre algo; também, planejar uma obra',
      translationPt: 'projetar', english: 'to project', topics: ['actions', 'hobbies'],
      examples: [
        x('____ luces sobre la fuente.', 'Proyectan', 'Projetam luzes sobre a fonte.'),
        x('La torre ____ una sombra larga.', 'proyecta', 'A torre projeta uma sombra comprida.'),
        x('____ un parque lleno de dragones.', 'Proyectó', 'Projetou um parque cheio de dragões.', 'pp'),
      ],
    }),
    s('encajar', 'verb', {
      definition: 'meter una pieza justo en su lugar; también, ir bien con algo',
      definitionPt: 'colocar uma peça bem no seu lugar; também, combinar com algo',
      translationPt: 'encaixar', english: 'to fit', topics: ['actions'],
      examples: [
        x('Esta pieza no ____.', 'encaja', 'Esta peça não encaixa.'),
        x('Le costó ____ en el equipo.', 'encajar', 'Foi difícil para ele se encaixar na equipe.', 'inf'),
        x('Todo ____ a la primera.', 'encajó', 'Tudo encaixou de primeira.', 'pp'),
      ],
    }),
    s('desplazarse', 'verb', {
      definition: 'ir de un lugar a otro',
      definitionPt: 'ir de um lugar a outro',
      translationPt: 'deslocar-se', english: 'to travel, to move', topics: ['transport', 'actions'],
      synonyms: { moverse: 'mover-se' },
      examples: [
        x('Me ____ en bicicleta.', 'desplazo', 'Eu me desloco de bicicleta.'),
        x('Miles se ____ cada día al centro.', 'desplazan', 'Milhares se deslocam todo dia ao centro.'),
        x('La duna se ____ diez metros.', 'desplazó', 'A duna se deslocou dez metros.', 'pp'),
      ],
    }),
    s('funcional', 'adjective', {
      definition: 'práctico y fácil de usar',
      definitionPt: 'prático e fácil de usar',
      translationPt: 'funcional', english: 'functional', topics: ['descriptions'],
      synonyms: { práctico: 'prático' },
      examples: [
        x('Es un mueble feo, pero ____.', 'funcional', 'É um móvel feio, mas funcional.'),
        x('Quieren aulas ____ y con luz.', 'funcionales', 'Querem salas de aula funcionais e com luz.'),
        x('La cocina es pequeña y ____.', 'funcional', 'A cozinha é pequena e funcional.'),
      ],
    }),
    s('taller', 'noun', {
      definition: 'lugar donde se arreglan o fabrican cosas; también, clase práctica',
      definitionPt: 'lugar onde se consertam ou fabricam coisas; também, aula prática',
      translationPt: 'oficina, ateliê', english: 'workshop, garage', gender: 'm', topics: ['work', 'places'],
      examples: [
        x('El coche está en el ____.', 'taller', 'O carro está na oficina.'),
        x('Doy un ____ de mosaico.', 'taller', 'Dou uma oficina de mosaico.'),
        x('El artista dormía en su ____.', 'taller', 'O artista dormia no seu ateliê.', 'im'),
      ],
      note: 'Falso amigo: talher é cubierto.',
    }),
    s('inaugurar', 'verb', {
      definition: 'abrir por primera vez con una ceremonia',
      definitionPt: 'abrir pela primeira vez com uma cerimônia',
      translationPt: 'inaugurar', english: 'to inaugurate, to open', topics: ['actions'],
      examples: [
        x('____ la torre con fuegos artificiales.', 'Inauguraron', 'Inauguraram a torre com fogos de artifício.', 'pp'),
        x('El rey ____ el puente mañana.', 'inaugura', 'O rei inaugura a ponte amanhã.'),
        x('Falta ____ la última estación.', 'inaugurar', 'Falta inaugurar a última estação.', 'inf'),
      ],
    }),
    s('inauguración', 'noun', {
      definition: 'ceremonia para abrir algo nuevo',
      definitionPt: 'cerimônia para abrir algo novo',
      translationPt: 'inauguração', english: 'opening ceremony', gender: 'f', topics: ['actions'],
      synonyms: { apertura: 'abertura' },
      examples: [
        x('La ____ fue un desastre.', 'inauguración', 'A inauguração foi um desastre.', 'pp'),
        x('Nos invitaron a la ____.', 'inauguración', 'Fomos convidados para a inauguração.', 'pp'),
        x('Vive de ____ y canapés.', 'inauguraciones', 'Vive de inaugurações e canapés.'),
      ],
    }),
    s('mudanza', 'noun', {
      definition: 'cambio de una casa a otra',
      definitionPt: 'troca de uma casa para outra',
      translationPt: 'mudança (de casa)', english: 'move, moving', gender: 'f', topics: ['home'],
      examples: [
        x('En la ____ se perdió el gato.', 'mudanza', 'Na mudança o gato se perdeu.', 'pp'),
        x('Contratamos un camión de ____.', 'mudanzas', 'Contratamos um caminhão de mudanças.', 'pp'),
        x('Mañana es la ____.', 'mudanza', 'Amanhã é a mudança.'),
      ],
      note: 'Só para casa ou escritório; mudança em geral é cambio.',
    }),
    s('catalán', 'noun', {
      definition: 'lengua que se habla en Barcelona; también, persona de esa región',
      definitionPt: 'língua que se fala em Barcelona; também, pessoa dessa região',
      translationPt: 'catalão', english: 'Catalan', gender: 'm', topics: ['communication', 'people'],
      examples: [
        x('En la escuela se enseña en ____.', 'catalán', 'Na escola se ensina em catalão.'),
        x('Un ____ inventó ese juego.', 'catalán', 'Um catalão inventou esse jogo.', 'pp'),
        x('Los ____ regalan libros y rosas en abril.', 'catalanes', 'Os catalães dão livros e rosas em abril.'),
      ],
    }),
    s('polémica', 'noun', {
      definition: 'discusión pública y larga sobre un tema',
      definitionPt: 'discussão pública e longa sobre um tema',
      translationPt: 'polêmica', english: 'controversy', gender: 'f', topics: ['communication'],
      examples: [
        x('El rascacielos causó ____.', 'polémica', 'O arranha-céu causou polêmica.', 'pp'),
        x('No quiero entrar en ____.', 'polémicas', 'Não quero entrar em polêmicas.'),
        x('La ____ llenó los periódicos.', 'polémica', 'A polêmica encheu os jornais.', 'pp'),
      ],
    }),
    s('planificar', 'verb', {
      definition: 'preparar algo con orden antes de hacerlo',
      definitionPt: 'preparar algo com ordem antes de fazer',
      translationPt: 'planejar', english: 'to plan', topics: ['actions'],
      synonyms: { planear: 'planejar' }, antonym: ['improvisar', 'improvisar'],
      examples: [
        x('____ las calles como un tablero.', 'Planificaron', 'Planejaram as ruas como um tabuleiro.', 'pp'),
        x('Me gusta ____ cada viaje.', 'planificar', 'Gosto de planejar cada viagem.', 'inf'),
        x('Nadie ____ una avería.', 'planifica', 'Ninguém planeja um defeito.'),
      ],
    }),
    s('estructural', 'adjective', {
      definition: 'de la base o la forma en que algo se sostiene',
      definitionPt: 'da base ou da forma como algo se sustenta',
      translationPt: 'estrutural', english: 'structural', topics: ['descriptions'],
      examples: [
        x('Hay un daño ____ en el techo.', 'estructural', 'Há um dano estrutural no teto.'),
        x('Es un problema ____, no de pintura.', 'estructural', 'É um problema estrutural, não de pintura.'),
        x('Piden cambios ____ en la empresa.', 'estructurales', 'Pedem mudanças estruturais na empresa.'),
      ],
    }),
    s('tranvía', 'noun', {
      definition: 'tren eléctrico que va por las calles',
      definitionPt: 'trem elétrico que anda pelas ruas',
      translationPt: 'bonde', english: 'tram', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ sube hasta la montaña.', 'tranvía', 'O bonde sobe até a montanha.'),
        x('Perdí el último ____.', 'tranvía', 'Perdi o último bonde.', 'pp'),
        x('Los ____ viejos eran azules.', 'tranvías', 'Os bondes antigos eram azuis.', 'im'),
      ],
    }),
    s('diseñador', 'noun', {
      definition: 'persona que crea la forma de ropa, muebles o páginas',
      definitionPt: 'pessoa que cria a forma de roupas, móveis ou páginas',
      translationPt: 'designer, estilista', english: 'designer', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Un ____ creó esta silla rara.', 'diseñador', 'Um designer criou esta cadeira estranha.', 'pp'),
        x('La ____ viste siempre de negro.', 'diseñadora', 'A estilista sempre se veste de preto.', 'p', { wrong: ['enfermera', 'viajera', 'vendedora'] }),
        x('Contratan ____ de juegos.', 'diseñadores', 'Contratam designers de jogos.'),
      ],
    }),
    s('ubicación', 'noun', {
      definition: 'lugar exacto donde está algo',
      definitionPt: 'lugar exato onde algo está',
      translationPt: 'localização', english: 'location', gender: 'f', topics: ['places'],
      synonyms: { situación: 'localização' },
      examples: [
        x('La ____ del hotel es perfecta.', 'ubicación', 'A localização do hotel é perfeita.'),
        x('Mándame tu ____.', 'ubicación', 'Me mande a sua localização.', 'i'),
        x('Estudian tres ____ para el museo.', 'ubicaciones', 'Estudam três localizações para o museu.'),
      ],
    }),
    s('cuadra', 'noun', {
      definition: 'espacio entre dos esquinas (América); en España, casa de los caballos',
      definitionPt: 'espaço entre duas esquinas (América); na Espanha, casa dos cavalos',
      translationPt: 'quarteirão; estábulo', english: 'block; stable', gender: 'f', topics: ['places'],
      examples: [
        x('En Lima diríamos: está a dos ____.', 'cuadras', 'Em Lima diríamos: fica a dois quarteirões.', 'c'),
        x('Caminé seis ____ bajo la lluvia.', 'cuadras', 'Andei seis quarteirões debaixo de chuva.', 'pp'),
        x('Hay una farmacia en cada ____.', 'cuadra', 'Há uma farmácia em cada quarteirão.'),
      ],
      note: 'Em Barcelona se diz manzana (quarteirão): a famosa Manzana de la Discordia.',
    }),
    s('semáforo', 'noun', {
      definition: 'luces roja, amarilla y verde que ordenan el tráfico',
      definitionPt: 'luzes vermelha, amarela e verde que organizam o trânsito',
      translationPt: 'semáforo', english: 'traffic light', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ está en rojo.', 'semáforo', 'O semáforo está vermelho.'),
        x('Gire en el segundo ____.', 'semáforo', 'Vire no segundo semáforo.', 'i'),
        x('Se saltó dos ____.', 'semáforos', 'Furou dois semáforos.', 'pp'),
      ],
    }),
    s('plataforma', 'noun', {
      definition: 'superficie plana y alta; también, sistema digital',
      definitionPt: 'superfície plana e alta; também, sistema digital',
      translationPt: 'plataforma', english: 'platform', gender: 'f', topics: ['descriptions', 'transport'],
      examples: [
        x('Los obreros trabajan sobre una ____.', 'plataforma', 'Os operários trabalham sobre uma plataforma.'),
        x('Está en todas las ____ de música.', 'plataformas', 'Está em todas as plataformas de música.'),
        x('Lleva zapatos de ____.', 'plataforma', 'Usa sapatos de plataforma.'),
      ],
    }),
    s('circulación', 'noun', {
      definition: 'movimiento de coches, sangre o dinero',
      definitionPt: 'movimento de carros, sangue ou dinheiro',
      translationPt: 'circulação', english: 'traffic; circulation', gender: 'f', topics: ['transport', 'health'],
      examples: [
        x('Cortaron la ____ por la carrera.', 'circulación', 'Interromperam a circulação por causa da corrida.', 'pp'),
        x('Caminar mejora la ____.', 'circulación', 'Caminhar melhora a circulação.'),
        x('Hay billetes falsos en ____.', 'circulación', 'Há notas falsas em circulação.'),
      ],
    }),
    s('concreto', 'adjective', {
      definition: 'preciso, real, no general',
      definitionPt: 'preciso, real, não geral',
      translationPt: 'concreto, específico', english: 'specific, concrete', topics: ['descriptions'],
      antonym: ['abstracto', 'abstrato'],
      examples: [
        x('Dame un ejemplo ____.', 'concreto', 'Me dê um exemplo concreto.', 'i'),
        x('No fijaron una fecha ____.', 'concreta', 'Não marcaram uma data específica.', 'pp'),
        x('Busco datos ____.', 'concretos', 'Procuro dados concretos.'),
      ],
      note: 'Na América Latina, el concreto também é o material: concreto = hormigón.',
    }),
    s('planificación', 'noun', {
      definition: 'preparación ordenada de algo',
      definitionPt: 'preparação organizada de algo',
      translationPt: 'planejamento', english: 'planning', gender: 'f', topics: ['work'],
      synonyms: { organización: 'organização' },
      examples: [
        x('La ____ llevó seis meses.', 'planificación', 'O planejamento levou seis meses.', 'pp'),
        x('Fue un error de ____.', 'planificación', 'Foi um erro de planejamento.', 'pp'),
        x('Sin ____ no hay obra.', 'planificación', 'Sem planejamento não há obra.'),
      ],
    }),
    s('cruce', 'noun', {
      definition: 'lugar donde se encuentran dos calles',
      definitionPt: 'lugar onde duas ruas se encontram',
      translationPt: 'cruzamento', english: 'crossroads, junction', gender: 'm', topics: ['places', 'transport'],
      examples: [
        x('Quedamos en el ____ de siempre.', 'cruce', 'Combinamos no cruzamento de sempre.', 'pp'),
        x('Es un ____ peligroso.', 'cruce', 'É um cruzamento perigoso.'),
        x('Los ____ del barrio tienen ocho lados.', 'cruces', 'Os cruzamentos do bairro têm oito lados.'),
      ],
    }),
    s('autopista', 'noun', {
      definition: 'carretera ancha y rápida, a veces de pago',
      definitionPt: 'estrada larga e rápida, às vezes com pedágio',
      translationPt: 'autoestrada', english: 'highway', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ va junto al mar.', 'autopista', 'A autoestrada vai junto ao mar.'),
        x('Hay un atasco en la ____.', 'autopista', 'Há um engarrafamento na autoestrada.'),
        x('Las ____ ya son gratis.', 'autopistas', 'As autoestradas já são gratuitas.'),
      ],
    }),
    s('estacionamiento', 'noun', {
      definition: 'lugar para dejar el coche (América)',
      definitionPt: 'lugar para deixar o carro (América)',
      translationPt: 'estacionamento', english: 'parking lot', gender: 'm', topics: ['transport', 'places'],
      examples: [
        x('El ____ cuesta más que la entrada.', 'estacionamiento', 'O estacionamento custa mais que o ingresso.'),
        x('No hay ____ en el centro.', 'estacionamiento', 'Não há estacionamento no centro.'),
        x('Durmió en un ____.', 'estacionamiento', 'Dormiu num estacionamento.', 'pp'),
      ],
      note: 'Na Espanha se diz aparcamiento ou parking.',
    }),
    s('cerradura', 'noun', {
      definition: 'mecanismo de una puerta donde entra la llave',
      definitionPt: 'mecanismo de uma porta onde entra a chave',
      translationPt: 'fechadura', english: 'lock', gender: 'f', topics: ['home'],
      examples: [
        x('La llave se rompió en la ____.', 'cerradura', 'A chave quebrou na fechadura.', 'pp'),
        x('Cambiamos la ____ ayer.', 'cerradura', 'Trocamos a fechadura ontem.', 'pp'),
        x('La puerta tiene tres ____.', 'cerraduras', 'A porta tem três fechaduras.'),
      ],
    }),
    s('edificar', 'verb', {
      definition: 'levantar casas o edificios',
      definitionPt: 'erguer casas ou prédios',
      translationPt: 'edificar, construir', english: 'to build', topics: ['work'],
      synonyms: { construir: 'construir' }, antonym: ['derribar', 'derrubar'],
      examples: [
        x('Aquí está prohibido ____.', 'edificar', 'Aqui é proibido construir.', 'inf'),
        x('____ sobre ruinas romanas.', 'Edificaron', 'Construíram sobre ruínas romanas.', 'pp'),
        x('Se ____ demasiado cerca del mar.', 'edifica', 'Constrói-se perto demais do mar.'),
      ],
    }),
    s('urbanismo', 'noun', {
      definition: 'disciplina que organiza las calles y los barrios',
      definitionPt: 'disciplina que organiza as ruas e os bairros',
      translationPt: 'urbanismo', english: 'urban planning', gender: 'm', topics: ['work', 'places'],
      examples: [
        x('Barcelona es una lección de ____.', 'urbanismo', 'Barcelona é uma aula de urbanismo.'),
        x('Trabaja en el departamento de ____.', 'urbanismo', 'Trabalha no departamento de urbanismo.'),
        x('El ____ piensa en los peatones.', 'urbanismo', 'O urbanismo pensa nos pedestres.'),
      ],
    }),
    s('hormigón', 'noun', {
      definition: 'mezcla dura de piedras, arena, cemento y agua',
      definitionPt: 'mistura dura de pedras, areia, cimento e água',
      translationPt: 'concreto (material)', english: 'concrete', gender: 'm', topics: ['work'],
      examples: [
        x('El muro es de ____.', 'hormigón', 'O muro é de concreto.'),
        x('Echaron ____ toda la noche.', 'hormigón', 'Jogaram concreto a noite toda.', 'pp'),
        x('El ____ permite hacer curvas.', 'hormigón', 'O concreto permite fazer curvas.'),
      ],
    }),
    s('urgentemente', 'adverb', {
      definition: 'sin esperar, con mucha prisa',
      definitionPt: 'sem esperar, com muita pressa',
      translationPt: 'urgentemente', english: 'urgently', topics: ['time'],
      examples: [
        x('Buscan ____ un electricista.', 'urgentemente', 'Procuram urgentemente um eletricista.'),
        x('Hay que reparar ____ la torre.', 'urgentemente', 'É preciso consertar urgentemente a torre.'),
        x('Me llamó ____ a las tres.', 'urgentemente', 'Ele me ligou urgentemente às três.', 'pp'),
      ],
    }),
    s('maqueta', 'noun', {
      definition: 'modelo pequeño de un edificio o de una obra',
      definitionPt: 'modelo pequeno de um prédio ou de uma obra',
      translationPt: 'maquete', english: 'scale model', gender: 'f', topics: ['work', 'hobbies'],
      examples: [
        x('Hizo la ____ con cuerdas y sacos.', 'maqueta', 'Fez a maquete com cordas e sacos.', 'pp'),
        x('La ____ ocupa toda la mesa.', 'maqueta', 'A maquete ocupa a mesa toda.'),
        x('Guardan las ____ bajo la iglesia.', 'maquetas', 'Guardam as maquetes embaixo da igreja.'),
      ],
    }),
    s('peatón', 'noun', {
      definition: 'persona que va a pie por la calle',
      definitionPt: 'pessoa que anda a pé pela rua',
      translationPt: 'pedestre', english: 'pedestrian', gender: 'm', topics: ['people', 'transport'],
      antonym: ['conductor', 'motorista'],
      examples: [
        x('El ____ tiene prioridad.', 'peatón', 'O pedestre tem prioridade.'),
        x('Un ____ cruzó sin mirar.', 'peatón', 'Um pedestre atravessou sem olhar.', 'pp'),
        x('Los ____ recuperan la calle.', 'peatones', 'Os pedestres recuperam a rua.'),
      ],
    }),
    s('simetría', 'noun', {
      definition: 'igualdad entre los dos lados de algo',
      definitionPt: 'igualdade entre os dois lados de algo',
      translationPt: 'simetria', english: 'symmetry', gender: 'f', topics: ['descriptions'],
      antonym: ['asimetría', 'assimetria'],
      examples: [
        x('La fachada rompe la ____.', 'simetría', 'A fachada quebra a simetria.'),
        x('Hay ____ en las hojas.', 'simetría', 'Há simetria nas folhas.'),
        x('Buscaba la ____ perfecta.', 'simetría', 'Buscava a simetria perfeita.', 'im'),
      ],
    }),
    s('visionario', 'noun', {
      definition: 'persona que imagina el futuro antes que los demás',
      definitionPt: 'pessoa que imagina o futuro antes dos outros',
      translationPt: 'visionário', english: 'visionary', gender: 'm', topics: ['people'],
      examples: [
        x('Lo llamaban loco; hoy, ____.', 'visionario', 'Chamavam-no de louco; hoje, visionário.', 'im'),
        x('Un ____ dibujó estas calles.', 'visionario', 'Um visionário desenhou estas ruas.', 'pp'),
        x('Los ____ suelen morir pobres.', 'visionarios', 'Os visionários costumam morrer pobres.'),
      ],
    }),
    s('garaje', 'noun', {
      definition: 'lugar de una casa para guardar el coche',
      definitionPt: 'lugar de uma casa para guardar o carro',
      translationPt: 'garagem', english: 'garage', gender: 'm', topics: ['home', 'transport'],
      examples: [
        x('El ____ está lleno de cajas.', 'garaje', 'A garagem está cheia de caixas.'),
        x('La banda ensaya en un ____.', 'garaje', 'A banda ensaia numa garagem.'),
        x('Alquilan ____ a precio de oro.', 'garajes', 'Alugam garagens a preço de ouro.'),
      ],
    }),
    s('barrera', 'noun', {
      definition: 'cosa que cierra el paso o dificulta algo',
      definitionPt: 'coisa que fecha a passagem ou dificulta algo',
      translationPt: 'barreira', english: 'barrier', gender: 'f', topics: ['descriptions', 'transport'],
      synonyms: { obstáculo: 'obstáculo' },
      examples: [
        x('La ____ del idioma dura un mes.', 'barrera', 'A barreira do idioma dura um mês.'),
        x('Se levantó la ____ y pasamos.', 'barrera', 'A barreira se levantou e passamos.', 'pp'),
        x('Quitaron las ____ para sillas de ruedas.', 'barreras', 'Tiraram as barreiras para cadeiras de rodas.', 'pp'),
      ],
    }),
  ],
  ...barcelonaTalk,
}
