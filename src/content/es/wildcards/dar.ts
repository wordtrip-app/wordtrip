import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · dar.

export const darChallenge: WildcardChallenge = {
  id: 'es:wild:dar',
  verb: 'dar',
  about: 'Bater as horas, passar na TV, dar para a rua… e dar igual, dar pena, darse prisa.',
  fromRoute: [
    fromRoute('es:dar:v:1', [
      ['¿Me ____ tu número de teléfono?', 'das', 'Você me dá o seu número de telefone?'],
      ['Mi padrino me ____ su reloj antiguo.', 'dio', 'Meu padrinho me deu o relógio antigo dele.', 'pp'],
      ['Quiero ____ mi ropa vieja a los vecinos.', 'dar', 'Quero dar minha roupa velha aos vizinhos.', 'inf'],
    ]),
    fromRoute('es:dar-el-primer-paso:expr:1', [
      ['Los dos se gustan, pero nadie ____.', 'da el primer paso', 'Os dois se gostam, mas ninguém dá o primeiro passo.'],
      ['Ella ____ y lo invitó a cenar.', 'dio el primer paso', 'Ela deu o primeiro passo e o convidou para jantar.', 'pp'],
      ['Para cambiar de vida hay que ____.', 'dar el primer paso', 'Para mudar de vida é preciso dar o primeiro passo.', 'inf'],
    ]),
    fromRoute('es:dar-en-el-blanco:expr:1', [
      ['Con ese regalo ____: le encantó.', 'diste en el blanco', 'Com esse presente você acertou em cheio: ela adorou.', 'pp'],
      ['El crítico ____: la película es aburrida.', 'da en el blanco', 'O crítico acerta na mosca: o filme é chato.'],
      ['Es difícil ____ con un niño que lo tiene todo.', 'dar en el blanco', 'É difícil acertar com uma criança que tem tudo.', 'inf'],
    ]),
  ],
  senses: [
    wild('dar', 'A2', 'passar (na TV, no cinema)', 'to show', 'poner un programa en la tele o una película en el cine', 'passar um programa na TV ou um filme no cinema', [
      ['Esta noche ____ una película de terror.', 'dan', 'Esta noite passa um filme de terror.'],
      ['Ayer ____ el partido en directo.', 'dieron', 'Ontem passaram o jogo ao vivo.', 'pp'],
      ['En esa cadena ____ dibujos animados por la mañana.', 'daban', 'Nesse canal passavam desenhos de manhã.', 'im'],
    ], { n: 2, note: 'Sempre no plural, sem dizer quem: ¿qué dan hoy en la tele?' }),
    wild('dar', 'B1', 'dar, bater (as horas)', 'to strike', 'sonar el reloj para marcar la hora', 'tocar o relógio para marcar a hora', [
      ['El reloj de la iglesia ____ las doce.', 'da', 'O relógio da igreja bate meio-dia.'],
      ['____ las tres cuando salimos del bar.', 'Daban', 'Batiam três horas quando saímos do bar.', 'im'],
      ['Ya van a ____ las seis y no ha llegado nadie.', 'dar', 'Já vão dar seis horas e não chegou ninguém.', 'inf'],
    ], { n: 3, topics: ['time'] }),
    wild('dar', 'B1', 'dar para, ter vista para', 'to overlook, to face', 'tener vista hacia un sitio, como una ventana', 'ter vista para um lugar, como uma janela', [
      ['Mi ventana ____ al mar.', 'da', 'Minha janela dá para o mar.'],
      ['Las habitaciones ____ a un patio con flores.', 'dan', 'Os quartos dão para um pátio com flores.'],
      ['Mi cuarto de niño ____ a un cementerio.', 'daba', 'Meu quarto de criança dava para um cemitério.', 'im'],
    ], { n: 4, topics: ['home'], note: 'Com a: da al mar, da a la calle.' }),
    wild('dar un paseo', 'A2', 'dar um passeio, uma volta', 'to go for a walk', 'caminar por gusto, sin prisa', 'caminhar por prazer, sem pressa', [
      ['Después de cenar, mis padres ____ por el barrio.', 'dan un paseo', 'Depois do jantar, meus pais dão uma volta pelo bairro.'],
      ['Hace sol: ¿quieres ____ por la playa?', 'dar un paseo', 'Está sol: quer dar um passeio pela praia?', 'inf'],
      ['El domingo ____ por el parque con los niños.', 'dimos un paseo', 'No domingo demos um passeio pelo parque com as crianças.', 'pp'],
    ]),
    wild('dar las gracias', 'A2', 'agradecer', 'to thank', 'decir que valoras lo que alguien hizo por ti', 'dizer que você valoriza o que alguém fez por você', [
      ['Quiero ____ a todos por venir.', 'dar las gracias', 'Quero agradecer a todos por virem.', 'inf'],
      ['Abrió el regalo y ni siquiera ____.', 'dio las gracias', 'Abriu o presente e nem agradeceu.', 'pp'],
      ['Yo siempre ____ al conductor cuando bajo del bus.', 'doy las gracias', 'Eu sempre agradeço ao motorista quando desço do ônibus.'],
    ]),
    wild('dar miedo', 'A2', 'dar medo', 'to be scary, to scare', 'asustar a alguien', 'assustar alguém', [
      ['A mi hijo le ____ la oscuridad.', 'da miedo', 'Meu filho tem medo do escuro.'],
      ['Las arañas me ____.', 'dan miedo', 'As aranhas me dão medo.'],
      ['De pequeños, aquella casa vacía nos ____.', 'daba miedo', 'Quando pequenos, aquela casa vazia nos dava medo.', 'im'],
    ], { topics: ['feelings'] }),
    wild('dar de comer', 'A2', 'dar comida, alimentar', 'to feed', 'poner alimento a un animal o a un niño', 'dar alimento a um animal ou a uma criança', [
      ['¿Ya le ____ al gato?', 'diste de comer', 'Você já deu comida para o gato?', 'pp'],
      ['Prohibido ____ a las palomas.', 'dar de comer', 'Proibido dar comida às pombas.', 'inf'],
      ['Mi vecina ____ a mis peces cuando viajo.', 'da de comer', 'Minha vizinha dá comida aos meus peixes quando viajo.'],
    ]),
    wild('dar clase', 'A2', 'dar aula', 'to teach', 'enseñar algo a un grupo o a un alumno', 'ensinar algo a um grupo ou a um aluno', [
      ['Mi tía ____ de piano a los niños del barrio.', 'da clase', 'Minha tia dá aula de piano às crianças do bairro.'],
      ['Los martes ____ en la universidad y vuelvo tarde.', 'doy clase', 'Às terças dou aula na universidade e volto tarde.'],
      ['Antes de jubilarse, ____ de historia.', 'daba clase', 'Antes de se aposentar, ele dava aula de história.', 'im'],
    ], { topics: ['work'] }),
    wild('dar igual', 'B1', 'tanto faz, não importar', 'to not matter', 'no ser importante para alguien', 'não ser importante para alguém', [
      ['Café o té, me ____.', 'da igual', 'Café ou chá, para mim tanto faz.'],
      ['Le ____ lo que diga la gente.', 'da igual', 'Ele não liga para o que as pessoas dizem.'],
      ['Antes me ____ la ropa, ahora no.', 'daba igual', 'Antes eu não ligava para roupa, agora ligo.', 'im'],
    ]),
    wild('dar pena', 'B1', 'dar pena, dar dó', 'to be a shame, to make you sad', 'hacer sentir tristeza o lástima', 'fazer sentir tristeza ou dó', [
      ['Me ____ ese perro sin dueño.', 'da pena', 'Me dá pena esse cachorro sem dono.'],
      ['Nos ____ vender la casa de los abuelos.', 'dio pena', 'Nos deu pena vender a casa dos avós.', 'pp'],
      ['Me ____ los peces en una pecera tan pequeña.', 'dan pena', 'Me dão dó os peixes num aquário tão pequeno.'],
    ], { topics: ['feelings'], note: 'Cuidado: no México, na Colômbia e na América Central, me da pena costuma ser "tenho vergonha".' }),
    wild('dar vergüenza', 'B1', 'dar vergonha', 'to be embarrassing, to embarrass', 'hacer que uno se ponga rojo delante de los demás', 'fazer a pessoa ficar vermelha na frente dos outros', [
      ['Me ____ hablar en público.', 'da vergüenza', 'Me dá vergonha falar em público.'],
      ['Nos ____ llegar tan tarde a la boda.', 'dio vergüenza', 'Ficamos com vergonha de chegar tão tarde ao casamento.', 'pp'],
      ['¿No te ____ mentir así?', 'da vergüenza', 'Você não tem vergonha de mentir assim?'],
    ], { topics: ['feelings'] }),
    wild('darse prisa', 'B1', 'apressar-se, andar logo', 'to hurry up', 'hacer algo más rápido', 'fazer algo mais rápido', [
      ['Si no nos ____, perderemos el avión.', 'damos prisa', 'Se não nos apressarmos, perderemos o avião.'],
      ['Se ____ y terminó antes que nadie.', 'dio prisa', 'Ela se apressou e terminou antes de todo mundo.', 'pp'],
      ['Ya empieza la película. ¿Por qué no te ____?', 'das prisa', 'O filme já vai começar. Por que você não anda logo?'],
    ], { note: 'Na América se diz mais apurarse: ¡apúrate!' }),
    wild('darse una ducha', 'B1', 'tomar um banho', 'to take a shower', 'lavarse el cuerpo de pie, con agua que cae', 'lavar o corpo de pé, com água que cai', [
      ['Vengo del gimnasio: me ____ y salimos.', 'doy una ducha', 'Venho da academia: tomo um banho e a gente sai.'],
      ['Se ____ fría para despertarse.', 'dio una ducha', 'Tomou um banho frio para acordar.', 'pp'],
      ['En verano nos ____ antes de dormir.', 'damos una ducha', 'No verão tomamos um banho antes de dormir.'],
    ], { note: 'Num verbo só: ducharse na Espanha, bañarse em boa parte da América.' }),
    wild('dar con', 'B2', 'encontrar, descobrir', 'to find, to come up with', 'encontrar algo o a alguien después de buscar', 'encontrar algo ou alguém depois de procurar', [
      ['Busqué toda la tarde hasta ____ las llaves.', 'dar con', 'Procurei a tarde toda até encontrar as chaves.', 'inf'],
      ['Después de mil pruebas, los ingenieros ____ la solución.', 'dieron con', 'Depois de mil testes, os engenheiros descobriram a solução.', 'pp'],
      ['Si no ____ el hotel, pregunta en la farmacia.', 'das con', 'Se você não encontrar o hotel, pergunte na farmácia.'],
    ]),
    wild('dar a conocer', 'B2', 'divulgar, anunciar', 'to announce, to make known', 'decir algo nuevo al público', 'dizer algo novo ao público', [
      ['El jurado ____ el nombre del ganador mañana.', 'dará a conocer', 'O júri vai anunciar o nome do vencedor amanhã.', 'f'],
      ['La cantante ____ su nuevo disco en una entrevista.', 'dio a conocer', 'A cantora divulgou o novo disco numa entrevista.', 'pp'],
      ['Van a ____ los resultados el lunes.', 'dar a conocer', 'Vão divulgar os resultados na segunda.', 'inf'],
    ]),
    wild('darse por vencido', 'B2', 'dar-se por vencido, desistir', 'to give up', 'dejar de intentar algo', 'parar de tentar algo', [
      ['No te ____: falta muy poco.', 'des por vencido', 'Não desista: falta muito pouco.', 's'],
      ['Buscó el anillo tres días y al final se ____.', 'dio por vencido', 'Procurou o anel por três dias e no fim desistiu.', 'pp'],
      ['Dime la respuesta, me ____.', 'doy por vencido', 'Me diz a resposta, desisto.'],
    ], { note: 'Mulher diz me doy por vencida.' }),
  ],
}
