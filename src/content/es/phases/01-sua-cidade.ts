import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 1: the traveler's home city. The 50 senses are among the most frequent words of Spanish
// (verbs, connectors, everyday nouns), whatever the English course teaches. The sentences are
// original; at most half of them may repeat an idea of the English course (docs/08).

const s = spanishSense('A1')

export const phase01: Phase = {
  id: 'es:a1:01',
  number: 1,
  cefr: 'A1',
  city: 'Sua cidade',
  region: '',
  arrival: 'Nova viagem, novo idioma! Antes de pegar a estrada para o Nordeste, aprenda as 50 palavras que mais aparecem em qualquer conversa em espanhol.',
  senses: [
    // Verbs
    s('ser', 'verb', {
      definition: 'tener una identidad, un origen o una característica que no cambia',
      definitionPt: 'ter uma identidade, uma origem ou uma característica que não muda',
      translationPt: 'ser', english: 'to be', topics: ['actions'],
      examples: [
        x('Yo ____ de Brasil y ella es de Chile.', 'soy', 'Eu sou do Brasil e ela é do Chile.'),
        x('Mis abuelos ____ muy divertidos.', 'son', 'Meus avós são muito divertidos.'),
        x('¿De dónde ____ tú?', 'eres', 'De onde você é?'),
      ],
    }),
    s('estar', 'verb', {
      definition: 'encontrarse en un lugar o sentirse de una manera en este momento',
      definitionPt: 'encontrar-se em um lugar ou sentir-se de um jeito neste momento',
      translationPt: 'estar, ficar (em um lugar)', english: 'to be', topics: ['actions', 'places'],
      examples: [
        x('El baño ____ al final del pasillo.', 'está', 'O banheiro fica no fim do corredor.'),
        x('Hoy ____ cansado porque dormí poco.', 'estoy', 'Hoje estou cansado porque dormi pouco.'),
        x('Las llaves ____ en la mesa de la cocina.', 'están', 'As chaves estão na mesa da cozinha.'),
      ],
    }),
    s('haber', 'verb', {
      definition: 'existir en un lugar (se usa igual para una cosa o para muchas)',
      definitionPt: 'existir em um lugar (usa-se igual para uma coisa ou para muitas)',
      translationPt: 'haver, ter (existir)', english: 'there is, there are', topics: ['actions', 'places'],
      examples: [
        x('¿____ una farmacia cerca de aquí?', 'Hay', 'Tem uma farmácia aqui perto?'),
        x('En mi calle ____ tres panaderías.', 'hay', 'Na minha rua há três padarias.'),
        x('No ____ leche en la nevera.', 'hay', 'Não tem leite na geladeira.'),
      ],
    }),
    s('tener', 'verb', {
      definition: 'ser dueño de algo; también se usa para decir la edad',
      definitionPt: 'ser dono de algo; também se usa para dizer a idade',
      translationPt: 'ter', english: 'to have', topics: ['actions'],
      synonyms: { poseer: 'possuir' },
      examples: [
        x('Mi vecina ____ cuatro gatos y un loro.', 'tiene', 'Minha vizinha tem quatro gatos e um papagaio.'),
        x('Yo ____ veinte años.', 'tengo', 'Eu tenho vinte anos.'),
        x('¿Tú ____ hambre?', 'tienes', 'Você está com fome?'),
      ],
    }),
    s('hacer', 'verb', {
      definition: 'llevar a cabo una actividad o crear una cosa',
      definitionPt: 'realizar uma atividade ou criar uma coisa',
      translationPt: 'fazer', english: 'to do, to make', topics: ['actions'],
      synonyms: { realizar: 'realizar' },
      examples: [
        x('Mi papá ____ un arroz delicioso los domingos.', 'hace', 'Meu pai faz um arroz delicioso aos domingos.'),
        x('¿Qué ____ tú después del trabajo?', 'haces', 'O que você faz depois do trabalho?'),
        x('Yo nunca ____ ruido por la noche.', 'hago', 'Eu nunca faço barulho à noite.'),
      ],
    }),
    s('poder', 'verb', {
      definition: 'tener la capacidad o el permiso de hacer algo',
      definitionPt: 'ter a capacidade ou a permissão de fazer algo',
      translationPt: 'poder, conseguir', english: 'can', topics: ['actions'],
      examples: [
        x('¿____ usted cerrar la ventana, por favor?', 'Puede', 'O senhor pode fechar a janela, por favor?'),
        x('Yo no ____ dormir con tanta luz.', 'puedo', 'Eu não consigo dormir com tanta luz.'),
        x('Los niños ____ jugar en el patio.', 'pueden', 'As crianças podem brincar no quintal.'),
      ],
    }),
    s('decir', 'verb', {
      definition: 'comunicar algo con palabras',
      definitionPt: 'expressar algo com palavras',
      translationPt: 'dizer', english: 'to say, to tell', topics: ['communication'],
      synonyms: { expresar: 'expressar' },
      examples: [
        x('Mi abuela siempre ____ la verdad.', 'dice', 'Minha avó sempre diz a verdade.'),
        x('¿Cómo se ____ "saudade" en español?', 'dice', 'Como se diz "saudade" em espanhol?'),
        x('Yo te ____ la respuesta mañana.', 'digo', 'Eu te digo a resposta amanhã.'),
      ],
    }),
    s('ir', 'verb', {
      definition: 'moverse de aquí hacia otro lugar',
      definitionPt: 'mover-se daqui para outro lugar',
      translationPt: 'ir', english: 'to go', topics: ['actions', 'transport'],
      antonym: ['venir', 'vir'],
      examples: [
        x('Mis primos ____ al mercado en bicicleta.', 'van', 'Meus primos vão ao mercado de bicicleta.'),
        x('Yo ____ a la montaña este fin de semana.', 'voy', 'Eu vou para a montanha neste fim de semana.'),
        x('¿Nosotros ____ en tren o en autobús?', 'vamos', 'Nós vamos de trem ou de ônibus?'),
      ],
    }),
    s('ver', 'verb', {
      definition: 'percibir algo con los ojos',
      definitionPt: 'perceber algo com os olhos',
      translationPt: 'ver', english: 'to see', topics: ['actions'],
      synonyms: { mirar: 'olhar' },
      examples: [
        x('Desde mi balcón yo ____ el mar.', 'veo', 'Da minha varanda eu vejo o mar.'),
        x('El abuelo no ____ bien sin sus gafas.', 've', 'O vovô não vê bem sem os óculos.'),
        x('¿Tú ____ aquella estrella tan brillante?', 'ves', 'Você vê aquela estrela tão brilhante?'),
      ],
    }),
    s('dar', 'verb', {
      definition: 'poner algo en las manos de otra persona, como un regalo',
      definitionPt: 'pôr algo nas mãos de outra pessoa, como um presente',
      translationPt: 'dar', english: 'to give', topics: ['actions'],
      synonyms: { entregar: 'entregar' }, antonym: ['recibir', 'receber'],
      examples: [
        x('La profesora nos ____ un libro cada mes.', 'da', 'A professora nos dá um livro por mês.'),
        x('Yo le ____ agua al perro por la mañana.', 'doy', 'Eu dou água ao cachorro de manhã.'),
        x('Mis tíos siempre me ____ buenos consejos.', 'dan', 'Meus tios sempre me dão bons conselhos.'),
      ],
    }),
    s('saber', 'verb', {
      definition: 'tener una información en la mente o haber aprendido a hacer algo',
      definitionPt: 'ter uma informação na mente ou ter aprendido a fazer algo',
      translationPt: 'saber', english: 'to know', topics: ['actions'],
      antonym: ['ignorar', 'ignorar, não saber'],
      examples: [
        x('Yo no ____ su número de teléfono.', 'sé', 'Eu não sei o número de telefone dele.'),
        x('Mi hermana ____ nadar muy bien.', 'sabe', 'Minha irmã sabe nadar muito bem.'),
        x('¿Ustedes ____ a qué hora abre el museo?', 'saben', 'Vocês sabem a que horas abre o museu?'),
      ],
    }),
    s('querer', 'verb', {
      definition: 'tener ganas de algo; también, sentir cariño por alguien',
      definitionPt: 'desejar algo; também, sentir carinho por alguém',
      translationPt: 'querer; gostar de (alguém)', english: 'to want; to love', topics: ['feelings'],
      synonyms: { desear: 'desejar' },
      examples: [
        x('Yo ____ un café sin azúcar, por favor.', 'quiero', 'Eu quero um café sem açúcar, por favor.'),
        x('¿Tú ____ bailar esta canción?', 'quieres', 'Você quer dançar esta música?'),
        x('Los turistas ____ una foto con el payaso.', 'quieren', 'Os turistas querem uma foto com o palhaço.'),
      ],
    }),
    s('llegar', 'verb', {
      definition: 'alcanzar el lugar final de un viaje o camino',
      definitionPt: 'alcançar o lugar final de uma viagem ou caminho',
      translationPt: 'chegar', english: 'to arrive', topics: ['actions', 'transport'],
      antonym: ['salir', 'sair'],
      examples: [
        x('El tren ____ a las nueve en punto.', 'llega', 'O trem chega às nove em ponto.'),
        x('Yo siempre ____ temprano a las fiestas.', 'llego', 'Eu sempre chego cedo às festas.'),
        x('Los paquetes ____ por correo.', 'llegan', 'Os pacotes chegam pelo correio.'),
      ],
    }),
    s('hablar', 'verb', {
      definition: 'usar la voz para comunicarse o conocer un idioma',
      definitionPt: 'usar a voz para se comunicar ou conhecer um idioma',
      translationPt: 'falar', english: 'to speak, to talk', topics: ['communication'],
      synonyms: { conversar: 'conversar' }, antonym: ['callar', 'calar'],
      examples: [
        x('Mi jefa ____ tres idiomas.', 'habla', 'Minha chefe fala três idiomas.'),
        x('Yo ____ con mi mamá todas las noches.', 'hablo', 'Eu falo com a minha mãe todas as noites.'),
        x('Más despacio, por favor: ustedes ____ muy rápido.', 'hablan', 'Mais devagar, por favor: vocês falam muito rápido.'),
      ],
    }),
    s('vivir', 'verb', {
      definition: 'tener la casa en un lugar; estar con vida',
      definitionPt: 'ter a casa em um lugar; estar com vida',
      translationPt: 'morar; viver', english: 'to live', topics: ['actions', 'home'],
      synonyms: { habitar: 'habitar' }, antonym: ['morir', 'morrer'],
      examples: [
        x('Nosotros ____ en el tercer piso.', 'vivimos', 'Nós moramos no terceiro andar.'),
        x('Mi mejor amiga ____ cerca del puerto.', 'vive', 'Minha melhor amiga mora perto do porto.'),
        x('Las tortugas ____ muchísimos años.', 'viven', 'As tartarugas vivem muitíssimos anos.'),
      ],
    }),
    s('venir', 'verb', {
      definition: 'moverse hacia el lugar donde está la persona que habla',
      definitionPt: 'mover-se para o lugar onde está a pessoa que fala',
      translationPt: 'vir', english: 'to come', topics: ['actions', 'transport'],
      antonym: ['ir', 'ir'],
      examples: [
        x('Mi sobrino ____ a verme los sábados.', 'viene', 'Meu sobrinho vem me ver aos sábados.'),
        x('¿Ustedes ____ a mi cumpleaños?', 'vienen', 'Vocês vêm ao meu aniversário?'),
        x('Yo ____ a esta playa desde niño.', 'vengo', 'Eu venho a esta praia desde criança.'),
      ],
    }),
    s('llamarse', 'verb', {
      definition: 'tener un nombre',
      definitionPt: 'ter um nome',
      translationPt: 'chamar-se', english: 'to be called', topics: ['people', 'greetings'],
      examples: [
        x('Hola, me ____ Lucía. ¿Y tú?', 'llamo', 'Oi, eu me chamo Lucía. E você?'),
        x('¿Cómo te ____?', 'llamas', 'Como você se chama?'),
        x('El perro de Diego se ____ Trueno.', 'llama', 'O cachorro do Diego se chama Trovão.'),
      ],
    }),
    // Pronouns
    s('yo', 'pronoun', {
      definition: 'la persona que habla',
      definitionPt: 'a pessoa que fala',
      translationPt: 'eu', english: 'I', topics: ['people'],
      examples: [
        x('Ana cocina y ____ lavo los platos.', 'yo', 'A Ana cozinha e eu lavo a louça.', 'p', { wrong: ['tú', 'ella', 'usted'] }),
        x('—¿Quién quiere helado? —¡____!', 'Yo', '— Quem quer sorvete? — Eu!', 'p', { wrong: ['Con', 'Muy', 'Sin'] }),
        x('Mi hermano y ____ somos gemelos.', 'yo', 'Meu irmão e eu somos gêmeos.', 'p', { wrong: ['mucho', 'muy', 'sin'] }),
      ],
    }),
    s('tú', 'pronoun', {
      definition: 'la persona que escucha, cuando es un amigo o alguien de confianza',
      definitionPt: 'a pessoa que escuta, quando é um amigo ou alguém de confiança',
      translationPt: 'você, tu (informal)', english: 'you', topics: ['people'],
      synonyms: { vos: 'você (Argentina, Uruguai…)' },
      examples: [
        x('Yo pongo la mesa y ____ traes el pan.', 'tú', 'Eu ponho a mesa e você traz o pão.', 'p', { wrong: ['yo', 'usted', 'ella'] }),
        x('¿____ eres el nuevo vecino?', 'Tú', 'Você é o novo vizinho?', 'p', { wrong: ['Yo', 'Usted', 'Ella'] }),
        x('Marta corre más rápido que ____, amigo.', 'tú', 'A Marta corre mais rápido que você, amigo.', 'p', { wrong: ['muy', 'pero', 'hoy'] }),
      ],
    }),
    s('usted', 'pronoun', {
      definition: 'la persona que escucha, cuando la tratamos con respeto',
      definitionPt: 'a pessoa que escuta, quando a tratamos com respeito',
      translationPt: 'o senhor, a senhora', english: 'you (formal)', topics: ['people', 'greetings'],
      examples: [
        x('Buenos días, señora. ¿____ necesita ayuda?', 'Usted', 'Bom dia, senhora. A senhora precisa de ajuda?', 'p', { wrong: ['Tú', 'Yo', 'Nosotros'] }),
        x('Pase, doctor, este asiento es para ____.', 'usted', 'Entre, doutor, este lugar é para o senhor.', 'p', { wrong: ['yo', 'muy', 'pero'] }),
        x('Señor Ramos, ____ tiene una llamada.', 'usted', 'Senhor Ramos, o senhor tem uma ligação.', 'p', { wrong: ['tú', 'yo', 'nosotros'] }),
      ],
    }),
    // Small words
    s('y', 'conjunction', {
      definition: 'palabra que une dos cosas o dos ideas',
      definitionPt: 'palavra que une duas coisas ou duas ideias',
      translationPt: 'e', english: 'and', topics: ['communication'],
      examples: [
        x('Quiero pan ____ queso.', 'y', 'Quero pão e queijo.', 'p', { wrong: ['muy', 'pero', 'porque'] }),
        x('Tengo un hermano ____ dos hermanas.', 'y', 'Tenho um irmão e duas irmãs.', 'p', { wrong: ['sin', 'pero', 'porque'] }),
        x('Entra ____ cierra la puerta.', 'y', 'Entre e feche a porta.', 'i', { wrong: ['con', 'muy', 'porque'] }),
      ],
    }),
    s('pero', 'conjunction', {
      definition: 'palabra que une dos ideas opuestas',
      definitionPt: 'palavra que une duas ideias opostas',
      translationPt: 'mas', english: 'but', topics: ['communication'],
      examples: [
        x('El hotel es pequeño ____ cómodo.', 'pero', 'O hotel é pequeno, mas confortável.', 'p', { wrong: ['porque', 'con', 'sin'] }),
        x('Me gusta el picante, ____ hoy no quiero.', 'pero', 'Gosto de pimenta, mas hoje não quero.', 'p', { wrong: ['porque', 'con', 'muy'] }),
        x('Es tarde, ____ la tienda todavía está abierta.', 'pero', 'É tarde, mas a loja ainda está aberta.', 'p', { wrong: ['porque', 'sin', 'muy'] }),
      ],
    }),
    s('porque', 'conjunction', {
      definition: 'palabra que presenta la causa de algo',
      definitionPt: 'palavra que apresenta a causa de algo',
      translationPt: 'porque', english: 'because', topics: ['communication'],
      examples: [
        x('No salgo ____ está lloviendo.', 'porque', 'Não vou sair porque está chovendo.', 'p', { wrong: ['pero', 'sin', 'con'] }),
        x('El bebé llora ____ tiene sueño.', 'porque', 'O bebê chora porque está com sono.', 'p', { wrong: ['pero', 'con', 'muy'] }),
        x('Compro aquí ____ es más barato.', 'porque', 'Compro aqui porque é mais barato.', 'p', { wrong: ['pero', 'sin', 'con'] }),
      ],
    }),
    s('con', 'preposition', {
      definition: 'en compañía de alguien o usando algo',
      definitionPt: 'na companhia de alguém ou usando algo',
      translationPt: 'com', english: 'with', topics: ['communication'],
      antonym: ['sin', 'sem'],
      examples: [
        x('Voy al cine ____ mi novia.', 'con', 'Vou ao cinema com a minha namorada.', 'p', { wrong: ['sin', 'pero', 'muy'] }),
        x('Ella escribe ____ la mano izquierda.', 'con', 'Ela escreve com a mão esquerda.', 'p', { wrong: ['sin', 'muy', 'porque'] }),
        x('Un café ____ leche, por favor.', 'con', 'Um café com leite, por favor.', 'p', { wrong: ['muy', 'porque', 'más'] }),
      ],
    }),
    s('sin', 'preposition', {
      definition: 'indica que falta algo o alguien',
      definitionPt: 'indica que falta algo ou alguém',
      translationPt: 'sem', english: 'without', topics: ['communication'],
      antonym: ['con', 'com'],
      examples: [
        x('No puedo leer ____ mis gafas.', 'sin', 'Não consigo ler sem os meus óculos.', 'p', { wrong: ['con', 'pero', 'muy'] }),
        x('Quiero una hamburguesa ____ cebolla.', 'sin', 'Quero um hambúrguer sem cebola.', 'p', { wrong: ['con', 'muy', 'porque'] }),
        x('Es difícil vivir ____ amigos.', 'sin', 'É difícil viver sem amigos.', 'p', { wrong: ['con', 'más', 'muy'] }),
      ],
    }),
    // Adverbs
    s('muy', 'adverb', {
      definition: 'en un grado alto (va antes de un adjetivo o de otro adverbio)',
      definitionPt: 'em um grau alto (vai antes de um adjetivo ou de outro advérbio)',
      translationPt: 'muito (antes de adjetivo ou advérbio)', english: 'very', topics: ['descriptions'],
      examples: [
        x('La sopa está ____ caliente.', 'muy', 'A sopa está muito quente.'),
        x('Tu hija canta ____ bien.', 'muy', 'Sua filha canta muito bem.'),
        x('Este barrio es ____ tranquilo.', 'muy', 'Este bairro é muito tranquilo.'),
      ],
    }),
    s('más', 'adverb', {
      definition: 'en mayor cantidad o grado',
      definitionPt: 'em maior quantidade ou grau',
      translationPt: 'mais', english: 'more', topics: ['descriptions'],
      antonym: ['menos', 'menos'],
      examples: [
        x('¿Quieres ____ sopa?', 'más', 'Quer mais sopa?'),
        x('Mi maleta es ____ pesada que la tuya.', 'más', 'Minha mala é mais pesada que a sua.'),
        x('Necesito dos sillas ____.', 'más', 'Preciso de mais duas cadeiras.'),
      ],
    }),
    s('también', 'adverb', {
      definition: 'indica que algo es igual a lo que se dijo antes',
      definitionPt: 'indica que algo é igual ao que se disse antes',
      translationPt: 'também', english: 'also, too', topics: ['communication'],
      synonyms: { además: 'além disso' }, antonym: ['tampoco', 'também não'],
      examples: [
        x('Luis toca la guitarra y ____ el piano.', 'también', 'O Luis toca violão e também piano.'),
        x('Si tú vas a la playa, yo ____ voy.', 'también', 'Se você vai à praia, eu também vou.'),
        x('A mi perro ____ le gusta el queso.', 'también', 'Meu cachorro também gosta de queijo.'),
      ],
    }),
    s('ahora', 'adverb', {
      definition: 'en este momento',
      definitionPt: 'neste momento',
      translationPt: 'agora', english: 'now', topics: ['time'],
      antonym: ['después', 'depois'],
      examples: [
        x('No puedo hablar, ____ estoy en una reunión.', 'ahora', 'Não posso falar, agora estou em uma reunião.'),
        x('Antes vivía en el campo y ____ vivo en la capital.', 'ahora', 'Antes eu morava no campo e agora moro na capital.'),
        x('El examen empieza ____ mismo.', 'ahora', 'A prova começa agora mesmo.'),
      ],
    }),
    s('siempre', 'adverb', {
      definition: 'en todo momento, todas las veces',
      definitionPt: 'em todo momento, todas as vezes',
      translationPt: 'sempre', english: 'always', topics: ['time'],
      antonym: ['nunca', 'nunca'],
      examples: [
        x('El panadero ____ me saluda con una sonrisa.', 'siempre', 'O padeiro sempre me cumprimenta com um sorriso.'),
        x('En invierno ____ llevo guantes.', 'siempre', 'No inverno eu sempre uso luvas.'),
        x('Mi equipo no gana ____, pero juega con ganas.', 'siempre', 'Meu time não ganha sempre, mas joga com vontade.'),
      ],
    }),
    s('aquí', 'adverb', {
      definition: 'en este lugar, cerca de la persona que habla',
      definitionPt: 'neste lugar, perto da pessoa que fala',
      translationPt: 'aqui', english: 'here', topics: ['places'],
      synonyms: { acá: 'aqui, cá' }, antonym: ['allí', 'ali, lá'],
      examples: [
        x('Firme ____, por favor.', 'aquí', 'Assine aqui, por favor.', 'i'),
        x('El autobús para ____ cada diez minutos.', 'aquí', 'O ônibus para aqui a cada dez minutos.'),
        x('Hace mucho frío ____ dentro.', 'aquí', 'Faz muito frio aqui dentro.'),
      ],
    }),
    s('bien', 'adverb', {
      definition: 'de buena manera, sin problemas',
      definitionPt: 'de boa maneira, sem problemas',
      translationPt: 'bem', english: 'well', topics: ['descriptions', 'greetings'],
      antonym: ['mal', 'mal'],
      examples: [
        x('—¿Cómo estás? —Muy ____, gracias.', 'bien', '— Como você está? — Muito bem, obrigado.'),
        x('Esta puerta no cierra ____.', 'bien', 'Esta porta não fecha bem.'),
        x('Tu plan me parece ____.', 'bien', 'Seu plano me parece bom.'),
      ],
    }),
    s('hoy', 'adverb', {
      definition: 'en el día actual, entre ayer y mañana',
      definitionPt: 'no dia atual, entre ontem e amanhã',
      translationPt: 'hoje', english: 'today', topics: ['time'],
      examples: [
        x('Ayer fue lunes; ____ es martes.', 'hoy', 'Ontem foi segunda; hoje é terça.'),
        x('¿Qué hay ____ para cenar?', 'hoy', 'O que tem hoje para jantar?'),
        x('La biblioteca está cerrada ____.', 'hoy', 'A biblioteca está fechada hoje.'),
      ],
    }),
    s('dónde', 'adverb', {
      definition: 'palabra para preguntar por un lugar',
      definitionPt: 'palavra para perguntar por um lugar',
      translationPt: 'onde', english: 'where', topics: ['places'],
      examples: [
        x('¿____ está el baño, por favor?', 'Dónde', 'Onde fica o banheiro, por favor?', 'p', { wrong: ['Quién', 'Cuándo', 'Qué'] }),
        x('¿De ____ eres?', 'dónde', 'De onde você é?', 'p', { wrong: ['cuándo', 'cómo', 'nada'] }),
        x('No sé ____ están mis zapatos.', 'dónde', 'Não sei onde estão os meus sapatos.', 'p', { wrong: ['quién', 'cuándo', 'qué'] }),
      ],
    }),
    s('nada', 'pronoun', {
      definition: 'ninguna cosa',
      definitionPt: 'nenhuma coisa',
      translationPt: 'nada', english: 'nothing', topics: ['communication'],
      antonym: ['todo', 'tudo'],
      examples: [
        x('No hay ____ en el refrigerador.', 'nada', 'Não há nada na geladeira.', 'p', { wrong: ['yo', 'tú', 'usted'] }),
        x('No oigo ____ con este ruido.', 'nada', 'Não ouço nada com este barulho.', 'p', { wrong: ['muy', 'yo', 'porque'] }),
        x('—¡Muchas gracias! —De ____.', 'nada', '— Muito obrigado! — De nada.', 'p', { wrong: ['muy', 'pero', 'sin'] }),
      ],
    }),
    // Nouns
    s('año', 'noun', {
      definition: 'período de doce meses',
      definitionPt: 'período de doze meses',
      translationPt: 'ano', english: 'year', gender: 'm', topics: ['time'],
      examples: [
        x('Mi hijo cumple cinco ____ en marzo.', 'años', 'Meu filho faz cinco anos em março.'),
        x('¡Feliz ____ nuevo!', 'año', 'Feliz ano novo!'),
        x('Estudio en esta escuela desde el ____ pasado.', 'año', 'Estudo nesta escola desde o ano passado.'),
      ],
    }),
    s('día', 'noun', {
      definition: 'período de veinticuatro horas, o la parte con luz del sol',
      definitionPt: 'período de vinte e quatro horas, ou a parte com luz do sol',
      translationPt: 'dia', english: 'day', gender: 'm', topics: ['time'],
      antonym: ['noche', 'noite'],
      examples: [
        x('Una semana tiene siete ____.', 'días', 'Uma semana tem sete dias.'),
        x('Hoy es un ____ perfecto para la playa.', 'día', 'Hoje é um dia perfeito para a praia.'),
        x('Tomo esta medicina dos veces al ____.', 'día', 'Tomo este remédio duas vezes ao dia.'),
      ],
    }),
    s('hombre', 'noun', {
      definition: 'persona adulta de sexo masculino',
      definitionPt: 'pessoa adulta do sexo masculino',
      translationPt: 'homem', english: 'man', gender: 'm', topics: ['people'],
      synonyms: { señor: 'senhor' }, antonym: ['mujer', 'mulher'],
      examples: [
        x('El ____ del sombrero negro es mi tío.', 'hombre', 'O homem do chapéu preto é o meu tio.'),
        x('Dos ____ llevan el piano al camión.', 'hombres', 'Dois homens levam o piano para o caminhão.'),
        x('Tu padre es un ____ muy amable.', 'hombre', 'Seu pai é um homem muito gentil.'),
      ],
    }),
    s('mujer', 'noun', {
      definition: 'persona adulta de sexo femenino',
      definitionPt: 'pessoa adulta do sexo feminino',
      translationPt: 'mulher', english: 'woman', gender: 'f', topics: ['people'],
      synonyms: { señora: 'senhora' }, antonym: ['hombre', 'homem'],
      examples: [
        x('La ____ de la foto es mi bisabuela.', 'mujer', 'A mulher da foto é a minha bisavó.'),
        x('Las ____ de este equipo juegan muy bien.', 'mujeres', 'As mulheres deste time jogam muito bem.'),
        x('Una ____ pregunta por ti en la entrada.', 'mujer', 'Uma mulher pergunta por você na entrada.'),
      ],
    }),
    s('casa', 'noun', {
      definition: 'edificio donde vive una familia',
      definitionPt: 'edifício onde mora uma família',
      translationPt: 'casa', english: 'house, home', gender: 'f', topics: ['home'],
      synonyms: { hogar: 'lar' },
      examples: [
        x('Nuestra ____ tiene un jardín con limones.', 'casa', 'Nossa casa tem um jardim com limões.'),
        x('Las ____ de este pueblo son blancas.', 'casas', 'As casas deste povoado são brancas.'),
        x('Hoy trabajo desde ____.', 'casa', 'Hoje trabalho de casa.'),
      ],
    }),
    s('cosa', 'noun', {
      definition: 'objeto o asunto sin nombre exacto',
      definitionPt: 'objeto ou assunto sem nome exato',
      translationPt: 'coisa', english: 'thing', gender: 'f', topics: ['communication'],
      synonyms: { objeto: 'objeto' },
      examples: [
        x('Tengo muchas ____ en la mochila.', 'cosas', 'Tenho muitas coisas na mochila.'),
        x('¿Puedo preguntarte una ____?', 'cosa', 'Posso te perguntar uma coisa?'),
        x('La salud es la ____ más importante.', 'cosa', 'A saúde é a coisa mais importante.'),
      ],
    }),
    s('hijo', 'noun', {
      definition: 'niño o adulto, en relación con sus padres',
      definitionPt: 'criança ou adulto, em relação aos pais',
      translationPt: 'filho', english: 'son, child', gender: 'm', topics: ['family'],
      examples: [
        x('Sofía tiene un ____ de seis meses.', 'hijo', 'A Sofía tem um filho de seis meses.'),
        x('Mis ____ van a la escuela en autobús.', 'hijos', 'Meus filhos vão à escola de ônibus.'),
        x('El ____ del carnicero estudia medicina.', 'hijo', 'O filho do açougueiro estuda medicina.'),
      ],
    }),
    s('gente', 'noun', {
      definition: 'grupo de personas',
      definitionPt: 'grupo de pessoas',
      translationPt: 'as pessoas, gente', english: 'people', gender: 'f', topics: ['people'],
      synonyms: { personas: 'pessoas' },
      examples: [
        x('Hay mucha ____ en la plaza.', 'gente', 'Há muita gente na praça.'),
        x('La ____ de este pueblo es muy alegre.', 'gente', 'As pessoas deste povoado são muito alegres.'),
        x('Me gusta conocer ____ nueva.', 'gente', 'Gosto de conhecer pessoas novas.'),
      ],
    }),
    s('nombre', 'noun', {
      definition: 'palabra con la que llamamos a una persona o cosa',
      definitionPt: 'palavra com a qual chamamos uma pessoa ou coisa',
      translationPt: 'nome', english: 'name', gender: 'm', topics: ['people', 'greetings'],
      examples: [
        x('Escriba su ____ en esta línea.', 'nombre', 'Escreva o seu nome nesta linha.', 'i'),
        x('Olvido siempre los ____ de las calles.', 'nombres', 'Sempre esqueço os nomes das ruas.'),
        x('El ____ de mi gata es Canela.', 'nombre', 'O nome da minha gata é Canela.'),
      ],
    }),
    s('amigo', 'noun', {
      definition: 'persona de confianza que queremos y que no es de la familia',
      definitionPt: 'pessoa de confiança de quem gostamos e que não é da família',
      translationPt: 'amigo', english: 'friend', gender: 'm', topics: ['people', 'feelings'],
      synonyms: { compañero: 'companheiro, colega' }, antonym: ['enemigo', 'inimigo'],
      examples: [
        x('Pablo es mi mejor ____.', 'amigo', 'O Pablo é o meu melhor amigo.'),
        x('Juego al fútbol con mis ____ los jueves.', 'amigos', 'Jogo futebol com os meus amigos às quintas.'),
        x('Carla es una ____ de la universidad.', 'amiga', 'A Carla é uma amiga da faculdade.', 'p', { wrong: ['casa', 'cosa', 'mujer'] }),
      ],
    }),
    // Adjectives
    s('grande', 'adjective', {
      definition: 'de mucho tamaño',
      definitionPt: 'de muito tamanho',
      translationPt: 'grande', english: 'big', topics: ['descriptions'],
      synonyms: { enorme: 'enorme' }, antonym: ['pequeño', 'pequeno'],
      examples: [
        x('Esta camisa es muy ____ para mí.', 'grande', 'Esta camisa é muito grande para mim.'),
        x('Los elefantes tienen las orejas ____.', 'grandes', 'Os elefantes têm as orelhas grandes.'),
        x('México es un país ____.', 'grande', 'O México é um país grande.'),
      ],
    }),
    s('bueno', 'adjective', {
      definition: 'de calidad, agradable o amable',
      definitionPt: 'de qualidade, agradável ou gentil',
      translationPt: 'bom', english: 'good', topics: ['descriptions'],
      antonym: ['malo', 'mau, ruim'],
      examples: [
        x('Esta película es muy ____.', 'buena', 'Este filme é muito bom.'),
        x('Tu abuelo es un ____ hombre.', 'buen', 'Seu avô é um bom homem.'),
        x('Los tomates de aquí son muy ____.', 'buenos', 'Os tomates daqui são muito bons.'),
      ],
    }),
    s('nuevo', 'adjective', {
      definition: 'que tiene poco tiempo o que nadie usó antes',
      definitionPt: 'que tem pouco tempo ou que ninguém usou antes',
      translationPt: 'novo', english: 'new', topics: ['descriptions'],
      antonym: ['viejo', 'velho'],
      examples: [
        x('Mi hermana estrena un vestido ____.', 'nuevo', 'Minha irmã estreia um vestido novo.'),
        x('Hay una alumna ____ en la clase.', 'nueva', 'Há uma aluna nova na turma.'),
        x('Estos zapatos son ____ y ya me duelen los pies.', 'nuevos', 'Estes sapatos são novos e meus pés já doem.'),
      ],
    }),
    s('mucho', 'adjective', {
      definition: 'en gran cantidad (va antes de un sustantivo)',
      definitionPt: 'em grande quantidade (vai antes de um substantivo)',
      translationPt: 'muito (quantidade)', english: 'a lot of, much, many', topics: ['descriptions'],
      antonym: ['poco', 'pouco'],
      examples: [
        x('En verano hace ____ calor.', 'mucho', 'No verão faz muito calor.'),
        x('Tenemos ____ tarea para el lunes.', 'mucha', 'Temos muita lição de casa para segunda.'),
        x('En el lago hay ____ patos.', 'muchos', 'No lago há muitos patos.'),
      ],
    }),
    s('otro', 'adjective', {
      definition: 'diferente, o uno más',
      definitionPt: 'diferente, ou mais um',
      translationPt: 'outro', english: 'other, another', topics: ['descriptions'],
      synonyms: { distinto: 'diferente' }, antonym: ['mismo', 'mesmo'],
      examples: [
        x('Este vaso está sucio; necesito ____.', 'otro', 'Este copo está sujo; preciso de outro.'),
        x('¿Hay ____ salida en este edificio?', 'otra', 'Há outra saída neste prédio?'),
        x('Los ____ pasajeros ya están en el barco.', 'otros', 'Os outros passageiros já estão no barco.'),
      ],
    }),
  ],
}
