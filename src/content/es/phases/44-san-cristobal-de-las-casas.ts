import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { sanCristobalDeLasCasasTalk } from '../phrases/b1-san-cristobal-de-las-casas.ts'

// City 44: San Cristóbal de las Casas. The market in the mountains: food, kitchen and flavors.

const s = spanishSense('B1')

export const phase44: Phase = {
  id: 'es:b1:20',
  number: 44,
  cefr: 'B1',
  city: 'San Cristóbal de las Casas',
  region: 'México',
  arrival: 'Montanhas frias de Chiapas, fumaça de lenha e um mercado onde se ouve tzotzil antes do espanhol. Na barraca, a senhora pergunta se você quer com pimenta e ri da resposta. Hoje você aprende a cozinhar em espanhol.',
  senses: [
    s('maíz', 'noun', {
      definition: 'grano amarillo o blanco con el que se hacen tortillas',
      definitionPt: 'grão amarelo ou branco com que se fazem tortilhas',
      translationPt: 'milho', english: 'corn', gender: 'm', topics: ['food', 'nature'],
      examples: [
        x('La tortilla es de ____.', 'maíz', 'A tortilha é de milho.'),
        x('Hay ____ azul, rojo y negro.', 'maíz', 'Há milho azul, vermelho e preto.'),
        x('Siembran ____ y calabaza juntos.', 'maíz', 'Plantam milho e abóbora juntos.'),
      ],
      note: 'Na Argentina, no Chile e no Peru, choclo é o milho verde; no México, elote é a espiga.',
    }),
    s('frijol', 'noun', {
      definition: 'grano pequeño que se come cocido, a menudo negro',
      definitionPt: 'grão pequeno que se come cozido, muitas vezes preto',
      translationPt: 'feijão', english: 'bean', gender: 'm', topics: ['food'],
      examples: [
        x('Hoy hay arroz con ____.', 'frijoles', 'Hoje tem arroz com feijão.'),
        x('Prefiero el ____ negro.', 'frijol', 'Prefiro o feijão preto.'),
        x('Los ____ hierven toda la mañana.', 'frijoles', 'O feijão ferve a manhã toda.'),
      ],
      note: 'Judías ou alubias (Espanha), porotos (Argentina, Chile), caraotas (Venezuela), habichuelas (Caribe).',
    }),
    s('harina', 'noun', {
      definition: 'polvo de trigo u otro grano para hacer pan',
      definitionPt: 'pó de trigo ou outro grão para fazer pão',
      translationPt: 'farinha', english: 'flour', gender: 'f', topics: ['food'],
      examples: [
        x('Falta ____ para el pan.', 'harina', 'Falta farinha para o pão.'),
        x('Tienes ____ en la nariz.', 'harina', 'Você está com farinha no nariz.'),
        x('Mezcla dos tazas de ____.', 'harina', 'Misture duas xícaras de farinha.', 'i'),
      ],
    }),
    s('arroz', 'noun', {
      definition: 'grano blanco que se cuece en agua',
      definitionPt: 'grão branco que se cozinha em água',
      translationPt: 'arroz', english: 'rice', gender: 'm', topics: ['food'],
      examples: [
        x('El ____ se quemó.', 'arroz', 'O arroz queimou.', 'pp'),
        x('Me sirve más ____, por favor.', 'arroz', 'Sirva-me mais arroz, por favor.'),
        x('Mi abuela lava el ____ tres veces.', 'arroz', 'Minha avó lava o arroz três vezes.'),
      ],
    }),
    s('cebolla', 'noun', {
      definition: 'verdura que hace llorar al cortarla',
      definitionPt: 'verdura que faz chorar ao cortar',
      translationPt: 'cebola', english: 'onion', gender: 'f', topics: ['food'],
      examples: [
        x('Lloro cuando corto ____.', 'cebolla', 'Choro quando corto cebola.'),
        x('Sin ____, por favor.', 'cebolla', 'Sem cebola, por favor.'),
        x('Las ____ moradas son más dulces.', 'cebollas', 'As cebolas roxas são mais doces.'),
      ],
    }),
    s('ajo', 'noun', {
      definition: 'bulbo blanco de olor fuerte que da sabor',
      definitionPt: 'bulbo branco de cheiro forte que dá sabor',
      translationPt: 'alho', english: 'garlic', gender: 'm', topics: ['food'],
      examples: [
        x('Pon dos dientes de ____.', 'ajo', 'Ponha dois dentes de alho.', 'i'),
        x('Huele a ____ toda la casa.', 'ajo', 'A casa toda está com cheiro de alho.'),
        x('Vende ____ en la esquina.', 'ajos', 'Vende alhos na esquina.'),
      ],
    }),
    s('tomate', 'noun', {
      definition: 'fruto rojo que se usa en salsas y ensaladas',
      definitionPt: 'fruto vermelho que se usa em molhos e saladas',
      translationPt: 'tomate', english: 'tomato', gender: 'm', topics: ['food'],
      examples: [
        x('El ____ nació en América.', 'tomate', 'O tomate nasceu na América.', 'pp'),
        x('Compra ____ maduros.', 'tomates', 'Compre tomates maduros.', 'i'),
        x('Se puso rojo como un ____.', 'tomate', 'Ficou vermelho como um tomate.', 'pp'),
      ],
      note: 'No centro do México: jitomate é o vermelho, e tomate é o verde.',
    }),
    s('limón', 'noun', {
      definition: 'fruta ácida, amarilla o verde',
      definitionPt: 'fruta azeda, amarela ou verde',
      translationPt: 'limão', english: 'lemon, lime', gender: 'm', topics: ['food'],
      examples: [
        x('Le pongo ____ a todo.', 'limón', 'Ponho limão em tudo.'),
        x('Los ____ están baratos.', 'limones', 'Os limões estão baratos.'),
        x('Un té con ____, por favor.', 'limón', 'Um chá com limão, por favor.'),
      ],
    }),
    s('naranja', 'noun', {
      definition: 'fruta redonda y dulce con mucho jugo',
      definitionPt: 'fruta redonda e doce com muito suco',
      translationPt: 'laranja', english: 'orange', gender: 'f', topics: ['food'],
      examples: [
        x('Me comí tres ____.', 'naranjas', 'Comi três laranjas.', 'pp'),
        x('Pela la ____ con los dedos.', 'naranja', 'Descasca a laranja com os dedos.'),
        x('La ____ de aquí es muy dulce.', 'naranja', 'A laranja daqui é muito doce.'),
      ],
    }),
    s('salsa', 'noun', {
      definition: 'líquido con sabor que se pone en la comida; también, baile',
      definitionPt: 'líquido com sabor que se põe na comida; também, dança',
      translationPt: 'molho; salsa', english: 'sauce; salsa', gender: 'f', topics: ['food', 'hobbies'],
      examples: [
        x('Cuidado, la ____ verde es peor.', 'salsa', 'Cuidado, o molho verde é pior.'),
        x('Hay cinco ____ en la mesa.', 'salsas', 'Tem cinco molhos na mesa.'),
        x('Bailan ____ los viernes.', 'salsa', 'Dançam salsa às sextas.'),
      ],
      note: 'Falso amigo: a salsinha é perejil.',
    }),
    s('sopa', 'noun', {
      definition: 'comida líquida y caliente',
      definitionPt: 'comida líquida e quente',
      translationPt: 'sopa', english: 'soup', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ quema.', 'sopa', 'A sopa está queimando.'),
        x('Con este frío quiero ____.', 'sopa', 'Com este frio eu quero sopa.'),
        x('Probamos dos ____ de la región.', 'sopas', 'Provamos duas sopas da região.'),
      ],
    }),
    s('ensalada', 'noun', {
      definition: 'plato frío de verduras',
      definitionPt: 'prato frio de verduras',
      translationPt: 'salada', english: 'salad', gender: 'f', topics: ['food'],
      examples: [
        x('Pido una ____ y me arrepiento.', 'ensalada', 'Peço uma salada e me arrependo.'),
        x('La ____ lleva aguacate.', 'ensalada', 'A salada leva abacate.'),
        x('Las ____ son de entrada.', 'ensaladas', 'As saladas são de entrada.'),
      ],
    }),
    s('postre', 'noun', {
      definition: 'dulce que se come al final',
      definitionPt: 'doce que se come no final',
      translationPt: 'sobremesa', english: 'dessert', gender: 'm', topics: ['food'],
      examples: [
        x('De ____ hay flan.', 'postre', 'De sobremesa tem pudim.'),
        x('Siempre guardo espacio para el ____.', 'postre', 'Sempre guardo espaço para a sobremesa.'),
        x('Los ____ son de la suegra.', 'postres', 'As sobremesas são da sogra.'),
      ],
      note: 'Falso amigo: sobremesa, em espanhol, é o bate-papo à mesa depois de comer.',
    }),
    s('galleta', 'noun', {
      definition: 'dulce pequeño, seco y plano',
      definitionPt: 'doce pequeno, seco e chato',
      translationPt: 'biscoito, bolacha', english: 'cookie, cracker', gender: 'f', topics: ['food'],
      examples: [
        x('Se comió todas las ____.', 'galletas', 'Comeu todos os biscoitos.', 'pp'),
        x('¿Quieres una ____?', 'galleta', 'Quer um biscoito?'),
        x('Moja la ____ en la leche.', 'galleta', 'Molha o biscoito no leite.'),
      ],
    }),
    s('miel', 'noun', {
      definition: 'líquido dulce que hacen las abejas',
      definitionPt: 'líquido doce que as abelhas fazem',
      translationPt: 'mel', english: 'honey', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ de Chiapas es oscura.', 'miel', 'O mel de Chiapas é escuro.'),
        x('Endulza el té con ____.', 'miel', 'Adoça o chá com mel.'),
        x('Una cucharada de ____ para la tos.', 'miel', 'Uma colherada de mel para a tosse.'),
      ],
    }),
    s('mantequilla', 'noun', {
      definition: 'grasa de leche que se pone en el pan',
      definitionPt: 'gordura de leite que se põe no pão',
      translationPt: 'manteiga', english: 'butter', gender: 'f', topics: ['food'],
      examples: [
        x('Pan con ____ y café.', 'mantequilla', 'Pão com manteiga e café.'),
        x('Se derrite la ____.', 'mantequilla', 'A manteiga está derretendo.'),
        x('Usa poca ____.', 'mantequilla', 'Use pouca manteiga.', 'i'),
      ],
      note: 'Manteca na Argentina; no México, manteca é banha de porco.',
    }),
    s('crema', 'noun', {
      definition: 'parte grasa de la leche; también, producto para la piel',
      definitionPt: 'parte gorda do leite; também, produto para a pele',
      translationPt: 'creme; pomada', english: 'cream', gender: 'f', topics: ['food', 'health'],
      examples: [
        x('Los tacos llevan ____.', 'crema', 'Os tacos levam creme.'),
        x('Ponte ____ en las manos.', 'crema', 'Passe creme nas mãos.', 'i'),
        x('Probé dos ____ y ninguna sirve.', 'cremas', 'Testei dois cremes e nenhum serve.', 'pp'),
      ],
    }),
    s('jugo', 'noun', {
      definition: 'líquido de la fruta',
      definitionPt: 'líquido da fruta',
      translationPt: 'suco', english: 'juice', gender: 'm', topics: ['food'],
      examples: [
        x('Un ____ de naranja sin hielo.', 'jugo', 'Um suco de laranja sem gelo.'),
        x('El ____ del limón arde en la herida.', 'jugo', 'O suco do limão arde na ferida.'),
        x('Venden ____ naturales.', 'jugos', 'Vendem sucos naturais.'),
      ],
      note: 'Na Espanha, zumo.',
    }),
    s('salchicha', 'noun', {
      definition: 'carne picada en forma de tubo',
      definitionPt: 'carne moída em forma de tubo',
      translationPt: 'salsicha', english: 'sausage', gender: 'f', topics: ['food'],
      examples: [
        x('Los niños piden ____.', 'salchichas', 'As crianças pedem salsichas.'),
        x('El perro robó una ____.', 'salchicha', 'O cachorro roubou uma salsicha.', 'pp'),
        x('La ____ se rompió en la sartén.', 'salchicha', 'A salsicha estourou na frigideira.', 'pp'),
      ],
    }),
    s('receta', 'noun', {
      definition: 'instrucciones para cocinar; también, papel del médico',
      definitionPt: 'instruções para cozinhar; também, papel do médico',
      translationPt: 'receita', english: 'recipe; prescription', gender: 'f', topics: ['food', 'health'],
      examples: [
        x('La ____ es de mi bisabuela.', 'receta', 'A receita é da minha bisavó.'),
        x('Sin ____ no se lo venden.', 'receta', 'Sem receita não vendem.'),
        x('Guarda sus ____ en un cuaderno.', 'recetas', 'Guarda as receitas em um caderno.'),
      ],
    }),
    s('ingrediente', 'noun', {
      definition: 'cada cosa que lleva una comida',
      definitionPt: 'cada coisa que vai em uma comida',
      translationPt: 'ingrediente', english: 'ingredient', gender: 'm', topics: ['food'],
      examples: [
        x('El mole tiene veinte ____.', 'ingredientes', 'O mole tem vinte ingredientes.'),
        x('Falta un ____ secreto.', 'ingrediente', 'Falta um ingrediente secreto.'),
        x('Compra los ____ en el mercado.', 'ingredientes', 'Compre os ingredientes no mercado.', 'i'),
      ],
    }),
    s('horno', 'noun', {
      definition: 'aparato cerrado para asar o hacer pan',
      definitionPt: 'aparelho fechado para assar ou fazer pão',
      translationPt: 'forno', english: 'oven', gender: 'm', topics: ['home', 'food'],
      examples: [
        x('El pan está en el ____.', 'horno', 'O pão está no forno.'),
        x('Apaga el ____ antes de salir.', 'horno', 'Desligue o forno antes de sair.', 'i'),
        x('Los ____ de barro dan mejor sabor.', 'hornos', 'Os fornos de barro dão mais sabor.'),
      ],
    }),
    s('olla', 'noun', {
      definition: 'recipiente hondo para cocer comida',
      definitionPt: 'recipiente fundo para cozinhar comida',
      translationPt: 'panela', english: 'pot', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('La ____ de frijoles pesa mucho.', 'olla', 'A panela de feijão pesa muito.'),
        x('Tapa la ____ y espera.', 'olla', 'Tampe a panela e espere.', 'i'),
        x('Cuelgan las ____ en la pared.', 'ollas', 'Penduram as panelas na parede.'),
      ],
    }),
    s('sartén', 'noun', {
      definition: 'recipiente plano con mango para cocinar en aceite',
      definitionPt: 'recipiente raso com cabo para cozinhar no óleo',
      translationPt: 'frigideira', english: 'frying pan', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('Calienta la ____ con aceite.', 'sartén', 'Esquente a frigideira com óleo.', 'i'),
        x('Se pegó el huevo en la ____.', 'sartén', 'O ovo grudou na frigideira.', 'pp'),
        x('Compró dos ____ nuevas.', 'sartenes', 'Comprou duas frigideiras novas.', 'pp'),
      ],
      note: 'É feminino na Espanha e masculino em boa parte da América: la sartén / el sartén.',
    }),
    s('cuchara', 'noun', {
      definition: 'cubierto para la comida líquida',
      definitionPt: 'talher para a comida líquida',
      translationPt: 'colher', english: 'spoon', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('Falta una ____ en la mesa.', 'cuchara', 'Falta uma colher na mesa.'),
        x('Come el flan con ____.', 'cuchara', 'Come o pudim com colher.'),
        x('Las ____ son de madera.', 'cucharas', 'As colheres são de madeira.'),
      ],
    }),
    s('tenedor', 'noun', {
      definition: 'cubierto con puntas para pinchar la comida',
      definitionPt: 'talher com pontas para espetar a comida',
      translationPt: 'garfo', english: 'fork', gender: 'm', topics: ['home', 'food'],
      examples: [
        x('El ____ va a la izquierda.', 'tenedor', 'O garfo fica à esquerda.'),
        x('Los tacos no se comen con ____.', 'tenedor', 'Taco não se come com garfo.'),
        x('Trae cuatro ____, por favor.', 'tenedores', 'Traga quatro garfos, por favor.', 'i'),
      ],
    }),
    s('lata', 'noun', {
      definition: 'recipiente de metal para bebidas o comida',
      definitionPt: 'recipiente de metal para bebidas ou comida',
      translationPt: 'lata', english: 'can', gender: 'f', topics: ['food'],
      examples: [
        x('Abre una ____ de atún.', 'lata', 'Abra uma lata de atum.', 'i'),
        x('Recoge ____ en la playa.', 'latas', 'Recolhe latas na praia.'),
        x('La ____ de chiles es de la abuela.', 'lata', 'A lata de pimentas é da vovó.'),
      ],
      note: '¡Qué lata! = que chatice!',
    }),
    s('kilo', 'noun', {
      definition: 'mil gramos',
      definitionPt: 'mil gramas',
      translationPt: 'quilo', english: 'kilo', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Deme un ____ de tomates.', 'kilo', 'Me dê um quilo de tomates.', 'i'),
        x('Bajó cinco ____ en un mes.', 'kilos', 'Perdeu cinco quilos em um mês.', 'pp'),
        x('El ____ de queso está caro.', 'kilo', 'O quilo do queijo está caro.'),
      ],
    }),
    s('cocinero', 'noun', {
      definition: 'persona que prepara la comida',
      definitionPt: 'pessoa que prepara a comida',
      translationPt: 'cozinheiro', english: 'cook, chef', gender: 'm', topics: ['work', 'food'],
      examples: [
        x('El ____ no comparte su secreto.', 'cocinero', 'O cozinheiro não conta o segredo dele.'),
        x('Los ____ comen al final.', 'cocineros', 'Os cozinheiros comem no final.'),
        x('Mi padre es ____ en un barco.', 'cocinero', 'Meu pai é cozinheiro em um navio.'),
      ],
    }),
    s('menú', 'noun', {
      definition: 'lista de platos de un restaurante',
      definitionPt: 'lista de pratos de um restaurante',
      translationPt: 'cardápio, menu', english: 'menu', gender: 'm', topics: ['food'],
      examples: [
        x('¿Nos trae el ____?', 'menú', 'Pode trazer o cardápio?'),
        x('El ____ cambia cada día.', 'menú', 'O cardápio muda a cada dia.'),
        x('Hay dos ____: con carne y sin carne.', 'menús', 'Há dois menus: com carne e sem carne.'),
      ],
      note: 'Na Espanha, a lista é la carta; menú del día é o prato feito com entrada e sobremesa.',
    }),
    s('pastel', 'noun', {
      definition: 'dulce grande que se come en los cumpleaños',
      definitionPt: 'doce grande que se come nos aniversários',
      translationPt: 'bolo', english: 'cake', gender: 'm', topics: ['food'],
      examples: [
        x('El ____ tiene tres pisos.', 'pastel', 'O bolo tem três andares.'),
        x('Sopla las velas del ____.', 'pastel', 'Assopre as velas do bolo.', 'i'),
        x('Hace ____ para bodas.', 'pasteles', 'Faz bolos para casamentos.'),
      ],
      note: 'Falso amigo: pastel não é o da feira. Bolo é tarta na Espanha e torta em boa parte da América do Sul.',
    }),
    s('pimienta', 'noun', {
      definition: 'polvo negro que da sabor a la comida',
      definitionPt: 'pó preto que dá sabor à comida',
      translationPt: 'pimenta-do-reino', english: 'pepper', gender: 'f', topics: ['food'],
      examples: [
        x('Sal y ____, nada más.', 'pimienta', 'Sal e pimenta-do-reino, só isso.'),
        x('Demasiada ____ me hace estornudar.', 'pimienta', 'Pimenta-do-reino demais me faz espirrar.'),
        x('Muele la ____ sobre la carne.', 'pimienta', 'Moa a pimenta-do-reino sobre a carne.', 'i'),
      ],
      note: 'A pimenta ardida é chile (México), ají (América do Sul) ou guindilla (Espanha).',
    }),
    s('alimento', 'noun', {
      definition: 'lo que comemos para vivir',
      definitionPt: 'o que comemos para viver',
      translationPt: 'alimento', english: 'food', gender: 'm', topics: ['food'],
      examples: [
        x('El maíz es el ____ principal.', 'alimento', 'O milho é o alimento principal.'),
        x('Los ____ frescos duran poco.', 'alimentos', 'Os alimentos frescos duram pouco.'),
        x('Reparten ____ a las familias.', 'alimentos', 'Distribuem alimentos às famílias.'),
      ],
    }),
    s('hambriento', 'adjective', {
      definition: 'con muchas ganas de comer',
      definitionPt: 'com muita vontade de comer',
      translationPt: 'faminto', english: 'hungry', topics: ['food', 'health'],
      examples: [
        x('Llegamos ____ al mercado.', 'hambrientos', 'Chegamos famintos ao mercado.'),
        x('El gato parece ____.', 'hambriento', 'O gato parece faminto.'),
        x('Es una niña siempre ____.', 'hambrienta', 'É uma menina sempre faminta.'),
      ],
      note: 'No dia a dia se diz tengo hambre.',
    }),
    s('frito', 'adjective', {
      definition: 'cocinado en aceite muy caliente',
      definitionPt: 'cozido em óleo muito quente',
      translationPt: 'frito', english: 'fried', topics: ['food'],
      examples: [
        x('Quiero un huevo ____.', 'frito', 'Quero um ovo frito.'),
        x('Las papas ____ se enfrían.', 'fritas', 'As batatas fritas estão esfriando.'),
        x('Venden plátanos ____.', 'fritos', 'Vendem bananas fritas.'),
      ],
    }),
    s('ácido', 'adjective', {
      definition: 'con sabor como el limón',
      definitionPt: 'com sabor como o do limão',
      translationPt: 'ácido, azedo', english: 'sour, acidic', topics: ['food'],
      examples: [
        x('El limón es muy ____.', 'ácido', 'O limão é muito azedo.'),
        x('Me gustan las manzanas ____.', 'ácidas', 'Gosto das maçãs ácidas.'),
        x('Tiene un humor ____.', 'ácido', 'Tem um humor ácido.'),
      ],
    }),
    s('amargo', 'adjective', {
      definition: 'con sabor como el café sin azúcar',
      definitionPt: 'com sabor como o do café sem açúcar',
      translationPt: 'amargo', english: 'bitter', topics: ['food'],
      antonym: ['dulce', 'doce'],
      examples: [
        x('El chocolate puro es ____.', 'amargo', 'O chocolate puro é amargo.'),
        x('Fue una despedida ____.', 'amarga', 'Foi uma despedida amarga.', 'pp'),
        x('Toma tés ____ para el hígado.', 'amargos', 'Toma chás amargos para o fígado.'),
      ],
    }),
    s('picante', 'adjective', {
      definition: 'que quema en la boca',
      definitionPt: 'que queima na boca',
      translationPt: 'picante, apimentado', english: 'spicy', topics: ['food'],
      examples: [
        x('¿Es muy ____?', 'picante', 'É muito apimentado?'),
        x('No como nada ____.', 'picante', 'Não como nada apimentado.'),
        x('Las salsas ____ están aparte.', 'picantes', 'Os molhos picantes ficam à parte.'),
      ],
      note: 'Falso amigo: caliente é quente de temperatura; picante arde.',
    }),
    s('tierno', 'adjective', {
      definition: 'blando, fácil de cortar; también, cariñoso',
      definitionPt: 'macio, fácil de cortar; também, carinhoso',
      translationPt: 'macio; terno, meigo', english: 'tender', topics: ['food', 'feelings'],
      examples: [
        x('La carne está muy ____.', 'tierna', 'A carne está muito macia.'),
        x('Es un abuelo ____.', 'tierno', 'É um avô carinhoso.'),
        x('Usa los brotes ____.', 'tiernos', 'Usa os brotos macios.'),
      ],
    }),
    s('hervir', 'verb', {
      definition: 'hacer burbujas un líquido por el calor',
      definitionPt: 'um líquido fazer bolhas por causa do calor',
      translationPt: 'ferver', english: 'to boil', topics: ['food'],
      examples: [
        x('El agua ya ____.', 'hierve', 'A água já está fervendo.'),
        x('____ los huevos diez minutos.', 'Hierve', 'Ferva os ovos por dez minutos.', 'i'),
        x('____ la leche y se derramó.', 'Hirvió', 'O leite ferveu e derramou.', 'pp'),
      ],
    }),
    s('freír', 'verb', {
      definition: 'cocinar en aceite muy caliente',
      definitionPt: 'cozinhar em óleo muito quente',
      translationPt: 'fritar', english: 'to fry', topics: ['food'],
      examples: [
        x('Mi tía ____ pescado en la calle.', 'fríe', 'Minha tia frita peixe na rua.'),
        x('Voy a ____ unos plátanos.', 'freír', 'Vou fritar umas bananas.', 'inf'),
        x('Las señoras ____ tortillas.', 'fríen', 'As senhoras fritam tortilhas.'),
      ],
    }),
    s('consumir', 'verb', {
      definition: 'usar o comer algo hasta gastarlo',
      definitionPt: 'usar ou comer algo até gastar',
      translationPt: 'consumir', english: 'to consume', topics: ['food', 'money'],
      examples: [
        x('____ mucho café.', 'Consumimos', 'Consumimos muito café.'),
        x('La vela se ____ en la noche.', 'consumió', 'A vela se consumiu durante a noite.', 'pp'),
        x('Es mejor ____ productos locales.', 'consumir', 'É melhor consumir produtos locais.', 'inf'),
      ],
    }),
    s('pelar', 'verb', {
      definition: 'quitar la piel a una fruta o verdura',
      definitionPt: 'tirar a casca de uma fruta ou verdura',
      translationPt: 'descascar', english: 'to peel', topics: ['food'],
      examples: [
        x('____ las papas, por favor.', 'Pela', 'Descasque as batatas, por favor.', 'i'),
        x('Ella ____ veinte naranjas.', 'peló', 'Ela descascou vinte laranjas.', 'pp'),
        x('Me estoy quemando: se me ____ la espalda.', 'pela', 'Estou me queimando: minhas costas estão descascando.'),
      ],
    }),
    s('enfriar', 'verb', {
      definition: 'bajar la temperatura de algo',
      definitionPt: 'baixar a temperatura de algo',
      translationPt: 'esfriar, gelar', english: 'to cool, to chill', topics: ['food'],
      antonym: ['calentar', 'esquentar'],
      examples: [
        x('Deja ____ el pastel.', 'enfriar', 'Deixe o bolo esfriar.', 'inf'),
        x('Se ____ la sopa, ¡a comer!', 'enfría', 'A sopa está esfriando, vamos comer!'),
        x('____ las cervezas en el río.', 'Enfrié', 'Gelei as cervejas no rio.', 'pp'),
      ],
    }),
    s('revolver', 'verb', {
      definition: 'mover algo en círculos con una cuchara; también, buscar moviéndolo todo',
      definitionPt: 'mexer algo em círculos com uma colher; também, procurar mexendo em tudo',
      translationPt: 'mexer, revirar', english: 'to stir; to rummage', topics: ['food', 'actions'],
      examples: [
        x('____ la salsa sin parar.', 'Revuelve', 'Mexa o molho sem parar.', 'i'),
        x('____ todos los cajones.', 'Revolvió', 'Revirou todas as gavetas.', 'pp'),
        x('La cocinera ____ el chocolate con un palo.', 'revuelve', 'A cozinheira mexe o chocolate com um pau.'),
      ],
      note: 'Ovos mexidos = huevos revueltos.',
    }),
    s('tragar', 'verb', {
      definition: 'hacer pasar la comida por la garganta',
      definitionPt: 'fazer a comida passar pela garganta',
      translationPt: 'engolir', english: 'to swallow', topics: ['health', 'food'],
      examples: [
        x('Me duele al ____.', 'tragar', 'Dói quando engulo.', 'inf'),
        x('El niño ____ una semilla.', 'tragó', 'O menino engoliu uma semente.', 'pp'),
        x('Mastica bien antes, no ____ entero.', 'tragues', 'Mastigue bem antes, não engula inteiro.', 's'),
      ],
    }),
    s('masticar', 'verb', {
      definition: 'romper la comida con los dientes',
      definitionPt: 'quebrar a comida com os dentes',
      translationPt: 'mastigar', english: 'to chew', topics: ['food'],
      examples: [
        x('____ despacio.', 'Mastica', 'Mastigue devagar.', 'i'),
        x('Los abuelos ____ con cuidado.', 'mastican', 'Os avós mastigam com cuidado.'),
        x('____ el chile y lloré.', 'Mastiqué', 'Mastiguei a pimenta e chorei.', 'pp'),
      ],
    }),
    s('chupar', 'verb', {
      definition: 'sacar líquido o sabor con los labios y la lengua',
      definitionPt: 'tirar líquido ou sabor com os lábios e a língua',
      translationPt: 'chupar', english: 'to suck', topics: ['food'],
      examples: [
        x('El bebé se ____ el dedo.', 'chupa', 'O bebê chupa o dedo.'),
        x('____ un caramelo de miel.', 'Chupa', 'Chupe uma bala de mel.', 'i'),
        x('Los mosquitos ____ sangre.', 'chupan', 'Os mosquitos chupam sangue.'),
      ],
      note: 'No México, chupar também é "beber álcool" (informal).',
    }),
    s('mezcla', 'noun', {
      definition: 'resultado de juntar varias cosas',
      definitionPt: 'resultado de juntar várias coisas',
      translationPt: 'mistura', english: 'mixture', gender: 'f', topics: ['food', 'descriptions'],
      examples: [
        x('La ____ queda espesa.', 'mezcla', 'A mistura fica grossa.'),
        x('Es una ____ de maya y español.', 'mezcla', 'É uma mistura de maia e espanhol.'),
        x('Las ____ de café llevan nombre.', 'mezclas', 'As misturas de café têm nome.'),
      ],
    }),
    s('chile', 'noun', {
      definition: 'fruto pequeño que quema en la boca',
      definitionPt: 'fruto pequeno que queima na boca',
      translationPt: 'pimenta (ardida)', english: 'chili pepper', gender: 'm', topics: ['food'],
      examples: [
        x('Este ____ no pica tanto.', 'chile', 'Esta pimenta não arde tanto.'),
        x('En México hay más de sesenta ____.', 'chiles', 'No México há mais de sessenta pimentas.'),
        x('¿Con ____ o sin nada?', 'chile', 'Com pimenta ou sem nada?'),
      ],
      note: 'Mesma palavra do país (Chile, com maiúscula). Ají na América do Sul, guindilla na Espanha.',
    }),
  ],
  ...sanCristobalDeLasCasasTalk,
}
