import type { WildcardChallenge } from '../../types.ts'
import { why } from '../packs/helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · passer.

export const passerChallenge: WildcardChallenge = {
  id: 'fr:wild:passer',
  verb: 'passer',
  about: 'As férias, a prova, o sal, o aspirador: passer serve para tudo que anda, muda de mão ou acontece.',
  fromRoute: [
    fromRoute('fr:passer:v:1', [
      ['Le bus ____ toutes les dix minutes.', 'passe', 'O ônibus passa a cada dez minutos.'],
      ['Je ____ chez toi vers midi.', 'passerai', 'Passo na sua casa por volta do meio-dia.', 'f'],
      ['Laissez ____ les enfants !', 'passer', 'Deixem as crianças passarem!', 'inf'],
    ]),
  ],
  senses: [
    wild('passer', 'A1', 'passar (tempo)', 'to spend (time)', 'utiliser du temps', 'usar o tempo', [
      ['Nous ____ nos vacances à la mer.', 'passons', 'Passamos as férias na praia.'],
      ["J'ai ____ la soirée à lire.", 'passé', 'Passei a noite lendo.', 'pc'],
      ['Elle veut ____ une semaine en Corse.', 'passer', 'Ela quer passar uma semana na Córsega.', 'inf'],
    ], why('Com uma ação, use **à** + verbo: **passer la journée à dormir**, "passar o dia dormindo". Aqui o passado é com **avoir**: **j\'ai passé**.'), { n: 2 }),
    wild('passer', 'A2', 'passar, alcançar (o sal)', 'to pass, to hand', 'donner une chose à une personne', 'dar uma coisa a uma pessoa', [
      ["Tu me ____ le sel, s'il te plaît ?", 'passes', 'Você me passa o sal, por favor?'],
      ["Il m'a ____ son numéro sur un ticket.", 'passé', 'Ele me passou o número dele num bilhete.', 'pc'],
      ['Tu peux me ____ Julie au téléphone ?', 'passer', 'Você pode passar o telefone para a Julie?', 'inf'],
    ], why('Também no telefone: **Je vous passe Madame Roux**, "Vou passar para a senhora Roux".'), { n: 3 }),
    wild('passer', 'A2', 'fazer, prestar (prova)', 'to take (an exam)', 'se présenter à un examen', 'apresentar-se a um exame', [
      ['Je ____ mon permis de conduire demain.', 'passe', 'Faço a prova da carteira de motorista amanhã.'],
      ['Elle a ____ un examen oral de français.', 'passé', 'Ela fez uma prova oral de francês.', 'pc'],
      ['Vous allez ____ trois tests ce matin.', 'passer', 'Vocês vão fazer três testes hoje de manhã.', 'inf'],
    ], why('Armadilha: **passer un examen** é só fazer a prova. Passar nela é **réussir** ou **avoir** son examen.'), { n: 4 }),
    wild('passer', 'A2', 'estar passando (filme, música)', 'to be on, to be showing', 'être montré au cinéma ou à la télé', 'ser exibido no cinema ou na TV', [
      ['Ce film ____ encore au cinéma du centre.', 'passe', 'Este filme ainda está passando no cinema do centro.'],
      ['Ma chanson préférée ____ à la radio.', 'passait', 'Minha música preferida estava tocando no rádio.', 'im'],
      ['Le match va ____ sur quelle chaîne ?', 'passer', 'O jogo vai passar em que canal?', 'inf'],
    ], why('Igual ao português: o filme **passa**. Com a TV, é **à la télé**; com o canal, **sur** la chaîne.'), { n: 5 }),
    wild('se passer', 'A2', 'acontecer, passar-se', 'to happen', 'arriver, avoir lieu', 'acontecer, ocorrer', [
      ["Qu'est-ce qui se ____ ici ?", 'passe', 'O que está acontecendo aqui?'],
      ["Tout s'est bien ____ à la frontière.", 'passé', 'Correu tudo bem na fronteira.', 'pc'],
      ["L'histoire se ____ dans un petit village.", 'passait', 'A história se passava num vilarejo.', 'im'],
    ], why("Só com a coisa: **il se passe**, **ça se passe**. A pergunta de quem chega atrasado: **Qu'est-ce qui se passe ?**")),
    wild('passer un coup de fil', 'A2', 'dar uma ligada, telefonar', 'to make a phone call', 'téléphoner, dans la langue de tous les jours', 'telefonar, na linguagem do dia a dia', [
      ['Je te ____ ce soir.', 'passe un coup de fil', 'Te dou uma ligada hoje à noite.'],
      ['Attends, je dois ____.', 'passer un coup de fil', 'Espere, preciso dar um telefonema.', 'inf'],
      ["Il m'a ____ de l'aéroport.", 'passé un coup de fil', 'Ele me deu uma ligada do aeroporto.', 'pc'],
    ], why('**Fil** é o fio, do tempo do telefone com fio. O **l** soa: "fil".')),
    wild("passer l'aspirateur", 'A2', 'passar o aspirador', 'to vacuum', 'nettoyer le sol avec une machine', 'limpar o chão com uma máquina', [
      ['Le chat se cache quand je ____.', "passe l'aspirateur", 'O gato se esconde quando eu passo o aspirador.'],
      ["C'est à ton tour de ____.", "passer l'aspirateur", 'É a sua vez de passar o aspirador.', 'inf'],
      ["J'ai ____ dans tout le minibus.", "passé l'aspirateur", 'Passei o aspirador no micro-ônibus inteiro.', 'pc'],
    ], why('Na mesma família: **passer le balai** (varrer) e **passer la serpillière** (passar pano no chão).')),
    wild('passer par', 'A2', 'passar por (um lugar)', 'to go through', "traverser un lieu avant d'arriver", 'atravessar um lugar antes de chegar', [
      ['Le train ____ Lyon et Avignon.', 'passe par', 'O trem passa por Lyon e Avignon.'],
      ["On est ____ la petite route, c'est plus joli.", 'passés par', 'Viemos pela estradinha, é mais bonito.', 'pc'],
      ['Pour sortir, il faut ____ la cuisine.', 'passer par', 'Para sair, é preciso passar pela cozinha.', 'inf'],
    ], why('Quando é "dar uma passada" num lugar, é **passer à** ou **passer chez**: **je passe chez Marie**.')),
    wild('passer commande', 'B1', 'fazer um pedido', 'to place an order', 'demander un produit à un magasin ou un plat au serveur', 'pedir um produto a uma loja ou um prato ao garçom', [
      ['Vous pouvez ____ sur notre site.', 'passer commande', 'O senhor pode fazer o pedido no nosso site.', 'inf'],
      ['Le restaurant ____ tous les lundis.', 'passe commande', 'O restaurante faz o pedido toda segunda.'],
      ['Nous avons ____ il y a une heure !', 'passé commande', 'Fizemos o pedido há uma hora!', 'pc'],
    ], why('É mais formal; à mesa, **commander** basta. **Une commande** é o pedido, não o comando.')),
    wild('passer une nuit blanche', 'B1', 'passar a noite em claro', 'to stay up all night', 'rester une nuit entière sans dormir', 'ficar uma noite inteira sem dormir', [
      ["J'ai ____ à cause du bébé.", 'passé une nuit blanche', 'Passei a noite em claro por causa do bebê.', 'pc'],
      ["Les étudiants ____ avant l'examen.", 'passent une nuit blanche', 'Os estudantes passam a noite em claro antes da prova.'],
      ['À mon âge, on évite de ____.', 'passer une nuit blanche', 'Na minha idade, a gente evita virar a noite.', 'inf'],
    ], why('"Noite branca" é a noite sem sono. Uma vez por ano, a **Nuit blanche** de Paris abre os museus até de manhã.')),
    wild('passer à autre chose', 'B1', 'mudar de assunto, virar a página', 'to move on', 'arrêter un sujet et en commencer un nouveau', 'parar um assunto e começar outro', [
      ['Oublie-le et ____ !', 'passe à autre chose', 'Esqueça-o e vire a página!', 'i'],
      ["C'est réglé, on peut ____.", 'passer à autre chose', 'Está resolvido, podemos mudar de assunto.', 'inf'],
      ['Il a pleuré un jour, puis il est ____.', 'passé à autre chose', 'Ele chorou um dia, depois virou a página.', 'pc'],
    ], why('Serve para a reunião e para o coração partido.')),
    wild('se passer de', 'B1', 'viver sem, dispensar', 'to do without', 'vivre sans une chose', 'viver sem uma coisa', [
      ['Je ne peux pas me ____ café.', 'passer de', 'Não consigo viver sem café.', 'inf'],
      ['Il se ____ voiture depuis un an.', 'passe de', 'Ele vive sem carro há um ano.'],
      ["On s'est ____ télé pendant tout l'été.", 'passés de', 'Ficamos sem TV o verão inteiro.', 'pc'],
    ], why('Não confunda com **se passer**, "acontecer". A frase pronta: **ça se passe de commentaires**, "dispensa comentários".')),
    wild('passer pour', 'B1', 'passar por, ser visto como', 'to be taken for', "sembler, pour les autres, être quelqu'un ou quelque chose", 'parecer, aos outros, ser alguém ou alguma coisa', [
      ['Avec cet accent, il ____ un Parisien.', 'passe pour', 'Com este sotaque, ele passa por parisiense.'],
      ['Je ne veux pas ____ un menteur.', 'passer pour', 'Não quero passar por mentiroso.', 'inf'],
      ['Avec ses lunettes, elle ____ la professeure.', 'passait pour', 'De óculos, ela passava pela professora.', 'im'],
    ], why('Quando é de propósito, vira **se faire passer pour**: **il se fait passer pour un médecin**.')),
  ],
}
