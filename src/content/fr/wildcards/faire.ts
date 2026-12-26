import type { WildcardChallenge } from '../../types.ts'
import { block } from '../helpers.ts'
import { why } from '../packs/helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · faire.

export const faireChallenge: WildcardChallenge = {
  id: 'fr:wild:faire',
  verb: 'faire',
  about: 'O frio lá fora, o preço no caixa… e fazer de conta, fazer as pazes com a preguiça, faire la tête.',
  fromRoute: [
    fromRoute('fr:faire:v:1', [
      ['Mon voisin ____ du bruit dès sept heures.', 'fait', 'Meu vizinho faz barulho desde as sete.'],
      ["Qu'est-ce que tu as ____ hier soir ?", 'fait', 'O que você fez ontem à noite?', 'pc'],
      ['On peut ____ un gâteau sans œufs.', 'faire', 'Dá para fazer um bolo sem ovos.', 'inf'],
    ]),
    fromRoute('fr:faire-la-queue:expr:1', [
      ['Pour ce concert, il faut ____ toute la nuit.', 'faire la queue', 'Para este show, é preciso fazer fila a noite toda.', 'inf'],
      ['Les gens ____ devant la boulangerie.', 'font la queue', 'As pessoas fazem fila na frente da padaria.'],
      ["Nous avons ____ pour rien : c'est complet.", 'fait la queue', 'Fizemos fila à toa: está lotado.', 'pc'],
    ]),
    fromRoute('fr:faire-les-courses:expr:1', [
      ['Papa ____ le vendredi, avec sa liste.', 'fait les courses', 'Papai faz as compras na sexta, com a lista dele.'],
      ['Avant, je ____ au marché du port.', 'faisais les courses', 'Antes, eu fazia as compras na feira do porto.', 'im'],
      ["Il n'y a plus rien à manger : va ____ !", 'faire les courses', 'Não tem mais nada para comer: vá fazer as compras!', 'inf'],
    ]),
  ],
  senses: [
    wild('faire', 'A1', 'estar, fazer (frio, calor, sol)', 'to be (weather)', 'parler du temps : le froid, le soleil, le vent', 'falar do tempo: o frio, o sol, o vento', [
      ['Il ____ moins dix à Québec ce matin.', 'fait', 'Está dez graus negativos em Quebec hoje de manhã.'],
      ['Hier, il ____ un temps magnifique.', 'faisait', 'Ontem fazia um tempo magnífico.', 'im'],
      ['Demain, il va ____ très chaud.', 'faire', 'Amanhã vai fazer muito calor.', 'inf'],
    ], why('O tempo lá fora é sempre **il fait**, com aquele **il** que não é ninguém. Nada de "il est froid".', block('Chuva e neve', 'Têm verbo próprio, como em português.', [['Il **pleut**.', 'Está chovendo.'], ['Il **neige**.', 'Está nevando.']])), { n: 2 }),
    wild('faire', 'A1', 'dar, ficar em (preço, conta)', 'to cost, to come to', 'coûter une somme, au moment de payer', 'custar um valor, na hora de pagar', [
      ['Deux cafés et un croissant, ça ____ sept euros.', 'fait', 'Dois cafés e um croissant, dá sete euros.'],
      ['Et avec les fraises, ça ____ combien ?', 'fera', 'E com os morangos, vai dar quanto?', 'f'],
      ['Avec le vin, ça ____ trop cher pour nous.', 'faisait', 'Com o vinho, ficava caro demais para nós.', 'im'],
    ], why('No caixa, você ouve **Ça fait…** e o preço. A sua pergunta é **Ça fait combien ?**'), { n: 3 }),
    wild('faire', 'A2', 'medir, pesar', 'to measure, to weigh', 'parler de la taille ou du poids', 'falar da altura ou do peso', [
      ['Ma fille ____ déjà un mètre quarante.', 'fait', 'Minha filha já mede um metro e quarenta.'],
      ['Ce poisson ____ trois kilos, je le jure !', 'faisait', 'Este peixe tinha três quilos, eu juro!', 'im'],
      ['Quelle taille ____-vous, madame ?', 'faites', 'Que tamanho a senhora veste?'],
    ], why('Altura, peso e tamanho de roupa são com **faire**: **je fais du 38** é "eu visto 38".'), { n: 4 }),
    wild('faire', 'A2', 'fazer (tempo que)', 'to be (time since)', 'dire depuis combien de temps une chose existe', 'dizer há quanto tempo uma coisa existe', [
      ["Ça ____ trois ans que j'apprends le français.", 'fait', 'Faz três anos que aprendo francês.'],
      ["Ça ____ longtemps qu'on ne s'était pas vus.", 'faisait', 'Fazia muito tempo que a gente não se via.', 'im'],
      ["En juin, ça ____ dix ans qu'ils sont mariés.", 'fera', 'Em junho, vai fazer dez anos que eles são casados.', 'f'],
    ], why('Igual ao "faz três anos" do português, com **ça** na frente. Também dá para dizer com **depuis**.', block('Na prática', '', [["J'habite ici **depuis** trois ans.", 'Moro aqui há três anos.']])), { n: 5 }),
    wild('faire attention', 'A1', 'tomar cuidado, prestar atenção', 'to be careful, to pay attention', 'regarder et écouter bien pour éviter un problème', 'olhar e escutar bem para evitar um problema', [
      ['____, le sol est mouillé !', 'Fais attention', 'Cuidado, o chão está molhado!', 'i'],
      ['Je dois ____ à mon dos.', 'faire attention', 'Tenho que tomar cuidado com as minhas costas.', 'inf'],
      ["Elle ne m'écoute pas : elle n'a pas ____.", 'fait attention', 'Ela não me escuta: não prestou atenção.', 'pc'],
    ], why('Serve para o perigo e para a aula. Com uma coisa depois, entra **à**: **faire attention à la marche**, "cuidado com o degrau".')),
    wild('faire peur', 'A2', 'assustar, dar medo', 'to scare', "causer de la peur à quelqu'un", 'causar medo em alguém', [
      ['Le chien du voisin me ____.', 'fait peur', 'O cachorro do vizinho me dá medo.'],
      ["Oh ! Tu m'as ____ !", 'fait peur', 'Ai! Você me assustou!', 'pc'],
      ['Il met un masque pour ____ aux enfants.', 'faire peur', 'Ele põe uma máscara para assustar as crianças.', 'inf'],
    ], why('Quem assusta é **faire peur**; quem sente o medo é **avoir peur**.')),
    wild('faire mal', 'A1', 'doer, machucar', 'to hurt', 'causer une douleur', 'causar uma dor', [
      ['Mes chaussures neuves me ____.', 'font mal', 'Meus sapatos novos me machucam.'],
      ['Aïe ! Tu me ____ !', 'fais mal', 'Ai! Você está me machucando!'],
      ["N'aie pas peur, ça ne va pas ____.", 'faire mal', 'Não tenha medo, não vai doer.', 'inf'],
    ], why('A frase do médico: **Ça fait mal ?** Se foi você que se machucou, use **se faire mal**: **je me suis fait mal**.')),
    wild('faire semblant', 'B1', 'fingir, fazer de conta', 'to pretend', 'jouer un rôle pour cacher la vérité', 'representar um papel para esconder a verdade', [
      ['Il ____ de dormir pour ne pas aider.', 'fait semblant', 'Ele finge que está dormindo para não ajudar.'],
      ["J'ai ____ de comprendre la blague.", 'fait semblant', 'Fingi que entendi a piada.', 'pc'],
      ['Arrête de ____, je sais tout !', 'faire semblant', 'Pare de fingir, eu sei de tudo!', 'inf'],
    ], why('Vem sempre com **de** + verbo: **faire semblant de travailler**, o esporte de muito escritório.')),
    wild('faire la tête', 'B1', 'ficar emburrado, de cara feia', 'to sulk', 'montrer sa mauvaise humeur sans parler', 'mostrar o mau humor sem falar', [
      ['Elle ____ depuis ce matin.', 'fait la tête', 'Ela está emburrada desde hoje de manhã.'],
      ['Tu ____ parce que tu as perdu ?', 'fais la tête', 'Você está emburrado porque perdeu?'],
      ['Mon fils a ____ pendant tout le voyage.', 'fait la tête', 'Meu filho ficou de cara feia a viagem inteira.', 'pc'],
    ], why('Ao pé da letra, "fazer a cabeça". No Quebec, também se diz **bouder**.')),
    wild('faire exprès', 'B1', 'fazer de propósito', 'to do on purpose', 'agir en le voulant vraiment', 'agir querendo mesmo', [
      ["Pardon, je n'ai pas ____ !", 'fait exprès', 'Desculpe, não foi de propósito!', 'pc'],
      ['Tu ____ de parler si vite ?', 'fais exprès', 'Você fala tão rápido de propósito?'],
      ["On dirait qu'il ____ de perdre.", 'faisait exprès', 'Parecia que ele perdia de propósito.', 'im'],
    ], why('O **s** do fim não soa: "éks-**prè**". Não é o trem nem o café expresso, que são **express**, com o "s" dito.')),
    wild('faire confiance', 'A2', 'confiar', 'to trust', "croire qu'une personne est honnête et sûre", 'acreditar que uma pessoa é honesta e segura', [
      ['Je te ____ : garde les clés.', 'fais confiance', 'Confio em você: fique com as chaves.'],
      ['Il ne faut pas ____ à ce GPS.', 'faire confiance', 'Não se deve confiar neste GPS.', 'inf'],
      ['Elle lui a ____, et elle a eu raison.', 'fait confiance', 'Ela confiou nele, e teve razão.', 'pc'],
    ], why('É **faire confiance à** quelqu\'un. Com o pronome: **je lui fais confiance**, "confio nele".')),
    wild('faire plaisir', 'A2', 'agradar, deixar feliz', 'to please', 'rendre une personne contente', 'deixar uma pessoa contente', [
      ['Ta visite me ____.', 'fait plaisir', 'Sua visita me deixa feliz.'],
      ['Ce cadeau lui a ____.', 'fait plaisir', 'Esse presente a deixou feliz.', 'pc'],
      ['Je cuisine pour ____ à mes amis.', 'faire plaisir', 'Cozinho para agradar os meus amigos.', 'inf'],
    ], why('No Quebec, **ça me fait plaisir** também é resposta para o obrigado: "o prazer é meu".')),
    wild('faire du sport', 'A1', 'fazer esporte, malhar', 'to exercise, to play sports', 'bouger pour être en forme', 'mexer o corpo para estar em forma', [
      ['Ma grand-mère ____ trois fois par semaine.', 'fait du sport', 'Minha avó faz exercício três vezes por semana.'],
      ["Quand j'étais jeune, je ____.", 'faisais du sport', 'Quando eu era jovem, fazia esporte.', 'im'],
      ['Le médecin me dit de ____.', 'faire du sport', 'O médico me diz para fazer exercício.', 'inf'],
    ], why('Com qualquer atividade, é **faire du** ou **faire de la**.', block('Na prática', '', [['**faire du** vélo', 'andar de bicicleta'], ['**faire de la** natation', 'fazer natação']]))),
    wild('faire une pause', 'A2', 'fazer uma pausa', 'to take a break', 'arrêter le travail un petit moment', 'parar o trabalho um pouquinho', [
      ['On ____ à dix heures.', 'fait une pause', 'A gente faz uma pausa às dez.'],
      ['Les chauffeurs doivent ____ toutes les deux heures.', 'faire une pause', 'Os motoristas têm que fazer uma pausa a cada duas horas.', 'inf'],
      ['Nous avons ____ pour admirer la vue.', 'fait une pause', 'Fizemos uma pausa para admirar a vista.', 'pc'],
    ], why('**Pause** soa "pôz". No escritório francês, a sagrada é a **pause café**.')),
    wild('faire demi-tour', 'A2', 'dar meia-volta, fazer o retorno', 'to turn around, to make a U-turn', "repartir dans l'autre sens", 'voltar no outro sentido', [
      ['La route est fermée, il faut ____.', 'faire demi-tour', 'A estrada está fechada, é preciso fazer o retorno.', 'inf'],
      ['Le bus ____ sur la place.', 'fait demi-tour', 'O ônibus faz a volta na praça.'],
      ["J'ai ____ : j'avais oublié les clés.", 'fait demi-tour', 'Dei meia-volta: tinha esquecido as chaves.', 'pc'],
    ], why('O GPS vai repetir muito: **Faites demi-tour dès que possible**, "faça o retorno assim que possível".')),
  ],
}
