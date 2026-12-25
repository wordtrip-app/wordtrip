import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · dejar.

export const dejarChallenge: WildcardChallenge = {
  id: 'es:wild:dejar',
  verb: 'dejar',
  about: 'Largar o emprego, emprestar a caneta… e dejar de, dejar caer, dejarse llevar.',
  fromRoute: [
    fromRoute('es:dejar:v:1', [
      ['¿Dónde ____ el coche? No lo veo.', 'dejaste', 'Onde você deixou o carro? Não estou vendo.', 'pp'],
      ['Mis padres no me ____ tener perro.', 'dejan', 'Meus pais não me deixam ter cachorro.'],
      ['Puede ____ su abrigo en la entrada.', 'dejar', 'Pode deixar seu casaco na entrada.', 'inf'],
    ]),
    fromRoute('es:dejar-plantado:expr:1', [
      ['Esperé una hora en el restaurante: me ____.', 'dejó plantado', 'Esperei uma hora no restaurante: ela me deu o bolo.', 'pp'],
      ['Si me ____ otra vez, no te llamo más.', 'dejas plantado', 'Se você me der o bolo outra vez, não te ligo mais.'],
      ['Nunca voy a ____ a un amigo.', 'dejar plantado', 'Nunca vou dar o bolo num amigo.', 'inf'],
    ]),
    fromRoute('es:dejar-en-visto:expr:1', [
      ['Le escribí un poema y me ____.', 'dejó en visto', 'Escrevi um poema para ela e ela me deixou no vácuo.', 'pp'],
      ['Mi jefe me ____ cuando pido un aumento.', 'deja en visto', 'Meu chefe me deixa no vácuo quando peço aumento.'],
      ['Es feo ____ a tu madre.', 'dejar en visto', 'É feio deixar a sua mãe no vácuo.', 'inf'],
    ]),
  ],
  senses: [
    wild('dejar', 'A2', 'largar, terminar com', 'to quit, to leave', 'abandonar un trabajo, unos estudios o a una pareja', 'abandonar um trabalho, um curso ou um namoro', [
      ['Su novia lo ____ por mensaje.', 'dejó', 'A namorada terminou com ele por mensagem.', 'pp'],
      ['Voy a ____ el trabajo y viajar un año.', 'dejar', 'Vou largar o trabalho e viajar um ano.', 'inf'],
      ['Muchos alumnos ____ la carrera en el segundo año.', 'dejan', 'Muitos alunos largam a faculdade no segundo ano.'],
    ], { n: 2 }),
    wild('dejar', 'A2', 'emprestar', 'to lend', 'dar algo a alguien por un tiempo, para que luego lo devuelva', 'dar algo a alguém por um tempo, para que depois devolva', [
      ['¿Me ____ tu bolígrafo un momento?', 'dejas', 'Você me empresta a caneta um momento?', 'p', { accepted: ['prestas'] }],
      ['Mi hermana me ____ su coche los domingos.', 'deja', 'Minha irmã me empresta o carro dela aos domingos.', 'p', { accepted: ['presta'] }],
      ['Le ____ cien euros y nunca me los devolvió.', 'dejé', 'Emprestei cem euros a ele e ele nunca me devolveu.', 'pp', { accepted: ['presté'] }],
    ], { n: 3, note: 'Uso da Espanha; na América, prestar.' }),
    wild('dejar de', 'A2', 'parar de', 'to stop, to quit', 'no hacer más algo que hacías', 'não fazer mais algo que você fazia', [
      ['Por fin ____ llover y salió el sol.', 'dejó de', 'Enfim parou de chover e saiu o sol.', 'pp'],
      ['¡____ gritar, que el bebé duerme!', 'Deja de', 'Para de gritar, que o bebê está dormindo!', 'i'],
      ['Hace un mes que ____ fumar.', 'dejé de', 'Faz um mês que parei de fumar.', 'pp'],
    ], { note: 'No deja de llover = não para de chover.' }),
    wild('dejar un mensaje', 'A2', 'deixar um recado', 'to leave a message', 'decir o escribir algo para una persona que no está', 'dizer ou escrever algo para uma pessoa que não está', [
      ['La doctora no está. ¿Quiere ____?', 'dejar un mensaje', 'A médica não está. Quer deixar um recado?', 'inf'],
      ['Llamé dos veces y ____ en el contestador.', 'dejé un mensaje', 'Liguei duas vezes e deixei um recado na secretária eletrônica.', 'pp'],
      ['Tu madre ____ para ti en la recepción.', 'dejó un mensaje', 'Sua mãe deixou um recado para você na recepção.', 'pp'],
    ]),
    wild('dejar propina', 'A2', 'dar gorjeta', 'to leave a tip, to tip', 'dar un poco más al pagar, para el camarero', 'dar um pouco mais ao pagar, para o garçom', [
      ['En este país casi todos ____ en los restaurantes.', 'dejan propina', 'Neste país quase todos dão gorjeta nos restaurantes.'],
      ['Nos atendieron mal y no ____.', 'dejamos propina', 'Nos atenderam mal e não demos gorjeta.', 'pp'],
      ['Perdone, ¿es normal ____ aquí?', 'dejar propina', 'Desculpe, é normal dar gorjeta aqui?', 'inf'],
    ], { topics: ['food'] }),
    wild('dejar caer', 'B1', 'deixar cair, soltar', 'to drop', 'soltar algo que tenías en la mano, y va al suelo', 'soltar algo que estava na mão, e vai ao chão', [
      ['Se asustó y ____ el vaso.', 'dejó caer', 'Ela se assustou e deixou cair o copo.', 'pp'],
      ['No ____ las bolsas: hay huevos.', 'dejes caer', 'Não deixe cair as sacolas: tem ovos.', 's'],
      ['El árbol ____ sus hojas en otoño.', 'deja caer', 'A árvore solta as folhas no outono.'],
    ]),
    wild('dejar en paz', 'B1', 'deixar em paz', 'to leave alone', 'no molestar más a alguien', 'não incomodar mais alguém', [
      ['Estoy trabajando: ¿por qué no me ____?', 'dejas en paz', 'Estou trabalhando: por que você não me deixa em paz?'],
      ['No me ____ hasta que le compré el helado.', 'dejó en paz', 'Não me deixou em paz até eu comprar o sorvete.', 'pp'],
      ['Los periodistas no lo ____ ni en vacaciones.', 'dejan en paz', 'Os jornalistas não o deixam em paz nem nas férias.'],
    ]),
    wild('dejar claro', 'B1', 'deixar claro', 'to make clear', 'decir algo de manera que nadie tenga dudas', 'dizer algo de um jeito que ninguém tenha dúvidas', [
      ['Quiero ____ que yo no fui.', 'dejar claro', 'Quero deixar claro que não fui eu.', 'inf'],
      ['El jefe ____ que nadie sale antes.', 'dejó claro', 'O chefe deixou claro que ninguém sai antes.', 'pp'],
      ['El contrato ____ quién paga los daños.', 'deja claro', 'O contrato deixa claro quem paga os danos.'],
    ]),
    wild('dejar para mañana', 'B1', 'deixar para amanhã', 'to put off until tomorrow', 'no hacer hoy lo que puedes hacer hoy', 'não fazer hoje o que pode fazer hoje', [
      ['No ____ lo que es urgente.', 'dejes para mañana', 'Não deixe para amanhã o que é urgente.', 's'],
      ['Mi compañero siempre ____ los platos sucios.', 'deja para mañana', 'Meu colega sempre deixa para amanhã a louça suja.'],
      ['Esta decisión no se puede ____.', 'dejar para mañana', 'Esta decisão não se pode deixar para amanhã.', 'inf'],
    ], { topics: ['time'] }),
    wild('dejar boquiabierto', 'B2', 'deixar de boca aberta', 'to amaze, to leave speechless', 'causar una sorpresa enorme a alguien', 'causar uma surpresa enorme a alguém', [
      ['El mago me ____ con su truco.', 'dejó boquiabierto', 'O mágico me deixou de boca aberta com o truque.', 'pp'],
      ['La ciudad de noche siempre me ____.', 'deja boquiabierto', 'A cidade à noite sempre me deixa de boca aberta.'],
      ['Tus ideas me ____.', 'dejan boquiabierto', 'Suas ideias me deixam de boca aberta.'],
    ], { note: 'Combina com a pessoa: la dejó boquiabierta, nos dejó boquiabiertos.' }),
    wild('dejar en ridículo', 'B2', 'ridicularizar, fazer passar vergonha', 'to make a fool of', 'hacer que otros se rían de alguien', 'fazer os outros rirem de alguém', [
      ['Contó mi secreto y me ____.', 'dejó en ridículo', 'Contou meu segredo e me fez passar vergonha.', 'pp'],
      ['Le encanta ____ a sus compañeros.', 'dejar en ridículo', 'Adora ridicularizar os colegas.', 'inf'],
      ['Si me ____ otra vez, me voy.', 'dejas en ridículo', 'Se você me fizer passar vergonha outra vez, vou embora.'],
    ]),
    wild('dejar a un lado', 'B2', 'deixar de lado', 'to set aside', 'no pensar en algo por un tiempo', 'não pensar em algo por um tempo', [
      ['Vamos a ____ las diferencias y trabajar juntos.', 'dejar a un lado', 'Vamos deixar de lado as diferenças e trabalhar juntos.', 'inf'],
      ['Por una vez, ____ su orgullo y pidió ayuda.', 'dejó a un lado', 'Por uma vez, deixou de lado o orgulho e pediu ajuda.', 'pp'],
      ['Si ____ el precio, es la mejor casa.', 'dejamos a un lado', 'Se deixarmos de lado o preço, é a melhor casa.'],
    ]),
    wild('dejarse llevar', 'B2', 'deixar-se levar', 'to let yourself go, to get carried away', 'actuar según lo que sientes, sin control', 'agir conforme o que sente, sem controle', [
      ['Me ____ por la música y bailé hasta las tres.', 'dejé llevar', 'Me deixei levar pela música e dancei até as três.', 'pp'],
      ['Se ____ por la rabia y dijo cosas feas.', 'dejó llevar', 'Deixou-se levar pela raiva e disse coisas feias.', 'pp'],
      ['No te ____ por las apariencias.', 'dejes llevar', 'Não se deixe levar pelas aparências.', 's'],
    ]),
    wild('dejar mucho que desear', 'B2', 'deixar muito a desejar', 'to leave a lot to be desired', 'tener menos calidad de la esperada', 'ter menos qualidade do que se esperava', [
      ['El hotel era caro y ____.', 'dejaba mucho que desear', 'O hotel era caro e deixava muito a desejar.', 'im'],
      ['La limpieza de este bar ____.', 'deja mucho que desear', 'A limpeza deste bar deixa muito a desejar.'],
      ['Tus notas ____ este año.', 'dejan mucho que desear', 'Suas notas deixam muito a desejar este ano.'],
    ], { note: 'Aqui é que, não "a": deja mucho que desear.' }),
    wild('dejar con la palabra en la boca', 'B2', 'deixar falando sozinho', 'to walk off mid-sentence', 'irse o colgar cuando el otro todavía habla', 'ir embora ou desligar quando o outro ainda fala', [
      ['Colgó el teléfono y me ____.', 'dejó con la palabra en la boca', 'Desligou o telefone e me deixou falando sozinho.', 'pp'],
      ['No me ____: escúchame.', 'dejes con la palabra en la boca', 'Não me deixe falando sozinho: me escute.', 's'],
      ['Siempre se va y nos ____.', 'deja con la palabra en la boca', 'Ele sempre vai embora e nos deixa falando sozinhos.'],
    ], { note: 'Ao pé da letra, "com a palavra na boca".' }),
  ],
}
