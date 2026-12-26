import type { WildcardChallenge } from '../../types.ts'
import { why } from '../packs/helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · avoir.

export const avoirChallenge: WildcardChallenge = {
  id: 'fr:wild:avoir',
  verb: 'avoir',
  about: 'Fome, sede, medo, razão: em francês, como em português, tudo isso se tem. E a idade também.',
  fromRoute: [
    fromRoute('fr:avoir:v:1', [
      ['Mes voisins ____ trois chats et un perroquet.', 'ont', 'Meus vizinhos têm três gatos e um papagaio.'],
      ["Avant, j'____ les cheveux longs.", 'avais', 'Antes eu tinha o cabelo comprido.', 'im'],
      ['Je voudrais ____ un jardin.', 'avoir', 'Eu queria ter um jardim.', 'inf'],
    ]),
    fromRoute('fr:avoir-la-peche:expr:1', [
      ["Après le café, j'____ !", 'ai la pêche', 'Depois do café, estou com a corda toda!'],
      ["Qu'est-ce que tu manges pour ____ comme ça ?", 'avoir la pêche', 'O que você come para estar com a corda toda assim?', 'inf'],
      ["Mamie ____ hier : elle a dansé jusqu'à minuit.", 'avait la pêche', 'A vovó estava com a corda toda ontem: dançou até meia-noite.', 'im'],
    ]),
  ],
  senses: [
    wild('avoir', 'A1', 'ter (idade)', 'to be (age)', 'dire son âge', 'dizer a idade', [
      ['Ma sœur ____ vingt-cinq ans.', 'a', 'Minha irmã tem vinte e cinco anos.'],
      ["Quand j'____ six ans, je voulais être pilote.", 'avais', 'Quando eu tinha seis anos, queria ser piloto.', 'im'],
      ['Il ____ cent ans en décembre !', 'aura', 'Ele vai fazer cem anos em dezembro!', 'f'],
    ], why('Igual ao português: a idade se **tem**. Mas a palavra **ans** não pode faltar: **j\'ai trente ans**, nunca "j\'ai trente".'), { n: 2 }),
    wild('avoir', 'B1', 'conseguir, pegar', 'to get, to catch', 'réussir à attraper ou à recevoir', 'conseguir apanhar ou receber', [
      ['On ____ souvent des places pas chères le mardi.', 'a', 'A gente costuma conseguir lugares baratos na terça.'],
      ['Cours, tu vas ____ ton bus !', 'avoir', 'Corra, você vai pegar o seu ônibus!', 'inf'],
      ["J'ai ____ mon permis du premier coup.", 'eu', 'Consegui a minha carteira de primeira.', 'pc'],
    ], why('Passar numa prova é **avoir son examen**. O particípio **eu** é uma letra só no som: "ü".'), { n: 3 }),
    wild('avoir faim', 'A1', 'estar com fome', 'to be hungry', 'vouloir manger', 'querer comer', [
      ["J'____, on mange quand ?", 'ai faim', 'Estou com fome, a que horas a gente come?'],
      ["Le bébé pleure parce qu'il ____.", 'a faim', 'O bebê está chorando porque está com fome.'],
      ['Prends un sandwich, tu vas ____.', 'avoir faim', 'Leve um sanduíche, você vai ficar com fome.', 'inf'],
    ], why('**Faim** soa "fẽ", igual a **fin** (fim). Muita fome: **j\'ai très faim** ou, entre amigos, **j\'ai la dalle**.')),
    wild('avoir soif', 'A1', 'estar com sede', 'to be thirsty', 'vouloir boire', 'querer beber', [
      ['Les plantes ____, il fait trop chaud.', 'ont soif', 'As plantas estão com sede, está quente demais.'],
      ["Vous ____ ? Il y a de l'eau fraîche.", 'avez soif', 'Vocês estão com sede? Tem água fresca.'],
      ['Après la course, nous ____.', 'avions soif', 'Depois da corrida, estávamos com sede.', 'im'],
    ], why('O **f** de **soif** soa: "suáf". Fome, sede, sono e frio seguem todos o mesmo molde: **avoir** + a palavra, sem artigo.')),
    wild('avoir sommeil', 'A1', 'estar com sono', 'to be sleepy', 'vouloir dormir', 'querer dormir', [
      ["J'____ dès neuf heures du soir.", 'ai sommeil', 'Fico com sono desde as nove da noite.'],
      ['Les enfants ____, on rentre.', 'ont sommeil', 'As crianças estão com sono, vamos voltar.'],
      ["Ce film est si lent que j'____.", 'avais sommeil', 'Este filme é tão lento que eu estava com sono.', 'im'],
    ], why("Sono é **sommeil**; cansado é **fatigué**, com **être**: **je suis fatigué, mais je n'ai pas sommeil**.")),
    wild('avoir peur', 'A1', 'ter medo', 'to be afraid', 'se sentir en danger', 'sentir-se em perigo', [
      ['Mon fils ____ du noir.', 'a peur', 'Meu filho tem medo do escuro.'],
      ["J'____ des araignées, même des petites.", 'ai peur', 'Tenho medo de aranha, até das pequenas.'],
      ['Tu vas ____ dans la grande roue !', 'avoir peur', 'Você vai ter medo na roda-gigante!', 'inf'],
    ], why("Medo de quê? Com **de**: **avoir peur de l'avion**, **avoir peur de tomber**. Quem dá o susto é **faire peur**.")),
    wild('avoir raison', 'A2', 'ter razão', 'to be right', 'dire une chose vraie', 'dizer uma coisa verdadeira', [
      ["D'accord, tu ____, je me suis trompé.", 'as raison', 'Está bem, você tem razão, eu me enganei.'],
      ['Ma mère veut toujours ____.', 'avoir raison', 'Minha mãe quer sempre ter razão.', 'inf'],
      ['Vous ____ : il fallait tourner à gauche.', 'aviez raison', 'Vocês tinham razão: era para virar à esquerda.', 'im'],
    ], why('O contrário é **avoir tort**, "estar errado". Nunca com **être**.')),
    wild('avoir tort', 'A2', 'estar errado, não ter razão', 'to be wrong', 'dire ou penser une chose fausse', 'dizer ou pensar uma coisa falsa', [
      ['Tu ____ de ne pas goûter ce fromage.', 'as tort', 'Você faz mal em não provar este queijo.'],
      ["J'avoue : j'____.", 'avais tort', 'Confesso: eu estava errado.', 'im'],
      ['Il déteste ____ devant ses élèves.', 'avoir tort', 'Ele detesta estar errado na frente dos alunos.', 'inf'],
    ], why('O **t** do fim é mudo: **tort** soa igual a **tord**. **À tort ou à raison** é "com ou sem razão".')),
    wild('avoir besoin de', 'A1', 'precisar de', 'to need', 'ne pas pouvoir vivre ou continuer sans une chose', 'não poder viver ou continuar sem uma coisa', [
      ["J'____ vacances !", 'ai besoin de', 'Preciso de férias!'],
      ['Mon père ____ lunettes pour lire.', 'a besoin de', 'Meu pai precisa de óculos para ler.'],
      ['On va ____ temps pour réparer le moteur.', 'avoir besoin de', 'A gente vai precisar de tempo para consertar o motor.', 'inf'],
    ], why('O "de" acompanha sempre, com coisa ou com verbo: **j\'ai besoin de dormir**. Antes de vogal vira **d\'**: **besoin d\'aide**.')),
    wild('avoir envie de', 'A1', 'estar com vontade de', 'to feel like, to want', 'vouloir une chose maintenant', 'querer uma coisa agora', [
      ["J'____ chocolat.", 'ai envie de', 'Estou com vontade de chocolate.'],
      ['Tu ____ danser ?', 'as envie de', 'Você está com vontade de dançar?'],
      ['Hier, nous ____ rester au lit.', 'avions envie de', 'Ontem estávamos com vontade de ficar na cama.', 'im'],
    ], why("Não é inveja: **j'ai envie d'une glace** é só vontade de sorvete. **Envie** sozinha pode ser inveja, sim.")),
    wild("avoir l'air", 'A2', 'parecer', 'to look, to seem', 'donner une impression', 'dar uma impressão', [
      ['Tu ____ fatigué, ça va ?', "as l'air", 'Você parece cansado, está tudo bem?'],
      ['Ce gâteau ____ délicieux.', "a l'air", 'Este bolo parece delicioso.'],
      ['Les clients ____ contents.', "avaient l'air", 'Os clientes pareciam contentes.', 'im'],
    ], why("Com adjetivo, direto: **avoir l'air triste**. Com substantivo ou verbo, entra **de**: **il a l'air de dormir**.")),
    wild('avoir de la chance', 'A2', 'ter sorte', 'to be lucky', 'réussir par hasard', 'dar certo por acaso', [
      ["Il n'y a plus de pluie : on ____ !", 'a de la chance', 'Parou de chover: que sorte a nossa!'],
      ['Vous ____, il reste deux places.', 'avez de la chance', 'Vocês têm sorte, sobraram dois lugares.'],
      ['Pour gagner, il faut ____.', 'avoir de la chance', 'Para ganhar, é preciso ter sorte.', 'inf'],
    ], why('**Chance** é sorte, não oportunidade. O azar é **la malchance**, e **Bonne chance !** é "Boa sorte!".')),
    wild('avoir hâte de', 'B1', 'não ver a hora de', 'to look forward to', 'attendre un bon moment avec impatience', 'esperar um momento bom com impaciência', [
      ["J'____ te voir !", 'ai hâte de', 'Não vejo a hora de te ver!'],
      ['Les enfants ____ partir en vacances.', 'ont hâte de', 'As crianças não veem a hora de sair de férias.'],
      ['On ____ goûter ta tarte.', 'avait hâte de', 'A gente não via a hora de provar a sua torta.', 'im'],
    ], why('O **h** de **hâte** bloqueia a ligação. No Quebec, é o jeito de todo dia; na França, também se diz **il me tarde de**.')),
    wild('avoir lieu', 'B1', 'acontecer, realizar-se', 'to take place', 'se passer à un endroit et à une date', 'acontecer num lugar e numa data', [
      ['Le mariage ____ samedi, à la mairie.', 'a lieu', 'O casamento é sábado, na prefeitura.'],
      ['La réunion va ____ en ligne.', 'avoir lieu', 'A reunião vai ser on-line.', 'inf'],
      ["Le concert ____ même s'il pleut.", 'aura lieu', 'O show vai acontecer mesmo que chova.', 'f'],
    ], why("Para eventos com lugar e data. É o jeito dos convites e dos jornais; na conversa, **c'est samedi** já basta.")),
  ],
}
