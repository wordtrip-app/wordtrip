import type { WildcardChallenge } from '../../types.ts'
import { why } from '../helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · prendere.

export const prendereChallenge: WildcardChallenge = {
  id: 'it:wild:prendere',
  verb: 'prendere',
  about: 'O ônibus, o café, o sol, uma decisão: prendere pega quase tudo, e ainda vai buscar os amigos.',
  fromRoute: [
    fromRoute('it:prendere:v:1', [
      ['Che cosa ____, signora?', 'prende', 'O que a senhora vai tomar?'],
      ['____ la metro o andiamo a piedi?', 'Prendiamo', 'Pegamos o metrô ou vamos a pé?'],
      ['Qualcuno ha ____ la mia penna.', 'preso', 'Alguém pegou a minha caneta.', 'pp'],
    ]),
    fromRoute('it:prendere-un-granchio:expr:1', [
      ['Hai ____: il concerto era ieri!', 'preso un granchio', 'Você se enganou feio: o show era ontem!', 'pp'],
      ['Senza occhiali è facile ____.', 'prendere un granchio', 'Sem óculos é fácil se enganar.', 'inf'],
      ['Anche il professore ogni tanto ____.', 'prende un granchio', 'Até o professor de vez em quando se engana.'],
    ]),
    fromRoute('it:prendere-in-contropiede:expr:1', [
      ['La sua domanda mi ha ____.', 'preso in contropiede', 'A pergunta dele me pegou de surpresa.', 'pp'],
      ['Questa notizia ci ____.', 'prende in contropiede', 'Esta notícia nos pega desprevenidos.'],
      ['Per vincere bisogna ____ gli avversari.', 'prendere in contropiede', 'Para ganhar é preciso pegar os adversários no contrapé.', 'inf'],
    ]),
  ],
  senses: [
    wild('prendere', 'A2', 'buscar (alguém)', 'to pick up', 'andare in un posto a cercare una persona e portarla via', 'ir a um lugar procurar uma pessoa e levá-la', [
      ["Vai tu a ____ la zia all'aeroporto?", 'prendere', 'Você vai buscar a tia no aeroporto?', 'inf'],
      ['Chi ____ i bambini a scuola oggi?', 'prende', 'Quem busca as crianças na escola hoje?'],
      ['Alle sei ____ Giulia in stazione.', 'prendiamo', 'Às seis buscamos a Giulia na estação.'],
    ], why('Quase sempre com andare ou venire: **vado a prendere Anna**. Os pronomes colam no fim: **vengo a prenderti**.'), { n: 2 }),
    wild('prendere', 'B1', 'pegar, tirar (nota, multa)', 'to get', 'ricevere un voto, una multa o un premio', 'receber uma nota, uma multa ou um prêmio', [
      ['Mio figlio ha ____ dieci in matematica!', 'preso', 'Meu filho tirou dez em matemática!', 'pp'],
      ['Se parcheggi qui, ____ una multa.', 'prendi', 'Se você estacionar aqui, leva uma multa.'],
      ['Vorrei ____ un bel voto.', 'prendere', 'Eu queria tirar uma nota boa.', 'inf'],
    ], why('A nota e a multa se pegam: **ho preso otto**, **ho preso una multa**. Nada de tirare.'), { n: 3 }),
    wild('prendere il sole', 'A1', 'tomar sol', 'to sunbathe', 'restare in spiaggia per diventare più scuri', 'ficar na praia para se bronzear', [
      ['Le mie cugine ____ tutto il giorno.', 'prendono il sole', 'As minhas primas tomam sol o dia inteiro.'],
      ['A mezzogiorno è meglio non ____.', 'prendere il sole', 'Ao meio-dia é melhor não tomar sol.', 'inf'],
      ['Ho ____ senza crema, che errore!', 'preso il sole', 'Tomei sol sem protetor, que erro!', 'pp'],
    ], why('Com artigo: **il sole**. Quem exagera **si scotta**, se queima.')),
    wild('prendere una decisione', 'A2', 'tomar uma decisão', 'to make a decision', 'scegliere dopo aver pensato', 'escolher depois de pensar', [
      ['Entro lunedì dobbiamo ____.', 'prendere una decisione', 'Até segunda temos que tomar uma decisão.', 'inf'],
      ['Hanno ____ senza chiedermi niente.', 'preso una decisione', 'Tomaram uma decisão sem me perguntar nada.', 'pp'],
      ['Quando lei ____, non cambia idea.', 'prende una decisione', 'Quando ela toma uma decisão, não muda de ideia.'],
    ], why('Igual ao português. O verbo é **decidere**: **ho deciso**, "decidi".')),
    wild('prendere appuntamento', 'A2', 'marcar hora', 'to make an appointment', "fissare un giorno e un'ora con il medico o il parrucchiere", 'combinar dia e hora com o médico ou o cabeleireiro', [
      ['Vorrei ____ con la dottoressa Riva.', 'prendere appuntamento', 'Eu queria marcar hora com a doutora Riva.', 'inf'],
      ['Ho ____ dal dentista.', 'preso appuntamento', 'Marquei hora no dentista.', 'pp'],
      ['Mia madre ____ sempre di mattina.', 'prende appuntamento', 'Minha mãe sempre marca hora de manhã.'],
    ], why('**Un appuntamento** também é um encontro amoroso. O contexto (e o jaleco) resolve.')),
    wild('prendere freddo', 'A2', 'tomar friagem', 'to catch a chill', 'restare troppo tempo al gelo e forse ammalarsi', 'ficar tempo demais no gelo e talvez adoecer', [
      ['Copriti, o ____!', 'prendi freddo', 'Agasalhe-se, ou vai tomar friagem!'],
      ['Ho ____ allo stadio.', 'preso freddo', 'Tomei friagem no estádio.', 'pp'],
      ['La nonna ha paura di ____.', 'prendere freddo', 'A vovó tem medo de tomar friagem.', 'inf'],
    ], why('É a grande preocupação das nonnas. O resultado: **un raffreddore**, um resfriado.')),
    wild('prendere in prestito', 'A2', 'pegar emprestado', 'to borrow', 'usare una cosa di un altro e poi restituirla', 'usar uma coisa de outro e depois devolver', [
      ['Posso ____ il tuo ombrello?', 'prendere in prestito', 'Posso pegar o seu guarda-chuva emprestado?', 'inf'],
      ['Ho ____ tre libri.', 'preso in prestito', 'Peguei três livros emprestados.', 'pp'],
      ['Marco ____ la mia bici ogni domenica.', 'prende in prestito', 'O Marco pega a minha bicicleta emprestada todo domingo.'],
    ], why('Quem empresta faz o contrário: **prestare**. **Mi presti la bici?**, "me empresta a bicicleta?".')),
    wild('prendere sonno', 'B1', 'pegar no sono', 'to fall asleep', 'cominciare a dormire', 'começar a dormir', [
      ['Non riesco a ____ con questo caldo.', 'prendere sonno', 'Não consigo pegar no sono com este calor.', 'inf'],
      ['Il bambino ha finalmente ____.', 'preso sonno', 'O bebê finalmente pegou no sono.', 'pp'],
      ['Lei ____ appena tocca il cuscino.', 'prende sonno', 'Ela pega no sono assim que encosta no travesseiro.'],
    ], why('**Sonno** com dois n: com um só, **sono** é "eu sou". O verbo é **addormentarsi**.')),
    wild('prendere sul serio', 'B1', 'levar a sério', 'to take seriously', 'considerare importante una persona o una cosa', 'considerar importante uma pessoa ou uma coisa', [
      ['Nessuno mi ____ con questo cappello.', 'prende sul serio', 'Ninguém me leva a sério com este chapéu.'],
      ['Devi ____ il consiglio del medico.', 'prendere sul serio', 'Você deve levar a sério o conselho do médico.', 'inf'],
      ['Ho ____ la tua proposta.', 'preso sul serio', 'Levei a sério a sua proposta.', 'pp'],
    ], why('Aqui não se "leva", se pega. Sozinho, **Sul serio?** é o "Sério?" de espanto.')),
    wild('prendere fuoco', 'B1', 'pegar fogo', 'to catch fire', 'cominciare a bruciare', 'começar a queimar', [
      ['Attento, la tovaglia può ____!', 'prendere fuoco', 'Cuidado, a toalha de mesa pode pegar fogo!', 'inf'],
      ['Il motore ha ____ in salita.', 'preso fuoco', 'O motor pegou fogo na subida.', 'pp'],
      ['La carta ____ in un attimo.', 'prende fuoco', 'O papel pega fogo num instante.'],
    ], why('Pega fogo sozinho: **prendere fuoco**. Quem põe fogo: **dare fuoco**.')),
    wild('prendere posto', 'B1', 'sentar-se, ocupar o lugar', 'to take a seat', 'sedersi in un teatro, in un treno o a tavola', 'sentar-se num teatro, num trem ou à mesa', [
      ['Signori, potete ____.', 'prendere posto', 'Senhores, podem tomar os seus lugares.', 'inf'],
      ['Gli invitati ____ vicino agli sposi.', 'prendono posto', 'Os convidados se sentam perto dos noivos.'],
      ['Abbiamo ____ in prima fila.', 'preso posto', 'Sentamos na primeira fila.', 'pp'],
    ], why('Tom formal, de teatro e de avião. Entre amigos: **Siediti!**')),
    wild('prendere una storta', 'B2', 'torcer o pé', 'to sprain an ankle', 'farsi un danno al piede camminando male', 'machucar o pé pisando de mau jeito', [
      ['Con quei tacchi puoi ____.', 'prendere una storta', 'Com esses saltos você pode torcer o pé.', 'inf'],
      ['Ho ____ sulle scale del Duomo.', 'preso una storta', 'Torci o pé na escadaria da catedral.', 'pp'],
      ['Se il portiere ____, chi gioca?', 'prende una storta', 'Se o goleiro torcer o pé, quem joga?'],
    ], why('**Storta** vem de **storto**, "torto". A torção também se **pega**, como um resfriado.')),
    wild('prendere spunto', 'B2', 'inspirar-se, tirar uma ideia', 'to take inspiration', "usare l'idea di un altro per creare la propria", 'usar a ideia de outro para criar a sua', [
      ['Il regista ____ da una storia vera.', 'prende spunto', 'O diretor se inspira numa história real.'],
      ['Per la cena ho ____ da te.', 'preso spunto', 'Para o jantar peguei a ideia de você.', 'pp'],
      ['Dai quadri si può ____ per i vestiti.', 'prendere spunto', 'Dos quadros se pode tirar ideias para as roupas.', 'inf'],
    ], why('Com **da**: **prendo spunto da un libro**. É elegante; copiar é **copiare**.')),
  ],
}
