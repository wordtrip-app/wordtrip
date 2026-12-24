import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { teotihuacanTalk } from '../phrases/b1-teotihuacan.ts'

// City 48: Teotihuacán. The city nobody can name: causes, theories, ideas and how to argue them.

const s = spanishSense('B1')

export const phase48: Phase = {
  id: 'es:b1:24',
  number: 48,
  cefr: 'B1',
  city: 'Teotihuacán',
  region: 'México',
  arrival: 'Ninguém sabe quem construiu Teotihuacán nem como a cidade se chamava: quando os astecas chegaram, ela já estava vazia havia séculos. Do alto dos balões, as pirâmides parecem um desenho. Dia de pensar em causas, motivos e possibilidades.',
  senses: [
    s('concepto', 'noun', {
      definition: 'idea que tenemos sobre algo',
      definitionPt: 'ideia que temos sobre algo',
      translationPt: 'conceito', english: 'concept', gender: 'm', topics: ['communication'],
      examples: [
        x('El ____ del cero es muy antiguo.', 'concepto', 'O conceito do zero é muito antigo.'),
        x('Tiene un buen ____ de ti.', 'concepto', 'Tem um bom conceito de você.'),
        x('Explica ____ difíciles con dibujos.', 'conceptos', 'Explica conceitos difíceis com desenhos.'),
      ],
    }),
    s('motivo', 'noun', {
      definition: 'razón por la que alguien hace algo',
      definitionPt: 'razão pela qual alguém faz algo',
      translationPt: 'motivo', english: 'reason, motive', gender: 'm', topics: ['communication'],
      synonyms: { razón: 'razão' },
      examples: [
        x('¿Cuál es el ____ de su viaje?', 'motivo', 'Qual é o motivo da sua viagem?'),
        x('Se fueron sin ____ conocido.', 'motivo', 'Foram embora sem motivo conhecido.', 'pp'),
        x('Tengo mis ____.', 'motivos', 'Tenho os meus motivos.'),
      ],
    }),
    s('causa', 'noun', {
      definition: 'lo que hace que algo pase',
      definitionPt: 'o que faz algo acontecer',
      translationPt: 'causa', english: 'cause', gender: 'f', topics: ['communication'],
      antonym: ['consecuencia', 'consequência'],
      examples: [
        x('Nadie sabe la ____ del incendio.', 'causa', 'Ninguém sabe a causa do incêndio.'),
        x('Lucha por una buena ____.', 'causa', 'Luta por uma boa causa.'),
        x('Hubo varias ____.', 'causas', 'Houve várias causas.', 'pp'),
      ],
    }),
    s('efecto', 'noun', {
      definition: 'cambio que produce algo',
      definitionPt: 'mudança que algo produz',
      translationPt: 'efeito', english: 'effect', gender: 'm', topics: ['communication'],
      examples: [
        x('El café no me hace ____.', 'efecto', 'O café não me faz efeito.'),
        x('Estudian los ____ de la sequía.', 'efectos', 'Estudam os efeitos da seca.'),
        x('Tuvo el ____ contrario.', 'efecto', 'Teve o efeito contrário.', 'pp'),
      ],
    }),
    s('consecuencia', 'noun', {
      definition: 'lo que pasa por algo que ocurrió antes',
      definitionPt: 'o que acontece por algo que ocorreu antes',
      translationPt: 'consequência', english: 'consequence', gender: 'f', topics: ['communication'],
      antonym: ['causa', 'causa'],
      examples: [
        x('Cada decisión tiene una ____.', 'consecuencia', 'Cada decisão tem uma consequência.'),
        x('Piensa en las ____.', 'consecuencias', 'Pense nas consequências.', 'i'),
        x('Perdió el tren y, en ____, el vuelo.', 'consecuencia', 'Perdeu o trem e, em consequência, o voo.', 'pp'),
      ],
    }),
    s('lógica', 'noun', {
      definition: 'manera ordenada de pensar',
      definitionPt: 'maneira organizada de pensar',
      translationPt: 'lógica', english: 'logic', gender: 'f', topics: ['communication'],
      examples: [
        x('Tu idea no tiene ____.', 'lógica', 'Sua ideia não tem lógica.'),
        x('Usa la ____ y verás.', 'lógica', 'Use a lógica e você vai ver.', 'f'),
        x('La ____ de los gatos es un misterio.', 'lógica', 'A lógica dos gatos é um mistério.'),
      ],
    }),
    s('mente', 'noun', {
      definition: 'parte de nosotros que piensa',
      definitionPt: 'parte de nós que pensa',
      translationPt: 'mente', english: 'mind', gender: 'f', topics: ['health'],
      examples: [
        x('Tengo la ____ en blanco.', 'mente', 'Estou com a mente em branco.'),
        x('Viajar abre la ____.', 'mente', 'Viajar abre a mente.'),
        x('Dos ____ piensan mejor que una.', 'mentes', 'Duas mentes pensam melhor que uma.'),
      ],
    }),
    s('pensamiento', 'noun', {
      definition: 'idea que pasa por la cabeza',
      definitionPt: 'ideia que passa pela cabeça',
      translationPt: 'pensamento', english: 'thought', gender: 'm', topics: ['communication'],
      examples: [
        x('Me leíste el ____.', 'pensamiento', 'Você leu o meu pensamento.', 'pp'),
        x('Está perdido en sus ____.', 'pensamientos', 'Está perdido nos seus pensamentos.'),
        x('El ____ azteca era complejo.', 'pensamiento', 'O pensamento asteca era complexo.', 'im'),
      ],
    }),
    s('propósito', 'noun', {
      definition: 'lo que se quiere conseguir',
      definitionPt: 'o que se quer conseguir',
      translationPt: 'propósito', english: 'purpose', gender: 'm', topics: ['communication'],
      examples: [
        x('¿Cuál es el ____ de este muro?', 'propósito', 'Qual é o propósito deste muro?'),
        x('Lo rompió a ____.', 'propósito', 'Quebrou de propósito.', 'pp'),
        x('En enero hago ____ y en febrero los olvido.', 'propósitos', 'Em janeiro faço promessas e em fevereiro esqueço.'),
      ],
      note: 'A propósito tem dois sentidos: "de propósito" e "aliás, a propósito".',
    }),
    s('objetivo', 'noun', {
      definition: 'lo que queremos lograr',
      definitionPt: 'o que queremos alcançar',
      translationPt: 'objetivo', english: 'goal', gender: 'm', topics: ['work'],
      synonyms: { meta: 'meta' },
      examples: [
        x('Mi ____ es hablar sin miedo.', 'objetivo', 'Meu objetivo é falar sem medo.'),
        x('Cumplimos todos los ____.', 'objetivos', 'Cumprimos todos os objetivos.', 'pp'),
        x('Perdió de vista su ____.', 'objetivo', 'Perdeu de vista o seu objetivo.', 'pp'),
      ],
    }),
    s('posibilidad', 'noun', {
      definition: 'algo que puede pasar',
      definitionPt: 'algo que pode acontecer',
      translationPt: 'possibilidade', english: 'possibility', gender: 'f', topics: ['communication'],
      examples: [
        x('Hay una ____ entre mil.', 'posibilidad', 'Há uma possibilidade em mil.'),
        x('No descartes esa ____.', 'posibilidad', 'Não descarte essa possibilidade.', 's'),
        x('Hay muchas ____ de lluvia.', 'posibilidades', 'Há muita possibilidade de chuva.'),
      ],
    }),
    s('diferencia', 'noun', {
      definition: 'lo que hace que dos cosas no sean iguales',
      definitionPt: 'o que faz duas coisas não serem iguais',
      translationPt: 'diferença', english: 'difference', gender: 'f', topics: ['descriptions'],
      examples: [
        x('No veo la ____.', 'diferencia', 'Não vejo a diferença.'),
        x('Encuentra las siete ____.', 'diferencias', 'Encontre as sete diferenças.', 'i'),
        x('A ____ de ti, yo duermo bien.', 'diferencia', 'Diferente de você, eu durmo bem.'),
      ],
    }),
    s('aspecto', 'noun', {
      definition: 'manera de verse; también, parte de un tema',
      definitionPt: 'maneira de parecer; também, parte de um tema',
      translationPt: 'aspecto', english: 'look; aspect', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Tienes mal ____, ¿dormiste?', 'aspecto', 'Você está com um aspecto ruim, dormiu?', 'pp'),
        x('Hay un ____ que no entiendo.', 'aspecto', 'Há um aspecto que não entendo.'),
        x('Hablamos de todos los ____ del plan.', 'aspectos', 'Falamos de todos os aspectos do plano.', 'pp'),
      ],
    }),
    s('estructura', 'noun', {
      definition: 'manera en que están unidas las partes de algo',
      definitionPt: 'maneira como as partes de algo estão unidas',
      translationPt: 'estrutura', english: 'structure', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ resistió dos mil años.', 'estructura', 'A estrutura resistiu dois mil anos.', 'pp'),
        x('Hay ____ debajo de la pirámide.', 'estructuras', 'Há estruturas embaixo da pirâmide.'),
        x('El texto tiene una ____ simple.', 'estructura', 'O texto tem uma estrutura simples.'),
      ],
    }),
    s('sistema', 'noun', {
      definition: 'partes que funcionan juntas',
      definitionPt: 'partes que funcionam juntas',
      translationPt: 'sistema', english: 'system', gender: 'm', topics: ['work'],
      examples: [
        x('Tenían un ____ de drenaje.', 'sistema', 'Tinham um sistema de esgoto.', 'im'),
        x('Se cayó el ____.', 'sistema', 'O sistema caiu.', 'pp'),
        x('Los dos ____ son parecidos.', 'sistemas', 'Os dois sistemas são parecidos.'),
      ],
    }),
    s('elemento', 'noun', {
      definition: 'cada parte de un todo',
      definitionPt: 'cada parte de um todo',
      translationPt: 'elemento', english: 'element', gender: 'm', topics: ['descriptions'],
      examples: [
        x('El agua es un ____ central aquí.', 'elemento', 'A água é um elemento central aqui.'),
        x('Mezcla ____ de tres culturas.', 'elementos', 'Mistura elementos de três culturas.'),
        x('Falta un ____ en la lista.', 'elemento', 'Falta um elemento na lista.'),
      ],
    }),
    s('conjunto', 'noun', {
      definition: 'grupo de cosas o personas que forman un todo',
      definitionPt: 'grupo de coisas ou pessoas que formam um todo',
      translationPt: 'conjunto', english: 'set, group', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Es un ____ de cien edificios.', 'conjunto', 'É um conjunto de cem prédios.'),
        x('Trabajamos en ____.', 'conjunto', 'Trabalhamos em conjunto.'),
        x('Los ____ musicales tocan el sábado.', 'conjuntos', 'Os conjuntos musicais tocam no sábado.'),
      ],
    }),
    s('orden', 'noun', {
      definition: 'manera de estar cada cosa en su lugar; también, instrucción',
      definitionPt: 'maneira de cada coisa estar no seu lugar; também, instrução',
      translationPt: 'ordem', english: 'order', gender: 'm', topics: ['descriptions', 'communication'],
      antonym: ['caos', 'caos'],
      examples: [
        x('Pon tus ideas en ____.', 'orden', 'Ponha as suas ideias em ordem.', 'i'),
        x('El soldado recibió dos ____.', 'órdenes', 'O soldado recebeu duas ordens.', 'pp'),
        x('Me gusta el ____ en la cocina.', 'orden', 'Gosto de ordem na cozinha.'),
      ],
      note: 'El orden = arrumação, sequência; la orden = comando, mandado.',
    }),
    s('caos', 'noun', {
      definition: 'falta total de organización',
      definitionPt: 'falta total de organização',
      translationPt: 'caos', english: 'chaos', gender: 'm', topics: ['descriptions'],
      antonym: ['orden', 'ordem'],
      examples: [
        x('Mi mochila es un ____.', 'caos', 'Minha mochila é um caos.'),
        x('La ciudad vive en ____ los viernes.', 'caos', 'A cidade vive em caos às sextas.'),
        x('Del ____ nació el quinto sol.', 'caos', 'Do caos nasceu o quinto sol.', 'pp'),
      ],
    }),
    s('universo', 'noun', {
      definition: 'todo lo que existe, con estrellas y planetas',
      definitionPt: 'tudo o que existe, com estrelas e planetas',
      translationPt: 'universo', english: 'universe', gender: 'm', topics: ['nature'],
      examples: [
        x('Creían estar en el centro del ____.', 'universo', 'Acreditavam estar no centro do universo.', 'im'),
        x('El ____ crece sin parar.', 'universo', 'O universo cresce sem parar.'),
        x('Imagina otros ____.', 'universos', 'Imagina outros universos.'),
      ],
    }),
    s('mito', 'noun', {
      definition: 'historia antigua sobre dioses; también, algo que no es verdad',
      definitionPt: 'história antiga sobre deuses; também, algo que não é verdade',
      translationPt: 'mito', english: 'myth', gender: 'm', topics: ['communication'],
      examples: [
        x('Según el ____, aquí nació el sol.', 'mito', 'Segundo o mito, aqui nasceu o sol.', 'pp'),
        x('Es un ____ que todos repiten.', 'mito', 'É um mito que todos repetem.'),
        x('Los ____ explican el mundo.', 'mitos', 'Os mitos explicam o mundo.'),
      ],
    }),
    s('comparación', 'noun', {
      definition: 'acción de ver en qué se parecen dos cosas',
      definitionPt: 'ação de ver em que duas coisas se parecem',
      translationPt: 'comparação', english: 'comparison', gender: 'f', topics: ['communication'],
      examples: [
        x('No hay ____ posible.', 'comparación', 'Não há comparação possível.'),
        x('Odio las ____ entre hermanos.', 'comparaciones', 'Odeio comparações entre irmãos.'),
        x('En ____ con Egipto, esta es más baja.', 'comparación', 'Em comparação com o Egito, esta é mais baixa.'),
      ],
    }),
    s('opción', 'noun', {
      definition: 'cada cosa que se puede elegir',
      definitionPt: 'cada coisa que se pode escolher',
      translationPt: 'opção', english: 'option', gender: 'f', topics: ['communication'],
      examples: [
        x('No tengo otra ____.', 'opción', 'Não tenho outra opção.'),
        x('Hay tres ____ de desayuno.', 'opciones', 'Há três opções de café da manhã.'),
        x('La ____ más barata es caminar.', 'opción', 'A opção mais barata é caminhar.'),
      ],
    }),
    s('hecho', 'noun', {
      definition: 'algo que pasó o que es verdad',
      definitionPt: 'algo que aconteceu ou que é verdade',
      translationPt: 'fato', english: 'fact', gender: 'm', topics: ['communication'],
      examples: [
        x('Es un ____, no una opinión.', 'hecho', 'É um fato, não uma opinião.'),
        x('Los ____ ocurrieron de noche.', 'hechos', 'Os fatos aconteceram de noite.', 'pp'),
        x('De ____, vivo aquí.', 'hecho', 'Na verdade, eu moro aqui.'),
      ],
      note: 'De hecho = na verdade, aliás.',
    }),
    s('asunto', 'noun', {
      definition: 'tema o problema que hay que tratar',
      definitionPt: 'tema ou problema que é preciso tratar',
      translationPt: 'assunto', english: 'matter, issue', gender: 'm', topics: ['communication'],
      examples: [
        x('Es un ____ delicado.', 'asunto', 'É um assunto delicado.'),
        x('No es ____ tuyo.', 'asunto', 'Não é da sua conta.'),
        x('Tengo varios ____ pendientes.', 'asuntos', 'Tenho vários assuntos pendentes.'),
      ],
    }),
    s('manera', 'noun', {
      definition: 'forma de hacer algo',
      definitionPt: 'forma de fazer algo',
      translationPt: 'maneira, jeito', english: 'way', gender: 'f', topics: ['communication'],
      synonyms: { modo: 'modo' },
      examples: [
        x('De esa ____ no abre.', 'manera', 'Desse jeito não abre.'),
        x('Hay muchas ____ de decir no.', 'maneras', 'Há muitas maneiras de dizer não.'),
        x('De ninguna ____.', 'manera', 'De jeito nenhum.'),
      ],
    }),
    s('necesidad', 'noun', {
      definition: 'lo que hace falta',
      definitionPt: 'o que faz falta',
      translationPt: 'necessidade', english: 'need', gender: 'f', topics: ['communication'],
      examples: [
        x('No hay ____ de gritar.', 'necesidad', 'Não há necessidade de gritar.'),
        x('El agua es una ____.', 'necesidad', 'A água é uma necessidade.'),
        x('Cada barrio tiene sus ____.', 'necesidades', 'Cada bairro tem as suas necessidades.'),
      ],
    }),
    s('decisión', 'noun', {
      definition: 'lo que elegimos después de pensar',
      definitionPt: 'o que escolhemos depois de pensar',
      translationPt: 'decisão', english: 'decision', gender: 'f', topics: ['communication'],
      examples: [
        x('Es una ____ difícil.', 'decisión', 'É uma decisão difícil.'),
        x('Tomó la ____ en un minuto.', 'decisión', 'Tomou a decisão em um minuto.', 'pp'),
        x('Respeto tus ____.', 'decisiones', 'Respeito as suas decisões.'),
      ],
    }),
    s('acuerdo', 'noun', {
      definition: 'lo que deciden juntas dos partes',
      definitionPt: 'o que duas partes decidem juntas',
      translationPt: 'acordo', english: 'agreement', gender: 'm', topics: ['communication'],
      examples: [
        x('Llegamos a un ____.', 'acuerdo', 'Chegamos a um acordo.', 'pp'),
        x('Estoy de ____ contigo.', 'acuerdo', 'Concordo com você.'),
        x('Firmaron dos ____ de paz.', 'acuerdos', 'Assinaram dois acordos de paz.', 'pp'),
      ],
      note: 'Concordar = estar de acuerdo.',
    }),
    s('plantear', 'verb', {
      definition: 'presentar una idea, una duda o un problema',
      definitionPt: 'apresentar uma ideia, uma dúvida ou um problema',
      translationPt: 'colocar, propor (uma questão)', english: 'to raise, to pose', topics: ['communication'],
      examples: [
        x('El guía ____ una pregunta.', 'plantea', 'O guia coloca uma pergunta.'),
        x('Nadie ____ el problema.', 'planteó', 'Ninguém levantou o problema.', 'pp'),
        x('Me ____ cambiar de trabajo.', 'planteo', 'Estou pensando em mudar de trabalho.'),
      ],
    }),
    s('implicar', 'verb', {
      definition: 'tener algo como consecuencia',
      definitionPt: 'ter algo como consequência',
      translationPt: 'implicar', english: 'to imply, to involve', topics: ['communication'],
      examples: [
        x('Viajar ____ gastar.', 'implica', 'Viajar implica gastar.'),
        x('El cambio ____ mucho trabajo.', 'implicó', 'A mudança implicou muito trabalho.', 'pp'),
        x('Estas reglas ____ un riesgo.', 'implican', 'Estas regras implicam um risco.'),
      ],
    }),
    s('influir', 'verb', {
      definition: 'tener efecto en algo o alguien',
      definitionPt: 'ter efeito em algo ou alguém',
      translationPt: 'influenciar, influir', english: 'to influence', topics: ['communication'],
      examples: [
        x('El clima ____ en el humor.', 'influye', 'O clima influencia o humor.'),
        x('____ en toda la región.', 'Influyeron', 'Influenciaram toda a região.', 'pp'),
        x('No quiero ____ en tu decisión.', 'influir', 'Não quero influenciar a sua decisão.', 'inf'),
      ],
    }),
    s('relacionar', 'verb', {
      definition: 'unir una idea o cosa con otra',
      definitionPt: 'unir uma ideia ou coisa com outra',
      translationPt: 'relacionar', english: 'to relate', topics: ['communication'],
      examples: [
        x('____ la pirámide con el agua.', 'Relacionan', 'Relacionam a pirâmide com a água.'),
        x('____ cada palabra con su dibujo.', 'Relaciona', 'Relacione cada palavra com o seu desenho.', 'i'),
        x('No lo ____ contigo.', 'relacioné', 'Não relacionei isso com você.', 'pp'),
      ],
    }),
    s('distinguir', 'verb', {
      definition: 'ver la diferencia entre dos cosas',
      definitionPt: 'ver a diferença entre duas coisas',
      translationPt: 'distinguir', english: 'to distinguish', topics: ['communication'],
      examples: [
        x('No ____ a los gemelos.', 'distingo', 'Não distingo os gêmeos.'),
        x('Desde el globo se ____ las calles.', 'distinguen', 'Do balão se distinguem as ruas.'),
        x('Aprendió a ____ los pájaros por su canto.', 'distinguir', 'Aprendeu a distinguir os pássaros pelo canto.', 'inf'),
      ],
    }),
    s('comprender', 'verb', {
      definition: 'entender',
      definitionPt: 'entender',
      translationPt: 'compreender', english: 'to understand', topics: ['communication'],
      synonyms: { entender: 'entender' },
      examples: [
        x('____ tu enojo.', 'Comprendo', 'Compreendo a sua raiva.'),
        x('Nadie ____ cómo movieron la piedra.', 'comprende', 'Ninguém compreende como moveram a pedra.'),
        x('Por fin lo ____.', 'comprendí', 'Enfim compreendi.', 'pp'),
      ],
    }),
    s('provocar', 'verb', {
      definition: 'hacer que algo pase; también, molestar a propósito',
      definitionPt: 'fazer algo acontecer; também, irritar de propósito',
      translationPt: 'provocar', english: 'to cause; to provoke', topics: ['communication'],
      synonyms: { causar: 'causar' },
      examples: [
        x('La lluvia ____ un accidente.', 'provocó', 'A chuva provocou um acidente.', 'pp'),
        x('No me ____.', 'provoques', 'Não me provoque.', 's'),
        x('Estas flores ____ alergia.', 'provocan', 'Estas flores provocam alergia.'),
      ],
      note: 'Na Colômbia e na Venezuela, ¿te provoca un café? = está a fim de um café?',
    }),
    s('causar', 'verb', {
      definition: 'hacer que algo pase',
      definitionPt: 'fazer algo acontecer',
      translationPt: 'causar', english: 'to cause', topics: ['communication'],
      synonyms: { provocar: 'provocar' },
      examples: [
        x('¿Qué ____ el abandono de la ciudad?', 'causó', 'O que causou o abandono da cidade?', 'pp'),
        x('El ruido me ____ dolor de cabeza.', 'causa', 'O barulho me causa dor de cabeça.'),
        x('No quiero ____ problemas.', 'causar', 'Não quero causar problemas.', 'inf'),
      ],
    }),
    s('justificar', 'verb', {
      definition: 'dar una razón para algo',
      definitionPt: 'dar uma razão para algo',
      translationPt: 'justificar', english: 'to justify', topics: ['communication'],
      examples: [
        x('Nada ____ la violencia.', 'justifica', 'Nada justifica a violência.'),
        x('____ su retraso con una historia.', 'Justificó', 'Justificou o atraso com uma história.', 'pp'),
        x('No tienes que ____ tus gustos.', 'justificar', 'Você não precisa justificar os seus gostos.', 'inf'),
      ],
    }),
    s('basar', 'verb', {
      definition: 'apoyar una idea en otra cosa',
      definitionPt: 'apoiar uma ideia em outra coisa',
      translationPt: 'basear', english: 'to base', topics: ['communication'],
      examples: [
        x('La película se ____ en un libro.', 'basa', 'O filme se baseia em um livro.'),
        x('____ su teoría en los murales.', 'Basan', 'Baseiam a sua teoria nos murais.'),
        x('¿En qué te ____?', 'basas', 'Em que você se baseia?'),
      ],
    }),
    s('resultar', 'verb', {
      definition: 'ser algo al final; parecer',
      definitionPt: 'ser algo no final; parecer',
      translationPt: 'resultar, acabar sendo', english: 'to turn out', topics: ['communication'],
      examples: [
        x('____ ser mi vecino.', 'Resultó', 'Acabou sendo meu vizinho.', 'pp'),
        x('Me ____ difícil creerlo.', 'resulta', 'Acho difícil acreditar nisso.'),
        x('Las clases ____ divertidas.', 'resultaron', 'As aulas acabaram sendo divertidas.', 'pp'),
      ],
    }),
    s('absoluto', 'adjective', {
      definition: 'completo, sin límites',
      definitionPt: 'completo, sem limites',
      translationPt: 'absoluto', english: 'absolute', topics: ['descriptions'],
      antonym: ['relativo', 'relativo'],
      examples: [
        x('Había un silencio ____.', 'absoluto', 'Havia um silêncio absoluto.', 'im'),
        x('Es la verdad ____.', 'absoluta', 'É a verdade absoluta.'),
        x('No hay reglas ____.', 'absolutas', 'Não há regras absolutas.'),
      ],
      note: 'En absoluto = de jeito nenhum: ¿Te molesta? En absoluto.',
    }),
    s('relativo', 'adjective', {
      definition: 'que depende de con qué se compara',
      definitionPt: 'que depende de com que se compara',
      translationPt: 'relativo', english: 'relative', topics: ['descriptions'],
      antonym: ['absoluto', 'absoluto'],
      examples: [
        x('Todo es ____.', 'relativo', 'Tudo é relativo.'),
        x('Vive con ____ calma.', 'relativa', 'Vive com relativa calma.'),
        x('Los precios son ____ al tamaño.', 'relativos', 'Os preços são relativos ao tamanho.'),
      ],
    }),
    s('esencial', 'adjective', {
      definition: 'muy importante, sin lo cual algo no funciona',
      definitionPt: 'muito importante, sem o qual algo não funciona',
      translationPt: 'essencial', english: 'essential', topics: ['descriptions'],
      examples: [
        x('Dormir es ____.', 'esencial', 'Dormir é essencial.'),
        x('Lleva solo lo ____.', 'esencial', 'Leve só o essencial.', 'i'),
        x('Hay tres ingredientes ____.', 'esenciales', 'Há três ingredientes essenciais.'),
      ],
    }),
    s('lógico', 'adjective', {
      definition: 'que tiene sentido',
      definitionPt: 'que faz sentido',
      translationPt: 'lógico', english: 'logical', topics: ['communication'],
      examples: [
        x('Es ____ que tengas hambre.', 'lógico', 'É lógico que você esteja com fome.'),
        x('No encuentro una razón ____.', 'lógica', 'Não encontro uma razão lógica.'),
        x('Hizo dos juegos ____ para niños.', 'lógicos', 'Fez dois jogos lógicos para crianças.', 'pp'),
      ],
    }),
    s('fundamental', 'adjective', {
      definition: 'muy importante, que sirve de base',
      definitionPt: 'muito importante, que serve de base',
      translationPt: 'fundamental', english: 'fundamental', topics: ['descriptions'],
      examples: [
        x('El agua fue ____ para la ciudad.', 'fundamental', 'A água foi fundamental para a cidade.', 'pp'),
        x('Son derechos ____.', 'fundamentales', 'São direitos fundamentais.'),
        x('Es ____ llegar temprano.', 'fundamental', 'É fundamental chegar cedo.'),
      ],
    }),
    s('básico', 'adjective', {
      definition: 'simple y necesario',
      definitionPt: 'simples e necessário',
      translationPt: 'básico', english: 'basic', topics: ['descriptions'],
      examples: [
        x('Tengo un nivel ____ de náhuatl.', 'básico', 'Tenho um nível básico de náuatle.'),
        x('Es una regla ____.', 'básica', 'É uma regra básica.'),
        x('Compra los productos ____.', 'básicos', 'Compre os produtos básicos.', 'i'),
      ],
    }),
    s('distinto', 'adjective', {
      definition: 'que no es igual',
      definitionPt: 'que não é igual',
      translationPt: 'diferente', english: 'different', topics: ['descriptions'],
      synonyms: { diferente: 'diferente' }, antonym: ['igual', 'igual'],
      examples: [
        x('Hoy el volcán se ve ____.', 'distinto', 'Hoje o vulcão parece diferente.'),
        x('Son dos ideas muy ____.', 'distintas', 'São duas ideias muito diferentes.'),
        x('Cada templo es ____.', 'distinto', 'Cada templo é diferente.'),
      ],
    }),
    s('similar', 'adjective', {
      definition: 'casi igual',
      definitionPt: 'quase igual',
      translationPt: 'semelhante, similar', english: 'similar', topics: ['descriptions'],
      synonyms: { parecido: 'parecido' }, antonym: ['diferente', 'diferente'],
      examples: [
        x('Mi casa es ____ a la tuya.', 'similar', 'Minha casa é semelhante à sua.'),
        x('Tienen gustos ____.', 'similares', 'Têm gostos semelhantes.'),
        x('Vi algo ____ en Egipto.', 'similar', 'Vi algo semelhante no Egito.', 'pp'),
      ],
    }),
    s('acaso', 'adverb', {
      definition: 'quizás; sirve para preguntar con sorpresa',
      definitionPt: 'talvez; serve para perguntar com surpresa',
      translationPt: 'por acaso; talvez', english: 'perhaps; by any chance', topics: ['communication'],
      synonyms: { quizás: 'talvez' },
      examples: [
        x('¿____ no me crees?', 'Acaso', 'Por acaso você não acredita em mim?'),
        x('Lleva agua, por si ____.', 'acaso', 'Leve água, por via das dúvidas.', 'i'),
        x('¿____ tengo cara de guía?', 'Acaso', 'Por acaso eu tenho cara de guia?'),
      ],
      note: 'Por si acaso = por via das dúvidas.',
    }),
    s('infinito', 'adjective', {
      definition: 'que no tiene final',
      definitionPt: 'que não tem fim',
      translationPt: 'infinito', english: 'infinite', topics: ['descriptions'],
      examples: [
        x('El cielo parece ____.', 'infinito', 'O céu parece infinito.'),
        x('Tiene una paciencia ____.', 'infinita', 'Tem uma paciência infinita.'),
        x('Hay posibilidades ____.', 'infinitas', 'Há possibilidades infinitas.'),
      ],
    }),
  ],
  ...teotihuacanTalk,
}
