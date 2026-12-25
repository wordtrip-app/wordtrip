import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { segoviaTalk } from '../phrases/b2-segovia.ts'

// City 78: Segóvia. The Roman aqueduct: engineering without cement.

const s = spanishSense('B2')

export const phase78: Phase = {
  id: 'es:b2:28',
  number: 78,
  cefr: 'B2',
  city: 'Segóvia',
  region: 'Espanha',
  arrival: 'Vinte mil blocos de pedra em pé há dois mil anos, sem uma gota de cimento. A lenda diz que foi o diabo; os engenheiros dizem que foi conta bem feita. O cheiro no ar é de leitão assado.',
  senses: [
    s('romano', 'adjective', {
      definition: 'de Roma o de su antiguo imperio',
      definitionPt: 'de Roma ou do seu antigo império',
      translationPt: 'romano', english: 'Roman', topics: ['time', 'places'],
      examples: [
        x('El puente ____ sigue en uso.', 'romano', 'A ponte romana continua em uso.'),
        x('Las calzadas ____ eran rectas.', 'romanas', 'As estradas romanas eram retas.', 'im'),
        x('Encontraron un anillo ____.', 'romano', 'Encontraram um anel romano.', 'pp'),
      ],
    }),
    s('ingeniería', 'noun', {
      definition: 'ciencia de diseñar y construir máquinas y obras',
      definitionPt: 'ciência de projetar e construir máquinas e obras',
      translationPt: 'engenharia', english: 'engineering', gender: 'f', topics: ['work'],
      examples: [
        x('Es una obra maestra de la ____.', 'ingeniería', 'É uma obra-prima da engenharia.'),
        x('Estudia ____ naval.', 'ingeniería', 'Estuda engenharia naval.'),
        x('La ____ resuelve problemas reales.', 'ingeniería', 'A engenharia resolve problemas reais.'),
      ],
    }),
    s('bloque', 'noun', {
      definition: 'pieza grande y dura; también, edificio de pisos',
      definitionPt: 'peça grande e dura; também, prédio de apartamentos',
      translationPt: 'bloco; prédio', english: 'block; apartment building', gender: 'm', topics: ['descriptions', 'home'],
      examples: [
        x('Cada ____ pesa una tonelada.', 'bloque', 'Cada bloco pesa uma tonelada.'),
        x('Vivo en ese ____ gris.', 'bloque', 'Moro naquele prédio cinza.'),
        x('Movieron los ____ con cuerdas.', 'bloques', 'Moveram os blocos com cordas.', 'pp'),
      ],
    }),
    s('preciso', 'adjective', {
      definition: 'exacto, sin errores; también, necesario',
      definitionPt: 'exato, sem erros; também, necessário',
      translationPt: 'preciso, exato; necessário', english: 'precise; necessary', topics: ['descriptions'],
      antonym: ['impreciso', 'impreciso'],
      examples: [
        x('Necesito una medida ____.', 'precisa', 'Preciso de uma medida exata.'),
        x('Es ____ salir ya.', 'preciso', 'É preciso sair já.'),
        x('Dio datos muy ____.', 'precisos', 'Deu dados muito precisos.', 'pp'),
      ],
    }),
    s('precisión', 'noun', {
      definition: 'cualidad de lo que no tiene errores',
      definitionPt: 'qualidade do que não tem erros',
      translationPt: 'precisão', english: 'precision', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Cortaban la piedra con ____.', 'precisión', 'Cortavam a pedra com precisão.', 'im'),
        x('El reloj es famoso por su ____.', 'precisión', 'O relógio é famoso pela sua precisão.'),
        x('Lanzó la pelota con ____.', 'precisión', 'Lançou a bola com precisão.', 'pp'),
      ],
    }),
    s('exactitud', 'noun', {
      definition: 'cualidad de lo que coincide por completo con la realidad',
      definitionPt: 'qualidade do que coincide por completo com a realidade',
      translationPt: 'exatidão', english: 'accuracy', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Nadie sabe la fecha con ____.', 'exactitud', 'Ninguém sabe a data com exatidão.'),
        x('Me sorprendió la ____ del cálculo.', 'exactitud', 'A exatidão do cálculo me surpreendeu.', 'pp'),
        x('Repitió mis palabras con ____.', 'exactitud', 'Repetiu as minhas palavras com exatidão.', 'pp'),
      ],
    }),
    s('funcionamiento', 'noun', {
      definition: 'modo en que algo hace su trabajo',
      definitionPt: 'modo como algo faz o seu trabalho',
      translationPt: 'funcionamento', english: 'operation, functioning', gender: 'm', topics: ['work', 'descriptions'],
      examples: [
        x('El ____ es muy simple.', 'funcionamiento', 'O funcionamento é muito simples.'),
        x('La fábrica entró en ____.', 'funcionamiento', 'A fábrica entrou em funcionamento.', 'pp'),
        x('Explicó el ____ del horno.', 'funcionamiento', 'Explicou o funcionamento do forno.', 'pp'),
      ],
    }),
    s('mecanismo', 'noun', {
      definition: 'conjunto de piezas que se mueven juntas para hacer algo',
      definitionPt: 'conjunto de peças que se movem juntas para fazer algo',
      translationPt: 'mecanismo', english: 'mechanism', gender: 'm', topics: ['descriptions', 'work'],
      examples: [
        x('El ____ del reloj se atascó.', 'mecanismo', 'O mecanismo do relógio emperrou.', 'pp'),
        x('Limpia cada ____ a mano.', 'mecanismo', 'Limpa cada mecanismo à mão.'),
        x('El cuerpo tiene ____ de defensa.', 'mecanismos', 'O corpo tem mecanismos de defesa.'),
      ],
    }),
    s('mecánico', 'noun', {
      definition: 'persona que arregla coches o máquinas',
      definitionPt: 'pessoa que conserta carros ou máquinas',
      translationPt: 'mecânico', english: 'mechanic', gender: 'm', topics: ['work', 'transport'],
      examples: [
        x('El ____ escuchó el motor y sonrió.', 'mecánico', 'O mecânico escutou o motor e sorriu.', 'pp'),
        x('Mi hermana es ____.', 'mecánica', 'Minha irmã é mecânica.', 'p', { wrong: ['enfermera', 'viajera', 'vendedora'] }),
        x('Los ____ cerraban a las dos.', 'mecánicos', 'Os mecânicos fechavam às duas.', 'im'),
      ],
    }),
    s('palanca', 'noun', {
      definition: 'barra que ayuda a mover algo pesado; también, pieza para manejar una máquina',
      definitionPt: 'barra que ajuda a mover algo pesado; também, peça para operar uma máquina',
      translationPt: 'alavanca', english: 'lever', gender: 'f', topics: ['descriptions', 'work'],
      examples: [
        x('Con una ____ movió la roca.', 'palanca', 'Com uma alavanca moveu a rocha.', 'pp'),
        x('Tira de la ____ roja.', 'palanca', 'Puxe a alavanca vermelha.', 'i'),
        x('Hay cuatro ____ en la cabina.', 'palancas', 'Há quatro alavancas na cabine.'),
      ],
    }),
    s('tubería', 'noun', {
      definition: 'conducto por donde pasa el agua o el gas en una casa',
      definitionPt: 'conduto por onde passa a água ou o gás numa casa',
      translationPt: 'encanamento, cano', english: 'pipe, plumbing', gender: 'f', topics: ['home'],
      examples: [
        x('Se rompió una ____ en la cocina.', 'tubería', 'Um cano estourou na cozinha.', 'pp'),
        x('Las ____ viejas hacen ruido.', 'tuberías', 'Os canos velhos fazem barulho.'),
        x('Cambiaron toda la ____.', 'tubería', 'Trocaram todo o encanamento.', 'pp'),
      ],
    }),
    s('conducto', 'noun', {
      definition: 'canal o tubo por donde pasa algo; también, camino para hacer una petición',
      definitionPt: 'canal ou tubo por onde passa algo; também, caminho para fazer um pedido',
      translationPt: 'conduto, duto; via', english: 'duct, channel', gender: 'm', topics: ['home', 'descriptions'],
      examples: [
        x('El agua corre por un ____ estrecho.', 'conducto', 'A água corre por um conduto estreito.'),
        x('El ladrón entró por el ____ del aire.', 'conducto', 'O ladrão entrou pelo duto de ar.', 'pp'),
        x('Los ____ están llenos de polvo.', 'conductos', 'Os dutos estão cheios de poeira.'),
      ],
    }),
    s('canalizar', 'verb', {
      definition: 'llevar agua u otra cosa por un camino elegido',
      definitionPt: 'levar água ou outra coisa por um caminho escolhido',
      translationPt: 'canalizar', english: 'to channel', topics: ['actions', 'work'],
      examples: [
        x('____ el río bajo la avenida.', 'Canalizaron', 'Canalizaram o rio embaixo da avenida.', 'pp'),
        x('Correr me ayuda a ____ la energía.', 'canalizar', 'Correr me ajuda a canalizar a energia.', 'inf'),
        x('Una web ____ las quejas.', 'canaliza', 'Um site canaliza as queixas.'),
      ],
    }),
    s('filtrar', 'verb', {
      definition: 'pasar un líquido por algo para limpiarlo; también, contar un secreto a la prensa',
      definitionPt: 'passar um líquido por algo para limpá-lo; também, contar um segredo à imprensa',
      translationPt: 'filtrar; vazar', english: 'to filter; to leak', topics: ['actions', 'home'],
      examples: [
        x('La arena ____ el agua.', 'filtra', 'A areia filtra a água.'),
        x('Alguien ____ las fotos.', 'filtró', 'Alguém vazou as fotos.', 'pp'),
        x('Hay que ____ el café dos veces.', 'filtrar', 'É preciso coar o café duas vezes.', 'inf'),
      ],
    }),
    s('filtro', 'noun', {
      definition: 'objeto que deja pasar solo una parte de algo',
      definitionPt: 'objeto que deixa passar só uma parte de algo',
      translationPt: 'filtro', english: 'filter', gender: 'm', topics: ['home', 'descriptions'],
      examples: [
        x('Cambia el ____ cada mes.', 'filtro', 'Troque o filtro todo mês.', 'i'),
        x('La foto no tiene ____.', 'filtro', 'A foto não tem filtro.'),
        x('Los ____ de la campana están sucios.', 'filtros', 'Os filtros da coifa estão sujos.'),
      ],
    }),
    s('resistente', 'adjective', {
      definition: 'que aguanta golpes, peso o tiempo sin romperse',
      definitionPt: 'que aguenta pancadas, peso ou tempo sem quebrar',
      translationPt: 'resistente', english: 'resistant, tough', topics: ['descriptions'],
      synonyms: { fuerte: 'forte' }, antonym: ['frágil', 'frágil'],
      examples: [
        x('El granito es muy ____.', 'resistente', 'O granito é muito resistente.'),
        x('Compré botas ____ al agua.', 'resistentes', 'Comprei botas resistentes à água.', 'pp'),
        x('Es una planta ____ al frío.', 'resistente', 'É uma planta resistente ao frio.'),
      ],
    }),
    s('duradero', 'adjective', {
      definition: 'que dura mucho tiempo',
      definitionPt: 'que dura muito tempo',
      translationPt: 'duradouro', english: 'lasting, durable', topics: ['time', 'descriptions'],
      antonym: ['pasajero', 'passageiro'],
      examples: [
        x('Firmaron una paz ____.', 'duradera', 'Assinaram uma paz duradoura.', 'pp'),
        x('Busco algo barato y ____.', 'duradero', 'Procuro algo barato e duradouro.'),
        x('Hicieron amistades ____.', 'duraderas', 'Fizeram amizades duradouras.', 'pp'),
      ],
    }),
    s('perdurar', 'verb', {
      definition: 'seguir existiendo mucho tiempo',
      definitionPt: 'continuar existindo muito tempo',
      translationPt: 'perdurar', english: 'to last, to endure', topics: ['time'],
      synonyms: { durar: 'durar' },
      examples: [
        x('La leyenda ____ en cada bar.', 'perdura', 'A lenda perdura em cada bar.'),
        x('Construían para ____.', 'perdurar', 'Construíam para perdurar.', 'im'),
        x('Su obra ____ dos mil años.', 'perduró', 'A obra deles perdurou dois mil anos.', 'pp'),
      ],
    }),
    s('mantenimiento', 'noun', {
      definition: 'cuidados para que algo siga en buen estado',
      definitionPt: 'cuidados para que algo continue em bom estado',
      translationPt: 'manutenção', english: 'maintenance', gender: 'm', topics: ['work', 'home'],
      examples: [
        x('El ascensor está en ____.', 'mantenimiento', 'O elevador está em manutenção.'),
        x('El ____ cuesta más que la obra.', 'mantenimiento', 'A manutenção custa mais que a obra.'),
        x('Trabaja en ____ del metro.', 'mantenimiento', 'Trabalha na manutenção do metrô.'),
      ],
    }),
    s('reparación', 'noun', {
      definition: 'acción de arreglar algo roto',
      definitionPt: 'ação de consertar algo quebrado',
      translationPt: 'conserto, reparo', english: 'repair', gender: 'f', topics: ['work', 'home'],
      examples: [
        x('La ____ tardó una semana.', 'reparación', 'O conserto demorou uma semana.', 'pp'),
        x('Hace ____ a domicilio.', 'reparaciones', 'Faz consertos em domicílio.'),
        x('La ____ cuesta más que uno nuevo.', 'reparación', 'O conserto custa mais que um novo.'),
      ],
    }),
    s('asombro', 'noun', {
      definition: 'sorpresa muy grande',
      definitionPt: 'surpresa muito grande',
      translationPt: 'assombro, espanto', english: 'amazement', gender: 'm', topics: ['feelings'],
      synonyms: { sorpresa: 'surpresa' },
      examples: [
        x('Miraba los arcos con ____.', 'asombro', 'Olhava para os arcos com assombro.', 'im'),
        x('Para ____ de todos, funcionó.', 'asombro', 'Para espanto de todos, funcionou.', 'pp'),
        x('No salgo de mi ____.', 'asombro', 'Não saio do meu espanto.'),
      ],
    }),
    s('asado', 'noun', {
      definition: 'carne cocinada al fuego o al horno; también, la comida con amigos donde se hace',
      definitionPt: 'carne preparada no fogo ou no forno; também, a refeição com amigos em que se faz',
      translationPt: 'assado; churrasco', english: 'roast; barbecue', gender: 'm', topics: ['food'],
      examples: [
        x('El ____ lleva cuatro horas al horno.', 'asado', 'O assado está no forno há quatro horas.'),
        x('Nos invitaron a un ____ el domingo.', 'asado', 'Fomos convidados para um churrasco no domingo.', 'pp'),
        x('Huele a ____ en toda la calle.', 'asado', 'Cheira a assado na rua toda.'),
      ],
    }),
    s('procedimiento', 'noun', {
      definition: 'serie de pasos para hacer algo',
      definitionPt: 'série de passos para fazer algo',
      translationPt: 'procedimento', english: 'procedure', gender: 'm', topics: ['work'],
      examples: [
        x('Sigue el ____ paso a paso.', 'procedimiento', 'Siga o procedimento passo a passo.', 'i'),
        x('Es un ____ sin dolor.', 'procedimiento', 'É um procedimento sem dor.'),
        x('Cambiaron los ____ de seguridad.', 'procedimientos', 'Mudaram os procedimentos de segurança.', 'pp'),
      ],
    }),
    s('sistemático', 'adjective', {
      definition: 'que sigue un orden y se repite siempre igual',
      definitionPt: 'que segue uma ordem e se repete sempre igual',
      translationPt: 'sistemático', english: 'systematic', topics: ['descriptions', 'work'],
      examples: [
        x('Hizo un estudio ____.', 'sistemático', 'Fez um estudo sistemático.', 'pp'),
        x('Su método es lento y ____.', 'sistemático', 'O método dele é lento e sistemático.'),
        x('Fue una búsqueda ____.', 'sistemática', 'Foi uma busca sistemática.', 'pp'),
      ],
    }),
    s('eficiencia', 'noun', {
      definition: 'capacidad de hacer algo bien con pocos medios',
      definitionPt: 'capacidade de fazer algo bem com poucos meios',
      translationPt: 'eficiência', english: 'efficiency', gender: 'f', topics: ['work', 'descriptions'],
      examples: [
        x('Admiro la ____ de las hormigas.', 'eficiencia', 'Admiro a eficiência das formigas.'),
        x('La ____ del motor mejoró.', 'eficiencia', 'A eficiência do motor melhorou.', 'pp'),
        x('Trabajan con ____ y sin prisas.', 'eficiencia', 'Trabalham com eficiência e sem pressa.'),
      ],
    }),
    s('viable', 'adjective', {
      definition: 'que se puede hacer y puede funcionar',
      definitionPt: 'que se pode fazer e pode funcionar',
      translationPt: 'viável', english: 'viable, feasible', topics: ['descriptions', 'work'],
      synonyms: { posible: 'possível' }, antonym: ['inviable', 'inviável'],
      examples: [
        x('El plan es caro, pero ____.', 'viable', 'O plano é caro, mas viável.'),
        x('Buscan alternativas ____.', 'viables', 'Procuram alternativas viáveis.'),
        x('No es ____ sin agua.', 'viable', 'Não é viável sem água.'),
      ],
    }),
    s('fluir', 'verb', {
      definition: 'moverse un líquido sin parar; también, avanzar con facilidad',
      definitionPt: 'um líquido mover-se sem parar; também, avançar com facilidade',
      translationPt: 'fluir', english: 'to flow', topics: ['nature', 'actions'],
      examples: [
        x('El agua ____ sin bombas.', 'fluye', 'A água flui sem bombas.'),
        x('La conversación ____ toda la noche.', 'fluyó', 'A conversa fluiu a noite toda.', 'pp'),
        x('Deja ____ las ideas.', 'fluir', 'Deixe as ideias fluírem.', 'i'),
      ],
    }),
    s('líquido', 'noun', {
      definition: 'sustancia que corre, como el agua',
      definitionPt: 'substância que escorre, como a água',
      translationPt: 'líquido', english: 'liquid', gender: 'm', topics: ['descriptions', 'food'],
      examples: [
        x('Bebe mucho ____ con este calor.', 'líquido', 'Beba bastante líquido com este calor.', 'i'),
        x('Un ____ azul salió del motor.', 'líquido', 'Um líquido azul saiu do motor.', 'pp'),
        x('No se permiten ____ en la cabina.', 'líquidos', 'Não são permitidos líquidos na cabine.'),
      ],
    }),
    s('abarcar', 'verb', {
      definition: 'incluir o ocupar por completo',
      definitionPt: 'incluir ou ocupar por completo',
      translationPt: 'abranger', english: 'to cover, to span', topics: ['descriptions', 'actions'],
      synonyms: { incluir: 'incluir' },
      examples: [
        x('El libro ____ tres siglos.', 'abarca', 'O livro abrange três séculos.'),
        x('La obra ____ todo el valle.', 'abarcó', 'A obra abrangeu todo o vale.', 'pp'),
        x('No intentes ____ todo a la vez.', 'abarcar', 'Não tente abranger tudo ao mesmo tempo.', 'i'),
      ],
    }),
    s('tonelada', 'noun', {
      definition: 'mil kilos',
      definitionPt: 'mil quilos',
      translationPt: 'tonelada', english: 'ton', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La campana pesa una ____.', 'tonelada', 'O sino pesa uma tonelada.'),
        x('Tiraron ____ de comida.', 'toneladas', 'Jogaram fora toneladas de comida.', 'pp'),
        x('Esta maleta pesa una ____.', 'tonelada', 'Esta mala pesa uma tonelada.'),
      ],
    }),
    s('perforar', 'verb', {
      definition: 'hacer un agujero que atraviesa algo',
      definitionPt: 'fazer um buraco que atravessa algo',
      translationPt: 'perfurar, furar', english: 'to drill, to pierce', topics: ['actions'],
      examples: [
        x('____ la montaña para el tren.', 'Perforaron', 'Perfuraram a montanha para o trem.', 'pp'),
        x('Se ____ la nariz a los treinta.', 'perforó', 'Furou o nariz aos trinta.', 'pp'),
        x('Van a ____ un pozo.', 'perforar', 'Vão perfurar um poço.', 'inf'),
      ],
    }),
    s('torno', 'noun', {
      definition: 'máquina que da vueltas para trabajar barro, madera o metal',
      definitionPt: 'máquina que gira para trabalhar barro, madeira ou metal',
      translationPt: 'torno', english: 'lathe; potter\'s wheel', gender: 'm', topics: ['work', 'descriptions'],
      examples: [
        x('Hace jarras en el ____.', 'torno', 'Faz jarras no torno.'),
        x('El ____ del dentista me da pánico.', 'torno', 'O motorzinho do dentista me dá pânico.'),
        x('Vendieron dos ____ antiguos.', 'tornos', 'Venderam dois tornos antigos.', 'pp'),
      ],
    }),
    s('soporte', 'noun', {
      definition: 'cosa que sostiene algo; también, ayuda técnica',
      definitionPt: 'coisa que sustenta algo; também, ajuda técnica',
      translationPt: 'suporte', english: 'support, stand', gender: 'm', topics: ['descriptions', 'work'],
      examples: [
        x('El ____ del móvil se cayó.', 'soporte', 'O suporte do celular caiu.', 'pp'),
        x('Llama a ____ técnico.', 'soporte', 'Ligue para o suporte técnico.', 'i'),
        x('Los arcos descansan en dos ____.', 'soportes', 'Os arcos se apoiam em dois suportes.'),
      ],
    }),
    s('cilindro', 'noun', {
      definition: 'cuerpo con forma de tubo o de lata',
      definitionPt: 'corpo com forma de tubo ou de lata',
      translationPt: 'cilindro', english: 'cylinder', gender: 'm', topics: ['descriptions'],
      examples: [
        x('La columna es un ____ de piedra.', 'cilindro', 'A coluna é um cilindro de pedra.'),
        x('El motor tiene seis ____.', 'cilindros', 'O motor tem seis cilindros.'),
        x('Calcula el volumen del ____.', 'cilindro', 'Calcule o volume do cilindro.', 'i'),
      ],
    }),
    s('ingeniero', 'noun', {
      definition: 'persona que diseña máquinas, puentes u otras obras',
      definitionPt: 'pessoa que projeta máquinas, pontes ou outras obras',
      translationPt: 'engenheiro', english: 'engineer', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ dibuja en servilletas.', 'ingeniero', 'O engenheiro desenha em guardanapos.'),
        x('La ____ encontró la grieta.', 'ingeniera', 'A engenheira encontrou a rachadura.', 'pp', { wrong: ['cocinera', 'abogada', 'bailarina'] }),
        x('Dos ____ discuten por un tornillo.', 'ingenieros', 'Dois engenheiros discutem por causa de um parafuso.'),
      ],
    }),
    s('proporción', 'noun', {
      definition: 'relación de tamaño o cantidad entre las partes',
      definitionPt: 'relação de tamanho ou quantidade entre as partes',
      translationPt: 'proporção', english: 'proportion', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ es perfecta.', 'proporción', 'A proporção é perfeita.'),
        x('Mezcla en ____ de dos a uno.', 'proporción', 'Misture na proporção de dois para um.', 'i'),
        x('El fuego tomó grandes ____.', 'proporciones', 'O fogo tomou grandes proporções.', 'pp'),
      ],
    }),
    s('complejidad', 'noun', {
      definition: 'cualidad de lo que tiene muchas partes o es difícil',
      definitionPt: 'qualidade do que tem muitas partes ou é difícil',
      translationPt: 'complexidade', english: 'complexity', gender: 'f', topics: ['descriptions'],
      antonym: ['sencillez', 'simplicidade'],
      examples: [
        x('La ____ del cerebro asombra.', 'complejidad', 'A complexidade do cérebro impressiona.'),
        x('Es un caso de gran ____.', 'complejidad', 'É um caso de grande complexidade.'),
        x('Subestimó la ____ del plan.', 'complejidad', 'Subestimou a complexidade do plano.', 'pp'),
      ],
    }),
    s('complicar', 'verb', {
      definition: 'hacer algo más difícil',
      definitionPt: 'tornar algo mais difícil',
      translationPt: 'complicar', english: 'to complicate', topics: ['actions'],
      antonym: ['simplificar', 'simplificar'],
      examples: [
        x('La lluvia ____ el rescate.', 'complicó', 'A chuva complicou o resgate.', 'pp'),
        x('No ____ la receta.', 'compliques', 'Não complique a receita.', 'i'),
        x('Eso solo va a ____ las cosas.', 'complicar', 'Isso só vai complicar as coisas.', 'inf'),
      ],
    }),
    s('complicación', 'noun', {
      definition: 'problema que hace algo más difícil',
      definitionPt: 'problema que torna algo mais difícil',
      translationPt: 'complicação', english: 'complication', gender: 'f', topics: ['descriptions', 'health'],
      examples: [
        x('Surgió una ____ con el visado.', 'complicación', 'Surgiu uma complicação com o visto.', 'pp'),
        x('La operación fue sin ____.', 'complicaciones', 'A operação foi sem complicações.', 'pp'),
        x('Es una ____ innecesaria.', 'complicación', 'É uma complicação desnecessária.'),
      ],
    }),
    s('desmontar', 'verb', {
      definition: 'separar las piezas de algo',
      definitionPt: 'separar as peças de algo',
      translationPt: 'desmontar', english: 'to take apart', topics: ['actions'],
      antonym: ['montar', 'montar'],
      examples: [
        x('____ la radio para ver qué había.', 'Desmontó', 'Desmontou o rádio para ver o que havia.', 'pp'),
        x('____ el escenario de noche.', 'Desmontan', 'Desmontam o palco à noite.'),
        x('Es más fácil ____ que armar.', 'desmontar', 'É mais fácil desmontar que montar.'),
      ],
    }),
    s('tornillo', 'noun', {
      definition: 'pieza de metal que se mete girando para unir cosas',
      definitionPt: 'peça de metal que se coloca girando para unir coisas',
      translationPt: 'parafuso', english: 'screw', gender: 'm', topics: ['home', 'work'],
      examples: [
        x('Sobró un ____, mala señal.', 'tornillo', 'Sobrou um parafuso, mau sinal.', 'pp'),
        x('Aprieta bien los ____.', 'tornillos', 'Aperte bem os parafusos.', 'i'),
        x('Perdí el ____ de las gafas.', 'tornillo', 'Perdi o parafuso dos óculos.', 'pp'),
      ],
    }),
    s('balanza', 'noun', {
      definition: 'aparato para pesar; también, símbolo de la justicia',
      definitionPt: 'aparelho para pesar; também, símbolo da justiça',
      translationPt: 'balança', english: 'scale, balance', gender: 'f', topics: ['home', 'descriptions'],
      examples: [
        x('La ____ del mercado engaña.', 'balanza', 'A balança do mercado engana.'),
        x('Un gramo inclinó la ____.', 'balanza', 'Um grama inclinou a balança.', 'pp'),
        x('La justicia lleva una ____.', 'balanza', 'A justiça carrega uma balança.'),
      ],
    }),
    s('potencia', 'noun', {
      definition: 'fuerza de una máquina; también, país muy poderoso',
      definitionPt: 'força de uma máquina; também, país muito poderoso',
      translationPt: 'potência', english: 'power', gender: 'f', topics: ['descriptions', 'places'],
      examples: [
        x('El motor perdió ____.', 'potencia', 'O motor perdeu potência.', 'pp'),
        x('Baja la ____ del horno.', 'potencia', 'Baixe a potência do forno.', 'i'),
        x('Las grandes ____ se reunieron.', 'potencias', 'As grandes potências se reuniram.', 'pp'),
      ],
    }),
    s('potente', 'adjective', {
      definition: 'que tiene mucha fuerza',
      definitionPt: 'que tem muita força',
      translationPt: 'potente', english: 'powerful', topics: ['descriptions'],
      synonyms: { poderoso: 'poderoso' }, antonym: ['débil', 'fraco'],
      examples: [
        x('Tiene una voz ____.', 'potente', 'Tem uma voz potente.'),
        x('El motor es pequeño, pero ____.', 'potente', 'O motor é pequeno, mas potente.'),
        x('Necesitan máquinas más ____.', 'potentes', 'Precisam de máquinas mais potentes.'),
      ],
    }),
    s('caudal', 'noun', {
      definition: 'cantidad de agua que lleva un río; también, riqueza',
      definitionPt: 'quantidade de água que um rio leva; também, riqueza',
      translationPt: 'vazão, volume de água; riqueza', english: 'flow, volume of water; wealth', gender: 'm', topics: ['nature', 'money'],
      examples: [
        x('El ____ del río bajó en agosto.', 'caudal', 'A vazão do rio baixou em agosto.', 'pp'),
        x('Perdió su ____ en el juego.', 'caudal', 'Perdeu a sua fortuna no jogo.', 'pp'),
        x('Miden el ____ cada mañana.', 'caudal', 'Medem a vazão toda manhã.'),
      ],
    }),
    s('abastecer', 'verb', {
      definition: 'dar a alguien lo que necesita, como agua o comida',
      definitionPt: 'dar a alguém o que precisa, como água ou comida',
      translationPt: 'abastecer', english: 'to supply', topics: ['actions', 'home'],
      examples: [
        x('El canal ____ a toda la ciudad.', 'abastecía', 'O canal abastecia a cidade toda.', 'im'),
        x('Un camión ____ al pueblo.', 'abastece', 'Um caminhão abastece a cidadezinha.'),
        x('Es difícil ____ una isla.', 'abastecer', 'É difícil abastecer uma ilha.'),
      ],
    }),
    s('desgastar', 'verb', {
      definition: 'estropear poco a poco por el uso o el tiempo',
      definitionPt: 'estragar pouco a pouco pelo uso ou pelo tempo',
      translationPt: 'desgastar', english: 'to wear out', topics: ['actions', 'time'],
      examples: [
        x('La lluvia ____ la piedra.', 'desgasta', 'A chuva desgasta a pedra.'),
        x('Las prisas ____ su relación.', 'desgastaron', 'A pressa desgastou a relação deles.', 'pp'),
        x('Frenar mucho puede ____ las ruedas.', 'desgastar', 'Frear muito pode desgastar os pneus.', 'inf'),
      ],
    }),
    s('bombear', 'verb', {
      definition: 'mover un líquido con una máquina o con fuerza',
      definitionPt: 'mover um líquido com uma máquina ou com força',
      translationPt: 'bombear', english: 'to pump', topics: ['actions', 'health'],
      examples: [
        x('El corazón ____ sangre sin descanso.', 'bombea', 'O coração bombeia sangue sem descanso.'),
        x('____ agua toda la noche.', 'Bombearon', 'Bombearam água a noite toda.', 'pp'),
        x('Hace falta ____ el agua hasta arriba.', 'bombear', 'É preciso bombear a água até em cima.'),
      ],
    }),
    s('abastecimiento', 'noun', {
      definition: 'acción de dar lo necesario a un lugar',
      definitionPt: 'ação de dar o necessário a um lugar',
      translationPt: 'abastecimento', english: 'supply', gender: 'm', topics: ['work', 'home'],
      synonyms: { suministro: 'fornecimento' },
      examples: [
        x('El ____ de agua era un lujo.', 'abastecimiento', 'O abastecimento de água era um luxo.', 'im'),
        x('Cortaron el ____ de gas.', 'abastecimiento', 'Cortaram o abastecimento de gás.', 'pp'),
        x('Garantizan el ____ de la isla.', 'abastecimiento', 'Garantem o abastecimento da ilha.'),
      ],
    }),
    s('manantial', 'noun', {
      definition: 'lugar donde el agua sale sola de la tierra',
      definitionPt: 'lugar onde a água sai sozinha da terra',
      translationPt: 'nascente, fonte', english: 'spring', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ nace en la sierra.', 'manantial', 'A nascente brota na serra.'),
        x('Llenamos las botellas en un ____.', 'manantial', 'Enchemos as garrafas numa nascente.', 'pp'),
        x('Los ____ se están secando.', 'manantiales', 'As nascentes estão secando.'),
      ],
    }),
  ],
  ...segoviaTalk,
}
