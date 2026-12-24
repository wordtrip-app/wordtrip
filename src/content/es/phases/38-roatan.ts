import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { roatanTalk } from '../phrases/b1-roatan.ts'

// City 38: Roatán. A first dive on the reef: the senses, training, calm and safety.

const s = spanishSense('B1')

export const phase38: Phase = {
  id: 'es:b1:14',
  number: 38,
  cefr: 'B1',
  city: 'Roatán',
  region: 'Honduras',
  arrival: 'O instrutor repete a regra número um do mergulho: nunca prenda a respiração. A água de Roatán é tão clara que dá para ver o recife do cais. Lá embaixo não se fala: tudo é gesto, som abafado e muita calma.',
  senses: [
    s('oxígeno', 'noun', {
      definition: 'gas del aire que necesitamos para respirar',
      definitionPt: 'gás do ar que precisamos para respirar',
      translationPt: 'oxigênio', english: 'oxygen', gender: 'm', topics: ['nature', 'health'],
      examples: [
        x('Sin ____ no hay vida.', 'oxígeno', 'Sem oxigênio não há vida.'),
        x('Le pusieron ____ en el bote.', 'oxígeno', 'Colocaram oxigênio nele no barco.', 'pp'),
        x('Los corales producen ____.', 'oxígeno', 'Os corais produzem oxigênio.'),
      ],
    }),
    s('tanque', 'noun', {
      definition: 'recipiente grande para gas o líquido',
      definitionPt: 'recipiente grande para gás ou líquido',
      translationPt: 'tanque; cilindro (de mergulho)', english: 'tank', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ pesa quince kilos.', 'tanque', 'O cilindro pesa quinze quilos.'),
        x('Revisa el aire de los ____.', 'tanques', 'Verifique o ar dos cilindros.', 'i'),
        x('El ____ de agua está vacío.', 'tanque', 'A caixa d\'água está vazia.'),
      ],
    }),
    s('burbuja', 'noun', {
      definition: 'bola de aire dentro del agua',
      definitionPt: 'bola de ar dentro da água',
      translationPt: 'bolha', english: 'bubble', gender: 'f', topics: ['nature'],
      examples: [
        x('Las ____ suben despacio.', 'burbujas', 'As bolhas sobem devagar.'),
        x('Una ____ salió de su boca.', 'burbuja', 'Uma bolha saiu da boca dele.', 'pp'),
        x('Los niños persiguen ____ de jabón.', 'burbujas', 'As crianças perseguem bolhas de sabão.'),
      ],
    }),
    s('presión', 'noun', {
      definition: 'fuerza que algo hace sobre una superficie; también, sensación de estar obligado',
      definitionPt: 'força que algo faz sobre uma superfície; também, sensação de estar obrigado',
      translationPt: 'pressão', english: 'pressure', gender: 'f', topics: ['descriptions', 'health'],
      examples: [
        x('A diez metros la ____ es doble.', 'presión', 'A dez metros a pressão é o dobro.'),
        x('Trabaja bien bajo ____.', 'presión', 'Trabalha bem sob pressão.'),
        x('Resistió las ____ de su familia.', 'presiones', 'Resistiu às pressões da família.', 'pp'),
      ],
    }),
    s('entrenamiento', 'noun', {
      definition: 'práctica para hacer mejor algo',
      definitionPt: 'prática para fazer melhor algo',
      translationPt: 'treino, treinamento', english: 'training', gender: 'm', topics: ['sports', 'work'],
      examples: [
        x('El ____ es en la piscina.', 'entrenamiento', 'O treinamento é na piscina.'),
        x('Faltó a dos ____.', 'entrenamientos', 'Faltou a dois treinos.', 'pp'),
        x('Con ____ todo es más fácil.', 'entrenamiento', 'Com treinamento tudo é mais fácil.'),
      ],
    }),
    s('responsabilidad', 'noun', {
      definition: 'obligación de cuidar de algo o alguien',
      definitionPt: 'obrigação de cuidar de algo ou alguém',
      translationPt: 'responsabilidade', english: 'responsibility', gender: 'f', topics: ['work'],
      examples: [
        x('Es una gran ____.', 'responsabilidad', 'É uma grande responsabilidade.'),
        x('Cada uno tiene sus ____.', 'responsabilidades', 'Cada um tem as suas responsabilidades.'),
        x('La seguridad es mi ____.', 'responsabilidad', 'A segurança é minha responsabilidade.'),
      ],
    }),
    s('certificado', 'noun', {
      definition: 'documento que prueba algo, como un curso',
      definitionPt: 'documento que prova algo, como um curso',
      translationPt: 'certificado', english: 'certificate', gender: 'm', topics: ['work'],
      examples: [
        x('Al final te dan un ____.', 'certificado', 'No final te dão um certificado.'),
        x('Mi ____ está plastificado.', 'certificado', 'Meu certificado está plastificado.'),
        x('Piden los ____ de vacuna.', 'certificados', 'Pedem os certificados de vacina.'),
      ],
    }),
    s('nivel', 'noun', {
      definition: 'altura o grado de algo',
      definitionPt: 'altura ou grau de algo',
      translationPt: 'nível', english: 'level', gender: 'm', topics: ['descriptions'],
      examples: [
        x('El ____ del mar sube.', 'nivel', 'O nível do mar sobe.'),
        x('Es un curso de ____ básico.', 'nivel', 'É um curso de nível básico.'),
        x('Hay cuatro ____ de español en la app.', 'niveles', 'Há quatro níveis de espanhol no app.'),
      ],
    }),
    s('instrucción', 'noun', {
      definition: 'explicación de cómo hacer algo',
      definitionPt: 'explicação de como fazer algo',
      translationPt: 'instrução', english: 'instruction', gender: 'f', topics: ['communication'],
      examples: [
        x('Lee las ____ antes de saltar.', 'instrucciones', 'Leia as instruções antes de pular.', 'i'),
        x('Solo hay una ____: respira.', 'instrucción', 'Só há uma instrução: respire.'),
        x('Espero sus ____.', 'instrucciones', 'Espero as suas instruções.'),
      ],
    }),
    s('calma', 'noun', {
      definition: 'estado tranquilo',
      definitionPt: 'estado tranquilo',
      translationPt: 'calma', english: 'calm', gender: 'f', topics: ['feelings'],
      synonyms: { tranquilidad: 'tranquilidade' },
      examples: [
        x('____, tenemos tiempo.', 'Calma', 'Calma, temos tempo.'),
        x('Bajo el agua siento mucha ____.', 'calma', 'Embaixo d\'água sinto muita calma.'),
        x('Perdió la ____ y subió rápido.', 'calma', 'Perdeu a calma e subiu rápido.', 'pp'),
      ],
    }),
    s('respiración', 'noun', {
      definition: 'acción de tomar y echar aire',
      definitionPt: 'ação de puxar e soltar ar',
      translationPt: 'respiração', english: 'breathing', gender: 'f', topics: ['health'],
      examples: [
        x('Controla tu ____.', 'respiración', 'Controle a sua respiração.', 'i'),
        x('Solo oía mi ____.', 'respiración', 'Só ouvia a minha respiração.', 'im'),
        x('Aguantó la ____ un minuto.', 'respiración', 'Prendeu a respiração por um minuto.', 'pp'),
      ],
    }),
    s('experiencia', 'noun', {
      definition: 'lo que aprendemos al hacer o vivir algo',
      definitionPt: 'o que aprendemos ao fazer ou viver algo',
      translationPt: 'experiência', english: 'experience', gender: 'f', topics: ['work', 'feelings'],
      examples: [
        x('Tiene veinte años de ____.', 'experiencia', 'Tem vinte anos de experiência.'),
        x('Fue una ____ única.', 'experiencia', 'Foi uma experiência única.', 'pp'),
        x('Compartieron sus ____ en la cena.', 'experiencias', 'Compartilharam as suas experiências no jantar.', 'pp'),
      ],
      note: 'Experiência de laboratório é experimento.',
    }),
    s('pulpo', 'noun', {
      definition: 'animal del mar con ocho brazos',
      definitionPt: 'animal do mar com oito braços',
      translationPt: 'polvo', english: 'octopus', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ cambia de color.', 'pulpo', 'O polvo muda de cor.'),
        x('Los ____ son muy inteligentes.', 'pulpos', 'Os polvos são muito inteligentes.'),
        x('Pedimos ____ a la plancha.', 'pulpo', 'Pedimos polvo na chapa.'),
      ],
      note: 'Falso amigo duplo: polvo, em espanhol, é "pó, poeira".',
    }),
    s('sensación', 'noun', {
      definition: 'lo que notamos en el cuerpo o en la mente',
      definitionPt: 'o que percebemos no corpo ou na mente',
      translationPt: 'sensação', english: 'feeling, sensation', gender: 'f', topics: ['feelings'],
      examples: [
        x('Flotar es una ____ increíble.', 'sensación', 'Flutuar é uma sensação incrível.'),
        x('Tengo la ____ de volar.', 'sensación', 'Tenho a sensação de voar.'),
        x('Son ____ nuevas para mí.', 'sensaciones', 'São sensações novas para mim.'),
      ],
    }),
    s('sentido', 'noun', {
      definition: 'capacidad de ver, oír, tocar, oler o gustar; también, significado',
      definitionPt: 'capacidade de ver, ouvir, tocar, cheirar ou sentir gosto; também, significado',
      translationPt: 'sentido', english: 'sense', gender: 'm', topics: ['health', 'descriptions'],
      examples: [
        x('Bajo el agua se despiertan los ____.', 'sentidos', 'Embaixo d\'água os sentidos despertam.'),
        x('Eso no tiene ____.', 'sentido', 'Isso não tem sentido.'),
        x('Tiene buen ____ de la orientación.', 'sentido', 'Tem bom senso de direção.'),
      ],
    }),
    s('sonido', 'noun', {
      definition: 'lo que oímos',
      definitionPt: 'o que ouvimos',
      translationPt: 'som', english: 'sound', gender: 'm', topics: ['descriptions'],
      examples: [
        x('El ____ viaja rápido en el agua.', 'sonido', 'O som viaja rápido na água.'),
        x('Los delfines hacen ____ extraños.', 'sonidos', 'Os golfinhos fazem sons estranhos.'),
        x('Baja el ____ de la tele.', 'sonido', 'Abaixe o som da tevê.', 'i'),
      ],
    }),
    s('tipo', 'noun', {
      definition: 'clase de cosa; también, hombre (informal)',
      definitionPt: 'classe de coisa; também, homem (informal)',
      translationPt: 'tipo; cara', english: 'kind, type; guy', gender: 'm', topics: ['descriptions', 'people'],
      examples: [
        x('¿Qué ____ de música te gusta?', 'tipo', 'De que tipo de música você gosta?'),
        x('Es un ____ muy simpático.', 'tipo', 'É um cara muito simpático.'),
        x('Hay sesenta ____ de coral.', 'tipos', 'Há sessenta tipos de coral.'),
      ],
    }),
    s('tacto', 'noun', {
      definition: 'capacidad de sentir con las manos; también, cuidado al hablar',
      definitionPt: 'capacidade de sentir com as mãos; também, cuidado ao falar',
      translationPt: 'tato', english: 'touch; tact', gender: 'm', topics: ['health'],
      examples: [
        x('La esponja es suave al ____.', 'tacto', 'A esponja é macia ao tato.'),
        x('Le dio la noticia con ____.', 'tacto', 'Deu a notícia a ele com tato.', 'pp'),
        x('Los ciegos leen con el ____.', 'tacto', 'Os cegos leem com o tato.'),
      ],
    }),
    s('licencia', 'noun', {
      definition: 'permiso oficial para hacer algo',
      definitionPt: 'permissão oficial para fazer algo',
      translationPt: 'licença; carteira (de motorista)', english: 'license', gender: 'f', topics: ['work', 'transport'],
      examples: [
        x('Sin ____ no puedes bajar.', 'licencia', 'Sem licença você não pode descer.'),
        x('Renové mi ____ de conducir.', 'licencia', 'Renovei a minha carteira de motorista.', 'pp'),
        x('La tienda tiene todas las ____.', 'licencias', 'A loja tem todas as licenças.'),
      ],
      note: 'Na Espanha, carné de conducir. "Com licença" é con permiso.',
    }),
    s('atención', 'noun', {
      definition: 'acto de mirar o escuchar con interés',
      definitionPt: 'ato de olhar ou escutar com interesse',
      translationPt: 'atenção', english: 'attention', gender: 'f', topics: ['communication'],
      examples: [
        x('Presta ____ a mis manos.', 'atención', 'Preste atenção nas minhas mãos.', 'i'),
        x('____: hay corriente.', 'Atención', 'Atenção: tem correnteza.'),
        x('Gracias por su ____.', 'atención', 'Obrigado pela sua atenção.'),
      ],
    }),
    s('buceo', 'noun', {
      definition: 'deporte de nadar bajo el agua',
      definitionPt: 'esporte de nadar embaixo d\'água',
      translationPt: 'mergulho', english: 'diving', gender: 'm', topics: ['sports', 'hobbies'],
      examples: [
        x('El curso de ____ dura tres días.', 'buceo', 'O curso de mergulho dura três dias.'),
        x('El ____ me quitó el miedo al mar.', 'buceo', 'O mergulho tirou o meu medo do mar.', 'pp'),
        x('Hicimos ____ de noche.', 'buceo', 'Fizemos mergulho noturno.', 'pp'),
      ],
    }),
    s('arrecife', 'noun', {
      definition: 'grupo grande de corales cerca de la superficie',
      definitionPt: 'grupo grande de corais perto da superfície',
      translationPt: 'recife', english: 'reef', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ protege la costa.', 'arrecife', 'O recife protege a costa.'),
        x('Los ____ son casas de peces.', 'arrecifes', 'Os recifes são casas de peixes.'),
        x('Desde el muelle se ve el ____.', 'arrecife', 'Do cais se vê o recife.'),
      ],
    }),
    s('contacto', 'noun', {
      definition: 'acción de tocarse; también, comunicación con alguien',
      definitionPt: 'ação de se tocar; também, comunicação com alguém',
      translationPt: 'contato', english: 'contact', gender: 'm', topics: ['communication'],
      examples: [
        x('Evita el ____ con el coral.', 'contacto', 'Evite o contato com o coral.', 'i'),
        x('Perdimos el ____ hace años.', 'contacto', 'Perdemos o contato há anos.', 'pp'),
        x('Tengo tu número en mis ____.', 'contactos', 'Tenho o seu número nos meus contatos.'),
      ],
    }),
    s('control', 'noun', {
      definition: 'poder sobre algo; también, revisión',
      definitionPt: 'poder sobre algo; também, verificação',
      translationPt: 'controle', english: 'control', gender: 'm', topics: ['work'],
      examples: [
        x('Todo está bajo ____.', 'control', 'Está tudo sob controle.'),
        x('Pasamos el ____ de la policía.', 'control', 'Passamos pela fiscalização da polícia.', 'pp'),
        x('Perdí el ____ de la tele.', 'control', 'Perdi o controle da tevê.', 'pp'),
      ],
    }),
    s('visión', 'noun', {
      definition: 'capacidad de ver; también, manera de entender algo',
      definitionPt: 'capacidade de ver; também, maneira de entender algo',
      translationPt: 'visão', english: 'vision', gender: 'f', topics: ['health'],
      examples: [
        x('Bajo el agua la ____ cambia.', 'visión', 'Embaixo d\'água a visão muda.'),
        x('Tenemos ____ distintas del mundo.', 'visiones', 'Temos visões diferentes do mundo.'),
        x('Las gafas mejoran mi ____.', 'visión', 'Os óculos melhoram a minha visão.'),
      ],
    }),
    s('cuidado', 'noun', {
      definition: 'atención para que no pase nada malo',
      definitionPt: 'atenção para que não aconteça nada de ruim',
      translationPt: 'cuidado', english: 'care', gender: 'm', topics: ['actions'],
      examples: [
        x('____ con el escalón.', 'Cuidado', 'Cuidado com o degrau.'),
        x('Trata el equipo con ____.', 'cuidado', 'Trate o equipamento com cuidado.', 'i'),
        x('El bebé necesita muchos ____.', 'cuidados', 'O bebê precisa de muitos cuidados.'),
      ],
    }),
    s('oscuridad', 'noun', {
      definition: 'falta de luz',
      definitionPt: 'falta de luz',
      translationPt: 'escuridão', english: 'darkness', gender: 'f', topics: ['descriptions'],
      antonym: ['luz', 'luz'],
      examples: [
        x('Me perdí en la ____.', 'oscuridad', 'Eu me perdi na escuridão.', 'pp'),
        x('A cuarenta metros empieza la ____.', 'oscuridad', 'A quarenta metros começa a escuridão.'),
        x('Mi hija tiene miedo a la ____.', 'oscuridad', 'Minha filha tem medo do escuro.'),
      ],
    }),
    s('percibir', 'verb', {
      definition: 'notar algo con los sentidos',
      definitionPt: 'notar algo com os sentidos',
      translationPt: 'perceber', english: 'to perceive', topics: ['health'],
      synonyms: { notar: 'notar' },
      examples: [
        x('El tiburón ____ la sangre de lejos.', 'percibe', 'O tubarão percebe o sangue de longe.'),
        x('____ un cambio en su voz.', 'Percibí', 'Percebi uma mudança na voz dele.', 'pp'),
        x('Los peces ____ el movimiento.', 'perciben', 'Os peixes percebem o movimento.'),
      ],
      note: 'No dia a dia, "perceber" é darse cuenta: me di cuenta de que era tarde.',
    }),
    s('detectar', 'verb', {
      definition: 'descubrir algo que no se ve fácilmente',
      definitionPt: 'descobrir algo que não se vê facilmente',
      translationPt: 'detectar', english: 'to detect', topics: ['work'],
      examples: [
        x('El aparato ____ metales.', 'detecta', 'O aparelho detecta metais.'),
        x('____ un problema en el tanque.', 'Detectaron', 'Detectaram um problema no cilindro.', 'pp'),
        x('Es difícil ____ una fuga pequeña.', 'detectar', 'É difícil detectar um vazamento pequeno.', 'inf'),
      ],
    }),
    s('contener', 'verb', {
      definition: 'tener algo dentro; también, no dejar salir',
      definitionPt: 'ter algo dentro; também, não deixar sair',
      translationPt: 'conter', english: 'to contain', topics: ['descriptions'],
      examples: [
        x('El tanque ____ aire normal.', 'contiene', 'O cilindro contém ar normal.'),
        x('No pudo ____ la risa.', 'contener', 'Não conseguiu conter o riso.', 'inf'),
        x('Estos platos ____ nueces.', 'contienen', 'Estes pratos contêm nozes.'),
      ],
    }),
    s('experimentar', 'verb', {
      definition: 'probar algo nuevo; también, sentir',
      definitionPt: 'provar algo novo; também, sentir',
      translationPt: 'experimentar', english: 'to experiment, to experience', topics: ['actions'],
      examples: [
        x('Me gusta ____ en la cocina.', 'experimentar', 'Gosto de experimentar na cozinha.', 'inf'),
        x('Allí ____ una paz enorme.', 'experimenté', 'Ali experimentei uma paz enorme.', 'pp'),
        x('Los artistas ____ con luces.', 'experimentan', 'Os artistas experimentam com luzes.'),
      ],
      note: 'Provar comida ou roupa é probar / probarse.',
    }),
    s('inspirar', 'verb', {
      definition: 'dar ideas o ganas de crear; también, tomar aire',
      definitionPt: 'dar ideias ou vontade de criar; também, puxar o ar',
      translationPt: 'inspirar', english: 'to inspire; to breathe in', topics: ['feelings', 'health'],
      examples: [
        x('El mar me ____.', 'inspira', 'O mar me inspira.'),
        x('____ despacio por la boca.', 'Inspira', 'Inspire devagar pela boca.', 'i'),
        x('Su vida ____ una película.', 'inspiró', 'A vida dele inspirou um filme.', 'pp'),
      ],
    }),
    s('asegurar', 'verb', {
      definition: 'decir algo con certeza; también, hacer que esté firme o seguro',
      definitionPt: 'dizer algo com certeza; também, fazer com que fique firme ou seguro',
      translationPt: 'garantir, assegurar', english: 'to assure, to secure', topics: ['communication', 'actions'],
      examples: [
        x('Te ____ que no muerde.', 'aseguro', 'Eu te garanto que não morde.'),
        x('____ bien el cinturón.', 'Asegura', 'Prenda bem o cinto.', 'i'),
        x('El guía ____ las cuerdas.', 'aseguró', 'O guia prendeu as cordas.', 'pp'),
      ],
    }),
    s('adaptarse', 'verb', {
      definition: 'cambiar para estar bien en una situación nueva',
      definitionPt: 'mudar para ficar bem em uma situação nova',
      translationPt: 'adaptar-se', english: 'to adapt', topics: ['actions'],
      examples: [
        x('Me ____ rápido a la isla.', 'adapté', 'Eu me adaptei rápido à ilha.', 'pp'),
        x('Los ojos se ____ a la poca luz.', 'adaptan', 'Os olhos se adaptam à pouca luz.'),
        x('El cuerpo se ____ a la presión.', 'adapta', 'O corpo se adapta à pressão.'),
      ],
    }),
    s('bucear', 'verb', {
      definition: 'nadar por debajo del agua',
      definitionPt: 'nadar por baixo da água',
      translationPt: 'mergulhar', english: 'to dive', topics: ['sports'],
      examples: [
        x('____ con tortugas.', 'Buceamos', 'Mergulhamos com tartarugas.'),
        x('Aprendió a ____ a los sesenta.', 'bucear', 'Aprendeu a mergulhar aos sessenta.', 'inf'),
        x('Mi hermana ____ mejor que yo.', 'bucea', 'Minha irmã mergulha melhor que eu.'),
      ],
      note: 'Pular na água de cabeça é tirarse de cabeza ou zambullirse.',
    }),
    s('sumergirse', 'verb', {
      definition: 'meterse completamente en el agua',
      definitionPt: 'entrar completamente na água',
      translationPt: 'submergir', english: 'to submerge', topics: ['nature'],
      examples: [
        x('Me ____ en el agua fría.', 'sumergí', 'Mergulhei na água fria.', 'pp'),
        x('El submarino se ____ en un minuto.', 'sumerge', 'O submarino submerge em um minuto.'),
        x('Se ____ en parejas, por seguridad.', 'sumergen', 'Mergulham em duplas, por segurança.'),
      ],
    }),
    s('apretar', 'verb', {
      definition: 'hacer fuerza sobre algo',
      definitionPt: 'fazer força sobre algo',
      translationPt: 'apertar', english: 'to press, to squeeze', topics: ['actions'],
      examples: [
        x('____ este botón para subir.', 'Aprieta', 'Aperte este botão para subir.', 'i'),
        x('Me ____ los zapatos.', 'aprietan', 'Meus sapatos estão apertados.'),
        x('Me ____ la mano con miedo.', 'apretó', 'Ela apertou a minha mão com medo.', 'pp'),
      ],
    }),
    s('fijarse', 'verb', {
      definition: 'mirar con atención',
      definitionPt: 'olhar com atenção',
      translationPt: 'prestar atenção, reparar', english: 'to notice, to pay attention', topics: ['actions'],
      examples: [
        x('No me ____ en la hora.', 'fijé', 'Não reparei na hora.', 'pp'),
        x('¿Te ____ en los colores?', 'fijas', 'Você repara nas cores?'),
        x('Mi madre se ____ en todo.', 'fija', 'Minha mãe repara em tudo.'),
      ],
      note: 'Pede en: fíjate en ese pez (repare nesse peixe).',
    }),
    s('vaciar', 'verb', {
      definition: 'sacar todo lo que hay dentro',
      definitionPt: 'tirar tudo o que há dentro',
      translationPt: 'esvaziar', english: 'to empty', topics: ['actions'],
      antonym: ['llenar', 'encher'],
      examples: [
        x('____ el agua de la máscara.', 'Vacía', 'Esvazie a água da máscara.', 'i'),
        x('____ la mochila en la mesa.', 'Vaciamos', 'Esvaziamos a mochila na mesa.'),
        x('Yo ____ el tanque sin querer.', 'vacié', 'Eu esvaziei o tanque sem querer.', 'pp'),
      ],
    }),
    s('sordo', 'adjective', {
      definition: 'que no puede oír',
      definitionPt: 'que não consegue ouvir',
      translationPt: 'surdo', english: 'deaf', topics: ['health'],
      examples: [
        x('Mi abuelo está un poco ____.', 'sordo', 'Meu avô está meio surdo.'),
        x('Mi vecina ____ siente la música en el suelo.', 'sorda', 'Minha vizinha surda sente a música no chão.'),
        x('Es una escuela para niños ____.', 'sordos', 'É uma escola para crianças surdas.'),
      ],
    }),
    s('sensible', 'adjective', {
      definition: 'que siente las cosas con facilidad',
      definitionPt: 'que sente as coisas com facilidade',
      translationPt: 'sensível', english: 'sensitive', topics: ['feelings'],
      examples: [
        x('Es un niño muy ____.', 'sensible', 'É um menino muito sensível.'),
        x('Tengo la piel ____ al sol.', 'sensible', 'Tenho a pele sensível ao sol.'),
        x('Los corales son ____ al calor.', 'sensibles', 'Os corais são sensíveis ao calor.'),
      ],
      note: 'Sensato, em espanhol, é sensato; sensible nunca quer dizer isso (é armadilha do inglês).',
    }),
    s('experimentado', 'adjective', {
      definition: 'que sabe mucho porque lo ha hecho muchas veces',
      definitionPt: 'que sabe muito porque já fez muitas vezes',
      translationPt: 'experiente', english: 'experienced', topics: ['work', 'people'],
      examples: [
        x('Baja con un guía ____.', 'experimentado', 'Desça com um guia experiente.', 'i'),
        x('Es una nadadora ____.', 'experimentada', 'É uma nadadora experiente.'),
        x('Buscan empleados ____.', 'experimentados', 'Procuram funcionários experientes.'),
      ],
    }),
    s('consciente', 'adjective', {
      definition: 'que se da cuenta de algo; despierto',
      definitionPt: 'que percebe algo; acordado',
      translationPt: 'consciente', english: 'conscious, aware', topics: ['health'],
      examples: [
        x('Soy ____ del riesgo.', 'consciente', 'Estou consciente do risco.'),
        x('El herido está ____.', 'consciente', 'O ferido está consciente.'),
        x('Los jóvenes son más ____ del problema.', 'conscientes', 'Os jovens são mais conscientes do problema.'),
      ],
    }),
    s('máximo', 'adjective', {
      definition: 'el más grande posible',
      definitionPt: 'o maior possível',
      translationPt: 'máximo', english: 'maximum', topics: ['descriptions'],
      antonym: ['mínimo', 'mínimo'],
      examples: [
        x('La profundidad ____ es de veinte metros.', 'máxima', 'A profundidade máxima é de vinte metros.'),
        x('El peso ____ son diez kilos.', 'máximo', 'O peso máximo são dez quilos.'),
        x('Bajamos a los niveles ____.', 'máximos', 'Descemos aos níveis máximos.'),
      ],
    }),
    s('mínimo', 'adjective', {
      definition: 'el más pequeño posible',
      definitionPt: 'o menor possível',
      translationPt: 'mínimo', english: 'minimum', topics: ['descriptions'],
      antonym: ['máximo', 'máximo'],
      examples: [
        x('La edad ____ son diez años.', 'mínima', 'A idade mínima são dez anos.'),
        x('No tengo la más ____ idea.', 'mínima', 'Não tenho a menor ideia.'),
        x('Es el salario ____.', 'mínimo', 'É o salário mínimo.'),
      ],
    }),
    s('adecuado', 'adjective', {
      definition: 'bueno para una situación',
      definitionPt: 'bom para uma situação',
      translationPt: 'adequado', english: 'suitable', topics: ['descriptions'],
      examples: [
        x('Usa el traje ____.', 'adecuado', 'Use a roupa adequada.', 'i'),
        x('No es la hora ____.', 'adecuada', 'Não é a hora adequada.'),
        x('Busco las palabras ____.', 'adecuadas', 'Procuro as palavras adequadas.'),
      ],
    }),
    s('extraordinario', 'adjective', {
      definition: 'muy especial, fuera de lo normal',
      definitionPt: 'muito especial, fora do normal',
      translationPt: 'extraordinário', english: 'extraordinary', topics: ['descriptions'],
      examples: [
        x('Vimos algo ____ allá abajo.', 'extraordinario', 'Vimos algo extraordinário lá embaixo.', 'pp'),
        x('Es una mujer ____.', 'extraordinaria', 'É uma mulher extraordinária.'),
        x('Tuvieron resultados ____.', 'extraordinarios', 'Tiveram resultados extraordinários.', 'pp'),
      ],
    }),
    s('cuidadoso', 'adjective', {
      definition: 'que hace las cosas con atención',
      definitionPt: 'que faz as coisas com atenção',
      translationPt: 'cuidadoso', english: 'careful', topics: ['people'],
      examples: [
        x('Es un buzo muy ____.', 'cuidadoso', 'É um mergulhador muito cuidadoso.'),
        x('Sé ____ con las cámaras.', 'cuidadosa', 'Seja cuidadosa com as câmeras.', 'i'),
        x('Los médicos son ____.', 'cuidadosos', 'Os médicos são cuidadosos.'),
      ],
    }),
    s('suficientemente', 'adverb', {
      definition: 'en la cantidad necesaria',
      definitionPt: 'na quantidade necessária',
      translationPt: 'suficientemente', english: 'enough, sufficiently', topics: ['descriptions'],
      synonyms: { bastante: 'bastante' },
      examples: [
        x('No es ____ profundo.', 'suficientemente', 'Não é suficientemente fundo.'),
        x('Habla ____ claro.', 'suficientemente', 'Fala suficientemente claro.'),
        x('¿Es ____ grande para dos?', 'suficientemente', 'É suficientemente grande para dois?'),
      ],
    }),
    s('suavemente', 'adverb', {
      definition: 'sin fuerza, con delicadeza',
      definitionPt: 'sem força, com delicadeza',
      translationPt: 'suavemente', english: 'gently, softly', topics: ['descriptions'],
      examples: [
        x('La corriente nos lleva ____.', 'suavemente', 'A corrente nos leva suavemente.'),
        x('Cierra la puerta ____.', 'suavemente', 'Feche a porta suavemente.', 'i'),
        x('Me habló ____ para calmarme.', 'suavemente', 'Falou suavemente comigo para me acalmar.', 'pp'),
      ],
    }),
  ],
  ...roatanTalk,
}
