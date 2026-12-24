import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { avilaTalk } from '../phrases/b2-avila.ts'

// City 77: Ávila. Walls, mystics and strong feelings.

const s = spanishSense('B2')

export const phase77: Phase = {
  id: 'es:b2:27',
  number: 77,
  cefr: 'B2',
  city: 'Ávila',
  region: 'Espanha',
  arrival: 'A muralha medieval mais inteira da Espanha abraça a cidade, e lá dentro nasceu Teresa, a santa que escrevia sobre a alma como quem conta fofoca. Hoje é dia de falar do que se sente. Coragem!',
  senses: [
    s('muralla', 'noun', {
      definition: 'pared alta y gruesa que protege una ciudad',
      definitionPt: 'parede alta e grossa que protege uma cidade',
      translationPt: 'muralha', english: 'city wall', gender: 'f', topics: ['places'],
      examples: [
        x('Paseamos por encima de la ____.', 'muralla', 'Passeamos em cima da muralha.', 'pp'),
        x('Las ____ se iluminan de noche.', 'murallas', 'As muralhas se iluminam à noite.'),
        x('La ____ tiene nueve puertas.', 'muralla', 'A muralha tem nove portões.'),
      ],
    }),
    s('guardián', 'noun', {
      definition: 'persona que cuida un lugar',
      definitionPt: 'pessoa que cuida de um lugar',
      translationPt: 'guardião', english: 'guardian, keeper', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ cerraba las puertas al anochecer.', 'guardián', 'O guardião fechava os portões ao anoitecer.', 'im'),
        x('Mi perro es el ____ de la casa.', 'guardián', 'Meu cachorro é o guardião da casa.'),
        x('Son los ____ del secreto.', 'guardianes', 'São os guardiões do segredo.'),
      ],
    }),
    s('místico', 'adjective', {
      definition: 'relacionado con la unión del alma con Dios',
      definitionPt: 'relacionado com a união da alma com Deus',
      translationPt: 'místico', english: 'mystical', topics: ['feelings', 'descriptions'],
      examples: [
        x('Escribió poemas ____.', 'místicos', 'Escreveu poemas místicos.', 'pp'),
        x('Tuvo una experiencia ____.', 'mística', 'Teve uma experiência mística.', 'pp'),
        x('El silencio aquí es casi ____.', 'místico', 'O silêncio aqui é quase místico.'),
      ],
    }),
    s('éxtasis', 'noun', {
      definition: 'estado de felicidad tan fuerte que uno olvida el mundo',
      definitionPt: 'estado de felicidade tão forte que a pessoa esquece o mundo',
      translationPt: 'êxtase', english: 'ecstasy', gender: 'm', topics: ['feelings'],
      examples: [
        x('La estatua muestra a la santa en ____.', 'éxtasis', 'A estátua mostra a santa em êxtase.'),
        x('Probó el postre y entró en ____.', 'éxtasis', 'Provou a sobremesa e entrou em êxtase.', 'pp'),
        x('Fue un momento de ____ total.', 'éxtasis', 'Foi um momento de êxtase total.', 'pp'),
      ],
    }),
    s('manuscrito', 'noun', {
      definition: 'texto escrito a mano',
      definitionPt: 'texto escrito à mão',
      translationPt: 'manuscrito', english: 'manuscript', gender: 'm', topics: ['communication'],
      examples: [
        x('El ____ tiene manchas de cera.', 'manuscrito', 'O manuscrito tem manchas de cera.'),
        x('Copiaban ____ durante años.', 'manuscritos', 'Copiavam manuscritos durante anos.', 'im'),
        x('Perdió el único ____ en un tren.', 'manuscrito', 'Perdeu o único manuscrito num trem.', 'pp'),
      ],
    }),
    s('confesión', 'noun', {
      definition: 'acción de contar algo que uno hizo o siente en secreto',
      definitionPt: 'ação de contar algo que a pessoa fez ou sente em segredo',
      translationPt: 'confissão', english: 'confession', gender: 'f', topics: ['communication', 'feelings'],
      examples: [
        x('Tengo que hacerte una ____.', 'confesión', 'Tenho que te fazer uma confissão.'),
        x('La ____ duró dos horas.', 'confesión', 'A confissão durou duas horas.', 'pp'),
        x('Firmó una ____ falsa.', 'confesión', 'Assinou uma confissão falsa.', 'pp'),
      ],
    }),
    s('honestidad', 'noun', {
      definition: 'cualidad de quien dice la verdad y no engaña',
      definitionPt: 'qualidade de quem diz a verdade e não engana',
      translationPt: 'honestidade', english: 'honesty', gender: 'f', topics: ['people'],
      synonyms: { sinceridad: 'sinceridade' },
      examples: [
        x('Agradezco tu ____.', 'honestidad', 'Agradeço a sua honestidade.'),
        x('La ____ a veces duele.', 'honestidad', 'A honestidade às vezes dói.'),
        x('Respondió con ____.', 'honestidad', 'Respondeu com honestidade.', 'pp'),
      ],
    }),
    s('vergonzoso', 'adjective', {
      definition: 'que da pena o rubor; también, tímido',
      definitionPt: 'que causa constrangimento; também, tímido',
      translationPt: 'vergonhoso; envergonhado', english: 'shameful; shy', topics: ['feelings', 'people'],
      examples: [
        x('Fue un espectáculo ____.', 'vergonzoso', 'Foi um espetáculo vergonhoso.', 'pp'),
        x('Mi hija es muy ____.', 'vergonzosa', 'Minha filha é muito envergonhada.'),
        x('Dijo cosas ____.', 'vergonzosas', 'Disse coisas vergonhosas.', 'pp'),
      ],
    }),
    s('inseguridad', 'noun', {
      definition: 'falta de confianza en uno mismo; también, peligro en un lugar',
      definitionPt: 'falta de confiança em si mesmo; também, perigo num lugar',
      translationPt: 'insegurança', english: 'insecurity', gender: 'f', topics: ['feelings'],
      antonym: ['seguridad', 'segurança'],
      examples: [
        x('Esconde su ____ con bromas.', 'inseguridad', 'Esconde a sua insegurança com piadas.'),
        x('Los vecinos hablan de la ____.', 'inseguridad', 'Os vizinhos falam da insegurança.'),
        x('Todos tenemos ____.', 'inseguridades', 'Todos temos inseguranças.'),
      ],
    }),
    s('autoestima', 'noun', {
      definition: 'valor que uno se da a sí mismo',
      definitionPt: 'valor que a pessoa dá a si mesma',
      translationPt: 'autoestima', english: 'self-esteem', gender: 'f', topics: ['feelings'],
      examples: [
        x('Bailar me subió la ____.', 'autoestima', 'Dançar levantou a minha autoestima.', 'pp'),
        x('Tiene la ____ por el suelo.', 'autoestima', 'Está com a autoestima no chão.'),
        x('La ____ se cuida cada día.', 'autoestima', 'A autoestima se cuida todo dia.'),
      ],
    }),
    s('ternura', 'noun', {
      definition: 'cariño suave que se siente por alguien pequeño o querido',
      definitionPt: 'carinho suave que se sente por alguém pequeno ou querido',
      translationPt: 'ternura', english: 'tenderness', gender: 'f', topics: ['feelings'],
      examples: [
        x('Miraba al bebé con ____.', 'ternura', 'Olhava para o bebê com ternura.', 'im'),
        x('Sus cartas están llenas de ____.', 'ternura', 'As cartas dele estão cheias de ternura.'),
        x('¡Qué ____ de foto!', 'ternura', 'Que fofura de foto!'),
      ],
    }),
    s('desprecio', 'noun', {
      definition: 'falta total de respeto o aprecio por alguien',
      definitionPt: 'falta total de respeito ou apreço por alguém',
      translationPt: 'desprezo', english: 'contempt', gender: 'm', topics: ['feelings'],
      antonym: ['aprecio', 'apreço'],
      examples: [
        x('Me miró con ____.', 'desprecio', 'Olhou para mim com desprezo.', 'pp'),
        x('Su ____ me dolió.', 'desprecio', 'O desprezo dele me doeu.', 'pp'),
        x('Trata el dinero con ____.', 'desprecio', 'Trata o dinheiro com desprezo.'),
      ],
    }),
    s('despreciar', 'verb', {
      definition: 'no dar ningún valor a alguien o algo; rechazar',
      definitionPt: 'não dar nenhum valor a alguém ou algo; recusar',
      translationPt: 'desprezar; recusar', english: 'to despise; to turn down', topics: ['feelings'],
      antonym: ['apreciar', 'apreciar'],
      examples: [
        x('____ la oferta sin leerla.', 'Despreció', 'Desprezou a oferta sem lê-la.', 'pp'),
        x('No ____ un consejo gratis.', 'desprecies', 'Não despreze um conselho de graça.', 'i'),
        x('Es feo ____ la comida.', 'despreciar', 'É feio recusar comida.'),
      ],
    }),
    s('rencor', 'noun', {
      definition: 'enfado que se guarda mucho tiempo por algo malo',
      definitionPt: 'raiva que se guarda muito tempo por algo ruim',
      translationPt: 'rancor', english: 'grudge', gender: 'm', topics: ['feelings'],
      examples: [
        x('No le guardo ____.', 'rencor', 'Não guardo rancor dele.'),
        x('El ____ pesa más que una maleta.', 'rencor', 'O rancor pesa mais que uma mala.'),
        x('Hablaba sin ____.', 'rencor', 'Falava sem rancor.', 'im'),
      ],
    }),
    s('resentimiento', 'noun', {
      definition: 'dolor y enfado por algo que alguien te hizo',
      definitionPt: 'dor e raiva por algo que alguém te fez',
      translationPt: 'ressentimento', english: 'resentment', gender: 'm', topics: ['feelings'],
      examples: [
        x('Hay ____ entre los hermanos.', 'resentimiento', 'Há ressentimento entre os irmãos.'),
        x('Escribió el libro sin ____.', 'resentimiento', 'Escreveu o livro sem ressentimento.', 'pp'),
        x('Los viejos ____ salen en Navidad.', 'resentimientos', 'Os velhos ressentimentos aparecem no Natal.'),
      ],
    }),
    s('envidia', 'noun', {
      definition: 'tristeza o rabia por lo que tiene otro',
      definitionPt: 'tristeza ou raiva pelo que o outro tem',
      translationPt: 'inveja', english: 'envy', gender: 'f', topics: ['feelings'],
      examples: [
        x('¡Qué ____ me dan tus vacaciones!', 'envidia', 'Que inveja das suas férias!'),
        x('La ____ no deja dormir.', 'envidia', 'A inveja não deixa dormir.'),
        x('Las ____ rompieron el grupo.', 'envidias', 'As invejas acabaram com o grupo.', 'pp'),
      ],
    }),
    s('envidiar', 'verb', {
      definition: 'querer lo que tiene otro',
      definitionPt: 'querer o que o outro tem',
      translationPt: 'invejar', english: 'to envy', topics: ['feelings'],
      examples: [
        x('____ a quien duerme bien.', 'Envidio', 'Invejo quem dorme bem.'),
        x('Todos ____ su pelo.', 'envidiaban', 'Todos invejavam o cabelo dela.', 'im'),
        x('No tienes nada que ____.', 'envidiar', 'Você não tem nada a invejar.', 'inf'),
      ],
    }),
    s('celos', 'noun', {
      definition: 'miedo a que alguien querido prefiera a otro',
      definitionPt: 'medo de que alguém querido prefira outro',
      translationPt: 'ciúme', english: 'jealousy', gender: 'm', topics: ['feelings'],
      examples: [
        x('El perro tiene ____ del bebé.', 'celos', 'O cachorro tem ciúme do bebê.'),
        x('Los ____ acabaron con la pareja.', 'celos', 'O ciúme acabou com o casal.', 'pp'),
        x('Me da ____ tu mejor amigo.', 'celos', 'Tenho ciúme do seu melhor amigo.'),
      ],
    }),
    s('vengarse', 'verb', {
      definition: 'hacer daño a quien te hizo daño antes',
      definitionPt: 'fazer mal a quem te fez mal antes',
      translationPt: 'vingar-se', english: 'to take revenge', topics: ['actions', 'feelings'],
      antonym: ['perdonar', 'perdoar'],
      examples: [
        x('Se ____ con una canción.', 'vengó', 'Vingou-se com uma canção.', 'pp'),
        x('Quería ____ y acabó riéndose.', 'vengarse', 'Queria se vingar e acabou rindo.', 'im'),
        x('La naturaleza se ____.', 'venga', 'A natureza se vinga.'),
      ],
    }),
    s('rabia', 'noun', {
      definition: 'enfado muy fuerte; también, enfermedad de los perros',
      definitionPt: 'raiva muito forte; também, doença dos cachorros',
      translationPt: 'raiva', english: 'rage; rabies', gender: 'f', topics: ['feelings', 'health'],
      examples: [
        x('Me da ____ llegar tarde.', 'rabia', 'Fico com raiva de chegar atrasado.'),
        x('Lloró de ____.', 'rabia', 'Chorou de raiva.', 'pp'),
        x('Vacunan a los perros contra la ____.', 'rabia', 'Vacinam os cachorros contra a raiva.'),
      ],
    }),
    s('furia', 'noun', {
      definition: 'enfado violento y sin control',
      definitionPt: 'raiva violenta e sem controle',
      translationPt: 'fúria', english: 'fury', gender: 'f', topics: ['feelings'],
      examples: [
        x('El mar golpea con ____.', 'furia', 'O mar bate com fúria.'),
        x('Su ____ duró un café.', 'furia', 'A fúria dela durou um café.', 'pp'),
        x('Gritó con ____ y luego pidió perdón.', 'furia', 'Gritou com fúria e depois pediu desculpas.', 'pp'),
      ],
    }),
    s('ira', 'noun', {
      definition: 'enfado enorme, uno de los siete pecados',
      definitionPt: 'raiva enorme, um dos sete pecados',
      translationPt: 'ira', english: 'wrath, anger', gender: 'f', topics: ['feelings'],
      examples: [
        x('La ____ es mala consejera.', 'ira', 'A ira é má conselheira.'),
        x('Contuvo su ____ respirando.', 'ira', 'Conteve a ira respirando.', 'pp'),
        x('El dios lanzó su ____ sobre el pueblo.', 'ira', 'O deus lançou a sua ira sobre o povo.', 'pp'),
      ],
    }),
    s('desesperación', 'noun', {
      definition: 'pérdida total de la esperanza',
      definitionPt: 'perda total da esperança',
      translationPt: 'desespero', english: 'despair', gender: 'f', topics: ['feelings'],
      antonym: ['esperanza', 'esperança'],
      examples: [
        x('Buscaba las llaves con ____.', 'desesperación', 'Procurava as chaves com desespero.', 'im'),
        x('La ____ la llevó a rezar.', 'desesperación', 'O desespero a levou a rezar.', 'pp'),
        x('En su ____, llamó a su ex.', 'desesperación', 'No desespero, ligou para o ex.', 'pp'),
      ],
    }),
    s('desesperado', 'adjective', {
      definition: 'sin ninguna esperanza o con muchísima necesidad',
      definitionPt: 'sem nenhuma esperança ou com muitíssima necessidade',
      translationPt: 'desesperado', english: 'desperate', topics: ['feelings'],
      examples: [
        x('Estoy ____ por un café.', 'desesperado', 'Estou desesperado por um café.'),
        x('Fue un intento ____.', 'desesperado', 'Foi uma tentativa desesperada.', 'pp'),
        x('Mandó mensajes ____.', 'desesperados', 'Mandou mensagens desesperadas.', 'pp'),
      ],
    }),
    s('decepción', 'noun', {
      definition: 'tristeza porque algo no fue como esperabas',
      definitionPt: 'tristeza porque algo não foi como você esperava',
      translationPt: 'decepção', english: 'disappointment', gender: 'f', topics: ['feelings'],
      examples: [
        x('El final fue una ____.', 'decepción', 'O final foi uma decepção.', 'pp'),
        x('Escondió su ____ detrás del menú.', 'decepción', 'Escondeu a decepção atrás do cardápio.', 'pp'),
        x('Aprendió de cada ____.', 'decepción', 'Aprendeu com cada decepção.', 'pp'),
      ],
    }),
    s('decepcionar', 'verb', {
      definition: 'no ser tan bueno como alguien esperaba',
      definitionPt: 'não ser tão bom quanto alguém esperava',
      translationPt: 'decepcionar', english: 'to disappoint', topics: ['feelings'],
      examples: [
        x('El hotel nos ____.', 'decepcionó', 'O hotel nos decepcionou.', 'pp'),
        x('No quiero ____ a mi madre.', 'decepcionar', 'Não quero decepcionar minha mãe.'),
        x('Nunca me ____.', 'decepcionas', 'Você nunca me decepciona.'),
      ],
    }),
    s('decepcionado', 'adjective', {
      definition: 'triste porque algo no fue como esperaba',
      definitionPt: 'triste porque algo não foi como esperava',
      translationPt: 'decepcionado', english: 'disappointed', topics: ['feelings'],
      antonym: ['satisfecho', 'satisfeito'],
      examples: [
        x('Estoy ____ contigo.', 'decepcionado', 'Estou decepcionado com você.'),
        x('Volvió ____ de la cita.', 'decepcionada', 'Voltou decepcionada do encontro.', 'pp'),
        x('Se fueron ____, pero juntos.', 'decepcionados', 'Foram embora decepcionados, mas juntos.', 'pp'),
      ],
    }),
    s('frustración', 'noun', {
      definition: 'enfado y tristeza por no lograr algo',
      definitionPt: 'raiva e tristeza por não conseguir algo',
      translationPt: 'frustração', english: 'frustration', gender: 'f', topics: ['feelings'],
      examples: [
        x('La ____ también enseña.', 'frustración', 'A frustração também ensina.'),
        x('Rompió el lápiz de ____.', 'frustración', 'Quebrou o lápis de frustração.', 'pp'),
        x('Paga sus ____ con el gato.', 'frustraciones', 'Desconta as frustrações no gato.'),
      ],
    }),
    s('frustrado', 'adjective', {
      definition: 'enfadado y triste por no lograr algo; también, que no salió bien',
      definitionPt: 'com raiva e triste por não conseguir algo; também, que não deu certo',
      translationPt: 'frustrado', english: 'frustrated; failed', topics: ['feelings'],
      examples: [
        x('Soy un músico ____.', 'frustrado', 'Sou um músico frustrado.'),
        x('Fue un robo ____.', 'frustrado', 'Foi um roubo frustrado.', 'pp'),
        x('Me siento ____ en este puesto.', 'frustrada', 'Eu me sinto frustrada neste cargo.'),
      ],
    }),
    s('alivio', 'noun', {
      definition: 'sensación agradable cuando pasa algo malo o un dolor',
      definitionPt: 'sensação agradável quando passa algo ruim ou uma dor',
      translationPt: 'alívio', english: 'relief', gender: 'm', topics: ['feelings', 'health'],
      examples: [
        x('¡Qué ____ quitarme los zapatos!', 'alivio', 'Que alívio tirar os sapatos!'),
        x('Suspiró de ____.', 'alivio', 'Suspirou de alívio.', 'pp'),
        x('La crema da un ____ rápido.', 'alivio', 'A pomada dá um alívio rápido.'),
      ],
    }),
    s('aliviado', 'adjective', {
      definition: 'tranquilo porque ya pasó un problema o dolor',
      definitionPt: 'tranquilo porque já passou um problema ou dor',
      translationPt: 'aliviado', english: 'relieved', topics: ['feelings'],
      antonym: ['preocupado', 'preocupado'],
      examples: [
        x('Me siento ____ al saberlo.', 'aliviado', 'Eu me sinto aliviado ao saber disso.'),
        x('Salió ____ del dentista.', 'aliviada', 'Saiu aliviada do dentista.', 'pp'),
        x('Se abrazaron, ____.', 'aliviados', 'Abraçaram-se, aliviados.', 'pp'),
      ],
    }),
    s('emotivo', 'adjective', {
      definition: 'que hace sentir mucho; que siente fácilmente',
      definitionPt: 'que faz sentir muito; que sente facilmente',
      translationPt: 'emotivo, comovente', english: 'emotional, moving', topics: ['feelings', 'people'],
      examples: [
        x('La despedida fue muy ____.', 'emotiva', 'A despedida foi muito emotiva.', 'pp'),
        x('Mi padre es ____ con el vino.', 'emotivo', 'Meu pai fica emotivo com vinho.'),
        x('Leyeron mensajes ____.', 'emotivos', 'Leram mensagens emotivas.', 'pp'),
      ],
    }),
    s('sensibilidad', 'noun', {
      definition: 'capacidad de sentir o de notar cosas delicadas',
      definitionPt: 'capacidade de sentir ou de notar coisas delicadas',
      translationPt: 'sensibilidade', english: 'sensitivity', gender: 'f', topics: ['feelings', 'health'],
      examples: [
        x('Pinta con gran ____.', 'sensibilidad', 'Pinta com grande sensibilidade.'),
        x('Perdí ____ en un dedo.', 'sensibilidad', 'Perdi a sensibilidade em um dedo.', 'pp'),
        x('Es un tema que pide ____.', 'sensibilidad', 'É um tema que pede sensibilidade.'),
      ],
    }),
    s('conmover', 'verb', {
      definition: 'causar una emoción fuerte',
      definitionPt: 'causar uma emoção forte',
      translationPt: 'comover', english: 'to move, to touch', topics: ['feelings'],
      synonyms: { emocionar: 'emocionar' },
      examples: [
        x('Su voz me ____.', 'conmueve', 'A voz dela me comove.'),
        x('La carta ____ a todo el convento.', 'conmovió', 'A carta comoveu o convento inteiro.', 'pp'),
        x('Nada logra ____ al juez.', 'conmover', 'Nada consegue comover o juiz.', 'inf'),
      ],
    }),
    s('enojo', 'noun', {
      definition: 'sentimiento de quien está molesto con alguien',
      definitionPt: 'sentimento de quem está irritado com alguém',
      translationPt: 'raiva, irritação', english: 'anger', gender: 'm', topics: ['feelings'],
      synonyms: { enfado: 'irritação' },
      examples: [
        x('Se le pasó el ____ con un beso.', 'enojo', 'A raiva dele passou com um beijo.', 'pp'),
        x('Su ____ tiene motivo.', 'enojo', 'A irritação dela tem motivo.'),
        x('Habló con ____, pero sin gritar.', 'enojo', 'Falou com raiva, mas sem gritar.', 'pp'),
      ],
      note: 'Na Espanha é mais comum enfado.',
    }),
    s('lamento', 'noun', {
      definition: 'sonido o palabra de pena o dolor',
      definitionPt: 'som ou palavra de pena ou dor',
      translationPt: 'lamento', english: 'lament, wail', gender: 'm', topics: ['feelings', 'music'],
      examples: [
        x('Se oía un ____ en el pasillo.', 'lamento', 'Ouvia-se um lamento no corredor.', 'im'),
        x('El cante es un ____ antiguo.', 'lamento', 'O canto flamenco é um lamento antigo.'),
        x('Basta de ____, a trabajar.', 'lamentos', 'Chega de lamentos, ao trabalho.'),
      ],
    }),
    s('desahogarse', 'verb', {
      definition: 'contar lo que uno siente para estar mejor',
      definitionPt: 'contar o que se sente para ficar melhor',
      translationPt: 'desabafar', english: 'to vent, to get it off your chest', topics: ['feelings', 'communication'],
      examples: [
        x('Se ____ con el taxista.', 'desahogó', 'Desabafou com o taxista.', 'pp'),
        x('Necesitaba ____ y llamó.', 'desahogarse', 'Precisava desabafar e ligou.', 'im'),
        x('Me ____ escribiendo.', 'desahogo', 'Desabafo escrevendo.'),
      ],
    }),
    s('consentir', 'verb', {
      definition: 'permitir algo; también, dar demasiados caprichos',
      definitionPt: 'permitir algo; também, fazer vontades demais',
      translationPt: 'consentir; mimar', english: 'to allow; to spoil', topics: ['actions', 'people'],
      antonym: ['prohibir', 'proibir'],
      examples: [
        x('No ____ que me grites.', 'consiento', 'Não admito que você grite comigo.'),
        x('Los abuelos ____ a los nietos.', 'consienten', 'Os avós mimam os netos.'),
        x('Quien calla, parece ____.', 'consentir', 'Quem cala parece consentir.', 'inf'),
      ],
    }),
    s('llanto', 'noun', {
      definition: 'acción de derramar lágrimas',
      definitionPt: 'ação de derramar lágrimas',
      translationPt: 'choro, pranto', english: 'crying', gender: 'm', topics: ['feelings'],
      antonym: ['risa', 'riso'],
      examples: [
        x('El ____ del bebé despertó al edificio.', 'llanto', 'O choro do bebê acordou o prédio.', 'pp'),
        x('Rompió en ____ al vernos.', 'llanto', 'Caiu no choro ao nos ver.', 'pp'),
        x('Entre risas y ____, pasó la noche.', 'llantos', 'Entre risos e choros, passou a noite.', 'pp'),
      ],
    }),
    s('dolido', 'adjective', {
      definition: 'triste por algo que alguien hizo o dijo',
      definitionPt: 'triste por algo que alguém fez ou disse',
      translationPt: 'magoado', english: 'hurt', topics: ['feelings'],
      examples: [
        x('Está ____ por tu silencio.', 'dolida', 'Está magoada com o seu silêncio.'),
        x('Se fue ____ y sin despedirse.', 'dolido', 'Foi embora magoado e sem se despedir.', 'pp'),
        x('Nos sentimos ____, no enfadados.', 'dolidos', 'Nós nos sentimos magoados, não irritados.'),
      ],
    }),
    s('madurez', 'noun', {
      definition: 'cualidad de quien actúa como adulto; también, punto justo de una fruta',
      definitionPt: 'qualidade de quem age como adulto; também, ponto certo de uma fruta',
      translationPt: 'maturidade', english: 'maturity', gender: 'f', topics: ['people', 'time'],
      antonym: ['inmadurez', 'imaturidade'],
      examples: [
        x('Pedir perdón es ____.', 'madurez', 'Pedir perdão é maturidade.'),
        x('Llegó a la ____ sin dejar de jugar.', 'madurez', 'Chegou à maturidade sem parar de brincar.', 'pp'),
        x('Respondió con mucha ____.', 'madurez', 'Respondeu com muita maturidade.', 'pp'),
      ],
    }),
    s('desconfianza', 'noun', {
      definition: 'falta de fe en alguien',
      definitionPt: 'falta de fé em alguém',
      translationPt: 'desconfiança', english: 'distrust', gender: 'f', topics: ['feelings'],
      antonym: ['confianza', 'confiança'],
      examples: [
        x('Miraba el pescado con ____.', 'desconfianza', 'Olhava para o peixe com desconfiança.', 'im'),
        x('La ____ mata la amistad.', 'desconfianza', 'A desconfiança mata a amizade.'),
        x('Causa ____ tanto descuento.', 'desconfianza', 'Tanto desconto causa desconfiança.'),
      ],
    }),
    s('desconfiar', 'verb', {
      definition: 'no fiarse de alguien o algo',
      definitionPt: 'não acreditar em alguém ou algo',
      translationPt: 'desconfiar', english: 'to distrust', topics: ['feelings'],
      antonym: ['confiar', 'confiar'],
      examples: [
        x('____ de quien no ríe.', 'Desconfío', 'Desconfio de quem não ri.'),
        x('____ hasta de su sombra.', 'Desconfiaba', 'Desconfiava até da própria sombra.', 'im'),
        x('Hay que ____ de lo gratis.', 'desconfiar', 'É preciso desconfiar do que é grátis.', 'inf'),
      ],
    }),
    s('detestar', 'verb', {
      definition: 'sentir un rechazo muy fuerte por algo',
      definitionPt: 'sentir uma repulsa muito forte por algo',
      translationPt: 'detestar', english: 'to detest', topics: ['feelings'],
      synonyms: { odiar: 'odiar' }, antonym: ['adorar', 'adorar'],
      examples: [
        x('____ las colas.', 'Detesto', 'Detesto filas.'),
        x('Mi abuela ____ el ajo.', 'detestaba', 'Minha avó detestava alho.', 'im'),
        x('Llegó a ____ su propio éxito.', 'detestar', 'Chegou a detestar o próprio sucesso.', 'inf'),
      ],
    }),
    s('rabioso', 'adjective', {
      definition: 'muy enfadado; también, con la enfermedad de los perros',
      definitionPt: 'com muita raiva; também, com a doença dos cachorros',
      translationPt: 'furioso; raivoso', english: 'furious; rabid', topics: ['feelings', 'health'],
      synonyms: { furioso: 'furioso' },
      examples: [
        x('Se puso ____ al perder.', 'rabioso', 'Ficou furioso ao perder.', 'pp'),
        x('Un perro ____ asustó al pueblo.', 'rabioso', 'Um cachorro raivoso assustou a cidadezinha.', 'pp'),
        x('Lanzó una mirada ____.', 'rabiosa', 'Lançou um olhar furioso.', 'pp'),
      ],
    }),
    s('añorar', 'verb', {
      definition: 'recordar con pena algo o a alguien que ya no está cerca',
      definitionPt: 'lembrar com pena de algo ou alguém que já não está perto',
      translationPt: 'sentir saudade de', english: 'to long for, to miss', topics: ['feelings'],
      synonyms: { 'echar de menos': 'sentir falta de' },
      examples: [
        x('____ la lluvia de mi pueblo.', 'Añoro', 'Sinto saudade da chuva da minha cidade.'),
        x('____ a su hermana.', 'Añoraba', 'Sentia saudade da irmã.', 'im'),
        x('Es normal ____ la infancia.', 'añorar', 'É normal ter saudade da infância.'),
      ],
    }),
    s('resentido', 'adjective', {
      definition: 'que guarda enfado por algo que le hicieron',
      definitionPt: 'que guarda raiva por algo que lhe fizeram',
      translationPt: 'ressentido', english: 'resentful', topics: ['feelings'],
      examples: [
        x('Sigue ____ por aquella broma.', 'resentido', 'Continua ressentido por aquela piada.'),
        x('Habla como una mujer ____.', 'resentida', 'Fala como uma mulher ressentida.'),
        x('Quedaron ____ y sin herencia.', 'resentidos', 'Ficaram ressentidos e sem herança.', 'pp'),
      ],
    }),
    s('euforia', 'noun', {
      definition: 'alegría enorme y sin control',
      definitionPt: 'alegria enorme e sem controle',
      translationPt: 'euforia', english: 'euphoria', gender: 'f', topics: ['feelings'],
      antonym: ['tristeza', 'tristeza'],
      examples: [
        x('La ____ llenó la plaza.', 'euforia', 'A euforia encheu a praça.', 'pp'),
        x('Tras la ____, llegó la cuenta.', 'euforia', 'Depois da euforia, chegou a conta.', 'pp'),
        x('Gritó de ____.', 'euforia', 'Gritou de euforia.', 'pp'),
      ],
    }),
    s('resignarse', 'verb', {
      definition: 'aceptar algo malo que no se puede cambiar',
      definitionPt: 'aceitar algo ruim que não se pode mudar',
      translationPt: 'conformar-se, resignar-se', english: 'to resign oneself', topics: ['feelings'],
      antonym: ['rebelarse', 'rebelar-se'],
      examples: [
        x('Se ____ a cenar solo.', 'resignó', 'Conformou-se em jantar sozinho.', 'pp'),
        x('No hay que ____ nunca.', 'resignarse', 'Não se deve nunca se conformar.'),
        x('La santa no se ____.', 'resignaba', 'A santa não se conformava.', 'im'),
      ],
    }),
    s('impaciencia', 'noun', {
      definition: 'incapacidad de esperar con calma',
      definitionPt: 'incapacidade de esperar com calma',
      translationPt: 'impaciência', english: 'impatience', gender: 'f', topics: ['feelings'],
      antonym: ['paciencia', 'paciência'],
      examples: [
        x('Miraba el reloj con ____.', 'impaciencia', 'Olhava para o relógio com impaciência.', 'im'),
        x('Su ____ quemó el arroz.', 'impaciencia', 'A impaciência dele queimou o arroz.', 'pp'),
        x('Los niños esperan con ____.', 'impaciencia', 'As crianças esperam com impaciência.'),
      ],
    }),
  ],
  ...avilaTalk,
}
