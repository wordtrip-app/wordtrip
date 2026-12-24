import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { lagoTiticacaTalk } from '../phrases/a2-lago-titicaca.ts'

// City 22: Lago Titicaca. The Island of the Sun: home, clothes, crafts, materials and family
// traditions.

const s = spanishSense('A2')

export const phase22: Phase = {
  id: 'es:a2:10',
  number: 22,
  cefr: 'A2',
  city: 'Lago Titicaca',
  region: 'Bolívia',
  arrival: 'O barco de totora desliza a quase quatro mil metros de altitude, e a Ilha do Sol aparece com os seus degraus incas. As famílias tecem, plantam e contam que o Sol nasceu ali: hoje a conversa é sobre casa, roupa e tradição.',
  senses: [
    s('vestirse', 'verb', {
      definition: 'ponerse la ropa',
      definitionPt: 'pôr a roupa',
      translationPt: 'vestir-se', english: 'to get dressed', topics: ['home'],
      examples: [
        x('Mi hija ya se ____ sola.', 'viste', 'Minha filha já se veste sozinha.'),
        x('Yo me ____ en cinco minutos.', 'visto', 'Eu me visto em cinco minutos.'),
        x('Las mujeres se ____ de fiesta.', 'vistieron', 'As mulheres se vestiram para a festa.', 'pp'),
      ],
    }),
    s('regalar', 'verb', {
      definition: 'dar algo a alguien por cariño, sin cobrar',
      definitionPt: 'dar algo a alguém por carinho, sem cobrar',
      translationPt: 'dar de presente', english: 'to give as a gift', topics: ['people'],
      examples: [
        x('Una señora me ____ un gorro.', 'regaló', 'Uma senhora me deu um gorro de presente.', 'pp'),
        x('Yo siempre ____ libros.', 'regalo', 'Eu sempre dou livros de presente.'),
        x('¿Qué le ____ tú a tu suegra?', 'regalas', 'O que você dá de presente para a sua sogra?'),
      ],
      note: 'É "dar de presente". "Ganhei um livro" é me regalaron un libro.',
    }),
    s('criar', 'verb', {
      definition: 'cuidar a un niño o a un animal mientras crece',
      definitionPt: 'cuidar de uma criança ou de um animal enquanto cresce',
      translationPt: 'criar', english: 'to raise', topics: ['people', 'animals'],
      examples: [
        x('Mi abuela ____ a siete hijos.', 'crio', 'Minha avó criou sete filhos.', 'pp'),
        x('Las familias de la isla ____ ovejas.', 'crían', 'As famílias da ilha criam ovelhas.'),
        x('Aquí ____ llamas desde siempre.', 'criaban', 'Aqui criavam lhamas desde sempre.', 'im'),
      ],
    }),
    s('coser', 'verb', {
      definition: 'unir telas con hilo',
      definitionPt: 'unir tecidos com linha',
      translationPt: 'costurar', english: 'to sew', topics: ['home', 'hobbies'],
      examples: [
        x('Mi padre ____ los botones de sus camisas.', 'cose', 'Meu pai costura os botões das camisas dele.'),
        x('Yo ____ esta bolsa en la escuela.', 'cosí', 'Eu costurei esta bolsa na escola.', 'pp'),
        x('Las vecinas ____ los trajes del carnaval.', 'cosen', 'As vizinhas costuram as fantasias do carnaval.'),
      ],
      note: 'Falso amigo: coser é "costurar". "Cozer" é cocer.',
    }),
    s('tejer', 'verb', {
      definition: 'hacer ropa o telas con lana',
      definitionPt: 'fazer roupa ou tecidos com lã',
      translationPt: 'tecer, tricotar', english: 'to knit, to weave', topics: ['home', 'hobbies'],
      examples: [
        x('En Taquile los hombres ____ los gorros.', 'tejen', 'Em Taquile os homens tricotam os gorros.'),
        x('Mi abuela ____ mientras ve la tele.', 'teje', 'Minha avó tricota enquanto vê televisão.'),
        x('Yo ____ esta bufanda roja.', 'tejí', 'Eu tricotei este cachecol vermelho.', 'pp'),
      ],
    }),
    s('plantar', 'verb', {
      definition: 'poner una planta en la tierra',
      definitionPt: 'pôr uma planta na terra',
      translationPt: 'plantar', english: 'to plant', topics: ['nature', 'home'],
      examples: [
        x('Las familias ____ papas en octubre.', 'plantan', 'As famílias plantam batatas em outubro.'),
        x('Yo ____ un limonero cuando nació mi hijo.', 'planté', 'Eu plantei um limoeiro quando meu filho nasceu.', 'pp'),
        x('Queremos ____ mil árboles.', 'plantar', 'Queremos plantar mil árvores.', 'inf'),
      ],
    }),
    s('limpiar', 'verb', {
      definition: 'quitar lo sucio',
      definitionPt: 'tirar o que está sujo',
      translationPt: 'limpar', english: 'to clean', topics: ['home'],
      antonym: ['ensuciar', 'sujar'],
      examples: [
        x('Los sábados yo ____ el motorhome.', 'limpio', 'Aos sábados eu limpo o motorhome.'),
        x('____ tus gafas, no ves nada.', 'Limpia', 'Limpe os seus óculos, você não vê nada.', 'i'),
        x('Los voluntarios ____ la orilla del lago.', 'limpiaron', 'Os voluntários limparam a beira do lago.', 'pp'),
      ],
    }),
    s('secar', 'verb', {
      definition: 'quitar el agua de algo mojado',
      definitionPt: 'tirar a água de algo molhado',
      translationPt: 'secar, enxugar', english: 'to dry', topics: ['home'],
      antonym: ['mojar', 'molhar'],
      examples: [
        x('El sol ____ la ropa en una hora.', 'seca', 'O sol seca a roupa em uma hora.'),
        x('Yo lavo y tú ____ los platos.', 'secas', 'Eu lavo e você seca a louça.'),
        x('Los pescadores ____ las redes al viento.', 'secaban', 'Os pescadores secavam as redes ao vento.', 'im'),
      ],
    }),
    s('mudarse', 'verb', {
      definition: 'cambiar de casa',
      definitionPt: 'trocar de casa',
      translationPt: 'mudar-se (de casa)', english: 'to move (house)', topics: ['home'],
      examples: [
        x('Me ____ a un piso más grande.', 'mudé', 'Eu me mudei para um apartamento maior.', 'pp'),
        x('Mis vecinos se ____ el lunes.', 'mudan', 'Meus vizinhos se mudam na segunda.'),
        x('¿Por qué te ____ tanto?', 'mudas', 'Por que você se muda tanto?'),
      ],
      note: 'Só para casa (ou roupa). Mudar de ideia, de plano ou de canal é cambiar.',
    }),
    s('bañarse', 'verb', {
      definition: 'meterse en el agua para lavarse o nadar',
      definitionPt: 'entrar na água para se lavar ou nadar',
      translationPt: 'tomar banho; banhar-se', english: 'to take a bath, to bathe', topics: ['home', 'health'],
      examples: [
        x('Los niños se ____ antes de cenar.', 'bañan', 'As crianças tomam banho antes de jantar.'),
        x('Yo me ____ en el lago helado.', 'bañé', 'Eu me banhei no lago gelado.', 'pp'),
        x('Mi perro no se ____ sin protestar.', 'baña', 'Meu cachorro não toma banho sem reclamar.'),
      ],
    }),
    s('adorar', 'verb', {
      definition: 'querer muchísimo; también, rezar a un dios',
      definitionPt: 'gostar muitíssimo; também, rezar para um deus',
      translationPt: 'adorar', english: 'to adore, to worship', topics: ['feelings'],
      examples: [
        x('Los incas ____ al Sol.', 'adoraban', 'Os incas adoravam o Sol.', 'im'),
        x('Mi sobrino ____ a su perro.', 'adora', 'Meu sobrinho adora o cachorro dele.'),
        x('Yo ____ esta isla.', 'adoro', 'Eu adoro esta ilha.'),
      ],
      note: 'Para comida e coisas do dia a dia, o normal é me encanta: me encanta el chocolate.',
    }),
    s('separar', 'verb', {
      definition: 'poner lejos cosas que estaban juntas',
      definitionPt: 'pôr longe coisas que estavam juntas',
      translationPt: 'separar', english: 'to separate', topics: ['actions'],
      antonym: ['unir', 'unir'],
      examples: [
        x('El lago ____ Bolivia y Perú.', 'separa', 'O lago separa a Bolívia e o Peru.'),
        x('Ella ____ la lana por colores.', 'separa', 'Ela separa a lã por cores.'),
        x('Mis padres se ____ en 1999.', 'separaron', 'Meus pais se separaram em 1999.', 'pp'),
      ],
    }),
    s('unir', 'verb', {
      definition: 'poner juntas dos o más cosas',
      definitionPt: 'pôr juntas duas ou mais coisas',
      translationPt: 'unir', english: 'to join, to unite', topics: ['actions'],
      antonym: ['separar', 'separar'],
      examples: [
        x('Un puente ____ las dos orillas.', 'une', 'Uma ponte une as duas margens.'),
        x('La fiesta ____ a todo el pueblo.', 'unió', 'A festa uniu a cidade toda.', 'pp'),
        x('Estos hilos ____ las dos telas.', 'unen', 'Estas linhas unem os dois tecidos.'),
      ],
    }),
    s('respetar', 'verb', {
      definition: 'tratar con cuidado a una persona o una regla',
      definitionPt: 'tratar com cuidado uma pessoa ou uma regra',
      translationPt: 'respeitar', english: 'to respect', topics: ['people'],
      examples: [
        x('En la isla todos ____ a los ancianos.', 'respetan', 'Na ilha todos respeitam os idosos.'),
        x('Yo ____ tu opinión.', 'respeto', 'Eu respeito a sua opinião.'),
        x('Hay que ____ la naturaleza.', 'respetar', 'É preciso respeitar a natureza.', 'inf'),
      ],
    }),
    s('acostumbrarse', 'verb', {
      definition: 'ver algo como normal con el tiempo',
      definitionPt: 'passar a ver algo como normal com o tempo',
      translationPt: 'acostumar-se', english: 'to get used to', topics: ['feelings', 'time'],
      examples: [
        x('Ya me ____ a la altura.', 'acostumbré', 'Já me acostumei com a altitude.', 'pp'),
        x('Uno se ____ a todo.', 'acostumbra', 'A gente se acostuma com tudo.'),
        x('Los turistas no se ____ al frío.', 'acostumbran', 'Os turistas não se acostumam com o frio.'),
      ],
      note: 'Pede a: me acostumbro a la altura, me acostumbro a dormir poco.',
    }),
    s('anteayer', 'adverb', {
      definition: 'el día antes de ayer',
      definitionPt: 'o dia antes de ontem',
      translationPt: 'anteontem', english: 'the day before yesterday', topics: ['time'],
      examples: [
        x('____ llegamos a Copacabana.', 'Anteayer', 'Anteontem chegamos a Copacabana.', 'pp'),
        x('Hablé con mi madre ____.', 'anteayer', 'Falei com a minha mãe anteontem.', 'pp'),
        x('El pan es de ____.', 'anteayer', 'O pão é de anteontem.'),
      ],
      note: 'Copacabana é uma cidade na beira do Titicaca; a praia do Rio ganhou o nome dela.',
    }),
    s('aparte', 'adverb', {
      definition: 'en otro lugar, separado de lo demás',
      definitionPt: 'em outro lugar, separado do resto',
      translationPt: 'à parte, separado', english: 'separately, aside', topics: ['places'],
      examples: [
        x('Pon la ropa blanca ____.', 'aparte', 'Ponha a roupa branca separada.', 'i'),
        x('La salsa viene ____.', 'aparte', 'O molho vem à parte.'),
        x('El desayuno se paga ____.', 'aparte', 'O café da manhã é pago à parte.'),
      ],
    }),
    s('frecuentemente', 'adverb', {
      definition: 'muchas veces',
      definitionPt: 'muitas vezes',
      translationPt: 'frequentemente', english: 'frequently', topics: ['time'],
      examples: [
        x('En verano llueve ____.', 'frecuentemente', 'No verão chove frequentemente.'),
        x('Visito ____ a mis abuelos.', 'frecuentemente', 'Visito frequentemente os meus avós.'),
        x('Los barcos salen ____.', 'frecuentemente', 'Os barcos saem com frequência.'),
      ],
    }),
    s('generalmente', 'adverb', {
      definition: 'casi siempre, en la mayoría de los casos',
      definitionPt: 'quase sempre, na maioria dos casos',
      translationPt: 'geralmente', english: 'generally', topics: ['time'],
      synonyms: { normalmente: 'normalmente' },
      examples: [
        x('____ comemos pescado del lago.', 'Generalmente', 'Geralmente comemos peixe do lago.'),
        x('Las casas son ____ de barro.', 'generalmente', 'As casas são geralmente de barro.'),
        x('Me baño ____ por la mañana.', 'generalmente', 'Geralmente tomo banho de manhã.'),
      ],
    }),
    s('junto', 'adjective', {
      definition: 'al lado de otro, no separado',
      definitionPt: 'ao lado de outro, não separado',
      translationPt: 'junto', english: 'together', topics: ['people'],
      antonym: ['separado', 'separado'],
      examples: [
        x('Las dos hermanas viven ____.', 'juntas', 'As duas irmãs moram juntas.'),
        x('Cocinamos ____ los domingos.', 'juntos', 'Cozinhamos juntos aos domingos.'),
        x('Toda la familia ____ canta en la barca.', 'junta', 'A família toda junta canta no barco.'),
      ],
      note: 'Junto a, sem mudar, é "ao lado de": la casa está junto al lago.',
    }),
    s('tradicional', 'adjective', {
      definition: 'que se hace igual desde hace mucho',
      definitionPt: 'que se faz igual há muito tempo',
      translationPt: 'tradicional', english: 'traditional', topics: ['people'],
      antonym: ['moderno', 'moderno'],
      examples: [
        x('Llevan sombreros ____.', 'tradicionales', 'Usam chapéus tradicionais.'),
        x('Es una barca ____ de totora.', 'tradicional', 'É um barco tradicional de totora.'),
        x('Mi familia es muy ____.', 'tradicional', 'Minha família é muito tradicional.'),
      ],
    }),
    s('indígena', 'adjective', {
      definition: 'de los pueblos que vivían en América antes de los europeos',
      definitionPt: 'dos povos que viviam na América antes dos europeus',
      translationPt: 'indígena', english: 'indigenous', topics: ['people'],
      examples: [
        x('El aimara es una lengua ____.', 'indígena', 'O aimará é uma língua indígena.'),
        x('Muchos pueblos ____ viven junto al lago.', 'indígenas', 'Muitos povos indígenas vivem ao lado do lago.'),
        x('Estudio la cocina ____ de los Andes.', 'indígena', 'Estudo a cozinha indígena dos Andes.'),
      ],
    }),
    s('redondo', 'adjective', {
      definition: 'con forma de pelota o de moneda',
      definitionPt: 'com forma de bola ou de moeda',
      translationPt: 'redondo', english: 'round', topics: ['descriptions'],
      examples: [
        x('La mesa de la cocina es ____.', 'redonda', 'A mesa da cozinha é redonda.'),
        x('El niño tiene la cara ____.', 'redonda', 'O menino tem o rosto redondo.'),
        x('Usa espejos ____.', 'redondos', 'Usa espelhos redondos.'),
      ],
    }),
    s('cuadrado', 'adjective', {
      definition: 'con cuatro lados iguales',
      definitionPt: 'com quatro lados iguais',
      translationPt: 'quadrado', english: 'square', topics: ['descriptions'],
      examples: [
        x('Es una habitación ____ y pequeña.', 'cuadrada', 'É um quarto quadrado e pequeno.'),
        x('Los campos ____ bajan hasta el agua.', 'cuadrados', 'Os campos quadrados descem até a água.'),
        x('Corta el pan en trozos ____.', 'cuadrados', 'Corte o pão em pedaços quadrados.', 'i'),
      ],
    }),
    s('grueso', 'adjective', {
      definition: 'que no es fino, con mucho cuerpo',
      definitionPt: 'que não é fino, com muito corpo',
      translationPt: 'grosso', english: 'thick', topics: ['descriptions'],
      antonym: ['fino', 'fino'],
      examples: [
        x('Dormimos con mantas ____.', 'gruesas', 'Dormimos com cobertores grossos.'),
        x('Es un libro muy ____.', 'grueso', 'É um livro muito grosso.'),
        x('Las paredes son ____ por el frío.', 'gruesas', 'As paredes são grossas por causa do frio.'),
      ],
      note: 'Falso amigo: grosero é "grosseiro, mal-educado". Pessoa grossa é grosera.',
    }),
    s('delgado', 'adjective', {
      definition: 'que pesa poco, no gordo; también, fino',
      definitionPt: 'que pesa pouco, não gordo; também, fino',
      translationPt: 'magro; fino', english: 'thin, slim', topics: ['descriptions'],
      synonyms: { flaco: 'magro' }, antonym: ['gordo', 'gordo'],
      examples: [
        x('Mi hermano es alto y ____.', 'delgado', 'Meu irmão é alto e magro.'),
        x('Usa un hilo más ____.', 'delgado', 'Use uma linha mais fina.', 'i'),
        x('Las modelos son muy ____.', 'delgadas', 'As modelos são muito magras.'),
      ],
      note: 'Falso amigo: magro, em espanhol, só se usa para carne sem gordura.',
    }),
    s('humilde', 'adjective', {
      definition: 'que no se cree mejor que los demás; también, pobre',
      definitionPt: 'que não se acha melhor que os outros; também, pobre',
      translationPt: 'humilde', english: 'humble', topics: ['people'],
      antonym: ['orgulloso', 'orgulhoso'],
      examples: [
        x('Es famoso, pero muy ____.', 'humilde', 'É famoso, mas muito humilde.'),
        x('Creció en una casa ____.', 'humilde', 'Cresceu em uma casa humilde.', 'pp'),
        x('Los tejedores son gente ____.', 'humilde', 'Os tecelões são gente humilde.'),
      ],
    }),
    s('sincero', 'adjective', {
      definition: 'que dice lo que piensa de verdad',
      definitionPt: 'que diz o que pensa de verdade',
      translationPt: 'sincero', english: 'sincere', topics: ['people'],
      antonym: ['falso', 'falso'],
      examples: [
        x('Sé ____: ¿te gusta mi gorro?', 'sincera', 'Seja sincera: você gosta do meu gorro?', 'i'),
        x('Mis amigos son ____ conmigo.', 'sinceros', 'Meus amigos são sinceros comigo.'),
        x('Fue un abrazo ____.', 'sincero', 'Foi um abraço sincero.', 'pp'),
      ],
    }),
    s('dorado', 'adjective', {
      definition: 'del color del oro',
      definitionPt: 'da cor do ouro',
      translationPt: 'dourado', english: 'golden', topics: ['descriptions'],
      examples: [
        x('El lago se pone ____ al atardecer.', 'dorado', 'O lago fica dourado ao entardecer.'),
        x('Lleva unos zapatos ____.', 'dorados', 'Está com uns sapatos dourados.'),
        x('La máscara ____ es la más antigua.', 'dorada', 'A máscara dourada é a mais antiga.'),
      ],
    }),
    s('lana', 'noun', {
      definition: 'pelo de la oveja, para hacer ropa',
      definitionPt: 'pelo da ovelha, para fazer roupa',
      translationPt: 'lã', english: 'wool', gender: 'f', topics: ['home'],
      examples: [
        x('Este gorro es de ____ de alpaca.', 'lana', 'Este gorro é de lã de alpaca.'),
        x('Hay ____ de todos los colores.', 'lanas', 'Tem lãs de todas as cores.'),
        x('Lava la ____ con agua fría.', 'lana', 'Lave a lã com água fria.', 'i'),
      ],
    }),
    s('tela', 'noun', {
      definition: 'material para hacer ropa o cortinas',
      definitionPt: 'material para fazer roupa ou cortinas',
      translationPt: 'tecido, pano', english: 'fabric, cloth', gender: 'f', topics: ['home'],
      examples: [
        x('Compré tres metros de ____ azul.', 'tela', 'Comprei três metros de tecido azul.', 'pp'),
        x('Las ____ de aquí cuentan historias.', 'telas', 'Os tecidos daqui contam histórias.'),
        x('Esta ____ es muy suave.', 'tela', 'Este tecido é muito macio.'),
      ],
      note: 'Falso amigo: a tela do celular é pantalla.',
    }),
    s('falda', 'noun', {
      definition: 'prenda de mujer que va de la cintura a las piernas',
      definitionPt: 'peça de roupa de mulher que vai da cintura às pernas',
      translationPt: 'saia', english: 'skirt', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ le llega a los pies.', 'falda', 'A saia vai até os pés dela.'),
        x('Las cholitas llevan muchas ____ juntas.', 'faldas', 'As cholitas usam muitas saias juntas.'),
        x('Se manchó la ____ de café.', 'falda', 'Manchou a saia de café.', 'pp'),
      ],
      note: 'Na Argentina e no Uruguai se diz pollera.',
    }),
    s('pantalón', 'noun', {
      definition: 'prenda que cubre las dos piernas',
      definitionPt: 'peça de roupa que cobre as duas pernas',
      translationPt: 'calça', english: 'pants', gender: 'm', topics: ['home'],
      examples: [
        x('Este ____ me queda corto.', 'pantalón', 'Esta calça fica curta em mim.'),
        x('Llevo dos ____ en la mochila.', 'pantalones', 'Levo duas calças na mochila.'),
        x('Se le rompió el ____ al sentarse.', 'pantalón', 'A calça dele rasgou ao sentar.', 'pp'),
      ],
    }),
    s('collar', 'noun', {
      definition: 'joya que se lleva en el cuello',
      definitionPt: 'joia que se usa no pescoço',
      translationPt: 'colar', english: 'necklace', gender: 'm', topics: ['home'],
      examples: [
        x('Lleva un ____ de piedras verdes.', 'collar', 'Usa um colar de pedras verdes.'),
        x('El perro perdió su ____.', 'collar', 'O cachorro perdeu a coleira.', 'pp'),
        x('Hacen ____ con semillas.', 'collares', 'Fazem colares com sementes.'),
      ],
    }),
    s('anillo', 'noun', {
      definition: 'joya redonda para el dedo',
      definitionPt: 'joia redonda para o dedo',
      translationPt: 'anel', english: 'ring', gender: 'm', topics: ['home', 'people'],
      examples: [
        x('El ____ era de mi bisabuela.', 'anillo', 'O anel era da minha bisavó.', 'im'),
        x('Lleva ____ en todos los dedos.', 'anillos', 'Usa anéis em todos os dedos.'),
        x('Se le cayó el ____ al lago.', 'anillo', 'O anel dela caiu no lago.', 'pp'),
      ],
    }),
    s('bolsillo', 'noun', {
      definition: 'parte de la ropa donde guardamos las llaves',
      definitionPt: 'parte da roupa onde guardamos as chaves',
      translationPt: 'bolso', english: 'pocket', gender: 'm', topics: ['home'],
      examples: [
        x('Tengo un agujero en el ____.', 'bolsillo', 'Estou com um furo no bolso.'),
        x('Mi abrigo tiene seis ____.', 'bolsillos', 'Meu casaco tem seis bolsos.'),
        x('Saca las manos de los ____.', 'bolsillos', 'Tire as mãos dos bolsos.', 'i'),
      ],
      note: 'Falso amigo em dupla: bolso, em espanhol, é a bolsa; o bolso da calça é bolsillo.',
    }),
    s('botón', 'noun', {
      definition: 'pieza redonda para cerrar una camisa; también, lo que apretamos en una máquina',
      definitionPt: 'peça redonda para fechar uma camisa; também, o que apertamos em uma máquina',
      translationPt: 'botão', english: 'button', gender: 'm', topics: ['home'],
      examples: [
        x('Perdí un ____ del abrigo.', 'botón', 'Perdi um botão do casaco.', 'pp'),
        x('El control tiene demasiados ____.', 'botones', 'O controle tem botões demais.'),
        x('Aprieta el ____ rojo.', 'botón', 'Aperte o botão vermelho.', 'i'),
      ],
    }),
    s('hilo', 'noun', {
      definition: 'lo que ponemos en una aguja para unir telas',
      definitionPt: 'o que pomos em uma agulha para unir tecidos',
      translationPt: 'linha, fio', english: 'thread', gender: 'm', topics: ['home'],
      examples: [
        x('Necesito ____ blanco y una aguja.', 'hilo', 'Preciso de linha branca e uma agulha.'),
        x('Los ____ de colores forman un cóndor.', 'hilos', 'Os fios coloridos formam um condor.'),
        x('Perdí el ____ de la conversación.', 'hilo', 'Perdi o fio da conversa.', 'pp'),
      ],
      note: 'Linha de costura é hilo; linha no papel ou de ônibus é línea.',
    }),
    s('madera', 'noun', {
      definition: 'material que viene de los árboles',
      definitionPt: 'material que vem das árvores',
      translationPt: 'madeira', english: 'wood', gender: 'f', topics: ['home', 'nature'],
      examples: [
        x('La mesa es de ____ vieja.', 'madera', 'A mesa é de madeira velha.'),
        x('Usan varias ____ en el barco.', 'maderas', 'Usam várias madeiras no barco.'),
        x('Toco ____ para tener suerte.', 'madera', 'Bato na madeira para ter sorte.'),
      ],
    }),
    s('oro', 'noun', {
      definition: 'metal amarillo y muy caro',
      definitionPt: 'metal amarelo e muito caro',
      translationPt: 'ouro', english: 'gold', gender: 'm', topics: ['money'],
      examples: [
        x('Buscaban una ciudad de ____.', 'oro', 'Procuravam uma cidade de ouro.', 'im'),
        x('Ganó la medalla de ____.', 'oro', 'Ganhou a medalha de ouro.', 'pp'),
        x('El ____ está muy caro este año.', 'oro', 'O ouro está muito caro este ano.'),
      ],
    }),
    s('plata', 'noun', {
      definition: 'metal blanco para hacer joyas; en América, también dinero',
      definitionPt: 'metal branco para fazer joias; na América, também dinheiro',
      translationPt: 'prata; grana, dinheiro', english: 'silver; money', gender: 'f', topics: ['money'],
      examples: [
        x('Compré unos pendientes de ____.', 'plata', 'Comprei uns brincos de prata.', 'pp'),
        x('No tengo ____ para el taxi, che.', 'plata', 'Não tenho grana para o táxi, cara.'),
        x('La ____ viene de las minas de Potosí.', 'plata', 'A prata vem das minas de Potosí.'),
      ],
      note: 'Em quase toda a América do Sul, plata é o jeito comum de dizer "dinheiro".',
    }),
    s('papel', 'noun', {
      definition: 'material fino para escribir',
      definitionPt: 'material fino para escrever',
      translationPt: 'papel', english: 'paper', gender: 'm', topics: ['home', 'work'],
      examples: [
        x('Escribe tu nombre en este ____.', 'papel', 'Escreva o seu nome neste papel.', 'i'),
        x('La mesa está llena de ____.', 'papeles', 'A mesa está cheia de papéis.'),
        x('Hace barcos de ____.', 'papel', 'Faz barcos de papel.'),
      ],
    }),
    s('caja', 'noun', {
      definition: 'objeto de cartón o madera para guardar cosas; también, lugar donde se paga',
      definitionPt: 'objeto de papelão ou madeira para guardar coisas; também, lugar onde se paga',
      translationPt: 'caixa', english: 'box; checkout', gender: 'f', topics: ['home', 'money'],
      examples: [
        x('Guarda las fotos en una ____ de zapatos.', 'caja', 'Guarda as fotos em uma caixa de sapatos.'),
        x('Hay tres ____ detrás de la puerta.', 'cajas', 'Tem três caixas atrás da porta.'),
        x('Pague en la ____, por favor.', 'caja', 'Pague no caixa, por favor.'),
      ],
    }),
    s('hogar', 'noun', {
      definition: 'la casa donde vive una familia',
      definitionPt: 'a casa onde vive uma família',
      translationPt: 'lar', english: 'home', gender: 'm', topics: ['home'],
      examples: [
        x('El motorhome es nuestro ____.', 'hogar', 'O motorhome é o nosso lar.'),
        x('Hay poca agua en los ____ de la isla.', 'hogares', 'Tem pouca água nos lares da ilha.'),
        x('Volvió a su ____ después de la guerra.', 'hogar', 'Voltou para o seu lar depois da guerra.', 'pp'),
      ],
    }),
    s('espejo', 'noun', {
      definition: 'objeto de cristal donde vemos nuestra cara',
      definitionPt: 'objeto de vidro onde vemos o nosso rosto',
      translationPt: 'espelho', english: 'mirror', gender: 'm', topics: ['home'],
      examples: [
        x('El lago es un ____ del cielo.', 'espejo', 'O lago é um espelho do céu.'),
        x('Me miro en el ____ antes de salir.', 'espejo', 'Eu me olho no espelho antes de sair.'),
        x('Los ____ del coche están sucios.', 'espejos', 'Os espelhos do carro estão sujos.'),
      ],
    }),
    s('manta', 'noun', {
      definition: 'tela gruesa para la cama',
      definitionPt: 'pano grosso para a cama',
      translationPt: 'cobertor, manta', english: 'blanket', gender: 'f', topics: ['home'],
      examples: [
        x('Dame otra ____, por favor.', 'manta', 'Me dê outro cobertor, por favor.', 'i'),
        x('Aquí dormimos con cuatro ____.', 'mantas', 'Aqui dormimos com quatro cobertores.'),
        x('La señora lleva al bebé en una ____.', 'manta', 'A senhora leva o bebê em uma manta.'),
      ],
    }),
    s('jardín', 'noun', {
      definition: 'lugar con flores y plantas junto a la casa',
      definitionPt: 'lugar com flores e plantas ao lado da casa',
      translationPt: 'jardim', english: 'garden', gender: 'm', topics: ['home', 'nature'],
      examples: [
        x('El ____ tiene cien rosas.', 'jardín', 'O jardim tem cem rosas.'),
        x('Los ____ del palacio son públicos.', 'jardines', 'Os jardins do palácio são públicos.'),
        x('Desayunamos en el ____.', 'jardín', 'Tomamos café da manhã no jardim.'),
      ],
    }),
    s('granja', 'noun', {
      definition: 'lugar en el campo con vacas, gallinas y ovejas',
      definitionPt: 'lugar no campo com vacas, galinhas e ovelhas',
      translationPt: 'fazenda, granja', english: 'farm', gender: 'f', topics: ['animals', 'places'],
      examples: [
        x('Mis abuelos tenían una ____.', 'granja', 'Meus avós tinham uma fazenda.', 'im'),
        x('Compro los huevos en la ____.', 'granja', 'Compro os ovos na granja.'),
        x('Hay dos ____ junto al camino.', 'granjas', 'Tem duas fazendas ao lado da estrada.'),
      ],
      note: 'A fazenda grande de gado muda de nome: estancia (Argentina, Uruguai), hacienda, rancho, finca.',
    }),
    s('tradición', 'noun', {
      definition: 'costumbre que pasa de padres a hijos',
      definitionPt: 'costume que passa de pais para filhos',
      translationPt: 'tradição', english: 'tradition', gender: 'f', topics: ['people', 'time'],
      examples: [
        x('Es una ____ de mi pueblo.', 'tradición', 'É uma tradição da minha cidade.'),
        x('Las ____ cambian poco a poco.', 'tradiciones', 'As tradições mudam pouco a pouco.'),
        x('Por ____, el mayor habla primero.', 'tradición', 'Por tradição, o mais velho fala primeiro.'),
      ],
    }),
    s('vela', 'noun', {
      definition: 'objeto de cera que da luz; también, tela grande de un barco',
      definitionPt: 'objeto de cera que dá luz; também, pano grande de um barco',
      translationPt: 'vela', english: 'candle; sail', gender: 'f', topics: ['home', 'transport'],
      examples: [
        x('Encendemos una ____ cuando no hay luz.', 'vela', 'Acendemos uma vela quando falta luz.'),
        x('El viento llena las ____ del barco.', 'velas', 'O vento enche as velas do barco.'),
        x('Cenamos a la luz de las ____.', 'velas', 'Jantamos à luz de velas.'),
      ],
    }),
  ],
  ...lagoTiticacaTalk,
}
