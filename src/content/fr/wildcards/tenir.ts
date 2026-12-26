import type { WildcardChallenge } from '../../types.ts'
import { block } from '../helpers.ts'
import { why } from '../packs/helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · tenir.

export const tenirChallenge: WildcardChallenge = {
  id: 'fr:wild:tenir',
  verb: 'tenir',
  about: 'Segurar é só o começo: tenir também aguenta, cuida da loja, cabe na mala e faz questão.',
  fromRoute: [
    fromRoute('fr:tenir:v:1', [
      ['Il ____ son fils par la main.', 'tient', 'Ele segura o filho pela mão.'],
      ['____ bien la rampe, ça glisse.', 'Tenez', 'Segurem bem o corrimão, está escorregando.', 'i'],
      ['Tu peux ____ mon sac une minute ?', 'tenir', 'Você pode segurar a minha bolsa um minuto?', 'inf'],
    ]),
  ],
  senses: [
    wild('tenir', 'B1', 'aguentar, durar', 'to hold out, to last', 'continuer malgré la difficulté', 'continuar apesar da dificuldade', [
      ['Avec ce vent, la tente ne va pas ____.', 'tenir', 'Com este vento, a barraca não vai aguentar.', 'inf'],
      ["Le beau temps ____ jusqu'à dimanche.", 'tiendra', 'O tempo bom vai durar até domingo.', 'f'],
      ["Je n'ai pas ____ plus de deux jours sans sucre.", 'tenu', 'Não aguentei mais de dois dias sem açúcar.', 'pc'],
    ], why('Grite para um amigo no fim da corrida: **Tiens bon !**, "Aguente firme!".'), { n: 2 }),
    wild('tenir', 'B1', 'ter, tocar (loja, bar)', 'to run (a business)', 'diriger un petit commerce', 'dirigir um pequeno comércio', [
      ['Ma tante ____ une boulangerie à Dakar.', 'tient', 'Minha tia tem uma padaria em Dacar.'],
      ['Ses parents ____ un hôtel au bord du lac.', 'tenaient', 'Os pais dela tinham um hotel à beira do lago.', 'im'],
      ['Il rêve de ____ un petit café.', 'tenir', 'Ele sonha em ter um barzinho.', 'inf'],
    ], why('Só para negócio que a pessoa toca de perto: loja, bar, hotel. Uma empresa grande se **dirige**.'), { n: 3 }),
    wild('tenir', 'B1', 'caber', 'to fit', 'avoir assez de place pour entrer', 'ter espaço suficiente para entrar', [
      ['Toute ma vie ____ dans cette valise.', 'tient', 'Minha vida inteira cabe nesta mala.'],
      ['On ____ à neuf dans cette petite voiture !', 'tenait', 'Cabíamos nove neste carrinho!', 'im'],
      ["Le frigo ne va jamais ____ dans l'ascenseur.", 'tenir', 'A geladeira nunca vai caber no elevador.', 'inf'],
    ], why('O português "caber" não tem um verbo só em francês. Também se diz **rentrer**: **ça ne rentre pas**, "não cabe".'), { n: 4 }),
    wild('tenir à', 'B1', 'fazer questão de; ter carinho por', 'to be attached to, to insist on', 'aimer beaucoup, ou vouloir vraiment', 'gostar muito, ou querer mesmo', [
      ['Je ____ cette vieille montre.', 'tiens à', 'Tenho muito carinho por este relógio velho.'],
      ["Il ____ payer l'addition.", 'tenait à', 'Ele fazia questão de pagar a conta.', 'im'],
      ['On peut ____ ses amis sans le dire.', 'tenir à', 'Dá para gostar muito dos amigos sem dizer.', 'inf'],
    ], why('Entre duas pessoas, é quase um "eu te amo": **je tiens à toi**.', block('Na prática', '', [['Je **tiens à** vous remercier.', 'Faço questão de lhe agradecer.']]))),
    wild('tenir compagnie', 'B1', 'fazer companhia', 'to keep company', 'rester avec une personne seule', 'ficar com uma pessoa sozinha', [
      ['Le chat me ____ quand je travaille.', 'tient compagnie', 'O gato me faz companhia quando trabalho.'],
      ["Je vais te ____ à l'hôpital.", 'tenir compagnie', 'Vou te fazer companhia no hospital.', 'inf'],
      ["La radio m'a ____ toute la nuit.", 'tenu compagnie', 'O rádio me fez companhia a noite toda.', 'pc'],
    ], why('Sem artigo, e com **à**: **tenir compagnie à** quelqu\'un. Nunca "faire compagnie".')),
    wild('tenir compte de', 'B1', 'levar em conta', 'to take into account', 'penser à une chose avant de décider', 'pensar numa coisa antes de decidir', [
      ['Il faut ____ la météo.', 'tenir compte de', 'É preciso levar em conta a previsão do tempo.', 'inf'],
      ['Le juge ____ son âge.', 'tient compte de', 'O juiz leva em conta a idade dele.'],
      ["Personne n'a ____ mon avis.", 'tenu compte de', 'Ninguém levou em conta a minha opinião.', 'pc'],
    ], why('O **p** de **compte** não soa: "kõt", igual a **conte**, o conto de fadas.')),
    wild('tenir le coup', 'B1', 'aguentar firme, resistir', 'to hang in there', 'rester fort dans un moment difficile', 'ficar forte num momento difícil', [
      ["Courage, ____ jusqu'à vendredi !", 'tiens le coup', 'Coragem, aguente firme até sexta!', 'i'],
      ['Sans café, je ne peux pas ____.', 'tenir le coup', 'Sem café, não consigo aguentar.', 'inf'],
      ['Ce vieux minibus a ____ !', 'tenu le coup', 'Este velho micro-ônibus aguentou firme!', 'pc'],
    ], why('Vale para gente, casamento e motor.')),
    wild('tenir parole', 'B1', 'cumprir a palavra', "to keep one's word", "faire ce qu'on a promis", 'fazer o que se prometeu', [
      ['Il ____ : il arrive avec le gâteau.', 'tient parole', 'Ele cumpre a palavra: chega com o bolo.'],
      ['Un ami doit ____.', 'tenir parole', 'Um amigo tem que cumprir a palavra.', 'inf'],
      ['Elle avait promis de venir, et elle a ____.', 'tenu parole', 'Ela tinha prometido vir, e cumpriu.', 'pc'],
    ], why('Também se diz **tenir sa promesse**. Quem não cumpre **manque à sa parole**.')),
    wild('tenir au courant', 'B1', 'manter informado', 'to keep informed', "dire régulièrement les nouvelles à quelqu'un", 'contar sempre as novidades a alguém', [
      ['Je te ____ demain.', 'tiens au courant', 'Te dou notícia amanhã.'],
      ['Le médecin nous a ____ toute la nuit.', 'tenus au courant', 'O médico nos manteve informados a noite toda.', 'pc'],
      ['Vous devez me ____ de tout.', 'tenir au courant', 'Vocês têm que me manter informado de tudo.', 'inf'],
    ], why('É o fecho de meio mundo de ligações: **On se tient au courant !**, "Vamos nos falando!".')),
    wild('tenir de', 'B1', 'puxar a, sair a (parente)', 'to take after', "ressembler à quelqu'un de sa famille", 'parecer-se com alguém da família', [
      ['Elle ____ sa grand-mère : elle chante tout le temps.', 'tient de', 'Ela puxou à avó: canta o tempo todo.'],
      ['Il ____ son père ce rire incroyable.', 'tenait de', 'Ele puxou ao pai aquela risada incrível.', 'im'],
      ['Ce petit doit ____ toi : il adore dormir.', 'tenir de', 'Este pequeno deve ter puxado a você: adora dormir.', 'inf'],
    ], why('Quando alguém se espanta, vem a pergunta: **De qui tient-il ?**, "A quem ele puxou?".')),
    wild('tenir tête', 'B1', 'enfrentar, bater de frente', 'to stand up to', 'résister à une personne forte, sans baisser les yeux', 'resistir a uma pessoa forte, sem baixar os olhos', [
      ["Astérix ____ à toute l'armée romaine.", 'tient tête', 'Asterix enfrenta o exército romano inteiro.'],
      ['Ma fille de trois ans ose me ____ !', 'tenir tête', 'Minha filha de três anos ousa me enfrentar!', 'inf'],
      ['Le village a ____ au promoteur.', 'tenu tête', 'O vilarejo enfrentou a construtora.', 'pc'],
    ], why('Com **à**: **tenir tête à** son chef. É o oposto de **baisser la tête**.')),
    wild('se tenir droit', 'A2', 'ficar reto, com boa postura', 'to stand or sit up straight', 'garder le dos bien vertical', 'manter as costas bem retas', [
      ['Mon prof de danse se ____ comme un arbre.', 'tient droit', 'Meu professor de dança fica reto como uma árvore.'],
      ['Arrête de te plier, il faut te ____.', 'tenir droit', 'Pare de se curvar, você tem que ficar reto.', 'inf'],
      ['Le soldat se ____ sous la pluie.', 'tenait droit', 'O soldado ficava reto debaixo da chuva.', 'im'],
    ], why('No feminino: **elle se tient droite**. E **se tenir bien** é se comportar: **Tiens-toi bien !**')),
    wild('tenir la route', 'B1', 'ficar de pé (ideia), ser confiável', 'to hold water, to be solid', 'être logique et solide', 'ser lógico e sólido', [
      ['Ton idée ____, on essaie !', 'tient la route', 'A sua ideia fica de pé, vamos tentar!'],
      ['Son histoire ne peut pas ____.', 'tenir la route', 'A história dele não pode ficar de pé.', 'inf'],
      ['Leur plan ____, mais il pleuvait.', 'tenait la route', 'O plano deles era bom, mas estava chovendo.', 'im'],
    ], why('Ao pé da letra, o carro que não derrapa. Hoje serve para ideias, desculpas e projetos.')),
  ],
}
