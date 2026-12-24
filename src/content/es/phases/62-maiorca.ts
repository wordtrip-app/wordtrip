import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { maiorcaTalk } from '../phrases/b2-maiorca.ts'

// City 62: Mallorca. A house by the sea: rent, mortgage and economy.

const s = spanishSense('B2')

export const phase62: Phase = {
  id: 'es:b2:12',
  number: 62,
  cefr: 'B2',
  city: 'Maiorca',
  region: 'Espanha',
  arrival: 'Casas de pedra com janelas verdes, amendoeiras em flor e placas de "vende-se" em alemão. Os preços subiram tanto que os próprios moradores não conseguem pagar. Hoje o assunto é casa, dinheiro e papelada.',
  senses: [
    s('inquilino', 'noun', {
      definition: 'persona que paga por vivir en la casa de otro',
      definitionPt: 'pessoa que paga para morar na casa de outro',
      translationPt: 'inquilino', english: 'tenant', gender: 'm', topics: ['people', 'home'],
      antonym: ['propietario', 'proprietário'],
      examples: [
        x('El ____ paga el día uno.', 'inquilino', 'O inquilino paga no dia primeiro.'),
        x('Buscan ____ sin mascotas.', 'inquilinos', 'Procuram inquilinos sem bichos.'),
        x('Mi ____ toca el tambor.', 'inquilino', 'Meu inquilino toca tambor.'),
      ],
    }),
    s('hipoteca', 'noun', {
      definition: 'dinero que presta el banco para comprar una casa',
      definitionPt: 'dinheiro que o banco empresta para comprar uma casa',
      translationPt: 'financiamento, hipoteca', english: 'mortgage', gender: 'f', topics: ['money', 'home'],
      examples: [
        x('Pagan la ____ desde hace veinte años.', 'hipoteca', 'Pagam o financiamento há vinte anos.'),
        x('El banco me negó la ____.', 'hipoteca', 'O banco me negou o financiamento.', 'pp'),
        x('Las ____ subieron otra vez.', 'hipotecas', 'Os financiamentos subiram de novo.', 'pp'),
      ],
    }),
    s('casero', 'noun', {
      definition: 'dueño de una casa que la alquila',
      definitionPt: 'dono de uma casa que a aluga',
      translationPt: 'senhorio, dono do imóvel', english: 'landlord', gender: 'm', topics: ['people', 'home'],
      synonyms: { propietario: 'proprietário' }, antonym: ['inquilino', 'inquilino'],
      examples: [
        x('El ____ no arregla la caldera.', 'casero', 'O dono do imóvel não conserta o aquecedor.'),
        x('Llamé al ____ por la gotera.', 'casero', 'Liguei para o dono do imóvel por causa da goteira.', 'pp'),
        x('Hay ____ honrados, te lo juro.', 'caseros', 'Há proprietários honestos, eu juro.'),
      ],
      note: 'Como adjetivo, casero quer dizer caseiro: pan casero.',
    }),
    s('desalojar', 'verb', {
      definition: 'obligar a alguien a salir de un lugar',
      definitionPt: 'obrigar alguém a sair de um lugar',
      translationPt: 'desalojar, despejar', english: 'to evict, to evacuate', topics: ['actions', 'home'],
      examples: [
        x('Quieren ____ a una familia.', 'desalojar', 'Querem despejar uma família.', 'inf'),
        x('____ el edificio por una fuga de gas.', 'Desalojaron', 'Esvaziaram o prédio por um vazamento de gás.', 'pp'),
        x('La policía ____ el parque cada noche.', 'desaloja', 'A polícia esvazia o parque toda noite.'),
      ],
    }),
    s('subida', 'noun', {
      definition: 'aumento de algo; también, camino hacia arriba',
      definitionPt: 'aumento de algo; também, caminho para cima',
      translationPt: 'subida, alta', english: 'rise; climb', gender: 'f', topics: ['money', 'actions'],
      synonyms: { aumento: 'aumento' }, antonym: ['bajada', 'descida'],
      examples: [
        x('La ____ del alquiler fue brutal.', 'subida', 'A alta do aluguel foi brutal.', 'pp'),
        x('La ____ al castillo cansa.', 'subida', 'A subida até o castelo cansa.'),
        x('Anuncian más ____ de precios.', 'subidas', 'Anunciam mais altas de preços.'),
      ],
    }),
    s('ahorro', 'noun', {
      definition: 'dinero que se guarda; también, acción de gastar menos',
      definitionPt: 'dinheiro que se guarda; também, ação de gastar menos',
      translationPt: 'economia, poupança', english: 'savings', gender: 'm', topics: ['money'],
      antonym: ['gasto', 'gasto'],
      examples: [
        x('Todos mis ____ están en esta casa.', 'ahorros', 'Todas as minhas economias estão nesta casa.'),
        x('Es un buen ____ de energía.', 'ahorro', 'É uma boa economia de energia.'),
        x('Abrió una cuenta de ____.', 'ahorro', 'Abriu uma conta poupança.', 'pp'),
      ],
    }),
    s('propiedad', 'noun', {
      definition: 'casa, tierra o cosa que pertenece a alguien; también, característica',
      definitionPt: 'casa, terra ou coisa que pertence a alguém; também, característica',
      translationPt: 'propriedade', english: 'property', gender: 'f', topics: ['home', 'money'],
      examples: [
        x('Esto es ____ privada.', 'propiedad', 'Isto é propriedade particular.'),
        x('Heredó tres ____ en la costa.', 'propiedades', 'Herdou três propriedades no litoral.', 'pp'),
        x('Una ____ del agua es que se dilata.', 'propiedad', 'Uma propriedade da água é que ela se dilata.'),
      ],
    }),
    s('parcela', 'noun', {
      definition: 'trozo de tierra con límites para construir o cultivar',
      definitionPt: 'pedaço de terra com limites para construir ou plantar',
      translationPt: 'lote, terreno', english: 'plot of land', gender: 'f', topics: ['places', 'home'],
      synonyms: { terreno: 'terreno' },
      examples: [
        x('Compraron una ____ junto al bosque.', 'parcela', 'Compraram um lote ao lado da floresta.', 'pp'),
        x('La ____ mide mil metros.', 'parcela', 'O lote mede mil metros.'),
        x('Vendió sus ____ a un hotel.', 'parcelas', 'Vendeu os seus terrenos a um hotel.', 'pp'),
      ],
      note: 'Falso amigo: a parcela de um pagamento é la cuota ou el plazo.',
    }),
    s('urbanización', 'noun', {
      definition: 'conjunto de casas nuevas, a veces con piscina común',
      definitionPt: 'conjunto de casas novas, às vezes com piscina comum',
      translationPt: 'condomínio, loteamento', english: 'housing development', gender: 'f', topics: ['places', 'home'],
      examples: [
        x('Viven en una ____ con piscina.', 'urbanización', 'Moram num condomínio com piscina.'),
        x('Las ____ taparon la vista al mar.', 'urbanizaciones', 'Os condomínios taparam a vista para o mar.', 'pp'),
        x('La ____ del valle generó protestas.', 'urbanización', 'A urbanização do vale gerou protestos.', 'pp'),
      ],
    }),
    s('residente', 'noun', {
      definition: 'persona que vive en un lugar',
      definitionPt: 'pessoa que mora num lugar',
      translationPt: 'residente, morador', english: 'resident', gender: 'm', topics: ['people', 'places'],
      examples: [
        x('Los ____ pagan la mitad en el barco.', 'residentes', 'Os moradores pagam a metade no barco.'),
        x('Solo pueden aparcar ____.', 'residentes', 'Só podem estacionar moradores.'),
        x('Es ____ desde hace diez años.', 'residente', 'É residente há dez anos.'),
      ],
    }),
    s('especulación', 'noun', {
      definition: 'compra de algo solo para venderlo más caro; también, idea sin pruebas',
      definitionPt: 'compra de algo só para vender mais caro; também, ideia sem provas',
      translationPt: 'especulação', english: 'speculation', gender: 'f', topics: ['money', 'communication'],
      examples: [
        x('La ____ vació el centro.', 'especulación', 'A especulação esvaziou o centro.', 'pp'),
        x('Son solo ____ de la prensa.', 'especulaciones', 'São só especulações da imprensa.'),
        x('Protestan contra la ____.', 'especulación', 'Protestam contra a especulação.'),
      ],
    }),
    s('especular', 'verb', {
      definition: 'comprar para vender más caro; también, opinar sin pruebas',
      definitionPt: 'comprar para vender mais caro; também, opinar sem provas',
      translationPt: 'especular', english: 'to speculate', topics: ['money', 'communication'],
      examples: [
        x('____ con las casas vacías.', 'Especulan', 'Especulam com as casas vazias.'),
        x('No quiero ____ sin datos.', 'especular', 'Não quero especular sem dados.', 'inf'),
        x('La gente ____ sobre el comprador.', 'especulaba', 'As pessoas especulavam sobre o comprador.', 'im'),
      ],
    }),
    s('rentable', 'adjective', {
      definition: 'que da ganancias',
      definitionPt: 'que dá lucro',
      translationPt: 'rentável, lucrativo', english: 'profitable', topics: ['money', 'work'],
      examples: [
        x('Alquilar por días es más ____.', 'rentable', 'Alugar por dia é mais lucrativo.'),
        x('El negocio dejó de ser ____.', 'rentable', 'O negócio deixou de ser rentável.', 'pp'),
        x('Buscan terrenos ____.', 'rentables', 'Procuram terrenos rentáveis.'),
      ],
    }),
    s('rentabilidad', 'noun', {
      definition: 'ganancia que da un negocio o una inversión',
      definitionPt: 'ganho que dá um negócio ou um investimento',
      translationPt: 'rentabilidade', english: 'profitability, return', gender: 'f', topics: ['money', 'work'],
      examples: [
        x('La ____ bajó al tres por ciento.', 'rentabilidad', 'A rentabilidade caiu para três por cento.', 'pp'),
        x('Solo le importa la ____.', 'rentabilidad', 'Só lhe importa a rentabilidade.'),
        x('Prometen una ____ imposible.', 'rentabilidad', 'Prometem uma rentabilidade impossível.'),
      ],
    }),
    s('costoso', 'adjective', {
      definition: 'que cuesta mucho dinero o esfuerzo',
      definitionPt: 'que custa muito dinheiro ou esforço',
      translationPt: 'custoso, caro', english: 'costly', topics: ['money'],
      synonyms: { caro: 'caro' }, antonym: ['barato', 'barato'],
      examples: [
        x('Fue un error ____.', 'costoso', 'Foi um erro caro.', 'pp'),
        x('La reforma salió ____.', 'costosa', 'A reforma saiu cara.', 'pp'),
        x('Son materiales ____, pero duran.', 'costosos', 'São materiais caros, mas duram.'),
      ],
    }),
    s('excesivo', 'adjective', {
      definition: 'que es más de lo normal o necesario',
      definitionPt: 'que é mais do que o normal ou necessário',
      translationPt: 'excessivo', english: 'excessive', topics: ['descriptions'],
      antonym: ['insuficiente', 'insuficiente'],
      examples: [
        x('El precio me parece ____.', 'excesivo', 'O preço me parece excessivo.'),
        x('Hace un calor ____ para mayo.', 'excesivo', 'Faz um calor excessivo para maio.'),
        x('Cobran comisiones ____.', 'excesivas', 'Cobram comissões excessivas.'),
      ],
    }),
    s('inflación', 'noun', {
      definition: 'aumento general de los precios',
      definitionPt: 'aumento geral dos preços',
      translationPt: 'inflação', english: 'inflation', gender: 'f', topics: ['money'],
      examples: [
        x('La ____ se come el sueldo.', 'inflación', 'A inflação come o salário.'),
        x('Bajó la ____, pero no la compra.', 'inflación', 'Caiu a inflação, mas não as compras do mercado.', 'pp'),
        x('Mi abuelo vivió una ____ enorme.', 'inflación', 'Meu avô viveu uma inflação enorme.', 'pp'),
      ],
    }),
    s('regular', 'adjective', {
      definition: 'que ocurre siempre igual; también, ni bueno ni malo',
      definitionPt: 'que acontece sempre igual; também, nem bom nem ruim',
      translationPt: 'regular, mais ou menos', english: 'regular, so-so', topics: ['descriptions'],
      antonym: ['irregular', 'irregular'],
      examples: [
        x('Hay barcos ____ a Menorca.', 'regulares', 'Há barcos regulares para Menorca.'),
        x('¿Qué tal la casa? ____, tiene humedad.', 'Regular', 'Que tal a casa? Mais ou menos, tem umidade.'),
        x('Los verbos ____ son un regalo.', 'regulares', 'Os verbos regulares são um presente.'),
      ],
    }),
    s('regulación', 'noun', {
      definition: 'conjunto de normas sobre algo',
      definitionPt: 'conjunto de regras sobre algo',
      translationPt: 'regulação, regulamentação', english: 'regulation', gender: 'f', topics: ['work'],
      examples: [
        x('Piden una ____ del alquiler turístico.', 'regulación', 'Pedem uma regulamentação do aluguel turístico.'),
        x('La ____ del agua es estricta.', 'regulación', 'A regulação da água é rígida.'),
        x('Cada isla tiene sus ____.', 'regulaciones', 'Cada ilha tem as suas regulamentações.'),
      ],
    }),
    s('normativa', 'noun', {
      definition: 'reglas que se aplican a una actividad',
      definitionPt: 'regras que se aplicam a uma atividade',
      translationPt: 'normas, regulamento', english: 'regulations', gender: 'f', topics: ['work'],
      examples: [
        x('La nueva ____ entra en junio.', 'normativa', 'O novo regulamento entra em junho.'),
        x('Según la ____, no se puede construir aquí.', 'normativa', 'Segundo as normas, não se pode construir aqui.'),
        x('Incumplen la ____ de ruido.', 'normativa', 'Descumprem as normas de barulho.'),
      ],
    }),
    s('tope', 'noun', {
      definition: 'límite máximo; también, pieza que frena algo',
      definitionPt: 'limite máximo; também, peça que freia algo',
      translationPt: 'teto, limite', english: 'cap, limit', gender: 'm', topics: ['descriptions', 'money'],
      examples: [
        x('Pusieron un ____ al precio.', 'tope', 'Puseram um teto no preço.', 'pp'),
        x('El autobús va a ____.', 'tope', 'O ônibus está lotado.'),
        x('Hay un ____ de dos maletas.', 'tope', 'Há um limite de duas malas.'),
      ],
    }),
    s('masivo', 'adjective', {
      definition: 'que afecta o reúne a muchísimas personas',
      definitionPt: 'que afeta ou reúne muitíssimas pessoas',
      translationPt: 'em massa, maciço', english: 'massive', topics: ['descriptions'],
      examples: [
        x('El turismo ____ agota la isla.', 'masivo', 'O turismo de massa esgota a ilha.'),
        x('Hubo una protesta ____.', 'masiva', 'Houve um protesto em massa.', 'pp'),
        x('Temen despidos ____.', 'masivos', 'Temem demissões em massa.'),
      ],
    }),
    s('perjudicar', 'verb', {
      definition: 'causar daño a alguien o algo',
      definitionPt: 'causar dano a alguém ou algo',
      translationPt: 'prejudicar', english: 'to harm', topics: ['actions'],
      synonyms: { dañar: 'danificar' }, antonym: ['beneficiar', 'beneficiar'],
      examples: [
        x('La medida ____ a los jóvenes.', 'perjudica', 'A medida prejudica os jovens.'),
        x('Ese rumor nos ____.', 'perjudicó', 'Esse boato nos prejudicou.', 'pp'),
        x('No quiero ____ a nadie.', 'perjudicar', 'Não quero prejudicar ninguém.', 'inf'),
      ],
    }),
    s('beneficiar', 'verb', {
      definition: 'hacer bien o dar ventaja a alguien',
      definitionPt: 'fazer bem ou dar vantagem a alguém',
      translationPt: 'beneficiar', english: 'to benefit', topics: ['actions'],
      synonyms: { favorecer: 'favorecer' }, antonym: ['perjudicar', 'prejudicar'],
      examples: [
        x('El puente ____ a los dos pueblos.', 'beneficia', 'A ponte beneficia os dois vilarejos.'),
        x('¿A quién ____ la venta?', 'benefició', 'Quem a venda beneficiou?', 'pp'),
        x('Las ayudas deben ____ a las familias.', 'beneficiar', 'Os auxílios devem beneficiar as famílias.', 'inf'),
      ],
    }),
    s('restricción', 'noun', {
      definition: 'límite que pone una autoridad',
      definitionPt: 'limite que uma autoridade impõe',
      translationPt: 'restrição', english: 'restriction', gender: 'f', topics: ['actions'],
      examples: [
        x('Hay ____ de agua en agosto.', 'restricciones', 'Há restrições de água em agosto.'),
        x('Levantaron la ____ de vuelos.', 'restricción', 'Retiraram a restrição de voos.', 'pp'),
        x('Compraron la casa sin ninguna ____.', 'restricción', 'Compraram a casa sem nenhuma restrição.', 'pp'),
      ],
    }),
    s('excesivamente', 'adverb', {
      definition: 'demasiado, más de lo necesario',
      definitionPt: 'demais, mais do que o necessário',
      translationPt: 'excessivamente', english: 'excessively', topics: ['descriptions'],
      synonyms: { demasiado: 'demais' },
      examples: [
        x('Es un piso ____ caro.', 'excesivamente', 'É um apartamento excessivamente caro.'),
        x('Trabaja ____ y duerme poco.', 'excesivamente', 'Trabalha excessivamente e dorme pouco.'),
        x('Fue ____ amable, y sospeché.', 'excesivamente', 'Foi excessivamente gentil, e eu desconfiei.', 'pp'),
      ],
    }),
    s('difícilmente', 'adverb', {
      definition: 'con pocas posibilidades o con mucho esfuerzo',
      definitionPt: 'com poucas possibilidades ou com muito esforço',
      translationPt: 'dificilmente', english: 'hardly, with difficulty', topics: ['descriptions'],
      antonym: ['fácilmente', 'facilmente'],
      examples: [
        x('____ encontrarás algo más barato.', 'Difícilmente', 'Dificilmente você encontrará algo mais barato.', 'f'),
        x('Un joven ____ puede comprar aquí.', 'difícilmente', 'Um jovem dificilmente pode comprar aqui.'),
        x('La mancha sale ____.', 'difícilmente', 'A mancha sai com dificuldade.'),
      ],
    }),
    s('banca', 'noun', {
      definition: 'conjunto de los bancos y su negocio',
      definitionPt: 'conjunto dos bancos e o seu negócio',
      translationPt: 'setor bancário', english: 'banking', gender: 'f', topics: ['money', 'work'],
      examples: [
        x('Trabajó treinta años en la ____.', 'banca', 'Trabalhou trinta anos no setor bancário.', 'pp'),
        x('La ____ siempre gana.', 'banca', 'A banca sempre ganha.'),
        x('Uso la ____ electrónica para todo.', 'banca', 'Uso o banco on-line para tudo.'),
      ],
    }),
    s('banquero', 'noun', {
      definition: 'dueño o director de un banco',
      definitionPt: 'dono ou diretor de um banco',
      translationPt: 'banqueiro', english: 'banker', gender: 'm', topics: ['people', 'money'],
      examples: [
        x('El ____ sonríe antes de decir que no.', 'banquero', 'O banqueiro sorri antes de dizer não.'),
        x('Su abuelo fue ____ y pintor.', 'banquero', 'O avô dele foi banqueiro e pintor.', 'pp'),
        x('Los ____ se reunieron en Palma.', 'banqueros', 'Os banqueiros se reuniram em Palma.', 'pp'),
      ],
    }),
    s('monto', 'noun', {
      definition: 'cantidad total de dinero',
      definitionPt: 'quantidade total de dinheiro',
      translationPt: 'valor, montante', english: 'amount, total', gender: 'm', topics: ['money'],
      synonyms: { importe: 'valor' },
      examples: [
        x('El ____ final incluye impuestos.', 'monto', 'O valor final inclui impostos.'),
        x('Escriba el ____ en letras.', 'monto', 'Escreva o valor por extenso.', 'i'),
        x('No aclararon el ____ de la multa.', 'monto', 'Não esclareceram o valor da multa.', 'pp'),
      ],
    }),
    s('requerir', 'verb', {
      definition: 'necesitar o pedir algo como obligatorio',
      definitionPt: 'precisar de algo ou pedir como obrigatório',
      translationPt: 'requerer, exigir', english: 'to require', topics: ['actions', 'work'],
      synonyms: { exigir: 'exigir' },
      examples: [
        x('El trámite ____ tres copias.', 'requiere', 'O trâmite exige três cópias.'),
        x('Un jardín ____ paciencia.', 'requiere', 'Um jardim requer paciência.'),
        x('____ mi firma dos veces.', 'Requirieron', 'Exigiram a minha assinatura duas vezes.', 'pp'),
      ],
    }),
    s('incrementar', 'verb', {
      definition: 'hacer más grande un número o cantidad',
      definitionPt: 'tornar maior um número ou quantidade',
      translationPt: 'aumentar, incrementar', english: 'to increase', topics: ['money'],
      synonyms: { aumentar: 'aumentar' }, antonym: ['reducir', 'reduzir'],
      examples: [
        x('____ el alquiler un veinte por ciento.', 'Incrementaron', 'Aumentaram o aluguel em vinte por cento.', 'pp'),
        x('Quieren ____ las visitas en invierno.', 'incrementar', 'Querem aumentar as visitas no inverno.', 'inf'),
        x('El sol ____ el precio de la vista.', 'incrementa', 'O sol aumenta o preço da vista.'),
      ],
    }),
    s('constructor', 'noun', {
      definition: 'persona o empresa que hace edificios',
      definitionPt: 'pessoa ou empresa que faz prédios',
      translationPt: 'construtor', english: 'builder, developer', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ desapareció con el dinero.', 'constructor', 'O construtor sumiu com o dinheiro.', 'pp'),
        x('Los ____ presionan al alcalde.', 'constructores', 'Os construtores pressionam o prefeito.'),
        x('Su tío es ____ en Inca.', 'constructor', 'O tio dele é construtor em Inca.'),
      ],
    }),
    s('demora', 'noun', {
      definition: 'tiempo de más que tarda algo',
      definitionPt: 'tempo a mais que algo leva',
      translationPt: 'demora, atraso', english: 'delay', gender: 'f', topics: ['time'],
      synonyms: { retraso: 'atraso' },
      examples: [
        x('Disculpe la ____.', 'demora', 'Desculpe a demora.', 'i'),
        x('La obra acumula un año de ____.', 'demora', 'A obra acumula um ano de atraso.'),
        x('Firmaron sin más ____.', 'demoras', 'Assinaram sem mais demoras.', 'pp'),
      ],
    }),
    s('demandante', 'noun', {
      definition: 'persona que pide algo ante un juez',
      definitionPt: 'pessoa que pede algo diante de um juiz',
      translationPt: 'autor da ação, requerente', english: 'plaintiff, claimant', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ pide diez mil euros.', 'demandante', 'O autor da ação pede dez mil euros.'),
        x('La jueza escuchó a la ____.', 'demandante', 'A juíza ouviu a autora da ação.', 'pp'),
        x('Los ____ de empleo hacen cola.', 'demandantes', 'Os candidatos a emprego fazem fila.'),
      ],
    }),
    s('concejal', 'noun', {
      definition: 'persona elegida que ayuda a gobernar una ciudad',
      definitionPt: 'pessoa eleita que ajuda a governar uma cidade',
      translationPt: 'vereador', english: 'city council member', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('La ____ de vivienda dimitió.', 'concejal', 'A vereadora da habitação renunciou.', 'pp'),
        x('Un ____ vive en mi edificio.', 'concejal', 'Um vereador mora no meu prédio.'),
        x('Los ____ votan el jueves.', 'concejales', 'Os vereadores votam na quinta.'),
      ],
    }),
    s('municipio', 'noun', {
      definition: 'ciudad o pueblo con su propio gobierno',
      definitionPt: 'cidade ou vilarejo com governo próprio',
      translationPt: 'município', english: 'municipality', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ tiene doce playas.', 'municipio', 'O município tem doze praias.'),
        x('Cada ____ cobra su tasa.', 'municipio', 'Cada município cobra a sua taxa.'),
        x('Es uno de los ____ más ricos.', 'municipios', 'É um dos municípios mais ricos.'),
      ],
    }),
    s('renta', 'noun', {
      definition: 'dinero que se recibe o se paga por algo',
      definitionPt: 'dinheiro que se recebe ou se paga por algo',
      translationPt: 'renda, aluguel', english: 'income, rent', gender: 'f', topics: ['money'],
      examples: [
        x('Vive de las ____.', 'rentas', 'Vive de renda.'),
        x('La ____ media bajó.', 'renta', 'A renda média caiu.', 'pp'),
        x('Declaró la ____ en junio.', 'renta', 'Declarou o imposto de renda em junho.', 'pp'),
      ],
      note: 'No México, la renta é o aluguel.',
    }),
    s('amparo', 'noun', {
      definition: 'protección, ayuda',
      definitionPt: 'proteção, ajuda',
      translationPt: 'amparo', english: 'protection, shelter', gender: 'm', topics: ['people', 'feelings'],
      synonyms: { protección: 'proteção' },
      examples: [
        x('Buscó ____ en casa de su tía.', 'amparo', 'Buscou amparo na casa da tia.', 'pp'),
        x('Pidieron el ____ de la ley.', 'amparo', 'Pediram o amparo da lei.', 'pp'),
        x('Creció sin el ____ de un padre.', 'amparo', 'Cresceu sem o amparo de um pai.', 'pp'),
      ],
    }),
    s('autónomo', 'adjective', {
      definition: 'que no depende de otro; en España, que trabaja por su cuenta',
      definitionPt: 'que não depende de outro; na Espanha, que trabalha por conta própria',
      translationPt: 'autônomo', english: 'self-employed, autonomous', topics: ['work'],
      examples: [
        x('Soy fotógrafa ____.', 'autónoma', 'Sou fotógrafa autônoma.'),
        x('Los trabajadores ____ no tienen paga extra.', 'autónomos', 'Os trabalhadores autônomos não têm décimo terceiro.'),
        x('Es un gobierno ____.', 'autónomo', 'É um governo autônomo.'),
      ],
    }),
    s('fianza', 'noun', {
      definition: 'dinero que se deja como garantía',
      definitionPt: 'dinheiro que se deixa como garantia',
      translationPt: 'caução; fiança', english: 'deposit; bail', gender: 'f', topics: ['money'],
      examples: [
        x('Piden dos meses de ____.', 'fianza', 'Pedem dois meses de caução.'),
        x('Me devolvieron la ____ entera.', 'fianza', 'Devolveram a minha caução inteira.', 'pp'),
        x('Salió de la cárcel bajo ____.', 'fianza', 'Saiu da prisão sob fiança.', 'pp'),
      ],
    }),
    s('papeleo', 'noun', {
      definition: 'muchos documentos y trámites aburridos',
      definitionPt: 'muitos documentos e trâmites chatos',
      translationPt: 'papelada, burocracia', english: 'paperwork, red tape', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ duró más que la mudanza.', 'papeleo', 'A papelada durou mais que a mudança.', 'pp'),
        x('Odio el ____.', 'papeleo', 'Odeio burocracia.'),
        x('Una gestora se encarga del ____.', 'papeleo', 'Uma despachante cuida da papelada.'),
      ],
    }),
    s('comisión', 'noun', {
      definition: 'dinero que cobra un intermediario; también, grupo que estudia un asunto',
      definitionPt: 'dinheiro que um intermediário cobra; também, grupo que estuda um assunto',
      translationPt: 'comissão', english: 'commission', gender: 'f', topics: ['money', 'work'],
      examples: [
        x('La agencia cobra un mes de ____.', 'comisión', 'A agência cobra um mês de comissão.'),
        x('La ____ se reúne los lunes.', 'comisión', 'A comissão se reúne às segundas.'),
        x('Vive de ____.', 'comisiones', 'Vive de comissões.'),
      ],
    }),
    s('alcance', 'noun', {
      definition: 'distancia o importancia a la que llega algo',
      definitionPt: 'distância ou importância a que algo chega',
      translationPt: 'alcance', english: 'reach, scope', gender: 'm', topics: ['descriptions'],
      examples: [
        x('La casa está fuera de mi ____.', 'alcance', 'A casa está fora do meu alcance.'),
        x('Deja las llaves al ____ de la mano.', 'alcance', 'Deixe as chaves ao alcance da mão.', 'i'),
        x('Nadie midió el ____ del problema.', 'alcance', 'Ninguém mediu o alcance do problema.', 'pp'),
      ],
    }),
    s('residencial', 'adjective', {
      definition: 'de casas para vivir, no de negocios',
      definitionPt: 'de casas para morar, não de negócios',
      translationPt: 'residencial', english: 'residential', topics: ['places', 'home'],
      examples: [
        x('Es una zona ____ tranquila.', 'residencial', 'É uma zona residencial tranquila.'),
        x('Pintan los edificios ____ de blanco.', 'residenciales', 'Pintam os prédios residenciais de branco.'),
        x('Vive en un barrio ____ sin tiendas.', 'residencial', 'Mora num bairro residencial sem lojas.'),
      ],
    }),
    s('equilibrar', 'verb', {
      definition: 'poner dos cosas en la misma medida',
      definitionPt: 'pôr duas coisas na mesma medida',
      translationPt: 'equilibrar', english: 'to balance', topics: ['actions'],
      examples: [
        x('Hay que ____ turismo y vida local.', 'equilibrar', 'É preciso equilibrar turismo e vida local.', 'inf'),
        x('____ las cuentas en un año.', 'Equilibró', 'Equilibrou as contas em um ano.', 'pp'),
        x('El limón ____ el azúcar.', 'equilibra', 'O limão equilibra o açúcar.'),
      ],
    }),
    s('saturado', 'adjective', {
      definition: 'tan lleno que no cabe más',
      definitionPt: 'tão cheio que não cabe mais',
      translationPt: 'saturado, lotado', english: 'saturated, overcrowded', topics: ['descriptions'],
      antonym: ['vacío', 'vazio'],
      examples: [
        x('El hospital está ____.', 'saturado', 'O hospital está lotado.'),
        x('La isla queda ____ en agosto.', 'saturada', 'A ilha fica saturada em agosto.'),
        x('Evita las grasas ____.', 'saturadas', 'Evite as gorduras saturadas.', 'i'),
      ],
    }),
    s('restringir', 'verb', {
      definition: 'poner límites a algo',
      definitionPt: 'pôr limites a algo',
      translationPt: 'restringir', english: 'to restrict', topics: ['actions'],
      synonyms: { limitar: 'limitar' },
      examples: [
        x('____ los coches en el centro.', 'Restringen', 'Restringem os carros no centro.'),
        x('El médico me ____ la sal.', 'restringió', 'O médico me restringiu o sal.', 'pp'),
        x('Piensan ____ los cruceros.', 'restringir', 'Pretendem restringir os cruzeiros.', 'inf'),
      ],
    }),
    s('saturación', 'noun', {
      definition: 'estado de lo que está demasiado lleno',
      definitionPt: 'estado do que está cheio demais',
      translationPt: 'saturação, superlotação', english: 'saturation, overcrowding', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ de las playas preocupa.', 'saturación', 'A superlotação das praias preocupa.'),
        x('Hay ____ de anuncios.', 'saturación', 'Há saturação de anúncios.'),
        x('Baja la ____ del color.', 'saturación', 'Diminua a saturação da cor.', 'i'),
      ],
    }),
    s('abusivo', 'adjective', {
      definition: 'injusto y demasiado alto o fuerte',
      definitionPt: 'injusto e alto ou forte demais',
      translationPt: 'abusivo', english: 'abusive, unfair', topics: ['money', 'descriptions'],
      antonym: ['justo', 'justo'],
      examples: [
        x('Era un contrato ____.', 'abusivo', 'Era um contrato abusivo.', 'im'),
        x('Anularon la cláusula ____.', 'abusiva', 'Anularam a cláusula abusiva.', 'pp'),
        x('Cobran precios ____ en el puerto.', 'abusivos', 'Cobram preços abusivos no porto.'),
      ],
    }),
  ],
  ...maiorcaTalk,
}
