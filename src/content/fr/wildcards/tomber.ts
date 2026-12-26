import type { WildcardChallenge } from '../../types.ts'
import { why } from '../packs/helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · tomber.

export const tomberChallenge: WildcardChallenge = {
  id: 'fr:wild:tomber',
  verb: 'tomber',
  about: 'Cair do céu, cair num domingo, cair bem: e topar com alguém na rua.',
  fromRoute: [
    fromRoute('fr:tomber:v:1', [
      ['Il court trop vite, il va ____ !', 'tomber', 'Ele corre rápido demais, vai cair!', 'inf'],
      ['Mon téléphone est ____ dans la soupe.', 'tombé', 'Meu telefone caiu na sopa.', 'pc'],
      ['Les feuilles ____ en automne.', 'tombent', 'As folhas caem no outono.'],
    ]),
    fromRoute('fr:tomber-amoureux:expr:1', [
      ['Il ____ tous les étés.', 'tombe amoureux', 'Ele se apaixona todo verão.'],
      ['Ils sont ____ sur un bateau.', 'tombés amoureux', 'Eles se apaixonaram num barco.', 'pc'],
      ['Je ne veux plus ____ !', 'tomber amoureux', 'Não quero mais me apaixonar!', 'inf'],
    ]),
    fromRoute('fr:tomber-de-sommeil:expr:1', [
      ['Arrête de conduire, tu ____.', 'tombes de sommeil', 'Pare de dirigir, você está caindo de sono.'],
      ['Après le vol, nous ____.', 'tombions de sommeil', 'Depois do voo, estávamos caindo de sono.', 'im'],
      ['Un café, ou je vais ____ !', 'tomber de sommeil', 'Um café, ou vou cair de sono!', 'inf'],
    ]),
  ],
  senses: [
    wild('tomber', 'A2', 'cair (data)', 'to fall on (a date)', 'arriver un certain jour', 'chegar num certo dia', [
      ['Noël ____ un vendredi cette année.', 'tombe', 'O Natal cai numa sexta este ano.'],
      ['Mon anniversaire ____ pendant le voyage.', 'tombera', 'O meu aniversário vai cair durante a viagem.', 'f'],
      ['La fête pourrait ____ un lundi.', 'tomber', 'O feriado poderia cair numa segunda.', 'inf'],
    ], why('Com o dia, sem preposição: **tomber un mardi**. Se cair bem na emenda, o francês diz **faire le pont**.'), { n: 2 }),
    wild('tomber', 'A2', 'cair, chegar (a noite)', 'to fall (night)', 'devenir sombre, à la fin du jour', 'escurecer, no fim do dia', [
      ['En hiver, la nuit ____ à cinq heures.', 'tombe', 'No inverno, a noite cai às cinco.'],
      ['Rentrons, la nuit va ____.', 'tomber', 'Vamos voltar, vai anoitecer.', 'inf'],
      ['La nuit ____ sur le port.', 'tombait', 'A noite caía sobre o porto.', 'im'],
    ], why('O pôr do sol é **le coucher du soleil**, e o anoitecer, **la tombée de la nuit**.'), { n: 3 }),
    wild('tomber sur', 'B1', 'topar com, encontrar por acaso', 'to run into, to come across', 'rencontrer ou trouver par hasard', 'encontrar por acaso', [
      ['Je suis ____ mon ex au supermarché.', 'tombé sur', 'Topei com o meu ex no supermercado.', 'pc'],
      ['On ____ des trésors dans ce marché.', 'tombe sur', 'A gente acha tesouros nesta feira.'],
      ["J'espère ____ toi un de ces jours.", 'tomber sur', 'Espero topar com você um dia desses.', 'inf'],
    ], why('Vale para gente e para coisas: **tomber sur un bon livre**. Só o contexto diz se alguém caiu mesmo em cima!')),
    wild('tomber bien', 'B1', 'vir em boa hora, calhar', 'to come at the right time', 'arriver au bon moment', 'chegar na hora certa', [
      ["Tu ____, j'ai besoin d'aide !", 'tombes bien', 'Você chegou em boa hora, preciso de ajuda!'],
      ['Ce jour de congé va ____.', 'tomber bien', 'Este dia de folga vai vir em boa hora.', 'inf'],
      ['Ta pizza ____ : je mourais de faim.', 'tombait bien', 'A sua pizza veio em boa hora: eu estava morrendo de fome.', 'im'],
    ], why('A frase pronta é **ça tombe bien !**, "que bom, veio a calhar!".')),
    wild('tomber mal', 'B1', 'vir em má hora', 'to come at a bad time', 'arriver au mauvais moment', 'chegar na hora errada', [
      ["Ta visite ____, je pars à l'instant.", 'tombe mal', 'A sua visita veio em má hora, estou saindo agora.'],
      ["Une visite peut ____, même celle d'un ami.", 'tomber mal', 'Uma visita pode vir em má hora, mesmo a de um amigo.', 'inf'],
      ["Son appel ____ : j'étais sous la douche.", 'tombait mal', 'A ligação dele veio em má hora: eu estava no chuveiro.', 'im'],
    ], why('O contrário de **tomber bien**. Na mesma ideia: **Désolé, ça tombe mal**.')),
    wild("tomber d'accord", 'B1', 'entrar em acordo', 'to agree', 'arriver à la même idée', 'chegar à mesma ideia', [
      ['Nous sommes ____ sur le prix.', "tombés d'accord", 'Entramos em acordo sobre o preço.', 'pc'],
      ['Ils ne vont jamais ____.', "tomber d'accord", 'Eles nunca vão entrar em acordo.', 'inf'],
      ['Pour une fois, mes parents ____.', "tombent d'accord", 'Pelo menos uma vez, meus pais entram em acordo.'],
    ], why("É o mesmo que **se mettre d'accord**, um pouco mais escrito.")),
    wild('tomber en ruine', 'B1', 'cair aos pedaços', 'to fall into ruin', 'perdre ses murs et son toit avec le temps', 'perder as paredes e o teto com o tempo', [
      ['Ce vieux château ____.', 'tombe en ruine', 'Este velho castelo está caindo aos pedaços.'],
      ['On ne peut pas laisser la gare ____ !', 'tomber en ruine', 'Não se pode deixar a estação cair aos pedaços!', 'inf'],
      ["La ferme ____ quand je l'ai achetée.", 'tombait en ruine', 'A fazenda estava caindo aos pedaços quando a comprei.', 'im'],
    ], why('Só para construções. Um carro ou uma roupa **tombe en morceaux**.')),
    wild('tomber de haut', 'B1', 'ficar decepcionado, cair das nuvens', 'to be very disappointed', 'découvrir une vérité triste après avoir trop espéré', 'descobrir uma verdade triste depois de esperar demais', [
      ['Elle est ____ en lisant sa note.', 'tombée de haut', 'Ela caiu das nuvens ao ler a nota dela.', 'pc'],
      ["S'il apprend la vérité, il va ____.", 'tomber de haut', 'Se ele souber a verdade, vai cair das nuvens.', 'inf'],
      ['Je ____ : je te croyais honnête !', 'tombe de haut', 'Que decepção: eu achava você honesto!'],
    ], why('O **h** de **haut** é daqueles que bloqueiam: **de haut**, nunca "d\'haut".')),
    wild('tomber à pic', 'B1', 'vir a calhar, na hora exata', 'to come just in time', 'arriver exactement quand il faut', 'chegar exatamente quando precisa', [
      ['Ton message ____ !', 'tombe à pic', 'A sua mensagem vem bem na hora!'],
      ['Cet argent va ____ pour les vacances.', 'tomber à pic', 'Este dinheiro vai vir a calhar para as férias.', 'inf'],
      ['Le bus est ____ : il pleuvait déjà.', 'tombé à pic', 'O ônibus veio bem na hora: já estava chovendo.', 'pc'],
    ], why('Ainda mais exato que **tomber bien**. O **c** de **pic** soa: "pik".')),
    wild('tomber dans le piège', 'B1', 'cair na armadilha', 'to fall into the trap', 'se faire avoir par une ruse', 'ser enganado por um truque', [
      ['Tous les touristes ____.', 'tombent dans le piège', 'Todos os turistas caem na armadilha.'],
      ["J'ai lu les avis pour ne pas ____.", 'tomber dans le piège', 'Li as avaliações para não cair na armadilha.', 'inf'],
      ['Le renard est ____ du fermier.', 'tombé dans le piège', 'A raposa caiu na armadilha do fazendeiro.', 'pc'],
    ], why('Na aula de francês, os falsos cognatos são os maiores **pièges**.')),
    wild("tomber dans l'oubli", 'B2', 'cair no esquecimento', 'to be forgotten', 'disparaître de la mémoire des gens', 'sumir da memória das pessoas', [
      ['Cette chanson est ____.', "tombée dans l'oubli", 'Esta música caiu no esquecimento.', 'pc'],
      ['Beaucoup de films ____ en un an.', "tombent dans l'oubli", 'Muitos filmes caem no esquecimento em um ano.'],
      ['On ne doit pas laisser cette histoire ____.', "tomber dans l'oubli", 'Não se deve deixar esta história cair no esquecimento.', 'inf'],
    ], why("**L'oubli** é o esquecimento, do verbo **oublier**.")),
  ],
}
