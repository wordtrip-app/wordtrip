import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { bilbaoTalk } from '../phrases/b2-bilbao.ts'

// City 71: Bilbao. From shipyards to offices: companies and work.

const s = spanishSense('B2')

export const phase71: Phase = {
  id: 'es:b2:21',
  number: 71,
  cefr: 'B2',
  city: 'Bilbao',
  region: 'Espanha',
  arrival: 'Onde havia chaminés e estaleiros, hoje brilha um museu de titânio com um cachorro gigante de flores na porta. A cidade trocou o aço pelo escritório, mas ainda resolve tudo no balcão do bar.',
  senses: [
    s('chimenea', 'noun', {
      definition: 'tubo por donde sale el humo; también, lugar de la casa donde se hace fuego',
      definitionPt: 'tubo por onde sai a fumaça; também, lugar da casa onde se faz fogo',
      translationPt: 'chaminé; lareira', english: 'chimney; fireplace', gender: 'f', topics: ['home', 'places'],
      examples: [
        x('La vieja ____ sigue en pie.', 'chimenea', 'A velha chaminé continua de pé.'),
        x('Leemos junto a la ____.', 'chimenea', 'Lemos ao lado da lareira.'),
        x('Las ____ llenaban el cielo de humo.', 'chimeneas', 'As chaminés enchiam o céu de fumaça.', 'im'),
      ],
    }),
    s('maquinaria', 'noun', {
      definition: 'conjunto de aparatos que hacen un trabajo',
      definitionPt: 'conjunto de aparelhos que fazem um trabalho',
      translationPt: 'maquinário', english: 'machinery', gender: 'f', topics: ['work', 'descriptions'],
      examples: [
        x('La ____ pesa toneladas.', 'maquinaria', 'O maquinário pesa toneladas.'),
        x('Vendieron la ____ a Turquía.', 'maquinaria', 'Venderam o maquinário para a Turquia.', 'pp'),
        x('Engrasa la ____ cada lunes.', 'maquinaria', 'Lubrifica o maquinário toda segunda.'),
      ],
    }),
    s('empresarial', 'adjective', {
      definition: 'relacionado con las compañías y los negocios',
      definitionPt: 'relacionado com as companhias e os negócios',
      translationPt: 'empresarial', english: 'business (related)', topics: ['work'],
      examples: [
        x('Estudia gestión ____.', 'empresarial', 'Estuda gestão empresarial.'),
        x('Es una zona ____.', 'empresarial', 'É uma zona empresarial.'),
        x('Los grupos ____ apoyan la idea.', 'empresariales', 'Os grupos empresariais apoiam a ideia.'),
      ],
    }),
    s('ejecutivo', 'noun', {
      definition: 'persona con un cargo alto en una empresa',
      definitionPt: 'pessoa com um cargo alto numa empresa',
      translationPt: 'executivo', english: 'executive', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ come en diez minutos.', 'ejecutivo', 'O executivo come em dez minutos.'),
        x('Una ____ dejó todo por el surf.', 'ejecutiva', 'Uma executiva largou tudo pelo surfe.', 'pp', { wrong: ['periodista', 'dentista', 'cocinera'] }),
        x('Los ____ viajan en primera.', 'ejecutivos', 'Os executivos viajam na primeira classe.'),
      ],
    }),
    s('director', 'noun', {
      definition: 'persona que manda en una empresa, escuela u orquesta',
      definitionPt: 'pessoa que manda numa empresa, escola ou orquestra',
      translationPt: 'diretor', english: 'director, manager', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ barre su propio despacho.', 'director', 'O diretor varre a própria sala.'),
        x('La ____ conoce a todos por su nombre.', 'directora', 'A diretora conhece todos pelo nome.', 'p', { wrong: ['vecina', 'profesora', 'periodista'] }),
        x('Hablé con el ____ del colegio.', 'director', 'Falei com o diretor da escola.', 'pp'),
      ],
    }),
    s('sede', 'noun', {
      definition: 'lugar principal de una organización',
      definitionPt: 'lugar principal de uma organização',
      translationPt: 'sede', english: 'headquarters', gender: 'f', topics: ['work', 'places'],
      examples: [
        x('La ____ tiene treinta pisos.', 'sede', 'A sede tem trinta andares.'),
        x('Trasladaron la ____ a Bilbao.', 'sede', 'Transferiram a sede para Bilbao.', 'pp'),
        x('La ciudad fue ____ del mundial.', 'sede', 'A cidade foi sede da copa do mundo.', 'pp'),
      ],
    }),
    s('accionista', 'noun', {
      definition: 'persona que tiene una parte de una empresa',
      definitionPt: 'pessoa que tem uma parte de uma empresa',
      translationPt: 'acionista', english: 'shareholder', gender: 'm', topics: ['money', 'work'],
      examples: [
        x('Los ____ quieren más dinero.', 'accionistas', 'Os acionistas querem mais dinheiro.'),
        x('Mi tía es ____ del club.', 'accionista', 'Minha tia é acionista do clube.'),
        x('Un ____ votó en contra.', 'accionista', 'Um acionista votou contra.', 'pp'),
      ],
    }),
    s('inversor', 'noun', {
      definition: 'persona que pone dinero en un negocio para ganar más',
      definitionPt: 'pessoa que põe dinheiro num negócio para ganhar mais',
      translationPt: 'investidor', english: 'investor', gender: 'm', topics: ['money', 'work'],
      examples: [
        x('El ____ hizo una sola pregunta.', 'inversor', 'O investidor fez uma só pergunta.', 'pp'),
        x('Buscamos ____ pacientes.', 'inversores', 'Buscamos investidores pacientes.'),
        x('Una ____ creyó en ellos.', 'inversora', 'Uma investidora acreditou neles.', 'pp', { wrong: ['sobrina', 'escritora', 'vecina'] }),
      ],
    }),
    s('fusión', 'noun', {
      definition: 'unión de dos cosas o empresas en una',
      definitionPt: 'união de duas coisas ou empresas em uma',
      translationPt: 'fusão', english: 'merger; fusion', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ de los bancos asustó a todos.', 'fusión', 'A fusão dos bancos assustou todos.', 'pp'),
        x('Toca una ____ de jazz y flamenco.', 'fusión', 'Toca uma fusão de jazz e flamenco.'),
        x('Votaron contra la ____.', 'fusión', 'Votaram contra a fusão.', 'pp'),
      ],
    }),
    s('adquisición', 'noun', {
      definition: 'acción de comprar o conseguir algo',
      definitionPt: 'ação de comprar ou conseguir algo',
      translationPt: 'aquisição', english: 'acquisition', gender: 'f', topics: ['work', 'money'],
      synonyms: { compra: 'compra' },
      examples: [
        x('La ____ costó dos millones.', 'adquisición', 'A aquisição custou dois milhões.', 'pp'),
        x('Enseñó su última ____: un loro.', 'adquisición', 'Mostrou a sua última aquisição: um papagaio.', 'pp'),
        x('Estudian la ____ del lenguaje.', 'adquisición', 'Estudam a aquisição da linguagem.'),
      ],
    }),
    s('despido', 'noun', {
      definition: 'acción de echar a alguien de su trabajo',
      definitionPt: 'ação de mandar alguém embora do trabalho',
      translationPt: 'demissão', english: 'layoff, dismissal', gender: 'm', topics: ['work'],
      antonym: ['contratación', 'contratação'],
      examples: [
        x('El ____ llegó por correo.', 'despido', 'A demissão chegou por e-mail.', 'pp'),
        x('Protestan por los ____.', 'despidos', 'Protestam por causa das demissões.'),
        x('Fue un ____ injusto.', 'despido', 'Foi uma demissão injusta.', 'pp'),
      ],
    }),
    s('plantilla', 'noun', {
      definition: 'conjunto de trabajadores de una empresa; también, modelo para copiar',
      definitionPt: 'conjunto de funcionários de uma empresa; também, modelo para copiar',
      translationPt: 'quadro de funcionários; molde', english: 'staff; template', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ pasó de veinte a cien.', 'plantilla', 'O quadro de funcionários passou de vinte para cem.', 'pp'),
        x('Usa esta ____ para el dibujo.', 'plantilla', 'Use este molde para o desenho.', 'i'),
        x('Reunió a toda la ____.', 'plantilla', 'Reuniu todo o quadro de funcionários.', 'pp'),
      ],
    }),
    s('contratación', 'noun', {
      definition: 'acción de dar trabajo a alguien',
      definitionPt: 'ação de dar trabalho a alguém',
      translationPt: 'contratação', english: 'hiring', gender: 'f', topics: ['work'],
      antonym: ['despido', 'demissão'],
      examples: [
        x('La ____ subió en verano.', 'contratación', 'A contratação subiu no verão.', 'pp'),
        x('Se encarga de las ____.', 'contrataciones', 'Cuida das contratações.'),
        x('Congelaron la ____.', 'contratación', 'Congelaram a contratação.', 'pp'),
      ],
    }),
    s('entrevista', 'noun', {
      definition: 'conversación con preguntas para un trabajo o para la prensa',
      definitionPt: 'conversa com perguntas para um trabalho ou para a imprensa',
      translationPt: 'entrevista', english: 'interview', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('Mañana tengo una ____.', 'entrevista', 'Amanhã tenho uma entrevista.'),
        x('La ____ duró cinco minutos.', 'entrevista', 'A entrevista durou cinco minutos.', 'pp'),
        x('Dio cien ____ en un día.', 'entrevistas', 'Deu cem entrevistas em um dia.', 'pp'),
      ],
    }),
    s('entrevistar', 'verb', {
      definition: 'hacer preguntas a alguien para un trabajo o la prensa',
      definitionPt: 'fazer perguntas a alguém para um trabalho ou a imprensa',
      translationPt: 'entrevistar', english: 'to interview', topics: ['communication', 'work'],
      examples: [
        x('____ a cien candidatos.', 'Entrevistaron', 'Entrevistaram cem candidatos.', 'pp'),
        x('Me gusta ____ a gente mayor.', 'entrevistar', 'Gosto de entrevistar pessoas idosas.'),
        x('La periodista ____ a un pastor.', 'entrevista', 'A jornalista entrevista um pastor de ovelhas.'),
      ],
    }),
    s('ascenso', 'noun', {
      definition: 'subida a un puesto mejor o a un lugar más alto',
      definitionPt: 'subida a um cargo melhor ou a um lugar mais alto',
      translationPt: 'promoção (no trabalho); subida', english: 'promotion; climb', gender: 'm', topics: ['work'],
      antonym: ['descenso', 'descida'],
      examples: [
        x('Le dieron el ____ que merecía.', 'ascenso', 'Deram a ele a promoção que merecia.', 'pp'),
        x('El ____ al monte es duro.', 'ascenso', 'A subida ao monte é dura.'),
        x('Celebramos el ____ a primera.', 'ascenso', 'Comemoramos a subida à primeira divisão.', 'pp'),
      ],
    }),
    s('jubilación', 'noun', {
      definition: 'momento de dejar de trabajar por la edad; también, dinero que se cobra entonces',
      definitionPt: 'momento de parar de trabalhar pela idade; também, dinheiro que se recebe então',
      translationPt: 'aposentadoria', english: 'retirement; pension', gender: 'f', topics: ['work', 'time'],
      examples: [
        x('Le faltan dos años para la ____.', 'jubilación', 'Faltam dois anos para a aposentadoria dele.'),
        x('Cobra una ____ pequeña.', 'jubilación', 'Recebe uma aposentadoria pequena.'),
        x('En su ____ le regalaron una barca.', 'jubilación', 'Na aposentadoria lhe deram um barco.', 'pp'),
      ],
    }),
    s('jubilarse', 'verb', {
      definition: 'dejar de trabajar por la edad',
      definitionPt: 'parar de trabalhar pela idade',
      translationPt: 'aposentar-se', english: 'to retire', topics: ['work', 'time'],
      synonyms: { retirarse: 'retirar-se' },
      examples: [
        x('Mi padre se ____ ayer.', 'jubiló', 'Meu pai se aposentou ontem.', 'pp'),
        x('Nadie piensa en ____ a los veinte.', 'jubilarse', 'Ninguém pensa em se aposentar aos vinte.', 'inf'),
        x('Se ____ y se van al sur.', 'jubilan', 'Aposentam-se e vão para o sul.'),
      ],
    }),
    s('liderazgo', 'noun', {
      definition: 'capacidad de guiar a un grupo',
      definitionPt: 'capacidade de guiar um grupo',
      translationPt: 'liderança', english: 'leadership', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Su ____ es tranquilo.', 'liderazgo', 'A liderança dela é tranquila.'),
        x('Falta ____ en el equipo.', 'liderazgo', 'Falta liderança na equipe.'),
        x('Perdieron el ____ del sector.', 'liderazgo', 'Perderam a liderança do setor.', 'pp'),
      ],
    }),
    s('liderar', 'verb', {
      definition: 'ir al frente de un grupo o de una lista',
      definitionPt: 'ir à frente de um grupo ou de uma lista',
      translationPt: 'liderar', english: 'to lead', topics: ['work', 'actions'],
      synonyms: { encabezar: 'encabeçar' },
      examples: [
        x('____ un equipo de treinta personas.', 'Lidera', 'Lidera uma equipe de trinta pessoas.'),
        x('Una mujer ____ la protesta.', 'lideró', 'Uma mulher liderou o protesto.', 'pp'),
        x('Aprendió a ____ escuchando.', 'liderar', 'Aprendeu a liderar escutando.', 'pp'),
      ],
    }),
    s('estrategia', 'noun', {
      definition: 'plan para lograr un objetivo',
      definitionPt: 'plano para alcançar um objetivo',
      translationPt: 'estratégia', english: 'strategy', gender: 'f', topics: ['work', 'actions'],
      examples: [
        x('La ____ cabe en una servilleta.', 'estrategia', 'A estratégia cabe num guardanapo.'),
        x('Cambiaron de ____ a mitad del partido.', 'estrategia', 'Mudaram de estratégia no meio do jogo.', 'pp'),
        x('Probamos varias ____.', 'estrategias', 'Testamos várias estratégias.', 'pp'),
      ],
    }),
    s('estratégico', 'adjective', {
      definition: 'muy importante para lograr un objetivo',
      definitionPt: 'muito importante para alcançar um objetivo',
      translationPt: 'estratégico', english: 'strategic', topics: ['work', 'descriptions'],
      examples: [
        x('El puerto es un punto ____.', 'estratégico', 'O porto é um ponto estratégico.'),
        x('Fue una retirada ____.', 'estratégica', 'Foi uma retirada estratégica.', 'pp'),
        x('Eligieron tres países ____.', 'estratégicos', 'Escolheram três países estratégicos.', 'pp'),
      ],
    }),
    s('rendimiento', 'noun', {
      definition: 'resultado que da una persona, máquina o negocio',
      definitionPt: 'resultado que uma pessoa, máquina ou negócio dá',
      translationPt: 'desempenho, rendimento', english: 'performance, yield', gender: 'm', topics: ['work', 'descriptions'],
      examples: [
        x('Dormir mejora el ____.', 'rendimiento', 'Dormir melhora o desempenho.'),
        x('El ____ del motor bajó.', 'rendimiento', 'O desempenho do motor caiu.', 'pp'),
        x('Son fondos de alto ____.', 'rendimiento', 'São fundos de alto rendimento.'),
      ],
    }),
    s('productividad', 'noun', {
      definition: 'relación entre lo que se hace y el tiempo que se usa',
      definitionPt: 'relação entre o que se faz e o tempo que se usa',
      translationPt: 'produtividade', english: 'productivity', gender: 'f', topics: ['work'],
      examples: [
        x('La siesta aumenta la ____.', 'productividad', 'A soneca aumenta a produtividade.'),
        x('Miden la ____ cada mes.', 'productividad', 'Medem a produtividade todo mês.'),
        x('La ____ cayó en agosto.', 'productividad', 'A produtividade caiu em agosto.', 'pp'),
      ],
    }),
    s('competitivo', 'adjective', {
      definition: 'que quiere ganar siempre; también, capaz de luchar en el mercado',
      definitionPt: 'que quer ganhar sempre; também, capaz de lutar no mercado',
      translationPt: 'competitivo', english: 'competitive', topics: ['people', 'work'],
      examples: [
        x('Mi primo es muy ____.', 'competitivo', 'Meu primo é muito competitivo.'),
        x('Ofrecen precios ____.', 'competitivos', 'Oferecem preços competitivos.'),
        x('Es una industria ____.', 'competitiva', 'É uma indústria competitiva.'),
      ],
    }),
    s('eficacia', 'noun', {
      definition: 'capacidad de lograr el resultado que se busca',
      definitionPt: 'capacidade de alcançar o resultado que se busca',
      translationPt: 'eficácia', english: 'effectiveness', gender: 'f', topics: ['work', 'descriptions'],
      examples: [
        x('Dudan de la ____ del plan.', 'eficacia', 'Duvidam da eficácia do plano.'),
        x('Trabaja con ____ y sin ruido.', 'eficacia', 'Trabalha com eficácia e sem barulho.'),
        x('Demostraron la ____ de la vacuna.', 'eficacia', 'Demonstraram a eficácia da vacina.', 'pp'),
      ],
    }),
    s('iniciativa', 'noun', {
      definition: 'capacidad de empezar cosas sin que nadie lo pida; también, propuesta',
      definitionPt: 'capacidade de começar coisas sem que ninguém peça; também, proposta',
      translationPt: 'iniciativa', english: 'initiative', gender: 'f', topics: ['work', 'actions'],
      examples: [
        x('Buscan gente con ____.', 'iniciativa', 'Procuram gente com iniciativa.'),
        x('La ____ fue de los vecinos.', 'iniciativa', 'A iniciativa foi dos vizinhos.', 'pp'),
        x('Tomó la ____ y llamó.', 'iniciativa', 'Tomou a iniciativa e ligou.', 'pp'),
      ],
    }),
    s('emprender', 'verb', {
      definition: 'empezar algo difícil, como un negocio o un viaje',
      definitionPt: 'começar algo difícil, como um negócio ou uma viagem',
      translationPt: 'empreender', english: 'to undertake, to start a business', topics: ['actions', 'work'],
      examples: [
        x('____ el viaje sin mapa.', 'Emprendió', 'Empreendeu a viagem sem mapa.', 'pp'),
        x('Hace falta valor para ____.', 'emprender', 'É preciso coragem para empreender.'),
        x('Muchos ____ después de los cincuenta.', 'emprenden', 'Muitos empreendem depois dos cinquenta.'),
      ],
    }),
    s('quiebra', 'noun', {
      definition: 'situación de una empresa que no puede pagar',
      definitionPt: 'situação de uma empresa que não pode pagar',
      translationPt: 'falência', english: 'bankruptcy', gender: 'f', topics: ['money', 'work'],
      examples: [
        x('La fábrica está en ____.', 'quiebra', 'A fábrica está em falência.'),
        x('Evitaron la ____ por un mes.', 'quiebra', 'Evitaram a falência por um mês.', 'pp'),
        x('Hubo muchas ____ aquel año.', 'quiebras', 'Houve muitas falências naquele ano.', 'pp'),
      ],
    }),
    s('recorte', 'noun', {
      definition: 'reducción de dinero o gastos; también, trozo de papel cortado',
      definitionPt: 'redução de dinheiro ou gastos; também, pedaço de papel cortado',
      translationPt: 'corte; recorte', english: 'cutback; clipping', gender: 'm', topics: ['money', 'work'],
      examples: [
        x('Anunciaron ____ en sanidad.', 'recortes', 'Anunciaram cortes na saúde.', 'pp'),
        x('Guarda ____ de periódico.', 'recortes', 'Guarda recortes de jornal.'),
        x('El ____ afecta a los más jóvenes.', 'recorte', 'O corte afeta os mais jovens.'),
      ],
    }),
    s('reducción', 'noun', {
      definition: 'acción de hacer algo más pequeño',
      definitionPt: 'ação de tornar algo menor',
      translationPt: 'redução', english: 'reduction', gender: 'f', topics: ['descriptions', 'money'],
      antonym: ['aumento', 'aumento'],
      examples: [
        x('Pedimos una ____ del alquiler.', 'reducción', 'Pedimos uma redução do aluguel.'),
        x('La ____ de vino queda dulce.', 'reducción', 'A redução de vinho fica doce.'),
        x('Lograron una gran ____ del ruido.', 'reducción', 'Conseguiram uma grande redução do barulho.', 'pp'),
      ],
    }),
    s('cubierta', 'noun', {
      definition: 'piso superior de un barco; también, lo que tapa algo',
      definitionPt: 'piso superior de um navio; também, o que tampa algo',
      translationPt: 'convés; cobertura, capa', english: 'deck; cover', gender: 'f', topics: ['transport', 'descriptions'],
      examples: [
        x('Cenamos en la ____ del barco.', 'cubierta', 'Jantamos no convés do navio.', 'pp'),
        x('La ____ del museo es de titanio.', 'cubierta', 'A cobertura do museu é de titânio.'),
        x('El libro tiene la ____ rota.', 'cubierta', 'O livro está com a capa rasgada.'),
      ],
    }),
    s('corporativo', 'adjective', {
      definition: 'relacionado con una gran compañía',
      definitionPt: 'relacionado com uma grande companhia',
      translationPt: 'corporativo', english: 'corporate', topics: ['work'],
      examples: [
        x('La imagen ____ es un perro azul.', 'corporativa', 'A imagem corporativa é um cachorro azul.'),
        x('Odio las cenas ____.', 'corporativas', 'Odeio os jantares corporativos.'),
        x('Usa el correo ____.', 'corporativo', 'Use o e-mail corporativo.', 'i'),
      ],
    }),
    s('salario', 'noun', {
      definition: 'dinero que se gana cada mes por trabajar',
      definitionPt: 'dinheiro que se ganha todo mês por trabalhar',
      translationPt: 'salário', english: 'salary', gender: 'm', topics: ['money', 'work'],
      synonyms: { sueldo: 'salário' },
      examples: [
        x('El ____ no llega a fin de mes.', 'salario', 'O salário não chega ao fim do mês.'),
        x('Congelaron los ____.', 'salarios', 'Congelaram os salários.', 'pp'),
        x('Pidió el mismo ____ que ellos.', 'salario', 'Pediu o mesmo salário que eles.', 'pp'),
      ],
    }),
    s('directivo', 'noun', {
      definition: 'persona que forma parte del grupo que manda en una empresa',
      definitionPt: 'pessoa que faz parte do grupo que manda numa empresa',
      translationPt: 'dirigente, diretor', english: 'manager, senior executive', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Los ____ se subieron el sueldo.', 'directivos', 'Os dirigentes aumentaram o próprio salário.', 'pp'),
        x('Un ____ del club dimitió.', 'directivo', 'Um dirigente do clube renunciou.', 'pp'),
        x('La ____ más joven tiene treinta años.', 'directiva', 'A dirigente mais jovem tem trinta anos.', 'p', { wrong: ['dentista', 'cocinera', 'abogada'] }),
      ],
    }),
    s('sindical', 'adjective', {
      definition: 'relacionado con las asociaciones de trabajadores',
      definitionPt: 'relacionado com as associações de trabalhadores',
      translationPt: 'sindical', english: 'union (related)', topics: ['work'],
      examples: [
        x('Fue líder ____ veinte años.', 'sindical', 'Foi líder sindical por vinte anos.', 'pp'),
        x('La lucha ____ cambió la ciudad.', 'sindical', 'A luta sindical mudou a cidade.', 'pp'),
        x('Convocan reuniones ____.', 'sindicales', 'Convocam reuniões sindicais.'),
      ],
    }),
    s('organismo', 'noun', {
      definition: 'ser vivo; también, institución pública',
      definitionPt: 'ser vivo; também, instituição pública',
      translationPt: 'organismo; órgão', english: 'organism; agency', gender: 'm', topics: ['nature', 'work'],
      examples: [
        x('El ____ necesita agua.', 'organismo', 'O organismo precisa de água.'),
        x('Trabaja en un ____ internacional.', 'organismo', 'Trabalha num órgão internacional.'),
        x('Son ____ muy pequeños.', 'organismos', 'São organismos muito pequenos.'),
      ],
    }),
    s('gestión', 'noun', {
      definition: 'acción de organizar y dirigir algo; también, trámite',
      definitionPt: 'ação de organizar e dirigir algo; também, trâmite',
      translationPt: 'gestão; trâmite', english: 'management; paperwork', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ del museo es pública.', 'gestión', 'A gestão do museu é pública.'),
        x('Tengo que hacer unas ____.', 'gestiones', 'Tenho que resolver umas coisas burocráticas.'),
        x('Una mala ____ hundió la empresa.', 'gestión', 'Uma má gestão afundou a empresa.', 'pp'),
      ],
    }),
    s('gestionar', 'verb', {
      definition: 'organizar y dirigir algo, o hacer trámites',
      definitionPt: 'organizar e dirigir algo, ou fazer trâmites',
      translationPt: 'gerir, administrar', english: 'to manage', topics: ['work', 'actions'],
      synonyms: { administrar: 'administrar' },
      examples: [
        x('____ tres hoteles ella sola.', 'Gestiona', 'Administra três hotéis sozinha.'),
        x('Aprendí a ____ mi tiempo.', 'gestionar', 'Aprendi a administrar o meu tempo.', 'pp'),
        x('____ el visado en un día.', 'Gestionaron', 'Resolveram o visto em um dia.', 'pp'),
      ],
    }),
    s('financiar', 'verb', {
      definition: 'dar el dinero necesario para algo',
      definitionPt: 'dar o dinheiro necessário para algo',
      translationPt: 'financiar', english: 'to finance', topics: ['money', 'work'],
      examples: [
        x('El banco ____ la obra.', 'financió', 'O banco financiou a obra.', 'pp'),
        x('Vendió su coche para ____ el disco.', 'financiar', 'Vendeu o carro para financiar o disco.', 'inf'),
        x('La ciudad ____ el festival.', 'financia', 'A cidade financia o festival.'),
      ],
    }),
    s('corporación', 'noun', {
      definition: 'empresa muy grande',
      definitionPt: 'empresa muito grande',
      translationPt: 'corporação', english: 'corporation', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ compró el astillero.', 'corporación', 'A corporação comprou o estaleiro.', 'pp'),
        x('Trabaja para una ____ coreana.', 'corporación', 'Trabalha para uma corporação coreana.'),
        x('Las ____ pagan pocos impuestos.', 'corporaciones', 'As corporações pagam poucos impostos.'),
      ],
    }),
    s('asesor', 'noun', {
      definition: 'persona que da consejos profesionales',
      definitionPt: 'pessoa que dá conselhos profissionais',
      translationPt: 'assessor, consultor', english: 'adviser', gender: 'm', topics: ['work', 'communication'],
      synonyms: { consejero: 'conselheiro' },
      examples: [
        x('El ____ cobra por hora.', 'asesor', 'O consultor cobra por hora.'),
        x('Mi ____ me dijo que esperara.', 'asesora', 'Minha consultora me disse para esperar.', 'pp', { wrong: ['enfermera', 'viajera', 'vendedora'] }),
        x('Tiene tres ____ y no escucha a ninguno.', 'asesores', 'Tem três assessores e não escuta nenhum.'),
      ],
    }),
    s('contador', 'noun', {
      definition: 'aparato que mide agua, luz o gas; en América Latina, persona que lleva las cuentas',
      definitionPt: 'aparelho que mede água, luz ou gás; na América Latina, pessoa que cuida das contas',
      translationPt: 'medidor; contador', english: 'meter; accountant', gender: 'm', topics: ['home', 'work'],
      examples: [
        x('El ____ de la luz gira muy rápido.', 'contador', 'O medidor de luz gira muito rápido.'),
        x('Mi ____ vive en Bogotá.', 'contador', 'Meu contador mora em Bogotá.'),
        x('Hay un ____ por piso.', 'contador', 'Há um medidor por andar.'),
      ],
    }),
    s('pabellón', 'noun', {
      definition: 'edificio grande para ferias o deportes',
      definitionPt: 'edifício grande para feiras ou esportes',
      translationPt: 'pavilhão, ginásio', english: 'pavilion, sports hall', gender: 'm', topics: ['places'],
      examples: [
        x('La feria ocupa cuatro ____.', 'pabellones', 'A feira ocupa quatro pavilhões.'),
        x('Jugamos en el ____ del colegio.', 'pabellón', 'Jogamos no ginásio da escola.'),
        x('El ____ se llenó en una hora.', 'pabellón', 'O pavilhão encheu em uma hora.', 'pp'),
      ],
    }),
    s('progresivamente', 'adverb', {
      definition: 'poco a poco, por etapas',
      definitionPt: 'pouco a pouco, por etapas',
      translationPt: 'progressivamente', english: 'progressively, gradually', topics: ['time'],
      synonyms: { gradualmente: 'gradualmente' }, antonym: ['de golpe', 'de repente'],
      examples: [
        x('La ría se limpió ____.', 'progresivamente', 'O estuário foi limpo progressivamente.', 'pp'),
        x('Subió el volumen ____.', 'progresivamente', 'Aumentou o volume progressivamente.', 'pp'),
        x('Los hornos cerraron ____.', 'progresivamente', 'Os fornos fecharam progressivamente.', 'pp'),
      ],
    }),
    s('currículum', 'noun', {
      definition: 'documento con tus estudios y trabajos',
      definitionPt: 'documento com os seus estudos e trabalhos',
      translationPt: 'currículo', english: 'résumé', gender: 'm', topics: ['work', 'communication'],
      examples: [
        x('Mandé mi ____ a diez sitios.', 'currículum', 'Mandei meu currículo a dez lugares.', 'pp'),
        x('Su ____ ocupa una página.', 'currículum', 'O currículo dela ocupa uma página.'),
        x('Actualiza tu ____ cada año.', 'currículum', 'Atualize o seu currículo todo ano.', 'i'),
      ],
    }),
    s('astillero', 'noun', {
      definition: 'lugar donde se construyen barcos',
      definitionPt: 'lugar onde se constroem navios',
      translationPt: 'estaleiro', english: 'shipyard', gender: 'm', topics: ['places', 'work'],
      examples: [
        x('Mi abuelo trabajó en el ____.', 'astillero', 'Meu avô trabalhou no estaleiro.', 'pp'),
        x('El ____ cerró en los ochenta.', 'astillero', 'O estaleiro fechou nos anos oitenta.', 'pp'),
        x('La sirena de los ____ marcaba la hora.', 'astilleros', 'A sirene dos estaleiros marcava a hora.', 'im'),
      ],
    }),
    s('profesionalmente', 'adverb', {
      definition: 'como trabajo, o de forma seria y experta',
      definitionPt: 'como trabalho, ou de forma séria e experiente',
      translationPt: 'profissionalmente', english: 'professionally', topics: ['work'],
      examples: [
        x('Baila ____ desde niña.', 'profesionalmente', 'Dança profissionalmente desde menina.'),
        x('Respondió muy ____.', 'profesionalmente', 'Respondeu muito profissionalmente.', 'pp'),
        x('Ha crecido mucho ____.', 'profesionalmente', 'Cresceu muito profissionalmente.'),
      ],
    }),
    s('reconversión', 'noun', {
      definition: 'cambio profundo de una industria o de una zona',
      definitionPt: 'mudança profunda de uma indústria ou de uma região',
      translationPt: 'reconversão, reestruturação', english: 'restructuring, conversion', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ dejó a miles sin trabajo.', 'reconversión', 'A reconversão deixou milhares sem trabalho.', 'pp'),
        x('Bilbao es ejemplo de ____.', 'reconversión', 'Bilbao é exemplo de reconversão.'),
        x('Pagó cara la ____ industrial.', 'reconversión', 'Pagou caro a reconversão industrial.', 'pp'),
      ],
    }),
    s('emprendedor', 'noun', {
      definition: 'persona que crea su propio negocio',
      definitionPt: 'pessoa que cria o próprio negócio',
      translationPt: 'empreendedor', english: 'entrepreneur', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ fracasó tres veces.', 'emprendedor', 'O empreendedor fracassou três vezes.', 'pp'),
        x('Una ____ vende algas fritas.', 'emprendedora', 'Uma empreendedora vende algas fritas.', 'p', { wrong: ['sobrina', 'escritora', 'vecina'] }),
        x('Dan ayudas a jóvenes ____.', 'emprendedores', 'Dão auxílios a jovens empreendedores.'),
      ],
    }),
  ],
  ...bilbaoTalk,
}
