import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { ometepeTalk } from '../phrases/b1-ometepe.ts'

// City 37: Ometepe. Two volcanoes in one lake: weather, energy, natural forces and caring for the
// planet.

const s = spanishSense('B1')

export const phase37: Phase = {
  id: 'es:b1:13',
  number: 37,
  cefr: 'B1',
  city: 'Ilha de Ometepe',
  region: 'Nicarágua',
  arrival: 'A balsa cruza o lago e dois vulcões crescem na sua frente, ligados por uma tira de terra. Um deles ainda solta fumaça. Aqui o tempo muda sem avisar, e se conversa sobre chuva, energia e o cuidado com o planeta.',
  senses: [
    s('erupción', 'noun', {
      definition: 'momento en que un volcán echa fuego',
      definitionPt: 'momento em que um vulcão solta fogo',
      translationPt: 'erupção', english: 'eruption', gender: 'f', topics: ['nature'],
      examples: [
        x('La última ____ cubrió el pueblo.', 'erupción', 'A última erupção cobriu o povoado.', 'pp'),
        x('El volcán tuvo varias ____.', 'erupciones', 'O vulcão teve várias erupções.', 'pp'),
        x('Hay peligro de ____.', 'erupción', 'Há perigo de erupção.'),
      ],
    }),
    s('lava', 'noun', {
      definition: 'roca líquida que sale de un volcán',
      definitionPt: 'rocha líquida que sai de um vulcão',
      translationPt: 'lava', english: 'lava', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ bajó hasta el lago.', 'lava', 'A lava desceu até o lago.', 'pp'),
        x('Caminamos sobre ____ negra y fría.', 'lava', 'Caminhamos sobre lava preta e fria.'),
        x('La ____ brilla en la noche.', 'lava', 'A lava brilha na noite.'),
      ],
    }),
    s('ceniza', 'noun', {
      definition: 'polvo gris que deja el fuego',
      definitionPt: 'pó cinza que o fogo deixa',
      translationPt: 'cinza', english: 'ash', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ cae como nieve.', 'ceniza', 'A cinza cai como neve.'),
        x('Barremos las ____ del techo.', 'cenizas', 'Varremos as cinzas do telhado.'),
        x('La tierra con ____ da buen café.', 'ceniza', 'A terra com cinza dá bom café.'),
      ],
    }),
    s('temblor', 'noun', {
      definition: 'movimiento corto de la tierra o del cuerpo',
      definitionPt: 'movimento curto da terra ou do corpo',
      translationPt: 'tremor', english: 'tremor', gender: 'm', topics: ['nature', 'health'],
      examples: [
        x('Hubo un ____ a las cinco.', 'temblor', 'Houve um tremor às cinco.', 'pp'),
        x('Los ____ no asustan a mi abuela.', 'temblores', 'Os tremores não assustam a minha avó.'),
        x('Tiene un ____ en las manos.', 'temblor', 'Tem um tremor nas mãos.'),
      ],
    }),
    s('huracán', 'noun', {
      definition: 'tormenta enorme con vientos muy fuertes',
      definitionPt: 'tempestade enorme com ventos muito fortes',
      translationPt: 'furacão', english: 'hurricane', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ llega el jueves.', 'huracán', 'O furacão chega na quinta.'),
        x('Los ____ tienen nombre de persona.', 'huracanes', 'Os furacões têm nome de pessoa.'),
        x('El ____ se llevó el techo.', 'huracán', 'O furacão levou o telhado.', 'pp'),
      ],
    }),
    s('inundación', 'noun', {
      definition: 'agua que cubre las calles y las casas',
      definitionPt: 'água que cobre as ruas e as casas',
      translationPt: 'enchente, inundação', english: 'flood', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ llegó a la cocina.', 'inundación', 'A enchente chegou à cozinha.', 'pp'),
        x('Las ____ cortaron el camino.', 'inundaciones', 'As enchentes fecharam a estrada.', 'pp'),
        x('Perdieron la cosecha por la ____.', 'inundación', 'Perderam a colheita por causa da enchente.', 'pp'),
      ],
    }),
    s('reacción', 'noun', {
      definition: 'lo que alguien hace o siente después de algo',
      definitionPt: 'o que alguém faz ou sente depois de algo',
      translationPt: 'reação', english: 'reaction', gender: 'f', topics: ['feelings'],
      examples: [
        x('Su ____ me sorprendió.', 'reacción', 'A reação dele me surpreendeu.', 'pp'),
        x('Es una ____ normal.', 'reacción', 'É uma reação normal.'),
        x('El mapa causó ____ diferentes.', 'reacciones', 'O mapa causou reações diferentes.', 'pp'),
      ],
    }),
    s('trueno', 'noun', {
      definition: 'ruido fuerte en el cielo durante una tormenta',
      definitionPt: 'barulho forte no céu durante uma tempestade',
      translationPt: 'trovão', english: 'thunder', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ despertó al bebé.', 'trueno', 'O trovão acordou o bebê.', 'pp'),
        x('Mi perro se esconde de los ____.', 'truenos', 'Meu cachorro se esconde dos trovões.'),
        x('Después de la luz viene el ____.', 'trueno', 'Depois da luz vem o trovão.'),
      ],
    }),
    s('rayo', 'noun', {
      definition: 'luz con electricidad que cae del cielo en una tormenta',
      definitionPt: 'luz com eletricidade que cai do céu em uma tempestade',
      translationPt: 'raio', english: 'lightning bolt, ray', gender: 'm', topics: ['nature'],
      examples: [
        x('Un ____ cayó en el volcán.', 'rayo', 'Um raio caiu no vulcão.', 'pp'),
        x('Los ____ del sol entran por la ventana.', 'rayos', 'Os raios de sol entram pela janela.'),
        x('Salió como un ____.', 'rayo', 'Saiu como um raio.', 'pp'),
      ],
      note: 'A luz do raio, o relâmpago, é relámpago.',
    }),
    s('clima', 'noun', {
      definition: 'tiempo que hace normalmente en un lugar',
      definitionPt: 'tempo que normalmente faz em um lugar',
      translationPt: 'clima', english: 'climate', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ de la isla es húmedo.', 'clima', 'O clima da ilha é úmido.'),
        x('El cambio del ____ nos preocupa.', 'clima', 'A mudança do clima nos preocupa.'),
        x('Hay dos ____: seco y lluvioso.', 'climas', 'Há dois climas: seco e chuvoso.'),
      ],
    }),
    s('atmósfera', 'noun', {
      definition: 'aire que rodea la Tierra; también, ambiente de un lugar',
      definitionPt: 'ar que cerca a Terra; também, clima de um lugar',
      translationPt: 'atmosfera', english: 'atmosphere', gender: 'f', topics: ['nature'],
      examples: [
        x('El humo sube a la ____.', 'atmósfera', 'A fumaça sobe para a atmosfera.'),
        x('Me gusta la ____ del bar.', 'atmósfera', 'Gosto da atmosfera do bar.'),
        x('La Luna no tiene ____.', 'atmósfera', 'A Lua não tem atmosfera.'),
      ],
    }),
    s('contaminación', 'noun', {
      definition: 'suciedad en el aire, el agua o la tierra',
      definitionPt: 'sujeira no ar, na água ou na terra',
      translationPt: 'poluição', english: 'pollution', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ mata a los peces.', 'contaminación', 'A poluição mata os peixes.'),
        x('Aquí no hay ____ de ruido.', 'contaminación', 'Aqui não há poluição sonora.'),
        x('Miden la ____ del lago.', 'contaminación', 'Medem a poluição do lago.'),
      ],
    }),
    s('combustible', 'noun', {
      definition: 'lo que se quema para dar energía',
      definitionPt: 'o que se queima para dar energia',
      translationPt: 'combustível', english: 'fuel', gender: 'm', topics: ['transport', 'nature'],
      examples: [
        x('El bote se quedó sin ____.', 'combustible', 'O barco ficou sem combustível.', 'pp'),
        x('Los ____ subieron de precio.', 'combustibles', 'Os combustíveis subiram de preço.', 'pp'),
        x('Llena el tanque de ____.', 'combustible', 'Encha o tanque de combustível.', 'i'),
      ],
    }),
    s('petróleo', 'noun', {
      definition: 'líquido negro que sale de la tierra y se usa para hacer gasolina',
      definitionPt: 'líquido preto que sai da terra e se usa para fazer gasolina',
      translationPt: 'petróleo', english: 'oil, petroleum', gender: 'm', topics: ['nature', 'money'],
      examples: [
        x('El ____ mueve el mundo.', 'petróleo', 'O petróleo move o mundo.'),
        x('Encontraron ____ en el mar.', 'petróleo', 'Encontraram petróleo no mar.', 'pp'),
        x('Sube el ____, sube todo.', 'petróleo', 'Sobe o petróleo, sobe tudo.'),
      ],
    }),
    s('gasolina', 'noun', {
      definition: 'líquido para los motores de los coches',
      definitionPt: 'líquido para os motores dos carros',
      translationPt: 'gasolina', english: 'gasoline', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ está carísima.', 'gasolina', 'A gasolina está caríssima.'),
        x('¿Hay ____ para llegar?', 'gasolina', 'Tem gasolina para chegar?'),
        x('Este auto gasta poca ____.', 'gasolina', 'Este carro gasta pouca gasolina.'),
      ],
      note: 'Posto de gasolina = gasolinera; na Argentina, nafta e estación de servicio.',
    }),
    s('carbón', 'noun', {
      definition: 'material negro que se quema, para asar por ejemplo',
      definitionPt: 'material preto que se queima, para assar por exemplo',
      translationPt: 'carvão', english: 'coal, charcoal', gender: 'm', topics: ['nature', 'food'],
      examples: [
        x('Asan el pescado con ____.', 'carbón', 'Assam o peixe com carvão.'),
        x('El dibujo está hecho con ____.', 'carbón', 'O desenho é feito com carvão.'),
        x('Los trenes usaban ____.', 'carbón', 'Os trens usavam carvão.', 'im'),
      ],
    }),
    s('electricidad', 'noun', {
      definition: 'energía que da luz y mueve los aparatos',
      definitionPt: 'energia que dá luz e move os aparelhos',
      translationPt: 'eletricidade', english: 'electricity', gender: 'f', topics: ['home', 'nature'],
      examples: [
        x('Mi pueblo tuvo ____ en 1980.', 'electricidad', 'Minha cidade teve eletricidade em 1980.', 'pp'),
        x('Cortaron la ____ por la tormenta.', 'electricidad', 'Cortaram a eletricidade por causa da tempestade.', 'pp'),
        x('El viento produce ____.', 'electricidad', 'O vento produz eletricidade.'),
      ],
    }),
    s('recurso', 'noun', {
      definition: 'algo que sirve para conseguir lo que necesitamos',
      definitionPt: 'algo que serve para conseguir o que precisamos',
      translationPt: 'recurso', english: 'resource', gender: 'm', topics: ['nature', 'money'],
      examples: [
        x('El agua es un ____ limitado.', 'recurso', 'A água é um recurso limitado.'),
        x('La escuela tiene pocos ____.', 'recursos', 'A escola tem poucos recursos.'),
        x('Es nuestro último ____.', 'recurso', 'É o nosso último recurso.'),
      ],
    }),
    s('ambiente', 'noun', {
      definition: 'lo que rodea a los seres vivos; también, sensación que da un lugar',
      definitionPt: 'o que cerca os seres vivos; também, sensação que um lugar dá',
      translationPt: 'ambiente, clima', english: 'environment; atmosphere', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x('Cuidemos el medio ____.', 'ambiente', 'Vamos cuidar do meio ambiente.'),
        x('Hay buen ____ en el trabajo.', 'ambiente', 'Tem um clima bom no trabalho.'),
        x('Me muevo en varios ____.', 'ambientes', 'Circulo em vários ambientes.'),
      ],
    }),
    s('desastre', 'noun', {
      definition: 'algo muy malo que causa mucho daño',
      definitionPt: 'algo muito ruim que causa muito dano',
      translationPt: 'desastre', english: 'disaster', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ unió a los vecinos.', 'desastre', 'O desastre uniu os vizinhos.', 'pp'),
        x('Mi primera sopa fue un ____.', 'desastre', 'Minha primeira sopa foi um desastre.', 'pp'),
        x('Los ____ naturales no avisan.', 'desastres', 'Os desastres naturais não avisam.'),
      ],
    }),
    s('emergencia', 'noun', {
      definition: 'situación grave que hay que resolver ya',
      definitionPt: 'situação grave que é preciso resolver já',
      translationPt: 'emergência', english: 'emergency', gender: 'f', topics: ['health'],
      examples: [
        x('Llame solo en una ____.', 'emergencia', 'Ligue só em uma emergência.', 'i'),
        x('Practican las ____ en la escuela.', 'emergencias', 'Treinam as emergências na escola.'),
        x('¿Dónde está la salida de ____?', 'emergencia', 'Onde fica a saída de emergência?'),
      ],
    }),
    s('alarma', 'noun', {
      definition: 'sonido que avisa de un peligro o de la hora',
      definitionPt: 'som que avisa de um perigo ou da hora',
      translationPt: 'alarme', english: 'alarm', gender: 'f', topics: ['time'],
      examples: [
        x('Sonó la ____ del volcán.', 'alarma', 'O alarme do vulcão tocou.', 'pp'),
        x('Pongo dos ____ para despertarme.', 'alarmas', 'Coloco dois alarmes para acordar.'),
        x('La ____ era falsa.', 'alarma', 'O alarme era falso.', 'im'),
      ],
    }),
    s('advertencia', 'noun', {
      definition: 'aviso sobre un peligro',
      definitionPt: 'aviso sobre um perigo',
      translationPt: 'advertência, aviso', english: 'warning', gender: 'f', topics: ['communication'],
      examples: [
        x('No escuchó mi ____.', 'advertencia', 'Não ouviu a minha advertência.', 'pp'),
        x('El cartel tiene una ____.', 'advertencia', 'A placa tem uma advertência.'),
        x('Después de tres ____, te vas.', 'advertencias', 'Depois de três advertências, você vai embora.'),
      ],
    }),
    s('otoño', 'noun', {
      definition: 'estación entre el verano y el invierno',
      definitionPt: 'estação entre o verão e o inverno',
      translationPt: 'outono', english: 'autumn, fall', gender: 'm', topics: ['time', 'nature'],
      examples: [
        x('En ____ caen las hojas.', 'otoño', 'No outono caem as folhas.'),
        x('Aquí no existe el ____.', 'otoño', 'Aqui não existe outono.'),
        x('Pasó tres ____ en Madrid.', 'otoños', 'Passou três outonos em Madri.', 'pp'),
      ],
    }),
    s('primavera', 'noun', {
      definition: 'estación de las flores',
      definitionPt: 'estação das flores',
      translationPt: 'primavera', english: 'spring', gender: 'f', topics: ['time', 'nature'],
      examples: [
        x('La ____ llega en marzo a España.', 'primavera', 'A primavera chega em março na Espanha.'),
        x('Es una noche de ____.', 'primavera', 'É uma noite de primavera.'),
        x('Mi abuela cumple noventa ____.', 'primaveras', 'Minha avó faz noventa primaveras.'),
      ],
    }),
    s('daño', 'noun', {
      definition: 'lo malo que queda después de un golpe o un accidente',
      definitionPt: 'o mal que fica depois de uma pancada ou um acidente',
      translationPt: 'dano, estrago', english: 'damage, harm', gender: 'm', topics: ['health', 'descriptions'],
      examples: [
        x('El viento causó mucho ____.', 'daño', 'O vento causou muito estrago.', 'pp'),
        x('¿Te hiciste ____?', 'daño', 'Você se machucou?', 'pp'),
        x('Pagaron los ____ del auto.', 'daños', 'Pagaram os danos do carro.', 'pp'),
      ],
      note: 'Hacer daño = machucar ou fazer mal; hacerse daño = se machucar.',
    }),
    s('consumo', 'noun', {
      definition: 'cantidad que se usa o se compra de algo',
      definitionPt: 'quantidade que se usa ou se compra de algo',
      translationPt: 'consumo', english: 'consumption', gender: 'm', topics: ['money'],
      examples: [
        x('Bajamos el ____ de agua.', 'consumo', 'Reduzimos o consumo de água.'),
        x('El ____ de luz sube en verano.', 'consumo', 'O consumo de luz sobe no verão.'),
        x('Vivimos en una sociedad de ____.', 'consumo', 'Vivemos em uma sociedade de consumo.'),
      ],
    }),
    s('incendio', 'noun', {
      definition: 'fuego grande que quema casas o bosques',
      definitionPt: 'fogo grande que queima casas ou florestas',
      translationPt: 'incêndio', english: 'fire', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ empezó en la cocina.', 'incendio', 'O incêndio começou na cozinha.', 'pp'),
        x('Los ____ destruyen el bosque.', 'incendios', 'Os incêndios destroem a floresta.'),
        x('Apagaron el ____ entre todos.', 'incendio', 'Apagaram o incêndio todos juntos.', 'pp'),
      ],
    }),
    s('explosión', 'noun', {
      definition: 'ruido y fuego que salen de golpe, como de una bomba',
      definitionPt: 'barulho e fogo que saem de repente, como de uma bomba',
      translationPt: 'explosão', english: 'explosion', gender: 'f', topics: ['nature'],
      examples: [
        x('Se oyó una ____ en la montaña.', 'explosión', 'Ouviu-se uma explosão na montanha.', 'pp'),
        x('Las ____ duraron tres días.', 'explosiones', 'As explosões duraram três dias.', 'pp'),
        x('La comida es una ____ de sabor.', 'explosión', 'A comida é uma explosão de sabor.'),
      ],
    }),
    s('contaminar', 'verb', {
      definition: 'ensuciar el aire, el agua o la tierra',
      definitionPt: 'sujar o ar, a água ou a terra',
      translationPt: 'poluir, contaminar', english: 'to pollute', topics: ['nature'],
      examples: [
        x('El plástico ____ el lago.', 'contamina', 'O plástico polui o lago.'),
        x('Los barcos viejos ____ mucho.', 'contaminan', 'Os barcos velhos poluem muito.'),
        x('La fábrica ____ el río.', 'contaminó', 'A fábrica poluiu o rio.', 'pp'),
      ],
    }),
    s('generar', 'verb', {
      definition: 'producir algo',
      definitionPt: 'produzir algo',
      translationPt: 'gerar', english: 'to generate', topics: ['nature', 'work'],
      synonyms: { producir: 'produzir' },
      examples: [
        x('El sol ____ energía limpia.', 'genera', 'O sol gera energia limpa.'),
        x('El turismo ____ trabajo.', 'generó', 'O turismo gerou trabalho.', 'pp'),
        x('Estas reglas ____ dudas.', 'generan', 'Estas regras geram dúvidas.'),
      ],
    }),
    s('estallar', 'verb', {
      definition: 'romperse de golpe con mucho ruido',
      definitionPt: 'romper-se de repente com muito barulho',
      translationPt: 'estourar, explodir', english: 'to burst, to explode', topics: ['actions'],
      examples: [
        x('____ una rueda en el camino.', 'Estalló', 'Um pneu estourou na estrada.', 'pp'),
        x('Los niños ____ globos.', 'estallan', 'As crianças estouram balões.'),
        x('Va a ____ una tormenta.', 'estallar', 'Vai estourar uma tempestade.', 'inf'),
      ],
    }),
    s('explotar', 'verb', {
      definition: 'romperse con fuego y ruido; también, sacar provecho de algo o alguien',
      definitionPt: 'romper-se com fogo e barulho; também, tirar proveito de algo ou alguém',
      translationPt: 'explodir; explorar (alguém)', english: 'to explode; to exploit', topics: ['actions', 'work'],
      examples: [
        x('El motor ____ en la carretera.', 'explotó', 'O motor explodiu na estrada.', 'pp'),
        x('Esa empresa ____ a sus trabajadores.', 'explota', 'Essa empresa explora os seus trabalhadores.'),
        x('Un día voy a ____ de rabia.', 'explotar', 'Um dia vou explodir de raiva.', 'inf'),
      ],
      note: 'Explorar um lugar é explorar; explorar uma pessoa é explotar.',
    }),
    s('arder', 'verb', {
      definition: 'estar en llamas; también, dar mucho calor en la piel',
      definitionPt: 'estar em chamas; também, dar muito calor na pele',
      translationPt: 'arder, queimar', english: 'to burn', topics: ['nature', 'health'],
      examples: [
        x('El bosque ____ desde ayer.', 'arde', 'A floresta queima desde ontem.'),
        x('Me ____ los ojos por la ceniza.', 'arden', 'Meus olhos ardem por causa da cinza.'),
        x('La casa ____ en una hora.', 'ardió', 'A casa queimou em uma hora.', 'pp'),
      ],
    }),
    s('amenazar', 'verb', {
      definition: 'decir que vamos a hacer daño; también, poder pasar algo malo',
      definitionPt: 'dizer que vamos fazer mal; também, poder acontecer algo ruim',
      translationPt: 'ameaçar', english: 'to threaten', topics: ['communication', 'nature'],
      examples: [
        x('El volcán ____ a dos pueblos.', 'amenaza', 'O vulcão ameaça dois povoados.'),
        x('Me ____ con irse.', 'amenazó', 'Ele me ameaçou de ir embora.', 'pp'),
        x('Las nubes ____ lluvia.', 'amenazan', 'As nuvens ameaçam chuva.'),
      ],
    }),
    s('afectar', 'verb', {
      definition: 'causar un cambio, casi siempre malo',
      definitionPt: 'causar uma mudança, quase sempre ruim',
      translationPt: 'afetar', english: 'to affect', topics: ['descriptions'],
      examples: [
        x('El calor ____ a los ancianos.', 'afecta', 'O calor afeta os idosos.'),
        x('La sequía ____ la cosecha.', 'afectó', 'A seca afetou a colheita.', 'pp'),
        x('Tus palabras no me ____.', 'afectan', 'Suas palavras não me afetam.'),
      ],
    }),
    s('advertir', 'verb', {
      definition: 'avisar de un peligro',
      definitionPt: 'avisar de um perigo',
      translationPt: 'advertir, avisar', english: 'to warn', topics: ['communication'],
      synonyms: { avisar: 'avisar' },
      examples: [
        x('Te lo ____: iba a llover.', 'advertí', 'Eu te avisei: ia chover.', 'pp'),
        x('Los expertos ____ del peligro.', 'advierten', 'Os especialistas avisam do perigo.'),
        x('Le ____ que hay perros.', 'advierto', 'Eu aviso ao senhor que há cachorros.'),
      ],
    }),
    s('prevenir', 'verb', {
      definition: 'actuar antes para que no pase algo malo',
      definitionPt: 'agir antes para que não aconteça algo ruim',
      translationPt: 'prevenir', english: 'to prevent', topics: ['health'],
      examples: [
        x('Es mejor ____ que curar.', 'prevenir', 'É melhor prevenir do que remediar.', 'inf'),
        x('La vacuna ____ la enfermedad.', 'previene', 'A vacina previne a doença.'),
        x('Los simulacros ____ accidentes.', 'previenen', 'As simulações previnem acidentes.'),
      ],
    }),
    s('llover', 'verb', {
      definition: 'caer agua del cielo',
      definitionPt: 'cair água do céu',
      translationPt: 'chover', english: 'to rain', topics: ['nature'],
      examples: [
        x('Aquí ____ todas las tardes.', 'llueve', 'Aqui chove toda tarde.'),
        x('Ayer ____ ceniza.', 'llovió', 'Ontem choveu cinza.', 'pp'),
        x('Cuando ____, leíamos.', 'llovía', 'Quando chovia, nós líamos.', 'im'),
      ],
    }),
    s('surgir', 'verb', {
      definition: 'aparecer de repente',
      definitionPt: 'aparecer de repente',
      translationPt: 'surgir', english: 'to arise, to emerge', topics: ['descriptions'],
      synonyms: { aparecer: 'aparecer' },
      examples: [
        x('La isla ____ de dos volcanes.', 'surgió', 'A ilha surgiu de dois vulcões.', 'pp'),
        x('Siempre ____ algún problema.', 'surge', 'Sempre surge algum problema.'),
        x('De la charla ____ buenas ideas.', 'surgieron', 'Da conversa surgiram boas ideias.', 'pp'),
      ],
    }),
    s('disminuir', 'verb', {
      definition: 'hacerse más pequeño o ser menos',
      definitionPt: 'ficar menor ou ser menos',
      translationPt: 'diminuir', english: 'to decrease', topics: ['descriptions'],
      antonym: ['aumentar', 'aumentar'],
      examples: [
        x('El humo ____ por la mañana.', 'disminuye', 'A fumaça diminui de manhã.'),
        x('____ el número de peces.', 'Disminuyó', 'Diminuiu o número de peixes.', 'pp'),
        x('Hay que ____ los gastos.', 'disminuir', 'É preciso diminuir os gastos.', 'inf'),
      ],
    }),
    s('impedir', 'verb', {
      definition: 'no dejar que algo pase',
      definitionPt: 'não deixar que algo aconteça',
      translationPt: 'impedir', english: 'to prevent, to stop', topics: ['actions'],
      antonym: ['permitir', 'permitir'],
      examples: [
        x('La niebla ____ ver el volcán.', 'impide', 'A neblina impede de ver o vulcão.'),
        x('El ruido me ____ dormir.', 'impidió', 'O barulho me impediu de dormir.', 'pp'),
        x('Nadie te lo ____.', 'impide', 'Ninguém te impede.'),
      ],
    }),
    s('ambiental', 'adjective', {
      definition: 'de la naturaleza que nos rodea',
      definitionPt: 'da natureza que nos cerca',
      translationPt: 'ambiental', english: 'environmental', topics: ['nature'],
      examples: [
        x('Estudia derecho ____.', 'ambiental', 'Estuda direito ambiental.'),
        x('Es un problema ____ grave.', 'ambiental', 'É um problema ambiental grave.'),
        x('Trabaja en proyectos ____.', 'ambientales', 'Trabalha em projetos ambientais.'),
      ],
    }),
    s('eléctrico', 'adjective', {
      definition: 'que funciona con corriente',
      definitionPt: 'que funciona com corrente',
      translationPt: 'elétrico', english: 'electric', topics: ['home'],
      examples: [
        x('Compré una bicicleta ____.', 'eléctrica', 'Comprei uma bicicleta elétrica.', 'pp'),
        x('Los autos ____ no hacen ruido.', 'eléctricos', 'Os carros elétricos não fazem barulho.'),
        x('Toca el bajo ____.', 'eléctrico', 'Toca baixo elétrico.'),
      ],
    }),
    s('solar', 'adjective', {
      definition: 'del sol',
      definitionPt: 'do sol',
      translationPt: 'solar', english: 'solar', topics: ['nature'],
      examples: [
        x('La isla usa energía ____.', 'solar', 'A ilha usa energia solar.'),
        x('Instalaron paneles ____ en el techo.', 'solares', 'Instalaram painéis solares no telhado.', 'pp'),
        x('Ponte protector ____.', 'solar', 'Passe protetor solar.', 'i'),
      ],
    }),
    s('químico', 'adjective', {
      definition: 'que tiene que ver con las sustancias y sus cambios',
      definitionPt: 'que tem a ver com as substâncias e as suas transformações',
      translationPt: 'químico', english: 'chemical', topics: ['work'],
      examples: [
        x('Es un producto ____ peligroso.', 'químico', 'É um produto químico perigoso.'),
        x('No usan sustancias ____ en el campo.', 'químicas', 'Não usam substâncias químicas no campo.'),
        x('Estudian los cambios ____ de la lava.', 'químicos', 'Estudam as mudanças químicas da lava.'),
      ],
    }),
    s('activo', 'adjective', {
      definition: 'que se mueve o trabaja mucho; que funciona',
      definitionPt: 'que se mexe ou trabalha muito; que funciona',
      translationPt: 'ativo', english: 'active', topics: ['descriptions'],
      examples: [
        x('El volcán sigue ____.', 'activo', 'O vulcão continua ativo.'),
        x('Mi abuela es muy ____.', 'activa', 'Minha avó é muito ativa.'),
        x('Hay cuarenta volcanes ____ en la región.', 'activos', 'Há quarenta vulcões ativos na região.'),
      ],
    }),
    s('inesperado', 'adjective', {
      definition: 'que nadie imaginaba',
      definitionPt: 'que ninguém imaginava',
      translationPt: 'inesperado', english: 'unexpected', topics: ['descriptions'],
      examples: [
        x('Tuvimos una visita ____.', 'inesperada', 'Tivemos uma visita inesperada.', 'pp'),
        x('El final es ____.', 'inesperado', 'O final é inesperado.'),
        x('Surgen gastos ____.', 'inesperados', 'Surgem despesas inesperadas.'),
      ],
    }),
    s('violento', 'adjective', {
      definition: 'que usa la fuerza o es muy fuerte',
      definitionPt: 'que usa a força ou é muito forte',
      translationPt: 'violento', english: 'violent', topics: ['descriptions'],
      antonym: ['tranquilo', 'tranquilo'],
      examples: [
        x('Fue una tormenta ____.', 'violenta', 'Foi uma tempestade violenta.', 'pp'),
        x('No me gustan las películas ____.', 'violentas', 'Não gosto de filmes violentos.'),
        x('El choque fue ____.', 'violento', 'A batida foi violenta.', 'pp'),
      ],
    }),
    s('ecológico', 'adjective', {
      definition: 'que cuida la naturaleza',
      definitionPt: 'que cuida da natureza',
      translationPt: 'ecológico', english: 'ecological, eco-friendly', topics: ['nature'],
      examples: [
        x('Dormimos en un hotel ____.', 'ecológico', 'Dormimos em um hotel ecológico.'),
        x('Compro jabones ____.', 'ecológicos', 'Compro sabonetes ecológicos.'),
        x('Es una bolsa ____.', 'ecológica', 'É uma sacola ecológica.'),
      ],
    }),
  ],
  ...ometepeTalk,
}
