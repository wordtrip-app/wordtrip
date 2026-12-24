import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { lagoAtitlanTalk } from '../phrases/b1-lago-atitlan.ts'

// City 42: Lake Atitlán. Weavers in every village: clothes, fabrics and shopping.

const s = spanishSense('B1')

export const phase42: Phase = {
  id: 'es:b1:18',
  number: 42,
  cefr: 'B1',
  city: 'Lago Atitlán',
  region: 'Guatemala',
  arrival: 'Doze povoados cercam o lago e cada um tem a sua cor de tecido: pela blusa você sabe de onde a pessoa vem. As tecelãs tingem o algodão com plantas e vendem na porta de casa. Prepare a mala: hoje é dia de compras.',
  senses: [
    s('tejido', 'noun', {
      definition: 'tela hecha con hilos; también, grupo de células',
      definitionPt: 'pano feito com fios; também, grupo de células',
      translationPt: 'tecido', english: 'fabric; tissue', gender: 'm', topics: ['communication', 'home'],
      synonyms: { tela: 'tecido' },
      examples: [
        x('Cada ____ cuenta una historia.', 'tejido', 'Cada tecido conta uma história.'),
        x('Venden ____ hechos a mano.', 'tejidos', 'Vendem tecidos feitos à mão.'),
        x('Es un ____ fresco y ligero.', 'tejido', 'É um tecido fresco e leve.'),
      ],
    }),
    s('seda', 'noun', {
      definition: 'tela muy suave que viene de un gusano',
      definitionPt: 'tecido muito macio que vem de um bicho',
      translationPt: 'seda', english: 'silk', gender: 'f', topics: ['home'],
      examples: [
        x('La blusa es de ____.', 'seda', 'A blusa é de seda.'),
        x('La ____ no abriga mucho.', 'seda', 'A seda não esquenta muito.'),
        x('Tiene la piel como la ____.', 'seda', 'Tem a pele como seda.'),
      ],
    }),
    s('cuero', 'noun', {
      definition: 'piel de animal para hacer zapatos o bolsos',
      definitionPt: 'pele de animal para fazer sapatos ou bolsas',
      translationPt: 'couro', english: 'leather', gender: 'm', topics: ['home'],
      examples: [
        x('Llevo botas de ____.', 'cuero', 'Uso botas de couro.'),
        x('Este ____ huele fuerte.', 'cuero', 'Este couro tem cheiro forte.'),
        x('Trabajan ____ de vaca.', 'cueros', 'Trabalham couros de vaca.'),
      ],
    }),
    s('algodón', 'noun', {
      definition: 'planta blanca y suave para hacer telas',
      definitionPt: 'planta branca e macia para fazer tecidos',
      translationPt: 'algodão', english: 'cotton', gender: 'm', topics: ['nature', 'home'],
      examples: [
        x('Prefiero las camisas de ____.', 'algodón', 'Prefiro as camisas de algodão.'),
        x('El ____ se tiñe con plantas.', 'algodón', 'O algodão se tinge com plantas.'),
        x('Limpia la herida con ____.', 'algodón', 'Limpe a ferida com algodão.', 'i'),
      ],
    }),
    s('camiseta', 'noun', {
      definition: 'ropa sencilla de manga corta, sin botones',
      definitionPt: 'roupa simples de manga curta, sem botões',
      translationPt: 'camiseta', english: 'T-shirt', gender: 'f', topics: ['money'],
      examples: [
        x('Compré una ____ del lago.', 'camiseta', 'Comprei uma camiseta do lago.', 'pp'),
        x('Las ____ están en el cajón.', 'camisetas', 'As camisetas estão na gaveta.'),
        x('Duerme con una ____ vieja.', 'camiseta', 'Dorme com uma camiseta velha.'),
      ],
      note: 'Playera no México, polera no Chile, remera na Argentina, franela na Venezuela.',
    }),
    s('chaqueta', 'noun', {
      definition: 'ropa con mangas que se lleva encima',
      definitionPt: 'roupa com mangas que se usa por cima',
      translationPt: 'jaqueta', english: 'jacket', gender: 'f', topics: ['money'],
      examples: [
        x('Hace frío, ponte la ____.', 'chaqueta', 'Está frio, vista a jaqueta.'),
        x('Olvidé la ____ en la lancha.', 'chaqueta', 'Esqueci a jaqueta na lancha.', 'pp'),
        x('Las ____ de aquí son de lana.', 'chaquetas', 'As jaquetas daqui são de lã.'),
      ],
      note: 'Chaqueta é palavra feia no México: lá diga chamarra. Na Argentina, campera.',
    }),
    s('corbata', 'noun', {
      definition: 'tela larga que se lleva al cuello con la camisa',
      definitionPt: 'tecido comprido que se usa no pescoço com a camisa',
      translationPt: 'gravata', english: 'tie', gender: 'f', topics: ['money', 'work'],
      examples: [
        x('Odia llevar ____.', 'corbata', 'Odeia usar gravata.'),
        x('Su padre tenía cien ____.', 'corbatas', 'O pai dele tinha cem gravatas.', 'im'),
        x('La ____ tiene una mancha.', 'corbata', 'A gravata está com uma mancha.'),
      ],
    }),
    s('tacón', 'noun', {
      definition: 'parte alta de atrás de un zapato',
      definitionPt: 'parte alta de trás de um sapato',
      translationPt: 'salto (de sapato)', english: 'heel', gender: 'm', topics: ['money'],
      examples: [
        x('Se me rompió el ____.', 'tacón', 'Meu salto quebrou.', 'pp'),
        x('Con ____ no subo al volcán.', 'tacones', 'De salto eu não subo o vulcão.'),
        x('Baila con zapatos de ____.', 'tacón', 'Dança com sapatos de salto.'),
      ],
      note: 'Falso amigo: salto é "pulo".',
    }),
    s('pañuelo', 'noun', {
      definition: 'tela cuadrada para la nariz, la cabeza o el cuello',
      definitionPt: 'tecido quadrado para o nariz, a cabeça ou o pescoço',
      translationPt: 'lenço', english: 'handkerchief, scarf', gender: 'm', topics: ['money'],
      examples: [
        x('Lleva un ____ rojo en la cabeza.', 'pañuelo', 'Usa um lenço vermelho na cabeça.'),
        x('Dame un ____, voy a llorar.', 'pañuelo', 'Me dê um lenço, vou chorar.', 'i'),
        x('Teje ____ para los turistas.', 'pañuelos', 'Tece lenços para os turistas.'),
      ],
    }),
    s('gorro', 'noun', {
      definition: 'ropa de lana para la cabeza',
      definitionPt: 'roupa de lã para a cabeça',
      translationPt: 'gorro', english: 'beanie, cap', gender: 'm', topics: ['money'],
      examples: [
        x('El bebé perdió el ____.', 'gorro', 'O bebê perdeu o gorro.', 'pp'),
        x('Los ____ son de lana.', 'gorros', 'Os gorros são de lã.'),
        x('Con este ____ parezco mi abuelo.', 'gorro', 'Com este gorro eu pareço o meu avô.'),
      ],
      note: 'O boné é gorra. E de gorra (Espanha) = de graça.',
    }),
    s('uniforme', 'noun', {
      definition: 'ropa igual para todos en un trabajo o escuela',
      definitionPt: 'roupa igual para todos em um trabalho ou escola',
      translationPt: 'uniforme', english: 'uniform', gender: 'm', topics: ['work'],
      examples: [
        x('Los niños llevan ____ azul.', 'uniforme', 'As crianças usam uniforme azul.'),
        x('Me queda grande el ____.', 'uniforme', 'O uniforme fica grande em mim.'),
        x('Lavan los ____ los sábados.', 'uniformes', 'Lavam os uniformes aos sábados.'),
      ],
    }),
    s('manga', 'noun', {
      definition: 'parte de la ropa que cubre el brazo',
      definitionPt: 'parte da roupa que cobre o braço',
      translationPt: 'manga (de roupa)', english: 'sleeve', gender: 'f', topics: ['money'],
      examples: [
        x('La ____ izquierda es más larga.', 'manga', 'A manga esquerda é mais comprida.'),
        x('Se subió las ____ y empezó.', 'mangas', 'Arregaçou as mangas e começou.', 'pp'),
        x('Busco una camisa de ____ corta.', 'manga', 'Procuro uma camisa de manga curta.'),
      ],
      note: 'A fruta manga é mango.',
    }),
    s('cartera', 'noun', {
      definition: 'objeto para llevar el dinero en el bolsillo',
      definitionPt: 'objeto para levar o dinheiro no bolso',
      translationPt: 'carteira; bolsa', english: 'wallet; handbag', gender: 'f', topics: ['money'],
      examples: [
        x('Me robaron la ____ en el bus.', 'cartera', 'Roubaram a minha carteira no ônibus.', 'pp'),
        x('La ____ es de cuero.', 'cartera', 'A carteira é de couro.'),
        x('Las ____ están en oferta.', 'carteras', 'As carteiras estão em oferta.'),
      ],
      note: 'Em boa parte da América do Sul, cartera é a bolsa feminina; a carteira é billetera.',
    }),
    s('joya', 'noun', {
      definition: 'adorno de oro, plata o piedras valiosas',
      definitionPt: 'enfeite de ouro, prata ou pedras valiosas',
      translationPt: 'joia', english: 'jewel', gender: 'f', topics: ['money'],
      examples: [
        x('Heredó las ____ de su tía.', 'joyas', 'Herdou as joias da tia.', 'pp'),
        x('Este hotel es una ____.', 'joya', 'Este hotel é uma joia.'),
        x('La ____ tiene una piedra verde.', 'joya', 'A joia tem uma pedra verde.'),
      ],
    }),
    s('talla', 'noun', {
      definition: 'tamaño de la ropa',
      definitionPt: 'tamanho da roupa',
      translationPt: 'tamanho (de roupa)', english: 'size', gender: 'f', topics: ['money'],
      examples: [
        x('¿Qué ____ usa?', 'talla', 'Que tamanho a senhora usa?'),
        x('No hay mi ____.', 'talla', 'Não tem o meu tamanho.'),
        x('Las ____ son pequeñas aquí.', 'tallas', 'Os tamanhos são pequenos aqui.'),
      ],
      note: 'Para sapatos, número; na Argentina, talle.',
    }),
    s('moda', 'noun', {
      definition: 'lo que se usa mucho en un momento',
      definitionPt: 'o que se usa muito em um momento',
      translationPt: 'moda', english: 'fashion', gender: 'f', topics: ['money'],
      examples: [
        x('Ese color está de ____.', 'moda', 'Essa cor está na moda.'),
        x('La ____ cambia, el huipil no.', 'moda', 'A moda muda, o huipil não.'),
        x('No sigo las ____.', 'modas', 'Não sigo modas.'),
      ],
    }),
    s('encargar', 'verb', {
      definition: 'pedir algo para recibirlo después',
      definitionPt: 'pedir algo para receber depois',
      translationPt: 'encomendar; encarregar', english: 'to order; to entrust', topics: ['money', 'work'],
      examples: [
        x('____ un mantel azul.', 'Encargué', 'Encomendei uma toalha de mesa azul.', 'pp'),
        x('Me ____ el pan de los domingos.', 'encargan', 'Eles me encomendam o pão dos domingos.'),
        x('¿Quién se ____ de la cena?', 'encarga', 'Quem se encarrega do jantar?'),
      ],
    }),
    s('aguja', 'noun', {
      definition: 'objeto fino de metal para coser',
      definitionPt: 'objeto fino de metal para costurar',
      translationPt: 'agulha', english: 'needle', gender: 'f', topics: ['home'],
      examples: [
        x('Me pinché con la ____.', 'aguja', 'Eu me espetei com a agulha.', 'pp'),
        x('Teje con dos ____ de madera.', 'agujas', 'Tricota com duas agulhas de madeira.'),
        x('La ____ del reloj no se mueve.', 'aguja', 'O ponteiro do relógio não se mexe.'),
      ],
    }),
    s('tijera', 'noun', {
      definition: 'instrumento para cortar papel o tela',
      definitionPt: 'instrumento para cortar papel ou tecido',
      translationPt: 'tesoura', english: 'scissors', gender: 'f', topics: ['home'],
      examples: [
        x('Corta la tela con la ____.', 'tijera', 'Corte o tecido com a tesoura.', 'i'),
        x('¿Dónde están las ____?', 'tijeras', 'Onde está a tesoura?'),
        x('Estas ____ no cortan nada.', 'tijeras', 'Esta tesoura não corta nada.'),
      ],
      note: 'Quase sempre no plural: unas tijeras = uma tesoura.',
    }),
    s('diseño', 'noun', {
      definition: 'forma y dibujo que se piensa para algo',
      definitionPt: 'forma e desenho que se pensa para algo',
      translationPt: 'design, desenho', english: 'design', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('El ____ es de su abuela.', 'diseño', 'O desenho é da avó dela.'),
        x('Estudia ____ en la capital.', 'diseño', 'Estuda design na capital.'),
        x('Los ____ cambian en cada pueblo.', 'diseños', 'Os desenhos mudam em cada povoado.'),
      ],
      note: 'O desenho a lápis é dibujo; diseño é o projeto, o "design".',
    }),
    s('modelo', 'noun', {
      definition: 'ejemplo para copiar; también, versión de un producto',
      definitionPt: 'exemplo para copiar; também, versão de um produto',
      translationPt: 'modelo', english: 'model', gender: 'm', topics: ['money'],
      examples: [
        x('Es el ____ del año pasado.', 'modelo', 'É o modelo do ano passado.'),
        x('Trabaja como ____ en París.', 'modelo', 'Trabalha como modelo em Paris.'),
        x('Tenemos varios ____ de bolsos.', 'modelos', 'Temos vários modelos de bolsas.'),
      ],
    }),
    s('calidad', 'noun', {
      definition: 'lo bueno o malo que es algo',
      definitionPt: 'o quanto algo é bom ou ruim',
      translationPt: 'qualidade', english: 'quality', gender: 'f', topics: ['money', 'descriptions'],
      examples: [
        x('La ____ se nota al tocar.', 'calidad', 'A qualidade se nota ao tocar.'),
        x('Es ropa de buena ____.', 'calidad', 'É roupa de boa qualidade.'),
        x('Hay dos ____ de lana.', 'calidades', 'Há duas qualidades de lã.'),
      ],
      note: 'Qualidade de uma pessoa (virtude) é cualidad.',
    }),
    s('marca', 'noun', {
      definition: 'nombre de un producto; también, señal sobre algo',
      definitionPt: 'nome de um produto; também, sinal sobre algo',
      translationPt: 'marca', english: 'brand; mark', gender: 'f', topics: ['money'],
      examples: [
        x('No compro ropa de ____.', 'marca', 'Não compro roupa de marca.'),
        x('La cama dejó una ____ en el suelo.', 'marca', 'A cama deixou uma marca no chão.', 'pp'),
        x('Copian las ____ famosas.', 'marcas', 'Copiam as marcas famosas.'),
      ],
    }),
    s('etiqueta', 'noun', {
      definition: 'papel pegado a un producto con su información',
      definitionPt: 'papel colado em um produto com a sua informação',
      translationPt: 'etiqueta, rótulo', english: 'label, tag', gender: 'f', topics: ['money'],
      examples: [
        x('Lee la ____ antes de lavar.', 'etiqueta', 'Leia a etiqueta antes de lavar.', 'i'),
        x('La ____ me pica en el cuello.', 'etiqueta', 'A etiqueta me pinica no pescoço.'),
        x('Escribe los precios en las ____.', 'etiquetas', 'Escreve os preços nas etiquetas.'),
      ],
    }),
    s('descuento', 'noun', {
      definition: 'parte del precio que se quita',
      definitionPt: 'parte do preço que se tira',
      translationPt: 'desconto', english: 'discount', gender: 'm', topics: ['money'],
      examples: [
        x('¿Me hace un ____?', 'descuento', 'O senhor me faz um desconto?'),
        x('Con el ____ cuesta cien.', 'descuento', 'Com o desconto custa cem.'),
        x('Los ____ empiezan mañana.', 'descuentos', 'Os descontos começam amanhã.'),
      ],
    }),
    s('oferta', 'noun', {
      definition: 'producto a precio más bajo; también, propuesta',
      definitionPt: 'produto a preço mais baixo; também, proposta',
      translationPt: 'oferta, promoção', english: 'offer, sale', gender: 'f', topics: ['money'],
      examples: [
        x('Aprovecha la ____.', 'oferta', 'Aproveite a oferta.', 'i'),
        x('Rechazó dos ____ de trabajo.', 'ofertas', 'Recusou duas ofertas de trabalho.', 'pp'),
        x('Los gorros están de ____.', 'oferta', 'Os gorros estão em promoção.'),
      ],
    }),
    s('compra', 'noun', {
      definition: 'acción de adquirir algo con dinero',
      definitionPt: 'ação de adquirir algo com dinheiro',
      translationPt: 'compra', english: 'purchase', gender: 'f', topics: ['money'],
      antonym: ['venta', 'venda'],
      examples: [
        x('Fue una buena ____.', 'compra', 'Foi uma boa compra.', 'pp'),
        x('Hago la ____ los viernes.', 'compra', 'Faço as compras às sextas.'),
        x('Dejó las ____ en la mesa.', 'compras', 'Deixou as compras na mesa.', 'pp'),
      ],
    }),
    s('venta', 'noun', {
      definition: 'acción de dar algo a cambio de dinero',
      definitionPt: 'ação de dar algo em troca de dinheiro',
      translationPt: 'venda', english: 'sale', gender: 'f', topics: ['money'],
      antonym: ['compra', 'compra'],
      examples: [
        x('La casa está en ____.', 'venta', 'A casa está à venda.'),
        x('Las ____ subieron en Navidad.', 'ventas', 'As vendas subiram no Natal.', 'pp'),
        x('Vive de la ____ de tejidos.', 'venta', 'Vive da venda de tecidos.'),
      ],
      note: 'Falso amigo: a venda dos olhos é venda; vender algo é venta.',
    }),
    s('factura', 'noun', {
      definition: 'documento con lo que hay que pagar',
      definitionPt: 'documento com o que é preciso pagar',
      translationPt: 'nota fiscal, conta', english: 'invoice, bill', gender: 'f', topics: ['money'],
      examples: [
        x('¿Necesita ____?', 'factura', 'Precisa de nota fiscal?'),
        x('Llegó la ____ de la luz.', 'factura', 'Chegou a conta de luz.', 'pp'),
        x('Guarda todas las ____.', 'facturas', 'Guarda todas as notas fiscais.'),
      ],
      note: 'Na Argentina, facturas são também os docinhos de padaria.',
    }),
    s('artesano', 'noun', {
      definition: 'persona que hace objetos a mano',
      definitionPt: 'pessoa que faz objetos à mão',
      translationPt: 'artesão', english: 'craftsman', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ trabaja en la puerta.', 'artesano', 'O artesão trabalha na porta.'),
        x('Los ____ ponen el precio.', 'artesanos', 'Os artesãos definem o preço.'),
        x('Un ____ me enseñó a tejer.', 'artesano', 'Um artesão me ensinou a tecer.', 'pp'),
      ],
    }),
    s('selección', 'noun', {
      definition: 'acción de elegir; también, equipo de un país',
      definitionPt: 'ação de escolher; também, time de um país',
      translationPt: 'seleção', english: 'selection; national team', gender: 'f', topics: ['sports', 'descriptions'],
      examples: [
        x('La ____ juega esta noche.', 'selección', 'A seleção joga hoje à noite.'),
        x('Tienen una buena ____ de telas.', 'selección', 'Têm uma boa seleção de tecidos.'),
        x('Las dos ____ cantaron su himno.', 'selecciones', 'As duas seleções cantaram o hino.', 'pp'),
      ],
    }),
    s('combinar', 'verb', {
      definition: 'unir cosas que quedan bien juntas',
      definitionPt: 'unir coisas que ficam bem juntas',
      translationPt: 'combinar', english: 'to combine, to match', topics: ['money', 'descriptions'],
      examples: [
        x('Ese gorro no ____ con nada.', 'combina', 'Esse gorro não combina com nada.'),
        x('____ colores muy vivos.', 'Combinan', 'Combinam cores muito vivas.'),
        x('____ la falda con una camisa blanca.', 'Combiné', 'Combinei a saia com uma camisa branca.', 'pp'),
      ],
      note: 'Combinar um encontro é quedar: quedamos a las ocho.',
    }),
    s('ajustar', 'verb', {
      definition: 'cambiar un poco algo para que quede bien',
      definitionPt: 'mudar um pouco algo para que fique bem',
      translationPt: 'ajustar', english: 'to adjust', topics: ['money', 'actions'],
      examples: [
        x('La costurera me ____ el pantalón.', 'ajustó', 'A costureira ajustou a minha calça.', 'pp'),
        x('____ el espejo antes de salir.', 'Ajusta', 'Ajuste o espelho antes de sair.', 'i'),
        x('Este vestido me ____ demasiado.', 'ajusta', 'Este vestido fica justo demais em mim.'),
      ],
    }),
    s('planchar', 'verb', {
      definition: 'quitar las arrugas de la ropa con calor',
      definitionPt: 'tirar os amassados da roupa com calor',
      translationPt: 'passar roupa', english: 'to iron', topics: ['home'],
      examples: [
        x('Odio ____ camisas.', 'planchar', 'Odeio passar camisas.', 'inf'),
        x('Mi padre ____ mejor que nadie.', 'plancha', 'Meu pai passa roupa melhor que ninguém.'),
        x('Ya ____ tu vestido.', 'planché', 'Já passei o seu vestido.', 'pp'),
      ],
    }),
    s('caso', 'noun', {
      definition: 'situación o ejemplo concreto',
      definitionPt: 'situação ou exemplo concreto',
      translationPt: 'caso', english: 'case', gender: 'm', topics: ['descriptions'],
      examples: [
        x('En ese ____, me lo llevo.', 'caso', 'Nesse caso, vou levar.'),
        x('No me hace ____.', 'caso', 'Ele não me dá atenção.'),
        x('Son ____ muy diferentes.', 'casos', 'São casos muito diferentes.'),
      ],
      note: 'Hacer caso = dar atenção, obedecer: hazme caso (me escute).',
    }),
    s('diseñar', 'verb', {
      definition: 'pensar y dibujar cómo va a ser algo',
      definitionPt: 'pensar e desenhar como algo vai ser',
      translationPt: 'projetar, desenhar', english: 'to design', topics: ['work'],
      examples: [
        x('____ joyas con semillas.', 'Diseña', 'Desenha joias com sementes.'),
        x('¿Quién ____ este puente?', 'diseñó', 'Quem projetou esta ponte?', 'pp'),
        x('Quiero ____ mi propia ropa.', 'diseñar', 'Quero desenhar a minha própria roupa.', 'inf'),
      ],
    }),
    s('demanda', 'noun', {
      definition: 'cantidad de gente que quiere comprar algo; también, acción ante un juez',
      definitionPt: 'quantidade de gente que quer comprar algo; também, ação perante um juiz',
      translationPt: 'demanda; processo judicial', english: 'demand; lawsuit', gender: 'f', topics: ['money', 'work'],
      examples: [
        x('Hay mucha ____ de telas naturales.', 'demanda', 'Há muita demanda por tecidos naturais.'),
        x('Ganaron la ____ contra la fábrica.', 'demanda', 'Ganharam o processo contra a fábrica.', 'pp'),
        x('Las ____ tardan años.', 'demandas', 'Os processos demoram anos.'),
      ],
    }),
    s('envolver', 'verb', {
      definition: 'cubrir algo con papel o tela',
      definitionPt: 'cobrir algo com papel ou tecido',
      translationPt: 'embrulhar, envolver', english: 'to wrap', topics: ['money'],
      examples: [
        x('¿Se lo ____ para regalo?', 'envuelvo', 'Embrulho para presente?'),
        x('La ____ en una manta.', 'envolvió', 'Envolveu-a em um cobertor.', 'pp'),
        x('La niebla ____ el lago.', 'envuelve', 'A neblina envolve o lago.'),
      ],
    }),
    s('adquirir', 'verb', {
      definition: 'conseguir o comprar algo',
      definitionPt: 'conseguir ou comprar algo',
      translationPt: 'adquirir', english: 'to acquire', topics: ['money'],
      examples: [
        x('____ una casa junto al lago.', 'Adquirió', 'Adquiriu uma casa junto ao lago.', 'pp'),
        x('Con la práctica se ____ velocidad.', 'adquiere', 'Com a prática se adquire velocidade.'),
        x('Es fácil ____ malos hábitos.', 'adquirir', 'É fácil adquirir maus hábitos.', 'inf'),
      ],
    }),
    s('elaborar', 'verb', {
      definition: 'hacer un producto o un plan paso a paso',
      definitionPt: 'fazer um produto ou um plano passo a passo',
      translationPt: 'elaborar, produzir', english: 'to make, to prepare', topics: ['work'],
      examples: [
        x('____ chocolate de forma natural.', 'Elaboran', 'Produzem chocolate de forma natural.'),
        x('____ una lista de compras.', 'Elaboró', 'Elaborou uma lista de compras.', 'pp'),
        x('Tardan un mes en ____ un huipil.', 'elaborar', 'Demoram um mês para fazer um huipil.', 'inf'),
      ],
    }),
    s('pegar', 'verb', {
      definition: 'unir con una sustancia; también, dar golpes',
      definitionPt: 'unir com uma substância; também, dar golpes',
      translationPt: 'colar; bater', english: 'to stick; to hit', topics: ['actions'],
      synonyms: { golpear: 'bater' },
      examples: [
        x('____ la foto en el cuaderno.', 'Pegué', 'Colei a foto no caderno.', 'pp'),
        x('No le ____ a tu hermano.', 'pegues', 'Não bata no seu irmão.', 's'),
        x('Me ____ la gripe.', 'pegó', 'Ele me passou a gripe.', 'pp'),
      ],
      note: 'Falso amigo: "pegar um copo" é coger (Espanha) ou agarrar/tomar (América).',
    }),
    s('imitar', 'verb', {
      definition: 'hacer lo mismo que otro',
      definitionPt: 'fazer o mesmo que outro',
      translationPt: 'imitar', english: 'to imitate', topics: ['actions'],
      synonyms: { copiar: 'copiar' },
      examples: [
        x('El loro ____ el teléfono.', 'imita', 'O papagaio imita o telefone.'),
        x('Las fábricas ____ los dibujos mayas.', 'imitan', 'As fábricas imitam os desenhos maias.'),
        x('____ mi risa y todos rieron.', 'Imitó', 'Imitou a minha risada e todos riram.', 'pp'),
      ],
    }),
    s('apretado', 'adjective', {
      definition: 'muy pegado al cuerpo o con poco espacio',
      definitionPt: 'muito colado ao corpo ou com pouco espaço',
      translationPt: 'apertado', english: 'tight', topics: ['descriptions'],
      antonym: ['suelto', 'solto'],
      examples: [
        x('Estos zapatos están ____.', 'apretados', 'Estes sapatos estão apertados.'),
        x('Vamos muy ____ en la lancha.', 'apretados', 'Vamos muito apertados na lancha.'),
        x('La falda me queda ____.', 'apretada', 'A saia fica apertada em mim.'),
      ],
    }),
    s('variado', 'adjective', {
      definition: 'con muchas cosas diferentes',
      definitionPt: 'com muitas coisas diferentes',
      translationPt: 'variado', english: 'varied', topics: ['descriptions'],
      examples: [
        x('La oferta es muy ____.', 'variada', 'A oferta é muito variada.'),
        x('Tienen un menú ____.', 'variado', 'Têm um cardápio variado.'),
        x('Hay telas de colores ____.', 'variados', 'Há tecidos de cores variadas.'),
      ],
    }),
    s('atractivo', 'adjective', {
      definition: 'que gusta y llama la atención',
      definitionPt: 'que agrada e chama a atenção',
      translationPt: 'atraente', english: 'attractive', topics: ['descriptions'],
      examples: [
        x('Es un hombre ____.', 'atractivo', 'É um homem atraente.'),
        x('El precio es muy ____.', 'atractivo', 'O preço é muito atraente.'),
        x('La idea es ____, pero cara.', 'atractiva', 'A ideia é atraente, mas cara.'),
      ],
    }),
    s('masculino', 'adjective', {
      definition: 'de hombre',
      definitionPt: 'de homem',
      translationPt: 'masculino', english: 'male, masculine', topics: ['people'],
      antonym: ['femenino', 'feminino'],
      examples: [
        x('Venden ropa ____ arriba.', 'masculina', 'Vendem roupa masculina em cima.'),
        x('"Mapa" es ____.', 'masculino', '"Mapa" é masculino.'),
        x('En Atitlán hay trajes ____ bordados.', 'masculinos', 'Em Atitlán há trajes masculinos bordados.'),
      ],
    }),
    s('femenino', 'adjective', {
      definition: 'de mujer',
      definitionPt: 'de mulher',
      translationPt: 'feminino', english: 'female, feminine', topics: ['people'],
      antonym: ['masculino', 'masculino'],
      examples: [
        x('El tejido es un arte ____ aquí.', 'femenino', 'A tecelagem é uma arte feminina aqui.'),
        x('Juega en la liga ____.', 'femenina', 'Joga na liga feminina.'),
        x('"Mano" es una palabra ____.', 'femenina', '"Mano" é uma palavra feminina.'),
      ],
    }),
    s('exclusivo', 'adjective', {
      definition: 'solo para unos pocos',
      definitionPt: 'só para alguns poucos',
      translationPt: 'exclusivo', english: 'exclusive', topics: ['descriptions'],
      examples: [
        x('Es un club ____.', 'exclusivo', 'É um clube exclusivo.'),
        x('Tiene una colección ____.', 'exclusiva', 'Tem uma coleção exclusiva.'),
        x('Son diseños ____ del pueblo.', 'exclusivos', 'São desenhos exclusivos do povoado.'),
      ],
    }),
    s('exclusivamente', 'adverb', {
      definition: 'solo',
      definitionPt: 'só',
      translationPt: 'exclusivamente', english: 'exclusively', topics: ['descriptions'],
      synonyms: { solamente: 'somente' },
      examples: [
        x('Trabajan ____ con algodón.', 'exclusivamente', 'Trabalham exclusivamente com algodão.'),
        x('Es ____ para socios.', 'exclusivamente', 'É exclusivamente para sócios.'),
        x('Vive ____ de su arte.', 'exclusivamente', 'Vive exclusivamente da sua arte.'),
      ],
    }),
    s('cheque', 'noun', {
      definition: 'papel con el que se ordena a un banco pagar',
      definitionPt: 'papel com o qual se manda um banco pagar',
      translationPt: 'cheque', english: 'check', gender: 'm', topics: ['money'],
      examples: [
        x('Ya nadie paga con ____.', 'cheque', 'Ninguém mais paga com cheque.'),
        x('Firmó el ____ sin mirar.', 'cheque', 'Assinou o cheque sem olhar.', 'pp'),
        x('Perdí dos ____ en la mudanza.', 'cheques', 'Perdi dois cheques na mudança.', 'pp'),
      ],
    }),
  ],
  ...lagoAtitlanTalk,
}
