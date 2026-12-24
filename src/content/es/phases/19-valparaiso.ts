import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 19: Valparaíso. Painted hills and a poet's house: art, music, books and saying what you
// like.

const s = spanishSense('A2')

export const phase19: Phase = {
  id: 'es:a2:07',
  number: 19,
  cefr: 'A2',
  city: 'Valparaíso',
  region: 'Chile',
  arrival: 'Casas de todas as cores se penduram nos morros, um funicular range até o alto e cada muro é um quadro. Aqui viveu Pablo Neruda, e hoje a conversa é sobre arte, música e livros.',
  senses: [
    s('pintar', 'verb', {
      definition: 'poner color en una pared o hacer un cuadro',
      definitionPt: 'pôr cor em uma parede ou fazer um quadro',
      translationPt: 'pintar', english: 'to paint', topics: ['hobbies', 'home'],
      examples: [
        x('Los vecinos ____ sus casas de colores.', 'pintan', 'Os vizinhos pintam as casas de várias cores.'),
        x('Yo ____ esa puerta de verde.', 'pinté', 'Eu pintei essa porta de verde.', 'pp'),
        x('Una chica ____ un gato en la escalera.', 'pintaba', 'Uma moça pintava um gato na escada.', 'im'),
      ],
    }),
    s('dibujar', 'verb', {
      definition: 'hacer figuras con un lápiz',
      definitionPt: 'fazer figuras com um lápis',
      translationPt: 'desenhar', english: 'to draw', topics: ['hobbies'],
      examples: [
        x('Mi sobrina ____ barcos muy bien.', 'dibuja', 'Minha sobrinha desenha barcos muito bem.'),
        x('Yo no sé ____ manos.', 'dibujar', 'Eu não sei desenhar mãos.', 'inf'),
        x('De niño ____ en todos los cuadernos.', 'dibujaba', 'Quando criança eu desenhava em todos os cadernos.', 'im'),
      ],
      note: 'Falso amigo: diseñar é "projetar" (design). Desenho é dibujo.',
    }),
    s('inventar', 'verb', {
      definition: 'crear algo nuevo con la cabeza',
      definitionPt: 'criar algo novo com a cabeça',
      translationPt: 'inventar', english: 'to invent', topics: ['work', 'hobbies'],
      synonyms: { crear: 'criar' },
      examples: [
        x('¿Quién ____ la guitarra?', 'inventó', 'Quem inventou o violão?', 'pp'),
        x('Mi padre ____ canciones para dormir.', 'inventa', 'Meu pai inventa canções de ninar.'),
        x('Siempre ____ excusas para no bailar.', 'inventas', 'Você sempre inventa desculpas para não dançar.'),
      ],
    }),
    s('dedicar', 'verb', {
      definition: 'dar tiempo o trabajo a algo; también, ofrecer una obra a alguien',
      definitionPt: 'dar tempo ou trabalho a algo; também, oferecer uma obra a alguém',
      translationPt: 'dedicar', english: 'to dedicate', topics: ['work', 'hobbies'],
      examples: [
        x('Le ____ este poema a mi madre.', 'dedico', 'Dedico este poema à minha mãe.'),
        x('La cantante ____ su vida a la música.', 'dedicó', 'A cantora dedicou a vida à música.', 'pp'),
        x('Yo me ____ a restaurar muebles.', 'dedico', 'Eu trabalho restaurando móveis.'),
      ],
      note: '¿A qué te dedicas? = o que você faz (profissão)?',
    }),
    s('expresar', 'verb', {
      definition: 'decir o mostrar lo que sentimos',
      definitionPt: 'dizer ou mostrar o que sentimos',
      translationPt: 'expressar', english: 'to express', topics: ['communication', 'feelings'],
      examples: [
        x('La pintura ____ su tristeza.', 'expresa', 'A pintura expressa a tristeza dele.'),
        x('Los bailarines ____ mucho con las manos.', 'expresan', 'Os bailarinos expressam muito com as mãos.'),
        x('Me cuesta ____ lo que siento.', 'expresar', 'Tenho dificuldade para expressar o que sinto.', 'inf'),
      ],
    }),
    s('describir', 'verb', {
      definition: 'explicar con palabras cómo es algo',
      definitionPt: 'explicar com palavras como é algo',
      translationPt: 'descrever', english: 'to describe', topics: ['communication'],
      examples: [
        x('Neruda ____ el mar en sus poemas.', 'describe', 'Neruda descreve o mar nos seus poemas.'),
        x('El testigo ____ al ladrón.', 'describió', 'A testemunha descreveu o ladrão.', 'pp'),
        x('¿Cómo ____ tú esta ciudad?', 'describes', 'Como você descreve esta cidade?'),
      ],
    }),
    s('grabar', 'verb', {
      definition: 'guardar sonidos o imágenes en un aparato',
      definitionPt: 'guardar sons ou imagens em um aparelho',
      translationPt: 'gravar', english: 'to record', topics: ['hobbies', 'communication'],
      examples: [
        x('La banda ____ su disco en un garaje.', 'grabó', 'A banda gravou o disco em uma garagem.', 'pp'),
        x('Yo ____ los sonidos del puerto.', 'grabo', 'Eu gravo os sons do porto.'),
        x('Aquí ____ una serie de televisión.', 'graban', 'Aqui gravam uma série de televisão.'),
      ],
    }),
    s('publicar', 'verb', {
      definition: 'hacer que un libro o una noticia llegue a la gente',
      definitionPt: 'fazer um livro ou uma notícia chegar às pessoas',
      translationPt: 'publicar', english: 'to publish', topics: ['communication', 'work'],
      examples: [
        x('Mi amiga ____ su primer libro.', 'publicó', 'Minha amiga publicou o primeiro livro dela.', 'pp'),
        x('La revista ____ poemas de jóvenes.', 'publica', 'A revista publica poemas de jovens.'),
        x('Yo ____ mis fotos cada viernes.', 'publico', 'Eu publico as minhas fotos toda sexta.'),
      ],
    }),
    s('representar', 'verb', {
      definition: 'ser la imagen de algo; también, hacer una obra de teatro',
      definitionPt: 'ser a imagem de algo; também, fazer uma peça de teatro',
      translationPt: 'representar', english: 'to represent; to perform', topics: ['hobbies'],
      examples: [
        x('El mural ____ la vida del puerto.', 'representa', 'O mural representa a vida do porto.'),
        x('Los actores ____ un drama antiguo.', 'representan', 'Os atores representam um drama antigo.'),
        x('¿Qué ____ esta figura?', 'representaba', 'O que esta figura representava?', 'im'),
      ],
    }),
    s('sorprender', 'verb', {
      definition: 'hacer algo que nadie espera',
      definitionPt: 'fazer algo que ninguém espera',
      translationPt: 'surpreender', english: 'to surprise', topics: ['feelings'],
      examples: [
        x('Me ____ el precio del cuadro.', 'sorprendió', 'O preço do quadro me surpreendeu.', 'pp'),
        x('Esta ciudad me ____ en cada esquina.', 'sorprende', 'Esta cidade me surpreende em cada esquina.'),
        x('Los magos ____ a los niños.', 'sorprenden', 'Os mágicos surpreendem as crianças.'),
      ],
    }),
    s('interesar', 'verb', {
      definition: 'dar ganas de saber más',
      definitionPt: 'dar vontade de saber mais',
      translationPt: 'interessar', english: 'to interest', topics: ['feelings', 'hobbies'],
      examples: [
        x('Me ____ mucho la historia del arte.', 'interesa', 'Eu me interesso muito pela história da arte.'),
        x('¿Te ____ los museos?', 'interesan', 'Você se interessa por museus?'),
        x('A Diego no le ____ la poesía.', 'interesaba', 'O Diego não se interessava por poesia.', 'im'),
      ],
      note: 'Funciona como gustar: me interesa el arte, me interesan los libros.',
    }),
    s('admirar', 'verb', {
      definition: 'mirar o pensar en alguien con mucho respeto',
      definitionPt: 'olhar ou pensar em alguém com muito respeito',
      translationPt: 'admirar', english: 'to admire', topics: ['feelings', 'people'],
      examples: [
        x('Yo ____ a los pintores de la calle.', 'admiro', 'Eu admiro os pintores de rua.'),
        x('Los turistas ____ la vista desde el cerro.', 'admiran', 'Os turistas admiram a vista do morro.'),
        x('Todos ____ su voz.', 'admiraban', 'Todos admiravam a voz dela.', 'im'),
      ],
    }),
    s('colgar', 'verb', {
      definition: 'poner algo en alto, sin tocar el suelo; también, terminar una llamada',
      definitionPt: 'pôr algo no alto, sem tocar o chão; também, terminar uma ligação',
      translationPt: 'pendurar; desligar (o telefone)', english: 'to hang; to hang up', topics: ['home', 'communication'],
      examples: [
        x('Yo ____ los cuadros en el pasillo.', 'cuelgo', 'Eu penduro os quadros no corredor.'),
        x('Se enojó y me ____ el teléfono.', 'colgó', 'Ficou bravo e desligou o telefone na minha cara.', 'pp'),
        x('La ropa ____ de los balcones.', 'cuelga', 'A roupa fica pendurada nas varandas.'),
      ],
    }),
    s('gritar', 'verb', {
      definition: 'hablar con la voz muy alta',
      definitionPt: 'falar com a voz muito alta',
      translationPt: 'gritar', english: 'to shout', topics: ['communication'],
      examples: [
        x('Yo no ____ nunca en casa.', 'grito', 'Eu nunca grito em casa.'),
        x('El vendedor ____ los precios.', 'gritaba', 'O vendedor gritava os preços.', 'im'),
        x('Los fans ____ su nombre.', 'gritan', 'Os fãs gritam o nome dela.'),
      ],
    }),
    s('reconocer', 'verb', {
      definition: 'saber quién es alguien al verlo otra vez; también, decir que algo es verdad',
      definitionPt: 'saber quem é alguém ao vê-lo de novo; também, dizer que algo é verdade',
      translationPt: 'reconhecer', english: 'to recognize, to admit', topics: ['people'],
      examples: [
        x('No te ____ con ese sombrero.', 'reconocí', 'Não te reconheci com esse chapéu.', 'pp'),
        x('Yo ____ su voz entre mil.', 'reconozco', 'Eu reconheço a voz dela entre mil.'),
        x('El pintor ____ su error.', 'reconoce', 'O pintor reconhece o erro dele.'),
      ],
    }),
    s('claramente', 'adverb', {
      definition: 'de manera fácil de ver o entender',
      definitionPt: 'de maneira fácil de ver ou entender',
      translationPt: 'claramente', english: 'clearly', topics: ['communication'],
      examples: [
        x('Explica todo muy ____.', 'claramente', 'Explica tudo muito claramente.'),
        x('Desde el cerro se ve ____ el puerto.', 'claramente', 'Do morro dá para ver claramente o porto.'),
        x('Es ____ una copia, no el original.', 'claramente', 'É claramente uma cópia, não o original.'),
      ],
    }),
    s('actualmente', 'adverb', {
      definition: 'en este tiempo, en estos días',
      definitionPt: 'neste tempo, nestes dias',
      translationPt: 'atualmente', english: 'currently', topics: ['time'],
      synonyms: { ahora: 'agora' },
      examples: [
        x('____ la casa del poeta es un museo.', 'Actualmente', 'Atualmente a casa do poeta é um museu.'),
        x('Mi hermana vive ____ en Chile.', 'actualmente', 'Minha irmã mora atualmente no Chile.'),
        x('____ escribo mi segunda novela.', 'Actualmente', 'Atualmente escrevo o meu segundo romance.'),
      ],
    }),
    s('últimamente', 'adverb', {
      definition: 'en los días o semanas de antes',
      definitionPt: 'nos dias ou semanas anteriores',
      translationPt: 'ultimamente', english: 'lately', topics: ['time'],
      examples: [
        x('____ duermo muy mal.', 'Últimamente', 'Ultimamente durmo muito mal.'),
        x('¿Has leído algo bueno ____?', 'últimamente', 'Você leu algo bom ultimamente?', 'pf'),
        x('____ pintan muchos murales aquí.', 'Últimamente', 'Ultimamente pintam muitos murais aqui.'),
      ],
    }),
    s('nuevamente', 'adverb', {
      definition: 'otra vez',
      definitionPt: 'outra vez',
      translationPt: 'novamente', english: 'again', topics: ['time'],
      examples: [
        x('El funicular está cerrado ____.', 'nuevamente', 'O funicular está fechado novamente.'),
        x('Leí ____ aquel cuento.', 'nuevamente', 'Li novamente aquele conto.', 'pp'),
        x('____, muchas gracias por todo.', 'Nuevamente', 'Novamente, muito obrigado por tudo.'),
      ],
    }),
    s('brillante', 'adjective', {
      definition: 'que tiene mucha luz; también, muy inteligente',
      definitionPt: 'que tem muita luz; também, muito inteligente',
      translationPt: 'brilhante', english: 'bright, brilliant', topics: ['descriptions'],
      examples: [
        x('Usa colores muy ____.', 'brillantes', 'Usa cores muito brilhantes.'),
        x('Tuviste una idea ____.', 'brillante', 'Você teve uma ideia brilhante.', 'pp'),
        x('Es una violinista ____.', 'brillante', 'É uma violinista brilhante.'),
      ],
    }),
    s('original', 'adjective', {
      definition: 'que es el primero y no una copia; también, nuevo y diferente',
      definitionPt: 'que é o primeiro e não uma cópia; também, novo e diferente',
      translationPt: 'original', english: 'original', topics: ['descriptions'],
      examples: [
        x('El cuadro ____ está en Santiago.', 'original', 'O quadro original está em Santiago.'),
        x('Tus ideas son muy ____.', 'originales', 'Suas ideias são muito originais.'),
        x('Buscan un regalo ____.', 'original', 'Procuram um presente original.'),
      ],
    }),
    s('clásico', 'adjective', {
      definition: 'que siempre gusta y no pasa de moda',
      definitionPt: 'que sempre agrada e não sai de moda',
      translationPt: 'clássico', english: 'classic', topics: ['hobbies', 'descriptions'],
      examples: [
        x('Escucho música ____ para trabajar.', 'clásica', 'Ouço música clássica para trabalhar.'),
        x('Es un cuento ____ para niños.', 'clásico', 'É um conto clássico para crianças.'),
        x('Me gustan las películas ____.', 'clásicas', 'Gosto de filmes clássicos.'),
      ],
    }),
    s('popular', 'adjective', {
      definition: 'que gusta a mucha gente',
      definitionPt: 'que agrada a muita gente',
      translationPt: 'popular', english: 'popular', topics: ['people', 'hobbies'],
      examples: [
        x('La cueca es un baile ____ chileno.', 'popular', 'A cueca é uma dança popular chilena.'),
        x('Es el actor más ____ del país.', 'popular', 'É o ator mais popular do país.'),
        x('Los libros ____ cuestan menos.', 'populares', 'Os livros populares custam menos.'),
      ],
    }),
    s('morado', 'adjective', {
      definition: 'del color de la uva',
      definitionPt: 'da cor da uva',
      translationPt: 'roxo', english: 'purple', topics: ['descriptions'],
      examples: [
        x('Hay una casa ____ en el cerro.', 'morada', 'Tem uma casa roxa no morro.'),
        x('Tengo el ojo ____ por el golpe.', 'morado', 'Estou com o olho roxo por causa da pancada.'),
        x('Se pintó las uñas ____.', 'moradas', 'Pintou as unhas de roxo.', 'pp'),
      ],
      note: 'Falso amigo: a morada (casa) é vivienda ou hogar.',
    }),
    s('romántico', 'adjective', {
      definition: 'que habla de amor',
      definitionPt: 'que fala de amor',
      translationPt: 'romântico', english: 'romantic', topics: ['feelings'],
      examples: [
        x('Cenamos en un sitio muy ____.', 'romántico', 'Jantamos em um lugar muito romântico.'),
        x('Mi marido no es nada ____.', 'romántico', 'Meu marido não é nada romântico.'),
        x('Escribía cartas ____.', 'románticas', 'Escrevia cartas românticas.', 'im'),
      ],
    }),
    s('loco', 'adjective', {
      definition: 'que hace cosas sin sentido',
      definitionPt: 'que faz coisas sem sentido',
      translationPt: 'louco', english: 'crazy', topics: ['people', 'feelings'],
      examples: [
        x('¿Estás ____? ¡Son las tres de la mañana!', 'loco', 'Você está louco? São três da manhã!'),
        x('Tuvo una idea ____ y funcionó.', 'loca', 'Teve uma ideia louca e deu certo.', 'pp'),
        x('Los poetas están un poco ____.', 'locos', 'Os poetas são um pouco loucos.'),
      ],
    }),
    s('genial', 'adjective', {
      definition: 'muy bueno, muy divertido',
      definitionPt: 'muito bom, muito divertido',
      translationPt: 'genial, ótimo', english: 'great', topics: ['descriptions'],
      examples: [
        x('¡El concierto fue ____!', 'genial', 'O show foi genial!', 'pp'),
        x('Tus primos son ____.', 'geniales', 'Seus primos são ótimos.'),
        x('—¿Vamos al teatro? —¡____!', 'Genial', '— Vamos ao teatro? — Ótimo!'),
      ],
    }),
    s('aburrido', 'adjective', {
      definition: 'que no nos divierte',
      definitionPt: 'que não nos diverte',
      translationPt: 'chato; entediado', english: 'boring; bored', topics: ['feelings'],
      antonym: ['divertido', 'divertido'],
      examples: [
        x('La película era muy ____.', 'aburrida', 'O filme era muito chato.', 'im'),
        x('Estoy ____, ¿jugamos a algo?', 'aburrido', 'Estou entediado, vamos jogar alguma coisa?'),
        x('Los domingos de lluvia son ____.', 'aburridos', 'Os domingos de chuva são chatos.'),
      ],
      note: 'Ser aburrido é "ser chato"; estar aburrido é "estar entediado". Falso amigo: aborrecido (bravo) é enojado.',
    }),
    s('bello', 'adjective', {
      definition: 'muy bonito',
      definitionPt: 'muito bonito',
      translationPt: 'belo', english: 'beautiful', topics: ['descriptions'],
      synonyms: { hermoso: 'lindo' }, antonym: ['feo', 'feio'],
      examples: [
        x('Es el puerto más ____ del Pacífico.', 'bello', 'É o porto mais belo do Pacífico.'),
        x('Escribió versos muy ____.', 'bellos', 'Escreveu versos muito belos.', 'pp'),
        x('¡Qué tarde tan ____!', 'bella', 'Que tarde bela!'),
      ],
    }),
    s('color', 'noun', {
      definition: 'el rojo, el azul o el verde, por ejemplo',
      definitionPt: 'o vermelho, o azul ou o verde, por exemplo',
      translationPt: 'cor', english: 'color', gender: 'm', topics: ['descriptions'],
      examples: [
        x('¿De qué ____ es tu casa?', 'color', 'De que cor é a sua casa?'),
        x('Cada cerro tiene sus ____.', 'colores', 'Cada morro tem as suas cores.'),
        x('El ____ del mar cambia por la tarde.', 'color', 'A cor do mar muda à tarde.'),
      ],
      note: 'Em espanhol é masculino: el color.',
    }),
    s('arte', 'noun', {
      definition: 'la pintura, la música o el teatro, por ejemplo',
      definitionPt: 'a pintura, a música ou o teatro, por exemplo',
      translationPt: 'arte', english: 'art', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El ____ está en todas las paredes.', 'arte', 'A arte está em todas as paredes.'),
        x('Estudio ____ en Valparaíso.', 'arte', 'Estudo arte em Valparaíso.'),
        x('Cocinar bien es un ____.', 'arte', 'Cozinhar bem é uma arte.'),
      ],
      note: 'No singular é masculino (el arte); no plural, feminino (las bellas artes).',
    }),
    s('artista', 'noun', {
      definition: 'persona que pinta, canta o actúa',
      definitionPt: 'pessoa que pinta, canta ou atua',
      translationPt: 'artista', english: 'artist', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x('El ____ firma su mural.', 'artista', 'O artista assina o mural dele.'),
        x('Los ____ viven en el cerro Alegre.', 'artistas', 'Os artistas moram no morro Alegre.'),
        x('De joven quería ser ____.', 'artista', 'Quando jovem queria ser artista.', 'im'),
      ],
    }),
    s('obra', 'noun', {
      definition: 'lo que hace un artista; también, casa que están construyendo',
      definitionPt: 'o que um artista faz; também, casa que estão construindo',
      translationPt: 'obra; peça', english: 'work (of art); play', gender: 'f', topics: ['hobbies', 'work'],
      examples: [
        x('Es la ____ más famosa del pintor.', 'obra', 'É a obra mais famosa do pintor.'),
        x('Vimos una ____ de teatro en la calle.', 'obra', 'Vimos uma peça de teatro na rua.', 'pp'),
        x('Las ____ del metro hacen mucho ruido.', 'obras', 'As obras do metrô fazem muito barulho.'),
      ],
    }),
    s('pintura', 'noun', {
      definition: 'cuadro; también, líquido de color para las paredes',
      definitionPt: 'quadro; também, líquido colorido para as paredes',
      translationPt: 'pintura; tinta', english: 'painting; paint', gender: 'f', topics: ['hobbies', 'home'],
      examples: [
        x('La ____ todavía está fresca.', 'pintura', 'A tinta ainda está fresca.'),
        x('Hay ____ en las escaleras.', 'pinturas', 'Tem pinturas nas escadas.'),
        x('Necesito ____ azul para la puerta.', 'pintura', 'Preciso de tinta azul para a porta.'),
      ],
      note: 'Tinta de parede é pintura; tinta, em espanhol, é a da caneta.',
    }),
    s('cuadro', 'noun', {
      definition: 'obra que ponemos en la pared',
      definitionPt: 'obra que pomos na parede',
      translationPt: 'quadro', english: 'picture, painting', gender: 'm', topics: ['hobbies', 'home'],
      examples: [
        x('Compré un ____ en la feria.', 'cuadro', 'Comprei um quadro na feira.', 'pp'),
        x('Los ____ del pasillo son de mi tía.', 'cuadros', 'Os quadros do corredor são da minha tia.'),
        x('El ____ está torcido.', 'cuadro', 'O quadro está torto.'),
      ],
      note: 'A lousa da escola é pizarra. A equipe (quadro de futebol) também pode ser cuadro no Uruguai.',
    }),
    s('dibujo', 'noun', {
      definition: 'figura hecha con lápiz',
      definitionPt: 'figura feita com lápis',
      translationPt: 'desenho', english: 'drawing', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Mi hijo me regaló un ____.', 'dibujo', 'Meu filho me deu um desenho de presente.', 'pp'),
        x('Guardo todos sus ____.', 'dibujos', 'Guardo todos os desenhos dele.'),
        x('Los sábados ve ____ animados.', 'dibujos', 'Aos sábados vê desenhos animados.'),
      ],
    }),
    s('poeta', 'noun', {
      definition: 'persona que escribe versos',
      definitionPt: 'pessoa que escreve versos',
      translationPt: 'poeta', english: 'poet', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x('El ____ tenía tres casas.', 'poeta', 'O poeta tinha três casas.', 'im'),
        x('Chile es un país de ____.', 'poetas', 'O Chile é um país de poetas.'),
        x('Un ____ vende sus versos en la plaza.', 'poeta', 'Um poeta vende seus versos na praça.'),
      ],
    }),
    s('poema', 'noun', {
      definition: 'texto en versos',
      definitionPt: 'texto em versos',
      translationPt: 'poema', english: 'poem', gender: 'm', topics: ['hobbies', 'communication'],
      examples: [
        x('Sé este ____ de memoria.', 'poema', 'Sei este poema de cor.'),
        x('Escribió veinte ____ de amor.', 'poemas', 'Escreveu vinte poemas de amor.', 'pp'),
        x('Léeme un ____ antes de dormir.', 'poema', 'Leia um poema para mim antes de dormir.', 'i'),
      ],
    }),
    s('cuento', 'noun', {
      definition: 'historia corta',
      definitionPt: 'história curta',
      translationPt: 'conto, historinha', english: 'short story, tale', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Mi abuelo me contaba ____ de piratas.', 'cuentos', 'Meu avô me contava histórias de piratas.', 'im'),
        x('El ____ termina con una boda.', 'cuento', 'O conto termina com um casamento.'),
        x('Leo un ____ cada noche.', 'cuento', 'Leio um conto toda noite.'),
      ],
      note: 'Contar cuentos também é "inventar desculpas".',
    }),
    s('novela', 'noun', {
      definition: 'libro largo que cuenta una historia',
      definitionPt: 'livro comprido que conta uma história',
      translationPt: 'romance; novela', english: 'novel; soap opera', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Leí esta ____ en dos días.', 'novela', 'Li este romance em dois dias.', 'pp'),
        x('Escribe ____ de misterio.', 'novelas', 'Escreve romances de mistério.'),
        x('Mi abuela no se pierde la ____ de las ocho.', 'novela', 'Minha avó não perde a novela das oito.'),
      ],
      note: 'O livro que chamamos de "romance" é novela. Romance, em espanhol, é namoro.',
    }),
    s('escritor', 'noun', {
      definition: 'persona que hace libros',
      definitionPt: 'pessoa que faz livros',
      translationPt: 'escritor', english: 'writer', gender: 'm', topics: ['people', 'work'],
      synonyms: { autor: 'autor' },
      examples: [
        x('El ____ firma libros esta tarde.', 'escritor', 'O escritor autografa livros esta tarde.'),
        x('Los ____ trabajan de madrugada.', 'escritores', 'Os escritores trabalham de madrugada.'),
        x('Conocí a un ____ en el funicular.', 'escritor', 'Conheci um escritor no funicular.', 'pp'),
      ],
    }),
    s('teatro', 'noun', {
      definition: 'lugar donde los actores hacen una obra',
      definitionPt: 'lugar onde os atores fazem uma peça',
      translationPt: 'teatro', english: 'theater', gender: 'm', topics: ['places', 'hobbies'],
      examples: [
        x('El ____ está lleno esta noche.', 'teatro', 'O teatro está cheio esta noite.'),
        x('Hago ____ desde los quince años.', 'teatro', 'Faço teatro desde os quinze anos.'),
        x('Los ____ cierran los lunes.', 'teatros', 'Os teatros fecham às segundas.'),
      ],
    }),
    s('baile', 'noun', {
      definition: 'movimiento del cuerpo con música; también, fiesta para moverse así',
      definitionPt: 'movimento do corpo com música; também, festa para se mexer assim',
      translationPt: 'dança; baile', english: 'dance', gender: 'm', topics: ['hobbies'],
      examples: [
        x('La cueca es un ____ con pañuelos.', 'baile', 'A cueca é uma dança com lenços.'),
        x('Se conocieron en un ____ del pueblo.', 'baile', 'Eles se conheceram em um baile da cidade.', 'pp'),
        x('Aprendo ____ de todo el mundo.', 'bailes', 'Aprendo danças do mundo todo.'),
      ],
    }),
    s('concierto', 'noun', {
      definition: 'espectáculo de música',
      definitionPt: 'espetáculo de música',
      translationPt: 'show, concerto', english: 'concert', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El ____ es gratis.', 'concierto', 'O show é grátis.'),
        x('Fui a tres ____ este mes.', 'conciertos', 'Fui a três shows este mês.', 'pp'),
        x('Después del ____ fuimos a cenar.', 'concierto', 'Depois do show fomos jantar.', 'pp'),
      ],
    }),
    s('instrumento', 'noun', {
      definition: 'la guitarra, el piano o el violín, por ejemplo',
      definitionPt: 'o violão, o piano ou o violino, por exemplo',
      translationPt: 'instrumento', english: 'instrument', gender: 'm', topics: ['hobbies'],
      examples: [
        x('¿Tocas algún ____?', 'instrumento', 'Você toca algum instrumento?'),
        x('El charango es un ____ pequeño.', 'instrumento', 'O charango é um instrumento pequeno.'),
        x('Los ____ van en el camión.', 'instrumentos', 'Os instrumentos vão no caminhão.'),
      ],
    }),
    s('guitarra', 'noun', {
      definition: 'objeto de madera con seis cuerdas para hacer música',
      definitionPt: 'objeto de madeira com seis cordas para fazer música',
      translationPt: 'violão; guitarra', english: 'guitar', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Toca la ____ en la calle.', 'guitarra', 'Toca violão na rua.'),
        x('La banda tiene dos ____ eléctricas.', 'guitarras', 'A banda tem duas guitarras elétricas.'),
        x('Aprendí ____ con mi tío.', 'guitarra', 'Aprendi violão com o meu tio.', 'pp'),
      ],
      note: 'Violão é guitarra; a do rock é guitarra eléctrica. Falso amigo: violón é "contrabaixo".',
    }),
    s('imagen', 'noun', {
      definition: 'foto o figura de algo',
      definitionPt: 'foto ou figura de algo',
      translationPt: 'imagem', english: 'image', gender: 'f', topics: ['hobbies', 'communication'],
      examples: [
        x('Esta ____ dio la vuelta al mundo.', 'imagen', 'Esta imagem deu a volta ao mundo.', 'pp'),
        x('El libro tiene muchas ____.', 'imágenes', 'O livro tem muitas imagens.'),
        x('Una ____ vale más que mil palabras.', 'imagen', 'Uma imagem vale mais que mil palavras.'),
      ],
    }),
    s('estilo', 'noun', {
      definition: 'manera propia de hacer algo',
      definitionPt: 'maneira própria de fazer algo',
      translationPt: 'estilo', english: 'style', gender: 'm', topics: ['descriptions', 'hobbies'],
      examples: [
        x('Me gusta tu ____ de escribir.', 'estilo', 'Gosto do seu estilo de escrever.'),
        x('Mezcla dos ____ de música.', 'estilos', 'Mistura dois estilos de música.'),
        x('La casa es de ____ inglés.', 'estilo', 'A casa é de estilo inglês.'),
      ],
    }),
    s('revista', 'noun', {
      definition: 'publicación con fotos y artículos que sale cada semana o mes',
      definitionPt: 'publicação com fotos e artigos que sai toda semana ou todo mês',
      translationPt: 'revista', english: 'magazine', gender: 'f', topics: ['communication', 'hobbies'],
      examples: [
        x('Leo ____ en la peluquería.', 'revistas', 'Leio revistas no cabeleireiro.'),
        x('La ____ sale los viernes.', 'revista', 'A revista sai às sextas.'),
        x('Su foto está en una ____ de moda.', 'revista', 'A foto dela está em uma revista de moda.'),
      ],
    }),
    s('título', 'noun', {
      definition: 'nombre de un libro o de una película',
      definitionPt: 'nome de um livro ou de um filme',
      translationPt: 'título', english: 'title', gender: 'm', topics: ['hobbies', 'communication'],
      examples: [
        x('No recuerdo el ____ del libro.', 'título', 'Não me lembro do título do livro.'),
        x('Los ____ de sus cuadros son raros.', 'títulos', 'Os títulos dos quadros dele são estranhos.'),
        x('¿Qué ____ le ponemos al poema?', 'título', 'Que título damos ao poema?'),
      ],
    }),
  ],
}
