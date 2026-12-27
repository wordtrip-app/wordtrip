import type { WildcardChallenge } from '../../types.ts'
import { why } from '../helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · dare.

export const dareChallenge: WildcardChallenge = {
  id: 'it:wild:dare',
  verb: 'dare',
  about: 'Uma mão, uma olhada, razão, carona: dare entrega muito mais do que presentes.',
  fromRoute: [
    fromRoute('it:dare:v:1', [
      ['Mi ____ una penna, per favore?', 'dai', 'Me dá uma caneta, por favor?'],
      ['Ti ho ____ il mio indirizzo?', 'dato', 'Eu te dei o meu endereço?', 'pp'],
      ['I vicini ____ le chiavi al portiere.', 'danno', 'Os vizinhos dão as chaves ao porteiro.'],
    ]),
    fromRoute('it:dare-buca:expr:1', [
      ["Se mi ____ un'altra volta, non ti chiamo più!", 'dai buca', 'Se você me der bolo outra vez, não te ligo mais!'],
      ['Mi ha ____ sotto la pioggia.', 'dato buca', 'Ele me deu o bolo, debaixo de chuva.', 'pp'],
      ['Non si può ____ alla propria festa.', 'dare buca', 'Não dá para dar bolo na própria festa.', 'inf'],
    ]),
    fromRoute('it:dare-il-resto:expr:1', [
      ['Il barista mi ha ____ in monetine.', 'dato il resto', 'O barista me deu o troco em moedinhas.', 'pp'],
      ['Questa macchinetta non ____.', 'dà il resto', 'Esta máquina não dá troco.'],
      ['Aspetti, devo ancora ____ alla signora.', 'dare il resto', 'Espere, ainda tenho que dar o troco à senhora.', 'inf'],
    ]),
    fromRoute('it:dare-le-dimissioni:expr:1', [
      ['Lunedì il direttore ____.', 'dà le dimissioni', 'Na segunda o diretor pede demissão.'],
      ['Ha ____ con una torta.', 'dato le dimissioni', 'Pediu demissão com um bolo.', 'pp'],
      ['Sto pensando di ____ e aprire un bar.', 'dare le dimissioni', 'Estou pensando em pedir demissão e abrir um bar.', 'inf'],
    ]),
  ],
  senses: [
    wild('dare una mano', 'A1', 'dar uma mão, ajudar', 'to lend a hand', 'aiutare qualcuno', 'ajudar alguém', [
      ['Mi puoi ____ con le borse?', 'dare una mano', 'Você pode me dar uma mão com as sacolas?', 'inf'],
      ['Mio cugino ci ____ in cantina.', 'dà una mano', 'Meu primo nos ajuda na adega.'],
      ['I ragazzi hanno ____ al nonno.', 'dato una mano', 'Os garotos deram uma mão ao vovô.', 'pp'],
    ], why('Igual ao português. A resposta educada de quem não precisa: **Grazie, faccio da solo**.')),
    wild("dare un'occhiata", 'A2', 'dar uma olhada', 'to have a look', 'guardare velocemente', 'olhar rapidamente', [
      ['Vorrei solo ____, grazie.', "dare un'occhiata", 'Eu queria só dar uma olhada, obrigado.', 'inf'],
      ['Il meccanico ____ alle gomme.', "dà un'occhiata", 'O mecânico dá uma olhada nos pneus.'],
      ['Hai ____ al menù?', "dato un'occhiata", 'Você deu uma olhada no cardápio?', 'pp'],
    ], why("É a frase que salva nas lojas. Com **a**: **do un'occhiata al giornale**.")),
    wild('dare fastidio', 'A2', 'incomodar', 'to bother', 'disturbare o irritare qualcuno', 'perturbar ou irritar alguém', [
      ['Il fumo mi ____.', 'dà fastidio', 'A fumaça me incomoda.'],
      ['Da ragazzo ____ alle mie sorelle.', 'davo fastidio', 'Quando garoto, eu incomodava as minhas irmãs.', 'im'],
      ['Non ____ al cane mentre mangia.', 'dare fastidio', 'Não incomode o cachorro enquanto ele come.', 'i'],
    ], why('**Fastidio** é incômodo, não tédio: "fastio" de comida é **nausea**, e tédio é **noia**.')),
    wild('dare ragione', 'A2', 'dar razão', 'to agree with', 'dire che un altro pensa bene', 'dizer que o outro pensa certo', [
      ['Non mi ____ mai!', 'dai ragione', 'Você nunca me dá razão!'],
      ['Alla fine ho ____ a mia moglie.', 'dato ragione', 'No fim dei razão à minha mulher.', 'pp'],
      ["Mi dispiace, ma devo ____ all'arbitro.", 'dare ragione', 'Sinto muito, mas tenho que dar razão ao árbitro.', 'inf'],
    ], why('Quem está certo **ha ragione**; quem está errado **ha torto**.')),
    wild('dare del tu', 'A2', 'tratar por "tu"', 'to be on first-name terms', 'parlare in modo informale', 'falar de modo informal', [
      ['Ci possiamo ____?', 'dare del tu', 'Podemos nos tratar por "tu"?', 'inf'],
      ['Marta ____ anche al sindaco.', 'dà del tu', 'A Marta trata por "tu" até o prefeito.'],
      ['Mi ha ____ dal primo giorno.', 'dato del tu', 'Ele me tratou por "tu" desde o primeiro dia.', 'pp'],
    ], why('Quem propõe é o mais velho: **Diamoci del tu!** O formal é **dare del Lei**.')),
    wild('dare un passaggio', 'A2', 'dar carona', 'to give a lift', 'portare qualcuno in macchina', 'levar alguém de carro', [
      ['Ti ____ fino alla stazione?', 'do un passaggio', 'Te dou uma carona até a estação?'],
      ['Uno sconosciuto ci ha ____ sul trattore.', 'dato un passaggio', 'Um desconhecido nos deu carona no trator.', 'pp'],
      ['Mi puoi ____, per favore?', 'dare un passaggio', 'Você pode me dar uma carona, por favor?', 'inf'],
    ], why("Pedir carona na estrada, com o dedão, é **fare l'autostop**.")),
    wild('dare un esame', 'A2', 'fazer uma prova', 'to take an exam', 'andare davanti ai professori e mostrare che cosa si sa', 'ir diante dos professores e mostrar o que se sabe', [
      ['Domani mia figlia ____.', 'dà un esame', 'Amanhã a minha filha faz uma prova.'],
      ['Ho ____ di storia.', 'dato un esame', 'Fiz uma prova de história.', 'pp'],
      ['Prima di ____ non dormo mai.', 'dare un esame', 'Antes de fazer uma prova eu nunca durmo.', 'inf'],
    ], why("Na faculdade a prova se **dá**, mesmo sendo você o aluno. Quem passa **supera l'esame**.")),
    wild('dare da mangiare', 'A2', 'dar de comer', 'to feed', 'offrire del cibo a una persona o a un animale', 'oferecer comida a uma pessoa ou a um animal', [
      ['Chi ____ al gatto quando parti?', 'dà da mangiare', 'Quem dá de comer ao gato quando você viaja?'],
      ['Vietato ____ ai piccioni.', 'dare da mangiare', 'Proibido dar comida aos pombos.', 'inf'],
      ['Hai già ____ ai pesci?', 'dato da mangiare', 'Você já deu comida aos peixes?', 'pp'],
    ], why('Com **da**, não "de": **da mangiare**, **da bere**.')),
    wild('dare la colpa', 'B1', 'pôr a culpa', 'to blame', 'dire che qualcuno è responsabile di un errore', 'dizer que alguém é responsável por um erro', [
      ['Mio fratello ____ sempre al cane.', 'dà la colpa', 'Meu irmão sempre põe a culpa no cachorro.'],
      ['Non mi ____ se piove!', 'dare la colpa', 'Não ponha a culpa em mim se chover!', 'i'],
      ['Hanno ____ al vento.', 'dato la colpa', 'Puseram a culpa no vento.', 'pp'],
    ], why('A culpa se **dá a** alguém: **do la colpa al traffico**. "É minha culpa" é **è colpa mia**.')),
    wild('dare retta', 'B1', 'dar ouvidos, escutar', 'to listen to (advice)', 'ascoltare il consiglio di qualcuno', 'escutar o conselho de alguém', [
      ['Mio figlio non mi ____ mai.', 'dà retta', 'Meu filho nunca me escuta.'],
      ['Se mi avessi ____!', 'dato retta', 'Se você tivesse me escutado!', 'pp'],
      ['Non devi ____ alle voci.', 'dare retta', 'Você não deve dar ouvidos a boatos.', 'inf'],
    ], why('Uma nonna diz **Dammi retta!** antes de cada conselho, isto é, o dia inteiro.')),
    wild('dare su', 'B2', 'dar para (janela, porta)', 'to overlook', 'avere la vista verso un certo luogo', 'ter vista para certo lugar', [
      ['La mia camera ____ un cortile.', 'dà su', 'O meu quarto dá para um pátio.'],
      ['Le finestre ____ un campo di girasoli.', 'danno su', 'As janelas dão para um campo de girassóis.'],
      ['La vecchia cucina ____ un vicolo buio.', 'dava su', 'A cozinha antiga dava para um beco escuro.', 'im'],
    ], why('Com o artigo, **su** vira **sul**, **sulla**: **la finestra dà sul mare**.')),
    wild('dare per scontato', 'B2', 'dar como certo', 'to take for granted', 'considerare sicura una cosa senza controllare', 'considerar certa uma coisa sem verificar', [
      ['Non ____ niente, chiedi sempre.', 'dare per scontato', 'Não dê nada como certo, pergunte sempre.', 'i'],
      ['Ho ____ che venissi anche tu.', 'dato per scontato', 'Dei como certo que você também viria.', 'pp'],
      ["Troppa gente ____ l'amore degli altri.", 'dà per scontato', 'Gente demais dá como certo o amor dos outros.'],
    ], why('**Scontato** é também "com desconto". Na loja é ótimo; no amor, nem tanto.')),
  ],
}
