import type { WildcardChallenge } from '../../types.ts'
import { why } from '../helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · fare.

export const fareChallenge: WildcardChallenge = {
  id: 'it:wild:fare',
  verb: 'fare',
  about: 'O tempo, a profissão, as perguntas, o café da manhã: em italiano quase tudo se faz com fare.',
  fromRoute: [
    fromRoute('it:fare:v:1', [
      ['Che cosa ____ stasera, ragazzi?', 'fate', 'O que vocês vão fazer hoje à noite, pessoal?'],
      ['Chi ha ____ questo disegno?', 'fatto', 'Quem fez este desenho?', 'pp'],
      ['Non so che cosa ____ con tutte queste zucchine.', 'fare', 'Não sei o que fazer com tanta abobrinha.', 'inf'],
    ]),
    fromRoute('it:fare-la-fila:expr:1', [
      ['Ogni mattina i turisti ____ davanti al museo.', 'fanno la fila', 'Toda manhã os turistas fazem fila na frente do museu.'],
      ['Abbiamo ____ per un gelato, e ne valeva la pena.', 'fatto la fila', 'Fizemos fila por um sorvete, e valeu a pena.', 'pp'],
      ['Con il biglietto online non devi ____.', 'fare la fila', 'Com o ingresso on-line você não precisa fazer fila.', 'inf'],
    ]),
    fromRoute('it:fare-colpo:expr:1', [
      ['Con quella torta hai ____ su mia madre.', 'fatto colpo', 'Com aquele bolo você conquistou a minha mãe.', 'pp'],
      ['Luca vuole ____ e si è messo la cravatta.', 'fare colpo', 'O Luca quer impressionar e pôs gravata.', 'inf'],
      ['Il tuo accento ____ su tutti.', 'fa colpo', 'O seu sotaque impressiona todo mundo.'],
    ]),
    fromRoute('it:fare-le-valigie:expr:1', [
      ['Partiamo domani e non ho ancora ____.', 'fatto le valigie', 'Viajamos amanhã e ainda não fiz as malas.', 'pp'],
      ['Mio padre ____ tre giorni prima.', 'fa le valigie', 'Meu pai faz as malas três dias antes.'],
      ['Aiutami a ____, per favore.', 'fare le valigie', 'Me ajude a fazer as malas, por favor.', 'inf'],
    ]),
    fromRoute('it:fare-le-pulizie:expr:1', [
      ['Il sabato noi ____ con la musica alta.', 'facciamo le pulizie', 'No sábado fazemos faxina com a música alta.'],
      ['Chi ha ____? Brilla tutto!', 'fatto le pulizie', 'Quem fez a faxina? Está tudo brilhando!', 'pp'],
      ['Prima di ____, apri le finestre.', 'fare le pulizie', 'Antes de fazer a faxina, abra as janelas.', 'inf'],
    ]),
  ],
  senses: [
    wild('fare', 'A1', 'trabalhar como, ser (profissão)', 'to work as', 'avere un certo lavoro', 'ter certa profissão', [
      ['Mia sorella ____ la veterinaria.', 'fa', 'Minha irmã é veterinária.'],
      ['Io ____ il cuoco da dieci anni.', 'faccio', 'Sou cozinheiro há dez anos.'],
      ['Da giovane mio nonno ____ il pescatore.', 'faceva', 'Quando jovem, meu avô era pescador.', 'im'],
    ], why('Com artigo: **Faccio il cuoco**. Com essere, sem: **Sono cuoco**. Para perguntar: **Che lavoro fai?**'), { n: 2 }),
    wild('fare', 'A1', 'fazer, estar (o tempo)', 'to be (weather)', 'essere caldo, freddo o bello fuori', 'estar quente, frio ou bonito lá fora', [
      ['Oggi ____ un caldo terribile.', 'fa', 'Hoje está um calor terrível.'],
      ['Ieri ____ freddo anche al sole.', 'faceva', 'Ontem estava frio até no sol.', 'im'],
      ['Domani ____ bel tempo, dice la radio.', 'farà', 'Amanhã vai fazer tempo bom, diz o rádio.', 'f'],
    ], why('O clima faz: **fa caldo**, **fa freddo**. A pessoa tem: **ho caldo**, **ho freddo**.'), { n: 3 }),
    wild('fare colazione', 'A1', 'tomar café da manhã', 'to have breakfast', 'mangiare e bere la mattina', 'comer e beber de manhã', [
      ['Io ____ al bar sotto casa.', 'faccio colazione', 'Tomo café da manhã no bar embaixo de casa.'],
      ['Avete già ____?', 'fatto colazione', 'Vocês já tomaram café da manhã?', 'pp'],
      ['Prima di uscire voglio ____.', 'fare colazione', 'Antes de sair quero tomar café da manhã.', 'inf'],
    ], why('A colazione italiana é doce: cappuccino e cornetto. Almoçar e jantar têm verbo próprio: **pranzare** e **cenare**.')),
    wild('fare una domanda', 'A1', 'fazer uma pergunta', 'to ask a question', 'chiedere qualcosa per sapere la risposta', 'perguntar algo para saber a resposta', [
      ['Posso ____?', 'fare una domanda', 'Posso fazer uma pergunta?', 'inf'],
      ['Il bambino ____ ogni due minuti.', 'fa una domanda', 'O menino faz uma pergunta a cada dois minutos.'],
      ["Ti ho ____: dov'eri?", 'fatto una domanda', 'Eu te fiz uma pergunta: onde você estava?', 'pp'],
    ], why('**Una domanda** é uma pergunta. No banco ou na prefeitura, também é um pedido por escrito.')),
    wild('fare la spesa', 'A1', 'fazer compras (de mercado)', 'to do the grocery shopping', 'comprare il cibo per la casa', 'comprar a comida da casa', [
      ['Il martedì mia suocera ____ al mercato.', 'fa la spesa', 'Na terça a minha sogra faz compras na feira.'],
      ['Ho ____, ma ho dimenticato il pane!', 'fatto la spesa', 'Fiz as compras, mas esqueci o pão!', 'pp'],
      ['Vado a ____: ti serve qualcosa?', 'fare la spesa', 'Vou fazer compras: você precisa de algo?', 'inf'],
    ], why('**La spesa** é a do mercado. Roupas e presentes são **fare spese** ou **fare shopping**.')),
    wild('fare una passeggiata', 'A1', 'dar um passeio, uma caminhada', 'to go for a walk', "camminare un po' per piacere", 'caminhar um pouco por prazer', [
      ['Dopo cena noi ____ sul lungomare.', 'facciamo una passeggiata', 'Depois do jantar damos um passeio à beira-mar.'],
      ['Hai voglia di ____?', 'fare una passeggiata', 'Está com vontade de dar uma caminhada?', 'inf'],
      ['Abbiamo ____ con il cane.', 'fatto una passeggiata', 'Demos um passeio com o cachorro.', 'pp'],
    ], why('A caminhada se faz: **fare una passeggiata**. Mais curto e informal: **fare due passi**.')),
    wild('fare attenzione', 'A2', 'tomar cuidado, prestar atenção', 'to be careful', 'guardare bene per non sbagliare', 'olhar bem para não errar', [
      ['____ al gradino!', 'Fai attenzione', 'Cuidado com o degrau!', 'i'],
      ['Sul ghiaccio bisogna ____.', 'fare attenzione', 'No gelo é preciso tomar cuidado.', 'inf'],
      ['Mio figlio non ____ quando parlo.', 'fa attenzione', 'Meu filho não presta atenção quando eu falo.'],
    ], why('Com **a**: **fai attenzione al cane**. Só o grito de perigo é **Attenzione!**')),
    wild('fare male', 'A2', 'doer; fazer mal', 'to hurt', 'causare dolore o danno', 'causar dor ou dano', [
      ['Dopo la corsa mi ____ le ginocchia.', 'fanno male', 'Depois da corrida os meus joelhos doem.'],
      ['Questa scarpa mi ____.', 'fa male', 'Este sapato me machuca.'],
      ['Troppo sale può ____.', 'fare male', 'Sal demais pode fazer mal.', 'inf'],
    ], why('A parte do corpo manda no verbo: **mi fa male la testa**, **mi fanno male i piedi**.')),
    wild('fare tardi', 'A2', 'atrasar-se; ficar até tarde', 'to be late', "arrivare dopo l'ora giusta", 'chegar depois da hora certa', [
      ['Corri, o ____ a scuola!', 'fai tardi', 'Corra, ou você vai chegar atrasado à escola!'],
      ['Ieri abbiamo ____ con gli amici.', 'fatto tardi', 'Ontem ficamos até tarde com os amigos.', 'pp'],
      ['Non voglio ____ al matrimonio.', 'fare tardi', 'Não quero me atrasar para o casamento.', 'inf'],
    ], why('Também é ficar acordado até tarde. Estar atrasado neste momento é **essere in ritardo**.')),
    wild('fare finta', 'B1', 'fingir', 'to pretend', 'comportarsi come se una cosa fosse vera', 'agir como se uma coisa fosse verdade', [
      ['Il gatto ____ di dormire.', 'fa finta', 'O gato finge que está dormindo.'],
      ['Ho ____ di non sentire.', 'fatto finta', 'Fingi que não ouvi.', 'pp'],
      ['Non puoi ____ di niente.', 'fare finta', 'Você não pode fingir que nada aconteceu.', 'inf'],
    ], why('Com **di** + verbo: **faccio finta di dormire**. **Fare finta di niente** é fazer de conta que nada aconteceu.')),
    wild('fare in tempo', 'B1', 'dar tempo, conseguir a tempo', 'to make it in time', 'arrivare o finire prima che sia tardi', 'chegar ou terminar antes que seja tarde', [
      ['Se prendi un taxi, ____.', 'fai in tempo', 'Se você pegar um táxi, dá tempo.'],
      ['Non ho ____ a salutarla.', 'fatto in tempo', 'Não deu tempo de me despedir dela.', 'pp'],
      ['Come facciamo a ____?', 'fare in tempo', 'Como vamos conseguir a tempo?', 'inf'],
    ], why('Quem dá tempo é a pessoa: **non faccio in tempo**, "não vai dar tempo".')),
    wild('fare amicizia', 'A2', 'fazer amizade', 'to make friends', 'diventare amico di qualcuno', 'virar amigo de alguém', [
      ['Mia figlia ____ in cinque minuti.', 'fa amicizia', 'Minha filha faz amizade em cinco minutos.'],
      ['Abbiamo ____ in campeggio.', 'fatto amicizia', 'Fizemos amizade no camping.', 'pp'],
      ['Viaggiare aiuta a ____.', 'fare amicizia', 'Viajar ajuda a fazer amizade.', 'inf'],
    ], why('Sem artigo e com **con**: **ho fatto amicizia con i vicini**.')),
  ],
}
