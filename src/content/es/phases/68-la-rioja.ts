import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { laRiojaTalk } from '../phrases/b2-la-rioja.ts'

// City 68: La Rioja. Wine country: harvest, trade and advertising.

const s = spanishSense('B2')

export const phase68: Phase = {
  id: 'es:b2:18',
  number: 68,
  cefr: 'B2',
  city: 'La Rioja',
  region: 'Espanha',
  arrival: 'Colinas cobertas de videiras até onde a vista alcança e vilarejos construídos em cima de túneis cheios de barris. Aqui ninguém pergunta se você quer vinho, só qual. Quem dirige fica no suco de uva!',
  senses: [
    s('uva', 'noun', {
      definition: 'fruta pequeña que crece en racimos y sirve para hacer vino',
      definitionPt: 'fruta pequena que cresce em cachos e serve para fazer vinho',
      translationPt: 'uva', english: 'grape', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ se recoge en septiembre.', 'uva', 'A uva se colhe em setembro.'),
        x('En Nochevieja comemos doce ____.', 'uvas', 'No Ano-Novo comemos doze uvas.'),
        x('Esta ____ no tiene semillas.', 'uva', 'Esta uva não tem sementes.'),
      ],
    }),
    s('bodega', 'noun', {
      definition: 'lugar donde se hace y se guarda el vino; en algunos países, tienda de barrio',
      definitionPt: 'lugar onde se faz e se guarda o vinho; em alguns países, mercadinho',
      translationPt: 'adega, vinícola', english: 'winery, wine cellar', gender: 'f', topics: ['places', 'food'],
      examples: [
        x('La ____ está bajo tierra.', 'bodega', 'A adega fica embaixo da terra.'),
        x('Visitamos tres ____ en un día.', 'bodegas', 'Visitamos três vinícolas em um dia.', 'pp'),
        x('Su abuelo cavó esta ____ a mano.', 'bodega', 'O avô dela cavou esta adega à mão.', 'pp'),
      ],
    }),
    s('barril', 'noun', {
      definition: 'recipiente grande y redondo de madera',
      definitionPt: 'recipiente grande e redondo de madeira',
      translationPt: 'barril', english: 'barrel', gender: 'm', topics: ['home', 'food'],
      examples: [
        x('El vino duerme en ____.', 'barriles', 'O vinho dorme em barris.'),
        x('Usan un ____ como mesa.', 'barril', 'Usam um barril como mesa.'),
        x('Rodó el ____ cuesta abajo.', 'barril', 'O barril rolou ladeira abaixo.', 'pp'),
      ],
    }),
    s('tinto', 'adjective', {
      definition: 'se dice del vino de color rojo oscuro',
      definitionPt: 'diz-se do vinho de cor vermelho-escura',
      translationPt: 'tinto', english: 'red (wine)', topics: ['food', 'descriptions'],
      examples: [
        x('Prefiero el vino ____.', 'tinto', 'Prefiro o vinho tinto.'),
        x('Pidió dos copas de vino ____.', 'tinto', 'Pediu duas taças de vinho tinto.', 'pp'),
        x('Los vinos ____ manchan los dientes.', 'tintos', 'Os vinhos tintos mancham os dentes.'),
      ],
      note: 'Na Colômbia, "un tinto" é um cafezinho preto!',
    }),
    s('envejecer', 'verb', {
      definition: 'hacerse viejo; en el vino, mejorar con los años',
      definitionPt: 'ficar velho; no vinho, melhorar com os anos',
      translationPt: 'envelhecer', english: 'to age', topics: ['time', 'actions'],
      examples: [
        x('Este vino ____ muy bien.', 'envejece', 'Este vinho envelhece muito bem.'),
        x('Mi perro ____ de golpe.', 'envejeció', 'Meu cachorro envelheceu de repente.', 'pp'),
        x('Nadie quiere ____ solo.', 'envejecer', 'Ninguém quer envelhecer sozinho.'),
      ],
    }),
    s('exportar', 'verb', {
      definition: 'vender productos a otros países',
      definitionPt: 'vender produtos a outros países',
      translationPt: 'exportar', english: 'to export', topics: ['work', 'money'],
      antonym: ['importar', 'importar'],
      examples: [
        x('____ la mitad de la cosecha.', 'Exportan', 'Exportam a metade da colheita.'),
        x('Empezaron a ____ a Japón.', 'exportar', 'Começaram a exportar para o Japão.', 'inf'),
        x('El año pasado ____ mil cajas.', 'exportamos', 'No ano passado exportamos mil caixas.', 'pp'),
      ],
    }),
    s('exportación', 'noun', {
      definition: 'venta de productos a otros países',
      definitionPt: 'venda de produtos a outros países',
      translationPt: 'exportação', english: 'export', gender: 'f', topics: ['work', 'money'],
      antonym: ['importación', 'importação'],
      examples: [
        x('La ____ creció este año.', 'exportación', 'A exportação cresceu este ano.', 'pp'),
        x('Viven de las ____.', 'exportaciones', 'Vivem das exportações.'),
        x('Es aceite de ____.', 'exportación', 'É azeite de exportação.'),
      ],
    }),
    s('competidor', 'noun', {
      definition: 'persona o empresa que quiere ganar a otra',
      definitionPt: 'pessoa ou empresa que quer ganhar de outra',
      translationPt: 'concorrente, competidor', english: 'competitor', gender: 'm', topics: ['work', 'people'],
      synonyms: { rival: 'rival' },
      examples: [
        x('Su mayor ____ es su hermano.', 'competidor', 'O maior concorrente dele é o irmão.'),
        x('Los ____ bajaron los precios.', 'competidores', 'Os concorrentes baixaram os preços.', 'pp'),
        x('Es una ____ feroz.', 'competidora', 'É uma competidora feroz.', 'p', { wrong: ['bailarina', 'enfermera', 'viajera'] }),
      ],
    }),
    s('distribuir', 'verb', {
      definition: 'repartir algo entre varias personas o lugares',
      definitionPt: 'repartir algo entre várias pessoas ou lugares',
      translationPt: 'distribuir', english: 'to distribute', topics: ['work', 'actions'],
      synonyms: { repartir: 'repartir' },
      examples: [
        x('____ el vino por toda Europa.', 'Distribuyen', 'Distribuem o vinho por toda a Europa.'),
        x('Hay que ____ bien el peso.', 'distribuir', 'É preciso distribuir bem o peso.', 'inf'),
        x('____ las copas entre los invitados.', 'Distribuyó', 'Distribuiu as taças entre os convidados.', 'pp'),
      ],
    }),
    s('distribución', 'noun', {
      definition: 'reparto de algo entre personas o lugares',
      definitionPt: 'repartição de algo entre pessoas ou lugares',
      translationPt: 'distribuição', english: 'distribution', gender: 'f', topics: ['work'],
      examples: [
        x('Se encarga de la ____.', 'distribución', 'Cuida da distribuição.'),
        x('La ____ de la casa es rara.', 'distribución', 'A distribuição da casa é estranha.'),
        x('Falló la ____ del agua.', 'distribución', 'Falhou a distribuição da água.', 'pp'),
      ],
    }),
    s('distribuidor', 'noun', {
      definition: 'empresa o persona que lleva productos a las tiendas',
      definitionPt: 'empresa ou pessoa que leva produtos às lojas',
      translationPt: 'distribuidor', english: 'distributor', gender: 'm', topics: ['work'],
      examples: [
        x('Cambiamos de ____ en mayo.', 'distribuidor', 'Mudamos de distribuidor em maio.', 'pp'),
        x('El ____ se queda un tercio.', 'distribuidor', 'O distribuidor fica com um terço.'),
        x('Busco ____ en Brasil.', 'distribuidores', 'Procuro distribuidores no Brasil.'),
      ],
    }),
    s('proveedor', 'noun', {
      definition: 'persona o empresa que vende a otra lo que necesita',
      definitionPt: 'pessoa ou empresa que vende a outra o que ela precisa',
      translationPt: 'fornecedor', english: 'supplier', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ de corcho es portugués.', 'proveedor', 'O fornecedor de cortiça é português.'),
        x('Pagamos tarde a los ____.', 'proveedores', 'Pagamos tarde aos fornecedores.', 'pp'),
        x('Tenemos una ____ de confianza.', 'proveedora', 'Temos uma fornecedora de confiança.', 'p', { wrong: ['profesora', 'periodista', 'dentista'] }),
      ],
    }),
    s('suministro', 'noun', {
      definition: 'acción de dar lo necesario, como luz o comida; también, lo que se da',
      definitionPt: 'ação de dar o necessário, como luz ou comida; também, o que se dá',
      translationPt: 'fornecimento, suprimento', english: 'supply', gender: 'm', topics: ['work', 'home'],
      examples: [
        x('Cortaron el ____ de agua.', 'suministro', 'Cortaram o fornecimento de água.', 'pp'),
        x('Los ____ llegan los lunes.', 'suministros', 'Os suprimentos chegam às segundas.'),
        x('Garantizan el ____ todo el año.', 'suministro', 'Garantem o fornecimento o ano todo.'),
      ],
    }),
    s('litro', 'noun', {
      definition: 'medida para líquidos',
      definitionPt: 'medida para líquidos',
      translationPt: 'litro', english: 'liter', gender: 'm', topics: ['food', 'descriptions'],
      examples: [
        x('Cada barril tiene doscientos ____.', 'litros', 'Cada barril tem duzentos litros.'),
        x('Compra un ____ de leche.', 'litro', 'Compre um litro de leite.', 'i'),
        x('Bebo dos ____ de agua al día.', 'litros', 'Bebo dois litros de água por dia.'),
      ],
    }),
    s('pedido', 'noun', {
      definition: 'lo que un cliente encarga',
      definitionPt: 'o que um cliente encomenda',
      translationPt: 'pedido, encomenda', english: 'order', gender: 'm', topics: ['money', 'work'],
      examples: [
        x('El ____ llega mañana.', 'pedido', 'O pedido chega amanhã.'),
        x('Recibieron un ____ enorme de Chile.', 'pedido', 'Receberam um pedido enorme do Chile.', 'pp'),
        x('Perdieron dos ____ en la aduana.', 'pedidos', 'Perderam dois pedidos na alfândega.', 'pp'),
      ],
    }),
    s('entrega', 'noun', {
      definition: 'acción de dar algo a quien lo espera; también, dedicación',
      definitionPt: 'ação de dar algo a quem espera; também, dedicação',
      translationPt: 'entrega', english: 'delivery; dedication', gender: 'f', topics: ['work', 'money'],
      examples: [
        x('La ____ es gratuita.', 'entrega', 'A entrega é gratuita.'),
        x('Trabaja con mucha ____.', 'entrega', 'Trabalha com muita dedicação.'),
        x('Hacen ____ hasta las diez.', 'entregas', 'Fazem entregas até as dez.'),
      ],
    }),
    s('contable', 'noun', {
      definition: 'persona que lleva las cuentas de una empresa (España)',
      definitionPt: 'pessoa que cuida das contas de uma empresa (Espanha)',
      translationPt: 'contador', english: 'accountant', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ encontró el error.', 'contable', 'O contador encontrou o erro.', 'pp'),
        x('Mi hermana es ____.', 'contable', 'Minha irmã é contadora.'),
        x('Los ____ no duermen en abril.', 'contables', 'Os contadores não dormem em abril.'),
      ],
      note: 'Na América Latina se diz contador.',
    }),
    s('contabilidad', 'noun', {
      definition: 'control del dinero que entra y sale',
      definitionPt: 'controle do dinheiro que entra e sai',
      translationPt: 'contabilidade', english: 'accounting', gender: 'f', topics: ['work', 'money'],
      examples: [
        x('Lleva la ____ en un cuaderno.', 'contabilidad', 'Faz a contabilidade num caderno.'),
        x('Estudió ____ de noche.', 'contabilidad', 'Estudou contabilidade à noite.', 'pp'),
        x('La ____ no cuadra.', 'contabilidad', 'A contabilidade não fecha.'),
      ],
    }),
    s('ganancia', 'noun', {
      definition: 'dinero que queda después de pagar los gastos',
      definitionPt: 'dinheiro que sobra depois de pagar os gastos',
      translationPt: 'lucro, ganho', english: 'profit', gender: 'f', topics: ['money', 'work'],
      synonyms: { beneficio: 'lucro' }, antonym: ['pérdida', 'perda'],
      examples: [
        x('La ____ fue pequeña.', 'ganancia', 'O lucro foi pequeno.', 'pp'),
        x('Reparten las ____ entre todos.', 'ganancias', 'Repartem os lucros entre todos.'),
        x('Sin riesgo no hay ____.', 'ganancia', 'Sem risco não há ganho.'),
      ],
    }),
    s('crecimiento', 'noun', {
      definition: 'aumento de tamaño, cantidad o importancia',
      definitionPt: 'aumento de tamanho, quantidade ou importância',
      translationPt: 'crescimento', english: 'growth', gender: 'm', topics: ['work', 'descriptions'],
      examples: [
        x('El ____ de la empresa sorprende.', 'crecimiento', 'O crescimento da empresa surpreende.'),
        x('El ____ de la vid es lento.', 'crecimiento', 'O crescimento da videira é lento.'),
        x('Mi hijo está en pleno ____.', 'crecimiento', 'Meu filho está em pleno crescimento.'),
      ],
    }),
    s('expandir', 'verb', {
      definition: 'hacer más grande algo',
      definitionPt: 'tornar algo maior',
      translationPt: 'expandir', english: 'to expand', topics: ['actions', 'work'],
      synonyms: { ampliar: 'ampliar' }, antonym: ['reducir', 'reduzir'],
      examples: [
        x('Quieren ____ el negocio.', 'expandir', 'Querem expandir o negócio.', 'inf'),
        x('El calor ____ el metal.', 'expande', 'O calor expande o metal.'),
        x('La marca se ____ por Asia.', 'expandió', 'A marca se expandiu pela Ásia.', 'pp'),
      ],
    }),
    s('expansión', 'noun', {
      definition: 'acción de hacerse más grande',
      definitionPt: 'ação de ficar maior',
      translationPt: 'expansão', english: 'expansion', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ costó una fortuna.', 'expansión', 'A expansão custou uma fortuna.', 'pp'),
        x('Es una empresa en ____.', 'expansión', 'É uma empresa em expansão.'),
        x('Frenaron la ____ del fuego.', 'expansión', 'Frearam a expansão do fogo.', 'pp'),
      ],
    }),
    s('generación', 'noun', {
      definition: 'conjunto de personas de edad parecida; cada paso de padres a hijos',
      definitionPt: 'conjunto de pessoas de idade parecida; cada passo de pais para filhos',
      translationPt: 'geração', english: 'generation', gender: 'f', topics: ['people', 'time'],
      examples: [
        x('Es la quinta ____ de la familia.', 'generación', 'É a quinta geração da família.'),
        x('Mi ____ escribía cartas.', 'generación', 'A minha geração escrevia cartas.', 'im'),
        x('Hay cosas que cada ____ redescubre.', 'generación', 'Há coisas que cada geração redescobre.'),
      ],
    }),
    s('madurar', 'verb', {
      definition: 'llegar una fruta a su punto; también, hacerse adulto',
      definitionPt: 'uma fruta chegar ao ponto; também, tornar-se adulto',
      translationPt: 'amadurecer', english: 'to ripen, to mature', topics: ['food', 'people'],
      examples: [
        x('La fruta ____ al sol.', 'madura', 'A fruta amadurece ao sol.'),
        x('Mi hermano ____ tarde.', 'maduró', 'Meu irmão amadureceu tarde.', 'pp'),
        x('Deja ____ la idea.', 'madurar', 'Deixe a ideia amadurecer.', 'i'),
      ],
    }),
    s('equilibrado', 'adjective', {
      definition: 'que tiene las partes en buena proporción; también, sensato',
      definitionPt: 'que tem as partes em boa proporção; também, sensato',
      translationPt: 'equilibrado', english: 'balanced', topics: ['descriptions', 'people'],
      antonym: ['desequilibrado', 'desequilibrado'],
      examples: [
        x('Es un vino muy ____.', 'equilibrado', 'É um vinho muito equilibrado.'),
        x('Llevo una dieta ____.', 'equilibrada', 'Tenho uma dieta equilibrada.'),
        x('Son personas ____.', 'equilibradas', 'São pessoas equilibradas.'),
      ],
    }),
    s('refinado', 'adjective', {
      definition: 'elegante y de buen gusto; también, limpio de impurezas',
      definitionPt: 'elegante e de bom gosto; também, limpo de impurezas',
      translationPt: 'refinado', english: 'refined', topics: ['descriptions'],
      synonyms: { elegante: 'elegante' }, antonym: ['vulgar', 'vulgar'],
      examples: [
        x('Tiene un gusto ____.', 'refinado', 'Tem um gosto refinado.'),
        x('Evito el azúcar ____.', 'refinado', 'Evito o açúcar refinado.'),
        x('Sirvieron platos ____.', 'refinados', 'Serviram pratos refinados.', 'pp'),
      ],
    }),
    s('prometedor', 'adjective', {
      definition: 'que parece que va a tener éxito',
      definitionPt: 'que parece que vai ter sucesso',
      translationPt: 'promissor', english: 'promising', topics: ['descriptions'],
      examples: [
        x('Es una cosecha ____.', 'prometedora', 'É uma colheita promissora.'),
        x('Tiene un futuro ____.', 'prometedor', 'Tem um futuro promissor.'),
        x('Los datos son ____.', 'prometedores', 'Os dados são promissores.'),
      ],
    }),
    s('principalmente', 'adverb', {
      definition: 'sobre todo, en primer lugar',
      definitionPt: 'sobretudo, em primeiro lugar',
      translationPt: 'principalmente', english: 'mainly', topics: ['descriptions'],
      synonyms: { 'sobre todo': 'sobretudo' },
      examples: [
        x('Vendemos ____ a restaurantes.', 'principalmente', 'Vendemos principalmente a restaurantes.'),
        x('Vienen ____ en otoño.', 'principalmente', 'Vêm principalmente no outono.'),
        x('La dieta era ____ pan.', 'principalmente', 'A dieta era principalmente pão.', 'im'),
      ],
    }),
    s('elaboración', 'noun', {
      definition: 'proceso de hacer un producto con cuidado',
      definitionPt: 'processo de fazer um produto com cuidado',
      translationPt: 'elaboração, preparo', english: 'making, production', gender: 'f', topics: ['food', 'work'],
      examples: [
        x('La ____ lleva tres años.', 'elaboración', 'A elaboração leva três anos.'),
        x('Son dulces de ____ casera.', 'elaboración', 'São doces de preparo caseiro.'),
        x('Participó en la ____ del plan.', 'elaboración', 'Participou da elaboração do plano.', 'pp'),
      ],
    }),
    s('exceder', 'verb', {
      definition: 'ir más allá de un límite',
      definitionPt: 'ir além de um limite',
      translationPt: 'exceder, ultrapassar', english: 'to exceed', topics: ['actions', 'descriptions'],
      synonyms: { superar: 'superar' },
      examples: [
        x('El precio ____ mi presupuesto.', 'excede', 'O preço excede o meu orçamento.'),
        x('No ____ la velocidad.', 'excedas', 'Não ultrapasse a velocidade.', 'i'),
        x('Las ventas ____ lo previsto.', 'excedieron', 'As vendas excederam o previsto.', 'pp'),
      ],
    }),
    s('sorbo', 'noun', {
      definition: 'cantidad pequeña de líquido que se bebe de una vez',
      definitionPt: 'quantidade pequena de líquido que se bebe de uma vez',
      translationPt: 'gole', english: 'sip', gender: 'm', topics: ['food'],
      examples: [
        x('Toma un ____ y espera.', 'sorbo', 'Tome um gole e espere.', 'i'),
        x('Bebió el café a ____.', 'sorbos', 'Bebeu o café em goles.', 'pp'),
        x('No quedó ni un ____.', 'sorbo', 'Não sobrou nem um gole.', 'pp'),
      ],
    }),
    s('incremento', 'noun', {
      definition: 'subida de una cantidad',
      definitionPt: 'subida de uma quantidade',
      translationPt: 'incremento, aumento', english: 'increase', gender: 'm', topics: ['money', 'descriptions'],
      synonyms: { aumento: 'aumento' }, antonym: ['reducción', 'redução'],
      examples: [
        x('Hubo un ____ del diez por ciento.', 'incremento', 'Houve um aumento de dez por cento.', 'pp'),
        x('El ____ de precios asusta.', 'incremento', 'O aumento de preços assusta.'),
        x('Prevén nuevos ____.', 'incrementos', 'Preveem novos aumentos.'),
      ],
    }),
    s('promocionar', 'verb', {
      definition: 'dar a conocer algo para venderlo más',
      definitionPt: 'divulgar algo para vendê-lo mais',
      translationPt: 'promover, divulgar', english: 'to promote', topics: ['work', 'communication'],
      examples: [
        x('____ el vino en ferias.', 'Promocionan', 'Divulgam o vinho em feiras.'),
        x('Viajó para ____ su libro.', 'promocionar', 'Viajou para divulgar o seu livro.', 'inf'),
        x('Un actor famoso ____ la marca.', 'promocionó', 'Um ator famoso divulgou a marca.', 'pp'),
      ],
    }),
    s('promoción', 'noun', {
      definition: 'oferta o campaña para vender más; también, ascenso en el trabajo',
      definitionPt: 'oferta ou campanha para vender mais; também, subida no trabalho',
      translationPt: 'promoção', english: 'promotion; special offer', gender: 'f', topics: ['work', 'money'],
      examples: [
        x('Está en ____: dos por uno.', 'promoción', 'Está em promoção: dois por um.'),
        x('Celebró su ____ a jefa.', 'promoción', 'Comemorou a sua promoção a chefe.', 'pp'),
        x('Las ____ acaban el domingo.', 'promociones', 'As promoções acabam no domingo.'),
      ],
    }),
    s('publicidad', 'noun', {
      definition: 'mensajes para vender algo',
      definitionPt: 'mensagens para vender algo',
      translationPt: 'publicidade, propaganda', english: 'advertising', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x('Gastan mucho en ____.', 'publicidad', 'Gastam muito em publicidade.'),
        x('Quita la ____ del parabrisas.', 'publicidad', 'Tire a propaganda do para-brisa.', 'i'),
        x('La mejor ____ es un cliente feliz.', 'publicidad', 'A melhor propaganda é um cliente feliz.'),
      ],
    }),
    s('publicitario', 'adjective', {
      definition: 'relacionado con los anuncios',
      definitionPt: 'relacionado com os anúncios',
      translationPt: 'publicitário', english: 'advertising (related)', topics: ['work', 'descriptions'],
      examples: [
        x('La campaña ____ fue un éxito.', 'publicitaria', 'A campanha publicitária foi um sucesso.', 'pp'),
        x('Pusieron un cartel ____ horrible.', 'publicitario', 'Puseram um cartaz publicitário horrível.', 'pp'),
        x('Recibo correos ____.', 'publicitarios', 'Recebo e-mails publicitários.'),
      ],
    }),
    s('anuncio', 'noun', {
      definition: 'mensaje que informa o quiere vender algo',
      definitionPt: 'mensagem que informa ou quer vender algo',
      translationPt: 'anúncio, comercial', english: 'ad, announcement', gender: 'm', topics: ['communication', 'work'],
      examples: [
        x('Vi el ____ en la tele.', 'anuncio', 'Vi o comercial na TV.', 'pp'),
        x('Los ____ duran más que la película.', 'anuncios', 'Os comerciais duram mais que o filme.'),
        x('El ____ de la boda sorprendió a todos.', 'anuncio', 'O anúncio do casamento surpreendeu todos.', 'pp'),
      ],
    }),
    s('almacén', 'noun', {
      definition: 'lugar grande donde se guardan productos',
      definitionPt: 'lugar grande onde se guardam produtos',
      translationPt: 'armazém, depósito', english: 'warehouse', gender: 'm', topics: ['places', 'work'],
      examples: [
        x('El ____ está lleno de cajas.', 'almacén', 'O depósito está cheio de caixas.'),
        x('Trabajo en el ____ de noche.', 'almacén', 'Trabalho no depósito à noite.'),
        x('Alquilaron dos ____ en el puerto.', 'almacenes', 'Alugaram dois armazéns no porto.', 'pp'),
      ],
    }),
    s('comerciante', 'noun', {
      definition: 'persona que compra y vende productos',
      definitionPt: 'pessoa que compra e vende produtos',
      translationPt: 'comerciante', english: 'merchant, shopkeeper', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ me hizo un descuento.', 'comerciante', 'O comerciante me deu um desconto.', 'pp'),
        x('Los ____ abren tarde.', 'comerciantes', 'Os comerciantes abrem tarde.'),
        x('Mi bisabuela era ____.', 'comerciante', 'Minha bisavó era comerciante.', 'im'),
      ],
    }),
    s('mercancía', 'noun', {
      definition: 'cosa que se compra y se vende',
      definitionPt: 'coisa que se compra e se vende',
      translationPt: 'mercadoria', english: 'merchandise, goods', gender: 'f', topics: ['work', 'money'],
      examples: [
        x('La ____ llegó mojada.', 'mercancía', 'A mercadoria chegou molhada.', 'pp'),
        x('El tren transporta ____.', 'mercancías', 'O trem transporta mercadorias.'),
        x('Revisan la ____ en la aduana.', 'mercancía', 'Revistam a mercadoria na alfândega.'),
      ],
    }),
    s('seleccionar', 'verb', {
      definition: 'elegir lo mejor de un grupo',
      definitionPt: 'escolher o melhor de um grupo',
      translationPt: 'selecionar', english: 'to select', topics: ['actions'],
      synonyms: { escoger: 'escolher' },
      examples: [
        x('____ cada racimo a mano.', 'Seleccionan', 'Selecionam cada cacho à mão.'),
        x('Hay que ____ una respuesta.', 'seleccionar', 'É preciso selecionar uma resposta.', 'inf'),
        x('Me ____ entre cien personas.', 'seleccionaron', 'Eu fui selecionado entre cem pessoas.', 'pp'),
      ],
    }),
    s('calificar', 'verb', {
      definition: 'dar una nota o decir cómo es algo',
      definitionPt: 'dar uma nota ou dizer como algo é',
      translationPt: 'avaliar, classificar', english: 'to rate, to grade', topics: ['communication', 'work'],
      synonyms: { valorar: 'avaliar' },
      examples: [
        x('Los expertos ____ cada vino.', 'califican', 'Os especialistas avaliam cada vinho.'),
        x('____ la cena de excelente.', 'Calificó', 'Classificou o jantar como excelente.', 'pp'),
        x('Me toca ____ los exámenes.', 'calificar', 'É a minha vez de corrigir as provas.', 'inf'),
      ],
    }),
    s('estimar', 'verb', {
      definition: 'calcular más o menos; también, tener aprecio a alguien',
      definitionPt: 'calcular mais ou menos; também, ter apreço por alguém',
      translationPt: 'estimar', english: 'to estimate; to hold dear', topics: ['work', 'feelings'],
      synonyms: { calcular: 'calcular' },
      examples: [
        x('____ unas mil botellas.', 'Estiman', 'Estimam umas mil garrafas.'),
        x('Es difícil ____ el valor.', 'estimar', 'É difícil estimar o valor.'),
        x('Todos ____ a la abuela Begoña.', 'estiman', 'Todos estimam a avó Begoña.'),
      ],
    }),
    s('combinación', 'noun', {
      definition: 'unión de varias cosas; también, números que abren una caja fuerte',
      definitionPt: 'união de várias coisas; também, números que abrem um cofre',
      translationPt: 'combinação', english: 'combination', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Queso y uvas: gran ____.', 'combinación', 'Queijo e uvas: grande combinação.'),
        x('Olvidé la ____ del candado.', 'combinación', 'Esqueci a combinação do cadeado.', 'pp'),
        x('Probamos varias ____.', 'combinaciones', 'Testamos várias combinações.', 'pp'),
      ],
    }),
    s('robusto', 'adjective', {
      definition: 'fuerte y resistente',
      definitionPt: 'forte e resistente',
      translationPt: 'robusto', english: 'sturdy, robust', topics: ['descriptions', 'people'],
      synonyms: { fuerte: 'forte' }, antonym: ['débil', 'fraco'],
      examples: [
        x('Es un vino ____, de invierno.', 'robusto', 'É um vinho robusto, de inverno.'),
        x('Necesito una mesa ____.', 'robusta', 'Preciso de uma mesa robusta.'),
        x('Tenía brazos ____.', 'robustos', 'Tinha braços robustos.', 'im'),
      ],
    }),
    s('viñedo', 'noun', {
      definition: 'campo donde se cultivan las plantas del vino',
      definitionPt: 'campo onde se cultivam as plantas do vinho',
      translationPt: 'vinhedo', english: 'vineyard', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x('El ____ cambia de color en otoño.', 'viñedo', 'O vinhedo muda de cor no outono.'),
        x('Paseamos entre los ____.', 'viñedos', 'Passeamos entre os vinhedos.', 'pp'),
        x('Heredó un ____ de su tía.', 'viñedo', 'Herdou um vinhedo da tia.', 'pp'),
      ],
    }),
    s('corcho', 'noun', {
      definition: 'material ligero de un árbol; tapón de una botella',
      definitionPt: 'material leve de uma árvore; tampa de uma garrafa',
      translationPt: 'cortiça, rolha', english: 'cork', gender: 'm', topics: ['food', 'home'],
      examples: [
        x('El ____ salió volando.', 'corcho', 'A rolha saiu voando.', 'pp'),
        x('Guarda los ____ de cada fiesta.', 'corchos', 'Guarda as rolhas de cada festa.'),
        x('Puso las fotos en un panel de ____.', 'corcho', 'Pôs as fotos num painel de cortiça.', 'pp'),
      ],
    }),
    s('cata', 'noun', {
      definition: 'acción de probar vino u otra cosa para opinar',
      definitionPt: 'ação de provar vinho ou outra coisa para opinar',
      translationPt: 'degustação', english: 'tasting', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ empieza a las doce.', 'cata', 'A degustação começa ao meio-dia.'),
        x('Me invitaron a una ____ de aceites.', 'cata', 'Fui convidado para uma degustação de azeites.', 'pp'),
        x('En las ____ se escupe el vino.', 'catas', 'Nas degustações se cospe o vinho.'),
      ],
    }),
    s('fermentación', 'noun', {
      definition: 'proceso que convierte el azúcar en alcohol',
      definitionPt: 'processo que transforma o açúcar em álcool',
      translationPt: 'fermentação', english: 'fermentation', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ dura diez días.', 'fermentación', 'A fermentação dura dez dias.'),
        x('El calor acelera la ____.', 'fermentación', 'O calor acelera a fermentação.'),
        x('Huele a ____ en todo el pueblo.', 'fermentación', 'Cheira a fermentação na cidadezinha toda.'),
      ],
    }),
    s('fermentar', 'verb', {
      definition: 'cambiar un alimento por la acción de seres muy pequeños',
      definitionPt: 'um alimento mudar pela ação de seres muito pequenos',
      translationPt: 'fermentar', english: 'to ferment', topics: ['food'],
      examples: [
        x('El mosto ____ en tanques.', 'fermenta', 'O suco de uva fermenta em tanques.'),
        x('La masa debe ____ una noche.', 'fermentar', 'A massa deve fermentar uma noite.', 'inf'),
        x('El jugo ____ con el calor.', 'fermentó', 'O suco fermentou com o calor.', 'pp'),
      ],
    }),
  ],
  ...laRiojaTalk,
}
