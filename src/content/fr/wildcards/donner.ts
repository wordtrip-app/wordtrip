import type { WildcardChallenge } from '../../types.ts'
import { why } from '../packs/helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · donner.

export const donnerChallenge: WildcardChallenge = {
  id: 'fr:wild:donner',
  verb: 'donner',
  about: 'Dar uma mãozinha, dar razão, dar para o mar: quase sempre como o nosso dar, mas nem sempre.',
  fromRoute: [
    fromRoute('fr:donner:v:1', [
      ['Tu me ____ ton adresse ?', 'donnes', 'Você me dá o seu endereço?'],
      ['Mamie ____ du pain aux canards.', 'donnait', 'A vovó dava pão aos patos.', 'im'],
      ['Qui veut ____ un nom au chien ?', 'donner', 'Quem quer dar um nome ao cachorro?', 'inf'],
    ]),
    fromRoute('fr:donner-le-ton:expr:1', [
      ["La chanteuse ____ dès l'entrée.", 'donne le ton', 'A cantora dá o tom desde a entrada.'],
      ['Ton premier message va ____.', 'donner le ton', 'A sua primeira mensagem vai dar o tom.', 'inf'],
      ['Le discours du maire a ____ de la fête.', 'donné le ton', 'O discurso do prefeito deu o tom da festa.', 'pc'],
    ]),
  ],
  senses: [
    wild('donner', 'B1', 'dar (resultado), ficar', 'to turn out, to look', 'produire un résultat', 'produzir um resultado', [
      ['Alors, ça ____ quoi, ta nouvelle recette ?', 'donne', 'E aí, como ficou a sua receita nova?'],
      ["Nos recherches n'ont rien ____.", 'donné', 'As nossas buscas não deram em nada.', 'pc'],
      ['Je me demande ce que ça va ____.', 'donner', 'Eu me pergunto no que isso vai dar.', 'inf'],
    ], why('**Ça donne quoi ?** é a pergunta de todo dia para saber o resultado: da receita, da roupa, da prova.'), { n: 2 }),
    wild('donner envie de', 'A2', 'dar vontade de', 'to make someone want', 'faire naître un désir', 'fazer nascer um desejo', [
      ['Cette odeur me ____ manger.', 'donne envie de', 'Este cheiro me dá vontade de comer.'],
      ["Ce livre m'a ____ voyager.", 'donné envie de', 'Este livro me deu vontade de viajar.', 'pc'],
      ['Il veut nous ____ lire.', 'donner envie de', 'Ele quer nos dar vontade de ler.', 'inf'],
    ], why('Quem sente a vontade usa **avoir envie de**. Só com a coisa: **ça donne envie !**, "dá água na boca!".')),
    wild('donner sur', 'B1', 'dar para, ter vista para', 'to look out onto', 'avoir une vue vers un endroit', 'ter vista para um lugar', [
      ['Notre chambre ____ la mer.', 'donne sur', 'O nosso quarto dá para o mar.'],
      ['Les fenêtres ____ un mur gris.', 'donnaient sur', 'As janelas davam para um muro cinza.', 'im'],
      ['Cette porte doit ____ le jardin.', 'donner sur', 'Esta porta deve dar para o jardim.', 'inf'],
    ], why('Pergunte no hotel: **La chambre donne sur la rue ?** Assim você sabe se vai dormir.')),
    wild('donner un coup de main', 'A2', 'dar uma mãozinha', 'to give a hand', 'aider une personne un moment', 'ajudar uma pessoa por um momento', [
      ['Tu peux me ____ ?', 'donner un coup de main', 'Você pode me dar uma mãozinha?', 'inf'],
      ['Ses amis lui ____ pour le déménagement.', 'donnent un coup de main', 'Os amigos lhe dão uma mãozinha na mudança.'],
      ["Il m'a ____ avec le moteur.", 'donné un coup de main', 'Ele me deu uma mãozinha com o motor.', 'pc'],
    ], why('**Coup** é golpe, e o **p** não soa. Um **coup de main** ajuda; um **coup de poing** é um soco!')),
    wild('donner rendez-vous', 'B1', 'marcar encontro (com alguém)', 'to arrange to meet', "choisir une heure et un lieu pour voir quelqu'un", 'escolher uma hora e um lugar para ver alguém', [
      ['Je te ____ devant le cinéma.', 'donne rendez-vous', 'Marco com você na frente do cinema.'],
      ["Elle m'a ____ à six heures du matin !", 'donné rendez-vous', 'Ela marcou comigo às seis da manhã!', 'pc'],
      ['On va leur ____ au port.', 'donner rendez-vous', 'Vamos marcar com eles no porto.', 'inf'],
    ], why("Com um profissional, é **prendre rendez-vous**. Você escolhe a hora e chama a pessoa: **donner rendez-vous à** quelqu'un.")),
    wild('donner raison', 'B1', 'dar razão', 'to side with, to prove right', "dire qu'une personne dit vrai", 'dizer que uma pessoa diz a verdade', [
      ['Ma mère ____ à mon frère, comme toujours.', 'donne raison', 'Minha mãe dá razão ao meu irmão, como sempre.'],
      ['Le temps lui a ____.', 'donné raison', 'O tempo lhe deu razão.', 'pc'],
      ['Je ne vais pas te ____ cette fois.', 'donner raison', 'Não vou te dar razão desta vez.', 'inf'],
    ], why("O contrário também existe: **donner tort à** quelqu'un.")),
    wild('donner des nouvelles', 'A2', 'dar notícias', 'to be in touch, to give news', 'dire à ses proches comment on va', 'dizer às pessoas próximas como se está', [
      ['Mon cousin ____ une fois par an.', 'donne des nouvelles', 'Meu primo dá notícias uma vez por ano.'],
      ['Pense à nous ____ du voyage !', 'donner des nouvelles', 'Lembre-se de nos dar notícias da viagem!', 'inf'],
      ["Elle m'a ____ de ta famille.", 'donné des nouvelles', 'Ela me deu notícias da sua família.', 'pc'],
    ], why("**Une nouvelle** é uma notícia; as da TV são **les infos**. Saber de alguém: **avoir des nouvelles de** quelqu'un.")),
    wild("donner l'exemple", 'A2', 'dar o exemplo', 'to set an example', 'montrer aux autres comment bien agir', 'mostrar aos outros como agir bem', [
      ['Les grands doivent ____ aux petits.', "donner l'exemple", 'Os grandes devem dar o exemplo aos pequenos.', 'inf'],
      ['Le capitaine ____ à son équipe.', "donne l'exemple", 'O capitão dá o exemplo à equipe.'],
      ['Tu as ____, bravo !', "donné l'exemple", 'Você deu o exemplo, parabéns!', 'pc'],
    ], why('**Exemple** soa "égz-**ãpl**". "Por exemplo" é **par exemple**.')),
    wild('donner à manger', 'A1', 'dar comida', 'to feed', 'nourrir une personne ou un animal', 'alimentar uma pessoa ou um animal', [
      ['Tu as ____ au chat ?', 'donné à manger', 'Você deu comida ao gato?', 'pc'],
      ['Il est interdit de ____ aux singes.', 'donner à manger', 'É proibido dar comida aos macacos.', 'inf'],
      ['Le voisin ____ à tous les chats du quartier.', 'donne à manger', 'O vizinho dá comida a todos os gatos do bairro.'],
    ], why('No mesmo molde: **donner à boire**, "dar de beber".')),
    wild('donner naissance à', 'B1', 'dar à luz, dar origem a', 'to give birth to', 'mettre un enfant au monde, ou créer', 'pôr uma criança no mundo, ou criar', [
      ['Elle a ____ des jumeaux.', 'donné naissance à', 'Ela deu à luz gêmeos.', 'pc'],
      ['Cette source va ____ un grand fleuve.', 'donner naissance à', 'Esta nascente vai dar origem a um grande rio.', 'inf'],
      ['Leur amitié ____ un beau projet.', 'donne naissance à', 'A amizade deles dá origem a um belo projeto.'],
    ], why('**Naissance** é o nascimento, do verbo **naître**. A data de nascimento dos formulários: **date de naissance**.')),
    wild('se donner du mal', 'B1', 'esforçar-se, ter trabalho', 'to work hard, to go to great trouble', 'travailler beaucoup pour réussir', 'trabalhar muito para conseguir', [
      ['Elle se ____ pour apprendre le chinois.', 'donne du mal', 'Ela se esforça para aprender chinês.'],
      ["On s'est ____ pour cette fête !", 'donné du mal', 'A gente teve um trabalhão com esta festa!', 'pc'],
      ['Pas besoin de te ____, une pizza suffit.', 'donner du mal', 'Não precisa ter tanto trabalho, uma pizza basta.', 'inf'],
    ], why('Aqui **mal** é esforço, não maldade nem dor. Um elogio: **tu t\'es donné du mal**, "você caprichou".')),
    wild('donner le feu vert', 'B1', 'dar sinal verde', 'to give the green light', 'autoriser un projet', 'autorizar um projeto', [
      ['Le directeur a ____ au projet.', 'donné le feu vert', 'O diretor deu sinal verde ao projeto.', 'pc'],
      ['Le médecin va lui ____ pour voyager.', 'donner le feu vert', 'O médico vai lhe dar sinal verde para viajar.', 'inf'],
      ['La mairie ____ à la fête de la rue.', 'donne le feu vert', 'A prefeitura dá sinal verde à festa da rua.'],
    ], why('**Le feu** é o fogo e também o semáforo: **feu vert**, **feu orange**, **feu rouge**.')),
  ],
}
