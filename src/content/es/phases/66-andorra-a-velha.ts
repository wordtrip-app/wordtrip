import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { andorraAVelhaTalk } from '../phrases/b2-andorra-a-velha.ts'

// City 66: Andorra la Vella. The tax-free country: shopping, customs and skiing.

const s = spanishSense('B2')

export const phase66: Phase = {
  id: 'es:b2:16',
  number: 66,
  cefr: 'B2',
  city: 'Andorra-a-Velha',
  region: 'Andorra',
  arrival: 'Um país inteiro enfiado num vale de neve, com mais lojas que montanhas. Vem gente da França e da Espanha encher o porta-malas de perfume e chocolate. Na volta, o fiscal da fronteira faz perguntas.',
  senses: [
    s('esquí', 'noun', {
      definition: 'deporte de bajar por la nieve; también, cada tabla que se pone en los pies',
      definitionPt: 'esporte de descer pela neve; também, cada prancha que se põe nos pés',
      translationPt: 'esqui', english: 'skiing, ski', gender: 'm', topics: ['sports'],
      examples: [
        x('El ____ es caro, pero engancha.', 'esquí', 'O esqui é caro, mas vicia.'),
        x('Alquilé unas botas de ____.', 'esquí', 'Aluguei umas botas de esqui.', 'pp'),
        x('Hay una pista de ____ en el centro.', 'esquí', 'Há uma pista de esqui no centro.'),
      ],
    }),
    s('esquiar', 'verb', {
      definition: 'bajar por la nieve con tablas en los pies',
      definitionPt: 'descer pela neve com pranchas nos pés',
      translationPt: 'esquiar', english: 'to ski', topics: ['sports'],
      examples: [
        x('Aprendí a ____ cayéndome.', 'esquiar', 'Aprendi a esquiar caindo.', 'inf'),
        x('____ hasta que cierra la pista.', 'Esquían', 'Esquiam até a pista fechar.'),
        x('____ tres días sin parar.', 'Esquiamos', 'Esquiamos três dias sem parar.', 'pp'),
      ],
    }),
    s('casco', 'noun', {
      definition: 'protección dura para la cabeza',
      definitionPt: 'proteção dura para a cabeça',
      translationPt: 'capacete', english: 'helmet', gender: 'm', topics: ['sports', 'descriptions'],
      examples: [
        x('Ponte el ____ antes de bajar.', 'casco', 'Ponha o capacete antes de descer.', 'i'),
        x('El ____ le salvó la vida.', 'casco', 'O capacete lhe salvou a vida.', 'pp'),
        x('Alquilan ____ y botas.', 'cascos', 'Alugam capacetes e botas.'),
      ],
    }),
    s('bufanda', 'noun', {
      definition: 'tela larga de lana para el cuello',
      definitionPt: 'tecido comprido de lã para o pescoço',
      translationPt: 'cachecol', english: 'scarf', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Ponte la ____, que nieva.', 'bufanda', 'Ponha o cachecol, que está nevando.', 'i'),
        x('Mi abuela teje ____.', 'bufandas', 'Minha avó tricota cachecóis.'),
        x('Perdí la ____ en el teleférico.', 'bufanda', 'Perdi o cachecol no teleférico.', 'pp'),
      ],
    }),
    s('contrabando', 'noun', {
      definition: 'comercio ilegal entre países sin pagar impuestos',
      definitionPt: 'comércio ilegal entre países sem pagar impostos',
      translationPt: 'contrabando', english: 'smuggling', gender: 'm', topics: ['money', 'actions'],
      examples: [
        x('El ____ de tabaco enriqueció al pueblo.', 'contrabando', 'O contrabando de tabaco enriqueceu o vilarejo.', 'pp'),
        x('Vivían del ____.', 'contrabando', 'Viviam do contrabando.', 'im'),
        x('Encontraron relojes de ____.', 'contrabando', 'Encontraram relógios de contrabando.', 'pp'),
      ],
    }),
    s('rebaja', 'noun', {
      definition: 'descuento en el precio; en plural, época de descuentos',
      definitionPt: 'desconto no preço; no plural, época de liquidações',
      translationPt: 'desconto; liquidação', english: 'discount; sales', gender: 'f', topics: ['money'],
      synonyms: { descuento: 'desconto' },
      examples: [
        x('Las ____ empiezan en enero.', 'rebajas', 'As liquidações começam em janeiro.'),
        x('¿Me hace una ____?', 'rebaja', 'O senhor me faz um desconto?'),
        x('Lo compré en las ____.', 'rebajas', 'Comprei na liquidação.', 'pp'),
      ],
    }),
    s('comprador', 'noun', {
      definition: 'persona que adquiere algo pagando',
      definitionPt: 'pessoa que adquire algo pagando',
      translationPt: 'comprador', english: 'buyer', gender: 'm', topics: ['people', 'money'],
      antonym: ['vendedor', 'vendedor'],
      examples: [
        x('El ____ pidió un descuento.', 'comprador', 'O comprador pediu um desconto.', 'pp'),
        x('No encuentra ____ para la moto.', 'comprador', 'Não acha comprador para a moto.'),
        x('Los ____ llegan en autobús.', 'compradores', 'Os compradores chegam de ônibus.'),
      ],
    }),
    s('consumidor', 'noun', {
      definition: 'persona que usa productos o servicios',
      definitionPt: 'pessoa que usa produtos ou serviços',
      translationPt: 'consumidor', english: 'consumer', gender: 'm', topics: ['people', 'money'],
      examples: [
        x('El ____ tiene derechos.', 'consumidor', 'O consumidor tem direitos.'),
        x('La ley protege a los ____.', 'consumidores', 'A lei protege os consumidores.'),
        x('Es un gran ____ de chocolate.', 'consumidor', 'É um grande consumidor de chocolate.'),
      ],
    }),
    s('devolución', 'noun', {
      definition: 'acción de llevar de vuelta algo comprado y recuperar el dinero',
      definitionPt: 'ação de levar de volta algo comprado e recuperar o dinheiro',
      translationPt: 'devolução, reembolso', english: 'return, refund', gender: 'f', topics: ['money'],
      examples: [
        x('No aceptan ____.', 'devoluciones', 'Não aceitam devoluções.'),
        x('Pedí la ____ del dinero.', 'devolución', 'Pedi o reembolso do dinheiro.', 'pp'),
        x('La ____ tarda una semana.', 'devolución', 'A devolução leva uma semana.'),
      ],
    }),
    s('garantía', 'noun', {
      definition: 'promesa de reparar o cambiar algo si falla',
      definitionPt: 'promessa de consertar ou trocar algo se falhar',
      translationPt: 'garantia', english: 'guarantee, warranty', gender: 'f', topics: ['money'],
      examples: [
        x('Tiene tres años de ____.', 'garantía', 'Tem três anos de garantia.'),
        x('Perdí el papel de la ____.', 'garantía', 'Perdi o papel da garantia.', 'pp'),
        x('No hay ____ de que nieve.', 'garantías', 'Não há garantias de que vai nevar.'),
      ],
    }),
    s('licor', 'noun', {
      definition: 'bebida dulce con mucho alcohol',
      definitionPt: 'bebida doce com muito álcool',
      translationPt: 'licor', english: 'liqueur', gender: 'm', topics: ['food'],
      examples: [
        x('El ____ de hierbas calienta el cuerpo.', 'licor', 'O licor de ervas esquenta o corpo.'),
        x('Compró seis botellas de ____.', 'licor', 'Comprou seis garrafas de licor.', 'pp'),
        x('Aquí los ____ cuestan la mitad.', 'licores', 'Aqui os licores custam a metade.'),
      ],
    }),
    s('tarifa', 'noun', {
      definition: 'precio fijo de un servicio',
      definitionPt: 'preço fixo de um serviço',
      translationPt: 'tarifa', english: 'rate, fare', gender: 'f', topics: ['money'],
      synonyms: { precio: 'preço' },
      examples: [
        x('La ____ sube el fin de semana.', 'tarifa', 'A tarifa sobe no fim de semana.'),
        x('Hay ____ para grupos.', 'tarifas', 'Há tarifas para grupos.'),
        x('Pregunte la ____ antes de subir al taxi.', 'tarifa', 'Pergunte a tarifa antes de entrar no táxi.', 'i'),
      ],
    }),
    s('tasa', 'noun', {
      definition: 'dinero que se paga por un servicio público; también, porcentaje',
      definitionPt: 'dinheiro que se paga por um serviço público; também, porcentagem',
      translationPt: 'taxa', english: 'fee, rate', gender: 'f', topics: ['money'],
      examples: [
        x('Pagamos una ____ de basura.', 'tasa', 'Pagamos uma taxa de lixo.'),
        x('La ____ de paro es muy baja.', 'tasa', 'A taxa de desemprego é muito baixa.'),
        x('Subieron las ____ del aeropuerto.', 'tasas', 'Subiram as taxas do aeroporto.', 'pp'),
      ],
    }),
    s('divisa', 'noun', {
      definition: 'moneda de otro país',
      definitionPt: 'moeda de outro país',
      translationPt: 'moeda estrangeira', english: 'foreign currency', gender: 'f', topics: ['money'],
      examples: [
        x('Cambié las ____ en el banco.', 'divisas', 'Troquei as moedas estrangeiras no banco.', 'pp'),
        x('El turismo trae ____.', 'divisas', 'O turismo traz moeda estrangeira.'),
        x('El euro es la ____ más usada aquí.', 'divisa', 'O euro é a moeda mais usada aqui.'),
      ],
    }),
    s('frenar', 'verb', {
      definition: 'hacer que algo vaya más lento o se pare',
      definitionPt: 'fazer com que algo vá mais devagar ou pare',
      translationPt: 'frear', english: 'to brake', topics: ['transport', 'actions'],
      antonym: ['acelerar', 'acelerar'],
      examples: [
        x('¡____, que hay hielo!', 'Frena', 'Freie, que tem gelo!', 'i'),
        x('No supo ____ y chocó con un árbol.', 'frenar', 'Não soube frear e bateu numa árvore.', 'inf'),
        x('La crisis ____ las ventas.', 'frenó', 'A crise freou as vendas.', 'pp'),
      ],
    }),
    s('freno', 'noun', {
      definition: 'pieza que detiene un vehículo',
      definitionPt: 'peça que para um veículo',
      translationPt: 'freio', english: 'brake', gender: 'm', topics: ['transport'],
      examples: [
        x('Revisa los ____ antes de subir.', 'frenos', 'Confira os freios antes de subir.', 'i'),
        x('Pisó el ____ demasiado tarde.', 'freno', 'Pisou no freio tarde demais.', 'pp'),
        x('Hay que poner ____ a los gastos.', 'freno', 'É preciso pôr freio nos gastos.'),
      ],
    }),
    s('acelerar', 'verb', {
      definition: 'ir más rápido',
      definitionPt: 'ir mais rápido',
      translationPt: 'acelerar', english: 'to speed up', topics: ['transport', 'actions'],
      antonym: ['frenar', 'frear'],
      examples: [
        x('No ____ en la curva.', 'aceleres', 'Não acelere na curva.', 's'),
        x('____ al ver la policía.', 'Aceleró', 'Acelerou ao ver a polícia.', 'pp'),
        x('Quieren ____ las obras.', 'acelerar', 'Querem acelerar as obras.', 'inf'),
      ],
    }),
    s('fiscal', 'adjective', {
      definition: 'de los impuestos',
      definitionPt: 'dos impostos',
      translationPt: 'fiscal', english: 'tax', topics: ['money', 'work'],
      examples: [
        x('Andorra tiene ventajas ____.', 'fiscales', 'Andorra tem vantagens fiscais.'),
        x('Cambió su residencia ____.', 'fiscal', 'Mudou a sua residência fiscal.', 'pp'),
        x('El año ____ termina en diciembre.', 'fiscal', 'O ano fiscal termina em dezembro.'),
      ],
      note: 'Como substantivo, el fiscal é o promotor de justiça, não o fiscal da alfândega (inspector, aduanero).',
    }),
    s('evadir', 'verb', {
      definition: 'no pagar algo obligatorio de forma ilegal; también, escapar de algo',
      definitionPt: 'não pagar algo obrigatório de forma ilegal; também, escapar de algo',
      translationPt: 'sonegar; escapar', english: 'to evade', topics: ['actions', 'money'],
      examples: [
        x('____ impuestos durante años.', 'Evadió', 'Sonegou impostos durante anos.', 'pp'),
        x('No ____ la pregunta.', 'evadas', 'Não fuja da pergunta.', 's'),
        x('Intentó ____ el control.', 'evadir', 'Tentou fugir da fiscalização.', 'inf'),
      ],
    }),
    s('congelado', 'adjective', {
      definition: 'que está bajo cero, hecho hielo',
      definitionPt: 'que está abaixo de zero, virou gelo',
      translationPt: 'congelado', english: 'frozen', topics: ['food', 'nature'],
      examples: [
        x('El lago está ____.', 'congelado', 'O lago está congelado.'),
        x('Tengo los pies ____.', 'congelados', 'Estou com os pés congelados.'),
        x('Cenamos pizza ____.', 'congelada', 'Jantamos pizza congelada.', 'pp'),
      ],
    }),
    s('legalmente', 'adverb', {
      definition: 'según la ley',
      definitionPt: 'segundo a lei',
      translationPt: 'legalmente', english: 'legally', topics: ['work'],
      antonym: ['ilegalmente', 'ilegalmente'],
      examples: [
        x('____, puedes llevar dos cartones.', 'Legalmente', 'Legalmente, você pode levar dois pacotes.'),
        x('Se separaron ____ en mayo.', 'legalmente', 'Separaram-se legalmente em maio.', 'pp'),
        x('Trabaja ____ desde hace un año.', 'legalmente', 'Trabalha legalmente há um ano.'),
      ],
    }),
    s('ilegal', 'adjective', {
      definition: 'que la ley prohíbe',
      definitionPt: 'que a lei proíbe',
      translationPt: 'ilegal', english: 'illegal', topics: ['work'],
      antonym: ['legal', 'legal'],
      examples: [
        x('Es ____ pasar tanto tabaco.', 'ilegal', 'É ilegal passar tanto tabaco.'),
        x('Cerraron una fábrica ____.', 'ilegal', 'Fecharam uma fábrica ilegal.', 'pp'),
        x('Venden copias ____.', 'ilegales', 'Vendem cópias ilegais.'),
      ],
    }),
    s('ilegalmente', 'adverb', {
      definition: 'sin respetar las leyes',
      definitionPt: 'sem respeitar as leis',
      translationPt: 'ilegalmente', english: 'illegally', topics: ['work'],
      antonym: ['legalmente', 'legalmente'],
      examples: [
        x('Cruzaron la frontera ____.', 'ilegalmente', 'Cruzaram a fronteira ilegalmente.', 'pp'),
        x('Aparcó ____ y le pusieron una multa.', 'ilegalmente', 'Estacionou ilegalmente e levou uma multa.', 'pp'),
        x('Vendían alcohol ____.', 'ilegalmente', 'Vendiam álcool ilegalmente.', 'im'),
      ],
    }),
    s('dólar', 'noun', {
      definition: 'moneda de Estados Unidos y otros países',
      definitionPt: 'moeda dos Estados Unidos e de outros países',
      translationPt: 'dólar', english: 'dollar', gender: 'm', topics: ['money'],
      examples: [
        x('El ____ subió esta semana.', 'dólar', 'O dólar subiu esta semana.', 'pp'),
        x('¿Aceptan ____?', 'dólares', 'Aceitam dólares?'),
        x('Encontré un ____ en el bolsillo.', 'dólar', 'Achei um dólar no bolso.', 'pp'),
      ],
    }),
    s('caravana', 'noun', {
      definition: 'fila larga de vehículos; también, casa con ruedas tirada por un coche',
      definitionPt: 'fila longa de veículos; também, casa com rodas puxada por um carro',
      translationPt: 'engarrafamento; trailer', english: 'traffic jam; caravan', gender: 'f', topics: ['transport'],
      examples: [
        x('Hay ____ hasta la frontera.', 'caravana', 'Há fila de carros até a fronteira.'),
        x('Pasan el verano en una ____.', 'caravana', 'Passam o verão num trailer.'),
        x('Una ____ de camellos cruzaba el desierto.', 'caravana', 'Uma caravana de camelos atravessava o deserto.', 'im'),
      ],
    }),
    s('bolso', 'noun', {
      definition: 'objeto con asas para llevar cosas; suele ser de mujer (España)',
      definitionPt: 'objeto com alças para levar coisas; costuma ser de mulher (Espanha)',
      translationPt: 'bolsa', english: 'handbag', gender: 'm', topics: ['descriptions', 'money'],
      examples: [
        x('Lleva todo en el ____.', 'bolso', 'Leva tudo na bolsa.'),
        x('Le robaron el ____ en el tren.', 'bolso', 'Roubaram a bolsa dela no trem.', 'pp'),
        x('Venden ____ de marca a mitad de precio.', 'bolsos', 'Vendem bolsas de marca pela metade do preço.'),
      ],
      note: 'Falso amigo: o bolso da calça é el bolsillo. No México, bolsa.',
    }),
    s('billetera', 'noun', {
      definition: 'objeto para guardar los billetes y las tarjetas',
      definitionPt: 'objeto para guardar as notas e os cartões',
      translationPt: 'carteira', english: 'wallet', gender: 'f', topics: ['money', 'descriptions'],
      synonyms: { cartera: 'carteira' },
      examples: [
        x('Abrió la ____ y estaba vacía.', 'billetera', 'Abriu a carteira e estava vazia.', 'pp'),
        x('Olvidé la ____ en casa.', 'billetera', 'Esqueci a carteira em casa.', 'pp'),
        x('Las ____ de cuero duran años.', 'billeteras', 'As carteiras de couro duram anos.'),
      ],
    }),
    s('centavo', 'noun', {
      definition: 'parte pequeña de un peso o dólar; hay cien en cada uno',
      definitionPt: 'parte pequena de um peso ou dólar; há cem em cada um',
      translationPt: 'centavo', english: 'cent', gender: 'm', topics: ['money'],
      examples: [
        x('No me queda ni un ____.', 'centavo', 'Não me sobrou nem um centavo.'),
        x('Cuesta noventa ____.', 'centavos', 'Custa noventa centavos.'),
        x('Contó cada ____ dos veces.', 'centavo', 'Contou cada centavo duas vezes.', 'pp'),
      ],
      note: 'No euro, a fração é el céntimo.',
    }),
    s('prenda', 'noun', {
      definition: 'cada pieza de ropa',
      definitionPt: 'cada peça de roupa',
      translationPt: 'peça de roupa', english: 'garment', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Solo dos ____ por persona en el probador.', 'prendas', 'Só duas peças por pessoa no provador.'),
        x('Es una ____ de lana.', 'prenda', 'É uma peça de lã.'),
        x('Lava las ____ a mano.', 'prendas', 'Lave as peças à mão.', 'i'),
      ],
    }),
    s('zapatilla', 'noun', {
      definition: 'calzado cómodo para deporte o para casa',
      definitionPt: 'calçado confortável para esporte ou para casa',
      translationPt: 'tênis; chinelo', english: 'sneaker; slipper', gender: 'f', topics: ['descriptions', 'sports'],
      examples: [
        x('Se compró unas ____ de correr.', 'zapatillas', 'Comprou um tênis de corrida.', 'pp'),
        x('Una ____ apareció en la nieve.', 'zapatilla', 'Um tênis apareceu na neve.', 'pp'),
        x('Anda en ____ por casa.', 'zapatillas', 'Anda de chinelo em casa.'),
      ],
    }),
    s('billón', 'noun', {
      definition: 'un millón de millones',
      definitionPt: 'um milhão de milhões',
      translationPt: 'trilhão', english: 'trillion', gender: 'm', topics: ['money', 'descriptions'],
      examples: [
        x('La deuda supera el ____ de euros.', 'billón', 'A dívida passa de um trilhão de euros.'),
        x('Un ____ tiene doce ceros.', 'billón', 'Um trilhão tem doze zeros.'),
        x('Hablan de ____ como si nada.', 'billones', 'Falam de trilhões como se não fosse nada.'),
      ],
      note: 'Falso amigo: o nosso bilhão é mil millones; un billón é um trilhão.',
    }),
    s('rebajar', 'verb', {
      definition: 'bajar el precio de algo',
      definitionPt: 'baixar o preço de algo',
      translationPt: 'dar desconto, baixar', english: 'to reduce, to mark down', topics: ['money'],
      synonyms: { bajar: 'baixar' }, antonym: ['subir', 'subir'],
      examples: [
        x('Me ____ diez euros.', 'rebajó', 'Ele me deu dez euros de desconto.', 'pp'),
        x('____ los abrigos en febrero.', 'Rebajan', 'Baixam o preço dos casacos em fevereiro.'),
        x('¿No puede ____ un poco más?', 'rebajar', 'Não pode dar mais um descontinho?', 'inf'),
      ],
    }),
    s('joyería', 'noun', {
      definition: 'tienda de anillos, collares y relojes',
      definitionPt: 'loja de anéis, colares e relógios',
      translationPt: 'joalheria', english: 'jewelry store', gender: 'f', topics: ['places', 'money'],
      examples: [
        x('La ____ está vigilada día y noche.', 'joyería', 'A joalheria é vigiada dia e noite.'),
        x('Compró el anillo en una ____ pequeña.', 'joyería', 'Comprou o anel numa joalheria pequena.', 'pp'),
        x('Hay veinte ____ en la avenida.', 'joyerías', 'Há vinte joalherias na avenida.'),
      ],
    }),
    s('monitor', 'noun', {
      definition: 'pantalla; también, persona que enseña un deporte',
      definitionPt: 'tela; também, pessoa que ensina um esporte',
      translationPt: 'monitor; instrutor', english: 'monitor; instructor', gender: 'm', topics: ['work', 'sports'],
      examples: [
        x('El ____ de esquí habla cinco idiomas.', 'monitor', 'O instrutor de esqui fala cinco idiomas.'),
        x('Se rompió el ____ del ordenador.', 'monitor', 'O monitor do computador quebrou.', 'pp'),
        x('Los ____ visten de rojo.', 'monitores', 'Os instrutores se vestem de vermelho.'),
      ],
    }),
    s('aparcar', 'verb', {
      definition: 'dejar el coche en un lugar (España)',
      definitionPt: 'deixar o carro num lugar (Espanha)',
      translationPt: 'estacionar', english: 'to park', topics: ['transport'],
      synonyms: { estacionar: 'estacionar' },
      examples: [
        x('No se puede ____ aquí.', 'aparcar', 'Não se pode estacionar aqui.', 'inf'),
        x('____ a un kilómetro de la tienda.', 'Aparqué', 'Estacionei a um quilômetro da loja.', 'pp'),
        x('____ cerca del ascensor.', 'Aparca', 'Estacione perto do elevador.', 'i'),
      ],
    }),
    s('aparcamiento', 'noun', {
      definition: 'lugar para dejar el coche (España)',
      definitionPt: 'lugar para deixar o carro (Espanha)',
      translationPt: 'estacionamento', english: 'parking lot', gender: 'm', topics: ['transport', 'places'],
      examples: [
        x('El ____ está completo.', 'aparcamiento', 'O estacionamento está lotado.'),
        x('Se perdió en el ____.', 'aparcamiento', 'Perdeu-se no estacionamento.', 'pp'),
        x('Hay tres ____ junto a la pista.', 'aparcamientos', 'Há três estacionamentos ao lado da pista.'),
      ],
    }),
    s('chaleco', 'noun', {
      definition: 'prenda sin mangas',
      definitionPt: 'roupa sem mangas',
      translationPt: 'colete', english: 'vest', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Lleva un ____ de lana.', 'chaleco', 'Usa um colete de lã.'),
        x('El ____ amarillo va en el coche.', 'chaleco', 'O colete amarelo fica no carro.'),
        x('Venden ____ reflectantes.', 'chalecos', 'Vendem coletes refletivos.'),
      ],
    }),
    s('ladera', 'noun', {
      definition: 'lado inclinado de una montaña',
      definitionPt: 'lado inclinado de uma montanha',
      translationPt: 'encosta', english: 'hillside', gender: 'f', topics: ['nature'],
      examples: [
        x('Bajaron por la ____ sur.', 'ladera', 'Desceram pela encosta sul.', 'pp'),
        x('Hay cabras en la ____.', 'ladera', 'Há cabras na encosta.'),
        x('Las ____ están blancas en enero.', 'laderas', 'As encostas ficam brancas em janeiro.'),
      ],
    }),
    s('patinar', 'verb', {
      definition: 'moverse sobre hielo o ruedas; también, resbalar',
      definitionPt: 'mover-se sobre gelo ou rodas; também, escorregar',
      translationPt: 'patinar; derrapar', english: 'to skate; to skid', topics: ['sports', 'actions'],
      examples: [
        x('____ en la plaza helada.', 'Patinamos', 'Patinamos na praça congelada.', 'pp'),
        x('El coche ____ en la nieve.', 'patinó', 'O carro derrapou na neve.', 'pp'),
        x('Mi hija quiere ____.', 'patinar', 'Minha filha quer patinar.', 'inf'),
      ],
    }),
    s('propaganda', 'noun', {
      definition: 'publicidad; también, mensajes para defender una idea política',
      definitionPt: 'publicidade; também, mensagens para defender uma ideia política',
      translationPt: 'propaganda', english: 'advertising, propaganda', gender: 'f', topics: ['communication', 'money'],
      synonyms: { publicidad: 'publicidade' },
      examples: [
        x('Tengo el buzón lleno de ____.', 'propaganda', 'Estou com a caixa de correio cheia de propaganda.'),
        x('Es pura ____ del gobierno.', 'propaganda', 'É pura propaganda do governo.'),
        x('Reparten ____ en la calle.', 'propaganda', 'Distribuem propaganda na rua.'),
      ],
    }),
    s('tacaño', 'adjective', {
      definition: 'que no quiere gastar ni compartir su dinero',
      definitionPt: 'que não quer gastar nem dividir o seu dinheiro',
      translationPt: 'pão-duro, mesquinho', english: 'stingy', topics: ['people', 'money'],
      antonym: ['generoso', 'generoso'],
      examples: [
        x('Mi jefe es tan ____ que apaga la calefacción.', 'tacaño', 'Meu chefe é tão pão-duro que desliga o aquecimento.'),
        x('No seas ____, invita tú.', 'tacaña', 'Não seja pão-dura, pague você.', 's'),
        x('Los ricos a veces son ____.', 'tacaños', 'Os ricos às vezes são mesquinhos.'),
      ],
    }),
    s('contrabandista', 'noun', {
      definition: 'persona que pasa productos por la frontera a escondidas',
      definitionPt: 'pessoa que passa produtos pela fronteira escondido',
      translationPt: 'contrabandista', english: 'smuggler', gender: 'm', topics: ['people', 'money'],
      examples: [
        x('Los ____ cruzaban de noche.', 'contrabandistas', 'Os contrabandistas atravessavam à noite.', 'im'),
        x('Mi bisabuelo fue ____.', 'contrabandista', 'Meu bisavô foi contrabandista.', 'pp'),
        x('Un ____ conocía cada piedra.', 'contrabandista', 'Um contrabandista conhecia cada pedra.', 'im'),
      ],
    }),
    s('evasión', 'noun', {
      definition: 'acción de no pagar algo obligatorio; también, huida',
      definitionPt: 'ação de não pagar algo obrigatório; também, fuga',
      translationPt: 'evasão, sonegação', english: 'evasion, escape', gender: 'f', topics: ['actions', 'money'],
      examples: [
        x('Lo acusan de ____ de impuestos.', 'evasión', 'Acusam-no de sonegação de impostos.'),
        x('La novela es mi ____.', 'evasión', 'O romance é o meu escape.'),
        x('La ____ ocurrió de madrugada.', 'evasión', 'A fuga aconteceu de madrugada.', 'pp'),
      ],
    }),
    s('aceleración', 'noun', {
      definition: 'aumento de la velocidad',
      definitionPt: 'aumento da velocidade',
      translationPt: 'aceleração', english: 'acceleration', gender: 'f', topics: ['transport', 'descriptions'],
      antonym: ['frenada', 'freada'],
      examples: [
        x('La ____ te pega al asiento.', 'aceleración', 'A aceleração te cola no assento.'),
        x('El motor pierde ____ en la montaña.', 'aceleración', 'O motor perde aceleração na montanha.'),
        x('Notaron una ____ del pulso.', 'aceleración', 'Notaram uma aceleração do pulso.', 'pp'),
      ],
    }),
    s('avalancha', 'noun', {
      definition: 'gran cantidad de nieve que cae por la montaña',
      definitionPt: 'grande quantidade de neve que cai pela montanha',
      translationPt: 'avalanche', english: 'avalanche', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ cerró la carretera.', 'avalancha', 'A avalanche fechou a estrada.', 'pp'),
        x('Hay riesgo de ____.', 'avalancha', 'Há risco de avalanche.'),
        x('Recibieron una ____ de pedidos.', 'avalancha', 'Receberam uma avalanche de pedidos.', 'pp'),
      ],
    }),
    s('ganga', 'noun', {
      definition: 'cosa buena a un precio muy bajo',
      definitionPt: 'coisa boa por um preço muito baixo',
      translationPt: 'pechincha', english: 'bargain', gender: 'f', topics: ['money'],
      examples: [
        x('¡Dos por uno! ¡Es una ____!', 'ganga', 'Leve dois, pague um! É uma pechincha!'),
        x('Busca ____ en internet.', 'gangas', 'Procura pechinchas na internet.'),
        x('Esa ____ me salió cara.', 'ganga', 'Essa pechincha me saiu cara.', 'pp'),
      ],
    }),
    s('presumido', 'adjective', {
      definition: 'que se cree muy guapo o muy bueno',
      definitionPt: 'que se acha muito bonito ou muito bom',
      translationPt: 'convencido, vaidoso', english: 'vain, conceited', topics: ['people'],
      synonyms: { vanidoso: 'vaidoso' }, antonym: ['modesto', 'modesto'],
      examples: [
        x('Es ____: esquía sin gorro.', 'presumido', 'É vaidoso: esquia sem gorro.'),
        x('¡Qué ____! Se mira en cada tienda.', 'presumida', 'Que convencida! Ela se olha em cada vitrine.'),
        x('Los más ____ se caen primero.', 'presumidos', 'Os mais convencidos caem primeiro.'),
      ],
    }),
    s('resbaladizo', 'adjective', {
      definition: 'donde es fácil patinar y caerse',
      definitionPt: 'onde é fácil escorregar e cair',
      translationPt: 'escorregadio', english: 'slippery', topics: ['descriptions'],
      examples: [
        x('El suelo está ____.', 'resbaladizo', 'O chão está escorregadio.'),
        x('La carretera es ____ con hielo.', 'resbaladiza', 'A estrada é escorregadia com gelo.'),
        x('Cuidado con los escalones ____.', 'resbaladizos', 'Cuidado com os degraus escorregadios.'),
      ],
    }),
    s('apuro', 'noun', {
      definition: 'situación difícil; también, prisa (América) o vergüenza (España)',
      definitionPt: 'situação difícil; também, pressa (América) ou vergonha (Espanha)',
      translationPt: 'apuro, aperto', english: 'tight spot, embarrassment', gender: 'm', topics: ['feelings'],
      examples: [
        x('Me sacó de un ____.', 'apuro', 'Ele me tirou de um apuro.', 'pp'),
        x('Me da ____ pedirlo.', 'apuro', 'Tenho vergonha de pedir.'),
        x('Pasaron ____ para llegar.', 'apuros', 'Passaram apuros para chegar.', 'pp'),
      ],
    }),
    s('calcetín', 'noun', {
      definition: 'prenda para el pie, dentro del zapato',
      definitionPt: 'roupa para o pé, dentro do sapato',
      translationPt: 'meia', english: 'sock', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Llevo dos pares de ____.', 'calcetines', 'Estou com dois pares de meias.'),
        x('Me falta un ____.', 'calcetín', 'Falta uma meia minha.'),
        x('Este ____ tiene un agujero.', 'calcetín', 'Esta meia tem um furo.'),
      ],
    }),
  ],
  ...andorraAVelhaTalk,
}
