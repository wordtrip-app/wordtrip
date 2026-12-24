import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { oaxacaTalk } from '../phrases/b1-oaxaca.ts'

// City 45: Oaxaca. Day of the Dead: family, loss, fear and memory, with flowers and music.

const s = spanishSense('B1')

export const phase45: Phase = {
  id: 'es:b1:21',
  number: 45,
  cefr: 'B1',
  city: 'Oaxaca',
  region: 'México',
  arrival: 'Pétalas laranja marcam o caminho da rua até a mesa: é para os mortos não se perderem. Em Oaxaca a saudade tem comida, música e caveira de açúcar com o seu nome. Aqui se fala da morte sem baixar a voz.',
  senses: [
    s('esqueleto', 'noun', {
      definition: 'todos los huesos del cuerpo',
      definitionPt: 'todos os ossos do corpo',
      translationPt: 'esqueleto', english: 'skeleton', gender: 'm', topics: ['health'],
      examples: [
        x('Un ____ con sombrero toca la guitarra.', 'esqueleto', 'Um esqueleto de chapéu toca violão.'),
        x('Los ____ bailan en la calle.', 'esqueletos', 'Os esqueletos dançam na rua.'),
        x('Se disfrazó de ____.', 'esqueleto', 'Fantasiou-se de esqueleto.', 'pp'),
      ],
    }),
    s('ataúd', 'noun', {
      definition: 'caja para un muerto',
      definitionPt: 'caixa para um morto',
      translationPt: 'caixão', english: 'coffin', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ está lleno de flores.', 'ataúd', 'O caixão está cheio de flores.'),
        x('Venden ____ de chocolate.', 'ataúdes', 'Vendem caixões de chocolate.'),
        x('Cargaron el ____ entre seis.', 'ataúd', 'Carregaram o caixão em seis pessoas.', 'pp'),
      ],
    }),
    s('cementerio', 'noun', {
      definition: 'lugar donde descansan los muertos',
      definitionPt: 'lugar onde descansam os mortos',
      translationPt: 'cemitério', english: 'cemetery', gender: 'm', topics: ['places'],
      examples: [
        x('Cenamos en el ____ con la familia.', 'cementerio', 'Jantamos no cemitério com a família.'),
        x('Los ____ se llenan de velas.', 'cementerios', 'Os cemitérios se enchem de velas.'),
        x('El ____ está detrás de la iglesia.', 'cementerio', 'O cemitério fica atrás da igreja.'),
      ],
      note: 'No México também se diz panteón.',
    }),
    s('altar', 'noun', {
      definition: 'mesa especial en una iglesia o para recordar a alguien',
      definitionPt: 'mesa especial em uma igreja ou para lembrar alguém',
      translationPt: 'altar', english: 'altar', gender: 'm', topics: ['people', 'home'],
      examples: [
        x('Pusieron su foto en el ____.', 'altar', 'Puseram a foto dele no altar.', 'pp'),
        x('El ____ tiene siete niveles.', 'altar', 'O altar tem sete níveis.'),
        x('Cada casa arma ____ distintos.', 'altares', 'Cada casa monta altares diferentes.'),
      ],
    }),
    s('fantasma', 'noun', {
      definition: 'espíritu de un muerto que se aparece',
      definitionPt: 'espírito de um morto que aparece',
      translationPt: 'fantasma', english: 'ghost', gender: 'm', topics: ['people'],
      examples: [
        x('Dicen que hay un ____ en el hotel.', 'fantasma', 'Dizem que há um fantasma no hotel.'),
        x('No creo en ____, pero cierro la puerta.', 'fantasmas', 'Não acredito em fantasmas, mas fecho a porta.'),
        x('Es un pueblo ____.', 'fantasma', 'É uma cidade fantasma.'),
      ],
    }),
    s('herencia', 'noun', {
      definition: 'lo que recibimos de alguien que murió',
      definitionPt: 'o que recebemos de alguém que morreu',
      translationPt: 'herança', english: 'inheritance, heritage', gender: 'f', topics: ['money', 'people'],
      examples: [
        x('Los hermanos pelean por la ____.', 'herencia', 'Os irmãos brigam pela herança.'),
        x('La fiesta es una ____ indígena.', 'herencia', 'A festa é uma herança indígena.'),
        x('Perdió dos ____ en el juego.', 'herencias', 'Perdeu duas heranças no jogo.', 'pp'),
      ],
    }),
    s('antepasado', 'noun', {
      definition: 'persona de la familia que vivió hace mucho',
      definitionPt: 'pessoa da família que viveu há muito tempo',
      translationPt: 'antepassado', english: 'ancestor', gender: 'm', topics: ['people'],
      examples: [
        x('Mis ____ eran zapotecas.', 'antepasados', 'Meus antepassados eram zapotecas.', 'im'),
        x('Lleva el nombre de un ____.', 'antepasado', 'Tem o nome de um antepassado.'),
        x('Hablan con sus ____ cada noviembre.', 'antepasados', 'Conversam com os antepassados todo novembro.'),
      ],
    }),
    s('funeral', 'noun', {
      definition: 'ceremonia para despedir a un muerto',
      definitionPt: 'cerimônia para se despedir de um morto',
      translationPt: 'funeral, enterro', english: 'funeral', gender: 'm', topics: ['people'],
      examples: [
        x('En su ____ tocó una banda.', 'funeral', 'No enterro dele tocou uma banda.', 'pp'),
        x('Llueve en todos los ____ de película.', 'funerales', 'Chove em todos os enterros de filme.'),
        x('El ____ es a las cuatro.', 'funeral', 'O funeral é às quatro.'),
      ],
    }),
    s('luto', 'noun', {
      definition: 'tiempo de dolor después de una muerte',
      definitionPt: 'tempo de dor depois de uma morte',
      translationPt: 'luto', english: 'mourning', gender: 'm', topics: ['feelings', 'people'],
      examples: [
        x('La familia está de ____.', 'luto', 'A família está de luto.'),
        x('Vistió de negro como señal de ____.', 'luto', 'Vestiu preto em sinal de luto.', 'pp'),
        x('El ____ no tiene calendario.', 'luto', 'O luto não tem calendário.'),
      ],
    }),
    s('monstruo', 'noun', {
      definition: 'ser feo que da miedo',
      definitionPt: 'ser feio que dá medo',
      translationPt: 'monstro', english: 'monster', gender: 'm', topics: ['people'],
      examples: [
        x('Hay un ____ debajo de mi cama.', 'monstruo', 'Tem um monstro embaixo da minha cama.'),
        x('Los niños dibujan ____ amables.', 'monstruos', 'As crianças desenham monstros gentis.'),
        x('Es un ____ del piano.', 'monstruo', 'É um monstro do piano.'),
      ],
    }),
    s('brujo', 'noun', {
      definition: 'hombre que hace magia',
      definitionPt: 'homem que faz magia',
      translationPt: 'bruxo', english: 'sorcerer', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ pide tres velas negras.', 'brujo', 'O bruxo pede três velas pretas.'),
        x('Dicen que los ____ viven en el monte.', 'brujos', 'Dizem que os bruxos moram no mato.'),
        x('Mi tío no es ____, solo adivina.', 'brujo', 'Meu tio não é bruxo, só adivinha.'),
      ],
    }),
    s('magia', 'noun', {
      definition: 'arte de hacer cosas imposibles',
      definitionPt: 'arte de fazer coisas impossíveis',
      translationPt: 'mágica, magia', english: 'magic', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La noche tiene ____.', 'magia', 'A noite tem magia.'),
        x('Aprendió ____ con un libro viejo.', 'magia', 'Aprendeu mágica com um livro velho.', 'pp'),
        x('La cena no aparece por arte de ____.', 'magia', 'O jantar não aparece por mágica.'),
      ],
    }),
    s('hechizo', 'noun', {
      definition: 'palabras o acciones de un brujo para cambiar algo',
      definitionPt: 'palavras ou ações de um bruxo para mudar algo',
      translationPt: 'feitiço', english: 'spell', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ dura hasta la medianoche.', 'hechizo', 'O feitiço dura até a meia-noite.'),
        x('Un beso rompió el ____.', 'hechizo', 'Um beijo quebrou o feitiço.', 'pp'),
        x('No existen los ____ de amor.', 'hechizos', 'Não existem feitiços de amor.'),
      ],
    }),
    s('vampiro', 'noun', {
      definition: 'ser que duerme de día y bebe sangre de noche',
      definitionPt: 'ser que dorme de dia e bebe sangue de noite',
      translationPt: 'vampiro', english: 'vampire', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ odia el ajo.', 'vampiro', 'O vampiro odeia alho.'),
        x('Es una película de ____.', 'vampiros', 'É um filme de vampiros.'),
        x('Duermo de día como un ____.', 'vampiro', 'Durmo de dia como um vampiro.'),
      ],
    }),
    s('pesadilla', 'noun', {
      definition: 'sueño que da miedo',
      definitionPt: 'sonho que dá medo',
      translationPt: 'pesadelo', english: 'nightmare', gender: 'f', topics: ['feelings'],
      examples: [
        x('Anoche tuve una ____.', 'pesadilla', 'Ontem à noite tive um pesadelo.', 'pp'),
        x('El tráfico es una ____.', 'pesadilla', 'O trânsito é um pesadelo.'),
        x('Las ____ terminan al despertar.', 'pesadillas', 'Os pesadelos terminam ao acordar.'),
      ],
    }),
    s('terror', 'noun', {
      definition: 'miedo muy grande',
      definitionPt: 'medo muito grande',
      translationPt: 'terror', english: 'terror, horror', gender: 'm', topics: ['feelings'],
      examples: [
        x('No veo películas de ____.', 'terror', 'Não vejo filmes de terror.'),
        x('Le tiene ____ a las arañas.', 'terror', 'Tem pavor de aranhas.'),
        x('Corrió con cara de ____.', 'terror', 'Correu com cara de terror.', 'pp'),
      ],
    }),
    s('creencia', 'noun', {
      definition: 'algo que una persona o un pueblo piensa que es verdad',
      definitionPt: 'algo que uma pessoa ou um povo pensa que é verdade',
      translationPt: 'crença', english: 'belief', gender: 'f', topics: ['people'],
      examples: [
        x('Respeto todas las ____.', 'creencias', 'Respeito todas as crenças.'),
        x('Es una ____ muy antigua.', 'creencia', 'É uma crença muito antiga.'),
        x('Según la ____, los muertos vuelven dos noches.', 'creencia', 'Segundo a crença, os mortos voltam duas noites.'),
      ],
    }),
    s('homenaje', 'noun', {
      definition: 'acto para mostrar admiración por alguien',
      definitionPt: 'ato para mostrar admiração por alguém',
      translationPt: 'homenagem', english: 'tribute', gender: 'm', topics: ['people'],
      examples: [
        x('La canción es un ____ a su madre.', 'homenaje', 'A canção é uma homenagem à mãe dele.'),
        x('Le hicieron un ____ en la plaza.', 'homenaje', 'Fizeram uma homenagem para ele na praça.', 'pp'),
        x('Recibió muchos ____ en vida.', 'homenajes', 'Recebeu muitas homenagens em vida.', 'pp'),
      ],
    }),
    s('sufrimiento', 'noun', {
      definition: 'dolor del cuerpo o del alma',
      definitionPt: 'dor do corpo ou da alma',
      translationPt: 'sofrimento', english: 'suffering', gender: 'm', topics: ['feelings'],
      examples: [
        x('Murió sin ____.', 'sufrimiento', 'Morreu sem sofrimento.', 'pp'),
        x('El ____ de los animales me duele.', 'sufrimiento', 'O sofrimento dos animais me dói.'),
        x('Olvidó sus ____ por una noche.', 'sufrimientos', 'Esqueceu os sofrimentos por uma noite.', 'pp'),
      ],
    }),
    s('tristeza', 'noun', {
      definition: 'lo que sentimos cuando queremos llorar',
      definitionPt: 'o que sentimos quando queremos chorar',
      translationPt: 'tristeza', english: 'sadness', gender: 'f', topics: ['feelings'],
      antonym: ['alegría', 'alegria'],
      examples: [
        x('La ____ también se canta.', 'tristeza', 'A tristeza também se canta.'),
        x('Me da ____ irme.', 'tristeza', 'Me dá tristeza ir embora.'),
        x('Ahoga sus ____ en chocolate.', 'tristezas', 'Afoga as tristezas no chocolate.'),
      ],
    }),
    s('consuelo', 'noun', {
      definition: 'lo que ayuda a sufrir menos',
      definitionPt: 'o que ajuda a sofrer menos',
      translationPt: 'consolo', english: 'comfort', gender: 'm', topics: ['feelings'],
      examples: [
        x('Tu abrazo fue mi ____.', 'consuelo', 'Seu abraço foi o meu consolo.', 'pp'),
        x('Es un ____ saber que estás bien.', 'consuelo', 'É um consolo saber que você está bem.'),
        x('Busca ____ en la música.', 'consuelo', 'Procura consolo na música.'),
      ],
    }),
    s('ausencia', 'noun', {
      definition: 'hecho de no estar en un lugar',
      definitionPt: 'fato de não estar em um lugar',
      translationPt: 'ausência', english: 'absence', gender: 'f', topics: ['people'],
      antonym: ['presencia', 'presença'],
      examples: [
        x('Su ____ se nota en la mesa.', 'ausencia', 'A ausência dele se nota na mesa.'),
        x('Lloró su ____ un año entero.', 'ausencia', 'Chorou a ausência dela um ano inteiro.', 'pp'),
        x('Tiene muchas ____ en el colegio.', 'ausencias', 'Tem muitas faltas no colégio.'),
      ],
    }),
    s('regreso', 'noun', {
      definition: 'acción de volver',
      definitionPt: 'ação de voltar',
      translationPt: 'volta, regresso', english: 'return', gender: 'm', topics: ['transport'],
      synonyms: { vuelta: 'volta' },
      examples: [
        x('Celebran el ____ de los muertos.', 'regreso', 'Comemoram a volta dos mortos.'),
        x('Nos vemos a mi ____.', 'regreso', 'A gente se vê na minha volta.'),
        x('Los ____ siempre parecen más cortos.', 'regresos', 'As voltas sempre parecem mais curtas.'),
      ],
    }),
    s('ofrenda', 'noun', {
      definition: 'regalo para un dios o para los muertos',
      definitionPt: 'presente para um deus ou para os mortos',
      translationPt: 'oferenda', english: 'offering', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ lleva pan, agua y sal.', 'ofrenda', 'A oferenda leva pão, água e sal.'),
        x('No toques la ____ del abuelo.', 'ofrenda', 'Não toque na oferenda do vovô.'),
        x('Las ____ se ponen a finales de octubre.', 'ofrendas', 'As oferendas são postas no fim de outubro.'),
      ],
    }),
    s('calavera', 'noun', {
      definition: 'huesos de la cabeza',
      definitionPt: 'ossos da cabeça',
      translationPt: 'caveira', english: 'skull', gender: 'f', topics: ['health'],
      examples: [
        x('Me regaló una ____ de azúcar.', 'calavera', 'Ele me deu uma caveira de açúcar.', 'pp'),
        x('Pintan ____ con flores.', 'calaveras', 'Pintam caveiras com flores.'),
        x('La ____ tiene mi nombre en la frente.', 'calavera', 'A caveira tem o meu nome na testa.'),
      ],
    }),
    s('respeto', 'noun', {
      definition: 'actitud de tratar bien a alguien por lo que es',
      definitionPt: 'atitude de tratar bem alguém pelo que é',
      translationPt: 'respeito', english: 'respect', gender: 'm', topics: ['people'],
      examples: [
        x('Entra en silencio, por ____.', 'respeto', 'Entre em silêncio, por respeito.', 'i'),
        x('Se ganó el ____ de todos.', 'respeto', 'Ganhou o respeito de todos.', 'pp'),
        x('Es una falta de ____.', 'respeto', 'É uma falta de respeito.'),
      ],
    }),
    s('criatura', 'noun', {
      definition: 'ser vivo; también, niño pequeño',
      definitionPt: 'ser vivo; também, criança pequena',
      translationPt: 'criatura; bebê', english: 'creature; baby', gender: 'f', topics: ['animals', 'people'],
      examples: [
        x('Los alebrijes son ____ de colores.', 'criaturas', 'Os alebrijes são criaturas coloridas.'),
        x('¡Pobre ____, tiene frío!', 'criatura', 'Coitadinho, está com frio!'),
        x('Es una ____ de tres cabezas.', 'criatura', 'É uma criatura de três cabeças.'),
      ],
    }),
    s('enterrar', 'verb', {
      definition: 'poner a un muerto o un objeto bajo tierra',
      definitionPt: 'pôr um morto ou um objeto embaixo da terra',
      translationPt: 'enterrar', english: 'to bury', topics: ['actions'],
      examples: [
        x('Lo ____ junto a su esposa.', 'enterraron', 'Foi enterrado ao lado da esposa.', 'pp'),
        x('Mi perro ____ los zapatos.', 'entierra', 'Meu cachorro enterra os sapatos.'),
        x('Quiere ____ el pasado.', 'enterrar', 'Quer enterrar o passado.', 'inf'),
      ],
    }),
    s('fallecer', 'verb', {
      definition: 'morir (forma respetuosa)',
      definitionPt: 'morrer (forma respeitosa)',
      translationPt: 'falecer', english: 'to pass away', topics: ['people'],
      synonyms: { morir: 'morrer' },
      examples: [
        x('Mi abuelo ____ en paz.', 'falleció', 'Meu avô faleceu em paz.', 'pp'),
        x('____ el mismo día.', 'Fallecieron', 'Faleceram no mesmo dia.', 'pp'),
        x('Si alguien ____, el pueblo entero ayuda.', 'fallece', 'Se alguém falece, a cidade inteira ajuda.'),
      ],
    }),
    s('honrar', 'verb', {
      definition: 'mostrar que valoramos mucho a alguien',
      definitionPt: 'mostrar que valorizamos muito alguém',
      translationPt: 'honrar', english: 'to honor', topics: ['people'],
      examples: [
        x('____ a los muertos con música.', 'Honramos', 'Honramos os mortos com música.'),
        x('Su visita nos ____.', 'honra', 'A sua visita nos honra.'),
        x('Quiso ____ a su maestro.', 'honrar', 'Quis honrar o seu mestre.', 'inf'),
      ],
    }),
    s('resucitar', 'verb', {
      definition: 'volver a la vida',
      definitionPt: 'voltar à vida',
      translationPt: 'ressuscitar', english: 'to come back to life', topics: ['people'],
      examples: [
        x('Con este café ____.', 'resucito', 'Com este café eu ressuscito.'),
        x('En la novela todos ____.', 'resucitan', 'Na novela todos ressuscitam.'),
        x('Mi celular ____ solo.', 'resucitó', 'Meu celular ressuscitou sozinho.', 'pp'),
      ],
    }),
    s('lamentar', 'verb', {
      definition: 'sentir pena por algo',
      definitionPt: 'sentir pena por algo',
      translationPt: 'lamentar', english: 'to regret, to be sorry', topics: ['feelings'],
      examples: [
        x('____ mucho su pérdida.', 'Lamento', 'Lamento muito a sua perda.'),
        x('____ la espera.', 'Lamentamos', 'Lamentamos a espera.'),
        x('____ no llegar a tiempo.', 'Lamentó', 'Lamentou não chegar a tempo.', 'pp'),
      ],
    }),
    s('iluminar', 'verb', {
      definition: 'dar luz',
      definitionPt: 'dar luz',
      translationPt: 'iluminar', english: 'to light up', topics: ['descriptions'],
      examples: [
        x('Las velas ____ las tumbas.', 'iluminan', 'As velas iluminam os túmulos.'),
        x('La luna ____ el camino.', 'ilumina', 'A lua ilumina o caminho.'),
        x('Una idea le ____ la cara.', 'iluminó', 'Uma ideia iluminou o rosto dela.', 'pp'),
      ],
    }),
    s('rogar', 'verb', {
      definition: 'pedir algo con mucha emoción',
      definitionPt: 'pedir algo com muita emoção',
      translationPt: 'implorar, rogar', english: 'to beg', topics: ['communication'],
      synonyms: { suplicar: 'suplicar' },
      examples: [
        x('Te lo ____, quédate.', 'ruego', 'Eu te imploro, fique.'),
        x('____ por los enfermos.', 'Rogaron', 'Rogaram pelos doentes.', 'pp'),
        x('Se hace de ____.', 'rogar', 'Ele se faz de rogado.', 'inf'),
      ],
    }),
    s('apariencia', 'noun', {
      definition: 'cómo se ve alguien o algo por fuera',
      definitionPt: 'como alguém ou algo parece por fora',
      translationPt: 'aparência', english: 'appearance', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Tiene ____ de cansado.', 'apariencia', 'Tem aparência de cansado.'),
        x('Las ____ engañan.', 'apariencias', 'As aparências enganam.'),
        x('Cuida mucho su ____.', 'apariencia', 'Cuida muito da aparência.'),
      ],
    }),
    s('mortal', 'adjective', {
      definition: 'que va a morir; que causa la muerte',
      definitionPt: 'que vai morrer; que causa a morte',
      translationPt: 'mortal', english: 'mortal, deadly', topics: ['health'],
      examples: [
        x('Todos somos ____.', 'mortales', 'Todos somos mortais.'),
        x('Fue un accidente ____.', 'mortal', 'Foi um acidente mortal.', 'pp'),
        x('Es un aburrimiento ____.', 'mortal', 'É um tédio mortal.'),
      ],
    }),
    s('mágico', 'adjective', {
      definition: 'que parece imposible o encantado',
      definitionPt: 'que parece impossível ou encantado',
      translationPt: 'mágico', english: 'magic, magical', topics: ['descriptions'],
      examples: [
        x('Fue un momento ____.', 'mágico', 'Foi um momento mágico.', 'pp'),
        x('Oaxaca es una ciudad ____.', 'mágica', 'Oaxaca é uma cidade mágica.'),
        x('No hay palabras ____.', 'mágicas', 'Não há palavras mágicas.'),
      ],
      note: 'O mágico do circo é mago.',
    }),
    s('espantoso', 'adjective', {
      definition: 'que da miedo; muy malo o muy feo',
      definitionPt: 'que dá medo; muito ruim ou muito feio',
      translationPt: 'espantoso, horrível', english: 'frightful, awful', topics: ['descriptions'],
      synonyms: { horrible: 'horrível' },
      examples: [
        x('Hace un calor ____.', 'espantoso', 'Está fazendo um calor horrível.'),
        x('Vi algo ____ en la oscuridad.', 'espantoso', 'Vi algo horrível na escuridão.', 'pp'),
        x('Esas cortinas son ____.', 'espantosas', 'Essas cortinas são horríveis.'),
      ],
    }),
    s('espiritual', 'adjective', {
      definition: 'del alma, no del cuerpo',
      definitionPt: 'da alma, não do corpo',
      translationPt: 'espiritual', english: 'spiritual', topics: ['people'],
      examples: [
        x('Es una experiencia ____.', 'espiritual', 'É uma experiência espiritual.'),
        x('Buscan paz ____.', 'espiritual', 'Procuram paz espiritual.'),
        x('Hablan de temas ____.', 'espirituales', 'Falam de temas espirituais.'),
      ],
    }),
    s('inevitable', 'adjective', {
      definition: 'que va a pasar de todas formas',
      definitionPt: 'que vai acontecer de qualquer jeito',
      translationPt: 'inevitável', english: 'inevitable', topics: ['descriptions'],
      examples: [
        x('La muerte es ____.', 'inevitable', 'A morte é inevitável.'),
        x('Era ____ llorar.', 'inevitable', 'Era inevitável chorar.', 'im'),
        x('Los cambios son ____.', 'inevitables', 'As mudanças são inevitáveis.'),
      ],
    }),
    s('encerrar', 'verb', {
      definition: 'meter a alguien en un lugar sin salida',
      definitionPt: 'pôr alguém em um lugar sem saída',
      translationPt: 'trancar, prender', english: 'to lock up', topics: ['actions'],
      antonym: ['liberar', 'libertar'],
      examples: [
        x('Me ____ en el baño sin querer.', 'encerré', 'Eu me tranquei no banheiro sem querer.', 'pp'),
        x('____ a los perros durante la fiesta.', 'Encierran', 'Prendem os cachorros durante a festa.'),
        x('La caja ____ un secreto.', 'encierra', 'A caixa encerra um segredo.'),
      ],
    }),
    s('asombroso', 'adjective', {
      definition: 'que sorprende mucho',
      definitionPt: 'que surpreende muito',
      translationPt: 'incrível, espantoso', english: 'amazing', topics: ['descriptions'],
      synonyms: { increíble: 'incrível' },
      examples: [
        x('El desfile es ____.', 'asombroso', 'O desfile é incrível.'),
        x('Tiene una memoria ____.', 'asombrosa', 'Tem uma memória incrível.'),
        x('Pasan cosas ____ en noviembre.', 'asombrosas', 'Acontecem coisas incríveis em novembro.'),
      ],
    }),
    s('expresión', 'noun', {
      definition: 'lo que muestra la cara; también, manera de decir algo',
      definitionPt: 'o que o rosto mostra; também, maneira de dizer algo',
      translationPt: 'expressão', english: 'expression', gender: 'f', topics: ['communication'],
      examples: [
        x('Tenía una ____ triste.', 'expresión', 'Tinha uma expressão triste.', 'im'),
        x('No conozco esa ____.', 'expresión', 'Não conheço essa expressão.'),
        x('Aprende ____ de la calle.', 'expresiones', 'Aprende expressões da rua.'),
      ],
    }),
    s('curiosidad', 'noun', {
      definition: 'ganas de saber algo',
      definitionPt: 'vontade de saber algo',
      translationPt: 'curiosidade', english: 'curiosity', gender: 'f', topics: ['feelings'],
      examples: [
        x('Pregunto por ____.', 'curiosidad', 'Pergunto por curiosidade.'),
        x('La ____ mató al gato.', 'curiosidad', 'A curiosidade matou o gato.', 'pp'),
        x('Cuenta muchas ____ del pueblo.', 'curiosidades', 'Conta muitas curiosidades da cidade.'),
      ],
    }),
    s('ceremonia', 'noun', {
      definition: 'acto especial con reglas, como una boda',
      definitionPt: 'ato especial com regras, como um casamento',
      translationPt: 'cerimônia', english: 'ceremony', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ empieza al anochecer.', 'ceremonia', 'A cerimônia começa ao anoitecer.'),
        x('No me gustan las ____ largas.', 'ceremonias', 'Não gosto de cerimônias longas.'),
        x('Es una ____ sencilla.', 'ceremonia', 'É uma cerimônia simples.'),
      ],
    }),
    s('conciencia', 'noun', {
      definition: 'voz interior que dice qué está bien y qué está mal',
      definitionPt: 'voz interior que diz o que é certo e o que é errado',
      translationPt: 'consciência', english: 'conscience, awareness', gender: 'f', topics: ['feelings'],
      examples: [
        x('Tengo la ____ tranquila.', 'conciencia', 'Estou com a consciência tranquila.'),
        x('Perdió la ____ unos segundos.', 'conciencia', 'Perdeu a consciência por alguns segundos.', 'pp'),
        x('Hay que crear ____ sobre el agua.', 'conciencia', 'É preciso criar consciência sobre a água.'),
      ],
    }),
    s('maldición', 'noun', {
      definition: 'palabras que traen mala suerte',
      definitionPt: 'palavras que trazem azar',
      translationPt: 'maldição', english: 'curse', gender: 'f', topics: ['people'],
      antonym: ['bendición', 'bênção'],
      examples: [
        x('La casa tiene una ____.', 'maldición', 'A casa tem uma maldição.'),
        x('No creo en ____.', 'maldiciones', 'Não acredito em maldições.'),
        x('¡____, perdí el autobús!', 'Maldición', 'Droga, perdi o ônibus!'),
      ],
    }),
    s('desgracia', 'noun', {
      definition: 'hecho muy malo y triste',
      definitionPt: 'fato muito ruim e triste',
      translationPt: 'desgraça', english: 'misfortune', gender: 'f', topics: ['feelings'],
      examples: [
        x('Fue una ____ para el pueblo.', 'desgracia', 'Foi uma desgraça para a cidade.', 'pp'),
        x('Las ____ nunca vienen solas.', 'desgracias', 'As desgraças nunca vêm sozinhas.'),
        x('Por ____, no quedan boletos.', 'desgracia', 'Infelizmente, não há mais ingressos.'),
      ],
    }),
    s('difunto', 'noun', {
      definition: 'persona muerta (forma respetuosa)',
      definitionPt: 'pessoa morta (forma respeitosa)',
      translationPt: 'falecido, defunto', english: 'deceased', gender: 'm', topics: ['people'],
      examples: [
        x('Le gustaba el mole al ____.', 'difunto', 'O falecido gostava de mole.', 'im'),
        x('Es la noche de los ____.', 'difuntos', 'É a noite dos falecidos.'),
        x('Recordamos al ____ con chistes.', 'difunto', 'Lembramos do falecido com piadas.'),
      ],
    }),
    s('lástima', 'noun', {
      definition: 'sentimiento de pena',
      definitionPt: 'sentimento de pena',
      translationPt: 'pena', english: 'pity, shame', gender: 'f', topics: ['feelings'],
      examples: [
        x('¡Qué ____!', 'lástima', 'Que pena!'),
        x('Me da ____ ese perro.', 'lástima', 'Tenho pena desse cachorro.'),
        x('Es una ____ irse tan pronto.', 'lástima', 'É uma pena ir embora tão cedo.'),
      ],
    }),
  ],
  ...oaxacaTalk,
}
