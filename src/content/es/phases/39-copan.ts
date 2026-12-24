import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { copanTalk } from '../phrases/b1-copan.ts'

// City 39: Copán. The longest carved text of the Maya world: archaeology, signs and how we know
// things.

const s = spanishSense('B1')

export const phase39: Phase = {
  id: 'es:b1:15',
  number: 39,
  cefr: 'B1',
  city: 'Copán',
  region: 'Honduras',
  arrival: 'Uma escadaria inteira de pedra é, na verdade, um livro: mais de dois mil sinais maias, um em cada bloco. As araras vigiam a entrada e os arqueólogos ainda discutem o final da história. Aqui você aprende a investigar.',
  senses: [
    s('ruina', 'noun', {
      definition: 'lo que queda de un edificio muy viejo',
      definitionPt: 'o que resta de um prédio muito velho',
      translationPt: 'ruína', english: 'ruin', gender: 'f', topics: ['places'],
      examples: [
        x('Las ____ abren a las ocho.', 'ruinas', 'As ruínas abrem às oito.'),
        x('El templo está en ____.', 'ruinas', 'O templo está em ruínas.'),
        x('El juego fue su ____.', 'ruina', 'O jogo foi a ruína dele.', 'pp'),
      ],
    }),
    s('arqueólogo', 'noun', {
      definition: 'persona que estudia los pueblos antiguos por sus objetos',
      definitionPt: 'pessoa que estuda os povos antigos pelos seus objetos',
      translationPt: 'arqueólogo', english: 'archaeologist', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ limpia la piedra con un cepillo.', 'arqueólogo', 'O arqueólogo limpa a pedra com uma escova.'),
        x('Los ____ trabajan de rodillas.', 'arqueólogos', 'Os arqueólogos trabalham de joelhos.'),
        x('De niño quería ser ____.', 'arqueólogo', 'Quando criança eu queria ser arqueólogo.', 'im'),
      ],
    }),
    s('civilización', 'noun', {
      definition: 'sociedad grande, con ciudades, arte y leyes',
      definitionPt: 'sociedade grande, com cidades, arte e leis',
      translationPt: 'civilização', english: 'civilization', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ maya conocía el cero.', 'civilización', 'A civilização maia conhecia o zero.', 'im'),
        x('Muchas ____ desaparecieron.', 'civilizaciones', 'Muitas civilizações desapareceram.', 'pp'),
        x('Un baño caliente: ¡por fin la ____!', 'civilización', 'Um banho quente: enfim a civilização!'),
      ],
    }),
    s('escritura', 'noun', {
      definition: 'manera de representar palabras con signos',
      definitionPt: 'maneira de representar palavras com sinais',
      translationPt: 'escrita; escritura (de imóvel)', english: 'writing', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ maya tiene cientos de dibujos.', 'escritura', 'A escrita maia tem centenas de desenhos.'),
        x('Su ____ es difícil de leer.', 'escritura', 'A escrita dele é difícil de ler.'),
        x('Firmamos las ____ de la casa.', 'escrituras', 'Assinamos a escritura da casa.', 'pp'),
      ],
    }),
    s('código', 'noun', {
      definition: 'conjunto de signos o reglas; números para entrar en algo',
      definitionPt: 'conjunto de sinais ou regras; números para entrar em algo',
      translationPt: 'código', english: 'code', gender: 'm', topics: ['communication'],
      examples: [
        x('Escribe el ____ de la puerta.', 'código', 'Digite o código da porta.', 'i'),
        x('Hablan en ____ para que no entendamos.', 'código', 'Falam em código para que a gente não entenda.'),
        x('Escaneé los ____ del menú.', 'códigos', 'Escaneei os códigos do cardápio.', 'pp'),
      ],
    }),
    s('símbolo', 'noun', {
      definition: 'imagen que representa una idea',
      definitionPt: 'imagem que representa uma ideia',
      translationPt: 'símbolo', english: 'symbol', gender: 'm', topics: ['communication'],
      examples: [
        x('La paloma es ____ de paz.', 'símbolo', 'A pomba é símbolo de paz.'),
        x('El jaguar era un ____ de poder.', 'símbolo', 'A onça era um símbolo de poder.', 'im'),
        x('No entiendo estos ____.', 'símbolos', 'Não entendo estes símbolos.'),
      ],
    }),
    s('signo', 'noun', {
      definition: 'marca que significa algo; también, cada parte del zodiaco',
      definitionPt: 'marca que significa algo; também, cada parte do zodíaco',
      translationPt: 'sinal, signo', english: 'sign', gender: 'm', topics: ['communication'],
      examples: [
        x('Cada ____ es una sílaba.', 'signo', 'Cada sinal é uma sílaba.'),
        x('¿De qué ____ eres?', 'signo', 'De que signo você é?'),
        x('Los ____ van al principio y al final: ¿?', 'signos', 'Os sinais vão no começo e no fim: ¿?'),
      ],
      note: 'Sinal de mais = signo más; sinal de trânsito = señal.',
    }),
    s('significado', 'noun', {
      definition: 'lo que quiere decir algo',
      definitionPt: 'o que algo quer dizer',
      translationPt: 'significado', english: 'meaning', gender: 'm', topics: ['communication'],
      examples: [
        x('Busco el ____ de esta palabra.', 'significado', 'Procuro o significado desta palavra.'),
        x('Un gesto puede tener dos ____.', 'significados', 'Um gesto pode ter dois significados.'),
        x('Nadie conoce su ____.', 'significado', 'Ninguém conhece o seu significado.'),
      ],
    }),
    s('investigación', 'noun', {
      definition: 'trabajo para descubrir algo',
      definitionPt: 'trabalho para descobrir algo',
      translationPt: 'pesquisa, investigação', english: 'research, investigation', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ duró diez años.', 'investigación', 'A pesquisa durou dez anos.', 'pp'),
        x('La policía abrió una ____.', 'investigación', 'A polícia abriu uma investigação.', 'pp'),
        x('Publicó sus ____ en un libro.', 'investigaciones', 'Publicou as suas pesquisas em um livro.', 'pp'),
      ],
      note: 'Falso amigo: pesquisa existe, mas é raro; o normal é investigación.',
    }),
    s('investigador', 'noun', {
      definition: 'persona que trabaja para descubrir algo',
      definitionPt: 'pessoa que trabalha para descobrir algo',
      translationPt: 'pesquisador, investigador', english: 'researcher, investigator', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ duerme en la selva.', 'investigador', 'O pesquisador dorme na selva.'),
        x('Los ____ no están de acuerdo.', 'investigadores', 'Os pesquisadores não estão de acordo.'),
        x('Un ____ ruso leyó los signos.', 'investigador', 'Um pesquisador russo leu os sinais.', 'pp'),
      ],
    }),
    s('hipótesis', 'noun', {
      definition: 'idea que todavía hay que probar',
      definitionPt: 'ideia que ainda é preciso provar',
      translationPt: 'hipótese', english: 'hypothesis', gender: 'f', topics: ['work'],
      examples: [
        x('Es solo una ____.', 'hipótesis', 'É só uma hipótese.'),
        x('Tengo dos ____ sobre la sequía.', 'hipótesis', 'Tenho duas hipóteses sobre a seca.'),
        x('Su ____ resultó cierta.', 'hipótesis', 'A hipótese dele se mostrou certa.', 'pp'),
      ],
    }),
    s('evidencia', 'noun', {
      definition: 'algo que muestra que una cosa es verdad',
      definitionPt: 'algo que mostra que uma coisa é verdade',
      translationPt: 'evidência, prova', english: 'evidence', gender: 'f', topics: ['work'],
      synonyms: { prueba: 'prova' },
      examples: [
        x('No hay ____ de una guerra.', 'evidencia', 'Não há evidência de uma guerra.'),
        x('La policía encontró nuevas ____.', 'evidencias', 'A polícia encontrou novas evidências.', 'pp'),
        x('Con esta ____ cambia todo.', 'evidencia', 'Com esta evidência muda tudo.'),
      ],
    }),
    s('método', 'noun', {
      definition: 'manera ordenada de hacer algo',
      definitionPt: 'maneira organizada de fazer algo',
      translationPt: 'método', english: 'method', gender: 'm', topics: ['work'],
      examples: [
        x('Cada uno tiene su ____.', 'método', 'Cada um tem o seu método.'),
        x('Los ____ modernos usan láser.', 'métodos', 'Os métodos modernos usam laser.'),
        x('Es un ____ lento pero seguro.', 'método', 'É um método lento mas seguro.'),
      ],
    }),
    s('análisis', 'noun', {
      definition: 'estudio de las partes de algo; también, examen de sangre',
      definitionPt: 'estudo das partes de algo; também, exame de sangue',
      translationPt: 'análise; exame', english: 'analysis; test', gender: 'm', topics: ['work', 'health'],
      examples: [
        x('El ____ de la piedra tarda un mes.', 'análisis', 'A análise da pedra demora um mês.'),
        x('Me hice unos ____ de sangre.', 'análisis', 'Fiz uns exames de sangue.', 'pp'),
        x('Su ____ es muy claro.', 'análisis', 'A análise dele é muito clara.'),
      ],
      note: 'Em espanhol é masculino: el análisis.',
    }),
    s('conclusión', 'noun', {
      definition: 'idea a la que llegamos al final',
      definitionPt: 'ideia a que chegamos no final',
      translationPt: 'conclusão', english: 'conclusion', gender: 'f', topics: ['communication'],
      examples: [
        x('Llegamos a la misma ____.', 'conclusión', 'Chegamos à mesma conclusão.'),
        x('No saques ____ tan rápido.', 'conclusiones', 'Não tire conclusões tão rápido.'),
        x('En ____, nadie sabe nada.', 'conclusión', 'Em conclusão, ninguém sabe nada.'),
      ],
    }),
    s('observación', 'noun', {
      definition: 'acción de mirar con atención; también, comentario',
      definitionPt: 'ação de olhar com atenção; também, comentário',
      translationPt: 'observação', english: 'observation', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ del cielo era un trabajo.', 'observación', 'A observação do céu era um trabalho.', 'im'),
        x('Hizo una ____ inteligente.', 'observación', 'Fez uma observação inteligente.', 'pp'),
        x('Anota tus ____ en el cuaderno.', 'observaciones', 'Anote as suas observações no caderno.', 'i'),
      ],
    }),
    s('experimento', 'noun', {
      definition: 'prueba para ver qué pasa',
      definitionPt: 'teste para ver o que acontece',
      translationPt: 'experimento', english: 'experiment', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ falló tres veces.', 'experimento', 'O experimento falhou três vezes.', 'pp'),
        x('Hacen ____ con cerámica.', 'experimentos', 'Fazem experimentos com cerâmica.'),
        x('Esta sopa es un ____.', 'experimento', 'Esta sopa é um experimento.'),
      ],
    }),
    s('laboratorio', 'noun', {
      definition: 'lugar donde trabajan los científicos',
      definitionPt: 'lugar onde trabalham os cientistas',
      translationPt: 'laboratório', english: 'laboratory', gender: 'm', topics: ['work', 'places'],
      examples: [
        x('El hueso está en el ____.', 'laboratorio', 'O osso está no laboratório.'),
        x('El ____ huele a café.', 'laboratorio', 'O laboratório cheira a café.'),
        x('Los ____ confirmaron la edad.', 'laboratorios', 'Os laboratórios confirmaram a idade.', 'pp'),
      ],
    }),
    s('escultura', 'noun', {
      definition: 'figura de piedra, madera o metal',
      definitionPt: 'figura de pedra, madeira ou metal',
      translationPt: 'escultura', english: 'sculpture', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ representa a un rey.', 'escultura', 'A escultura representa um rei.'),
        x('Las ____ de Copán son profundas.', 'esculturas', 'As esculturas de Copán são profundas.'),
        x('Tocar la ____ está prohibido.', 'escultura', 'Tocar na escultura é proibido.'),
      ],
    }),
    s('excavación', 'noun', {
      definition: 'acción de sacar tierra para buscar algo',
      definitionPt: 'ação de tirar terra para procurar algo',
      translationPt: 'escavação', english: 'excavation', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ empieza al amanecer.', 'excavación', 'A escavação começa ao amanhecer.'),
        x('Hay ____ nuevas junto al río.', 'excavaciones', 'Há escavações novas junto ao rio.'),
        x('Durante la ____ apareció un templo rojo.', 'excavación', 'Durante a escavação apareceu um templo vermelho.', 'pp'),
      ],
    }),
    s('columna', 'noun', {
      definition: 'parte alta y redonda que sostiene un techo; también, huesos de la espalda',
      definitionPt: 'parte alta e redonda que sustenta um teto; também, ossos das costas',
      translationPt: 'coluna', english: 'column; spine', gender: 'f', topics: ['home', 'health'],
      examples: [
        x('La ____ cuenta la vida de un rey.', 'columna', 'A coluna conta a vida de um rei.'),
        x('Las ____ siguen de pie.', 'columnas', 'As colunas continuam de pé.'),
        x('Me duele la ____.', 'columna', 'Estou com dor na coluna.'),
      ],
    }),
    s('sacrificio', 'noun', {
      definition: 'lo que dejamos por algo importante; también, muerte ofrecida a un dios',
      definitionPt: 'o que largamos por algo importante; também, morte oferecida a um deus',
      translationPt: 'sacrifício', english: 'sacrifice', gender: 'm', topics: ['people'],
      examples: [
        x('Hacían ____ para pedir lluvia.', 'sacrificios', 'Faziam sacrifícios para pedir chuva.', 'im'),
        x('Estudiar de noche es un ____.', 'sacrificio', 'Estudar à noite é um sacrifício.'),
        x('Valió la pena el ____.', 'sacrificio', 'O sacrifício valeu a pena.', 'pp'),
      ],
    }),
    s('ritual', 'noun', {
      definition: 'serie de acciones que se repiten con un sentido especial',
      definitionPt: 'série de ações que se repetem com um sentido especial',
      translationPt: 'ritual', english: 'ritual', gender: 'm', topics: ['people'],
      examples: [
        x('El juego de pelota era un ____.', 'ritual', 'O jogo de bola era um ritual.', 'im'),
        x('Mi café de la mañana es un ____.', 'ritual', 'Meu café da manhã é um ritual.'),
        x('Conservan los ____ de sus abuelos.', 'rituales', 'Conservam os rituais dos avós.'),
      ],
    }),
    s('pieza', 'noun', {
      definition: 'parte de un todo; objeto de arte o de museo',
      definitionPt: 'parte de um todo; objeto de arte ou de museu',
      translationPt: 'peça', english: 'piece', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Falta una ____ del rompecabezas.', 'pieza', 'Falta uma peça do quebra-cabeça.'),
        x('El museo guarda tres mil ____.', 'piezas', 'O museu guarda três mil peças.'),
        x('Esta ____ viene de una tumba.', 'pieza', 'Esta peça vem de uma tumba.'),
      ],
    }),
    s('colección', 'noun', {
      definition: 'conjunto de objetos parecidos que alguien reúne',
      definitionPt: 'conjunto de objetos parecidos que alguém reúne',
      translationPt: 'coleção', english: 'collection', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Mi ____ de piedras pesa mucho.', 'colección', 'Minha coleção de pedras pesa muito.'),
        x('Es una ____ privada.', 'colección', 'É uma coleção particular.'),
        x('Unieron las dos ____.', 'colecciones', 'Uniram as duas coleções.', 'pp'),
      ],
    }),
    s('fragmento', 'noun', {
      definition: 'parte pequeña de algo roto o de un texto',
      definitionPt: 'parte pequena de algo quebrado ou de um texto',
      translationPt: 'fragmento, trecho', english: 'fragment, excerpt', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Es un ____ de una vasija.', 'fragmento', 'É um fragmento de um vaso.'),
        x('Unen los ____ con paciencia.', 'fragmentos', 'Juntam os fragmentos com paciência.'),
        x('Leyó un ____ en voz alta.', 'fragmento', 'Leu um trecho em voz alta.', 'pp'),
      ],
    }),
    s('interpretación', 'noun', {
      definition: 'manera de entender algo; también, trabajo de un actor o músico',
      definitionPt: 'maneira de entender algo; também, trabalho de um ator ou músico',
      translationPt: 'interpretação', english: 'interpretation; performance', gender: 'f', topics: ['communication', 'hobbies'],
      examples: [
        x('Hay varias ____ del dibujo.', 'interpretaciones', 'Há várias interpretações do desenho.'),
        x('Esa es tu ____.', 'interpretación', 'Essa é a sua interpretação.'),
        x('Ganó un premio por su ____.', 'interpretación', 'Ganhou um prêmio pela sua interpretação.', 'pp'),
      ],
    }),
    s('traducción', 'noun', {
      definition: 'texto pasado de un idioma a otro',
      definitionPt: 'texto passado de um idioma para outro',
      translationPt: 'tradução', english: 'translation', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ no es perfecta.', 'traducción', 'A tradução não é perfeita.'),
        x('Hay dos ____ de este texto.', 'traducciones', 'Há duas traduções deste texto.'),
        x('Vive de hacer ____.', 'traducciones', 'Vive de fazer traduções.'),
      ],
    }),
    s('informe', 'noun', {
      definition: 'documento que explica un trabajo o una situación',
      definitionPt: 'documento que explica um trabalho ou uma situação',
      translationPt: 'relatório', english: 'report', gender: 'm', topics: ['work'],
      examples: [
        x('Entregué el ____ a tiempo.', 'informe', 'Entreguei o relatório a tempo.', 'pp'),
        x('El ____ tiene ochenta páginas.', 'informe', 'O relatório tem oitenta páginas.'),
        x('Nadie lee los ____ largos.', 'informes', 'Ninguém lê os relatórios longos.'),
      ],
    }),
    s('loro', 'noun', {
      definition: 'pájaro de colores que repite palabras',
      definitionPt: 'pássaro colorido que repete palavras',
      translationPt: 'papagaio', english: 'parrot', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ me dijo buenos días.', 'loro', 'O papagaio me disse bom dia.', 'pp'),
        x('Los ____ cruzan las ruinas gritando.', 'loros', 'Os papagaios cruzam as ruínas gritando.'),
        x('Repite todo como un ____.', 'loro', 'Repete tudo como um papagaio.'),
      ],
      note: 'A arara vermelha de Copán é guacamaya, ave nacional de Honduras. Falso amigo: loiro é rubio.',
    }),
    s('tribu', 'noun', {
      definition: 'grupo de familias con la misma cultura y un jefe',
      definitionPt: 'grupo de famílias com a mesma cultura e um chefe',
      translationPt: 'tribo', english: 'tribe', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ vive junto al río.', 'tribu', 'A tribo vive junto ao rio.'),
        x('Las ____ cambiaban sal por plumas.', 'tribus', 'As tribos trocavam sal por penas.', 'im'),
        x('Mis amigos son mi ____.', 'tribu', 'Meus amigos são a minha tribo.'),
      ],
    }),
    s('analizar', 'verb', {
      definition: 'estudiar algo por partes',
      definitionPt: 'estudar algo por partes',
      translationPt: 'analisar', english: 'to analyze', topics: ['work'],
      examples: [
        x('____ los dientes de un rey.', 'Analizan', 'Analisam os dentes de um rei.'),
        x('____ el problema con calma.', 'Analicé', 'Analisei o problema com calma.', 'pp'),
        x('Hay que ____ cada detalle.', 'analizar', 'É preciso analisar cada detalhe.', 'inf'),
      ],
    }),
    s('descifrar', 'verb', {
      definition: 'entender algo escrito con signos difíciles',
      definitionPt: 'entender algo escrito com sinais difíceis',
      translationPt: 'decifrar', english: 'to decipher', topics: ['communication'],
      examples: [
        x('Tardaron un siglo en ____ el texto.', 'descifrar', 'Demoraram um século para decifrar o texto.', 'inf'),
        x('____ los signos a los doce años.', 'Descifró', 'Decifrou os sinais aos doze anos.', 'pp'),
        x('No ____ la letra del médico.', 'descifro', 'Não decifro a letra do médico.'),
      ],
    }),
    s('interpretar', 'verb', {
      definition: 'dar un significado a algo; también, hacer un papel o tocar una obra',
      definitionPt: 'dar um significado a algo; também, fazer um papel ou tocar uma obra',
      translationPt: 'interpretar', english: 'to interpret; to perform', topics: ['communication', 'hobbies'],
      examples: [
        x('¿Cómo ____ este dibujo?', 'interpretas', 'Como você interpreta este desenho?'),
        x('Los expertos ____ la escena de otra manera.', 'interpretan', 'Os especialistas interpretam a cena de outra maneira.'),
        x('____ a un rey maya en el teatro.', 'Interpretó', 'Interpretou um rei maia no teatro.', 'pp'),
      ],
    }),
    s('determinar', 'verb', {
      definition: 'descubrir o decidir algo con exactitud',
      definitionPt: 'descobrir ou decidir algo com exatidão',
      translationPt: 'determinar', english: 'to determine', topics: ['work'],
      examples: [
        x('____ la edad de la madera.', 'Determinaron', 'Determinaram a idade da madeira.', 'pp'),
        x('El clima ____ la cosecha.', 'determina', 'O clima determina a colheita.'),
        x('No pudieron ____ la causa.', 'determinar', 'Não conseguiram determinar a causa.', 'inf'),
      ],
    }),
    s('identificar', 'verb', {
      definition: 'decir quién es alguien o qué es algo',
      definitionPt: 'dizer quem é alguém ou o que é algo',
      translationPt: 'identificar', english: 'to identify', topics: ['work'],
      examples: [
        x('____ al rey por sus joyas.', 'Identificaron', 'Identificaram o rei pelas joias.', 'pp'),
        x('¿Puedes ____ este pájaro?', 'identificar', 'Você consegue identificar este pássaro?', 'inf'),
        x('Me ____ con el personaje.', 'identifico', 'Eu me identifico com o personagem.'),
      ],
    }),
    s('concluir', 'verb', {
      definition: 'terminar; llegar a una idea final',
      definitionPt: 'terminar; chegar a uma ideia final',
      translationPt: 'concluir', english: 'to conclude', topics: ['communication'],
      synonyms: { terminar: 'terminar' },
      examples: [
        x('El estudio ____ que hubo una sequía.', 'concluye', 'O estudo conclui que houve uma seca.'),
        x('____ el trabajo en mayo.', 'Concluyeron', 'Concluíram o trabalho em maio.', 'pp'),
        x('¿Qué ____ de todo esto?', 'concluyes', 'O que você conclui de tudo isto?'),
      ],
    }),
    s('deducir', 'verb', {
      definition: 'llegar a una idea pensando en lo que ya sabemos',
      definitionPt: 'chegar a uma ideia pensando no que já sabemos',
      translationPt: 'deduzir', english: 'to deduce', topics: ['communication'],
      examples: [
        x('Por tu cara ____ que perdimos.', 'deduzco', 'Pela sua cara deduzo que perdemos.'),
        x('____ la fecha por las estrellas.', 'Dedujeron', 'Deduziram a data pelas estrelas.', 'pp'),
        x('Es fácil ____ el final.', 'deducir', 'É fácil deduzir o final.', 'inf'),
      ],
    }),
    s('examinar', 'verb', {
      definition: 'mirar algo con mucho cuidado',
      definitionPt: 'olhar algo com muito cuidado',
      translationPt: 'examinar', english: 'to examine', topics: ['work', 'health'],
      examples: [
        x('La doctora ____ el hueso.', 'examina', 'A doutora examina o osso.'),
        x('____ la tumba con una cámara.', 'Examinaron', 'Examinaram a tumba com uma câmera.', 'pp'),
        x('Deje que le ____ el oído.', 'examine', 'Deixe-me examinar o seu ouvido.', 's'),
      ],
    }),
    s('revelar', 'verb', {
      definition: 'mostrar algo que estaba escondido',
      definitionPt: 'mostrar algo que estava escondido',
      translationPt: 'revelar', english: 'to reveal', topics: ['communication'],
      synonyms: { mostrar: 'mostrar' }, antonym: ['ocultar', 'ocultar'],
      examples: [
        x('El túnel ____ un templo entero.', 'reveló', 'O túnel revelou um templo inteiro.', 'pp'),
        x('Nunca ____ mis fuentes.', 'revelo', 'Nunca revelo as minhas fontes.'),
        x('Los dientes ____ qué comían.', 'revelan', 'Os dentes revelam o que comiam.'),
      ],
    }),
    s('proceso', 'noun', {
      definition: 'serie de pasos para llegar a algo',
      definitionPt: 'série de passos para chegar a algo',
      translationPt: 'processo', english: 'process', gender: 'm', topics: ['work'],
      examples: [
        x('Aprender es un ____ lento.', 'proceso', 'Aprender é um processo lento.'),
        x('El ____ tiene cuatro pasos.', 'proceso', 'O processo tem quatro passos.'),
        x('Los ____ naturales dañan la piedra.', 'procesos', 'Os processos naturais danificam a pedra.'),
      ],
    }),
    s('hallar', 'verb', {
      definition: 'encontrar',
      definitionPt: 'encontrar',
      translationPt: 'achar, encontrar', english: 'to find', topics: ['actions'],
      synonyms: { encontrar: 'encontrar' }, antonym: ['perder', 'perder'],
      examples: [
        x('____ una máscara de jade.', 'Hallaron', 'Encontraram uma máscara de jade.', 'pp'),
        x('No ____ mis llaves.', 'hallo', 'Não acho as minhas chaves.'),
        x('La respuesta se ____ en el libro.', 'halla', 'A resposta se encontra no livro.'),
      ],
      note: 'É mais formal que encontrar. Achar no sentido de opinião é creer ou pensar: creo que sí.',
    }),
    s('complejo', 'adjective', {
      definition: 'con muchas partes, difícil de entender',
      definitionPt: 'com muitas partes, difícil de entender',
      translationPt: 'complexo', english: 'complex', topics: ['descriptions'],
      synonyms: { complicado: 'complicado' }, antonym: ['simple', 'simples'],
      examples: [
        x('El calendario maya es ____.', 'complejo', 'O calendário maia é complexo.'),
        x('Es una situación ____.', 'compleja', 'É uma situação complexa.'),
        x('Son problemas ____.', 'complejos', 'São problemas complexos.'),
      ],
    }),
    s('notable', 'adjective', {
      definition: 'que llama la atención por su calidad',
      definitionPt: 'que chama a atenção pela qualidade',
      translationPt: 'notável', english: 'remarkable', topics: ['descriptions'],
      examples: [
        x('Es un trabajo ____.', 'notable', 'É um trabalho notável.'),
        x('Hay una diferencia ____.', 'notable', 'Há uma diferença notável.'),
        x('Los avances son ____.', 'notables', 'Os avanços são notáveis.'),
      ],
    }),
    s('intacto', 'adjective', {
      definition: 'que nadie tocó ni dañó',
      definitionPt: 'que ninguém tocou nem estragou',
      translationPt: 'intacto', english: 'intact', topics: ['descriptions'],
      examples: [
        x('El templo rojo estaba ____.', 'intacto', 'O templo vermelho estava intacto.', 'im'),
        x('La comida quedó ____.', 'intacta', 'A comida ficou intacta.', 'pp'),
        x('Los colores siguen ____.', 'intactos', 'As cores continuam intactas.'),
      ],
    }),
    s('auténtico', 'adjective', {
      definition: 'verdadero, no copiado',
      definitionPt: 'verdadeiro, não copiado',
      translationPt: 'autêntico', english: 'authentic', topics: ['descriptions'],
      antonym: ['falso', 'falso'],
      examples: [
        x('¿Esta máscara es ____?', 'auténtica', 'Esta máscara é autêntica?'),
        x('Es un documento ____.', 'auténtico', 'É um documento autêntico.'),
        x('Comimos tacos ____.', 'auténticos', 'Comemos tacos autênticos.', 'pp'),
      ],
    }),
    s('primitivo', 'adjective', {
      definition: 'muy antiguo o muy simple',
      definitionPt: 'muito antigo ou muito simples',
      translationPt: 'primitivo', english: 'primitive', topics: ['descriptions', 'time'],
      examples: [
        x('Usaban herramientas ____.', 'primitivas', 'Usavam ferramentas primitivas.', 'im'),
        x('El baño del camping es ____.', 'primitivo', 'O banheiro do camping é primitivo.'),
        x('Los pueblos ____ seguían a los animales.', 'primitivos', 'Os povos primitivos seguiam os animais.', 'im'),
      ],
    }),
    s('supuestamente', 'adverb', {
      definition: 'según dicen, pero sin seguridad',
      definitionPt: 'segundo dizem, mas sem certeza',
      translationPt: 'supostamente', english: 'supposedly', topics: ['communication'],
      examples: [
        x('____ aquí vivía un príncipe.', 'Supuestamente', 'Supostamente aqui vivia um príncipe.', 'im'),
        x('Está enfermo, ____.', 'supuestamente', 'Ele está doente, supostamente.'),
        x('La máscara era ____ de oro.', 'supuestamente', 'A máscara era supostamente de ouro.', 'im'),
      ],
    }),
    s('aparentemente', 'adverb', {
      definition: 'por lo que parece',
      definitionPt: 'pelo que parece',
      translationPt: 'aparentemente', english: 'apparently', topics: ['communication'],
      examples: [
        x('____, el rey perdió la batalla.', 'Aparentemente', 'Aparentemente, o rei perdeu a batalha.', 'pp'),
        x('Era una piedra ____ normal.', 'aparentemente', 'Era uma pedra aparentemente normal.', 'im'),
        x('____ nadie sabe la respuesta.', 'Aparentemente', 'Aparentemente ninguém sabe a resposta.'),
      ],
    }),
    s('característica', 'noun', {
      definition: 'cualidad que distingue a algo o alguien',
      definitionPt: 'qualidade que distingue algo ou alguém',
      translationPt: 'característica', english: 'characteristic, feature', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Cada ciudad tiene sus ____.', 'características', 'Cada cidade tem as suas características.'),
        x('La paciencia es su mejor ____.', 'característica', 'A paciência é a melhor característica dele.'),
        x('¿Qué ____ tiene el teléfono?', 'características', 'Que características tem o telefone?'),
      ],
    }),
  ],
  ...copanTalk,
}
