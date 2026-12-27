import type { WildcardChallenge } from '../../types.ts'
import { why } from '../helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · mettere.

export const mettereChallenge: WildcardChallenge = {
  id: 'it:wild:mettere',
  verb: 'mettere',
  about: 'Roupa, medo, tempo, ordem: mettere põe tudo no lugar, e mettersi a começa qualquer coisa.',
  fromRoute: [
    fromRoute('it:mettere:v:1', [
      ['____ le chiavi sul tavolo, per favore.', 'Metti', 'Ponha as chaves na mesa, por favor.', 'i'],
      ['Dove hai ____ il telecomando?', 'messo', 'Onde você pôs o controle remoto?', 'pp'],
      ['I miei nonni ____ il vino in cantina.', 'mettono', 'Os meus avós põem o vinho na adega.'],
    ]),
    fromRoute('it:mettere-su-famiglia:expr:1', [
      ['Prima di ____ vogliono viaggiare.', 'mettere su famiglia', 'Antes de formar família, eles querem viajar.', 'inf'],
      ['Mio fratello ha ____ in Canada.', 'messo su famiglia', 'Meu irmão formou família no Canadá.', 'pp'],
      ['Oggi si ____ più tardi.', 'mette su famiglia', 'Hoje se forma família mais tarde.'],
    ]),
    fromRoute('it:mettere-mi-piace:expr:1', [
      ['Mia zia ____ a tutte le mie foto.', 'mette mi piace', 'Minha tia curte todas as minhas fotos.'],
      ['Hai ____ al video del gatto?', 'messo mi piace', 'Você curtiu o vídeo do gato?', 'pp'],
      ['Per vincere il premio devi ____.', 'mettere mi piace', 'Para ganhar o prêmio você tem que curtir.', 'inf'],
    ]),
    fromRoute('it:mettersi-insieme:expr:1', [
      ['Secondo me quei due si ____ prima di Natale.', 'mettono insieme', 'Acho que aqueles dois começam a namorar antes do Natal.'],
      ["Si sono ____ all'università.", 'messi insieme', 'Eles começaram a namorar na faculdade.', 'pp'],
      ['Dopo anni di amicizia, vogliono ____.', 'mettersi insieme', 'Depois de anos de amizade, querem namorar.', 'inf'],
    ]),
  ],
  senses: [
    wild('mettere', 'A2', 'vestir, pôr (roupa)', 'to put on', 'coprire il corpo con un vestito, le scarpe o altro', 'cobrir o corpo com uma roupa, os sapatos ou outra coisa', [
      ['Fuori nevica: ti ____ il cappotto?', 'metti', 'Lá fora está nevando: você vai pôr o casaco?'],
      ['Oggi mi ____ le scarpe comode.', 'metto', 'Hoje vou pôr os sapatos confortáveis.'],
      ['Lei si è ____ un vestito rosso.', 'messa', 'Ela pôs um vestido vermelho.', 'pp'],
    ], why('Com mi, ti, si: **mi metto la giacca**. Usar no corpo é **portare**; tirar é **togliersi**.'), { n: 2 }),
    wild('mettere', 'A2', 'levar (tempo)', 'to take (time)', 'avere bisogno di un certo tempo per finire o arrivare', 'precisar de certo tempo para terminar ou chegar', [
      ['Quanto ci ____ ad arrivare, ragazzi?', 'mettete', 'Quanto tempo vocês levam para chegar, pessoal?'],
      ["Ci ho ____ tre ore per montare l'armadio.", 'messo', 'Levei três horas para montar o armário.', 'pp'],
      ['La lettera ci ____ una settimana.', 'mette', 'A carta leva uma semana.'],
    ], why("Sempre com **ci**: **ci metto un'ora**. Sem dono, é **ci vuole**: **ci vuole un'ora**."), { n: 3 }),
    wild('mettersi a', 'A2', 'começar a, pôr-se a', 'to start to', 'cominciare a fare qualcosa', 'começar a fazer algo', [
      ['Se mi racconti la fine, mi ____ piangere.', 'metto a', 'Se você me contar o fim, eu começo a chorar.'],
      ['Il cane si ____ correre dietro al postino.', 'mette a', 'O cachorro começa a correr atrás do carteiro.'],
      ['A mezzanotte si sono ____ cantare.', 'messi a', 'À meia-noite eles começaram a cantar.', 'pp'],
    ], why('Mais repentino que **cominciare a**: **si è messo a ridere**, "ele caiu na risada".')),
    wild('mettere in ordine', 'A1', 'arrumar, pôr em ordem', 'to tidy up', 'sistemare le cose al loro posto', 'arrumar as coisas no lugar delas', [
      ['____ la tua stanza, subito!', 'Metti in ordine', 'Arrume o seu quarto, já!', 'i'],
      ['Ho ____ tutti i documenti.', 'messo in ordine', 'Pus todos os documentos em ordem.', 'pp'],
      ['La domenica mi piace ____ la cucina.', 'mettere in ordine', 'No domingo gosto de arrumar a cozinha.', 'inf'],
    ], why('Vale para o quarto e para as ideias. O contrário é deixar **in disordine**.')),
    wild('mettere in moto', 'A2', 'dar a partida, ligar (veículo)', 'to start (an engine)', 'accendere il motore di un veicolo', 'ligar o motor de um veículo', [
      ['Allacciate le cinture, io ____!', 'metto in moto', 'Apertem os cintos, vou dar a partida!'],
      ["D'inverno è difficile ____ il camper.", 'mettere in moto', 'No inverno é difícil ligar o motorhome.', 'inf'],
      ['Ha ____ ed è partito senza di noi.', 'messo in moto', 'Ele deu a partida e foi embora sem nós.', 'pp'],
    ], why('**Il moto** é o movimento; **la moto**, a motocicleta. Desligar é **spegnere il motore**.')),
    wild('mettere paura', 'A2', 'dar medo', 'to scare', 'spaventare qualcuno', 'assustar alguém', [
      ['I tuoni mi ____.', 'mettono paura', 'Os trovões me dão medo.'],
      ['Quel film mi ha ____.', 'messo paura', 'Aquele filme me deu medo.', 'pp'],
      ['Non volevo ____ al bambino.', 'mettere paura', 'Eu não queria assustar o menino.', 'inf'],
    ], why('O medo se põe em alguém: **mi mette paura**. Também se diz **mi fa paura**.')),
    wild('mettere in dubbio', 'B1', 'pôr em dúvida', 'to question', 'non essere sicuri che una cosa sia vera', 'não ter certeza de que uma coisa seja verdade', [
      ['Nessuno ____ la tua onestà.', 'mette in dubbio', 'Ninguém põe em dúvida a sua honestidade.'],
      ['Hanno ____ la mia firma.', 'messo in dubbio', 'Puseram em dúvida a minha assinatura.', 'pp'],
      ['È giusto ____ certe notizie.', 'mettere in dubbio', 'É justo duvidar de certas notícias.', 'inf'],
    ], why('**Dubbio** tem dois b. Quem não duvida diz **senza dubbio**, "sem dúvida".')),
    wild('mettere alla prova', 'B1', 'pôr à prova', 'to put to the test', 'controllare quanto vale una persona o una cosa', 'verificar quanto vale uma pessoa ou uma coisa', [
      ['Questo chef ci ____ ogni giorno.', 'mette alla prova', 'Este chef nos põe à prova todo dia.'],
      ['Il viaggio ha ____ la nostra pazienza.', 'messo alla prova', 'A viagem pôs à prova a nossa paciência.', 'pp'],
      ['Voglio ____ i miei freni in discesa.', 'mettere alla prova', 'Quero testar os meus freios na descida.', 'inf'],
    ], why("**La prova** aqui é o teste, e também o ensaio do teatro. A prova da escola é **l'esame**.")),
    wild('mettere a fuoco', 'B2', 'focar, pôr em foco', 'to bring into focus', "rendere chiara un'immagine o un'idea", 'tornar nítida uma imagem ou uma ideia', [
      ['Il telefono non ____ da così vicino.', 'mette a fuoco', 'O celular não foca tão de perto.'],
      ['Prima di parlare devi ____ il problema.', 'mettere a fuoco', 'Antes de falar você precisa enxergar bem o problema.', 'inf'],
      ['Ho ____ il viso, non lo sfondo.', 'messo a fuoco', 'Foquei o rosto, não o fundo.', 'pp'],
    ], why('**Fuoco** é fogo e também foco. Fora de foco: **sfocato**.')),
    wild('mettere piede', 'B2', 'pôr os pés', 'to set foot', 'entrare o arrivare in un luogo', 'entrar ou chegar a um lugar', [
      ['Non ____ in quel ristorante da anni.', 'metto piede', 'Não ponho os pés naquele restaurante há anos.'],
      ['Appena ho ____ a Roma, ha piovuto.', 'messo piede', 'Mal pus os pés em Roma, choveu.', 'pp'],
      ['Sogno di ____ sulla neve.', 'mettere piede', 'Sonho em pôr os pés na neve.', 'inf'],
    ], why('No singular e sem artigo: um pé só já basta, **mettere piede**.')),
  ],
}
