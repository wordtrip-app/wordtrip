import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 5: Paraty. The old town between the mountains and the sea: food, books, boats, rain and the
// verbs of a slow day.

const s = spanishSense('A1')

export const phase05: Phase = {
  id: 'es:a1:05',
  number: 5,
  cefr: 'A1',
  city: 'Paraty',
  region: 'RJ',
  arrival: 'A maré subiu e as ruas do centro viraram espelho. O motorhome fica fora das pedras, e você entra a pé, com um caderno na mão: hoje é dia de comida, livros, barcos e chuva.',
  senses: [
    // Verbs
    s('comer', 'verb', {
      definition: 'poner alimentos en la boca y tragarlos',
      definitionPt: 'pôr alimentos na boca e engoli-los',
      translationPt: 'comer; almoçar', english: 'to eat', topics: ['food'],
      examples: [
        x('Yo ____ pescado dos veces por semana.', 'como', 'Eu como peixe duas vezes por semana.'),
        x('Los caballos ____ manzanas.', 'comen', 'Os cavalos comem maçãs.'),
        x('¿A qué hora ____ ustedes los domingos?', 'comen', 'A que horas vocês almoçam aos domingos?'),
      ],
    }),
    s('beber', 'verb', {
      definition: 'tragar un líquido',
      definitionPt: 'engolir um líquido',
      translationPt: 'beber', english: 'to drink', topics: ['food'],
      synonyms: { tomar: 'tomar' },
      examples: [
        x('Yo ____ dos litros de agua al día.', 'bebo', 'Eu bebo dois litros de água por dia.'),
        x('Mi gata ____ leche de su plato.', 'bebe', 'Minha gata bebe leite no prato dela.'),
        x('¿Qué quieren ____ los señores?', 'beber', 'O que os senhores querem beber?', 'inf'),
      ],
    }),
    s('leer', 'verb', {
      definition: 'pasar los ojos por un texto y comprenderlo',
      definitionPt: 'passar os olhos por um texto e compreendê-lo',
      translationPt: 'ler', english: 'to read', topics: ['hobbies', 'communication'],
      examples: [
        x('Yo ____ poemas antes de dormir.', 'leo', 'Eu leio poemas antes de dormir.'),
        x('Mi padre ____ el periódico en el balcón.', 'lee', 'Meu pai lê o jornal na varanda.'),
        x('Los abuelos ____ cuentos a sus nietos.', 'leen', 'Os avós leem contos para os netos.'),
      ],
    }),
    s('escribir', 'verb', {
      definition: 'poner palabras en un papel o en una pantalla',
      definitionPt: 'pôr palavras em um papel ou em uma tela',
      translationPt: 'escrever', english: 'to write', topics: ['communication'],
      examples: [
        x('Yo ____ un diario de viaje.', 'escribo', 'Eu escrevo um diário de viagem.'),
        x('La poeta ____ frente al mar.', 'escribe', 'A poeta escreve diante do mar.'),
        x('¿Cómo se ____ tu nombre?', 'escribe', 'Como se escreve o seu nome?'),
      ],
    }),
    s('dormir', 'verb', {
      definition: 'descansar con los ojos cerrados, casi siempre de noche',
      definitionPt: 'descansar com os olhos fechados, quase sempre à noite',
      translationPt: 'dormir', english: 'to sleep', topics: ['health', 'home'],
      examples: [
        x('Yo ____ ocho horas cada noche.', 'duermo', 'Eu durmo oito horas por noite.'),
        x('El perro ____ en la proa del barco.', 'duerme', 'O cachorro dorme na proa do barco.'),
        x('Los bebés ____ casi todo el día.', 'duermen', 'Os bebês dormem quase o dia todo.'),
      ],
    }),
    s('jugar', 'verb', {
      definition: 'hacer algo para divertirse, con reglas o sin ellas',
      definitionPt: 'fazer algo para se divertir, com regras ou sem elas',
      translationPt: 'jogar; brincar', english: 'to play', topics: ['sports', 'hobbies'],
      examples: [
        x('Yo ____ al tenis con mi vecina.', 'juego', 'Eu jogo tênis com a minha vizinha.'),
        x('Los niños ____ en el agua.', 'juegan', 'As crianças brincam na água.'),
        x('¿Sabes ____ al dominó?', 'jugar', 'Você sabe jogar dominó?', 'inf'),
      ],
    }),
    s('correr', 'verb', {
      definition: 'ir muy rápido con las piernas',
      definitionPt: 'ir muito rápido com as pernas',
      translationPt: 'correr', english: 'to run', topics: ['sports', 'actions'],
      antonym: ['caminar', 'caminhar'],
      examples: [
        x('Yo ____ cinco kilómetros por la mañana.', 'corro', 'Eu corro cinco quilômetros de manhã.'),
        x('Mi perra ____ detrás de las gaviotas.', 'corre', 'Minha cachorra corre atrás das gaivotas.'),
        x('Los cocineros ____ cuando hay mucha gente.', 'corren', 'Os cozinheiros correm quando tem muita gente.'),
      ],
    }),
    s('subir', 'verb', {
      definition: 'ir hacia arriba; también, entrar en un autobús o un barco',
      definitionPt: 'ir para cima; também, entrar em um ônibus ou um barco',
      translationPt: 'subir', english: 'to go up; to get on', topics: ['actions', 'transport'],
      antonym: ['bajar', 'descer'],
      examples: [
        x('Nosotros ____ la montaña a pie.', 'subimos', 'Nós subimos a montanha a pé.'),
        x('La marea ____ y cubre las piedras.', 'sube', 'A maré sobe e cobre as pedras.'),
        x('Los pasajeros ____ al barco.', 'suben', 'Os passageiros sobem no barco.'),
      ],
    }),
    s('bajar', 'verb', {
      definition: 'ir hacia abajo; también, salir de un autobús o un barco',
      definitionPt: 'ir para baixo; também, sair de um ônibus ou um barco',
      translationPt: 'descer; baixar', english: 'to go down; to get off', topics: ['actions', 'transport'],
      synonyms: { descender: 'descer' }, antonym: ['subir', 'subir'],
      examples: [
        x('Yo ____ del autobús en la próxima parada.', 'bajo', 'Eu desço do ônibus na próxima parada.'),
        x('El río ____ de la sierra hasta el mar.', 'baja', 'O rio desce da serra até o mar.'),
        x('Los precios ____ en invierno.', 'bajan', 'Os preços baixam no inverno.'),
      ],
    }),
    s('parar', 'verb', {
      definition: 'no moverse más, o no continuar una acción',
      definitionPt: 'não se mover mais, ou não continuar uma ação',
      translationPt: 'parar', english: 'to stop', topics: ['actions', 'transport'],
      synonyms: { detener: 'deter, parar' }, antonym: ['seguir', 'continuar'],
      examples: [
        x('El tranvía ____ frente al museo.', 'para', 'O bonde para em frente ao museu.'),
        x('Yo ____ en cada librería que veo.', 'paro', 'Eu paro em cada livraria que vejo.'),
        x('¿Podemos ____ un minuto? Estoy cansada.', 'parar', 'Podemos parar um minuto? Estou cansada.', 'inf'),
      ],
    }),
    s('cambiar', 'verb', {
      definition: 'hacer algo diferente, o dar una cosa por otra',
      definitionPt: 'tornar algo diferente, ou dar uma coisa por outra',
      translationPt: 'mudar; trocar', english: 'to change', topics: ['actions', 'money'],
      examples: [
        x('El tiempo ____ muy rápido en la sierra.', 'cambia', 'O tempo muda muito rápido na serra.'),
        x('Yo ____ de ropa después de la lluvia.', 'cambio', 'Eu troco de roupa depois da chuva.'),
        x('¿Dónde puedo ____ reales por pesos?', 'cambiar', 'Onde posso trocar reais por pesos?', 'inf'),
      ],
    }),
    s('recordar', 'verb', {
      definition: 'tener en la mente algo del pasado',
      definitionPt: 'ter na mente algo do passado',
      translationPt: 'lembrar, recordar', english: 'to remember', topics: ['feelings'],
      antonym: ['olvidar', 'esquecer'],
      examples: [
        x('Yo no ____ su apellido.', 'recuerdo', 'Eu não lembro o sobrenome dele.'),
        x('Mi abuela ____ todas las canciones de su infancia.', 'recuerda', 'Minha avó lembra todas as músicas da infância dela.'),
        x('¿Tú ____ nuestro primer viaje?', 'recuerdas', 'Você se lembra da nossa primeira viagem?'),
      ],
    }),
    s('olvidar', 'verb', {
      definition: 'no tener ya algo en la mente',
      definitionPt: 'não ter mais algo na mente',
      translationPt: 'esquecer', english: 'to forget', topics: ['feelings'],
      antonym: ['recordar', 'lembrar'],
      examples: [
        x('Yo siempre ____ los nombres.', 'olvido', 'Eu sempre esqueço os nomes.'),
        x('Mi marido ____ las llaves en todas partes.', 'olvida', 'Meu marido esquece as chaves em todo lugar.'),
        x('No quiero ____ esta tarde contigo.', 'olvidar', 'Não quero esquecer esta tarde com você.', 'inf'),
      ],
    }),
    // Pronoun
    s('cuál', 'pronoun', {
      definition: 'palabra para preguntar por una cosa entre varias',
      definitionPt: 'palavra para perguntar por uma coisa entre várias',
      translationPt: 'qual', english: 'which, what', topics: ['communication'],
      examples: [
        x('¿____ es tu color favorito?', 'Cuál', 'Qual é a sua cor favorita?', 'p', { wrong: ['Quién', 'Dónde', 'Cómo'] }),
        x('Hay dos barcos. ¿____ prefieres?', 'Cuál', 'Há dois barcos. Qual você prefere?', 'p', { wrong: ['Quién', 'Cuándo', 'Dónde'] }),
        x('No sé ____ de los dos es más barato.', 'cuál', 'Não sei qual dos dois é mais barato.', 'p', { wrong: ['quién', 'dónde', 'cómo'] }),
      ],
    }),
    // Adverbs
    s('ayer', 'adverb', {
      definition: 'en el día anterior a hoy',
      definitionPt: 'no dia anterior a hoje',
      translationPt: 'ontem', english: 'yesterday', topics: ['time'],
      antonym: ['mañana', 'amanhã'],
      examples: [
        x('____ fue mi cumpleaños.', 'Ayer', 'Ontem foi o meu aniversário.', 'pp'),
        x('El pan es de ____, está duro.', 'ayer', 'O pão é de ontem, está duro.'),
        x('____ hizo sol y hoy llueve.', 'Ayer', 'Ontem fez sol e hoje chove.', 'pp'),
      ],
    }),
    s('cerca', 'adverb', {
      definition: 'a poca distancia',
      definitionPt: 'a pouca distância',
      translationPt: 'perto', english: 'near, close', topics: ['places'],
      antonym: ['lejos', 'longe'],
      examples: [
        x('La panadería está muy ____.', 'cerca', 'A padaria fica muito perto.'),
        x('Vivo ____ de la estación.', 'cerca', 'Moro perto da estação.'),
        x('¿Hay una playa ____ de aquí?', 'cerca', 'Tem uma praia perto daqui?'),
      ],
    }),
    s('lejos', 'adverb', {
      definition: 'a mucha distancia',
      definitionPt: 'a muita distância',
      translationPt: 'longe', english: 'far', topics: ['places'],
      antonym: ['cerca', 'perto'],
      examples: [
        x('Mi familia vive ____ y la veo poco.', 'lejos', 'Minha família mora longe e eu a vejo pouco.'),
        x('El faro está ____ del pueblo.', 'lejos', 'O farol fica longe do povoado.'),
        x('No es ____: son cinco minutos a pie.', 'lejos', 'Não é longe: são cinco minutos a pé.'),
      ],
    }),
    s('pronto', 'adverb', {
      definition: 'en poco tiempo',
      definitionPt: 'em pouco tempo',
      translationPt: 'logo, em breve', english: 'soon', topics: ['time'],
      antonym: ['tarde', 'tarde'],
      examples: [
        x('El barco sale ____: ¡corre!', 'pronto', 'O barco sai logo: corra!'),
        x('____ vamos a llegar a Paraguay.', 'Pronto', 'Em breve vamos chegar ao Paraguai.'),
        x('¡Que te mejores ____!', 'pronto', 'Que você melhore logo!'),
      ],
    }),
    s('además', 'adverb', {
      definition: 'palabra para añadir otra idea',
      definitionPt: 'palavra para acrescentar outra ideia',
      translationPt: 'além disso', english: 'besides, also', topics: ['communication'],
      synonyms: { también: 'também' },
      examples: [
        x('El hotel es bonito y, ____, barato.', 'además', 'O hotel é bonito e, além disso, barato.'),
        x('No quiero salir; ____, está lloviendo.', 'además', 'Não quero sair; além disso, está chovendo.'),
        x('____ de español, hablo un poco de italiano.', 'Además', 'Além de espanhol, falo um pouco de italiano.'),
      ],
    }),
    s('quizá', 'adverb', {
      definition: 'indica que algo es posible, pero no seguro',
      definitionPt: 'indica que algo é possível, mas não certo',
      translationPt: 'talvez', english: 'maybe, perhaps', topics: ['communication'],
      synonyms: { quizás: 'talvez', 'tal vez': 'talvez' },
      examples: [
        x('____ mañana hace sol.', 'Quizá', 'Talvez amanhã faça sol.', 'p', { accepted: ['Quizás'] }),
        x('No está en casa; ____ está en el puerto.', 'quizá', 'Não está em casa; talvez esteja no porto.', 'p', { accepted: ['quizás'] }),
        x('—¿Vienes a la fiesta? —____, no lo sé.', 'Quizá', '— Você vem à festa? — Talvez, não sei.', 'p', { accepted: ['Quizás'] }),
      ],
    }),
    // Adjectives
    s('viejo', 'adjective', {
      definition: 'que tiene muchos años',
      definitionPt: 'que tem muitos anos',
      translationPt: 'velho', english: 'old', topics: ['descriptions'],
      synonyms: { antiguo: 'antigo' }, antonym: ['nuevo', 'novo'],
      examples: [
        x('Este barco es muy ____, pero navega bien.', 'viejo', 'Este barco é muito velho, mas navega bem.'),
        x('Vivo en una casa ____ con ventanas azules.', 'vieja', 'Moro em uma casa velha com janelas azuis.'),
        x('Guarda sus zapatos ____ en el garaje.', 'viejos', 'Guarda os sapatos velhos dele na garagem.'),
      ],
    }),
    s('joven', 'adjective', {
      definition: 'que tiene pocos años, pero ya no es un niño',
      definitionPt: 'que tem poucos anos, mas já não é uma criança',
      translationPt: 'jovem', english: 'young', topics: ['people', 'descriptions'],
      antonym: ['viejo', 'velho'],
      examples: [
        x('Mi profesora es muy ____.', 'joven', 'Minha professora é muito jovem.'),
        x('Los músicos de la banda son ____.', 'jóvenes', 'Os músicos da banda são jovens.'),
        x('Tu abuelo parece ____ con esa gorra.', 'joven', 'Seu avô parece jovem com esse boné.'),
      ],
    }),
    s('fácil', 'adjective', {
      definition: 'que se hace sin mucho esfuerzo',
      definitionPt: 'que se faz sem muito esforço',
      translationPt: 'fácil', english: 'easy', topics: ['descriptions'],
      synonyms: { sencillo: 'simples' }, antonym: ['difícil', 'difícil'],
      examples: [
        x('Esta receta es muy ____: solo tres pasos.', 'fácil', 'Esta receita é muito fácil: só três passos.'),
        x('Las primeras preguntas son ____.', 'fáciles', 'As primeiras perguntas são fáceis.'),
        x('No es ____ caminar sobre estas piedras.', 'fácil', 'Não é fácil caminhar sobre estas pedras.'),
      ],
    }),
    s('difícil', 'adjective', {
      definition: 'que necesita mucho esfuerzo',
      definitionPt: 'que precisa de muito esforço',
      translationPt: 'difícil', english: 'difficult, hard', topics: ['descriptions'],
      synonyms: { complicado: 'complicado' }, antonym: ['fácil', 'fácil'],
      examples: [
        x('Es ____ dormir con este calor.', 'difícil', 'É difícil dormir com este calor.'),
        x('Tenemos dos exámenes muy ____ el lunes.', 'difíciles', 'Temos duas provas muito difíceis na segunda.'),
        x('Mi jefe es una persona ____.', 'difícil', 'Meu chefe é uma pessoa difícil.'),
      ],
    }),
    s('blanco', 'adjective', {
      definition: 'del color de la leche o de la nieve',
      definitionPt: 'da cor do leite ou da neve',
      translationPt: 'branco', english: 'white', topics: ['descriptions'],
      antonym: ['negro', 'preto'],
      examples: [
        x('Un caballo ____ corre por la playa.', 'blanco', 'Um cavalo branco corre pela praia.'),
        x('Las paredes de la iglesia son ____.', 'blancas', 'As paredes da igreja são brancas.'),
        x('Llevo una camisa ____ y un sombrero.', 'blanca', 'Estou de camisa branca e chapéu.'),
      ],
    }),
    s('negro', 'adjective', {
      definition: 'del color de la noche sin luna',
      definitionPt: 'da cor da noite sem lua',
      translationPt: 'preto', english: 'black', topics: ['descriptions'],
      antonym: ['blanco', 'branco'],
      examples: [
        x('Mi gato ____ se llama Carbón.', 'negro', 'Meu gato preto se chama Carvão.'),
        x('Hay nubes ____ sobre la sierra.', 'negras', 'Há nuvens pretas sobre a serra.'),
        x('Tomo el té ____ sin leche.', 'negro', 'Tomo o chá preto sem leite.'),
      ],
    }),
    s('malo', 'adjective', {
      definition: 'de poca calidad, desagradable o cruel',
      definitionPt: 'de pouca qualidade, desagradável ou cruel',
      translationPt: 'mau, ruim', english: 'bad', topics: ['descriptions'],
      antonym: ['bueno', 'bom'],
      examples: [
        x('Hoy es un ____ día para navegar.', 'mal', 'Hoje é um mau dia para navegar.'),
        x('La película es muy ____: todos duermen.', 'mala', 'O filme é muito ruim: todos estão dormindo.'),
        x('Fumar es ____ para la salud.', 'malo', 'Fumar é ruim para a saúde.'),
      ],
    }),
    s('hermoso', 'adjective', {
      definition: 'de mucha belleza',
      definitionPt: 'de muita beleza',
      translationPt: 'lindo, belo', english: 'beautiful', topics: ['descriptions'],
      synonyms: { bello: 'belo' }, antonym: ['feo', 'feio'],
      examples: [
        x('El lago es ____ al amanecer.', 'hermoso', 'O lago é lindo ao amanhecer.'),
        x('¡Qué voz tan ____ tiene esa cantante!', 'hermosa', 'Que voz mais linda tem essa cantora!'),
        x('Los balcones con flores son ____.', 'hermosos', 'As varandas com flores são lindas.'),
      ],
    }),
    s('libre', 'adjective', {
      definition: 'que puede hacer lo que quiere; también, que nadie lo ocupa',
      definitionPt: 'que pode fazer o que quer; também, que ninguém o ocupa',
      translationPt: 'livre', english: 'free', topics: ['descriptions'],
      antonym: ['ocupado', 'ocupado'],
      examples: [
        x('¿Está ____ esta silla?', 'libre', 'Esta cadeira está livre?'),
        x('Los pájaros son ____ para volar.', 'libres', 'Os pássaros são livres para voar.'),
        x('En mi tiempo ____ pinto barcos.', 'libre', 'No meu tempo livre pinto barcos.'),
      ],
    }),
    // Nouns
    s('comida', 'noun', {
      definition: 'todo lo que podemos comer',
      definitionPt: 'tudo o que podemos comer',
      translationPt: 'comida', english: 'food, meal', gender: 'f', topics: ['food'],
      synonyms: { alimento: 'alimento' },
      examples: [
        x('Me encanta la ____ peruana.', 'comida', 'Eu adoro a comida peruana.'),
        x('El médico dice que haga cinco ____ al día.', 'comidas', 'O médico diz para fazer cinco refeições por dia.'),
        x('La ____ de este barco es deliciosa.', 'comida', 'A comida deste barco é deliciosa.'),
      ],
    }),
    s('café', 'noun', {
      definition: 'bebida caliente y oscura que nos despierta; también, el local donde se toma',
      definitionPt: 'bebida quente e escura que nos desperta; também, o lugar onde se toma',
      translationPt: 'café', english: 'coffee; café', gender: 'm', topics: ['food'],
      examples: [
        x('Tomo un ____ solo después de comer.', 'café', 'Tomo um café puro depois do almoço.'),
        x('Dos ____ con leche, por favor.', 'cafés', 'Dois cafés com leite, por favor.'),
        x('Nos vemos en el ____ de la esquina.', 'café', 'A gente se vê no café da esquina.'),
      ],
    }),
    s('pan', 'noun', {
      definition: 'alimento de harina hecho en el horno',
      definitionPt: 'alimento de farinha feito no forno',
      translationPt: 'pão', english: 'bread', gender: 'm', topics: ['food'],
      examples: [
        x('El ____ de esta panadería es crujiente.', 'pan', 'O pão desta padaria é crocante.'),
        x('Desayuno ____ con mantequilla.', 'pan', 'Tomo café da manhã com pão e manteiga.'),
        x('Compra tres ____ para la cena.', 'panes', 'Compre três pães para o jantar.', 'i'),
      ],
    }),
    s('libro', 'noun', {
      definition: 'conjunto de hojas con texto para leer',
      definitionPt: 'conjunto de folhas com texto para ler',
      translationPt: 'livro', english: 'book', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Este ____ tiene mil páginas.', 'libro', 'Este livro tem mil páginas.'),
        x('La plaza está llena de ____ y escritores.', 'libros', 'A praça está cheia de livros e escritores.'),
        x('Te presto mi ____ favorito.', 'libro', 'Eu te empresto o meu livro favorito.'),
      ],
    }),
    s('palabra', 'noun', {
      definition: 'grupo de letras con un significado',
      definitionPt: 'grupo de letras com um significado',
      translationPt: 'palavra', english: 'word', gender: 'f', topics: ['communication'],
      examples: [
        x('¿Qué significa esta ____?', 'palabra', 'O que significa esta palavra?'),
        x('Aprendo diez ____ nuevas cada día.', 'palabras', 'Aprendo dez palavras novas por dia.'),
        x('Mi abuelo es un hombre de pocas ____.', 'palabras', 'Meu avô é um homem de poucas palavras.'),
      ],
    }),
    s('barco', 'noun', {
      definition: 'vehículo que va por el agua',
      definitionPt: 'veículo que anda pela água',
      translationPt: 'barco', english: 'boat, ship', gender: 'm', topics: ['transport'],
      synonyms: { bote: 'bote' },
      examples: [
        x('Un ____ rojo espera a los turistas.', 'barco', 'Um barco vermelho espera os turistas.'),
        x('Los ____ de pesca salen de noche.', 'barcos', 'Os barcos de pesca saem à noite.'),
        x('Vamos a la isla en ____.', 'barco', 'Vamos para a ilha de barco.'),
      ],
    }),
    s('puerto', 'noun', {
      definition: 'lugar de la costa donde llegan los barcos',
      definitionPt: 'lugar da costa aonde chegam os barcos',
      translationPt: 'porto', english: 'port, harbor', gender: 'm', topics: ['places', 'transport'],
      examples: [
        x('Las gaviotas vuelan sobre el ____.', 'puerto', 'As gaivotas voam sobre o porto.'),
        x('El crucero visita seis ____ en una semana.', 'puertos', 'O cruzeiro visita seis portos em uma semana.'),
        x('En el ____ venden pescado fresco.', 'puerto', 'No porto vendem peixe fresco.'),
      ],
    }),
    s('camino', 'noun', {
      definition: 'vía por donde se va de un lugar a otro',
      definitionPt: 'via por onde se vai de um lugar a outro',
      translationPt: 'caminho', english: 'path, way', gender: 'm', topics: ['places', 'transport'],
      synonyms: { ruta: 'rota' },
      examples: [
        x('Este ____ lleva a la cascada.', 'camino', 'Este caminho leva à cachoeira.'),
        x('Hay dos ____ para llegar a la playa.', 'caminos', 'Há dois caminhos para chegar à praia.'),
        x('Hacemos una pausa a mitad del ____.', 'camino', 'Fazemos uma pausa no meio do caminho.'),
      ],
    }),
    s('viaje', 'noun', {
      definition: 'lo que hacemos cuando vamos a un lugar lejano',
      definitionPt: 'o que fazemos quando vamos a um lugar distante',
      translationPt: 'viagem', english: 'trip, journey', gender: 'm', topics: ['transport', 'hobbies'],
      examples: [
        x('El ____ en tren dura seis horas.', 'viaje', 'A viagem de trem dura seis horas.'),
        x('Mis ____ siempre empiezan con un mapa.', 'viajes', 'Minhas viagens sempre começam com um mapa.'),
        x('¡Buen ____ y hasta pronto!', 'viaje', 'Boa viagem e até logo!'),
      ],
    }),
    s('mes', 'noun', {
      definition: 'cada una de las doce partes del año',
      definitionPt: 'cada uma das doze partes do ano',
      translationPt: 'mês', english: 'month', gender: 'm', topics: ['time'],
      examples: [
        x('Febrero es el ____ más corto.', 'mes', 'Fevereiro é o mês mais curto.'),
        x('Mi sobrina tiene ocho ____.', 'meses', 'Minha sobrinha tem oito meses.'),
        x('Pago el alquiler una vez al ____.', 'mes', 'Pago o aluguel uma vez por mês.'),
      ],
    }),
    s('ojo', 'noun', {
      definition: 'parte de la cara que sirve para ver',
      definitionPt: 'parte do rosto que serve para ver',
      translationPt: 'olho', english: 'eye', gender: 'm', topics: ['health'],
      examples: [
        x('Mi hijo tiene los ____ verdes.', 'ojos', 'Meu filho tem os olhos verdes.'),
        x('Me duele el ____ derecho.', 'ojo', 'Estou com dor no olho direito.'),
        x('El pirata lleva un parche en un ____.', 'ojo', 'O pirata usa um tapa-olho em um olho.'),
      ],
    }),
    s('cuerpo', 'noun', {
      definition: 'todas las partes físicas de una persona o un animal',
      definitionPt: 'todas as partes físicas de uma pessoa ou um animal',
      translationPt: 'corpo', english: 'body', gender: 'm', topics: ['health'],
      examples: [
        x('El ____ humano necesita agua.', 'cuerpo', 'O corpo humano precisa de água.'),
        x('Después de correr me duele todo el ____.', 'cuerpo', 'Depois de correr, meu corpo todo dói.'),
        x('Los bailarines mueven sus ____ con la música.', 'cuerpos', 'Os dançarinos movem os corpos com a música.'),
      ],
    }),
    s('corazón', 'noun', {
      definition: 'órgano que mueve la sangre; también, símbolo del amor',
      definitionPt: 'órgão que move o sangue; também, símbolo do amor',
      translationPt: 'coração', english: 'heart', gender: 'm', topics: ['health', 'feelings'],
      examples: [
        x('Mi ____ late muy rápido.', 'corazón', 'Meu coração bate muito rápido.'),
        x('Dibuja ____ en todos sus cuadernos.', 'corazones', 'Desenha corações em todos os cadernos.'),
        x('Caminar es bueno para el ____.', 'corazón', 'Caminhar é bom para o coração.'),
      ],
    }),
    s('amor', 'noun', {
      definition: 'sentimiento muy fuerte de cariño por alguien',
      definitionPt: 'sentimento muito forte de carinho por alguém',
      translationPt: 'amor', english: 'love', gender: 'm', topics: ['feelings'],
      antonym: ['odio', 'ódio'],
      examples: [
        x('Las canciones de esta banda hablan de ____.', 'amor', 'As músicas desta banda falam de amor.'),
        x('El primer ____ no se olvida.', 'amor', 'O primeiro amor a gente não esquece.'),
        x('La novela cuenta los ____ de una reina.', 'amores', 'O romance conta os amores de uma rainha.'),
      ],
    }),
    s('perro', 'noun', {
      definition: 'animal que ladra y es muy amigo de las personas',
      definitionPt: 'animal que late e é muito amigo das pessoas',
      translationPt: 'cachorro', english: 'dog', gender: 'm', topics: ['animals'],
      synonyms: { can: 'cão' },
      examples: [
        x('Saco al ____ a pasear cada mañana.', 'perro', 'Levo o cachorro para passear toda manhã.'),
        x('Los ____ de la plaza no tienen dueño.', 'perros', 'Os cachorros da praça não têm dono.'),
        x('Mi ____ tiene miedo de los truenos.', 'perro', 'Meu cachorro tem medo de trovão.'),
      ],
    }),
    s('pueblo', 'noun', {
      definition: 'lugar más pequeño que una ciudad',
      definitionPt: 'lugar menor que uma cidade',
      translationPt: 'povoado, cidadezinha', english: 'town, village', gender: 'm', topics: ['places'],
      examples: [
        x('En mi ____ todos se conocen.', 'pueblo', 'Na minha cidadezinha todo mundo se conhece.'),
        x('Los ____ de la costa viven del turismo.', 'pueblos', 'Os povoados da costa vivem do turismo.'),
        x('Es un ____ tranquilo entre la sierra y el mar.', 'pueblo', 'É uma cidadezinha tranquila entre a serra e o mar.'),
      ],
    }),
    s('piedra', 'noun', {
      definition: 'material duro de las montañas y de los muros antiguos',
      definitionPt: 'material duro das montanhas e dos muros antigos',
      translationPt: 'pedra', english: 'stone', gender: 'f', topics: ['nature'],
      synonyms: { roca: 'rocha' },
      examples: [
        x('Las calles del centro son de ____.', 'piedra', 'As ruas do centro são de pedra.'),
        x('Hay ____ enormes en el río.', 'piedras', 'Há pedras enormes no rio.'),
        x('El gato duerme sobre una ____ caliente.', 'piedra', 'O gato dorme sobre uma pedra quente.'),
      ],
    }),
    s('lluvia', 'noun', {
      definition: 'agua que cae de las nubes',
      definitionPt: 'água que cai das nuvens',
      translationPt: 'chuva', english: 'rain', gender: 'f', topics: ['nature'],
      examples: [
        x('Me gusta el olor de la ____.', 'lluvia', 'Gosto do cheiro da chuva.'),
        x('Con esta ____ no salen los barcos.', 'lluvia', 'Com esta chuva os barcos não saem.'),
        x('Las ____ de enero llenan los ríos.', 'lluvias', 'As chuvas de janeiro enchem os rios.'),
      ],
    }),
    s('luz', 'noun', {
      definition: 'lo que nos permite ver; viene del sol o de una lámpara',
      definitionPt: 'o que nos permite ver; vem do sol ou de uma lâmpada',
      translationPt: 'luz', english: 'light', gender: 'f', topics: ['home', 'nature'],
      antonym: ['oscuridad', 'escuridão'],
      examples: [
        x('Apaga la ____ antes de salir.', 'luz', 'Apague a luz antes de sair.', 'i'),
        x('Las ____ de los barcos brillan en el agua.', 'luces', 'As luzes dos barcos brilham na água.'),
        x('Este cuarto tiene mucha ____ por la mañana.', 'luz', 'Este quarto tem muita luz de manhã.'),
      ],
    }),
    s('cuarto', 'noun', {
      definition: 'parte de la casa con cuatro paredes, casi siempre para dormir',
      definitionPt: 'parte da casa com quatro paredes, quase sempre para dormir',
      translationPt: 'quarto', english: 'room, bedroom', gender: 'm', topics: ['home'],
      synonyms: { habitación: 'quarto' },
      examples: [
        x('Mi ____ da al jardín.', 'cuarto', 'Meu quarto dá para o jardim.'),
        x('La posada tiene siete ____.', 'cuartos', 'A pousada tem sete quartos.'),
        x('La niña recoge su ____ los sábados.', 'cuarto', 'A menina arruma o quarto dela aos sábados.'),
      ],
    }),
    s('foto', 'noun', {
      definition: 'imagen que hacemos con una cámara o con el teléfono',
      definitionPt: 'imagem que fazemos com uma câmera ou com o telefone',
      translationPt: 'foto', english: 'photo', gender: 'f', topics: ['hobbies'],
      synonyms: { fotografía: 'fotografia' },
      examples: [
        x('¿Nos saca una ____, por favor?', 'foto', 'O senhor tira uma foto nossa, por favor?'),
        x('Tengo mil ____ de mi gato.', 'fotos', 'Tenho mil fotos do meu gato.'),
        x('En esta ____ mi abuela tiene quince años.', 'foto', 'Nesta foto a minha avó tem quinze anos.'),
      ],
    }),
  ],
}
