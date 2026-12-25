import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { sanSebastianTalk } from '../phrases/b2-san-sebastian.ts'

// City 70: San Sebastián. Film festival, small plates and a perfect beach.

const s = spanishSense('B2')

export const phase70: Phase = {
  id: 'es:b2:20',
  number: 70,
  cefr: 'B2',
  city: 'San Sebastián',
  region: 'Espanha',
  arrival: 'Uma praia em forma de concha, artistas de óculos escuros e balcões cobertos de petiscos espetados no palito. Em setembro a cidade vira cinema; no resto do ano, vira jantar.',
  senses: [
    s('cineasta', 'noun', {
      definition: 'persona que hace películas',
      definitionPt: 'pessoa que faz filmes',
      translationPt: 'cineasta', english: 'filmmaker', gender: 'm', topics: ['work', 'hobbies'],
      synonyms: { director: 'diretor' },
      examples: [
        x('El ____ rodó en su propia casa.', 'cineasta', 'O cineasta filmou na própria casa.', 'pp'),
        x('Una ____ vasca ganó el premio.', 'cineasta', 'Uma cineasta basca ganhou o prêmio.', 'pp'),
        x('Los ____ jóvenes usan el móvil.', 'cineastas', 'Os cineastas jovens usam o celular.'),
      ],
    }),
    s('guionista', 'noun', {
      definition: 'persona que escribe las películas',
      definitionPt: 'pessoa que escreve os filmes',
      translationPt: 'roteirista', english: 'screenwriter', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('La ____ cambió el final.', 'guionista', 'A roteirista mudou o final.', 'pp'),
        x('Los ____ están en huelga.', 'guionistas', 'Os roteiristas estão em greve.'),
        x('El ____ escucha a la gente en el bus.', 'guionista', 'O roteirista escuta as pessoas no ônibus.'),
      ],
    }),
    s('rodaje', 'noun', {
      definition: 'trabajo de grabar una película',
      definitionPt: 'trabalho de gravar um filme',
      translationPt: 'filmagem', english: 'shooting, filming', gender: 'm', topics: ['hobbies', 'work'],
      examples: [
        x('El ____ duró seis semanas.', 'rodaje', 'A filmagem durou seis semanas.', 'pp'),
        x('Cortaron la calle por un ____.', 'rodaje', 'Fecharam a rua por causa de uma filmagem.', 'pp'),
        x('Se conocieron en un ____.', 'rodaje', 'Conheceram-se numa filmagem.', 'pp'),
      ],
    }),
    s('reparto', 'noun', {
      definition: 'conjunto de actores de una obra; también, entrega de cosas',
      definitionPt: 'conjunto de atores de uma obra; também, entrega de coisas',
      translationPt: 'elenco; entrega', english: 'cast; delivery', gender: 'm', topics: ['hobbies', 'work'],
      examples: [
        x('El ____ es de lujo.', 'reparto', 'O elenco é de luxo.'),
        x('Trabaja en el ____ de pan.', 'reparto', 'Trabalha na entrega de pão.'),
        x('Completaron el ____ con vecinos.', 'reparto', 'Completaram o elenco com vizinhos.', 'pp'),
      ],
    }),
    s('estreno', 'noun', {
      definition: 'primera vez que se muestra una obra',
      definitionPt: 'primeira vez que se mostra uma obra',
      translationPt: 'estreia', english: 'premiere', gender: 'm', topics: ['hobbies', 'time'],
      examples: [
        x('El ____ es el viernes.', 'estreno', 'A estreia é na sexta.'),
        x('Fueron al ____ en zapatillas.', 'estreno', 'Foram à estreia de tênis.', 'pp'),
        x('Hay tres ____ esta semana.', 'estrenos', 'Há três estreias esta semana.'),
      ],
    }),
    s('estrenar', 'verb', {
      definition: 'mostrar una obra o usar algo por primera vez',
      definitionPt: 'mostrar uma obra ou usar algo pela primeira vez',
      translationPt: 'estrear', english: 'to premiere; to wear for the first time', topics: ['hobbies', 'time'],
      examples: [
        x('Hoy ____ zapatos.', 'estreno', 'Hoje estreio sapatos.'),
        x('____ la película sin publicidad.', 'Estrenaron', 'Estrearam o filme sem publicidade.', 'pp'),
        x('Quieren ____ la obra en mayo.', 'estrenar', 'Querem estrear a peça em maio.', 'inf'),
      ],
    }),
    s('taquilla', 'noun', {
      definition: 'lugar donde se venden entradas; también, dinero que gana una película',
      definitionPt: 'lugar onde se vendem ingressos; também, dinheiro que um filme ganha',
      translationPt: 'bilheteria', english: 'box office', gender: 'f', topics: ['places', 'money'],
      examples: [
        x('Recoge las entradas en la ____.', 'taquilla', 'Retire os ingressos na bilheteria.', 'i'),
        x('Fue un éxito de ____.', 'taquilla', 'Foi um sucesso de bilheteria.', 'pp'),
        x('La ____ abre a las cinco.', 'taquilla', 'A bilheteria abre às cinco.'),
      ],
    }),
    s('subtítulo', 'noun', {
      definition: 'texto que aparece debajo de la imagen en una película',
      definitionPt: 'texto que aparece embaixo da imagem num filme',
      translationPt: 'legenda', english: 'subtitle', gender: 'm', topics: ['communication', 'hobbies'],
      examples: [
        x('Veo las series con ____.', 'subtítulos', 'Vejo as séries com legendas.'),
        x('El ____ decía otra cosa.', 'subtítulo', 'A legenda dizia outra coisa.', 'im'),
        x('Activa los ____ en español.', 'subtítulos', 'Ative as legendas em espanhol.', 'i'),
      ],
    }),
    s('doblar', 'verb', {
      definition: 'cambiar las voces de una película a otro idioma; también, plegar o girar',
      definitionPt: 'trocar as vozes de um filme para outro idioma; também, dobrar ou virar',
      translationPt: 'dublar; dobrar', english: 'to dub; to fold, to turn', topics: ['hobbies', 'actions'],
      examples: [
        x('En España ____ casi todo.', 'doblan', 'Na Espanha dublam quase tudo.'),
        x('____ la servilleta en cuatro.', 'Dobla', 'Dobre o guardanapo em quatro.', 'i'),
        x('Él ____ a Batman veinte años.', 'dobló', 'Ele dublou o Batman por vinte anos.', 'pp'),
      ],
    }),
    s('escena', 'noun', {
      definition: 'parte de una película u obra; también, lugar donde ocurre algo',
      definitionPt: 'parte de um filme ou peça; também, lugar onde algo acontece',
      translationPt: 'cena', english: 'scene', gender: 'f', topics: ['hobbies', 'places'],
      examples: [
        x('La ____ del beso fue un desastre.', 'escena', 'A cena do beijo foi um desastre.', 'pp'),
        x('Repitieron la ____ veinte veces.', 'escena', 'Repetiram a cena vinte vezes.', 'pp'),
        x('Hay dos ____ bajo el agua.', 'escenas', 'Há duas cenas embaixo da água.'),
      ],
    }),
    s('secuencia', 'noun', {
      definition: 'serie de hechos o imágenes que van seguidos',
      definitionPt: 'série de fatos ou imagens que vêm em seguida',
      translationPt: 'sequência', english: 'sequence', gender: 'f', topics: ['time', 'hobbies'],
      examples: [
        x('La primera ____ no tiene diálogo.', 'secuencia', 'A primeira sequência não tem diálogo.'),
        x('Sigue la ____ de números.', 'secuencia', 'Siga a sequência de números.', 'i'),
        x('Rodó la ____ de una sola vez.', 'secuencia', 'Filmou a sequência de uma vez só.', 'pp'),
      ],
    }),
    s('montaje', 'noun', {
      definition: 'trabajo de unir las partes de una película o de un mueble',
      definitionPt: 'trabalho de unir as partes de um filme ou de um móvel',
      translationPt: 'montagem', english: 'editing; assembly', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('El ____ salvó la película.', 'montaje', 'A montagem salvou o filme.', 'pp'),
        x('Esa foto es un ____.', 'montaje', 'Essa foto é uma montagem.'),
        x('El ____ del armario duró una tarde.', 'montaje', 'A montagem do armário durou uma tarde.', 'pp'),
      ],
    }),
    s('género', 'noun', {
      definition: 'clase o tipo de obra; también, masculino o femenino',
      definitionPt: 'classe ou tipo de obra; também, masculino ou feminino',
      translationPt: 'gênero', english: 'genre; gender', gender: 'm', topics: ['hobbies', 'descriptions'],
      examples: [
        x('¿Cuál es tu ____ favorito?', 'género', 'Qual é o seu gênero favorito?'),
        x('Mezcla dos ____: terror y comedia.', 'géneros', 'Mistura dois gêneros: terror e comédia.'),
        x('"Mapa" es de ____ masculino.', 'género', '"Mapa" é do gênero masculino.'),
      ],
    }),
    s('documental', 'noun', {
      definition: 'película sobre hechos reales',
      definitionPt: 'filme sobre fatos reais',
      translationPt: 'documentário', english: 'documentary', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Vi un ____ sobre pulpos.', 'documental', 'Vi um documentário sobre polvos.', 'pp'),
        x('Me duermo con los ____.', 'documentales', 'Durmo com os documentários.'),
        x('El ____ cambió la ley.', 'documental', 'O documentário mudou a lei.', 'pp'),
      ],
    }),
    s('espectador', 'noun', {
      definition: 'persona que mira un espectáculo',
      definitionPt: 'pessoa que assiste a um espetáculo',
      translationPt: 'espectador', english: 'spectator, viewer', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x('Un ____ roncaba en la fila dos.', 'espectador', 'Um espectador roncava na fila dois.', 'im'),
        x('Los ____ aplaudieron de pie.', 'espectadores', 'Os espectadores aplaudiram de pé.', 'pp'),
        x('La tele perdió ____.', 'espectadores', 'A TV perdeu espectadores.', 'pp'),
      ],
    }),
    s('protagonizar', 'verb', {
      definition: 'hacer el papel principal',
      definitionPt: 'fazer o papel principal',
      translationPt: 'protagonizar, estrelar', english: 'to star in', topics: ['hobbies', 'actions'],
      examples: [
        x('____ su tercera película.', 'Protagoniza', 'Estrela o seu terceiro filme.'),
        x('____ una pelea en el hotel.', 'Protagonizaron', 'Protagonizaram uma briga no hotel.', 'pp'),
        x('Va a ____ una serie.', 'protagonizar', 'Vai protagonizar uma série.', 'inf'),
      ],
    }),
    s('audición', 'noun', {
      definition: 'prueba para actores o músicos; también, capacidad de oír',
      definitionPt: 'teste para atores ou músicos; também, capacidade de ouvir',
      translationPt: 'teste (de elenco); audição', english: 'audition; hearing', gender: 'f', topics: ['hobbies', 'health'],
      examples: [
        x('La ____ duró un minuto.', 'audición', 'O teste durou um minuto.', 'pp'),
        x('Tengo una ____ mañana.', 'audición', 'Tenho um teste amanhã.'),
        x('Perdió ____ con los años.', 'audición', 'Perdeu audição com os anos.', 'pp'),
      ],
    }),
    s('maquillaje', 'noun', {
      definition: 'productos para pintar la cara',
      definitionPt: 'produtos para pintar o rosto',
      translationPt: 'maquiagem', english: 'makeup', gender: 'm', topics: ['descriptions', 'hobbies'],
      examples: [
        x('El ____ tardó cuatro horas.', 'maquillaje', 'A maquiagem demorou quatro horas.', 'pp'),
        x('Salió sin ____.', 'maquillaje', 'Saiu sem maquiagem.', 'pp'),
        x('El calor arruinó el ____.', 'maquillaje', 'O calor estragou a maquiagem.', 'pp'),
      ],
    }),
    s('maquillar', 'verb', {
      definition: 'pintar la cara para mejorarla o cambiarla',
      definitionPt: 'pintar o rosto para melhorá-lo ou mudá-lo',
      translationPt: 'maquiar', english: 'to put makeup on', topics: ['actions', 'hobbies'],
      examples: [
        x('La ____ antes de cada escena.', 'maquillan', 'Maquiam-na antes de cada cena.'),
        x('____ al actor de viejo.', 'Maquillaron', 'Maquiaram o ator de velho.', 'pp'),
        x('Aprendió a ____ con su abuela.', 'maquillar', 'Aprendeu a maquiar com a avó.', 'pp'),
      ],
    }),
    s('peluca', 'noun', {
      definition: 'pelo que no es natural y se pone en la cabeza',
      definitionPt: 'cabelo que não é natural e se põe na cabeça',
      translationPt: 'peruca', english: 'wig', gender: 'f', topics: ['descriptions', 'hobbies'],
      examples: [
        x('El viento se llevó la ____.', 'peluca', 'O vento levou a peruca.', 'pp'),
        x('Lleva una ____ rubia.', 'peluca', 'Usa uma peruca loira.'),
        x('Alquilan ____ para fiestas.', 'pelucas', 'Alugam perucas para festas.'),
      ],
    }),
    s('aperitivo', 'noun', {
      definition: 'comida pequeña o bebida antes de comer',
      definitionPt: 'comida pequena ou bebida antes da refeição',
      translationPt: 'aperitivo, petisco', english: 'appetizer, snack', gender: 'm', topics: ['food'],
      examples: [
        x('Tomamos el ____ en la barra.', 'aperitivo', 'Tomamos o aperitivo no balcão.'),
        x('Sirvieron ____ fríos.', 'aperitivos', 'Serviram petiscos frios.', 'pp'),
        x('Un ____ y a casa... o eso dije.', 'aperitivo', 'Um petisco e para casa... foi o que eu disse.', 'pp'),
      ],
    }),
    s('especialidad', 'noun', {
      definition: 'plato o tema en que alguien es muy bueno',
      definitionPt: 'prato ou tema em que alguém é muito bom',
      translationPt: 'especialidade', english: 'specialty', gender: 'f', topics: ['food', 'work'],
      examples: [
        x('La ____ de la casa es el pulpo.', 'especialidad', 'A especialidade da casa é o polvo.'),
        x('¿Cuál es su ____, doctor?', 'especialidad', 'Qual é a sua especialidade, doutor?'),
        x('Cada bar tiene sus ____.', 'especialidades', 'Cada bar tem as suas especialidades.'),
      ],
    }),
    s('jugoso', 'adjective', {
      definition: 'que tiene mucho líquido por dentro; también, muy interesante',
      definitionPt: 'que tem muito líquido por dentro; também, muito interessante',
      translationPt: 'suculento', english: 'juicy', topics: ['food', 'descriptions'],
      antonym: ['seco', 'seco'],
      examples: [
        x('La carne está ____.', 'jugosa', 'A carne está suculenta.'),
        x('Contó un chisme ____.', 'jugoso', 'Contou uma fofoca suculenta.', 'pp'),
        x('Son melocotones muy ____.', 'jugosos', 'São pêssegos muito suculentos.'),
      ],
    }),
    s('célebre', 'adjective', {
      definition: 'muy conocido y admirado',
      definitionPt: 'muito conhecido e admirado',
      translationPt: 'célebre, famoso', english: 'famous, renowned', topics: ['people', 'descriptions'],
      synonyms: { famoso: 'famoso' }, antonym: ['desconocido', 'desconhecido'],
      examples: [
        x('Es una frase ____.', 'célebre', 'É uma frase célebre.'),
        x('Se casó con un actor ____.', 'célebre', 'Casou-se com um ator célebre.', 'pp'),
        x('Aquí durmieron personas ____.', 'célebres', 'Aqui dormiram pessoas célebres.', 'pp'),
      ],
    }),
    s('emocionante', 'adjective', {
      definition: 'que causa sentimientos fuertes',
      definitionPt: 'que causa sentimentos fortes',
      translationPt: 'emocionante', english: 'exciting, moving', topics: ['feelings', 'descriptions'],
      antonym: ['aburrido', 'chato'],
      examples: [
        x('Fue una noche ____.', 'emocionante', 'Foi uma noite emocionante.', 'pp'),
        x('El final es muy ____.', 'emocionante', 'O final é muito emocionante.'),
        x('Vivimos momentos ____.', 'emocionantes', 'Vivemos momentos emocionantes.', 'pp'),
      ],
    }),
    s('conmovedor', 'adjective', {
      definition: 'que toca el corazón y da ganas de llorar',
      definitionPt: 'que toca o coração e dá vontade de chorar',
      translationPt: 'comovente', english: 'touching, moving', topics: ['feelings', 'descriptions'],
      examples: [
        x('Leyó un discurso ____.', 'conmovedor', 'Leu um discurso comovente.', 'pp'),
        x('Es una historia ____.', 'conmovedora', 'É uma história comovente.'),
        x('Hay detalles ____.', 'conmovedores', 'Há detalhes comoventes.'),
      ],
    }),
    s('previsible', 'adjective', {
      definition: 'que se puede saber antes de que ocurra',
      definitionPt: 'que se pode saber antes que aconteça',
      translationPt: 'previsível', english: 'predictable', topics: ['descriptions'],
      antonym: ['sorprendente', 'surpreendente'],
      examples: [
        x('El final es ____.', 'previsible', 'O final é previsível.'),
        x('Sus bromas son ____.', 'previsibles', 'As piadas dele são previsíveis.'),
        x('Era ____ que lloviera.', 'previsible', 'Era previsível que chovesse.', 'im'),
      ],
    }),
    s('aburrimiento', 'noun', {
      definition: 'estado de quien no tiene interés ni nada que hacer',
      definitionPt: 'estado de quem não tem interesse nem nada para fazer',
      translationPt: 'tédio', english: 'boredom', gender: 'm', topics: ['feelings'],
      antonym: ['diversión', 'diversão'],
      examples: [
        x('Me muero de ____.', 'aburrimiento', 'Estou morrendo de tédio.'),
        x('El ____ despierta ideas.', 'aburrimiento', 'O tédio desperta ideias.'),
        x('Comía por ____.', 'aburrimiento', 'Comia por tédio.', 'im'),
      ],
    }),
    s('secundario', 'adjective', {
      definition: 'menos importante que lo principal',
      definitionPt: 'menos importante que o principal',
      translationPt: 'secundário, coadjuvante', english: 'secondary, supporting', topics: ['descriptions'],
      antonym: ['principal', 'principal'],
      examples: [
        x('Ganó como actor ____.', 'secundario', 'Ganhou como ator coadjuvante.', 'pp'),
        x('Tomamos una carretera ____.', 'secundaria', 'Pegamos uma estrada secundária.', 'pp'),
        x('Tiene efectos ____.', 'secundarios', 'Tem efeitos colaterais.'),
      ],
    }),
    s('visual', 'adjective', {
      definition: 'relacionado con la vista',
      definitionPt: 'relacionado com a visão',
      translationPt: 'visual', english: 'visual', topics: ['descriptions'],
      examples: [
        x('Los efectos ____ son increíbles.', 'visuales', 'Os efeitos visuais são incríveis.'),
        x('Tengo memoria ____.', 'visual', 'Tenho memória visual.'),
        x('Es un chiste ____.', 'visual', 'É uma piada visual.'),
      ],
    }),
    s('filmar', 'verb', {
      definition: 'grabar imágenes con una cámara',
      definitionPt: 'gravar imagens com uma câmera',
      translationPt: 'filmar', english: 'to film', topics: ['actions', 'hobbies'],
      synonyms: { rodar: 'filmar' },
      examples: [
        x('____ en la playa de noche.', 'Filmaron', 'Filmaram na praia à noite.', 'pp'),
        x('Está prohibido ____ en la cocina.', 'filmar', 'É proibido filmar na cozinha.', 'inf'),
        x('Mi padre ____ todos los cumpleaños.', 'filmaba', 'Meu pai filmava todos os aniversários.', 'im'),
      ],
    }),
    s('productor', 'noun', {
      definition: 'persona o empresa que paga y organiza una película; también, quien cultiva o fabrica algo',
      definitionPt: 'pessoa ou empresa que paga e organiza um filme; também, quem cultiva ou fabrica algo',
      translationPt: 'produtor', english: 'producer', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('El ____ quiere un final feliz.', 'productor', 'O produtor quer um final feliz.'),
        x('La ____ vendió su casa.', 'productora', 'A produtora vendeu a casa dela.', 'pp', { wrong: ['bailarina', 'enfermera', 'viajera'] }),
        x('Los ____ de queso protestan.', 'productores', 'Os produtores de queijo protestam.'),
      ],
    }),
    s('grabación', 'noun', {
      definition: 'sonido o imagen que se guarda para verlo o escucharlo después',
      definitionPt: 'som ou imagem que se guarda para ver ou ouvir depois',
      translationPt: 'gravação', english: 'recording', gender: 'f', topics: ['hobbies', 'music'],
      examples: [
        x('La ____ tiene ruido.', 'grabación', 'A gravação tem ruído.'),
        x('Encontraron ____ de su abuelo.', 'grabaciones', 'Encontraram gravações do avô dele.', 'pp'),
        x('Paren la ____, por favor.', 'grabación', 'Parem a gravação, por favor.', 'i'),
      ],
    }),
    s('fotógrafo', 'noun', {
      definition: 'persona que hace fotos por trabajo',
      definitionPt: 'pessoa que tira fotos por trabalho',
      translationPt: 'fotógrafo', english: 'photographer', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('El ____ llegó tarde a la boda.', 'fotógrafo', 'O fotógrafo chegou tarde ao casamento.', 'pp'),
        x('Los ____ gritaban su nombre.', 'fotógrafos', 'Os fotógrafos gritavam o nome dela.', 'im'),
        x('Mi tía es ____ de animales.', 'fotógrafa', 'Minha tia é fotógrafa de animais.', 'p', { wrong: ['vecina', 'profesora', 'periodista'] }),
      ],
    }),
    s('patata', 'noun', {
      definition: 'verdura que crece bajo la tierra (España)',
      definitionPt: 'legume que cresce embaixo da terra (Espanha)',
      translationPt: 'batata', english: 'potato', gender: 'f', topics: ['food'],
      examples: [
        x('Pela tres ____, por favor.', 'patatas', 'Descasque três batatas, por favor.', 'i'),
        x('La tortilla lleva ____ y huevo.', 'patata', 'A tortilha leva batata e ovo.'),
        x('¡Di ____! Salió la foto.', 'patata', 'Diga "xis"! A foto saiu.', 'pp'),
      ],
      note: 'Na América Latina se diz papa.',
    }),
    s('bocado', 'noun', {
      definition: 'cantidad de comida que se mete en la boca de una vez',
      definitionPt: 'quantidade de comida que se põe na boca de uma vez',
      translationPt: 'mordida, bocado', english: 'bite, mouthful', gender: 'm', topics: ['food'],
      examples: [
        x('Se lo comió de un ____.', 'bocado', 'Comeu de uma só mordida.', 'pp'),
        x('Prueba un ____ del mío.', 'bocado', 'Prove uma mordida do meu.', 'i'),
        x('No probé ____ en todo el día.', 'bocado', 'Não comi nada o dia todo.', 'pp'),
      ],
    }),
    s('delicia', 'noun', {
      definition: 'algo muy rico o muy agradable',
      definitionPt: 'algo muito gostoso ou muito agradável',
      translationPt: 'delícia', english: 'delight', gender: 'f', topics: ['food', 'feelings'],
      examples: [
        x('Este queso es una ____.', 'delicia', 'Este queijo é uma delícia.'),
        x('Probamos las ____ del barrio.', 'delicias', 'Provamos as delícias do bairro.', 'pp'),
        x('Nadar de noche es una ____.', 'delicia', 'Nadar à noite é uma delícia.'),
      ],
    }),
    s('cinematográfico', 'adjective', {
      definition: 'relacionado con las películas',
      definitionPt: 'relacionado com os filmes',
      translationPt: 'cinematográfico', english: 'film (related)', topics: ['hobbies'],
      examples: [
        x('La industria ____ crece.', 'cinematográfica', 'A indústria cinematográfica cresce.'),
        x('Fue un robo ____.', 'cinematográfico', 'Foi um roubo cinematográfico.', 'pp'),
        x('Hay tres estudios ____.', 'cinematográficos', 'Há três estúdios cinematográficos.'),
      ],
    }),
    s('teatral', 'adjective', {
      definition: 'relacionado con obras en escenario; también, exagerado',
      definitionPt: 'relacionado com peças no palco; também, exagerado',
      translationPt: 'teatral', english: 'theatrical', topics: ['hobbies', 'descriptions'],
      examples: [
        x('Dirige un grupo ____.', 'teatral', 'Dirige um grupo teatral.'),
        x('Se despidió de forma ____.', 'teatral', 'Despediu-se de forma teatral.', 'pp'),
        x('Sus gestos son ____.', 'teatrales', 'Os gestos dele são teatrais.'),
      ],
    }),
    s('jamón', 'noun', {
      definition: 'pierna de cerdo con sal que se come en láminas',
      definitionPt: 'perna de porco com sal que se come em fatias',
      translationPt: 'presunto', english: 'ham', gender: 'm', topics: ['food'],
      examples: [
        x('Corta el ____ muy fino.', 'jamón', 'Corte o presunto bem fininho.', 'i'),
        x('Había ____ colgados del techo.', 'jamones', 'Havia presuntos pendurados no teto.', 'im'),
        x('Un bocadillo de ____, por favor.', 'jamón', 'Um sanduíche de presunto, por favor.'),
      ],
    }),
    s('tocino', 'noun', {
      definition: 'carne de cerdo con mucha grasa',
      definitionPt: 'carne de porco com muita gordura',
      translationPt: 'toucinho, bacon', english: 'bacon', gender: 'm', topics: ['food'],
      examples: [
        x('Desayuna huevos con ____.', 'tocino', 'Toma café da manhã com ovos e bacon.'),
        x('El guiso lleva un poco de ____.', 'tocino', 'O ensopado leva um pouco de toucinho.'),
        x('Quítale el ____, soy vegetariano.', 'tocino', 'Tire o bacon, sou vegetariano.', 'i'),
      ],
    }),
    s('salmón', 'noun', {
      definition: 'pescado de carne rosada que sube los ríos',
      definitionPt: 'peixe de carne rosada que sobe os rios',
      translationPt: 'salmão', english: 'salmon', gender: 'm', topics: ['food', 'animals'],
      examples: [
        x('El ____ nada contra la corriente.', 'salmón', 'O salmão nada contra a corrente.'),
        x('Pedí ____ con limón.', 'salmón', 'Pedi salmão com limão.', 'pp'),
        x('Los osos pescan ____.', 'salmones', 'Os ursos pescam salmões.'),
      ],
    }),
    s('parrilla', 'noun', {
      definition: 'objeto de metal para asar sobre el fuego; también, lugar donde se come carne',
      definitionPt: 'objeto de metal para assar sobre o fogo; também, lugar onde se come carne',
      translationPt: 'grelha, churrasqueira', english: 'grill', gender: 'f', topics: ['food', 'home'],
      examples: [
        x('Pescado a la ____ y ensalada.', 'parrilla', 'Peixe na grelha e salada.'),
        x('Enciende la ____, que tengo hambre.', 'parrilla', 'Acenda a churrasqueira, que estou com fome.', 'i'),
        x('Limpiar la ____ es lo peor.', 'parrilla', 'Limpar a grelha é o pior.'),
      ],
    }),
    s('paladar', 'noun', {
      definition: 'parte de arriba de la boca; también, capacidad de sentir los sabores',
      definitionPt: 'parte de cima da boca; também, capacidade de sentir os sabores',
      translationPt: 'céu da boca; paladar', english: 'palate', gender: 'm', topics: ['health', 'food'],
      examples: [
        x('Me quemé el ____ con la sopa.', 'paladar', 'Queimei o céu da boca com a sopa.', 'pp'),
        x('Tiene un ____ exigente.', 'paladar', 'Tem um paladar exigente.'),
        x('Hay vinos para todos los ____.', 'paladares', 'Há vinhos para todos os paladares.'),
      ],
    }),
    s('crujiente', 'adjective', {
      definition: 'que hace ruido al morderlo',
      definitionPt: 'que faz barulho ao ser mordido',
      translationPt: 'crocante', english: 'crunchy, crispy', topics: ['food', 'descriptions'],
      antonym: ['blando', 'mole'],
      examples: [
        x('El pan está ____.', 'crujiente', 'O pão está crocante.'),
        x('Me gustan las patatas ____.', 'crujientes', 'Gosto de batatas crocantes.'),
        x('Fríelo hasta que esté ____.', 'crujiente', 'Frite até ficar crocante.', 'i'),
      ],
    }),
    s('chef', 'noun', {
      definition: 'cocinero profesional de un restaurante',
      definitionPt: 'cozinheiro profissional de um restaurante',
      translationPt: 'chef', english: 'chef', gender: 'm', topics: ['work', 'food'],
      examples: [
        x('El ____ probó la salsa y gritó.', 'chef', 'O chef provou o molho e gritou.', 'pp'),
        x('La ____ tiene tres estrellas.', 'chef', 'A chef tem três estrelas.'),
        x('Los ____ cenan pizza.', 'chefs', 'Os chefs jantam pizza.'),
      ],
    }),
    s('guion', 'noun', {
      definition: 'texto con lo que dicen y hacen los actores; también, signo corto entre palabras',
      definitionPt: 'texto com o que os atores dizem e fazem; também, sinal curto entre palavras',
      translationPt: 'roteiro; hífen', english: 'script; hyphen', gender: 'm', topics: ['hobbies', 'communication'],
      examples: [
        x('Perdió el ____ en el metro.', 'guion', 'Perdeu o roteiro no metrô.', 'pp'),
        x('Escribe ____ en servilletas.', 'guiones', 'Escreve roteiros em guardanapos.'),
        x('Esa palabra lleva ____.', 'guion', 'Essa palavra tem hífen.'),
      ],
    }),
    s('degustar', 'verb', {
      definition: 'probar una comida o bebida con calma y placer',
      definitionPt: 'provar uma comida ou bebida com calma e prazer',
      translationPt: 'degustar', english: 'to taste, to savor', topics: ['food', 'actions'],
      synonyms: { saborear: 'saborear' },
      examples: [
        x('____ seis quesos distintos.', 'Degustamos', 'Degustamos seis queijos diferentes.', 'pp'),
        x('Vino a ____, no a llenarse.', 'degustar', 'Veio degustar, não encher a barriga.', 'inf'),
        x('El jurado ____ cada plato.', 'degusta', 'O júri degusta cada prato.'),
      ],
    }),
    s('cartelera', 'noun', {
      definition: 'lista de películas y obras que se pueden ver ahora',
      definitionPt: 'lista de filmes e peças que se podem ver agora',
      translationPt: 'programação (de cinema), cartaz', english: 'listings, what\'s on', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Mira la ____ antes de salir.', 'cartelera', 'Olhe a programação antes de sair.', 'i'),
        x('Lleva un año en ____.', 'cartelera', 'Está há um ano em cartaz.'),
        x('La ____ cambia los viernes.', 'cartelera', 'A programação muda às sextas.'),
      ],
    }),
    s('gourmet', 'adjective', {
      definition: 'de mucha calidad, para personas que saben de cocina',
      definitionPt: 'de muita qualidade, para pessoas que entendem de cozinha',
      translationPt: 'gourmet', english: 'gourmet', topics: ['food', 'descriptions'],
      examples: [
        x('Compré sal ____ por error.', 'gourmet', 'Comprei sal gourmet por engano.', 'pp'),
        x('Es una hamburguesa ____.', 'gourmet', 'É um hambúrguer gourmet.'),
        x('Abrieron una tienda ____.', 'gourmet', 'Abriram uma loja gourmet.', 'pp'),
      ],
    }),
  ],
  ...sanSebastianTalk,
}
