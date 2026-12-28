import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 8: Encarnación. The Jesuit ruins of Trinidad: school, history, building and the first verbs
// in the past.

const s = spanishSense('A1')

export const phase08: Phase = {
  id: 'es:a1:08',
  number: 8,
  cefr: 'A1',
  city: 'Encarnación',
  region: 'Paraguai',
  arrival: 'O sol baixa sobre as paredes vermelhas de Trinidad e o motorhome fica do lado de fora do muro. Aqui moravam, estudavam e tocavam música há trezentos anos. É a cidade para começar a falar do passado.',
  senses: [
    s('construir', 'verb', {
      definition: 'hacer un edificio, un puente o una casa',
      definitionPt: 'fazer um prédio, uma ponte ou uma casa',
      translationPt: 'construir', english: 'to build', topics: ['work', 'places'],
      antonym: ['destruir', 'destruir'],
      examples: [
        x('Mi primo ____ casas de madera.', 'construye', 'Meu primo constrói casas de madeira.'),
        x('Los pájaros ____ su nido en la torre.', 'construyen', 'Os pássaros constroem o ninho na torre.'),
        x('Quieren ____ otro hotel aquí.', 'construir', 'Querem construir outro hotel aqui.', 'inf'),
      ],
    }),
    s('nacer', 'verb', {
      definition: 'salir del vientre de la madre; empezar a vivir',
      definitionPt: 'sair do ventre da mãe; começar a viver',
      translationPt: 'nascer', english: 'to be born', topics: ['people'],
      antonym: ['morir', 'morrer'],
      examples: [
        x('Mi hija ____ en primavera.', 'nació', 'Minha filha nasceu na primavera.', 'pp'),
        x('Yo ____ en un pueblo muy pequeño.', 'nací', 'Eu nasci em uma cidadezinha muito pequena.', 'pp'),
        x('Los pollitos ____ del huevo.', 'nacen', 'Os pintinhos nascem do ovo.'),
      ],
    }),
    s('morir', 'verb', {
      definition: 'dejar de vivir',
      definitionPt: 'deixar de viver',
      translationPt: 'morrer', english: 'to die', topics: ['people'],
      antonym: ['nacer', 'nascer'],
      examples: [
        x('El rey ____ en su palacio.', 'murió', 'O rei morreu no seu palácio.', 'pp'),
        x('Sin agua, las plantas ____.', 'mueren', 'Sem água, as plantas morrem.'),
        x('Me ____ de hambre.', 'muero', 'Estou morrendo de fome.'),
      ],
    }),
    s('existir', 'verb', {
      definition: 'ser real',
      definitionPt: 'ser real',
      translationPt: 'existir', english: 'to exist', topics: ['descriptions'],
      examples: [
        x('Los dragones no ____.', 'existen', 'Os dragões não existem.'),
        x('¿____ un camino más corto?', 'Existe', 'Existe um caminho mais curto?'),
        x('Este pueblo ____ desde 1615.', 'existe', 'Esta cidadezinha existe desde 1615.'),
      ],
    }),
    s('descubrir', 'verb', {
      definition: 'encontrar algo que nadie conocía',
      definitionPt: 'encontrar algo que ninguém conhecia',
      translationPt: 'descobrir', english: 'to discover', topics: ['actions'],
      antonym: ['esconder', 'esconder'],
      examples: [
        x('Los turistas ____ una puerta secreta.', 'descubren', 'Os turistas descobrem uma porta secreta.'),
        x('Mi hermana ____ un error en la cuenta.', 'descubrió', 'Minha irmã descobriu um erro na conta.', 'pp'),
        x('Quiero ____ quién toca la campana.', 'descubrir', 'Quero descobrir quem toca o sino.', 'inf'),
      ],
    }),
    s('caer', 'verb', {
      definition: 'ir hacia el suelo por su propio peso',
      definitionPt: 'ir em direção ao chão pelo próprio peso',
      translationPt: 'cair', english: 'to fall', topics: ['actions'],
      antonym: ['subir', 'subir'],
      examples: [
        x('En otoño ____ las hojas.', 'caen', 'No outono caem as folhas.'),
        x('El niño se ____ de la bicicleta.', 'cayó', 'O menino caiu da bicicleta.', 'pp'),
        x('Cuidado, el vaso se va a ____.', 'caer', 'Cuidado, o copo vai cair.', 'inf'),
      ],
    }),
    s('romper', 'verb', {
      definition: 'hacer pedazos una cosa',
      definitionPt: 'fazer uma coisa em pedaços',
      translationPt: 'quebrar; rasgar', english: 'to break', topics: ['actions'],
      antonym: ['arreglar', 'consertar'],
      examples: [
        x('El gato ____ todos los vasos.', 'rompe', 'O gato quebra todos os copos.'),
        x('Yo ____ la ventana con la pelota.', 'rompí', 'Eu quebrei a janela com a bola.', 'pp'),
        x('Ten cuidado de no ____ nada.', 'romper', 'Tenha cuidado para não quebrar nada.', 'inf'),
      ],
    }),
    s('guardar', 'verb', {
      definition: 'poner algo en un lugar seguro',
      definitionPt: 'pôr algo em um lugar seguro',
      translationPt: 'guardar', english: 'to keep, to put away', topics: ['home', 'actions'],
      examples: [
        x('Yo ____ las cartas en una caja.', 'guardo', 'Eu guardo as cartas em uma caixa.'),
        x('El museo ____ objetos de tres siglos.', 'guarda', 'O museu guarda objetos de três séculos.'),
        x('____ tus juguetes antes de cenar.', 'Guarda', 'Guarde os seus brinquedos antes de jantar.', 'i'),
      ],
    }),
    s('crecer', 'verb', {
      definition: 'hacerse más grande',
      definitionPt: 'ficar maior',
      translationPt: 'crescer', english: 'to grow', topics: ['nature', 'people'],
      examples: [
        x('Los niños ____ muy rápido.', 'crecen', 'As crianças crescem muito rápido.'),
        x('Entre las piedras ____ la hierba.', 'crece', 'Entre as pedras cresce a grama.'),
        x('Yo ____ en el campo.', 'crecí', 'Eu cresci no campo.', 'pp'),
      ],
    }),
    s('estudiar', 'verb', {
      definition: 'leer y practicar para aprender algo',
      definitionPt: 'ler e praticar para aprender algo',
      translationPt: 'estudar', english: 'to study', topics: ['hobbies', 'work'],
      examples: [
        x('Yo ____ en la biblioteca.', 'estudio', 'Eu estudo na biblioteca.'),
        x('Mi novio ____ medicina.', 'estudia', 'Meu namorado estuda medicina.'),
        x('Ustedes ____ demasiado.', 'estudian', 'Vocês estudam demais.'),
      ],
    }),
    s('recibir', 'verb', {
      definition: 'tener algo que otra persona nos da o envía',
      definitionPt: 'ter algo que outra pessoa nos dá ou envia',
      translationPt: 'receber', english: 'to receive', topics: ['communication'],
      antonym: ['enviar', 'enviar'],
      examples: [
        x('Mi abuela ____ cartas de Italia.', 'recibe', 'Minha avó recebe cartas da Itália.'),
        x('Yo ____ cien mensajes al día.', 'recibo', 'Eu recebo cem mensagens por dia.'),
        x('Los guías ____ a los visitantes en la puerta.', 'reciben', 'Os guias recebem os visitantes na porta.'),
      ],
    }),
    s('imaginar', 'verb', {
      definition: 'ver algo en la mente que no está delante',
      definitionPt: 'ver na mente algo que não está na frente',
      translationPt: 'imaginar', english: 'to imagine', topics: ['communication'],
      examples: [
        x('Cierra los ojos e ____ la iglesia entera.', 'imagina', 'Feche os olhos e imagine a igreja inteira.', 'i'),
        x('Yo ____ cómo vivían aquí.', 'imagino', 'Eu imagino como viviam aqui.'),
        x('Mis hijos ____ monstruos en el armario.', 'imaginan', 'Meus filhos imaginam monstros no armário.'),
      ],
    }),
    s('aquel', 'adjective', {
      definition: 'indica algo que está lejos de los dos',
      definitionPt: 'indica algo que está longe dos dois',
      translationPt: 'aquele', english: 'that (over there)', topics: ['descriptions'],
      examples: [
        x('¿Ves ____ árbol, en la montaña?', 'aquel', 'Está vendo aquela árvore, na montanha?', 'p', { wrong: ['aquella', 'aquellos', 'este'] }),
        x('____ torre tenía una campana.', 'Aquella', 'Aquela torre tinha um sino.', 'p', { wrong: ['Aquel', 'Aquellas', 'Aquellos'] }),
        x('En ____ años no había luz eléctrica.', 'aquellos', 'Naqueles anos não havia luz elétrica.', 'p', { wrong: ['aquellas', 'aquel', 'estos'] }),
      ],
    }),
    s('varios', 'adjective', {
      definition: 'más de dos, pero no muchos',
      definitionPt: 'mais de dois, mas não muitos',
      translationPt: 'vários', english: 'several', topics: ['descriptions'],
      examples: [
        x('Tengo ____ libros sobre las misiones.', 'varios', 'Tenho vários livros sobre as missões.', 'p', { wrong: ['varias', 'ningún', 'cada'] }),
        x('Hay ____ formas de llegar.', 'varias', 'Há várias formas de chegar.', 'p', { wrong: ['varios', 'cada', 'ninguna'] }),
        x('Llamé ____ veces y nadie contesta.', 'varias', 'Liguei várias vezes e ninguém atende.', 'p', { wrong: ['varios', 'cada', 'todas'] }),
      ],
    }),
    s('tanto', 'adjective', {
      definition: 'en una cantidad muy grande',
      definitionPt: 'em uma quantidade muito grande',
      translationPt: 'tanto', english: 'so much, so many', topics: ['descriptions'],
      examples: [
        x('No comas ____ chocolate.', 'tanto', 'Não coma tanto chocolate.', 'p', { wrong: ['tanta', 'tantos', 'tan'] }),
        x('Nunca vi ____ estrellas.', 'tantas', 'Nunca vi tantas estrelas.', 'p', { wrong: ['tantos', 'tanta', 'tan'] }),
        x('¿Por qué haces ____ preguntas?', 'tantas', 'Por que você faz tantas perguntas?', 'p', { wrong: ['tantos', 'tanto', 'tan'] }),
      ],
    }),
    s('sino', 'conjunction', {
      definition: 'corrige una idea negativa con la correcta',
      definitionPt: 'corrige uma ideia negativa com a correta',
      translationPt: 'mas sim', english: 'but (rather)', topics: ['communication'],
      examples: [
        x('No es una casa, ____ una iglesia.', 'sino', 'Não é uma casa, mas sim uma igreja.', 'p', { wrong: ['porque', 'si', 'que'] }),
        x('No quiero té, ____ café.', 'sino', 'Não quero chá, mas sim café.', 'p', { wrong: ['ni', 'si', 'porque'] }),
        x('El examen no es hoy, ____ mañana.', 'sino', 'A prova não é hoje, mas sim amanhã.', 'p', { wrong: ['porque', 'que', 'si'] }),
      ],
    }),
    s('pues', 'conjunction', {
      definition: 'palabra para empezar una respuesta o sacar una conclusión',
      definitionPt: 'palavra para começar uma resposta ou tirar uma conclusão',
      translationPt: 'pois; então, bom', english: 'well, then', topics: ['communication'],
      examples: [
        x('—Tengo sed. —____ bebe agua.', 'Pues', '— Estou com sede. — Então beba água.', 'p', { wrong: ['Ni', 'Sino', 'Aunque'] }),
        x('—¿Qué hacemos? —____… no sé.', 'Pues', '— O que fazemos? — Bom… não sei.', 'p', { wrong: ['Ni', 'Sino', 'Aunque'] }),
        x('Si no te gusta, ____ no lo compres.', 'pues', 'Se você não gosta, então não compre.', 'p', { wrong: ['ni', 'sino', 'aunque'] }),
      ],
    }),
    s('mí', 'pronoun', {
      definition: 'la persona que habla, después de para, a, de o sin',
      definitionPt: 'a pessoa que fala, depois de para, a, de ou sin',
      translationPt: 'mim', english: 'me', topics: ['people'],
      antonym: ['ti', 'ti'],
      examples: [
        x('Este regalo es para ____.', 'mí', 'Este presente é para mim.', 'p', { wrong: ['yo', 'mi', 'conmigo'] }),
        x('A ____ me gusta la música antigua.', 'mí', 'Eu gosto de música antiga.', 'p', { wrong: ['yo', 'mi', 'conmigo'] }),
        x('No se van sin ____.', 'mí', 'Eles não vão embora sem mim.', 'p', { wrong: ['yo', 'mi', 'conmigo'] }),
      ],
    }),
    s('detrás', 'adverb', {
      definition: 'en la parte de atrás',
      definitionPt: 'na parte de trás',
      translationPt: 'atrás', english: 'behind', topics: ['places'],
      antonym: ['delante', 'na frente'],
      examples: [
        x('El jardín está ____ de la casa.', 'detrás', 'O jardim fica atrás da casa.'),
        x('El sol se esconde ____ de la torre.', 'detrás', 'O sol se esconde atrás da torre.'),
        x('Ponte aquí ____, que hay sombra.', 'detrás', 'Fique aqui atrás, que tem sombra.'),
      ],
    }),
    s('delante', 'adverb', {
      definition: 'en la parte de enfrente',
      definitionPt: 'na parte da frente',
      translationPt: 'na frente', english: 'in front', topics: ['places'],
      antonym: ['detrás', 'atrás'],
      examples: [
        x('Hay un árbol ____ de la iglesia.', 'delante', 'Tem uma árvore na frente da igreja.'),
        x('Los bajos se ponen ____ en la foto.', 'delante', 'Os baixinhos ficam na frente na foto.'),
        x('No puedo hablar ____ de tanta gente.', 'delante', 'Não consigo falar na frente de tanta gente.'),
      ],
    }),
    s('jamás', 'adverb', {
      definition: 'en ningún momento, con mucha fuerza',
      definitionPt: 'em nenhum momento, com muita força',
      translationPt: 'jamais, nunca', english: 'never, ever', topics: ['time'],
      synonyms: { nunca: 'nunca' }, antonym: ['siempre', 'sempre'],
      examples: [
        x('____ olvidaré este lugar.', 'Jamás', 'Jamais esquecerei este lugar.'),
        x('Mi padre ____ llega tarde.', 'jamás', 'Meu pai jamais chega atrasado.'),
        x('No volveré a mentir ____.', 'jamás', 'Não voltarei a mentir jamais.'),
      ],
    }),
    s('alrededor', 'adverb', {
      definition: 'por todos los lados de algo',
      definitionPt: 'por todos os lados de algo',
      translationPt: 'em volta, ao redor', english: 'around', topics: ['places'],
      examples: [
        x('Hay casas ____ de la plaza.', 'alrededor', 'Há casas em volta da praça.'),
        x('Los niños corren ____ del árbol.', 'alrededor', 'As crianças correm em volta da árvore.'),
        x('Mira ____: no hay nadie.', 'alrededor', 'Olhe em volta: não há ninguém.'),
      ],
    }),
    s('anoche', 'adverb', {
      definition: 'en la noche de ayer',
      definitionPt: 'na noite de ontem',
      translationPt: 'ontem à noite', english: 'last night', topics: ['time'],
      examples: [
        x('____ hubo un concierto en las ruinas.', 'Anoche', 'Ontem à noite houve um concerto nas ruínas.', 'pp'),
        x('____ cené con mis primos.', 'Anoche', 'Ontem à noite jantei com os meus primos.', 'pp'),
        x('No dormí nada ____.', 'anoche', 'Não dormi nada ontem à noite.', 'pp'),
      ],
    }),
    s('siguiente', 'adjective', {
      definition: 'que va justo después',
      definitionPt: 'que vem logo depois',
      translationPt: 'seguinte', english: 'next, following', topics: ['time'],
      antonym: ['anterior', 'anterior'],
      examples: [
        x('La ____ visita empieza a las tres.', 'siguiente', 'A visita seguinte começa às três.'),
        x('Lee las ____ frases.', 'siguientes', 'Leia as frases seguintes.', 'i'),
        x('Al día ____ salió el sol.', 'siguiente', 'No dia seguinte saiu o sol.'),
      ],
    }),
    s('real', 'adjective', {
      definition: 'que es verdad, que no es inventado',
      definitionPt: 'que é verdade, que não é inventado',
      translationPt: 'real', english: 'real', topics: ['descriptions'],
      antonym: ['falso', 'falso'],
      examples: [
        x('La historia de la película es ____.', 'real', 'A história do filme é real.'),
        x('Son problemas ____, no excusas.', 'reales', 'São problemas reais, não desculpas.'),
        x('¿Ese es tu nombre ____?', 'real', 'Esse é o seu nome verdadeiro?'),
      ],
    }),
    s('cierto', 'adjective', {
      definition: 'que es verdad',
      definitionPt: 'que é verdade',
      translationPt: 'certo, verdadeiro', english: 'true, certain', topics: ['communication'],
      antonym: ['falso', 'falso'],
      examples: [
        x('¿Es ____ que te casas?', 'cierto', 'É verdade que você vai se casar?'),
        x('Lo que dice el guía es ____.', 'cierto', 'O que o guia diz é verdade.'),
        x('Las dos versiones son ____.', 'ciertas', 'As duas versões são verdadeiras.'),
      ],
    }),
    s('fuerte', 'adjective', {
      definition: 'que tiene mucha energía o poder',
      definitionPt: 'que tem muita energia ou poder',
      translationPt: 'forte', english: 'strong', topics: ['descriptions', 'health'],
      antonym: ['débil', 'fraco'],
      examples: [
        x('Mi abuelo es viejo, pero muy ____.', 'fuerte', 'Meu avô é velho, mas muito forte.'),
        x('Los muros son ____ y resisten.', 'fuertes', 'Os muros são fortes e resistem.'),
        x('Este café está demasiado ____.', 'fuerte', 'Este café está forte demais.'),
      ],
    }),
    s('único', 'adjective', {
      definition: 'que no hay otro igual',
      definitionPt: 'que não há outro igual',
      translationPt: 'único', english: 'only, unique', topics: ['descriptions'],
      examples: [
        x('Es la ____ torre que queda.', 'única', 'É a única torre que resta.'),
        x('Soy hijo ____.', 'único', 'Sou filho único.'),
        x('Somos los ____ turistas de hoy.', 'únicos', 'Somos os únicos turistas de hoje.'),
      ],
    }),
    s('vivo', 'adjective', {
      definition: 'que tiene vida',
      definitionPt: 'que tem vida',
      translationPt: 'vivo', english: 'alive', topics: ['nature', 'people'],
      antonym: ['muerto', 'morto'],
      examples: [
        x('El pez todavía está ____.', 'vivo', 'O peixe ainda está vivo.'),
        x('Mis bisabuelos están ____.', 'vivos', 'Meus bisavós estão vivos.'),
        x('Es una lengua muy ____.', 'viva', 'É uma língua muito viva.'),
      ],
    }),
    s('muerto', 'adjective', {
      definition: 'que ya no tiene vida',
      definitionPt: 'que já não tem vida',
      translationPt: 'morto', english: 'dead', topics: ['people'],
      antonym: ['vivo', 'vivo'],
      examples: [
        x('Hay un árbol ____ en el camino.', 'muerto', 'Tem uma árvore morta no caminho.'),
        x('Las flores del jarrón están ____.', 'muertas', 'As flores do vaso estão mortas.'),
        x('Estoy ____ de cansancio.', 'muerto', 'Estou morto de cansaço.'),
      ],
    }),
    s('abierto', 'adjective', {
      definition: 'que deja pasar o entrar',
      definitionPt: 'que deixa passar ou entrar',
      translationPt: 'aberto', english: 'open', topics: ['places'],
      antonym: ['cerrado', 'fechado'],
      examples: [
        x('El museo está ____ hasta las seis.', 'abierto', 'O museu fica aberto até as seis.'),
        x('Duermo con la ventana ____.', 'abierta', 'Durmo com a janela aberta.'),
        x('¿Hay restaurantes ____ a esta hora?', 'abiertos', 'Tem restaurantes abertos a esta hora?'),
      ],
    }),
    s('roto', 'adjective', {
      definition: 'que está en pedazos o no funciona',
      definitionPt: 'que está em pedaços ou não funciona',
      translationPt: 'quebrado; rasgado', english: 'broken', topics: ['descriptions'],
      antonym: ['entero', 'inteiro'],
      examples: [
        x('El reloj de la torre está ____.', 'roto', 'O relógio da torre está quebrado.'),
        x('Mi silla tiene una pata ____.', 'rota', 'Minha cadeira está com um pé quebrado.'),
        x('Lleva los pantalones ____.', 'rotos', 'Está com a calça rasgada.'),
      ],
    }),
    s('guerra', 'noun', {
      definition: 'lucha con armas entre países',
      definitionPt: 'luta com armas entre países',
      translationPt: 'guerra', english: 'war', gender: 'f', topics: ['places'],
      antonym: ['paz', 'paz'],
      examples: [
        x('La ____ duró cinco años.', 'guerra', 'A guerra durou cinco anos.'),
        x('Mi bisabuelo volvió de la ____.', 'guerra', 'Meu bisavô voltou da guerra.'),
        x('Este libro cuenta las ____ del siglo XIX.', 'guerras', 'Este livro conta as guerras do século XIX.'),
      ],
    }),
    s('siglo', 'noun', {
      definition: 'cien años',
      definitionPt: 'cem anos',
      translationPt: 'século', english: 'century', gender: 'm', topics: ['time'],
      examples: [
        x('La iglesia es del ____ XVIII.', 'siglo', 'A igreja é do século XVIII.'),
        x('Las ruinas tienen tres ____.', 'siglos', 'As ruínas têm três séculos.'),
        x('Vivimos en el ____ XXI.', 'siglo', 'Vivemos no século XXI.'),
      ],
    }),
    s('pared', 'noun', {
      definition: 'cada lado de un cuarto, donde colgamos los cuadros',
      definitionPt: 'cada lado de um quarto, onde penduramos os quadros',
      translationPt: 'parede', english: 'wall', gender: 'f', topics: ['home'],
      examples: [
        x('Hay un ángel dibujado en la ____.', 'pared', 'Tem um anjo desenhado na parede.'),
        x('Las ____ son de piedra roja.', 'paredes', 'As paredes são de pedra vermelha.'),
        x('Pinto la ____ de amarillo.', 'pared', 'Pinto a parede de amarelo.'),
      ],
    }),
    s('suelo', 'noun', {
      definition: 'superficie donde ponemos los pies',
      definitionPt: 'superfície onde pomos os pés',
      translationPt: 'chão', english: 'floor, ground', gender: 'm', topics: ['home', 'places'],
      synonyms: { piso: 'chão, andar' }, antonym: ['techo', 'teto'],
      examples: [
        x('El niño juega en el ____.', 'suelo', 'O menino brinca no chão.'),
        x('Los ____ de madera son muy cálidos.', 'suelos', 'Os pisos de madeira são muito aconchegantes.'),
        x('Se me cayó el helado al ____.', 'suelo', 'Meu sorvete caiu no chão.', 'pp'),
      ],
    }),
    s('techo', 'noun', {
      definition: 'parte que cubre una casa por arriba',
      definitionPt: 'parte que cobre uma casa por cima',
      translationPt: 'teto', english: 'ceiling, roof', gender: 'm', topics: ['home'],
      antonym: ['suelo', 'chão'],
      examples: [
        x('La iglesia ya no tiene ____.', 'techo', 'A igreja já não tem teto.'),
        x('Hay una araña en el ____.', 'techo', 'Tem uma aranha no teto.'),
        x('Los ____ del pueblo son rojos.', 'techos', 'Os telhados da cidadezinha são vermelhos.'),
      ],
    }),
    s('escuela', 'noun', {
      definition: 'lugar donde los niños aprenden',
      definitionPt: 'lugar onde as crianças aprendem',
      translationPt: 'escola', english: 'school', gender: 'f', topics: ['places', 'work'],
      synonyms: { colegio: 'colégio' },
      examples: [
        x('La ____ empieza a las ocho.', 'escuela', 'A escola começa às oito.'),
        x('Voy a la ____ en bicicleta.', 'escuela', 'Vou para a escola de bicicleta.'),
        x('En las misiones había ____ de música.', 'escuelas', 'Nas missões havia escolas de música.'),
      ],
    }),
    s('maestro', 'noun', {
      definition: 'persona que da clases a niños',
      definitionPt: 'pessoa que dá aulas a crianças',
      translationPt: 'professor', english: 'teacher', gender: 'm', topics: ['work', 'people'],
      synonyms: { profesor: 'professor' },
      examples: [
        x('El ____ escribe en la pizarra.', 'maestro', 'O professor escreve no quadro.'),
        x('Los ____ de mi hijo son jóvenes.', 'maestros', 'Os professores do meu filho são jovens.'),
        x('Mi primer ____ se llamaba Ramón.', 'maestro', 'Meu primeiro professor se chamava Ramón.'),
      ],
    }),
    s('estudiante', 'noun', {
      definition: 'persona que va a clase',
      definitionPt: 'pessoa que vai à aula',
      translationPt: 'estudante', english: 'student', gender: 'm', topics: ['people', 'work'],
      synonyms: { alumno: 'aluno' },
      examples: [
        x('Un ____ levanta la mano.', 'estudiante', 'Um estudante levanta a mão.'),
        x('Los ____ visitan las ruinas.', 'estudiantes', 'Os estudantes visitam as ruínas.'),
        x('Tengo descuento de ____.', 'estudiante', 'Tenho desconto de estudante.'),
      ],
    }),
    s('lección', 'noun', {
      definition: 'parte de un curso que se aprende en un día',
      definitionPt: 'parte de um curso que se aprende em um dia',
      translationPt: 'lição', english: 'lesson', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ de hoy es muy corta.', 'lección', 'A lição de hoje é muito curta.'),
        x('El libro tiene doce ____.', 'lecciones', 'O livro tem doze lições.'),
        x('Aprendí una ____ importante.', 'lección', 'Aprendi uma lição importante.'),
      ],
    }),
    s('lápiz', 'noun', {
      definition: 'instrumento de madera para escribir o dibujar',
      definitionPt: 'instrumento de madeira para escrever ou desenhar',
      translationPt: 'lápis', english: 'pencil', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('¿Me prestas un ____?', 'lápiz', 'Você me empresta um lápis?'),
        x('La caja trae doce ____ de colores.', 'lápices', 'A caixa vem com doze lápis de cor.'),
        x('Dibujo la torre con un ____ negro.', 'lápiz', 'Desenho a torre com um lápis preto.'),
      ],
    }),
    s('página', 'noun', {
      definition: 'cada lado de una hoja de un libro',
      definitionPt: 'cada lado de uma folha de um livro',
      translationPt: 'página', english: 'page', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Abran el libro en la ____ diez.', 'página', 'Abram o livro na página dez.'),
        x('La novela tiene cuatrocientas ____.', 'páginas', 'O romance tem quatrocentas páginas.'),
        x('Falta una ____ del diario.', 'página', 'Falta uma página do diário.'),
      ],
    }),
    s('respuesta', 'noun', {
      definition: 'lo que decimos después de una pregunta',
      definitionPt: 'o que dizemos depois de uma pergunta',
      translationPt: 'resposta', english: 'answer', gender: 'f', topics: ['communication'],
      antonym: ['pregunta', 'pergunta'],
      examples: [
        x('No sé la ____.', 'respuesta', 'Não sei a resposta.'),
        x('Todas tus ____ son correctas.', 'respuestas', 'Todas as suas respostas estão corretas.'),
        x('Espero tu ____ mañana.', 'respuesta', 'Espero a sua resposta amanhã.'),
      ],
    }),
    s('error', 'noun', {
      definition: 'algo que no está bien hecho o dicho',
      definitionPt: 'algo que não está bem feito ou dito',
      translationPt: 'erro', english: 'mistake', gender: 'm', topics: ['work'],
      synonyms: { equivocación: 'engano' },
      examples: [
        x('Hay un ____ en la cuenta.', 'error', 'Tem um erro na conta.'),
        x('Aprendo mucho de mis ____.', 'errores', 'Aprendo muito com os meus erros.'),
        x('Perdón, fue un ____.', 'error', 'Desculpe, foi um erro.', 'pp'),
      ],
    }),
    s('ejemplo', 'noun', {
      definition: 'algo que sirve para entender mejor una idea',
      definitionPt: 'algo que serve para entender melhor uma ideia',
      translationPt: 'exemplo', english: 'example', gender: 'm', topics: ['communication'],
      examples: [
        x('La maestra escribe un ____.', 'ejemplo', 'A professora escreve um exemplo.'),
        x('Me gustan las frutas, por ____, el mango.', 'ejemplo', 'Gosto de frutas, por exemplo, manga.'),
        x('Con dos ____ lo entiendo.', 'ejemplos', 'Com dois exemplos eu entendo.'),
      ],
    }),
    s('iglesia', 'noun', {
      definition: 'edificio donde los cristianos rezan',
      definitionPt: 'edifício onde os cristãos rezam',
      translationPt: 'igreja', english: 'church', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ del pueblo es muy antigua.', 'iglesia', 'A igreja da cidadezinha é muito antiga.'),
        x('Se casan en una ____ pequeña.', 'iglesia', 'Eles se casam em uma igreja pequena.'),
        x('Las ____ de piedra son frescas.', 'iglesias', 'As igrejas de pedra são frescas.'),
      ],
    }),
    s('torre', 'noun', {
      definition: 'construcción alta y estrecha',
      definitionPt: 'construção alta e estreita',
      translationPt: 'torre', english: 'tower', gender: 'f', topics: ['places'],
      examples: [
        x('Subimos a la ____ por una escalera.', 'torre', 'Subimos na torre por uma escada.'),
        x('El castillo tiene cuatro ____.', 'torres', 'O castelo tem quatro torres.'),
        x('La campana está en la ____.', 'torre', 'O sino está na torre.'),
      ],
    }),
    s('rey', 'noun', {
      definition: 'hombre que lleva una corona y gobierna un país',
      definitionPt: 'homem que usa uma coroa e governa um país',
      translationPt: 'rei', english: 'king', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ vive en un palacio.', 'rey', 'O rei mora em um palácio.'),
        x('Los ____ de España visitan Paraguay.', 'reyes', 'Os reis da Espanha visitam o Paraguai.'),
        x('El ____ del cuento es muy tonto.', 'rey', 'O rei do conto é muito bobo.'),
      ],
    }),
    s('tierra', 'noun', {
      definition: 'material donde crecen las plantas; también, nuestro planeta',
      definitionPt: 'material onde crescem as plantas; também, o nosso planeta',
      translationPt: 'terra', english: 'earth, land', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ de aquí es roja.', 'tierra', 'A terra daqui é vermelha.'),
        x('Tienes ____ en los zapatos.', 'tierra', 'Você está com terra nos sapatos.'),
        x('Cultivan estas ____ desde hace siglos.', 'tierras', 'Cultivam estas terras há séculos.'),
      ],
    }),
  ],
}
