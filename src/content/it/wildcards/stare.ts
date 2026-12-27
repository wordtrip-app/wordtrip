import type { WildcardChallenge } from '../../types.ts'
import { why } from '../helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · stare.

export const stareChallenge: WildcardChallenge = {
  id: 'it:wild:stare',
  verb: 'stare',
  about: 'Além do "come stai?": stare veste, cabe, cala a boca e quase faz.',
  fromRoute: [
    fromRoute('it:stare:v:1', [
      ['Mio zio ____ molto meglio, per fortuna.', 'sta', 'Meu tio está muito melhor, por sorte.'],
      ['Oggi noi ____ a casa: piove.', 'stiamo', 'Hoje ficamos em casa: está chovendo.'],
      ['Vuoi ____ qui con noi stasera?', 'stare', 'Você quer ficar aqui conosco hoje à noite?', 'inf'],
    ]),
    fromRoute('it:stare-al-gioco:expr:1', [
      ['Lo zio ____ e si mette la barba finta.', 'sta al gioco', 'O tio entra na brincadeira e põe a barba falsa.'],
      ['Dai, bisogna ____!', 'stare al gioco', 'Vamos, é preciso entrar na brincadeira!', 'inf'],
      ['Se voi ____, facciamo una sorpresa a papà.', 'state al gioco', 'Se vocês entrarem na brincadeira, fazemos uma surpresa para o papai.'],
    ]),
  ],
  senses: [
    wild('stare', 'A2', 'cair bem, combinar (roupa, cor)', 'to suit', 'essere adatto o no a una persona', 'combinar ou não com uma pessoa', [
      ['Il verde ti ____ benissimo!', 'sta', 'O verde fica ótimo em você!'],
      ['Come mi ____ questi pantaloni?', 'stanno', 'Como ficam estas calças em mim?'],
      ['Quel cappello gli ____ malissimo.', 'stava', 'Aquele chapéu ficava péssimo nele.', 'im'],
    ], why('A roupa manda no verbo: **mi sta bene la giacca**, **mi stanno bene gli stivali**.'), { n: 2 }),
    wild('stare', 'B1', 'caber', 'to fit', 'avere abbastanza spazio in un posto', 'ter espaço suficiente num lugar', [
      ['In cinque non ci ____ in questa macchina.', 'stiamo', 'Em cinco não cabemos neste carro.'],
      ["Il divano non ci ____ nell'ascensore.", 'sta', 'O sofá não cabe no elevador.'],
      ['Le valigie ci ____ tutte?', 'stanno', 'Cabem todas as malas?'],
    ], why('Sempre com **ci**: **non ci sta**, "não cabe". Na gíria, **ci sta!** é "faz sentido, topo".'), { n: 3 }),
    wild('stare per', 'A2', 'estar prestes a', 'to be about to', 'essere vicino a fare qualcosa', 'estar perto de fazer algo', [
      ['Corri, il treno ____ partire!', 'sta per', 'Corra, o trem está para partir!'],
      ['Io ____ uscire quando ha squillato il telefono.', 'stavo per', 'Eu estava para sair quando o telefone tocou.', 'im'],
      ['Zitti, i leoni ____ mangiare.', 'stanno per', 'Quietos, os leões estão prestes a comer.'],
    ], why('Com infinitivo: **sto per uscire**, "já vou sair". Com gerúndio já começou: **sto uscendo**.')),
    wild('stare zitto', 'A2', 'calar-se, ficar quieto', 'to keep quiet', 'non parlare', 'não falar', [
      ['Mio fratello non ____ un minuto.', 'sta zitto', 'Meu irmão não fica quieto um minuto.'],
      ['Al cinema bisogna ____.', 'stare zitto', 'No cinema é preciso ficar calado.', 'inf'],
      ['Io ____, ma ho visto tutto.', 'sto zitto', 'Eu fico calado, mas vi tudo.'],
    ], why('Muda com a pessoa: **zitta**, **zitti**, **zitte**. **Stai zitto!** é seco; o educado é **Silenzio, per favore**.')),
    wild('stare attento', 'A2', 'tomar cuidado, prestar atenção', 'to watch out', 'guardare e ascoltare bene', 'olhar e escutar bem', [
      ['Se non ____, bruci la cipolla.', 'stai attento', 'Se você não tomar cuidado, queima a cebola.'],
      ['A lezione Pietro ____.', 'sta attento', 'Na aula o Pietro presta atenção.'],
      ['In curva devi ____.', 'stare attento', 'Na curva você tem que tomar cuidado.', 'inf'],
    ], why('Uma mulher diz **sto attenta**. Com **a**: **stai attento al cane**.')),
    wild('stare in piedi', 'A2', 'ficar em pé', 'to stand', 'non essere seduti', 'não estar sentado', [
      ["Sull'autobus io ____ volentieri.", 'sto in piedi', 'No ônibus eu fico em pé com prazer.'],
      ['Dopo la gara non riesco a ____.', 'stare in piedi', 'Depois da corrida não consigo ficar em pé.', 'inf'],
      ['I camerieri ____ dieci ore al giorno.', 'stanno in piedi', 'Os garçons ficam em pé dez horas por dia.'],
    ], why('De uma desculpa ruim se diz **non sta in piedi**: "não para em pé".')),
    wild('stare a dieta', 'A2', 'estar de dieta', 'to be on a diet', 'mangiare meno o in modo diverso per dimagrire', 'comer menos ou de outro jeito para emagrecer', [
      ['Io ____ dal lunedì al martedì.', 'sto a dieta', 'Faço dieta de segunda a terça.'],
      ['A Napoli è impossibile ____.', 'stare a dieta', 'Em Nápoles é impossível fazer dieta.', 'inf'],
      ['Il gatto ____ per ordine del veterinario.', 'sta a dieta', 'O gato está de dieta por ordem do veterinário.'],
    ], why('Também **essere a dieta**. Começar é **mettersi a dieta**, em geral na segunda.')),
    wild('stare insieme', 'A2', 'namorar; ficar juntos', 'to be together', "avere una relazione d'amore", 'ter uma relação amorosa', [
      ['Noi ____ da due anni.', 'stiamo insieme', 'Estamos juntos há dois anos.'],
      ['Anna e Paolo ____?', 'stanno insieme', 'A Anna e o Paolo namoram?'],
      ['Da ragazzi loro ____, poi si sono lasciati.', 'stavano insieme', 'Quando jovens eles namoravam, depois se separaram.', 'im'],
    ], why('É o jeito normal de dizer que namoram: **stiamo insieme**. O namorado é **il ragazzo**.')),
    wild('stare fermo', 'A2', 'ficar parado', 'to stay still', 'non muoversi', 'não se mexer', [
      ['Il bambino non ____ dal barbiere.', 'sta fermo', 'O menino não fica parado no barbeiro.'],
      ["____, c'è un'ape!", 'Stai fermo', 'Fique parado, tem uma abelha!', 'i'],
      ['Per la foto devo ____?', 'stare fermo', 'Para a foto tenho que ficar parado?', 'inf'],
    ], why('**Fermo** é parado, não firme. Muda com a pessoa: **stai ferma**, **state fermi**.')),
    wild('stare in pensiero', 'B1', 'ficar preocupado', 'to be worried', 'essere preoccupati per qualcuno', 'estar preocupado com alguém', [
      ['Chiama la mamma, che ____.', 'sta in pensiero', 'Ligue para a mamãe, que ela está preocupada.'],
      ['Io ____ finché non arrivi.', 'sto in pensiero', 'Fico preocupado até você chegar.'],
      ['Non ____: torno prima di mezzanotte.', 'stare in pensiero', 'Não se preocupe: volto antes da meia-noite.', 'i'],
    ], why('**Pensiero** é pensamento, e aqui, preocupação. **Senza pensieri** é viver sem preocupações.')),
    wild('stare a cuore', 'B1', 'ser muito importante (para alguém)', "to be close to one's heart", 'essere molto importante per qualcuno', 'ser muito importante para alguém', [
      ['Questo progetto mi ____.', 'sta a cuore', 'Este projeto é muito importante para mim.'],
      ['I nonni mi ____ più di tutto.', 'stanno a cuore', 'Os avós são o que tenho de mais importante.'],
      ['Le ____ la salute degli animali.', 'stava a cuore', 'A saúde dos animais era muito importante para ela.', 'im'],
    ], why('O que importa é o sujeito: **mi sta a cuore la pace**, como em **mi piace**.')),
    wild('stare alla larga', 'B2', 'manter distância', 'to stay away', 'non avvicinarsi a una persona o a un pericolo', 'não se aproximar de uma pessoa ou de um perigo', [
      ['____ da quel cane!', 'Stai alla larga', 'Fique longe daquele cachorro!', 'i'],
      ['Io ____ dai pettegolezzi.', 'sto alla larga', 'Eu fico longe das fofocas.'],
      ['Il medico mi ha detto di ____ dai dolci.', 'stare alla larga', 'O médico me disse para ficar longe dos doces.', 'inf'],
    ], why('Com **da**: **alla larga dai guai**, "longe das encrencas".')),
  ],
}
