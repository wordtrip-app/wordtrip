import type { WildcardChallenge } from '../../types.ts'
import { why } from '../packs/helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · mettre.

export const mettreChallenge: WildcardChallenge = {
  id: 'fr:wild:mettre',
  verb: 'mettre',
  about: 'Pôr a mesa, ligar o rádio, levar duas horas… e se mettre à: começar de repente.',
  fromRoute: [
    fromRoute('fr:mettre:v:1', [
      ['Je ____ trop de sel dans la soupe.', 'mets', 'Ponho sal demais na sopa.'],
      ['Qui a ____ mes lunettes au frigo ?', 'mis', 'Quem pôs os meus óculos na geladeira?', 'pc'],
      ['Il fait froid, il faut ____ un manteau.', 'mettre', 'Está frio, é preciso vestir um casaco.', 'inf'],
    ]),
    fromRoute('fr:mettre-l-ambiance:expr:1', [
      ['Le DJ ____ dès la première chanson.', "met l'ambiance", 'O DJ anima a festa desde a primeira música.'],
      ['On compte sur toi pour ____ !', "mettre l'ambiance", 'Contamos com você para animar a festa!', 'inf'],
      ['Tonton a ____ au mariage.', "mis l'ambiance", 'O titio animou o casamento.', 'pc'],
    ]),
  ],
  senses: [
    wild('mettre', 'A2', 'levar, demorar (pessoa)', 'to take (time)', "avoir besoin d'un certain temps", 'precisar de um certo tempo', [
      ['Je ____ vingt minutes pour aller au travail.', 'mets', 'Levo vinte minutos para ir ao trabalho.'],
      ['On a ____ trois jours pour traverser le désert.', 'mis', 'Levamos três dias para atravessar o deserto.', 'pc'],
      ['Tu vas ____ combien de temps ?', 'mettre', 'Você vai levar quanto tempo?', 'inf'],
    ], why('Quem demora é a pessoa: **je mets une heure**. Quando é a coisa que demora, é **ça prend une heure**.'), { n: 2 }),
    wild('mettre', 'A2', 'ligar, pôr para tocar', 'to turn on, to play', 'allumer un appareil ou choisir une chanson', 'ligar um aparelho ou escolher uma música', [
      ["____ la radio, c'est l'heure du match !", 'Mets', 'Ligue o rádio, é a hora do jogo!', 'i'],
      ['Il ____ toujours la même chanson.', 'met', 'Ele põe sempre a mesma música.'],
      ['Tu peux ____ le chauffage ?', 'mettre', 'Você pode ligar o aquecedor?', 'inf'],
    ], why('Vale para rádio, TV, música e aquecimento. Desligar é **éteindre**.'), { n: 3 }),
    wild('se mettre à', 'A2', 'começar a, pôr-se a', 'to start, to begin', 'commencer une action', 'começar uma ação', [
      ['Tout le monde se ____ rire.', 'met à', 'Todo mundo começa a rir.'],
      ["Il s'est ____ pleuvoir pendant le pique-nique.", 'mis à', 'Começou a chover durante o piquenique.', 'pc'],
      ['Je vais me ____ courir, promis !', 'mettre à', 'Vou começar a correr, prometo!', 'inf'],
    ], why('O pronome muda com a pessoa: **je me mets à**, **on se met à**. Também com coisas: **se mettre au français**, "começar a estudar francês".')),
    wild('mettre la table', 'A1', 'pôr a mesa', 'to set the table', 'préparer les assiettes et les verres avant le repas', 'preparar os pratos e os copos antes da refeição', [
      ['Les enfants ____ le dimanche.', 'mettent la table', 'As crianças põem a mesa no domingo.'],
      ['À table dans cinq minutes, il faut ____ !', 'mettre la table', 'Comida em cinco minutos, é preciso pôr a mesa!', 'inf'],
      ["J'ai ____ pour six.", 'mis la table', 'Pus a mesa para seis.', 'pc'],
    ], why('Também **mettre le couvert**. Tirar a mesa é **débarrasser la table**.')),
    wild('mettre en marche', 'A2', 'ligar, pôr para funcionar', 'to start, to switch on', 'allumer une machine', 'ligar uma máquina', [
      ['Il faut ____ la machine à laver.', 'mettre en marche', 'É preciso ligar a máquina de lavar.', 'inf'],
      ['Elle ____ le moteur et sourit.', 'met en marche', 'Ela liga o motor e sorri.'],
      ["J'ai ____ le ventilateur.", 'mis en marche', 'Liguei o ventilador.', 'pc'],
    ], why('No painel do aparelho, **marche** e **arrêt** são "ligado" e "desligado".')),
    wild('mettre au courant', 'B1', 'pôr a par, avisar', 'to inform, to fill in', "dire les nouvelles à quelqu'un", 'contar as novidades a alguém', [
      ['Je te ____ dès que je sais.', 'mets au courant', 'Te ponho a par assim que eu souber.'],
      ["Il faut ____ toute l'équipe.", 'mettre au courant', 'É preciso avisar a equipe toda.', 'inf'],
      ["Personne ne m'a ____.", 'mis au courant', 'Ninguém me avisou.', 'pc'],
    ], why('Quem já sabe **est au courant**: **Tu es au courant ?** é "Você está sabendo?". Nada a ver com a corrente elétrica, que também é **courant**.')),
    wild('mettre à la porte', 'B1', 'pôr para fora, mandar embora', 'to throw out, to fire', "obliger quelqu'un à partir", 'obrigar alguém a ir embora', [
      ['Le patron veut ____ deux vendeurs.', 'mettre à la porte', 'O patrão quer mandar embora dois vendedores.', 'inf'],
      ['Si tu cries encore, je te ____.', 'mets à la porte', 'Se você gritar de novo, te ponho para fora.'],
      ["L'hôtel les a ____ à midi pile.", 'mis à la porte', 'O hotel os pôs para fora ao meio-dia em ponto.', 'pc'],
    ], why('Serve para a casa, o bar e o emprego. No trabalho, o verbo oficial é **licencier**.')),
    wild("se mettre d'accord", 'B1', 'entrar em acordo, combinar', 'to agree, to reach an agreement', 'arriver à la même idée après une discussion', 'chegar à mesma ideia depois de uma conversa', [
      ["Ils n'arrivent jamais à se ____.", "mettre d'accord", 'Eles nunca conseguem entrar em acordo.', 'inf'],
      ['Nous nous ____ sur le prix.', "mettons d'accord", 'Entramos em acordo sobre o preço.'],
      ["On s'est ____ : je conduis, tu cuisines.", "mis d'accord", 'Combinamos: eu dirijo, você cozinha.', 'pc'],
    ], why('Chegar ao acordo é **se mettre d\'accord**; já concordar é **être d\'accord**. **D\'accord !** sozinho é "Combinado!".')),
    wild('se mettre en colère', 'B1', 'ficar bravo', 'to get angry', 'perdre son calme', 'perder a calma', [
      ['Mon chef se ____ pour un rien.', 'met en colère', 'Meu chefe fica bravo por qualquer coisa.'],
      ['Ne va pas te ____ pour ça !', 'mettre en colère', 'Não vá ficar bravo por causa disso!', 'inf'],
      ["Elle s'est ____ contre la machine à café.", 'mise en colère', 'Ela ficou brava com a máquina de café.', 'pc'],
    ], why("**La colère** é a raiva, não a cólera, a doença, que é **le choléra**. Bravo com alguém: **contre** quelqu'un.")),
    wild('mettre fin à', 'B1', 'pôr fim a', 'to put an end to', 'arrêter une chose pour toujours', 'parar uma coisa para sempre', [
      ['Il est temps de ____ cette dispute.', 'mettre fin à', 'Está na hora de pôr fim a esta briga.', 'inf'],
      ['La pluie a ____ notre partie de foot.', 'mis fin à', 'A chuva pôs fim ao nosso jogo de futebol.', 'pc'],
      ['Le nouveau directeur ____ cette règle.', 'met fin à', 'O novo diretor acaba com esta regra.'],
    ], why('Mais formal que **arrêter**: é o jeito dos jornais. Com le, vira **au**: **mettre fin au débat**.')),
    wild('mettre au point', 'B1', 'aperfeiçoar, acertar os detalhes', 'to develop, to fine-tune', "régler les détails jusqu'à ce que tout marche", 'acertar os detalhes até tudo funcionar', [
      ['Mon oncle veut ____ une recette secrète.', 'mettre au point', 'Meu tio quer aperfeiçoar uma receita secreta.', 'inf'],
      ['Ils ont ____ un nouveau vaccin.', 'mis au point', 'Eles desenvolveram uma vacina nova.', 'pc'],
      ["L'équipe ____ le plan du voyage.", 'met au point', 'A equipe acerta os detalhes do plano da viagem.'],
    ], why('Vem da fotografia: **la mise au point** é o foco. E uma "mise au point" numa conversa é deixar as coisas claras.')),
    wild('mettre la main sur', 'B1', 'achar, pôr as mãos em', 'to get hold of, to find', 'trouver après avoir beaucoup cherché', 'encontrar depois de procurar muito', [
      ['Impossible de ____ mon passeport !', 'mettre la main sur', 'Impossível achar o meu passaporte!', 'inf'],
      ['La police a ____ le voleur.', 'mis la main sur', 'A polícia pôs as mãos no ladrão.', 'pc'],
      ['Si je ____ cette souris…', 'mets la main sur', 'Se eu puser as mãos nesse rato…'],
    ], why('Coisa ou pessoa difícil de achar. O **s** de **sur** e o "u" de bico: "sür".')),
  ],
}
