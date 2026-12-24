import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { pueblaTalk } from '../phrases/b1-puebla.ts'

// City 49: Puebla. The oldest public library in the Americas: books, characters and a good crime
// story.

const s = spanishSense('B1')

export const phase49: Phase = {
  id: 'es:b1:25',
  number: 49,
  cefr: 'B1',
  city: 'Puebla',
  region: 'México',
  arrival: 'Na Biblioteca Palafoxiana, a primeira biblioteca pública das Américas, há 45 mil livros em estantes de cedro. Você abre um deles e cai em um romance policial: um roubo, três suspeitos e um detetive que só pensa em mole.',
  senses: [
    s('autor', 'noun', {
      definition: 'persona que escribió un libro o creó una obra',
      definitionPt: 'pessoa que escreveu um livro ou criou uma obra',
      translationPt: 'autor', english: 'author', gender: 'm', topics: ['hobbies', 'work'],
      examples: [
        x('El ____ firma libros esta tarde.', 'autor', 'O autor autografa livros hoje à tarde.'),
        x('Nadie conoce al ____ de la carta.', 'autor', 'Ninguém conhece o autor da carta.'),
        x('Los ____ viven de otra cosa.', 'autores', 'Os autores vivem de outra coisa.'),
      ],
    }),
    s('editor', 'noun', {
      definition: 'persona que prepara libros para publicarlos',
      definitionPt: 'pessoa que prepara livros para publicar',
      translationPt: 'editor', english: 'editor', gender: 'm', topics: ['work'],
      examples: [
        x('Mi ____ quiere otro final.', 'editor', 'Meu editor quer outro final.'),
        x('Tres ____ rechazaron la novela.', 'editores', 'Três editores recusaram o romance.', 'pp'),
        x('El ____ corta sin piedad.', 'editor', 'O editor corta sem piedade.'),
      ],
    }),
    s('protagonista', 'noun', {
      definition: 'persona principal de una historia',
      definitionPt: 'pessoa principal de uma história',
      translationPt: 'protagonista', english: 'main character', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El ____ no tiene nombre.', 'protagonista', 'O protagonista não tem nome.'),
        x('Los ____ se odian al principio.', 'protagonistas', 'Os protagonistas se odeiam no começo.'),
        x('El gato es el verdadero ____.', 'protagonista', 'O gato é o verdadeiro protagonista.'),
      ],
    }),
    s('personaje', 'noun', {
      definition: 'persona inventada de un libro o película',
      definitionPt: 'pessoa inventada de um livro ou filme',
      translationPt: 'personagem', english: 'character', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Es mi ____ favorito.', 'personaje', 'É o meu personagem favorito.'),
        x('La novela tiene cuarenta ____.', 'personajes', 'O romance tem quarenta personagens.'),
        x('Ese vecino es todo un ____.', 'personaje', 'Esse vizinho é uma figura.'),
      ],
    }),
    s('trama', 'noun', {
      definition: 'lo que pasa en una historia',
      definitionPt: 'o que acontece em uma história',
      translationPt: 'trama, enredo', english: 'plot', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ engancha desde la primera página.', 'trama', 'A trama prende desde a primeira página.'),
        x('No entendí la ____.', 'trama', 'Não entendi o enredo.', 'pp'),
        x('Sus ____ siempre sorprenden.', 'tramas', 'As tramas dele sempre surpreendem.'),
      ],
    }),
    s('drama', 'noun', {
      definition: 'obra o situación triste y seria',
      definitionPt: 'obra ou situação triste e séria',
      translationPt: 'drama', english: 'drama', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Es un ____ de tres horas.', 'drama', 'É um drama de três horas.'),
        x('No hagas un ____ por eso.', 'drama', 'Não faça um drama por isso.', 's'),
        x('Prefiero los ____ a las comedias.', 'dramas', 'Prefiro os dramas às comédias.'),
      ],
    }),
    s('comedia', 'noun', {
      definition: 'obra que hace reír',
      definitionPt: 'obra que faz rir',
      translationPt: 'comédia', english: 'comedy', gender: 'f', topics: ['hobbies'],
      antonym: ['tragedia', 'tragédia'],
      examples: [
        x('Vimos una ____ romántica.', 'comedia', 'Vimos uma comédia romântica.', 'pp'),
        x('Escribe ____ para el teatro.', 'comedias', 'Escreve comédias para o teatro.'),
        x('La ____ termina en boda.', 'comedia', 'A comédia termina em casamento.'),
      ],
    }),
    s('ficción', 'noun', {
      definition: 'historias inventadas',
      definitionPt: 'histórias inventadas',
      translationPt: 'ficção', english: 'fiction', gender: 'f', topics: ['hobbies'],
      antonym: ['realidad', 'realidade'],
      examples: [
        x('Leo ____ antes de dormir.', 'ficción', 'Leio ficção antes de dormir.'),
        x('La realidad supera a la ____.', 'ficción', 'A realidade supera a ficção.'),
        x('Es una película de ciencia ____.', 'ficción', 'É um filme de ficção científica.'),
      ],
    }),
    s('relato', 'noun', {
      definition: 'historia, casi siempre corta',
      definitionPt: 'história, quase sempre curta',
      translationPt: 'conto, relato', english: 'story, account', gender: 'm', topics: ['hobbies', 'communication'],
      synonyms: { cuento: 'conto' },
      examples: [
        x('El ____ ocupa dos páginas.', 'relato', 'O conto ocupa duas páginas.'),
        x('Su ____ cambió tres veces.', 'relato', 'O relato dele mudou três vezes.', 'pp'),
        x('Es un libro de ____.', 'relatos', 'É um livro de contos.'),
      ],
    }),
    s('lector', 'noun', {
      definition: 'persona que lee',
      definitionPt: 'pessoa que lê',
      translationPt: 'leitor', english: 'reader', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El ____ descubre al culpable antes.', 'lector', 'O leitor descobre o culpado antes.'),
        x('La biblioteca recibe a cien ____ al día.', 'lectores', 'A biblioteca recebe cem leitores por dia.'),
        x('Es un gran ____ de poesía.', 'lector', 'É um grande leitor de poesia.'),
      ],
    }),
    s('tinta', 'noun', {
      definition: 'líquido de color para escribir',
      definitionPt: 'líquido colorido para escrever',
      translationPt: 'tinta (de escrever)', english: 'ink', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Se acabó la ____.', 'tinta', 'A tinta acabou.', 'pp'),
        x('Escribe con ____ verde.', 'tinta', 'Escreve com tinta verde.'),
        x('Los libros usan dos ____: negra y roja.', 'tintas', 'Os livros usam duas tintas: preta e vermelha.'),
      ],
      note: 'Tinta de parede é pintura.',
    }),
    s('edición', 'noun', {
      definition: 'conjunto de libros iguales que salen a la vez',
      definitionPt: 'conjunto de livros iguais que saem ao mesmo tempo',
      translationPt: 'edição', english: 'edition', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Es la primera ____.', 'edición', 'É a primeira edição.'),
        x('La ____ de bolsillo es más barata.', 'edición', 'A edição de bolso é mais barata.'),
        x('Colecciona ____ raras.', 'ediciones', 'Coleciona edições raras.'),
      ],
    }),
    s('crítica', 'noun', {
      definition: 'opinión sobre una obra o una persona, a veces negativa',
      definitionPt: 'opinião sobre uma obra ou pessoa, às vezes negativa',
      translationPt: 'crítica', english: 'criticism, review', gender: 'f', topics: ['communication'],
      examples: [
        x('La novela tuvo buenas ____.', 'críticas', 'O romance teve boas críticas.', 'pp'),
        x('Acepta las ____ con humor.', 'críticas', 'Aceita as críticas com humor.'),
        x('Es una ____ a la sociedad.', 'crítica', 'É uma crítica à sociedade.'),
      ],
    }),
    s('imaginación', 'noun', {
      definition: 'capacidad de crear ideas en la mente',
      definitionPt: 'capacidade de criar ideias na mente',
      translationPt: 'imaginação', english: 'imagination', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Los niños tienen mucha ____.', 'imaginación', 'As crianças têm muita imaginação.'),
        x('Usa la ____.', 'imaginación', 'Use a imaginação.', 'i'),
        x('Es producto de tu ____.', 'imaginación', 'É fruto da sua imaginação.'),
      ],
    }),
    s('poesía', 'noun', {
      definition: 'arte de escribir versos',
      definitionPt: 'arte de escrever versos',
      translationPt: 'poesia', english: 'poetry', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Lee ____ en el metro.', 'poesía', 'Lê poesia no metrô.'),
        x('Sor Juana escribió ____ y teatro.', 'poesía', 'Sóror Juana escreveu poesia e teatro.', 'pp'),
        x('Memorizó dos ____.', 'poesías', 'Decorou duas poesias.', 'pp'),
      ],
    }),
    s('literatura', 'noun', {
      definition: 'arte de escribir libros',
      definitionPt: 'arte de escrever livros',
      translationPt: 'literatura', english: 'literature', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Da clases de ____.', 'literatura', 'Dá aulas de literatura.'),
        x('La ____ mexicana me encanta.', 'literatura', 'Adoro a literatura mexicana.'),
        x('Ganó el Nobel de ____.', 'Literatura', 'Ganhou o Nobel de Literatura.', 'pp'),
      ],
    }),
    s('asesino', 'noun', {
      definition: 'persona que mata a otra',
      definitionPt: 'pessoa que mata outra',
      translationPt: 'assassino', english: 'murderer', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ es el jardinero.', 'asesino', 'O assassino é o jardineiro.'),
        x('Los ____ siempre vuelven al lugar.', 'asesinos', 'Os assassinos sempre voltam ao local.'),
        x('Adiviné quién era el ____.', 'asesino', 'Adivinhei quem era o assassino.', 'im'),
      ],
    }),
    s('detective', 'noun', {
      definition: 'persona que investiga un crimen',
      definitionPt: 'pessoa que investiga um crime',
      translationPt: 'detetive', english: 'detective', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ no cree en casualidades.', 'detective', 'O detetive não acredita em coincidências.'),
        x('Contrató a un ____.', 'detective', 'Contratou um detetive.', 'pp'),
        x('Los ____ beben demasiado café.', 'detectives', 'Os detetives bebem café demais.'),
      ],
    }),
    s('delito', 'noun', {
      definition: 'acción contra la ley',
      definitionPt: 'ação contra a lei',
      translationPt: 'crime, delito', english: 'crime', gender: 'm', topics: ['work'],
      synonyms: { crimen: 'crime' },
      examples: [
        x('Robar un libro es un ____.', 'delito', 'Roubar um livro é crime.'),
        x('Bajaron los ____ en el centro.', 'delitos', 'Diminuíram os crimes no centro.', 'pp'),
        x('No cometió ningún ____.', 'delito', 'Não cometeu nenhum crime.', 'pp'),
      ],
      note: 'Crimen existe, mas costuma ser algo grave, como um assassinato.',
    }),
    s('sospechoso', 'adjective', {
      definition: 'que parece haber hecho algo malo',
      definitionPt: 'que parece ter feito algo ruim',
      translationPt: 'suspeito', english: 'suspicious', topics: ['people'],
      examples: [
        x('Hay un hombre ____ en la puerta.', 'sospechoso', 'Tem um homem suspeito na porta.'),
        x('Su historia es ____.', 'sospechosa', 'A história dele é suspeita.'),
        x('Los tres parecen ____.', 'sospechosos', 'Os três parecem suspeitos.'),
      ],
    }),
    s('sospecha', 'noun', {
      definition: 'idea de que alguien hizo algo malo',
      definitionPt: 'ideia de que alguém fez algo ruim',
      translationPt: 'suspeita', english: 'suspicion', gender: 'f', topics: ['feelings'],
      examples: [
        x('Tengo una ____.', 'sospecha', 'Tenho uma suspeita.'),
        x('Sus ____ eran ciertas.', 'sospechas', 'As suspeitas dela eram verdadeiras.', 'im'),
        x('Actúa para no levantar ____.', 'sospechas', 'Age para não levantar suspeitas.'),
      ],
    }),
    s('agente', 'noun', {
      definition: 'persona que trabaja en la policía o para otra persona',
      definitionPt: 'pessoa que trabalha na polícia ou para outra pessoa',
      translationPt: 'agente', english: 'agent, officer', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ pidió los documentos.', 'agente', 'O agente pediu os documentos.', 'pp'),
        x('Es ____ de viajes.', 'agente', 'É agente de viagens.'),
        x('Llegaron dos ____ sin uniforme.', 'agentes', 'Chegaram dois agentes sem uniforme.', 'pp'),
      ],
    }),
    s('celda', 'noun', {
      definition: 'habitación pequeña de una cárcel',
      definitionPt: 'quarto pequeno de uma cadeia',
      translationPt: 'cela', english: 'cell', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ mide dos metros.', 'celda', 'A cela mede dois metros.'),
        x('Los monjes dormían en ____.', 'celdas', 'Os monges dormiam em celas.', 'im'),
        x('Escribió la novela en su ____.', 'celda', 'Escreveu o romance na cela.', 'pp'),
      ],
    }),
    s('prisión', 'noun', {
      definition: 'lugar donde encierran a los criminales',
      definitionPt: 'lugar onde prendem os criminosos',
      translationPt: 'prisão', english: 'prison', gender: 'f', topics: ['places'],
      synonyms: { cárcel: 'cadeia' },
      examples: [
        x('Pasó diez años en ____.', 'prisión', 'Passou dez anos na prisão.', 'pp'),
        x('La vieja ____ es ahora un museo.', 'prisión', 'A velha prisão agora é um museu.'),
        x('Las ____ están llenas.', 'prisiones', 'As prisões estão cheias.'),
      ],
    }),
    s('jurado', 'noun', {
      definition: 'grupo de personas que decide en un juicio o concurso',
      definitionPt: 'grupo de pessoas que decide em um julgamento ou concurso',
      translationPt: 'júri', english: 'jury', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ no se pone de acuerdo.', 'jurado', 'O júri não chega a um acordo.'),
        x('Es ____ de un concurso de mole.', 'jurado', 'É jurado de um concurso de mole.'),
        x('Los ____ salieron en silencio.', 'jurados', 'Os jurados saíram em silêncio.', 'pp'),
      ],
    }),
    s('tribunal', 'noun', {
      definition: 'lugar donde trabajan los jueces',
      definitionPt: 'lugar onde trabalham os juízes',
      translationPt: 'tribunal', english: 'court', gender: 'm', topics: ['places', 'work'],
      examples: [
        x('El ____ abre a las nueve.', 'tribunal', 'O tribunal abre às nove.'),
        x('Se verán en el ____.', 'tribunal', 'Vão se ver no tribunal.', 'f'),
        x('Los ____ tardan mucho.', 'tribunales', 'Os tribunais demoram muito.'),
      ],
    }),
    s('sentencia', 'noun', {
      definition: 'decisión final de un juez',
      definitionPt: 'decisão final de um juiz',
      translationPt: 'sentença', english: 'sentence, ruling', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ sorprendió a todos.', 'sentencia', 'A sentença surpreendeu todo mundo.', 'pp'),
        x('Leyeron la ____ de pie.', 'sentencia', 'Leram a sentença de pé.', 'pp'),
        x('Las ____ son públicas.', 'sentencias', 'As sentenças são públicas.'),
      ],
    }),
    s('robo', 'noun', {
      definition: 'acción de quitar algo a otro',
      definitionPt: 'ação de tirar algo de outro',
      translationPt: 'roubo', english: 'robbery, theft', gender: 'm', topics: ['actions'],
      examples: [
        x('El ____ fue a medianoche.', 'robo', 'O roubo foi à meia-noite.', 'pp'),
        x('Hubo dos ____ esta semana.', 'robos', 'Houve dois roubos esta semana.', 'pp'),
        x('¿Cien pesos por un café? ¡Es un ____!', 'robo', 'Cem pesos por um café? É um roubo!'),
      ],
    }),
    s('secuestro', 'noun', {
      definition: 'crimen de llevarse a alguien por la fuerza',
      definitionPt: 'crime de levar alguém à força',
      translationPt: 'sequestro', english: 'kidnapping', gender: 'm', topics: ['actions'],
      examples: [
        x('El ____ duró tres días.', 'secuestro', 'O sequestro durou três dias.', 'pp'),
        x('La serie trata de un ____.', 'secuestro', 'A série trata de um sequestro.'),
        x('Resolvió varios ____.', 'secuestros', 'Resolveu vários sequestros.', 'pp'),
      ],
    }),
    s('cómplice', 'noun', {
      definition: 'persona que ayuda en un crimen o travesura',
      definitionPt: 'pessoa que ajuda em um crime ou travessura',
      translationPt: 'cúmplice', english: 'accomplice', gender: 'm', topics: ['people'],
      examples: [
        x('El ladrón tenía un ____.', 'cómplice', 'O ladrão tinha um cúmplice.', 'im'),
        x('Mi abuelo es mi ____ en la cocina.', 'cómplice', 'Meu avô é meu cúmplice na cozinha.'),
        x('Los ____ hablaron primero.', 'cómplices', 'Os cúmplices falaram primeiro.', 'pp'),
      ],
    }),
    s('asesinato', 'noun', {
      definition: 'crimen de matar a alguien',
      definitionPt: 'crime de matar alguém',
      translationPt: 'assassinato', english: 'murder', gender: 'm', topics: ['actions'],
      examples: [
        x('El ____ ocurre en el capítulo dos.', 'asesinato', 'O assassinato acontece no capítulo dois.'),
        x('Investiga tres ____.', 'asesinatos', 'Investiga três assassinatos.'),
        x('Nadie vio el ____.', 'asesinato', 'Ninguém viu o assassinato.', 'pp'),
      ],
    }),
    s('cadáver', 'noun', {
      definition: 'cuerpo de una persona muerta',
      definitionPt: 'corpo de uma pessoa morta',
      translationPt: 'cadáver', english: 'corpse', gender: 'm', topics: ['health'],
      examples: [
        x('El ____ desapareció.', 'cadáver', 'O cadáver desapareceu.', 'pp'),
        x('Encontraron el ____ en la biblioteca.', 'cadáver', 'Encontraram o cadáver na biblioteca.', 'pp'),
        x('En sus novelas hay muchos ____.', 'cadáveres', 'Nos romances dela há muitos cadáveres.'),
      ],
    }),
    s('pista', 'noun', {
      definition: 'señal que ayuda a descubrir algo; también, camino para aviones',
      definitionPt: 'sinal que ajuda a descobrir algo; também, caminho para aviões',
      translationPt: 'pista', english: 'clue; runway', gender: 'f', topics: ['work', 'transport'],
      examples: [
        x('Dame una ____.', 'pista', 'Me dê uma pista.', 'i'),
        x('El detective sigue la ____ del dinero.', 'pista', 'O detetive segue a pista do dinheiro.'),
        x('Las ____ llevan a la cocina.', 'pistas', 'As pistas levam à cozinha.'),
      ],
    }),
    s('identidad', 'noun', {
      definition: 'quién es una persona',
      definitionPt: 'quem é uma pessoa',
      translationPt: 'identidade', english: 'identity', gender: 'f', topics: ['people'],
      examples: [
        x('Usa una ____ falsa.', 'identidad', 'Usa uma identidade falsa.'),
        x('La comida es parte de nuestra ____.', 'identidad', 'A comida é parte da nossa identidade.'),
        x('Tiene dos ____.', 'identidades', 'Tem duas identidades.'),
      ],
    }),
    s('juicio', 'noun', {
      definition: 'proceso ante un juez; también, capacidad de pensar bien',
      definitionPt: 'processo diante de um juiz; também, capacidade de pensar bem',
      translationPt: 'julgamento; juízo', english: 'trial; judgment', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ empieza el lunes.', 'juicio', 'O julgamento começa na segunda.'),
        x('Perdió el ____ por amor.', 'juicio', 'Perdeu o juízo por amor.', 'pp'),
        x('Los ____ son abiertos al público.', 'juicios', 'Os julgamentos são abertos ao público.'),
      ],
    }),
    s('imprimir', 'verb', {
      definition: 'poner un texto en papel con una máquina',
      definitionPt: 'pôr um texto no papel com uma máquina',
      translationPt: 'imprimir', english: 'to print', topics: ['work'],
      examples: [
        x('____ los boletos.', 'Imprimí', 'Imprimi as passagens.', 'pp'),
        x('Aquí se ____ los primeros libros.', 'imprimieron', 'Aqui foram impressos os primeiros livros.', 'pp'),
        x('No puedo ____ en color.', 'imprimir', 'Não consigo imprimir em cores.', 'inf'),
      ],
    }),
    s('narrar', 'verb', {
      definition: 'contar una historia',
      definitionPt: 'contar uma história',
      translationPt: 'narrar', english: 'to narrate', topics: ['communication'],
      synonyms: { contar: 'contar' },
      examples: [
        x('La abuela ____ y nadie respira.', 'narra', 'A avó narra e ninguém respira.'),
        x('Un muerto ____ la novela.', 'narra', 'Um morto narra o romance.'),
        x('____ el partido sin voz.', 'Narró', 'Narrou a partida sem voz.', 'pp'),
      ],
    }),
    s('asesinar', 'verb', {
      definition: 'matar a una persona a propósito',
      definitionPt: 'matar uma pessoa de propósito',
      translationPt: 'assassinar', english: 'to murder', topics: ['actions'],
      synonyms: { matar: 'matar' },
      examples: [
        x('Lo ____ en su despacho.', 'asesinaron', 'Foi assassinado no escritório.', 'pp'),
        x('Nadie sabe quién ____ al duque.', 'asesinó', 'Ninguém sabe quem assassinou o duque.', 'pp'),
        x('Quería ____ a su socio.', 'asesinar', 'Queria assassinar o sócio.', 'inf'),
      ],
    }),
    s('acusar', 'verb', {
      definition: 'decir que alguien hizo algo malo',
      definitionPt: 'dizer que alguém fez algo ruim',
      translationPt: 'acusar', english: 'to accuse', topics: ['communication'],
      antonym: ['defender', 'defender'],
      examples: [
        x('Me ____ sin pruebas.', 'acusan', 'Eles me acusam sem provas.'),
        x('____ a su hermano del robo.', 'Acusó', 'Acusou o irmão do roubo.', 'pp'),
        x('No puedes ____ a cualquiera.', 'acusar', 'Você não pode acusar qualquer um.', 'inf'),
      ],
    }),
    s('arrestar', 'verb', {
      definition: 'llevarse la policía a alguien',
      definitionPt: 'a polícia levar alguém',
      translationPt: 'prender', english: 'to arrest', topics: ['work'],
      synonyms: { detener: 'deter' },
      examples: [
        x('La policía lo ____ en el aeropuerto.', 'arrestó', 'A polícia o prendeu no aeroporto.', 'pp'),
        x('____ a los dos cómplices.', 'Arrestaron', 'Prenderam os dois cúmplices.', 'pp'),
        x('Van a ____ al culpable.', 'arrestar', 'Vão prender o culpado.', 'inf'),
      ],
    }),
    s('sospechar', 'verb', {
      definition: 'creer que alguien hizo algo o que algo pasa',
      definitionPt: 'achar que alguém fez algo ou que algo acontece',
      translationPt: 'suspeitar', english: 'to suspect', topics: ['communication'],
      examples: [
        x('____ del mayordomo.', 'Sospecho', 'Suspeito do mordomo.'),
        x('Nadie ____ de ella.', 'sospechaba', 'Ninguém suspeitava dela.', 'im'),
        x('¿De quién ____?', 'sospechas', 'De quem você suspeita?'),
      ],
    }),
    s('secuestrar', 'verb', {
      definition: 'llevarse a alguien por la fuerza',
      definitionPt: 'levar alguém à força',
      translationPt: 'sequestrar', english: 'to kidnap', topics: ['actions'],
      examples: [
        x('____ al perro del conde.', 'Secuestraron', 'Sequestraram o cachorro do conde.', 'pp'),
        x('Te voy a ____ este fin de semana.', 'secuestrar', 'Vou te sequestrar neste fim de semana.', 'inf'),
        x('Un pirata ____ a la princesa.', 'secuestra', 'Um pirata sequestra a princesa.'),
      ],
    }),
    s('cometer', 'verb', {
      definition: 'hacer algo malo o un error',
      definitionPt: 'fazer algo ruim ou um erro',
      translationPt: 'cometer', english: 'to commit', topics: ['actions'],
      examples: [
        x('____ un error enorme.', 'Cometí', 'Cometi um erro enorme.', 'pp'),
        x('Todos ____ errores.', 'cometemos', 'Todos nós cometemos erros.'),
        x('Volvió a ____ el mismo delito.', 'cometer', 'Voltou a cometer o mesmo crime.', 'inf'),
      ],
    }),
    s('literario', 'adjective', {
      definition: 'de los libros',
      definitionPt: 'dos livros',
      translationPt: 'literário', english: 'literary', topics: ['hobbies'],
      examples: [
        x('Ganó un premio ____.', 'literario', 'Ganhou um prêmio literário.', 'pp'),
        x('Organiza una noche ____.', 'literaria', 'Organiza uma noite literária.'),
        x('Hay varios cafés ____.', 'literarios', 'Há vários cafés literários.'),
      ],
    }),
    s('criminal', 'adjective', {
      definition: 'que está contra la ley de forma grave',
      definitionPt: 'que está contra a lei de forma grave',
      translationPt: 'criminoso, criminal', english: 'criminal', topics: ['work'],
      examples: [
        x('Es una organización ____.', 'criminal', 'É uma organização criminosa.'),
        x('Estudia la mente ____.', 'criminal', 'Estuda a mente criminosa.'),
        x('Tienen planes ____.', 'criminales', 'Têm planos criminosos.'),
      ],
    }),
    s('judicial', 'adjective', {
      definition: 'de los jueces y las leyes',
      definitionPt: 'dos juízes e das leis',
      translationPt: 'judicial', english: 'judicial', topics: ['work'],
      examples: [
        x('Es un error ____.', 'judicial', 'É um erro judicial.'),
        x('El proceso ____ tarda años.', 'judicial', 'O processo judicial demora anos.'),
        x('Tiene problemas ____.', 'judiciales', 'Tem problemas judiciais.'),
      ],
    }),
    s('cómico', 'adjective', {
      definition: 'que hace reír',
      definitionPt: 'que faz rir',
      translationPt: 'cômico', english: 'comic, funny', topics: ['hobbies'],
      synonyms: { gracioso: 'engraçado' },
      examples: [
        x('Fue una escena ____.', 'cómica', 'Foi uma cena cômica.', 'pp'),
        x('El detective es ____ sin querer.', 'cómico', 'O detetive é cômico sem querer.'),
        x('Actúa en obras ____.', 'cómicas', 'Atua em peças cômicas.'),
      ],
    }),
    s('justicia', 'noun', {
      definition: 'acción de dar a cada uno lo que merece',
      definitionPt: 'ação de dar a cada um o que merece',
      translationPt: 'justiça', english: 'justice', gender: 'f', topics: ['work'],
      examples: [
        x('Solo piden ____.', 'justicia', 'Só pedem justiça.'),
        x('Al final se hizo ____.', 'justicia', 'No fim se fez justiça.', 'pp'),
        x('La ____ es lenta aquí.', 'justicia', 'A justiça é lenta aqui.'),
      ],
    }),
    s('tragedia', 'noun', {
      definition: 'hecho u obra muy triste',
      definitionPt: 'fato ou obra muito triste',
      translationPt: 'tragédia', english: 'tragedy', gender: 'f', topics: ['hobbies', 'feelings'],
      antonym: ['comedia', 'comédia'],
      examples: [
        x('Fue una ____ para el país.', 'tragedia', 'Foi uma tragédia para o país.', 'pp'),
        x('Lee ____ griegas.', 'tragedias', 'Lê tragédias gregas.'),
        x('La historia acaba en ____.', 'tragedia', 'A história acaba em tragédia.'),
      ],
    }),
    s('episodio', 'noun', {
      definition: 'parte de una serie; también, hecho dentro de una historia',
      definitionPt: 'parte de uma série; também, fato dentro de uma história',
      translationPt: 'episódio', english: 'episode', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El último ____ me hizo llorar.', 'episodio', 'O último episódio me fez chorar.', 'pp'),
        x('Faltan dos ____.', 'episodios', 'Faltam dois episódios.'),
        x('Es un ____ oscuro de la historia.', 'episodio', 'É um episódio obscuro da história.'),
      ],
    }),
  ],
  ...pueblaTalk,
}
