import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · tener. Many of them are "estar com" or "ser" in Portuguese.

export const tenerChallenge: WildcardChallenge = {
  id: 'es:wild:tener',
  verb: 'tener',
  about: 'Estar com fome, com pressa, com vontade… e tener que, tener en cuenta, tener lugar.',
  fromRoute: [
    fromRoute('es:tener:v:1', [
      ['Mi casa no ____ ascensor.', 'tiene', 'Meu prédio não tem elevador.'],
      ['Mis abuelos ____ una granja con diez caballos.', 'tenían', 'Meus avós tinham uma fazenda com dez cavalos.', 'im'],
      ['¿Cuántos hermanos ____ ustedes?', 'tienen', 'Quantos irmãos vocês têm?'],
    ]),
    fromRoute('es:tener-quimica:expr:1', [
      ['Los dos actores ____ desde la primera escena.', 'tienen química', 'Os dois atores têm química desde a primeira cena.'],
      ['Salimos una vez, pero no ____.', 'teníamos química', 'Saímos uma vez, mas não tínhamos química.', 'im'],
      ['Para cantar juntos hay que ____.', 'tener química', 'Para cantar juntos é preciso ter química.', 'inf'],
    ]),
    fromRoute('es:tener-cuerda-para-rato:expr:1', [
      ['Mi abuelo cumple noventa y ____.', 'tiene cuerda para rato', 'Meu avô faz noventa anos e ainda tem muito chão pela frente.'],
      ['Con motor nuevo, mi vieja moto ____.', 'tiene cuerda para rato', 'Com motor novo, minha moto velha ainda vai longe.'],
      ['A las tres de la mañana los novios todavía ____.', 'tenían cuerda para rato', 'Às três da manhã os noivos ainda tinham muito pique.', 'im'],
    ]),
  ],
  senses: [
    wild('tener', 'A2', 'estar com (fome, sede, sono)', 'to be (hungry, cold)', 'sentir algo en el cuerpo, como sed o sueño', 'sentir algo no corpo, como sede ou sono', [
      ['Dame agua, que ____ mucha sed.', 'tengo', 'Me dá água, que estou com muita sede.'],
      ['El bebé llora porque ____ sueño.', 'tiene', 'O bebê chora porque está com sono.'],
      ['¿Por qué no cenaste? ¿No ____ hambre?', 'tenías', 'Por que você não jantou? Não estava com fome?', 'im'],
    ], { n: 2, note: 'É mucha hambre e mucho frío: o que vem depois é substantivo. "Muy hambre" não existe.' }),
    wild('tener que', 'A2', 'ter que', 'to have to', 'ser obligatorio o necesario para alguien', 'ser obrigatório ou necessário para alguém', [
      ['Mañana ____ levantarme a las cinco.', 'tengo que', 'Amanhã tenho que me levantar às cinco.'],
      ['Estás muy cansado: ____ dormir más.', 'tienes que', 'Você está muito cansado: tem que dormir mais.'],
      ['Perdimos el último bus y ____ volver a pie.', 'tuvimos que', 'Perdemos o último ônibus e tivemos que voltar a pé.', 'pp'],
    ], { note: 'Sempre com que: tengo que ir. "Tengo de ir" não se usa.' }),
    wild('tener ganas de', 'A2', 'estar com vontade de', 'to feel like', 'querer hacer algo en este momento', 'querer fazer algo neste momento', [
      ['Hoy no ____ cocinar: pidamos una pizza.', 'tengo ganas de', 'Hoje não estou com vontade de cozinhar: vamos pedir uma pizza.'],
      ['¿____ ir al cine esta noche?', 'Tienes ganas de', 'Está com vontade de ir ao cinema hoje à noite?'],
      ['Los niños ____ ver la nieve.', 'tenían ganas de', 'As crianças estavam com vontade de ver a neve.', 'im'],
    ], { topics: ['feelings'] }),
    wild('tener razón', 'A2', 'ter razão, estar certo', 'to be right', 'decir lo correcto', 'dizer o que é certo', [
      ['Perdona, tú ____: era el otro camino.', 'tenías razón', 'Desculpa, você tinha razão: era o outro caminho.', 'im'],
      ['Mi abuela lo sabe todo: siempre ____.', 'tiene razón', 'Minha avó sabe tudo: sempre tem razão.'],
      ['Los clientes no siempre ____.', 'tienen razón', 'Os clientes nem sempre têm razão.'],
    ]),
    wild('tener prisa', 'A2', 'estar com pressa', 'to be in a hurry', 'necesitar llegar o terminar pronto', 'precisar chegar ou terminar logo', [
      ['No puedo hablar ahora, ____.', 'tengo prisa', 'Não posso falar agora, estou com pressa.'],
      ['Come despacio, que no ____.', 'tenemos prisa', 'Come devagar, que não estamos com pressa.'],
      ['El taxista ____ y pasó en rojo.', 'tenía prisa', 'O taxista estava com pressa e passou no vermelho.', 'im'],
    ], { note: 'Na América também se ouve estar apurado.' }),
    wild('tener cuidado', 'A2', 'tomar cuidado', 'to be careful', 'poner atención para evitar un peligro', 'prestar atenção para evitar um perigo', [
      ['Hay que ____ al cruzar esta avenida.', 'tener cuidado', 'É preciso tomar cuidado ao atravessar esta avenida.', 'inf'],
      ['Si no ____, te vas a quemar.', 'tienes cuidado', 'Se não tomar cuidado, você vai se queimar.'],
      ['Yo siempre ____ con los perros que no conozco.', 'tengo cuidado', 'Eu sempre tomo cuidado com os cachorros que não conheço.'],
    ]),
    wild('tener suerte', 'A2', 'ter sorte', 'to be lucky', 'recibir algo bueno por casualidad', 'receber algo bom por acaso', [
      ['____: quedaba una sola entrada.', 'Tuvimos suerte', 'Tivemos sorte: restava só um ingresso.', 'pp'],
      ['Si ____, veremos ballenas desde la playa.', 'tenemos suerte', 'Se tivermos sorte, veremos baleias da praia.'],
      ['Tú siempre ____ en las cartas.', 'tienes suerte', 'Você sempre tem sorte nas cartas.'],
    ]),
    wild('tener la culpa', 'B1', 'ter culpa, ser o culpado', 'to be to blame', 'ser el responsable de algo malo', 'ser o responsável por algo ruim', [
      ['Yo no ____ de que llueva.', 'tengo la culpa', 'Eu não tenho culpa de chover.'],
      ['El otro conductor ____ del accidente.', 'tuvo la culpa', 'O outro motorista foi o culpado do acidente.', 'pp'],
      ['Se rompió el vaso y nadie ____.', 'tiene la culpa', 'O copo quebrou e ninguém tem culpa.'],
    ]),
    wild('tener sentido', 'B1', 'fazer sentido', 'to make sense', 'ser lógico, poder entenderse', 'ser lógico, dar para entender', [
      ['Lo que dices no ____.', 'tiene sentido', 'O que você diz não faz sentido.'],
      ['Ahora sus palabras ____: ya sé la verdad.', 'tienen sentido', 'Agora as palavras dele fazem sentido: já sei a verdade.'],
      ['La película era bonita, pero el final no ____.', 'tenía sentido', 'O filme era bonito, mas o final não fazia sentido.', 'im'],
    ], { note: 'Em espanhol é tener, não hacer. No Chile se ouve hacer sentido, mas a forma geral é tener sentido.' }),
    wild('tener éxito', 'B1', 'fazer sucesso, dar certo', 'to be successful', 'llegar a la meta o gustar a mucha gente', 'chegar à meta ou agradar muita gente', [
      ['Su primer disco ____ en toda América.', 'tuvo éxito', 'O primeiro disco dela fez sucesso em toda a América.', 'pp'],
      ['Para ____ hay que trabajar mucho.', 'tener éxito', 'Para ter sucesso é preciso trabalhar muito.', 'inf'],
      ['Sus novelas ____ en otros países.', 'tienen éxito', 'Os romances dele fazem sucesso em outros países.'],
    ], { note: 'Falso amigo: éxito é sucesso; suceso é um acontecimento.' }),
    wild('tener en cuenta', 'B1', 'levar em conta', 'to take into account, to keep in mind', 'pensar en un dato antes de decidir', 'pensar num dado antes de decidir', [
      ['Antes de comprar la casa, ____ el ruido.', 'ten en cuenta', 'Antes de comprar a casa, leve em conta o barulho.', 'i'],
      ['El jefe nunca ____ mi opinión.', 'tiene en cuenta', 'O chefe nunca leva em conta a minha opinião.'],
      ['Hay que ____ que es domingo y todo cierra.', 'tener en cuenta', 'É preciso levar em conta que é domingo e tudo fecha.', 'inf'],
    ]),
    wild('tener en mente', 'B1', 'ter em mente, estar pensando em', 'to have in mind', 'pensar en algo como plan o idea', 'pensar em algo como plano ou ideia', [
      ['¿Qué color ____ para la cocina?', 'tienes en mente', 'Que cor você tem em mente para a cozinha?'],
      ['No ____ mudarme este año.', 'tengo en mente', 'Não estou pensando em me mudar este ano.'],
      ['La novia ____ una fiesta pequeña, pero vinieron doscientos.', 'tenía en mente', 'A noiva tinha em mente uma festa pequena, mas vieram duzentos.', 'im'],
    ], { note: 'A mesma imagem do português e do inglês.' }),
    wild('tener lugar', 'B2', 'acontecer, realizar-se', 'to take place', 'pasar o celebrarse en un sitio o en una fecha', 'acontecer ou ser celebrado num local ou numa data', [
      ['La boda ____ en una playa.', 'tuvo lugar', 'O casamento aconteceu numa praia.', 'pp'],
      ['La reunión del club ____ cada lunes.', 'tiene lugar', 'A reunião do clube acontece toda segunda.'],
      ['El concierto ____ en la plaza el sábado que viene.', 'tendrá lugar', 'O show vai acontecer na praça no sábado que vem.', 'f'],
    ]),
    wild('tener un as bajo la manga', 'B2', 'ter uma carta na manga', 'to have an ace up your sleeve', 'guardar una ventaja secreta para el momento justo', 'guardar uma vantagem secreta para a hora certa', [
      ['Parecía perdida, pero la abogada ____.', 'tenía un as bajo la manga', 'Parecia perdida, mas a advogada tinha uma carta na manga.', 'im'],
      ['No te rindas todavía: yo ____.', 'tengo un as bajo la manga', 'Não desista ainda: eu tenho uma carta na manga.'],
      ['Para negociar con ese hombre hay que ____.', 'tener un as bajo la manga', 'Para negociar com esse homem é preciso ter uma carta na manga.', 'inf'],
    ], { note: 'A mesma imagem nas três línguas: as é o ás do baralho.' }),
    wild('tener los días contados', 'B2', 'estar com os dias contados', 'days are numbered', 'ir a desaparecer o a terminar pronto', 'estar para desaparecer ou terminar logo', [
      ['El cine del barrio ____: nadie compra entradas.', 'tiene los días contados', 'O cinema do bairro está com os dias contados: ninguém compra ingresso.'],
      ['Sin aceite, el motor de tu coche ____.', 'tiene los días contados', 'Sem óleo, o motor do seu carro está com os dias contados.'],
      ['El rey sabía que su imperio ____.', 'tenía los días contados', 'O rei sabia que o império dele estava com os dias contados.', 'im'],
    ], { note: 'A mesma imagem nas três línguas.' }),
  ],
}
