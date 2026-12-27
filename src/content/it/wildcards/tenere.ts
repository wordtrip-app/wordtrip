import type { WildcardChallenge } from '../../types.ts'
import { why } from '../helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · tenere.

export const tenereChallenge: WildcardChallenge = {
  id: 'it:wild:tenere',
  verb: 'tenere',
  about: 'Segurar é só o começo: tenere guarda segredos, faz companhia e aguenta firme.',
  fromRoute: [
    fromRoute('it:tenere:v:1', [
      ['____ il cane, che passa un gatto!', 'Tieni', 'Segure o cachorro, que está passando um gato!', 'i'],
      ['Dove ____ lo zucchero, signora?', 'tiene', 'Onde a senhora guarda o açúcar?'],
      ['Puoi ____ questa borsa un attimo?', 'tenere', 'Você pode segurar esta bolsa um instante?', 'inf'],
    ]),
    fromRoute('it:tenere-il-broncio:expr:1', [
      ['Mia nipote ____ da stamattina.', 'tiene il broncio', 'Minha sobrinha está emburrada desde hoje de manhã.'],
      ['Non ____ per una partita persa!', 'tenere il broncio', 'Não fique emburrado por um jogo perdido!', 'i'],
      ['Da piccolo io ____ per ore.', 'tenevo il broncio', 'Quando pequeno, eu ficava emburrado por horas.', 'im'],
    ]),
  ],
  senses: [
    wild('tenere', 'A2', 'ficar com (não devolver)', 'to keep', 'non restituire o non buttare una cosa', 'não devolver ou não jogar fora uma coisa', [
      ['____ pure il resto!', 'Tenga', 'Pode ficar com o troco!', 'i'],
      ['Ho ____ tutte le tue lettere.', 'tenuto', 'Guardei todas as suas cartas.', 'pp'],
      ['Se ti piace il libro, lo puoi ____.', 'tenere', 'Se você gostar do livro, pode ficar com ele.', 'inf'],
    ], why('**Tieni!** também é o "toma!" de quem entrega algo. Para um senhor: **Tenga!**'), { n: 2 }),
    wild('tenere', 'B1', 'aguentar, ficar firme', 'to hold (not break)', 'restare forte senza rompersi o aprirsi', 'ficar forte sem se quebrar nem se abrir', [
      ['Questa colla ____ benissimo.', 'tiene', 'Esta cola segura muito bem.'],
      ['Speriamo che la corda ____!', 'tenga', 'Tomara que a corda aguente!', 's'],
      ['I freni non ____ più.', 'tengono', 'Os freios não seguram mais.'],
    ], why('É o verbo da cola, do nó e dos freios. A pessoa que aguenta é **resistere**.'), { n: 3 }),
    wild('tenere a', 'B1', 'fazer questão de, prezar', 'to care about', 'considerare molto importante qualcuno o qualcosa', 'considerar muito importante alguém ou algo', [
      ['Mio nonno ____ quella vecchia moto più che a sé stesso.', 'tiene a', 'Meu avô preza aquela moto velha mais do que a si mesmo.'],
      ['Io ____ dire una cosa importante.', 'tengo a', 'Faço questão de dizer uma coisa importante.'],
      ['I miei ____ questa tradizione.', 'tengono a', 'Os meus pais prezam esta tradição.'],
    ], why('Sem a coisa, com **ci**: **ci tengo!**, "faço questão!". E **ci tengo a te** é "gosto muito de você".')),
    wild('tenere compagnia', 'A2', 'fazer companhia', 'to keep company', 'stare con qualcuno perché non sia solo', 'ficar com alguém para que não fique só', [
      ['La radio mi ____ in viaggio.', 'tiene compagnia', 'O rádio me faz companhia na viagem.'],
      ['Rimango io a ____ al nonno.', 'tenere compagnia', 'Eu fico para fazer companhia ao vovô.', 'inf'],
      ['I gatti ____ a chi vive solo.', 'tengono compagnia', 'Os gatos fazem companhia a quem vive só.'],
    ], why('A companhia não se faz, se mantém: **mi tieni compagnia?**')),
    wild('tenere un segreto', 'A2', 'guardar um segredo', 'to keep a secret', 'sapere una cosa e non dirla a nessuno', 'saber uma coisa e não a dizer a ninguém', [
      ['Sai ____?', 'tenere un segreto', 'Você sabe guardar um segredo?', 'inf'],
      ["Mia cugina non ____ neanche per un'ora.", 'tiene un segreto', 'Minha prima não guarda um segredo nem por uma hora.'],
      ["Io ____ da trent'anni.", 'tengo un segreto', 'Guardo um segredo há trinta anos.'],
    ], why('Quem guarda bem é **una tomba**, um túmulo. Quem espalha é **un pettegolo**.')),
    wild('tenere a mente', 'B1', 'ter em mente, lembrar', 'to keep in mind', 'non dimenticare', 'não esquecer', [
      ['____ questo numero!', 'Tieni a mente', 'Guarde este número na cabeça!', 'i'],
      ['Non riesco a ____ tutti i nomi.', 'tenere a mente', 'Não consigo guardar todos os nomes.', 'inf'],
      ['Lei ____ ogni compleanno.', 'tiene a mente', 'Ela guarda na cabeça todos os aniversários.'],
    ], why('**La mente** aqui é a cabeça. Decorar de vez é **imparare a memoria**.')),
    wild('tenere conto', 'B1', 'levar em conta', 'to take into account', 'considerare un fatto prima di decidere', 'considerar um fato antes de decidir', [
      ['Il prezzo non ____ della mancia.', 'tiene conto', 'O preço não leva em conta a gorjeta.'],
      ['Bisogna ____ del traffico.', 'tenere conto', 'É preciso levar em conta o trânsito.', 'inf'],
      ['Avete ____ del fuso orario?', 'tenuto conto', 'Vocês levaram em conta o fuso horário?', 'pp'],
    ], why('Com **di**: **tieni conto del vento**. **Il conto** é também a conta do restaurante.')),
    wild('tenere per mano', 'A2', 'segurar pela mão', 'to hold hands', 'camminare con la mano nella mano di un altro', 'caminhar com a mão na mão de outro', [
      ['I nonni si ____ ancora oggi.', 'tengono per mano', 'Os avós ainda hoje andam de mãos dadas.'],
      ['Per attraversare mi ____?', 'tieni per mano', 'Para atravessar, você segura a minha mão?'],
      ['In mezzo alla folla devo ____ mia figlia.', 'tenere per mano', 'No meio da multidão tenho que segurar a mão da minha filha.', 'inf'],
    ], why('Dois juntos: **ci teniamo per mano**. A mão é irregular: **la mano**, **le mani**.')),
    wild('tenere in ordine', 'A2', 'manter arrumado', 'to keep tidy', 'avere sempre una casa o una stanza pulita', 'ter sempre uma casa ou um quarto limpo', [
      ['Chi ____ il giardino?', 'tiene in ordine', 'Quem cuida da arrumação do jardim?'],
      ['Un camper è facile da ____.', 'tenere in ordine', 'Um motorhome é fácil de manter arrumado.', 'inf'],
      ['Loro ____ perfino il garage.', 'tengono in ordine', 'Eles mantêm arrumada até a garagem.'],
    ], why('Arrumar é **mettere in ordine**; não deixar bagunçar de novo é **tenere in ordine**.')),
    wild('tenere la destra', 'B1', 'manter-se à direita', 'to keep right', 'guidare o camminare sul lato giusto della strada', 'dirigir ou andar no lado certo da estrada', [
      ['Sulla scala mobile si ____.', 'tiene la destra', 'Na escada rolante se fica à direita.'],
      ['In Italia bisogna ____.', 'tenere la destra', 'Na Itália é preciso manter-se à direita.', 'inf'],
      ['Se tu ____, gli altri possono superare.', 'tieni la destra', 'Se você se mantiver à direita, os outros podem ultrapassar.'],
    ], why('Mão da estrada como no Brasil. Na Austrália, por onde já passamos, é **la sinistra**.')),
    wild('tenere il passo', 'B2', 'acompanhar o ritmo', 'to keep up', 'andare veloce come gli altri', 'ir tão rápido quanto os outros', [
      ['Non riesco a ____ di mia nonna!', 'tenere il passo', 'Não consigo acompanhar o ritmo da minha avó!', 'inf'],
      ['Il piccolo negozio ____ dei grandi.', 'tiene il passo', 'A lojinha acompanha o ritmo das grandes.'],
      ["Per un'ora ho ____, poi basta.", 'tenuto il passo', 'Por uma hora acompanhei o ritmo, depois chega.', 'pp'],
    ], why('**Il passo** é o passo e também o ritmo. Com **di** ou **con**: **tenere il passo con i tempi**.')),
    wild('tenere le dita incrociate', 'B1', 'ficar de dedos cruzados', "to keep one's fingers crossed", 'sperare che tutto vada bene per qualcuno', 'torcer para que tudo dê certo para alguém', [
      ["Domani hai l'esame: io ____!", 'tengo le dita incrociate', 'Amanhã você tem a prova: fico de dedos cruzados!'],
      ['Tutti ____ per te.', 'tengono le dita incrociate', 'Todos estão de dedos cruzados por você.'],
      ['Non basta ____, devi studiare.', 'tenere le dita incrociate', 'Não basta ficar de dedos cruzados, você tem que estudar.', 'inf'],
    ], why('**Il dito**, mas **le dita**: no plural vira feminino em -a, como **le uova**.')),
  ],
}
