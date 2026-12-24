import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { guadalajaraTalk } from '../phrases/b1-guadalajara.ts'

// City 46: Guadalajara. Mariachis under the window: love, family and big feelings.

const s = spanishSense('B1')

export const phase46: Phase = {
  id: 'es:b1:22',
  number: 46,
  cefr: 'B1',
  city: 'Guadalajara',
  region: 'México',
  arrival: 'Meia-noite, um trompete explode debaixo da janela e doze homens de sombrero cantam para acordar uma moça. A família inteira aparece na sacada, inclusive o sogro. Bem-vindo à terra do mariachi, onde sentimento se diz em voz alta.',
  senses: [
    s('trompeta', 'noun', {
      definition: 'instrumento de metal que se toca soplando',
      definitionPt: 'instrumento de metal que se toca soprando',
      translationPt: 'trompete', english: 'trumpet', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ despierta a todo el barrio.', 'trompeta', 'O trompete acorda o bairro todo.'),
        x('Toca la ____ desde los seis años.', 'trompeta', 'Toca trompete desde os seis anos.'),
        x('Dos ____ abren la canción.', 'trompetas', 'Dois trompetes abrem a canção.'),
      ],
    }),
    s('violín', 'noun', {
      definition: 'instrumento pequeño de cuatro cuerdas que se toca con un arco',
      definitionPt: 'instrumento pequeno de quatro cordas que se toca com um arco',
      translationPt: 'violino', english: 'violin', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El ____ llora en esta parte.', 'violín', 'O violino chora nesta parte.'),
        x('Un mariachi lleva varios ____.', 'violines', 'Um mariachi tem vários violinos.'),
        x('Aprendió ____ con su padre.', 'violín', 'Aprendeu violino com o pai.', 'pp'),
      ],
      note: 'Falso amigo: violão é guitarra.',
    }),
    s('amante', 'noun', {
      definition: 'persona que ama algo; también, relación secreta de alguien casado',
      definitionPt: 'pessoa que ama algo; também, relação secreta de alguém casado',
      translationPt: 'amante', english: 'lover', gender: 'm', topics: ['people', 'feelings'],
      examples: [
        x('Es ____ de la buena comida.', 'amante', 'É amante da boa comida.'),
        x('En la canción, el ____ huye.', 'amante', 'Na canção, o amante foge.'),
        x('Fueron ____ durante años.', 'amantes', 'Foram amantes durante anos.', 'pp'),
      ],
    }),
    s('romance', 'noun', {
      definition: 'relación de amor',
      definitionPt: 'relação de amor',
      translationPt: 'romance', english: 'romance', gender: 'm', topics: ['feelings'],
      examples: [
        x('Tuvieron un ____ de verano.', 'romance', 'Tiveram um romance de verão.', 'pp'),
        x('El ____ duró lo que la canción.', 'romance', 'O romance durou o tempo da canção.', 'pp'),
        x('Sus ____ salen en las revistas.', 'romances', 'Os romances dela saem nas revistas.'),
      ],
      note: 'Falso amigo: o livro (romance) é novela.',
    }),
    s('matrimonio', 'noun', {
      definition: 'unión de dos personas casadas',
      definitionPt: 'união de duas pessoas casadas',
      translationPt: 'casamento, matrimônio', english: 'marriage', gender: 'm', topics: ['people'],
      examples: [
        x('Llevan treinta años de ____.', 'matrimonio', 'Têm trinta anos de casamento.'),
        x('Le pidió ____ con mariachis.', 'matrimonio', 'Pediu-a em casamento com mariachis.', 'pp'),
        x('Los ____ del edificio se llevan bien.', 'matrimonios', 'Os casais do prédio se dão bem.'),
      ],
      note: 'A festa é la boda; matrimonio é também o próprio casal.',
    }),
    s('divorcio', 'noun', {
      definition: 'final legal de un matrimonio',
      definitionPt: 'fim legal de um casamento',
      translationPt: 'divórcio', english: 'divorce', gender: 'm', topics: ['people'],
      examples: [
        x('Firmaron el ____ ayer.', 'divorcio', 'Assinaram o divórcio ontem.', 'pp'),
        x('Los ____ cuestan caro.', 'divorcios', 'Os divórcios custam caro.'),
        x('Después del ____ son amigos.', 'divorcio', 'Depois do divórcio são amigos.'),
      ],
    }),
    s('compromiso', 'noun', {
      definition: 'promesa seria u obligación',
      definitionPt: 'promessa séria ou obrigação',
      translationPt: 'compromisso; noivado', english: 'commitment; engagement', gender: 'm', topics: ['communication', 'people'],
      examples: [
        x('Tengo un ____ a las siete.', 'compromiso', 'Tenho um compromisso às sete.'),
        x('Le dio el anillo de ____.', 'compromiso', 'Deu a ela o anel de noivado.', 'pp'),
        x('Cumple todos sus ____.', 'compromisos', 'Cumpre todos os seus compromissos.'),
      ],
    }),
    s('rosa', 'noun', {
      definition: 'flor con espinas, símbolo del amor',
      definitionPt: 'flor com espinhos, símbolo do amor',
      translationPt: 'rosa', english: 'rose', gender: 'f', topics: ['nature'],
      examples: [
        x('Le llevó una ____ roja.', 'rosa', 'Levou uma rosa vermelha para ela.', 'pp'),
        x('Las ____ duran una semana.', 'rosas', 'As rosas duram uma semana.'),
        x('Se pinchó con la ____.', 'rosa', 'Espetou-se na rosa.', 'pp'),
      ],
    }),
    s('apoyo', 'noun', {
      definition: 'ayuda, sobre todo en momentos difíciles',
      definitionPt: 'ajuda, principalmente em momentos difíceis',
      translationPt: 'apoio', english: 'support', gender: 'm', topics: ['people'],
      synonyms: { ayuda: 'ajuda' },
      examples: [
        x('Gracias por tu ____.', 'apoyo', 'Obrigado pelo seu apoio.'),
        x('Necesita el ____ de su familia.', 'apoyo', 'Precisa do apoio da família.'),
        x('Recibió ____ de todas partes.', 'apoyos', 'Recebeu apoios de todo lado.', 'pp'),
      ],
    }),
    s('promesa', 'noun', {
      definition: 'palabras con las que alguien asegura que hará algo',
      definitionPt: 'palavras com que alguém garante que fará algo',
      translationPt: 'promessa', english: 'promise', gender: 'f', topics: ['communication'],
      examples: [
        x('Me hizo una ____ y la cumplió.', 'promesa', 'Ele me fez uma promessa e cumpriu.', 'pp'),
        x('Rompió su ____.', 'promesa', 'Quebrou a promessa.', 'pp'),
        x('Vive de ____.', 'promesas', 'Vive de promessas.'),
      ],
    }),
    s('traición', 'noun', {
      definition: 'acto de fallar a alguien que confiaba en nosotros',
      definitionPt: 'ato de falhar com alguém que confiava em nós',
      translationPt: 'traição', english: 'betrayal', gender: 'f', topics: ['feelings'],
      examples: [
        x('No perdona una ____.', 'traición', 'Não perdoa uma traição.'),
        x('La canción habla de ____ y tequila.', 'traiciones', 'A canção fala de traições e tequila.'),
        x('Fue una ____ entre amigos.', 'traición', 'Foi uma traição entre amigos.', 'pp'),
      ],
    }),
    s('venganza', 'noun', {
      definition: 'daño que se hace para responder a otro daño',
      definitionPt: 'mal que se faz para responder a outro mal',
      translationPt: 'vingança', english: 'revenge', gender: 'f', topics: ['feelings'],
      examples: [
        x('Su ____ fue ser feliz.', 'venganza', 'A vingança dela foi ser feliz.', 'pp'),
        x('Juró ____ en el velorio.', 'venganza', 'Jurou vingança no velório.', 'pp'),
        x('Las ____ no curan nada.', 'venganzas', 'As vinganças não curam nada.'),
      ],
    }),
    s('sobrino', 'noun', {
      definition: 'hijo de un hermano',
      definitionPt: 'filho de um irmão',
      translationPt: 'sobrinho', english: 'nephew', gender: 'm', topics: ['people'],
      examples: [
        x('Mi ____ canta en un mariachi.', 'sobrino', 'Meu sobrinho canta em um mariachi.'),
        x('Tengo siete ____.', 'sobrinos', 'Tenho sete sobrinhos.'),
        x('Cuido a mi ____ los martes.', 'sobrino', 'Cuido do meu sobrinho às terças.'),
      ],
    }),
    s('cuñado', 'noun', {
      definition: 'hermano de la pareja, o pareja de la hermana',
      definitionPt: 'irmão do parceiro, ou parceiro da irmã',
      translationPt: 'cunhado', english: 'brother-in-law', gender: 'm', topics: ['people'],
      examples: [
        x('Mi ____ sabe de todo.', 'cuñado', 'Meu cunhado entende de tudo.'),
        x('Los ____ discuten de fútbol.', 'cuñados', 'Os cunhados discutem futebol.'),
        x('Le vendí el auto a mi ____.', 'cuñado', 'Vendi o carro para o meu cunhado.', 'pp'),
      ],
    }),
    s('suegro', 'noun', {
      definition: 'padre de la esposa o del esposo',
      definitionPt: 'pai da esposa ou do esposo',
      translationPt: 'sogro', english: 'father-in-law', gender: 'm', topics: ['people'],
      examples: [
        x('Mi ____ no me habla todavía.', 'suegro', 'Meu sogro ainda não fala comigo.'),
        x('Comemos con mis ____ los domingos.', 'suegros', 'Almoçamos com os meus sogros aos domingos.'),
        x('El ____ abrió la ventana, furioso.', 'suegro', 'O sogro abriu a janela, furioso.', 'pp'),
      ],
    }),
    s('padrino', 'noun', {
      definition: 'hombre que acompaña a un niño en el bautizo, o a los novios',
      definitionPt: 'homem que acompanha uma criança no batizado, ou os noivos',
      translationPt: 'padrinho', english: 'godfather', gender: 'm', topics: ['people'],
      examples: [
        x('Mi ____ pagó la fiesta.', 'padrino', 'Meu padrinho pagou a festa.', 'pp'),
        x('Los ____ llegan primero.', 'padrinos', 'Os padrinhos chegam primeiro.'),
        x('Me pidió ser ____ de su hija.', 'padrino', 'Ele me pediu para ser padrinho da filha dele.', 'pp'),
      ],
    }),
    s('pariente', 'noun', {
      definition: 'persona de la familia',
      definitionPt: 'pessoa da família',
      translationPt: 'parente', english: 'relative', gender: 'm', topics: ['people'],
      synonyms: { familiar: 'parente' },
      examples: [
        x('Es un ____ lejano.', 'pariente', 'É um parente distante.'),
        x('Tengo ____ en Jalisco.', 'parientes', 'Tenho parentes em Jalisco.'),
        x('En las bodas aparecen ____ nuevos.', 'parientes', 'Nos casamentos aparecem parentes novos.'),
      ],
    }),
    s('adolescente', 'noun', {
      definition: 'persona de entre trece y dieciocho años',
      definitionPt: 'pessoa entre treze e dezoito anos',
      translationPt: 'adolescente', english: 'teenager', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ duerme hasta las doce.', 'adolescente', 'O adolescente dorme até meio-dia.'),
        x('Los ____ no contestan llamadas.', 'adolescentes', 'Os adolescentes não atendem ligações.'),
        x('Tengo un ____ en casa.', 'adolescente', 'Tenho um adolescente em casa.'),
      ],
    }),
    s('infancia', 'noun', {
      definition: 'tiempo en que somos niños',
      definitionPt: 'tempo em que somos crianças',
      translationPt: 'infância', english: 'childhood', gender: 'f', topics: ['time', 'people'],
      examples: [
        x('Pasé mi ____ en Jalisco.', 'infancia', 'Passei a infância em Jalisco.', 'pp'),
        x('Son amigos de la ____.', 'infancia', 'São amigos de infância.'),
        x('Hablan de sus ____ felices.', 'infancias', 'Falam das suas infâncias felizes.'),
      ],
    }),
    s('adulto', 'noun', {
      definition: 'persona mayor de edad',
      definitionPt: 'pessoa maior de idade',
      translationPt: 'adulto', english: 'adult', gender: 'm', topics: ['people'],
      antonym: ['niño', 'criança'],
      examples: [
        x('El ____ paga entrada completa.', 'adulto', 'O adulto paga entrada inteira.'),
        x('Los ____ también lloran.', 'adultos', 'Os adultos também choram.'),
        x('Se porta como un ____.', 'adulto', 'Ele se comporta como um adulto.'),
      ],
    }),
    s('anciano', 'noun', {
      definition: 'persona de muchos años',
      definitionPt: 'pessoa de muitos anos',
      translationPt: 'idoso, ancião', english: 'elderly person', gender: 'm', topics: ['people'],
      antonym: ['joven', 'jovem'],
      examples: [
        x('El ____ recuerda todas las letras.', 'anciano', 'O idoso lembra de todas as letras.'),
        x('Los ____ bailan los domingos.', 'ancianos', 'Os idosos dançam aos domingos.'),
        x('Ayuda a un ____ a cruzar.', 'anciano', 'Ajuda um idoso a atravessar.'),
      ],
    }),
    s('gemelo', 'noun', {
      definition: 'hermano que nació el mismo día',
      definitionPt: 'irmão que nasceu no mesmo dia',
      translationPt: 'gêmeo', english: 'twin', gender: 'm', topics: ['people'],
      examples: [
        x('Mi ____ es más alto.', 'gemelo', 'Meu gêmeo é mais alto.'),
        x('Los ____ cantan a dos voces.', 'gemelos', 'Os gêmeos cantam a duas vozes.'),
        x('Confunden a los ____ todo el tiempo.', 'gemelos', 'Confundem os gêmeos o tempo todo.'),
      ],
    }),
    s('mamá', 'noun', {
      definition: 'manera cariñosa de llamar a la madre',
      definitionPt: 'jeito carinhoso de chamar a mãe',
      translationPt: 'mamãe, mãe', english: 'mom', gender: 'f', topics: ['people'],
      antonym: ['papá', 'papai'],
      examples: [
        x('____, ya llegué.', 'Mamá', 'Mãe, cheguei.', 'pp'),
        x('Mi ____ llora con esa canción.', 'mamá', 'Minha mãe chora com essa canção.'),
        x('Las ____ esperan en la puerta.', 'mamás', 'As mães esperam na porta.'),
      ],
    }),
    s('orgullo', 'noun', {
      definition: 'satisfacción por algo propio',
      definitionPt: 'satisfação por algo próprio',
      translationPt: 'orgulho', english: 'pride', gender: 'm', topics: ['feelings'],
      examples: [
        x('Siento ____ de mi hija.', 'orgullo', 'Sinto orgulho da minha filha.'),
        x('El ____ no lo deja llamar.', 'orgullo', 'O orgulho não o deixa ligar.'),
        x('El tequila es el ____ de Jalisco.', 'orgullo', 'A tequila é o orgulho de Jalisco.'),
      ],
    }),
    s('afecto', 'noun', {
      definition: 'cariño',
      definitionPt: 'carinho',
      translationPt: 'afeto', english: 'affection', gender: 'm', topics: ['feelings'],
      synonyms: { cariño: 'carinho' },
      examples: [
        x('Me trató con ____.', 'afecto', 'Ele me tratou com afeto.', 'pp'),
        x('Le tengo mucho ____ a esta casa.', 'afecto', 'Tenho muito afeto por esta casa.'),
        x('No muestra sus ____.', 'afectos', 'Não mostra os seus afetos.'),
      ],
    }),
    s('conflicto', 'noun', {
      definition: 'pelea o problema entre personas o países',
      definitionPt: 'briga ou problema entre pessoas ou países',
      translationPt: 'conflito', english: 'conflict', gender: 'm', topics: ['people'],
      examples: [
        x('Evita los ____.', 'conflictos', 'Evita os conflitos.'),
        x('Hay un ____ entre las dos familias.', 'conflicto', 'Há um conflito entre as duas famílias.'),
        x('El ____ duró tres años.', 'conflicto', 'O conflito durou três anos.', 'pp'),
      ],
    }),
    s('emoción', 'noun', {
      definition: 'sentimiento fuerte',
      definitionPt: 'sentimento forte',
      translationPt: 'emoção', english: 'emotion', gender: 'f', topics: ['feelings'],
      examples: [
        x('Lloró de ____.', 'emoción', 'Chorou de emoção.', 'pp'),
        x('El tequila no cura las ____.', 'emociones', 'A tequila não cura as emoções.'),
        x('¡Qué ____, ya empieza!', 'emoción', 'Que emoção, já vai começar!'),
      ],
    }),
    s('felicidad', 'noun', {
      definition: 'estado de estar feliz',
      definitionPt: 'estado de estar feliz',
      translationPt: 'felicidade', english: 'happiness', gender: 'f', topics: ['feelings'],
      examples: [
        x('La ____ cabe en una mesa.', 'felicidad', 'A felicidade cabe em uma mesa.'),
        x('Les deseo mucha ____.', 'felicidad', 'Desejo a vocês muita felicidade.'),
        x('¡____ a los novios!', 'Felicidades', 'Parabéns aos noivos!'),
      ],
      note: 'No plural, ¡Felicidades! = parabéns!',
    }),
    s('personalidad', 'noun', {
      definition: 'manera de ser de una persona',
      definitionPt: 'jeito de ser de uma pessoa',
      translationPt: 'personalidade', english: 'personality', gender: 'f', topics: ['people'],
      examples: [
        x('Tiene una ____ fuerte.', 'personalidad', 'Tem uma personalidade forte.'),
        x('Los gemelos tienen ____ opuestas.', 'personalidades', 'Os gêmeos têm personalidades opostas.'),
        x('A esta casa le falta ____.', 'personalidad', 'Falta personalidade a esta casa.'),
      ],
    }),
    s('interés', 'noun', {
      definition: 'ganas de saber de algo; también, dinero extra que cobra el banco',
      definitionPt: 'vontade de saber de algo; também, dinheiro a mais que o banco cobra',
      translationPt: 'interesse; juros', english: 'interest', gender: 'm', topics: ['feelings', 'money'],
      examples: [
        x('Me escucha con ____.', 'interés', 'Ele me escuta com interesse.'),
        x('El banco cobra ____ altos.', 'intereses', 'O banco cobra juros altos.'),
        x('Se casó por ____.', 'interés', 'Casou-se por interesse.', 'pp'),
      ],
      note: 'Juros = intereses.',
    }),
    s('deseo', 'noun', {
      definition: 'lo que queremos mucho',
      definitionPt: 'o que queremos muito',
      translationPt: 'desejo', english: 'wish, desire', gender: 'm', topics: ['feelings'],
      examples: [
        x('Pide un ____.', 'deseo', 'Faça um pedido.', 'i'),
        x('Cumplió el ____ de su abuela.', 'deseo', 'Realizou o desejo da avó.', 'pp'),
        x('Tus ____ son órdenes.', 'deseos', 'Seus desejos são ordens.'),
      ],
    }),
    s('divorciarse', 'verb', {
      definition: 'terminar un matrimonio de forma legal',
      definitionPt: 'terminar um casamento de forma legal',
      translationPt: 'divorciar-se', english: 'to get divorced', topics: ['people'],
      antonym: ['casarse', 'casar-se'],
      examples: [
        x('Se ____ sin pelear.', 'divorciaron', 'Divorciaram-se sem brigar.', 'pp'),
        x('Me ____ hace dos años.', 'divorcié', 'Eu me divorciei há dois anos.', 'pp'),
        x('Mis vecinos se ____.', 'divorcian', 'Meus vizinhos estão se divorciando.'),
      ],
    }),
    s('comprometerse', 'verb', {
      definition: 'prometer algo serio; decidir casarse',
      definitionPt: 'prometer algo sério; decidir casar',
      translationPt: 'comprometer-se; ficar noivo', english: 'to commit; to get engaged', topics: ['communication', 'people'],
      examples: [
        x('Me ____ a llegar temprano.', 'comprometo', 'Eu me comprometo a chegar cedo.'),
        x('Se ____ en Navidad.', 'comprometieron', 'Ficaram noivos no Natal.', 'pp'),
        x('Mi hermana se ____ demasiado.', 'compromete', 'Minha irmã se compromete demais.'),
      ],
    }),
    s('traicionar', 'verb', {
      definition: 'fallar a alguien que confiaba en nosotros',
      definitionPt: 'falhar com alguém que confiava em nós',
      translationPt: 'trair', english: 'to betray', topics: ['feelings'],
      examples: [
        x('Nunca te voy a ____.', 'traicionar', 'Nunca vou te trair.', 'inf'),
        x('Lo ____ su mejor amigo.', 'traicionó', 'O melhor amigo o traiu.', 'pp'),
        x('Los nervios me ____.', 'traicionan', 'Os nervos me traem.'),
      ],
    }),
    s('adoptar', 'verb', {
      definition: 'hacer hijo a un niño que no tiene padres; también, tomar algo como propio',
      definitionPt: 'tornar filho uma criança que não tem pais; também, tomar algo como próprio',
      translationPt: 'adotar', english: 'to adopt', topics: ['people'],
      examples: [
        x('____ a un perro viejo.', 'Adoptamos', 'Adotamos um cachorro velho.', 'pp'),
        x('Quieren ____ a dos hermanos.', 'adoptar', 'Querem adotar dois irmãos.', 'inf'),
        x('La ciudad me ____.', 'adoptó', 'A cidade me adotou.', 'pp'),
      ],
    }),
    s('rechazar', 'verb', {
      definition: 'decir que no a algo o a alguien',
      definitionPt: 'dizer não a algo ou a alguém',
      translationPt: 'rejeitar, recusar', english: 'to reject', topics: ['communication'],
      antonym: ['aceptar', 'aceitar'],
      examples: [
        x('____ el anillo.', 'Rechazó', 'Recusou o anel.', 'pp'),
        x('No ____ su ayuda.', 'rechaces', 'Não recuse a ajuda dele.', 's'),
        x('____ todas mis ideas.', 'Rechazan', 'Rejeitam todas as minhas ideias.'),
      ],
    }),
    s('insultar', 'verb', {
      definition: 'decir palabras feas a alguien',
      definitionPt: 'dizer palavras feias a alguém',
      translationPt: 'insultar, xingar', english: 'to insult', topics: ['communication'],
      examples: [
        x('Me ____ y se fue.', 'insultó', 'Ele me xingou e foi embora.', 'pp'),
        x('En el tráfico todos ____.', 'insultan', 'No trânsito todos xingam.'),
        x('Nadie tiene derecho a ____.', 'insultar', 'Ninguém tem direito de insultar.', 'inf'),
      ],
    }),
    s('burlarse', 'verb', {
      definition: 'reírse de alguien con mala intención',
      definitionPt: 'rir de alguém com má intenção',
      translationPt: 'zombar, caçoar', english: 'to make fun of', topics: ['communication'],
      examples: [
        x('Se ____ de mi sombrero.', 'burlan', 'Zombam do meu chapéu.'),
        x('No te ____ de tu hermano.', 'burles', 'Não zombe do seu irmão.', 's'),
        x('Se ____ de mi acento.', 'burló', 'Zombou do meu sotaque.', 'pp'),
      ],
    }),
    s('culpar', 'verb', {
      definition: 'decir que alguien es responsable de algo malo',
      definitionPt: 'dizer que alguém é responsável por algo ruim',
      translationPt: 'culpar', english: 'to blame', topics: ['communication'],
      examples: [
        x('No ____ al tequila.', 'culpes', 'Não culpe a tequila.', 's'),
        x('Me ____ de todo.', 'culpan', 'Eles me culpam por tudo.'),
        x('____ al perro.', 'Culpó', 'Culpou o cachorro.', 'pp'),
      ],
    }),
    s('admitir', 'verb', {
      definition: 'decir que algo es verdad; también, dejar entrar',
      definitionPt: 'dizer que algo é verdade; também, deixar entrar',
      translationPt: 'admitir', english: 'to admit', topics: ['communication'],
      antonym: ['negar', 'negar'],
      examples: [
        x('____ que tengo miedo.', 'Admito', 'Admito que tenho medo.'),
        x('____ su error.', 'Admitió', 'Admitiu o erro dele.', 'pp'),
        x('El hotel no ____ animales.', 'admite', 'O hotel não aceita animais.'),
      ],
    }),
    s('consolar', 'verb', {
      definition: 'ayudar a alguien triste a sentirse mejor',
      definitionPt: 'ajudar alguém triste a se sentir melhor',
      translationPt: 'consolar', english: 'to comfort', topics: ['feelings'],
      examples: [
        x('Mi abuela me ____ con pan dulce.', 'consuela', 'Minha avó me consola com pão doce.'),
        x('Nadie pudo ____ al novio.', 'consolar', 'Ninguém conseguiu consolar o noivo.', 'inf'),
        x('La ____ con una canción.', 'consolamos', 'Nós a consolamos com uma canção.', 'pp'),
      ],
    }),
    s('apasionado', 'adjective', {
      definition: 'que pone mucho sentimiento en algo',
      definitionPt: 'que põe muito sentimento em algo',
      translationPt: 'apaixonado', english: 'passionate', topics: ['feelings'],
      examples: [
        x('Es un beso ____.', 'apasionado', 'É um beijo apaixonado.'),
        x('Es ____ de la ópera.', 'apasionada', 'É apaixonada por ópera.'),
        x('Los aficionados aquí son ____.', 'apasionados', 'Os torcedores aqui são apaixonados.'),
      ],
      note: 'Estar apaixonado por alguém é estar enamorado de alguien.',
    }),
    s('honesto', 'adjective', {
      definition: 'que no miente ni roba',
      definitionPt: 'que não mente nem rouba',
      translationPt: 'honesto', english: 'honest', topics: ['people'],
      synonyms: { honrado: 'honrado' },
      examples: [
        x('Sé ____ conmigo.', 'honesto', 'Seja honesto comigo.', 'i'),
        x('Es una persona ____.', 'honesta', 'É uma pessoa honesta.'),
        x('Quedan pocos vendedores ____.', 'honestos', 'Restam poucos vendedores honestos.'),
      ],
    }),
    s('generoso', 'adjective', {
      definition: 'que da y comparte con gusto',
      definitionPt: 'que dá e compartilha com prazer',
      translationPt: 'generoso', english: 'generous', topics: ['people'],
      antonym: ['tacaño', 'pão-duro'],
      examples: [
        x('Mi suegra es muy ____.', 'generosa', 'Minha sogra é muito generosa.'),
        x('Fue un regalo ____.', 'generoso', 'Foi um presente generoso.', 'pp'),
        x('Los vecinos son ____ con la comida.', 'generosos', 'Os vizinhos são generosos com a comida.'),
      ],
    }),
    s('soltero', 'adjective', {
      definition: 'que no está casado',
      definitionPt: 'que não é casado',
      translationPt: 'solteiro', english: 'single', topics: ['people'],
      antonym: ['casado', 'casado'],
      examples: [
        x('Mi hermano sigue ____.', 'soltero', 'Meu irmão continua solteiro.'),
        x('La mesa de los ____ es la más ruidosa.', 'solteros', 'A mesa dos solteiros é a mais barulhenta.'),
        x('Mi tía ____ viaja por el mundo.', 'soltera', 'Minha tia solteira viaja pelo mundo.'),
      ],
    }),
    s('viudo', 'adjective', {
      definition: 'que perdió a su pareja porque murió',
      definitionPt: 'que perdeu o parceiro porque morreu',
      translationPt: 'viúvo', english: 'widowed', topics: ['people'],
      examples: [
        x('Quedó ____ muy joven.', 'viudo', 'Ficou viúvo muito jovem.', 'pp'),
        x('Mi abuela ____ tiene novio.', 'viuda', 'Minha avó viúva tem namorado.'),
        x('Es un baile para personas ____.', 'viudas', 'É um baile para pessoas viúvas.'),
      ],
    }),
    s('ansioso', 'adjective', {
      definition: 'nervioso porque espera algo',
      definitionPt: 'nervoso porque espera algo',
      translationPt: 'ansioso', english: 'anxious, eager', topics: ['feelings'],
      examples: [
        x('Estoy ____ por verte.', 'ansioso', 'Estou ansioso para te ver.'),
        x('La novia está ____.', 'ansiosa', 'A noiva está ansiosa.'),
        x('Los niños esperan ____ el pastel.', 'ansiosos', 'As crianças esperam ansiosas o bolo.'),
      ],
    }),
    s('familiar', 'adjective', {
      definition: 'de la familia; también, conocido',
      definitionPt: 'da família; também, conhecido',
      translationPt: 'familiar', english: 'family; familiar', topics: ['people'],
      examples: [
        x('Es una comida ____.', 'familiar', 'É um almoço de família.'),
        x('Su cara me resulta ____.', 'familiar', 'O rosto dele me é familiar.'),
        x('Tenemos problemas ____.', 'familiares', 'Temos problemas familiares.'),
      ],
    }),
    s('trato', 'noun', {
      definition: 'manera de tratar a alguien; también, acuerdo',
      definitionPt: 'maneira de tratar alguém; também, acordo',
      translationPt: 'trato, tratamento', english: 'treatment; deal', gender: 'm', topics: ['people', 'communication'],
      examples: [
        x('El ____ fue excelente.', 'trato', 'O tratamento foi excelente.', 'pp'),
        x('Hicimos un ____.', 'trato', 'Fizemos um trato.', 'pp'),
        x('Sus ____ son siempre con testigos.', 'tratos', 'Os tratos dele são sempre com testemunhas.'),
      ],
    }),
    s('actor', 'noun', {
      definition: 'hombre que trabaja en películas o teatro',
      definitionPt: 'homem que trabalha em filmes ou teatro',
      translationPt: 'ator', english: 'actor', gender: 'm', topics: ['hobbies', 'work'],
      examples: [
        x('El ____ era también cantante.', 'actor', 'O ator também era cantor.', 'im'),
        x('Los ____ saludan al final.', 'actores', 'Os atores cumprimentam no final.'),
        x('Quiere ser ____ de telenovelas.', 'actor', 'Quer ser ator de novelas.'),
      ],
    }),
  ],
  ...guadalajaraTalk,
}
