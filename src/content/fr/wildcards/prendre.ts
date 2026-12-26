import type { WildcardChallenge } from '../../types.ts'
import { why } from '../packs/helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · prendre.

export const prendreChallenge: WildcardChallenge = {
  id: 'fr:wild:prendre',
  verb: 'prendre',
  about: 'O ônibus, o café, o tempo, a rua: prendre pega quase tudo. E ainda cuida, decide e tira foto.',
  fromRoute: [
    fromRoute('fr:prendre:v:1', [
      ["Tu ____ le train ou l'avion ?", 'prends', 'Você vai de trem ou de avião?'],
      ['Vous ____ du sucre dans votre café ?', 'prenez', 'O senhor toma o café com açúcar?'],
      ['Qui a ____ mon parapluie ?', 'pris', 'Quem pegou o meu guarda-chuva?', 'pc'],
    ]),
  ],
  senses: [
    wild('prendre', 'A1', 'virar em, entrar em (rua)', 'to take (a road)', 'suivre une rue ou un chemin', 'seguir uma rua ou um caminho', [
      ['____ la deuxième rue à droite.', 'Prenez', 'Pegue a segunda rua à direita.', 'i'],
      ['On a ____ le mauvais chemin, encore.', 'pris', 'A gente pegou o caminho errado, de novo.', 'pc'],
      ['Pour aller au port, il faut ____ le pont.', 'prendre', 'Para ir ao porto, é preciso pegar a ponte.', 'inf'],
    ], why('É o verbo de quem ensina o caminho: **Prenez à gauche**, "Vire à esquerda". **Tournez** também serve.'), { n: 2 }),
    wild('prendre', 'A2', 'levar (tempo)', 'to take (time)', 'durer un certain temps', 'durar um certo tempo', [
      ['Le voyage ____ deux heures en train.', 'prend', 'A viagem leva duas horas de trem.'],
      ["Ça m'a ____ toute la matinée.", 'pris', 'Isso me levou a manhã inteira.', 'pc'],
      ['Les papiers vont ____ un mois.', 'prendre', 'Os documentos vão levar um mês.', 'inf'],
    ], why('Só com a coisa: **ça prend une heure**. Quando é a pessoa que demora, é com **mettre**: **je mets une heure**.'), { n: 3 }),
    wild('prendre une photo', 'A1', 'tirar uma foto', 'to take a picture', 'garder une image avec son téléphone', 'guardar uma imagem com o telefone', [
      ["Vous pouvez nous ____, s'il vous plaît ?", 'prendre une photo', 'O senhor pode tirar uma foto nossa, por favor?', 'inf'],
      ['Il ____ de chaque plat.', 'prend une photo', 'Ele tira uma foto de cada prato.'],
      ["J'ai ____ du menu.", 'pris une photo', 'Tirei uma foto do cardápio.', 'pc'],
    ], why('Foto se **pega**, não se "tira": **tirer** é puxar. Tirar foto de alguém: **prendre quelqu\'un en photo**.')),
    wild('prendre une douche', 'A1', 'tomar um banho (de chuveiro)', 'to take a shower', "se laver debout, sous l'eau", 'lavar-se em pé, debaixo da água', [
      ['Je ____ froide tous les matins.', 'prends une douche', 'Tomo um banho frio todas as manhãs.'],
      ['Il est rentré tout sale : il doit ____.', 'prendre une douche', 'Ele voltou todo sujo: tem que tomar um banho.', 'inf'],
      ['Tu as déjà ____ dans un camping ?', 'pris une douche', 'Você já tomou banho num camping?', 'pc'],
    ], why('**Une douche** é a ducha, e **un bain** é o banho de banheira. O banho do brasileiro é quase sempre **une douche**.')),
    wild('prendre rendez-vous', 'A2', 'marcar hora', 'to make an appointment', 'choisir une date avec un médecin, un coiffeur', 'escolher uma data com um médico, um cabeleireiro', [
      ['Je voudrais ____ avec le docteur Roux.', 'prendre rendez-vous', 'Eu queria marcar hora com o doutor Roux.', 'inf'],
      ['Elle ____ chez le dentiste sur Internet.', 'prend rendez-vous', 'Ela marca o dentista pela internet.'],
      ["J'ai ____ pour jeudi.", 'pris rendez-vous', 'Marquei hora para quinta.', 'pc'],
    ], why('**Rendez-vous** é qualquer encontro marcado, com o dentista ou com o amor. Nenhum dos dois **z** soa.')),
    wild('prendre soin de', 'A2', 'cuidar de', 'to take care of', "s'occuper d'une personne ou d'une chose avec attention", 'ocupar-se de uma pessoa ou coisa com atenção', [
      ['____ toi !', 'Prends soin de', 'Cuide-se!', 'i'],
      ['Mon frère ____ nos parents.', 'prend soin de', 'Meu irmão cuida dos nossos pais.'],
      ['Il faut ____ ce vieux moteur.', 'prendre soin de', 'É preciso cuidar deste motor velho.', 'inf'],
    ], why('**Prends soin de toi** fecha muita mensagem carinhosa. Com vous: **prenez soin de vous**.')),
    wild('prendre une décision', 'A2', 'tomar uma decisão', 'to make a decision', 'choisir après avoir réfléchi', 'escolher depois de pensar', [
      ['Il est temps de ____.', 'prendre une décision', 'Está na hora de tomar uma decisão.', 'inf'],
      ['Ils ont ____ sans moi.', 'pris une décision', 'Eles tomaram uma decisão sem mim.', 'pc'],
      ["Chaque fois qu'elle ____, elle dort mal.", 'prend une décision', 'Cada vez que toma uma decisão, ela dorme mal.'],
    ], why('Aqui o francês e o português andam juntos: decisão se **toma**. O verbo é **décider**.')),
    wild('prendre le temps', 'A2', 'ter calma, reservar um tempo', 'to take the time', 'ne pas se presser', 'não se apressar', [
      ['Il faut ____ de manger.', 'prendre le temps', 'É preciso comer com calma.', 'inf'],
      ["Merci d'avoir ____ de m'écouter.", 'pris le temps', 'Obrigado por ter reservado um tempo para me ouvir.', 'pc'],
      ['Ici, on ____ de vivre.', 'prend le temps', 'Aqui a gente vive sem pressa.'],
    ], why('Com **de** + verbo. Para dizer "sem pressa!" a alguém: **Prends ton temps !**')),
    wild('prendre un verre', 'A2', 'tomar alguma coisa (num bar)', 'to have a drink', 'boire quelque chose avec des amis', 'beber alguma coisa com amigos', [
      ['On va ____ après le travail ?', 'prendre un verre', 'Vamos tomar alguma coisa depois do trabalho?', 'inf'],
      ['Ils ____ en terrasse.', 'prennent un verre', 'Eles estão bebendo alguma coisa numa mesa na calçada.'],
      ['Nous avons ____ avec les voisins.', 'pris un verre', 'Tomamos alguma coisa com os vizinhos.', 'pc'],
    ], why('Pode ser suco ou vinho: o que conta é a conversa. No Quebec, também **prendre une bière**.')),
    wild('prendre au sérieux', 'B1', 'levar a sério', 'to take seriously', "croire qu'une chose est importante", 'achar que uma coisa é importante', [
      ['Personne ne le ____ avec ce chapeau.', 'prend au sérieux', 'Ninguém o leva a sério com este chapéu.'],
      ['Vous devez ____ cette alerte.', 'prendre au sérieux', 'Vocês precisam levar a sério este alerta.', 'inf'],
      ['Mes parents ont ____ mon rêve.', 'pris au sérieux', 'Meus pais levaram a sério o meu sonho.', 'pc'],
    ], why('**Au sérieux**, com **au**, e não "à sérieux". **Sérieux ?**, sozinho, é o "Sério?" de espanto.')),
    wild('prendre feu', 'B1', 'pegar fogo', 'to catch fire', 'commencer à brûler', 'começar a queimar', [
      ['La forêt peut ____ en été.', 'prendre feu', 'A floresta pode pegar fogo no verão.', 'inf'],
      ['Attention, le papier ____ facilement !', 'prend feu', 'Cuidado, papel pega fogo fácil!'],
      ['La poêle a ____, mais tout va bien.', 'pris feu', 'A frigideira pegou fogo, mas está tudo bem.', 'pc'],
    ], why('Pega fogo sozinho: **prendre feu**. Quem põe fogo: **mettre le feu**.')),
    wild('prendre la parole', 'B1', 'tomar a palavra', 'to speak, to take the floor', 'commencer à parler devant un groupe', 'começar a falar diante de um grupo', [
      ['Le maire va ____ dans cinq minutes.', 'prendre la parole', 'O prefeito vai falar daqui a cinco minutos.', 'inf'],
      ['Elle ____ sans trembler.', 'prend la parole', 'Ela toma a palavra sem tremer.'],
      ['À la fin, un élève a ____.', 'pris la parole', 'No fim, um aluno tomou a palavra.', 'pc'],
    ], why('Quem dirige a reunião faz o contrário: **donner la parole**, "passar a palavra".')),
    wild('prendre pour', 'B1', 'confundir com, tomar por', 'to mistake for', "croire, par erreur, qu'une personne en est une autre", 'achar, por engano, que uma pessoa é outra', [
      ['On me ____ mon frère au téléphone.', 'prend pour', 'Me confundem com o meu irmão no telefone.'],
      ['Pardon, je vous ai ____ le serveur !', 'pris pour', 'Desculpe, confundi o senhor com o garçom!', 'pc'],
      ['Il ne faut pas me ____ un idiot.', 'prendre pour', 'Não é para me tomar por idiota.', 'inf'],
    ], why('E **se prendre pour** é se achar: **il se prend pour une star**, "ele se acha uma estrela".')),
    wild('prendre la route', 'A2', 'pegar a estrada', 'to hit the road', 'partir en voiture pour un voyage', 'partir de carro para uma viagem', [
      ["Nous ____ demain, à l'aube.", 'prenons la route', 'Pegamos a estrada amanhã, ao amanhecer.'],
      ['Dormez avant de ____.', 'prendre la route', 'Durmam antes de pegar a estrada.', 'inf'],
      ['Le minibus a ____ du nord.', 'pris la route', 'O micro-ônibus pegou a estrada do norte.', 'pc'],
    ], why('Perfeita para a nossa viagem. **La route** é a estrada; a rua é **la rue**.')),
  ],
}
