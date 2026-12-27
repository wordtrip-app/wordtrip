import type { WildcardChallenge } from '../../types.ts'
import { why } from '../helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · andare.

export const andareChallenge: WildcardChallenge = {
  id: 'it:wild:andare',
  verb: 'andare',
  about: 'Andare não só vai: funciona, estraga, se dá bem com todos e até tem vontade.',
  fromRoute: [
    fromRoute('it:andare:v:1', [
      ['Dove ____ in vacanza, ragazzi?', 'andate', 'Aonde vocês vão nas férias, pessoal?'],
      ['Mia sorella è ____ a Verona in treno.', 'andata', 'Minha irmã foi a Verona de trem.', 'pp'],
      ['Devo ____ in farmacia.', 'andare', 'Preciso ir à farmácia.', 'inf'],
    ]),
    fromRoute('it:andare-a-convivere:expr:1', [
      ['A giugno Sara e Leo ____.', 'vanno a convivere', 'Em junho a Sara e o Leo vão morar juntos.'],
      ['Prima di ____ litigavamo meno.', 'andare a convivere', 'Antes de morar juntos a gente brigava menos.', 'inf'],
      ['Siamo ____ in venti metri quadri.', 'andati a convivere', 'Fomos morar juntos em vinte metros quadrados.', 'pp'],
    ]),
    fromRoute('it:andare-a-tempo:expr:1', [
      ['Quando ballo, non ____.', 'vado a tempo', 'Quando danço, não acompanho o ritmo.'],
      ["Il coro ____ con l'organo.", 'va a tempo', 'O coral acompanha o ritmo do órgão.'],
      ['Con il metronomo è facile ____.', 'andare a tempo', 'Com o metrônomo é fácil acompanhar o ritmo.', 'inf'],
    ]),
    fromRoute('it:andare-a-letto-con-le-galline:expr:1', [
      ['In campagna noi ____.', 'andiamo a letto con le galline', 'No campo dormimos com as galinhas.'],
      ['Mio nonno ____ e si alza alle quattro.', 'va a letto con le galline', 'Meu avô dorme com as galinhas e se levanta às quatro.'],
      ['Domani partiamo presto: conviene ____.', 'andare a letto con le galline', 'Amanhã saímos cedo: convém dormir com as galinhas.', 'inf'],
    ]),
  ],
  senses: [
    wild('andare', 'A2', 'funcionar', 'to work, to run', 'funzionare, detto di una macchina o di un apparecchio', 'funcionar, dito de um carro ou de um aparelho', [
      ['Il mio telefono non ____ più.', 'va', 'O meu celular não funciona mais.'],
      ['Questo camper ____ a gasolio.', 'andava', 'Este motorhome funcionava a diesel.', 'im'],
      ["Le luci non ____: chiamo l'elettricista.", 'vanno', 'As luzes não funcionam: vou chamar o eletricista.'],
    ], why('Se diz tanto quanto **funzionare**: **il computer non va**, "o computador não funciona".'), { n: 2 }),
    wild('andare', 'A2', 'ter vontade, topar', 'to feel like', 'avere voglia di qualcosa', 'ter vontade de algo', [
      ['Ti ____ un gelato?', 'va', 'Topa um sorvete?'],
      ['Non mi ____ di uscire stasera.', 'va', 'Não estou com vontade de sair hoje à noite.'],
      ['A chi ____ due spaghetti?', 'vanno', 'Quem topa um espaguete?'],
    ], why('Funciona como **mi piace**: **mi va**, **mi vanno**. Com verbo, **di**: **ti va di ballare?**'), { n: 3 }),
    wild('andare a trovare', 'A2', 'visitar (uma pessoa)', 'to visit (a person)', 'fare visita a una persona', 'fazer visita a uma pessoa', [
      ['La domenica noi ____ gli zii.', 'andiamo a trovare', 'No domingo visitamos os tios.'],
      ["Voglio ____ un'amica a Bari.", 'andare a trovare', 'Quero visitar uma amiga em Bari.', 'inf'],
      ['Siamo ____ il nonno in ospedale.', 'andati a trovare', 'Fomos visitar o vovô no hospital.', 'pp'],
    ], why('Só para gente. Museu e cidade se visitam com **visitare**.')),
    wild('andare via', 'A1', 'ir embora', 'to leave', 'lasciare un posto', 'deixar um lugar', [
      ['È tardi, io ____.', 'vado via', 'É tarde, vou embora.'],
      ['Lucia è ____ senza salutare.', 'andata via', 'A Lucia foi embora sem se despedir.', 'pp'],
      ['Perché vuoi già ____?', 'andare via', 'Por que você já quer ir embora?', 'inf'],
    ], why('Uma mancha teimosa também **non va via**. Com mais emoção: **me ne vado!**')),
    wild('andare avanti', 'A2', 'seguir em frente, continuar', 'to go on', 'continuare', 'continuar', [
      ['____ fino al semaforo.', 'Vada avanti', 'Siga em frente até o semáforo.', 'i'],
      ['Lo spettacolo deve ____!', 'andare avanti', 'O show tem que continuar!', 'inf'],
      ['La riunione ____ da tre ore.', 'va avanti', 'A reunião se arrasta há três horas.'],
    ], why('O contrário é **tornare indietro**. Um relógio que **va avanti** está adiantado.')),
    wild("andare d'accordo", 'A2', 'dar-se bem', 'to get along', 'avere un buon rapporto con qualcuno', 'ter uma boa relação com alguém', [
      ['Io e mia suocera ____.', "andiamo d'accordo", 'Eu e a minha sogra nos damos bem.'],
      ['Il cane e il gatto non ____.', "vanno d'accordo", 'O cachorro e o gato não se dão bem.'],
      ['Con lui è facile ____.', "andare d'accordo", 'Com ele é fácil se dar bem.', 'inf'],
    ], why('Sozinho, **d\'accordo!** é "combinado!". Quem concorda **è d\'accordo**.')),
    wild('andare a piedi', 'A1', 'ir a pé', 'to go on foot', 'camminare invece di prendere un mezzo', 'caminhar em vez de pegar um transporte', [
      ['Al lavoro io ____.', 'vado a piedi', 'Ao trabalho eu vou a pé.'],
      ['È vicino, possiamo ____.', 'andare a piedi', 'É perto, podemos ir a pé.', 'inf'],
      ['I pellegrini sono ____ fino a Roma.', 'andati a piedi', 'Os peregrinos foram a pé até Roma.', 'pp'],
    ], why('No plural: **a piedi**, com os dois pés. Os outros são com **in**: **in treno**, **in bici**.')),
    wild('andare a male', 'A2', 'estragar (comida)', 'to go bad', 'diventare cattivo, detto del cibo', 'ficar ruim, dito da comida', [
      ['Fuori dal frigo il pesce ____.', 'va a male', 'Fora da geladeira o peixe estraga.'],
      ['Il latte è ____.', 'andato a male', 'O leite estragou.', 'pp'],
      ['Mangia le pesche prima che comincino ad ____.', 'andare a male', 'Coma os pêssegos antes que comecem a estragar.', 'inf'],
    ], why('Só para comida. Um aparelho que estraga **si rompe**.')),
    wild('andare in pensione', 'B1', 'aposentar-se', 'to retire', 'smettere di lavorare a una certa età', 'parar de trabalhar em certa idade', [
      ['Mio padre ____ a maggio.', 'va in pensione', 'Meu pai se aposenta em maio.'],
      ['Appena posso ____, compro una barca.', 'andare in pensione', 'Assim que puder me aposentar, compro um barco.', 'inf'],
      ["La maestra è ____ l'anno scorso.", 'andata in pensione', 'A professora se aposentou no ano passado.', 'pp'],
    ], why('**La pensione** é a aposentadoria e também uma pousada simples. O aposentado é **il pensionato**.')),
    wild('andare a ruba', 'B2', 'vender como água', 'to sell like hot cakes', 'essere venduto molto velocemente', 'ser vendido muito depressa', [
      ["I biglietti ____ in un'ora.", 'vanno a ruba', 'Os ingressos vendem como água em uma hora.'],
      ['La sua marmellata ____ al mercato.', 'va a ruba', 'A geleia dela vende como água na feira.'],
      ['Questo modello è ____.', 'andato a ruba', 'Este modelo vendeu como água.', 'pp'],
    ], why('Vem de **rubare**, roubar: some tão rápido que parece furto.')),
    wild('andare in onda', 'B2', 'ir ao ar', 'to be broadcast', 'essere trasmesso alla radio o in televisione', 'ser transmitido no rádio ou na televisão', [
      ['Il telegiornale ____ alle otto.', 'va in onda', 'O telejornal vai ao ar às oito.'],
      ['Stasera la mia intervista può ____.', 'andare in onda', 'Hoje à noite a minha entrevista pode ir ao ar.', 'inf'],
      ['La prima puntata è ____ ieri.', 'andata in onda', 'O primeiro episódio foi ao ar ontem.', 'pp'],
    ], why("**L'onda** é a onda, também a do rádio. Ao vivo é **in diretta**.")),
    wild('andare a monte', 'B2', 'ir por água abaixo', 'to fall through', 'fallire, detto di un progetto', 'fracassar, dito de um projeto', [
      ['Se piove, il nostro piano ____.', 'va a monte', 'Se chover, o nosso plano vai por água abaixo.'],
      ['Il matrimonio è ____.', 'andato a monte', 'O casamento foi por água abaixo.', 'pp'],
      ['Non lasciare che le vacanze possano ____.', 'andare a monte', 'Não deixe que as férias possam ir por água abaixo.', 'inf'],
    ], why('No Brasil o plano vai água abaixo; na Itália, vai para o monte, o das cartas descartadas.')),
  ],
}
