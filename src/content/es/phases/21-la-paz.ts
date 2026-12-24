import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 21: La Paz. A capital in the clouds: work, business, public services, politics and the news
// of the day.

const s = spanishSense('A2')

export const phase21: Phase = {
  id: 'es:a2:09',
  number: 21,
  cefr: 'A2',
  city: 'La Paz',
  region: 'Bolívia',
  arrival: 'O motorhome fica lá em cima, em El Alto, e você desce de teleférico até o centro de La Paz, passando por cima de feiras, escritórios e passeatas. Aqui se fala de trabalho, dinheiro e política sem perder o fôlego.',
  senses: [
    s('contratar', 'verb', {
      definition: 'dar trabajo a alguien',
      definitionPt: 'dar trabalho a alguém',
      translationPt: 'contratar', english: 'to hire', topics: ['work'],
      antonym: ['despedir', 'demitir'],
      examples: [
        x('La empresa ____ a veinte personas.', 'contrató', 'A empresa contratou vinte pessoas.', 'pp'),
        x('Yo ____ a un guía para mañana.', 'contrato', 'Eu contrato um guia para amanhã.'),
        x('En Navidad las tiendas ____ a más gente.', 'contratan', 'No Natal as lojas contratam mais gente.'),
      ],
    }),
    s('atender', 'verb', {
      definition: 'ayudar a un cliente o a un enfermo; también, escuchar con interés',
      definitionPt: 'ajudar um cliente ou um doente; também, escutar com interesse',
      translationPt: 'atender', english: 'to serve, to attend to', topics: ['work'],
      examples: [
        x('Doña Remedios ____ su puesto desde las cinco.', 'atiende', 'Dona Remedios atende na banca dela desde as cinco.'),
        x('¿Ya lo ____, señor?', 'atienden', 'O senhor já está sendo atendido?'),
        x('El médico me ____ muy bien.', 'atendió', 'O médico me atendeu muito bem.', 'pp'),
      ],
      note: 'Atender o telefone é contestar (Espanha, México) ou atender (Argentina, Bolívia).',
    }),
    s('cobrar', 'verb', {
      definition: 'pedir o recibir dinero por algo',
      definitionPt: 'pedir ou receber dinheiro por algo',
      translationPt: 'cobrar; receber', english: 'to charge; to get paid', topics: ['money', 'work'],
      antonym: ['pagar', 'pagar'],
      examples: [
        x('¿Cuánto ____ usted por la carrera?', 'cobra', 'Quanto o senhor cobra pela corrida?'),
        x('Los maestros ____ a fin de mes.', 'cobran', 'Os professores recebem no fim do mês.'),
        x('Me ____ dos veces el almuerzo.', 'cobraron', 'Eles me cobraram o almoço duas vezes.', 'pp'),
      ],
    }),
    s('ahorrar', 'verb', {
      definition: 'guardar dinero para después',
      definitionPt: 'guardar dinheiro para depois',
      translationPt: 'economizar, poupar', english: 'to save (money)', topics: ['money'],
      antonym: ['gastar', 'gastar'],
      examples: [
        x('Yo ____ un poco cada mes.', 'ahorro', 'Eu economizo um pouco todo mês.'),
        x('Con esta lámpara ____ energía.', 'ahorramos', 'Com esta lâmpada economizamos energia.'),
        x('Mi hija ____ para una bicicleta.', 'ahorró', 'Minha filha economizou para uma bicicleta.', 'pp'),
      ],
      note: 'Salvar dinheiro não existe: é ahorrar.',
    }),
    s('entregar', 'verb', {
      definition: 'dar algo a la persona que lo espera',
      definitionPt: 'dar algo à pessoa que espera',
      translationPt: 'entregar', english: 'to hand in, to deliver', topics: ['work', 'actions'],
      examples: [
        x('Un chico ____ el pan en bicicleta.', 'entrega', 'Um rapaz entrega o pão de bicicleta.'),
        x('Ayer ____ los papeles en la oficina.', 'entregué', 'Ontem entreguei os papéis no escritório.', 'pp'),
        x('Las tiendas ____ a domicilio.', 'entregan', 'As lojas entregam em casa.'),
      ],
    }),
    s('firmar', 'verb', {
      definition: 'escribir nuestro nombre en un papel oficial',
      definitionPt: 'escrever o nosso nome em um papel oficial',
      translationPt: 'assinar', english: 'to sign', topics: ['work'],
      examples: [
        x('El director no ____ nada sin leer.', 'firma', 'O diretor não assina nada sem ler.'),
        x('¿Dónde ____, señorita?', 'firmo', 'Onde eu assino, senhorita?'),
        x('Los dos presidentes ____ la paz.', 'firmaron', 'Os dois presidentes assinaram a paz.', 'pp'),
      ],
      note: 'Assinar uma revista é suscribirse. Assinatura do nome é firma.',
    }),
    s('votar', 'verb', {
      definition: 'elegir a un candidato en las elecciones',
      definitionPt: 'escolher um candidato nas eleições',
      translationPt: 'votar', english: 'to vote', topics: ['people'],
      examples: [
        x('En Bolivia la gente ____ los domingos.', 'vota', 'Na Bolívia as pessoas votam aos domingos.'),
        x('Mi abuelo ____ por primera vez a los cuarenta.', 'votó', 'Meu avô votou pela primeira vez aos quarenta.', 'pp'),
        x('Yo nunca ____ sin leer las propuestas.', 'voto', 'Eu nunca voto sem ler as propostas.'),
      ],
    }),
    s('exigir', 'verb', {
      definition: 'pedir algo con fuerza porque es un derecho',
      definitionPt: 'pedir algo com força porque é um direito',
      translationPt: 'exigir', english: 'to demand', topics: ['work', 'communication'],
      synonyms: { pedir: 'pedir' },
      examples: [
        x('Los trabajadores ____ mejores horarios.', 'exigen', 'Os trabalhadores exigem melhores horários.'),
        x('Yo ____ una explicación.', 'exijo', 'Eu exijo uma explicação.'),
        x('Mi jefe ____ demasiado.', 'exigía', 'Meu chefe exigia demais.', 'im'),
      ],
    }),
    s('reunirse', 'verb', {
      definition: 'estar varias personas juntas para hablar',
      definitionPt: 'estar várias pessoas juntas para conversar',
      translationPt: 'reunir-se', english: 'to meet, to get together', topics: ['work', 'people'],
      examples: [
        x('Los vecinos se ____ cada lunes.', 'reúnen', 'Os vizinhos se reúnem toda segunda.'),
        x('Ayer me ____ con el director.', 'reuní', 'Ontem me reuni com o diretor.', 'pp'),
        x('La familia se ____ en Navidad.', 'reúne', 'A família se reúne no Natal.'),
      ],
      note: 'Repare no acento do presente: reúno, reúnes, reúne.',
    }),
    s('aumentar', 'verb', {
      definition: 'hacer o ser más grande',
      definitionPt: 'tornar ou ficar maior',
      translationPt: 'aumentar', english: 'to increase', topics: ['money', 'work'],
      synonyms: { subir: 'subir' }, antonym: ['reducir', 'reduzir'],
      examples: [
        x('Los precios ____ cada semana.', 'aumentan', 'Os preços aumentam toda semana.'),
        x('El tráfico ____ con la lluvia.', 'aumentó', 'O trânsito aumentou com a chuva.', 'pp'),
        x('Quieren ____ el precio del pan.', 'aumentar', 'Querem aumentar o preço do pão.', 'inf'),
      ],
    }),
    s('reducir', 'verb', {
      definition: 'hacer más pequeño o usar menos',
      definitionPt: 'tornar menor ou usar menos',
      translationPt: 'reduzir', english: 'to reduce', topics: ['money', 'work'],
      antonym: ['aumentar', 'aumentar'],
      examples: [
        x('El teleférico ____ el tráfico.', 'reduce', 'O teleférico reduz o trânsito.'),
        x('Yo ____ mis gastos en enero.', 'reduzco', 'Eu reduzo os meus gastos em janeiro.'),
        x('La fábrica ____ el horario.', 'redujo', 'A fábrica reduziu o horário.', 'pp'),
      ],
    }),
    s('controlar', 'verb', {
      definition: 'mirar que todo esté bien; también, tener algo bajo nuestro poder',
      definitionPt: 'ver se tudo está bem; também, ter algo sob nosso poder',
      translationPt: 'controlar', english: 'to control, to check', topics: ['work'],
      examples: [
        x('Un policía ____ la entrada.', 'controla', 'Um policial controla a entrada.'),
        x('No ____ bien mi respiración a esta altura.', 'controlo', 'Não controlo bem a respiração nesta altitude.'),
        x('Las cámaras ____ las estaciones.', 'controlan', 'As câmeras controlam as estações.'),
      ],
    }),
    s('apoyar', 'verb', {
      definition: 'ayudar a alguien o estar de su lado; también, poner una cosa sobre otra',
      definitionPt: 'ajudar alguém ou estar do lado dele; também, pôr uma coisa sobre outra',
      translationPt: 'apoiar', english: 'to support', topics: ['people', 'actions'],
      synonyms: { ayudar: 'ajudar' },
      examples: [
        x('Mis padres siempre me ____.', 'apoyan', 'Meus pais sempre me apoiam.'),
        x('Yo ____ tu idea.', 'apoyo', 'Eu apoio a sua ideia.'),
        x('El pintor ____ la escalera en la pared.', 'apoyó', 'O pintor apoiou a escada na parede.', 'pp'),
      ],
    }),
    s('luchar', 'verb', {
      definition: 'hacer un gran esfuerzo por algo, o pelear',
      definitionPt: 'fazer um grande esforço por algo, ou brigar',
      translationPt: 'lutar', english: 'to fight', topics: ['people', 'actions'],
      synonyms: { pelear: 'brigar' },
      examples: [
        x('Las mujeres ____ por el voto.', 'lucharon', 'As mulheres lutaram pelo voto.', 'pp'),
        x('Yo ____ contra el sueño en las reuniones.', 'lucho', 'Eu luto contra o sono nas reuniões.'),
        x('Las cholitas ____ los domingos en El Alto.', 'luchan', 'As cholitas lutam aos domingos em El Alto.'),
      ],
    }),
    s('utilizar', 'verb', {
      definition: 'hacer algo con una cosa para un fin',
      definitionPt: 'fazer algo com uma coisa para um fim',
      translationPt: 'utilizar', english: 'to use', topics: ['actions', 'work'],
      synonyms: { usar: 'usar' },
      examples: [
        x('Miles de personas ____ el teleférico.', 'utilizan', 'Milhares de pessoas utilizam o teleférico.'),
        x('Yo ____ una tarjeta para el transporte.', 'utilizo', 'Eu utilizo um cartão para o transporte.'),
        x('Antes ____ llamas para llevar la carga.', 'utilizaban', 'Antes utilizavam lhamas para levar a carga.', 'im'),
      ],
    }),
    s('mediante', 'preposition', {
      definition: 'por medio de, con la ayuda de',
      definitionPt: 'por meio de, com a ajuda de',
      translationPt: 'por meio de, mediante', english: 'by means of', topics: ['communication'],
      examples: [
        x('Se paga ____ tarjeta.', 'mediante', 'Paga-se por meio de cartão.', 'p', { wrong: ['entre', 'sin', 'hacia'] }),
        x('Eligen al alcalde ____ el voto.', 'mediante', 'Escolhem o prefeito por meio do voto.', 'p', { wrong: ['hasta', 'sin', 'contra'] }),
        x('Se comunican ____ gestos.', 'mediante', 'Eles se comunicam por meio de gestos.', 'p', { wrong: ['durante', 'sin', 'desde'] }),
      ],
    }),
    s('gratis', 'adverb', {
      definition: 'sin pagar nada',
      definitionPt: 'sem pagar nada',
      translationPt: 'de graça, grátis', english: 'for free', topics: ['money'],
      examples: [
        x('Los niños viajan ____.', 'gratis', 'As crianças viajam de graça.'),
        x('Hoy los museos abren ____.', 'gratis', 'Hoje os museus abrem de graça.'),
        x('Mi primo me cortó el pelo ____.', 'gratis', 'Meu primo cortou o meu cabelo de graça.', 'pp'),
      ],
    }),
    s('prácticamente', 'adverb', {
      definition: 'casi del todo',
      definitionPt: 'quase de todo',
      translationPt: 'praticamente', english: 'practically', topics: ['descriptions'],
      synonyms: { casi: 'quase' },
      examples: [
        x('La plaza está ____ vacía.', 'prácticamente', 'A praça está praticamente vazia.'),
        x('Vivo ____ en la oficina.', 'prácticamente', 'Moro praticamente no escritório.'),
        x('El trabajo está ____ terminado.', 'prácticamente', 'O trabalho está praticamente terminado.'),
      ],
    }),
    s('igualmente', 'adverb', {
      definition: 'también, de la misma manera',
      definitionPt: 'também, da mesma maneira',
      translationPt: 'igualmente', english: 'likewise', topics: ['communication'],
      examples: [
        x('—¡Buen fin de semana! —____.', 'Igualmente', '— Bom fim de semana! — Igualmente.'),
        x('Los dos barrios son ____ bonitos.', 'igualmente', 'Os dois bairros são igualmente bonitos.'),
        x('—Mucho gusto. —____, señora.', 'Igualmente', '— Muito prazer. — Igualmente, senhora.'),
      ],
    }),
    s('político', 'adjective', {
      definition: 'que tiene que ver con el gobierno',
      definitionPt: 'que tem a ver com o governo',
      translationPt: 'político', english: 'political', topics: ['people', 'work'],
      examples: [
        x('Hay una crisis ____ en el país.', 'política', 'Há uma crise política no país.'),
        x('No discuto temas ____ en la mesa.', 'políticos', 'Não discuto temas políticos à mesa.'),
        x('Es un discurso muy ____.', 'político', 'É um discurso muito político.'),
      ],
      note: 'Família: hermano político é "cunhado" (o mais comum é cuñado).',
    }),
    s('social', 'adjective', {
      definition: 'que tiene que ver con la gente y cómo vive',
      definitionPt: 'que tem a ver com as pessoas e como vivem',
      translationPt: 'social', english: 'social', topics: ['people'],
      examples: [
        x('Trabaja en un proyecto ____.', 'social', 'Trabalha em um projeto social.'),
        x('Paso mucho tiempo en las redes ____.', 'sociales', 'Passo muito tempo nas redes sociais.'),
        x('Tiene una vida ____ muy activa.', 'social', 'Tem uma vida social muito ativa.'),
      ],
    }),
    s('económico', 'adjective', {
      definition: 'que tiene que ver con el dinero; también, barato',
      definitionPt: 'que tem a ver com o dinheiro; também, barato',
      translationPt: 'econômico', english: 'economic; cheap', topics: ['money'],
      synonyms: { barato: 'barato' },
      examples: [
        x('Buscamos un hotel ____.', 'económico', 'Procuramos um hotel econômico.'),
        x('Tienen problemas ____.', 'económicos', 'Têm problemas econômicos.'),
        x('La situación ____ mejora.', 'económica', 'A situação econômica melhora.'),
      ],
    }),
    s('oficial', 'adjective', {
      definition: 'que viene del gobierno o de una autoridad',
      definitionPt: 'que vem do governo ou de uma autoridade',
      translationPt: 'oficial', english: 'official', topics: ['work'],
      examples: [
        x('Bolivia tiene treinta y siete lenguas ____.', 'oficiales', 'A Bolívia tem trinta e sete línguas oficiais.'),
        x('Es la página ____ del museo.', 'oficial', 'É a página oficial do museu.'),
        x('Necesito un papel ____ con sello.', 'oficial', 'Preciso de um papel oficial com carimbo.'),
      ],
    }),
    s('privado', 'adjective', {
      definition: 'que no es de todos, sino de una persona o empresa',
      definitionPt: 'que não é de todos, mas de uma pessoa ou empresa',
      translationPt: 'privado, particular', english: 'private', topics: ['places', 'work'],
      antonym: ['público', 'público'],
      examples: [
        x('Es una fiesta ____.', 'privada', 'É uma festa particular.'),
        x('Estudió en un colegio ____.', 'privado', 'Estudou em um colégio particular.', 'pp'),
        x('Sus mensajes son ____.', 'privados', 'As mensagens dele são privadas.'),
      ],
    }),
    s('legal', 'adjective', {
      definition: 'que la ley permite',
      definitionPt: 'que a lei permite',
      translationPt: 'legal (dentro da lei)', english: 'legal', topics: ['work'],
      antonym: ['ilegal', 'ilegal'],
      examples: [
        x('¿Es ____ vender aquí?', 'legal', 'É legal vender aqui?'),
        x('Necesitamos ayuda ____.', 'legal', 'Precisamos de ajuda jurídica.'),
        x('Los documentos son ____.', 'legales', 'Os documentos são legais.'),
      ],
      note: 'Falso amigo: "que legal!" é ¡qué bueno! ou ¡qué chévere!',
    }),
    s('nacional', 'adjective', {
      definition: 'que es de todo el país',
      definitionPt: 'que é de todo o país',
      translationPt: 'nacional', english: 'national', topics: ['places'],
      examples: [
        x('Hoy es fiesta ____.', 'nacional', 'Hoje é feriado nacional.'),
        x('Prefiero los productos ____.', 'nacionales', 'Prefiro os produtos nacionais.'),
        x('Cantan el himno ____.', 'nacional', 'Cantam o hino nacional.'),
      ],
    }),
    s('actual', 'adjective', {
      definition: 'de ahora, de este tiempo',
      definitionPt: 'de agora, deste tempo',
      translationPt: 'atual', english: 'current', topics: ['time'],
      examples: [
        x('El alcalde ____ es joven.', 'actual', 'O prefeito atual é jovem.'),
        x('Los precios ____ son muy altos.', 'actuales', 'Os preços atuais são muito altos.'),
        x('Mi trabajo ____ me gusta más.', 'actual', 'Gosto mais do meu trabalho atual.'),
      ],
    }),
    s('responsable', 'adjective', {
      definition: 'que cumple con lo que debe hacer',
      definitionPt: 'que cumpre com o que deve fazer',
      translationPt: 'responsável', english: 'responsible', topics: ['people', 'work'],
      antonym: ['irresponsable', 'irresponsável'],
      examples: [
        x('Mi hijo mayor es muy ____.', 'responsable', 'Meu filho mais velho é muito responsável.'),
        x('¿Quién es ____ de este desastre?', 'responsable', 'Quem é responsável por este desastre?'),
        x('Son empleados ____.', 'responsables', 'São funcionários responsáveis.'),
      ],
    }),
    s('profesional', 'adjective', {
      definition: 'que hace algo como trabajo, y lo hace bien',
      definitionPt: 'que faz algo como trabalho, e faz bem',
      translationPt: 'profissional', english: 'professional', topics: ['work'],
      examples: [
        x('Es una fotógrafa ____.', 'profesional', 'É uma fotógrafa profissional.'),
        x('Me dieron un consejo ____.', 'profesional', 'Me deram um conselho profissional.', 'pp'),
        x('Los músicos ____ practican a diario.', 'profesionales', 'Os músicos profissionais praticam todo dia.'),
      ],
    }),
    s('mercado', 'noun', {
      definition: 'lugar con muchos puestos donde se compra comida',
      definitionPt: 'lugar com muitas bancas onde se compra comida',
      translationPt: 'mercado, feira', english: 'market', gender: 'm', topics: ['places', 'money'],
      examples: [
        x('En el ____ de las Brujas venden amuletos.', 'Mercado', 'No Mercado das Bruxas vendem amuletos.'),
        x('Los ____ de aquí ocupan calles enteras.', 'mercados', 'As feiras daqui ocupam ruas inteiras.'),
        x('Compro la fruta en el ____.', 'mercado', 'Compro as frutas na feira.'),
      ],
      note: 'O supermercado é supermercado mesmo; mercado é mais a feira ou o mercadão.',
    }),
    s('negocio', 'noun', {
      definition: 'trabajo de comprar y vender; también, tienda',
      definitionPt: 'trabalho de comprar e vender; também, loja',
      translationPt: 'negócio', english: 'business', gender: 'm', topics: ['work', 'money'],
      examples: [
        x('Abrió un ____ de comida.', 'negocio', 'Abriu um negócio de comida.', 'pp'),
        x('Los ____ van bien este año.', 'negocios', 'Os negócios vão bem este ano.'),
        x('Mi ____ cierra a las ocho.', 'negocio', 'Minha loja fecha às oito.'),
      ],
      note: '"Um negócio" no sentido de "uma coisa" é una cosa.',
    }),
    s('cliente', 'noun', {
      definition: 'persona que compra en una tienda',
      definitionPt: 'pessoa que compra em uma loja',
      translationPt: 'cliente', english: 'customer', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ siempre tiene razón.', 'cliente', 'O cliente sempre tem razão.'),
        x('Tengo muchos ____ extranjeros.', 'clientes', 'Tenho muitos clientes estrangeiros.'),
        x('Un ____ dejó su paraguas aquí.', 'cliente', 'Um cliente deixou o guarda-chuva aqui.', 'pp'),
      ],
    }),
    s('vendedor', 'noun', {
      definition: 'persona que trabaja en una tienda o en la calle ofreciendo cosas',
      definitionPt: 'pessoa que trabalha em uma loja ou na rua oferecendo coisas',
      translationPt: 'vendedor', english: 'salesperson', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ me hace un descuento.', 'vendedor', 'O vendedor me faz um desconto.'),
        x('Los ____ llegan antes del amanecer.', 'vendedores', 'Os vendedores chegam antes do amanhecer.'),
        x('Fui ____ de zapatos.', 'vendedor', 'Fui vendedor de sapatos.', 'pp'),
      ],
    }),
    s('sueldo', 'noun', {
      definition: 'dinero que recibimos cada mes por trabajar',
      definitionPt: 'dinheiro que recebemos todo mês por trabalhar',
      translationPt: 'salário', english: 'salary', gender: 'm', topics: ['work', 'money'],
      synonyms: { salario: 'salário' },
      examples: [
        x('Mi ____ no llega a fin de mes.', 'sueldo', 'Meu salário não chega ao fim do mês.'),
        x('Subieron los ____ un poco.', 'sueldos', 'Aumentaram um pouco os salários.', 'pp'),
        x('Con mi primer ____ compré una radio.', 'sueldo', 'Com o meu primeiro salário comprei um rádio.', 'pp'),
      ],
    }),
    s('empleo', 'noun', {
      definition: 'trabajo por el que nos pagan',
      definitionPt: 'trabalho pelo qual nos pagam',
      translationPt: 'emprego', english: 'job, employment', gender: 'm', topics: ['work'],
      synonyms: { trabajo: 'trabalho' },
      examples: [
        x('Busco ____ como cocinero.', 'empleo', 'Procuro emprego como cozinheiro.'),
        x('La fábrica creó cien ____.', 'empleos', 'A fábrica criou cem empregos.', 'pp'),
        x('Perdió su ____ en marzo.', 'empleo', 'Perdeu o emprego em março.', 'pp'),
      ],
    }),
    s('trabajador', 'noun', {
      definition: 'persona que tiene un oficio y recibe un sueldo',
      definitionPt: 'pessoa que tem um ofício e recebe um salário',
      translationPt: 'trabalhador', english: 'worker', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Los ____ piden más descansos.', 'trabajadores', 'Os trabalhadores pedem mais pausas.'),
        x('Un ____ cayó de la escalera.', 'trabajador', 'Um trabalhador caiu da escada.', 'pp'),
        x('Cada ____ tiene su casco.', 'trabajador', 'Cada trabalhador tem o seu capacete.'),
      ],
    }),
    s('abogado', 'noun', {
      definition: 'persona que estudió las leyes y nos defiende',
      definitionPt: 'pessoa que estudou as leis e nos defende',
      translationPt: 'advogado', english: 'lawyer', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Necesito hablar con mi ____.', 'abogado', 'Preciso falar com o meu advogado.'),
        x('Los ____ leen el contrato.', 'abogados', 'Os advogados leem o contrato.'),
        x('Mi primo es ____ y vive ocupado.', 'abogado', 'Meu primo é advogado e vive ocupado.'),
      ],
    }),
    s('reunión', 'noun', {
      definition: 'momento en que varias personas hablan de trabajo o de otro tema',
      definitionPt: 'momento em que várias pessoas falam de trabalho ou de outro assunto',
      translationPt: 'reunião', english: 'meeting', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ es en el tercer piso.', 'reunión', 'A reunião é no terceiro andar.'),
        x('Odio las ____ largas.', 'reuniones', 'Odeio reuniões longas.'),
        x('Llegué tarde a la ____.', 'reunión', 'Cheguei atrasado à reunião.', 'pp'),
      ],
    }),
    s('documento', 'noun', {
      definition: 'papel oficial, como el pasaporte',
      definitionPt: 'papel oficial, como o passaporte',
      translationPt: 'documento', english: 'document', gender: 'm', topics: ['work'],
      examples: [
        x('Muestre su ____, por favor.', 'documento', 'Mostre o seu documento, por favor.'),
        x('Perdí todos mis ____.', 'documentos', 'Perdi todos os meus documentos.', 'pp'),
        x('Este ____ no tiene fecha.', 'documento', 'Este documento não tem data.'),
      ],
    }),
    s('firma', 'noun', {
      definition: 'nombre que escribimos a mano en un papel',
      definitionPt: 'nome que escrevemos à mão em um papel',
      translationPt: 'assinatura', english: 'signature', gender: 'f', topics: ['work'],
      examples: [
        x('Falta su ____ en la última página.', 'firma', 'Falta a sua assinatura na última página.'),
        x('Mi ____ cambia cada vez.', 'firma', 'Minha assinatura muda toda vez.'),
        x('Necesitan mil ____ para abrir el parque.', 'firmas', 'Precisam de mil assinaturas para abrir o parque.'),
      ],
      note: 'Falso amigo: a firma (empresa) é empresa.',
    }),
    s('impuesto', 'noun', {
      definition: 'dinero que pagamos al gobierno',
      definitionPt: 'dinheiro que pagamos ao governo',
      translationPt: 'imposto', english: 'tax', gender: 'm', topics: ['money'],
      examples: [
        x('El precio incluye los ____.', 'impuestos', 'O preço inclui os impostos.'),
        x('Hay un nuevo ____ al azúcar.', 'impuesto', 'Tem um novo imposto sobre o açúcar.'),
        x('Pagamos ____ todo el año.', 'impuestos', 'Pagamos impostos o ano todo.'),
      ],
    }),
    s('deuda', 'noun', {
      definition: 'dinero que debemos a alguien',
      definitionPt: 'dinheiro que devemos a alguém',
      translationPt: 'dívida', english: 'debt', gender: 'f', topics: ['money'],
      examples: [
        x('Tengo una ____ con el banco.', 'deuda', 'Tenho uma dívida com o banco.'),
        x('Por fin pagué mis ____.', 'deudas', 'Finalmente paguei as minhas dívidas.', 'pp'),
        x('La ____ del país es enorme.', 'deuda', 'A dívida do país é enorme.'),
      ],
    }),
    s('crisis', 'noun', {
      definition: 'momento muy difícil para un país o una persona',
      definitionPt: 'momento muito difícil para um país ou uma pessoa',
      translationPt: 'crise', english: 'crisis', gender: 'f', topics: ['money', 'work'],
      examples: [
        x('El país sale de la ____.', 'crisis', 'O país sai da crise.'),
        x('La ____ cerró muchas tiendas.', 'crisis', 'A crise fechou muitas lojas.', 'pp'),
        x('Tuvo una ____ a los cuarenta.', 'crisis', 'Teve uma crise aos quarenta.', 'pp'),
      ],
      note: 'Não muda no plural: la crisis, las crisis.',
    }),
    s('alcalde', 'noun', {
      definition: 'persona que gobierna una ciudad',
      definitionPt: 'pessoa que governa uma cidade',
      translationPt: 'prefeito', english: 'mayor', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ abrió la nueva línea.', 'alcalde', 'O prefeito inaugurou a nova linha.', 'pp'),
        x('Los ____ se reúnen en La Paz.', 'alcaldes', 'Os prefeitos se reúnem em La Paz.'),
        x('Mi tía escribió una carta al ____.', 'alcalde', 'Minha tia escreveu uma carta para o prefeito.', 'pp'),
      ],
    }),
    s('ciudadano', 'noun', {
      definition: 'persona que tiene derechos en un país',
      definitionPt: 'pessoa que tem direitos em um país',
      translationPt: 'cidadão', english: 'citizen', gender: 'm', topics: ['people'],
      examples: [
        x('Todo ____ puede votar.', 'ciudadano', 'Todo cidadão pode votar.'),
        x('Los ____ protestan en la plaza.', 'ciudadanos', 'Os cidadãos protestam na praça.'),
        x('Es ____ boliviano desde 2010.', 'ciudadano', 'É cidadão boliviano desde 2010.'),
      ],
    }),
    s('barrio', 'noun', {
      definition: 'cada una de las zonas de una ciudad',
      definitionPt: 'cada uma das áreas de uma cidade',
      translationPt: 'bairro', english: 'neighborhood', gender: 'm', topics: ['places'],
      examples: [
        x('Mi ____ está muy arriba.', 'barrio', 'Meu bairro fica muito no alto.'),
        x('Los ____ del sur son más cálidos.', 'barrios', 'Os bairros do sul são mais quentes.'),
        x('Conozco a todos en el ____.', 'barrio', 'Conheço todo mundo no bairro.'),
      ],
    }),
    s('servicio', 'noun', {
      definition: 'trabajo que se hace para la gente; también, el baño de un bar',
      definitionPt: 'trabalho feito para as pessoas; também, o banheiro de um bar',
      translationPt: 'serviço; banheiro', english: 'service; restroom', gender: 'm', topics: ['work', 'places'],
      examples: [
        x('El ____ en este bar es muy lento.', 'servicio', 'O serviço neste bar é muito lento.'),
        x('Los ____ están al fondo, a la izquierda.', 'servicios', 'Os banheiros ficam no fundo, à esquerda.'),
        x('El teleférico es un ____ público.', 'servicio', 'O teleférico é um serviço público.'),
      ],
    }),
    s('sociedad', 'noun', {
      definition: 'toda la gente que vive junta con las mismas reglas',
      definitionPt: 'todas as pessoas que vivem juntas com as mesmas regras',
      translationPt: 'sociedade', english: 'society', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ cambia muy rápido.', 'sociedad', 'A sociedade muda muito rápido.'),
        x('Queremos una ____ más justa.', 'sociedad', 'Queremos uma sociedade mais justa.'),
        x('Estudia las ____ antiguas.', 'sociedades', 'Estuda as sociedades antigas.'),
      ],
    }),
    s('gasto', 'noun', {
      definition: 'dinero que sale de nuestro bolsillo',
      definitionPt: 'dinheiro que sai do nosso bolso',
      translationPt: 'gasto, despesa', english: 'expense', gender: 'm', topics: ['money'],
      examples: [
        x('Escribo cada ____ en un cuaderno.', 'gasto', 'Escrevo cada gasto em um caderno.'),
        x('Este mes tuvimos muchos ____.', 'gastos', 'Este mês tivemos muitas despesas.', 'pp'),
        x('El alquiler es mi mayor ____.', 'gasto', 'O aluguel é o meu maior gasto.'),
      ],
    }),
    s('población', 'noun', {
      definition: 'toda la gente de un lugar',
      definitionPt: 'toda a gente de um lugar',
      translationPt: 'população', english: 'population', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ de El Alto es muy joven.', 'población', 'A população de El Alto é muito jovem.'),
        x('La mitad de la ____ vive en la capital.', 'población', 'Metade da população mora na capital.'),
        x('Las ____ del valle son pequeñas.', 'poblaciones', 'As povoações do vale são pequenas.'),
      ],
    }),
  ],
}
