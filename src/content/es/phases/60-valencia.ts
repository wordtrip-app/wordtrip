import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { valenciaTalk } from '../phrases/b2-valencia.ts'

// City 60: Valencia. The City of Arts and Sciences: science and technology.

const s = spanishSense('B2')

export const phase60: Phase = {
  id: 'es:b2:10',
  number: 60,
  cefr: 'B2',
  city: 'Valência',
  region: 'Espanha',
  arrival: 'Prédios brancos que parecem naves pousadas na água, laranjeiras na rua e paella ao meio-dia (nunca à noite!). No laboratório da universidade, um robô tenta aprender a cozinhar arroz. O arroz está ganhando.',
  senses: [
    s('avance', 'noun', {
      definition: 'progreso; también, trozo de una película o noticia que se muestra antes',
      definitionPt: 'progresso; também, trecho de um filme ou notícia que se mostra antes',
      translationPt: 'avanço; trailer', english: 'advance; preview', gender: 'm', topics: ['descriptions', 'hobbies'],
      synonyms: { progreso: 'progresso' }, antonym: ['retroceso', 'retrocesso'],
      examples: [
        x('Es un gran ____ para la medicina.', 'avance', 'É um grande avanço para a medicina.'),
        x('Vimos el ____ de la película.', 'avance', 'Vimos o trailer do filme.', 'pp'),
        x('Los ____ llegan cada semana.', 'avances', 'Os avanços chegam toda semana.'),
      ],
    }),
    s('innovación', 'noun', {
      definition: 'idea o producto nuevo que mejora algo',
      definitionPt: 'ideia ou produto novo que melhora algo',
      translationPt: 'inovação', english: 'innovation', gender: 'f', topics: ['work', 'descriptions'],
      examples: [
        x('La ____ empieza con una pregunta tonta.', 'innovación', 'A inovação começa com uma pergunta boba.'),
        x('Invierten mucho en ____.', 'innovación', 'Investem muito em inovação.'),
        x('Esa cafetera no es una ____.', 'innovación', 'Essa cafeteira não é uma inovação.'),
      ],
    }),
    s('prototipo', 'noun', {
      definition: 'primer modelo de un producto, para probarlo',
      definitionPt: 'primeiro modelo de um produto, para testá-lo',
      translationPt: 'protótipo', english: 'prototype', gender: 'm', topics: ['work', 'descriptions'],
      examples: [
        x('El ____ explotó dos veces.', 'prototipo', 'O protótipo explodiu duas vezes.', 'pp'),
        x('Mañana presentan el ____.', 'prototipo', 'Amanhã apresentam o protótipo.'),
        x('Guardan los ____ en el sótano.', 'prototipos', 'Guardam os protótipos no porão.'),
      ],
    }),
    s('dispositivo', 'noun', {
      definition: 'aparato o mecanismo para una función concreta',
      definitionPt: 'aparelho ou mecanismo para uma função específica',
      translationPt: 'dispositivo', english: 'device', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Conecta el ____ al teléfono.', 'dispositivo', 'Conecte o dispositivo ao telefone.', 'i'),
        x('Tengo cuatro ____ y ninguno carga.', 'dispositivos', 'Tenho quatro dispositivos e nenhum carrega.'),
        x('El ____ mide el azúcar en la sangre.', 'dispositivo', 'O dispositivo mede o açúcar no sangue.'),
      ],
    }),
    s('programar', 'verb', {
      definition: 'escribir instrucciones para una máquina; también, planear algo para una fecha',
      definitionPt: 'escrever instruções para uma máquina; também, planejar algo para uma data',
      translationPt: 'programar', english: 'to program, to schedule', topics: ['work', 'time'],
      examples: [
        x('Aprendió a ____ a los diez años.', 'programar', 'Aprendeu a programar aos dez anos.', 'inf'),
        x('____ la reunión para el lunes.', 'Programaron', 'Programaram a reunião para segunda.', 'pp'),
        x('____ la lavadora para la noche.', 'Programa', 'Programe a máquina de lavar para a noite.', 'i'),
      ],
    }),
    s('aplicación', 'noun', {
      definition: 'programa para el teléfono; también, uso práctico de algo',
      definitionPt: 'programa para o telefone; também, uso prático de algo',
      translationPt: 'aplicativo; aplicação', english: 'app; application', gender: 'f', topics: ['descriptions', 'communication'],
      examples: [
        x('Baja la ____, es gratis.', 'aplicación', 'Baixe o aplicativo, é grátis.', 'i'),
        x('Esta teoría no tiene ____ práctica.', 'aplicación', 'Esta teoria não tem aplicação prática.'),
        x('Borré treinta ____ que no usaba.', 'aplicaciones', 'Apaguei trinta aplicativos que não usava.', 'pp'),
      ],
    }),
    s('actualizar', 'verb', {
      definition: 'poner algo al día con datos o versiones nuevas',
      definitionPt: 'pôr algo em dia com dados ou versões novas',
      translationPt: 'atualizar', english: 'to update', topics: ['actions'],
      examples: [
        x('¿Has ____ el teléfono?', 'actualizado', 'Você atualizou o telefone?'),
        x('____ la página cada hora.', 'Actualizan', 'Atualizam a página a cada hora.'),
        x('Tengo que ____ mi currículum.', 'actualizar', 'Tenho que atualizar o meu currículo.', 'inf'),
      ],
    }),
    s('descargar', 'verb', {
      definition: 'pasar un archivo de internet a tu aparato; también, sacar una carga',
      definitionPt: 'passar um arquivo da internet para o seu aparelho; também, tirar uma carga',
      translationPt: 'baixar; descarregar', english: 'to download; to unload', topics: ['actions'],
      synonyms: { bajar: 'baixar' }, antonym: ['subir', 'subir'],
      examples: [
        x('____ el mapa antes de salir.', 'Descargué', 'Baixei o mapa antes de sair.', 'pp'),
        x('____ el camión de naranjas.', 'Descargan', 'Descarregam o caminhão de laranjas.'),
        x('El teléfono se ____ muy rápido.', 'descarga', 'O telefone descarrega muito rápido.'),
      ],
    }),
    s('usuario', 'noun', {
      definition: 'persona que usa un servicio o una máquina',
      definitionPt: 'pessoa que usa um serviço ou uma máquina',
      translationPt: 'usuário', english: 'user', gender: 'm', topics: ['people'],
      examples: [
        x('Escriba su nombre de ____.', 'usuario', 'Escreva o seu nome de usuário.', 'i'),
        x('La web tiene un millón de ____.', 'usuarios', 'O site tem um milhão de usuários.'),
        x('Una ____ encontró el fallo.', 'usuaria', 'Uma usuária encontrou a falha.', 'pp', { wrong: ['profesora', 'periodista', 'dentista'] }),
      ],
    }),
    s('contraseña', 'noun', {
      definition: 'palabra secreta para entrar en una cuenta',
      definitionPt: 'palavra secreta para entrar numa conta',
      translationPt: 'senha', english: 'password', gender: 'f', topics: ['communication'],
      examples: [
        x('Olvidé la ____ otra vez.', 'contraseña', 'Esqueci a senha de novo.', 'pp'),
        x('No compartas tu ____.', 'contraseña', 'Não compartilhe a sua senha.', 's'),
        x('¿Cuál es la ____ del wifi?', 'contraseña', 'Qual é a senha do wi-fi?'),
      ],
    }),
    s('servidor', 'noun', {
      definition: 'máquina que guarda y envía datos a otras',
      definitionPt: 'máquina que guarda e envia dados a outras',
      translationPt: 'servidor', english: 'server', gender: 'm', topics: ['descriptions'],
      examples: [
        x('El ____ está en Irlanda.', 'servidor', 'O servidor está na Irlanda.'),
        x('Se cayó el ____ y nadie trabajó.', 'servidor', 'O servidor caiu e ninguém trabalhou.', 'pp'),
        x('Enfrían los ____ con agua de mar.', 'servidores', 'Resfriam os servidores com água do mar.'),
      ],
    }),
    s('enlace', 'noun', {
      definition: 'dirección en la que haces clic para ir a otra página; también, unión',
      definitionPt: 'endereço em que você clica para ir a outra página; também, união',
      translationPt: 'link; ligação', english: 'link', gender: 'm', topics: ['communication'],
      examples: [
        x('Te mando el ____.', 'enlace', 'Vou te mandar o link.'),
        x('No abras ese ____, es una trampa.', 'enlace', 'Não abra esse link, é uma armadilha.', 's'),
        x('Los ____ ya no funcionan.', 'enlaces', 'Os links já não funcionam.'),
      ],
    }),
    s('fallo', 'noun', {
      definition: 'error o defecto; también, decisión de un juez',
      definitionPt: 'erro ou defeito; também, decisão de um juiz',
      translationPt: 'falha; sentença', english: 'fault; ruling', gender: 'm', topics: ['descriptions'],
      synonyms: { error: 'erro' }, antonym: ['acierto', 'acerto'],
      examples: [
        x('Hubo un ____ en el sistema.', 'fallo', 'Houve uma falha no sistema.', 'pp'),
        x('Fue un ____ mío, lo siento.', 'fallo', 'Foi uma falha minha, desculpe.', 'pp'),
        x('El juez leyó el ____.', 'fallo', 'O juiz leu a sentença.', 'pp'),
      ],
    }),
    s('batería', 'noun', {
      definition: 'pieza que guarda la electricidad de un aparato; también, instrumento de percusión',
      definitionPt: 'peça que guarda a eletricidade de um aparelho; também, instrumento de percussão',
      translationPt: 'bateria', english: 'battery; drums', gender: 'f', topics: ['descriptions', 'music'],
      examples: [
        x('Me queda un tres por ciento de ____.', 'batería', 'Tenho três por cento de bateria.'),
        x('Mi vecino toca la ____.', 'batería', 'Meu vizinho toca bateria.'),
        x('La ____ nueva dura dos días.', 'batería', 'A bateria nova dura dois dias.'),
      ],
    }),
    s('cargador', 'noun', {
      definition: 'aparato para dar electricidad al teléfono',
      definitionPt: 'aparelho para dar eletricidade ao telefone',
      translationPt: 'carregador', english: 'charger', gender: 'm', topics: ['descriptions'],
      examples: [
        x('¿Me prestas tu ____?', 'cargador', 'Você me empresta o seu carregador?'),
        x('Dejé el ____ en el hotel.', 'cargador', 'Deixei o carregador no hotel.', 'pp'),
        x('Venden ____ en el aeropuerto.', 'cargadores', 'Vendem carregadores no aeroporto.'),
      ],
    }),
    s('conexión', 'noun', {
      definition: 'unión entre dos cosas, aparatos o vuelos',
      definitionPt: 'união entre duas coisas, aparelhos ou voos',
      translationPt: 'conexão', english: 'connection', gender: 'f', topics: ['descriptions', 'transport'],
      examples: [
        x('La ____ es lenta por la noche.', 'conexión', 'A conexão é lenta à noite.'),
        x('Perdí la ____ en Madrid.', 'conexión', 'Perdi a conexão em Madri.', 'pp'),
        x('Hay una ____ especial entre ellos.', 'conexión', 'Há uma conexão especial entre eles.'),
      ],
    }),
    s('célula', 'noun', {
      definition: 'la parte más pequeña de un ser vivo',
      definitionPt: 'a menor parte de um ser vivo',
      translationPt: 'célula', english: 'cell', gender: 'f', topics: ['health', 'nature'],
      examples: [
        x('Una ____ se divide en dos.', 'célula', 'Uma célula se divide em duas.'),
        x('Vimos ____ de cebolla.', 'células', 'Vimos células de cebola.', 'pp'),
        x('La ____ es pequeña, pero complicada.', 'célula', 'A célula é pequena, mas complicada.'),
      ],
    }),
    s('molécula', 'noun', {
      definition: 'grupo de átomos unidos',
      definitionPt: 'grupo de átomos unidos',
      translationPt: 'molécula', english: 'molecule', gender: 'f', topics: ['nature'],
      examples: [
        x('El agua es una ____ sencilla.', 'molécula', 'A água é uma molécula simples.'),
        x('Descubrieron una ____ en el espacio.', 'molécula', 'Descobriram uma molécula no espaço.', 'pp'),
        x('Las ____ se mueven con el calor.', 'moléculas', 'As moléculas se movem com o calor.'),
      ],
    }),
    s('átomo', 'noun', {
      definition: 'parte pequeñísima de la materia, con un núcleo',
      definitionPt: 'parte pequeníssima da matéria, com um núcleo',
      translationPt: 'átomo', english: 'atom', gender: 'm', topics: ['nature'],
      examples: [
        x('Todo está hecho de ____.', 'átomos', 'Tudo é feito de átomos.'),
        x('Dividieron el ____ en un laboratorio.', 'átomo', 'Dividiram o átomo num laboratório.', 'pp'),
        x('Un ____ está casi vacío por dentro.', 'átomo', 'Um átomo é quase vazio por dentro.'),
      ],
    }),
    s('genético', 'adjective', {
      definition: 'de los genes que pasan de padres a hijos',
      definitionPt: 'dos genes que passam de pais para filhos',
      translationPt: 'genético', english: 'genetic', topics: ['health'],
      examples: [
        x('Es una enfermedad ____.', 'genética', 'É uma doença genética.'),
        x('El mal humor es ____ en mi familia.', 'genético', 'O mau humor é genético na minha família.'),
        x('Hicieron estudios ____ del arroz.', 'genéticos', 'Fizeram estudos genéticos do arroz.', 'pp'),
      ],
    }),
    s('ADN', 'noun', {
      definition: 'molécula que guarda la información de cada ser vivo',
      definitionPt: 'molécula que guarda a informação de cada ser vivo',
      translationPt: 'DNA', english: 'DNA', gender: 'm', topics: ['health', 'nature'],
      examples: [
        x('El ____ demostró que eran primos.', 'ADN', 'O DNA provou que eram primos.', 'pp'),
        x('Compartimos ____ con los plátanos.', 'ADN', 'Compartilhamos DNA com as bananas.'),
        x('Encontraron ____ en la taza.', 'ADN', 'Encontraram DNA na xícara.', 'pp'),
      ],
    }),
    s('verificar', 'verb', {
      definition: 'comprobar que algo es verdad o funciona',
      definitionPt: 'conferir que algo é verdade ou funciona',
      translationPt: 'verificar', english: 'to verify', topics: ['actions'],
      synonyms: { comprobar: 'conferir' },
      examples: [
        x('____ los datos antes de publicar.', 'Verifica', 'Verifique os dados antes de publicar.', 'i'),
        x('____ mi identidad dos veces.', 'Verificaron', 'Verificaram a minha identidade duas vezes.', 'pp'),
        x('Falta ____ el resultado.', 'verificar', 'Falta verificar o resultado.', 'inf'),
      ],
    }),
    s('automático', 'adjective', {
      definition: 'que funciona solo',
      definitionPt: 'que funciona sozinho',
      translationPt: 'automático', english: 'automatic', topics: ['descriptions'],
      antonym: ['manual', 'manual'],
      examples: [
        x('La puerta es ____.', 'automática', 'A porta é automática.'),
        x('Contesté en modo ____.', 'automático', 'Respondi no modo automático.', 'pp'),
        x('Instalaron riegos ____.', 'automáticos', 'Instalaram irrigações automáticas.', 'pp'),
      ],
    }),
    s('avanzado', 'adjective', {
      definition: 'que está en un nivel alto o moderno',
      definitionPt: 'que está num nível alto ou moderno',
      translationPt: 'avançado', english: 'advanced', topics: ['descriptions'],
      antonym: ['básico', 'básico'],
      examples: [
        x('Estoy en el nivel ____.', 'avanzado', 'Estou no nível avançado.'),
        x('Es una tecnología muy ____.', 'avanzada', 'É uma tecnologia muito avançada.'),
        x('A una hora ____ seguían bailando.', 'avanzada', 'Tarde da noite ainda dançavam.', 'im'),
      ],
    }),
    s('eficiente', 'adjective', {
      definition: 'que hace bien su trabajo sin gastar de más',
      definitionPt: 'que faz bem o seu trabalho sem gastar a mais',
      translationPt: 'eficiente', english: 'efficient', topics: ['work', 'descriptions'],
      examples: [
        x('Es una lavadora ____.', 'eficiente', 'É uma lavadora eficiente.'),
        x('Buscan métodos más ____.', 'eficientes', 'Procuram métodos mais eficientes.'),
        x('Mi abuela es más ____ que tu robot.', 'eficiente', 'Minha avó é mais eficiente que o seu robô.'),
      ],
    }),
    s('revolucionario', 'adjective', {
      definition: 'que cambia todo por completo',
      definitionPt: 'que muda tudo por completo',
      translationPt: 'revolucionário', english: 'revolutionary', topics: ['descriptions'],
      examples: [
        x('Fue un invento ____.', 'revolucionario', 'Foi um invento revolucionário.', 'pp'),
        x('Tuvo una idea ____ en la ducha.', 'revolucionaria', 'Teve uma ideia revolucionária no chuveiro.', 'pp'),
        x('Son líderes ____.', 'revolucionarios', 'São líderes revolucionários.'),
      ],
    }),
    s('automáticamente', 'adverb', {
      definition: 'sin que nadie haga nada',
      definitionPt: 'sem que ninguém faça nada',
      translationPt: 'automaticamente', english: 'automatically', topics: ['descriptions'],
      examples: [
        x('La luz se apaga ____.', 'automáticamente', 'A luz se apaga automaticamente.'),
        x('El dinero entra ____ en la cuenta.', 'automáticamente', 'O dinheiro entra automaticamente na conta.'),
        x('Dije que sí ____.', 'automáticamente', 'Eu disse que sim automaticamente.', 'pp'),
      ],
    }),
    s('técnicamente', 'adverb', {
      definition: 'según las reglas exactas o la técnica',
      definitionPt: 'segundo as regras exatas ou a técnica',
      translationPt: 'tecnicamente', english: 'technically', topics: ['descriptions', 'communication'],
      examples: [
        x('____, el tomate es una fruta.', 'Técnicamente', 'Tecnicamente, o tomate é uma fruta.'),
        x('Es ____ posible, pero caro.', 'técnicamente', 'É tecnicamente possível, mas caro.'),
        x('____ no mentí.', 'Técnicamente', 'Tecnicamente eu não menti.', 'pp'),
      ],
    }),
    s('procesar', 'verb', {
      definition: 'trabajar con datos o materias para obtener un resultado',
      definitionPt: 'trabalhar com dados ou matérias para obter um resultado',
      translationPt: 'processar', english: 'to process', topics: ['actions', 'work'],
      examples: [
        x('La máquina ____ mil datos por segundo.', 'procesa', 'A máquina processa mil dados por segundo.'),
        x('Necesito tiempo para ____ la noticia.', 'procesar', 'Preciso de tempo para processar a notícia.', 'inf'),
        x('____ las naranjas en esta fábrica.', 'Procesan', 'Processam as laranjas nesta fábrica.'),
      ],
    }),
    s('almacenar', 'verb', {
      definition: 'guardar cosas o datos en cantidad',
      definitionPt: 'guardar coisas ou dados em quantidade',
      translationPt: 'armazenar', english: 'to store', topics: ['actions'],
      synonyms: { guardar: 'guardar' },
      examples: [
        x('____ el arroz en sacos.', 'Almacenan', 'Armazenam o arroz em sacos.'),
        x('El robot ____ todas las recetas.', 'almacena', 'O robô armazena todas as receitas.'),
        x('No hay espacio para ____ más fotos.', 'almacenar', 'Não há espaço para armazenar mais fotos.', 'inf'),
      ],
    }),
    s('virtual', 'adjective', {
      definition: 'que existe solo en un ordenador o en internet',
      definitionPt: 'que existe só num computador ou na internet',
      translationPt: 'virtual', english: 'virtual', topics: ['descriptions'],
      antonym: ['real', 'real'],
      examples: [
        x('Hicimos una visita ____ al museo.', 'virtual', 'Fizemos uma visita virtual ao museu.', 'pp'),
        x('Tiene más amigos ____ que reales.', 'virtuales', 'Tem mais amigos virtuais que reais.'),
        x('Me mareé con la realidad ____.', 'virtual', 'Fiquei tonto com a realidade virtual.', 'pp'),
      ],
    }),
    s('biológico', 'adjective', {
      definition: 'de los seres vivos',
      definitionPt: 'dos seres vivos',
      translationPt: 'biológico', english: 'biological', topics: ['nature', 'health'],
      examples: [
        x('Conoció a su padre ____.', 'biológico', 'Conheceu o seu pai biológico.', 'pp'),
        x('Es un proceso ____ normal.', 'biológico', 'É um processo biológico normal.'),
        x('Guardan muestras ____ en frío.', 'biológicas', 'Guardam amostras biológicas no frio.'),
      ],
    }),
    s('evolución', 'noun', {
      definition: 'cambio lento y continuo',
      definitionPt: 'mudança lenta e contínua',
      translationPt: 'evolução', english: 'evolution', gender: 'f', topics: ['nature', 'time'],
      examples: [
        x('La ____ tardó millones de años.', 'evolución', 'A evolução levou milhões de anos.', 'pp'),
        x('El médico sigue la ____ del paciente.', 'evolución', 'O médico acompanha a evolução do paciente.'),
        x('La ____ de los precios preocupa.', 'evolución', 'A evolução dos preços preocupa.'),
      ],
    }),
    s('aparato', 'noun', {
      definition: 'máquina o instrumento',
      definitionPt: 'máquina ou instrumento',
      translationPt: 'aparelho', english: 'device, appliance', gender: 'm', topics: ['descriptions', 'home'],
      synonyms: { máquina: 'máquina' },
      examples: [
        x('Este ____ hace un ruido raro.', 'aparato', 'Este aparelho faz um barulho estranho.'),
        x('Desenchufa los ____ antes de viajar.', 'aparatos', 'Tire os aparelhos da tomada antes de viajar.', 'i'),
        x('Lleva ____ en los dientes.', 'aparato', 'Usa aparelho nos dentes.'),
      ],
    }),
    s('computadora', 'noun', {
      definition: 'máquina para escribir, calcular y navegar (América)',
      definitionPt: 'máquina para escrever, calcular e navegar (América)',
      translationPt: 'computador', english: 'computer', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Mi ____ es del siglo pasado.', 'computadora', 'Meu computador é do século passado.'),
        x('Apagó la ____ sin guardar nada.', 'computadora', 'Desligou o computador sem salvar nada.', 'pp'),
        x('Hay veinte ____ en el aula.', 'computadoras', 'Há vinte computadores na sala.'),
      ],
      note: 'Na Espanha se diz el ordenador.',
    }),
    s('fórmula', 'noun', {
      definition: 'conjunto de símbolos o pasos para obtener un resultado',
      definitionPt: 'conjunto de símbolos ou passos para obter um resultado',
      translationPt: 'fórmula', english: 'formula', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Escribió la ____ en una servilleta.', 'fórmula', 'Escreveu a fórmula num guardanapo.', 'pp'),
        x('No hay una ____ para ser feliz.', 'fórmula', 'Não há uma fórmula para ser feliz.'),
        x('Memoricé todas las ____.', 'fórmulas', 'Memorizei todas as fórmulas.', 'pp'),
      ],
    }),
    s('cerebral', 'adjective', {
      definition: 'del órgano con el que pensamos',
      definitionPt: 'do órgão com que pensamos',
      translationPt: 'cerebral', english: 'cerebral, brain', topics: ['health'],
      examples: [
        x('Estudian la actividad ____ al soñar.', 'cerebral', 'Estudam a atividade cerebral ao sonhar.'),
        x('Sufrió un daño ____.', 'cerebral', 'Sofreu um dano cerebral.', 'pp'),
        x('Las funciones ____ cambian con la edad.', 'cerebrales', 'As funções cerebrais mudam com a idade.'),
      ],
    }),
    s('función', 'noun', {
      definition: 'trabajo o utilidad de algo; también, espectáculo',
      definitionPt: 'trabalho ou utilidade de algo; também, espetáculo',
      translationPt: 'função; sessão', english: 'function; show', gender: 'f', topics: ['descriptions', 'hobbies'],
      examples: [
        x('¿Qué ____ tiene este botón?', 'función', 'Que função tem este botão?'),
        x('La ____ empieza a las ocho.', 'función', 'A sessão começa às oito.'),
        x('Cumple dos ____ a la vez.', 'funciones', 'Cumpre duas funções ao mesmo tempo.'),
      ],
    }),
    s('núcleo', 'noun', {
      definition: 'parte central de algo',
      definitionPt: 'parte central de algo',
      translationPt: 'núcleo', english: 'nucleus, core', gender: 'm', topics: ['nature', 'descriptions'],
      synonyms: { centro: 'centro' },
      examples: [
        x('El ____ de la Tierra está ardiendo.', 'núcleo', 'O núcleo da Terra está ardendo.'),
        x('Es el ____ del problema.', 'núcleo', 'É o núcleo do problema.'),
        x('Formaron un pequeño ____ de investigadores.', 'núcleo', 'Formaram um pequeno núcleo de pesquisadores.', 'pp'),
      ],
    }),
    s('electrónico', 'adjective', {
      definition: 'que funciona con circuitos y electricidad',
      definitionPt: 'que funciona com circuitos e eletricidade',
      translationPt: 'eletrônico', english: 'electronic', topics: ['descriptions'],
      examples: [
        x('Mándame un correo ____.', 'electrónico', 'Me mande um e-mail.', 'i'),
        x('Lee en un libro ____.', 'electrónico', 'Lê num livro eletrônico.'),
        x('Baila música ____ hasta el amanecer.', 'electrónica', 'Dança música eletrônica até o amanhecer.'),
      ],
    }),
    s('orgánico', 'adjective', {
      definition: 'de los seres vivos; también, cultivado sin químicos',
      definitionPt: 'dos seres vivos; também, cultivado sem químicos',
      translationPt: 'orgânico', english: 'organic', topics: ['nature', 'food'],
      examples: [
        x('Tira aquí los restos ____.', 'orgánicos', 'Jogue aqui os restos orgânicos.', 'i'),
        x('Compra verdura ____ en el mercado.', 'orgánica', 'Compra verdura orgânica no mercado.'),
        x('Es un material ____ y barato.', 'orgánico', 'É um material orgânico e barato.'),
      ],
    }),
    s('fabricante', 'noun', {
      definition: 'empresa o persona que produce algo en cantidad',
      definitionPt: 'empresa ou pessoa que produz algo em quantidade',
      translationPt: 'fabricante', english: 'manufacturer', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ da dos años de garantía.', 'fabricante', 'O fabricante dá dois anos de garantia.'),
        x('Llama al ____, esto está roto.', 'fabricante', 'Ligue para o fabricante, isto está quebrado.', 'i'),
        x('Los ____ bajaron los precios.', 'fabricantes', 'Os fabricantes baixaram os preços.', 'pp'),
      ],
    }),
    s('precisar', 'verb', {
      definition: 'decir algo de forma exacta; también, necesitar',
      definitionPt: 'dizer algo de forma exata; também, necessitar',
      translationPt: 'precisar, especificar', english: 'to specify; to need', topics: ['communication'],
      examples: [
        x('¿Puede ____ la hora exacta?', 'precisar', 'Pode precisar a hora exata?', 'inf'),
        x('No ____ cuántos robots tienen.', 'precisó', 'Não especificou quantos robôs eles têm.', 'pp'),
        x('____ más tiempo para la prueba.', 'Precisamos', 'Precisamos de mais tempo para o teste.'),
      ],
      note: 'Precisar com o sentido de necessitar é mais comum na América do Sul; o normal é necesitar.',
    }),
    s('transmitir', 'verb', {
      definition: 'enviar una señal, un mensaje o una enfermedad',
      definitionPt: 'enviar um sinal, uma mensagem ou uma doença',
      translationPt: 'transmitir', english: 'to transmit, to broadcast', topics: ['communication'],
      examples: [
        x('____ el partido en directo.', 'Transmiten', 'Transmitem o jogo ao vivo.'),
        x('Su voz ____ calma.', 'transmite', 'A voz dela transmite calma.'),
        x('El sensor ____ la señal.', 'transmitió', 'O sensor transmitiu o sinal.', 'pp'),
      ],
    }),
    s('captar', 'verb', {
      definition: 'recibir una señal o entender una idea',
      definitionPt: 'receber um sinal ou entender uma ideia',
      translationPt: 'captar', english: 'to pick up, to grasp', topics: ['communication', 'actions'],
      examples: [
        x('La antena no ____ nada.', 'capta', 'A antena não capta nada.'),
        x('¿Has ____ la idea?', 'captado', 'Você captou a ideia?'),
        x('La cámara ____ el momento justo.', 'captó', 'A câmera captou o momento exato.', 'pp'),
      ],
    }),
    s('algoritmo', 'noun', {
      definition: 'serie de pasos que sigue una máquina para resolver algo',
      definitionPt: 'série de passos que uma máquina segue para resolver algo',
      translationPt: 'algoritmo', english: 'algorithm', gender: 'm', topics: ['descriptions'],
      examples: [
        x('El ____ cree que me gustan los barcos.', 'algoritmo', 'O algoritmo acha que eu gosto de barcos.'),
        x('Una receta también es un ____.', 'algoritmo', 'Uma receita também é um algoritmo.'),
        x('Los ____ deciden qué vemos.', 'algoritmos', 'Os algoritmos decidem o que vemos.'),
      ],
    }),
    s('microscopio', 'noun', {
      definition: 'instrumento para ver cosas muy pequeñas',
      definitionPt: 'instrumento para ver coisas muito pequenas',
      translationPt: 'microscópio', english: 'microscope', gender: 'm', topics: ['descriptions', 'health'],
      examples: [
        x('Mira por el ____: ¡se mueve!', 'microscopio', 'Olhe pelo microscópio: está se mexendo!', 'i'),
        x('El ____ costó un dineral.', 'microscopio', 'O microscópio custou uma fortuna.', 'pp'),
        x('Hay dos ____ en el aula.', 'microscopios', 'Há dois microscópios na sala.'),
      ],
    }),
    s('chip', 'noun', {
      definition: 'pieza electrónica muy pequeña',
      definitionPt: 'peça eletrônica muito pequena',
      translationPt: 'chip', english: 'chip', gender: 'm', topics: ['descriptions'],
      examples: [
        x('El perro lleva un ____.', 'chip', 'O cachorro tem um chip.'),
        x('Los ____ son más finos que un pelo.', 'chips', 'Os chips são mais finos que um cabelo.'),
        x('Cambia el ____: estás de vacaciones.', 'chip', 'Mude a chavinha: você está de férias.', 'i'),
      ],
    }),
    s('azafrán', 'noun', {
      definition: 'especia amarilla muy cara que se pone en el arroz',
      definitionPt: 'tempero amarelo muito caro que se põe no arroz',
      translationPt: 'açafrão', english: 'saffron', gender: 'm', topics: ['food'],
      examples: [
        x('La paella lleva ____, no colorante.', 'azafrán', 'A paella leva açafrão, não corante.'),
        x('El ____ vale más que la plata.', 'azafrán', 'O açafrão vale mais que a prata.'),
        x('Echa el ____ al final.', 'azafrán', 'Coloque o açafrão no fim.', 'i'),
      ],
    }),
    s('robótica', 'noun', {
      definition: 'ciencia que diseña máquinas que se mueven y trabajan solas',
      definitionPt: 'ciência que projeta máquinas que se movem e trabalham sozinhas',
      translationPt: 'robótica', english: 'robotics', gender: 'f', topics: ['work', 'descriptions'],
      examples: [
        x('Estudia ____ en Valencia.', 'robótica', 'Estuda robótica em Valência.'),
        x('La ____ ayuda en las operaciones.', 'robótica', 'A robótica ajuda nas cirurgias.'),
        x('Ganaron un concurso de ____.', 'robótica', 'Ganharam um concurso de robótica.', 'pp'),
      ],
    }),
  ],
  ...valenciaTalk,
}
