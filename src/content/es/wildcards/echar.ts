import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · echar. The most Spanish of the eight: it has no single translation.

export const echarChallenge: WildcardChallenge = {
  id: 'es:wild:echar',
  verb: 'echar',
  about: 'Expulsar, chutar a idade, deitar-se… e echar una mano, echar la culpa, echarse atrás.',
  fromRoute: [
    fromRoute('es:echar:v:1', [
      ['Mi madre ____ sal al agua de la pasta.', 'echa', 'Minha mãe põe sal na água do macarrão.'],
      ['El niño ____ una moneda a la fuente y pidió un deseo.', 'echó', 'O menino jogou uma moeda na fonte e fez um pedido.', 'pp'],
      ['¿Quieres ____ limón al pescado?', 'echar', 'Quer pôr limão no peixe?', 'inf'],
    ]),
    fromRoute('es:echar-de-menos:expr:1', [
      ['Vivo en Madrid y ____ el mar.', 'echo de menos', 'Moro em Madri e sinto falta do mar.'],
      ['Mis hijos ____ a su perro.', 'echan de menos', 'Meus filhos sentem saudade do cachorro deles.'],
      ['El primer mes ____ la comida de casa.', 'echábamos de menos', 'No primeiro mês sentíamos falta da comida de casa.', 'im'],
    ]),
    fromRoute('es:echar-una-cabezada:expr:1', [
      ['Mi abuelo ____ después de comer.', 'echa una cabezada', 'Meu avô tira um cochilo depois do almoço.'],
      ['Conduces tú: yo voy a ____.', 'echar una cabezada', 'Você dirige: eu vou tirar um cochilo.', 'inf'],
      ['El vigilante ____ y no vio nada.', 'echó una cabezada', 'O vigia tirou um cochilo e não viu nada.', 'pp'],
    ]),
    fromRoute('es:echar-lenha-al-fuego:expr:1', [
      ['Ya están enfadados: no ____.', 'eches leña al fuego', 'Eles já estão bravos: não ponha lenha na fogueira.', 's'],
      ['La prensa ____ con cada titular.', 'echa leña al fuego', 'A imprensa põe lenha na fogueira a cada manchete.'],
      ['Mi cuñado contó el secreto y ____.', 'echó leña al fuego', 'Meu cunhado contou o segredo e pôs lenha na fogueira.', 'pp'],
    ]),
  ],
  senses: [
    wild('echar', 'B1', 'expulsar, mandar embora', 'to kick out, to fire', 'obligar a alguien a irse de un sitio o de su trabajo', 'obrigar alguém a sair de um lugar ou do trabalho', [
      ['Lo ____ del bar por gritar.', 'echaron', 'Expulsaram ele do bar por gritar.', 'pp'],
      ['Si llego tarde otra vez, me ____ del trabajo.', 'echan', 'Se eu chegar atrasado outra vez, me mandam embora do trabalho.'],
      ['El profesor va a ____ a los que hablen.', 'echar', 'O professor vai expulsar os que falarem.', 'inf'],
    ], { n: 2, topics: ['work'], note: 'Do trabalho também se diz despedir: me despidieron.' }),
    wild('echar', 'B2', 'dar, chutar (a idade)', 'to guess (an age)', 'calcular la edad de alguien por su aspecto', 'calcular a idade de alguém pela aparência', [
      ['¿Cuántos años me ____?', 'echas', 'Quantos anos você me dá?'],
      ['Yo le ____ unos cuarenta años.', 'echo', 'Eu dou a ele uns quarenta anos.'],
      ['Por la voz, todos le ____ veinte años.', 'echaban', 'Pela voz, todos davam vinte anos a ela.', 'im'],
    ], { n: 3, topics: ['people'], note: 'Coloquial, mais na Espanha.' }),
    wild('echarse', 'B1', 'deitar-se, esticar-se', 'to lie down', 'ponerse en horizontal para descansar un poco', 'pôr-se na horizontal para descansar um pouco', [
      ['Estoy cansado: me ____ un rato.', 'echo', 'Estou cansado: vou me deitar um pouco.'],
      ['El perro se ____ junto al fuego.', 'echa', 'O cachorro se deita junto do fogo.'],
      ['Nos ____ en la hierba a mirar las nubes.', 'echamos', 'Nós nos deitamos na grama para olhar as nuvens.', 'pp'],
    ]),
    wild('echar una mano', 'A2', 'dar uma mão, uma força', 'to lend a hand, to help out', 'ayudar a alguien en una tarea', 'ajudar alguém numa tarefa', [
      ['¿Me ____ con estas cajas?', 'echas una mano', 'Você me dá uma mão com estas caixas?'],
      ['Mis amigos me ____ con la mudanza.', 'echaron una mano', 'Meus amigos me deram uma força na mudança.', 'pp'],
      ['Mi vecina siempre está dispuesta a ____.', 'echar una mano', 'Minha vizinha está sempre disposta a dar uma mão.', 'inf'],
    ], { note: 'Na América, também dar una mano. Em inglês, a mesma imagem: to lend a hand.' }),
    wild('echar un vistazo', 'B1', 'dar uma olhada', 'to take a look', 'mirar algo rápido, sin detalle', 'olhar algo rápido, sem detalhe', [
      ['¿Puedes ____ a mi currículum?', 'echar un vistazo', 'Você pode dar uma olhada no meu currículo?', 'inf'],
      ['Yo ____ al periódico mientras desayuno.', 'echo un vistazo', 'Eu dou uma olhada no jornal enquanto tomo café.'],
      ['El mecánico ____ al motor y sonrió.', 'echó un vistazo', 'O mecânico deu uma olhada no motor e sorriu.', 'pp'],
    ]),
    wild('echar un ojo', 'B1', 'ficar de olho', 'to keep an eye on', 'vigilar algo o a alguien por un momento', 'vigiar algo ou alguém por um momento', [
      ['Voy al baño: ¿me ____ a la maleta?', 'echas un ojo', 'Vou ao banheiro: você fica de olho na minha mala?'],
      ['La vecina ____ a los niños mientras trabajo.', 'echa un ojo', 'A vizinha fica de olho nas crianças enquanto trabalho.'],
      ['Yo le ____ al horno cada diez minutos.', 'echo un ojo', 'Eu fico de olho no forno a cada dez minutos.'],
    ]),
    wild('echar la culpa', 'B1', 'pôr a culpa', 'to blame', 'decir que otro es el responsable de algo malo', 'dizer que outro é o responsável por algo ruim', [
      ['Rompió el vaso y le ____ al gato.', 'echó la culpa', 'Quebrou o copo e pôs a culpa no gato.', 'pp'],
      ['No me ____: yo no estaba.', 'eches la culpa', 'Não ponha a culpa em mim: eu não estava.', 's'],
      ['Llegas tarde y siempre le ____ al tráfico.', 'echas la culpa', 'Você chega tarde e sempre põe a culpa no trânsito.'],
    ]),
    wild('echar gasolina', 'B1', 'abastecer, pôr gasolina', 'to get gas', 'llenar el depósito del coche', 'encher o tanque do carro', [
      ['Paremos: hay que ____ antes del desierto.', 'echar gasolina', 'Vamos parar: é preciso abastecer antes do deserto.', 'inf'],
      ['Ayer ____ y me costó una fortuna.', 'eché gasolina', 'Ontem abasteci e me custou uma fortuna.', 'pp'],
      ['Mi tío siempre ____ en la misma estación.', 'echa gasolina', 'Meu tio sempre abastece no mesmo posto.'],
    ], { topics: ['transport'], note: 'Na Argentina, cargar nafta.' }),
    wild('echar la llave', 'B1', 'trancar, passar a chave', 'to lock the door', 'cerrar bien una puerta para que nadie entre', 'fechar bem uma porta para ninguém entrar', [
      ['Antes de dormir, mi padre ____.', 'echa la llave', 'Antes de dormir, meu pai tranca a porta.'],
      ['¿____ al salir? Hay ladrones en el barrio.', 'Echaste la llave', 'Você trancou a porta ao sair? Há ladrões no bairro.', 'pp'],
      ['Es la última en salir y olvidó ____.', 'echar la llave', 'Ela é a última a sair e esqueceu de trancar.', 'inf'],
    ], { topics: ['home'] }),
    wild('echar una carrera', 'B1', 'apostar corrida', 'to race', 'correr para ver quién llega primero', 'correr para ver quem chega primeiro', [
      ['¿____ hasta aquel árbol?', 'Echamos una carrera', 'Vamos apostar corrida até aquela árvore?'],
      ['Los niños ____ y ganó la pequeña.', 'echaron una carrera', 'As crianças apostaram corrida e a pequena ganhou.', 'pp'],
      ['Me encanta ____ con mi perro en la playa.', 'echar una carrera', 'Adoro apostar corrida com meu cachorro na praia.', 'inf'],
    ]),
    wild('echarse a', 'B2', 'desatar a, começar a', 'to burst out, to break into', 'empezar de golpe a llorar, reír o correr', 'começar de repente a chorar, rir ou correr', [
      ['Escuchó la noticia y se ____ llorar.', 'echó a', 'Ouviu a notícia e desatou a chorar.', 'pp', { accepted: ['puso a'] }],
      ['Al ver al perro, los gatos se ____ correr.', 'echaron a', 'Ao ver o cachorro, os gatos desataram a correr.', 'pp', { accepted: ['pusieron a'] }],
      ['Cada vez que cuenta ese chiste, me ____ reír.', 'echo a', 'Cada vez que ele conta essa piada, eu desato a rir.', 'p', { accepted: ['pongo a'] }],
    ], { note: 'Só com poucos verbos: llorar, reír, correr, volar, temblar. Para os outros, ponerse a.' }),
    wild('echar en cara', 'B2', 'jogar na cara', 'to throw it in your face', 'recordar a alguien un favor o un error para hacerlo sentir mal', 'lembrar a alguém um favor ou um erro para fazê-lo se sentir mal', [
      ['Mi suegra siempre me ____ lo que hizo por mí.', 'echa en cara', 'Minha sogra sempre me joga na cara o que fez por mim.'],
      ['Me ____ que no fui a su boda.', 'echó en cara', 'Ele jogou na minha cara que não fui ao casamento dele.', 'pp'],
      ['No está bien ____ los favores.', 'echar en cara', 'Não é bonito jogar os favores na cara.', 'inf'],
    ], { note: 'A mesma imagem nas três línguas.' }),
    wild('echarse atrás', 'B2', 'voltar atrás, dar para trás', 'to back out', 'cambiar de idea y no cumplir lo prometido', 'mudar de ideia e não cumprir o prometido', [
      ['Iba a casarse, pero se ____ el último día.', 'echó atrás', 'Ia se casar, mas deu para trás no último dia.', 'pp'],
      ['Lo prometiste: no te ____ ahora.', 'eches atrás', 'Você prometeu: não volte atrás agora.', 's'],
      ['Cuando el comprador ve el precio, se ____.', 'echa atrás', 'Quando o comprador vê o preço, volta atrás.'],
    ]),
    wild('echar raíces', 'B2', 'criar raízes', 'to put down roots', 'quedarse a vivir en un lugar y sentirlo propio', 'ficar morando num lugar e senti-lo como seu', [
      ['Vino por un mes y ____ en este pueblo.', 'echó raíces', 'Veio por um mês e criou raízes nesta cidadezinha.', 'pp'],
      ['Viajan siempre: no quieren ____.', 'echar raíces', 'Viajam sempre: não querem criar raízes.', 'inf'],
      ['Los inmigrantes ____ en el barrio del puerto.', 'echaron raíces', 'Os imigrantes criaram raízes no bairro do porto.', 'pp'],
    ], { note: 'A mesma imagem nas três línguas. Vale também para plantas.' }),
    wild('echar por tierra', 'B2', 'pôr por água abaixo', 'to ruin', 'destruir un plan o un trabajo', 'destruir um plano ou um trabalho', [
      ['La lluvia ____ nuestros planes.', 'echó por tierra', 'A chuva pôs nossos planos por água abaixo.', 'pp'],
      ['Un solo error puede ____ años de trabajo.', 'echar por tierra', 'Um só erro pode pôr anos de trabalho por água abaixo.', 'inf'],
      ['Esa foto ____ su versión de los hechos.', 'echa por tierra', 'Essa foto põe por água abaixo a versão dele dos fatos.'],
    ]),
    wild('echar la casa por la ventana', 'B2', 'gastar sem dó, fazer um festão', 'to go all out, to spare no expense', 'gastar muchísimo en una fiesta', 'gastar muitíssimo numa festa', [
      ['Para la boda de su hija, mis tíos ____.', 'echaron la casa por la ventana', 'Para o casamento da filha, meus tios gastaram sem dó.', 'pp'],
      ['Cada cumpleaños ____: orquesta y cien invitados.', 'echa la casa por la ventana', 'Todo aniversário ele faz um festão: orquestra e cem convidados.'],
      ['No hace falta ____: un pastel es suficiente.', 'echar la casa por la ventana', 'Não precisa gastar sem dó: um bolo basta.', 'inf'],
    ], { note: 'Ao pé da letra, "jogar a casa pela janela": quem ganhava na loteria fazia isso com os móveis velhos.' }),
  ],
}
