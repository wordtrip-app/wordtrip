import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 5: Capitólio. The lake and the boat, eating and drinking, colors, the body, and the time
// words of a trip (hier, demain, souvent).

const s = frenchSense('A1')

export const phase05: Phase = {
  id: 'fr:a1:05',
  number: 5,
  cefr: 'A1',
  city: 'Capitólio',
  region: 'MG',
  arrival: 'O lago aparece verde entre os paredões. Em Capitólio o almoço é no barco: aprenda a pedir pão, peixe e queijo, e a dizer a cor da água antes de pular.',
  senses: [
    s('manger', 'verb', {
      definition: 'prendre de la nourriture par la bouche',
      definitionPt: 'pôr comida na boca e engolir',
      translationPt: 'comer', english: 'to eat', topics: ['food', 'actions'],
      examples: [
        x('Nous ____ sur le bateau.', 'mangeons', 'Nós comemos no barco.'),
        x('Tu ____ du poisson ?', 'manges', 'Você come peixe?'),
        x('Les enfants ont trop ____.', 'mangé', 'As crianças comeram demais.', 'pc'),
      ],
      explanation: {
        lead: '**Manger** é "comer". Com nous, a escrita ganha um "e" para o "g" continuar suave.',
        blocks: [
          block('Um "e" que só protege o som', 'Sem ele, "gons" soaria como em "gongo".', [
            ['je man**g**e', 'eu como'],
            ['nous man**ge**ons', 'nós comemos'],
          ]),
          block('Du, de la, des: comer "um pouco de"', 'Em português, dizemos "como pão". O francês põe a palavrinha antes.', [
            ['je mange **du** pain', 'eu como pão'],
            ['je mange **de la** viande', 'eu como carne'],
          ]),
        ],
      },
    }),
    s('boire', 'verb', {
      definition: 'prendre un liquide par la bouche',
      definitionPt: 'tomar um líquido pela boca',
      translationPt: 'beber', english: 'to drink', topics: ['food', 'actions'],
      examples: [
        x("Je ____ deux litres d'eau par jour.", 'bois', 'Eu bebo dois litros de água por dia.'),
        x('Vous ____ du vin ?', 'buvez', 'O senhor bebe vinho?'),
        x('Le chat a ____ tout le lait.', 'bu', 'O gato bebeu o leite todo.', 'pc'),
      ],
      explanation: {
        lead: '**Boire** é "beber". O **"oi"** soa "uá", mas o plural muda bastante.',
        blocks: [
          block('Boi- ou buv-?', 'Com nous e vous, aparece "buv-".', [
            ['je **bois**', 'eu bebo'],
            ['vous **buvez**', 'o senhor bebe'],
            ['ils **boivent**', 'eles bebem'],
          ]),
          block('Algo para beber', 'O garçom pergunta assim.', [
            ['quelque chose à **boire** ?', 'alguma coisa para beber?'],
          ]),
        ],
      },
    }),
    s('vivre', 'verb', {
      definition: 'être en vie ; aussi, habiter',
      definitionPt: 'estar com vida; também, morar',
      translationPt: 'viver; morar', english: 'to live', topics: ['actions', 'home'],
      antonym: ['mourir', 'morrer'],
      examples: [
        x('Ma tante ____ au bord du lac.', 'vit', 'Minha tia mora à beira do lago.'),
        x('Ces poissons ____ en eau douce.', 'vivent', 'Estes peixes vivem em água doce.'),
        x('Il a ____ dix ans en Suisse.', 'vécu', 'Ele morou dez anos na Suíça.', 'pc'),
      ],
      explanation: {
        lead: '**Vivre** é "viver" e também "morar", como habiter.',
        blocks: [
          block('Vivre ou habiter?', 'Para o endereço, habiter. Para a vida num lugar, vivre.', [
            ["j'**habite** rue Pasteur", 'eu moro na rua Pasteur'],
            ['je **vis** au Brésil', 'eu vivo no Brasil'],
          ]),
          block('Viva!', 'É o grito das festas e dos jogos.', [
            ['**vive** la France !', 'viva a França!'],
          ]),
        ],
      },
    }),
    s('jouer', 'verb', {
      definition: "s'amuser avec un jeu ou un ballon ; faire de la musique",
      definitionPt: 'divertir-se com um jogo ou uma bola; fazer música',
      translationPt: 'jogar; brincar; tocar', english: 'to play', topics: ['hobbies', 'sports', 'music'],
      examples: [
        x("Les enfants ____ dans l'eau.", 'jouent', 'As crianças brincam na água.'),
        x('Tu ____ du piano ?', 'joues', 'Você toca piano?'),
        x('On ____ aux cartes sur le pont.', 'joue', 'A gente joga cartas no convés.'),
      ],
      explanation: {
        lead: '**Jouer** é três verbos em português: "jogar", "brincar" e "tocar".',
        blocks: [
          block('Jogo: jouer à', 'Esporte e jogo pedem **"à"**, que vira **"au"** ou **"aux"**.', [
            ['je **joue au** football', 'eu jogo futebol'],
            ['on **joue aux** cartes', 'a gente joga cartas'],
          ]),
          block('Instrumento: jouer de', 'Música pede **"de"**, que vira **"du"**.', [
            ['elle **joue du** piano', 'ela toca piano'],
            ['il **joue de la** guitare', 'ele toca violão'],
          ]),
        ],
      },
    }),
    s('courir', 'verb', {
      definition: 'aller très vite avec ses jambes',
      definitionPt: 'ir muito rápido com as pernas',
      translationPt: 'correr', english: 'to run', topics: ['sports', 'actions'],
      antonym: ['marcher', 'andar'],
      examples: [
        x('Je ____ autour du lac.', 'cours', 'Eu corro ao redor do lago.'),
        x('Le chien ____ après les oiseaux.', 'court', 'O cachorro corre atrás dos pássaros.'),
        x('Nous avons ____ sous la pluie.', 'couru', 'Nós corremos na chuva.', 'pc'),
      ],
      explanation: {
        lead: '**Courir** é "correr". O **"ou"** soa "u": diga "cu-rir".',
        blocks: [
          block('Finais mudos', 'Je, tu e il soam iguais: "cur".', [
            ['je cour**s**', 'eu corro'],
            ['il cour**t**', 'ele corre'],
          ]),
          block('Futuro com dois "r"', 'Eles se ouvem bem fortes.', [
            ['je cou**rr**ai', 'eu correrei'],
          ]),
        ],
      },
    }),
    s('nager', 'verb', {
      definition: "avancer dans l'eau avec les bras et les jambes",
      definitionPt: 'avançar na água com os braços e as pernas',
      translationPt: 'nadar', english: 'to swim', topics: ['sports', 'actions'],
      examples: [
        x('Je ne sais pas ____.', 'nager', 'Eu não sei nadar.', 'inf'),
        x('Mon fils ____ comme un poisson.', 'nage', 'Meu filho nada como um peixe.'),
        x("Nous ____ jusqu'au rocher.", 'nageons', 'Nós nadamos até a pedra.'),
      ],
      explanation: {
        lead: '**Nager** é "nadar". Muda como manger: ganha um "e" com nous.',
        blocks: [
          block('Saber nadar', 'Em francês, também se usa "saber", e não "poder".', [
            ['je **sais nager**', 'eu sei nadar'],
          ]),
          block('Nadar ou tomar banho de mar?', 'Para só entrar na água, existe outro verbo.', [
            ['je **nage** bien', 'eu nado bem'],
            ['je me **baigne**', 'eu entro na água; eu tomo banho de mar'],
          ]),
        ],
      },
    }),
    s('tomber', 'verb', {
      definition: 'aller vers le sol sans le vouloir',
      definitionPt: 'ir para o chão sem querer',
      translationPt: 'cair', english: 'to fall', topics: ['actions'],
      examples: [
        x('Attention, tu vas ____ !', 'tomber', 'Cuidado, você vai cair!', 'inf'),
        x('Des pierres ____ dans le lac.', 'tombent', 'Pedras caem no lago.'),
        x("Mon portable est ____ dans l'eau.", 'tombé', 'Meu celular caiu na água.', 'pc'),
      ],
      explanation: {
        lead: '**Tomber** é "cair". Lembre de "tombo". No passado, usa être.',
        blocks: [
          block('Eu caí', 'A forma combina com quem caiu, sem mudar o som.', [
            ['je suis tomb**é**', 'eu caí'],
            ['elle est tomb**ée**', 'ela caiu'],
          ]),
          block('Ficar doente, se apaixonar', 'O francês "cai" doente e "cai" apaixonado.', [
            ['**tomber** malade', 'ficar doente'],
            ['**tomber** amoureux', 'se apaixonar'],
          ]),
        ],
      },
    }),
    s('laisser', 'verb', {
      definition: 'ne pas prendre avec soi ; aussi, permettre',
      definitionPt: 'não levar consigo; também, permitir',
      translationPt: 'deixar', english: 'to leave; to let', topics: ['actions'],
      antonym: ['prendre', 'pegar'],
      examples: [
        x('Je ____ mon sac dans la voiture.', 'laisse', 'Eu deixo a bolsa no carro.'),
        x('____-moi tranquille !', 'Laisse', 'Me deixe em paz!', 'i'),
        x('Ils ____ la porte ouverte.', 'laissent', 'Eles deixam a porta aberta.'),
      ],
      explanation: {
        lead: '**Laisser** é "deixar", nos dois sentidos do português. O **"ai"** soa "é".',
        blocks: [
          block('Deixar uma coisa', 'Não levar com você.', [
            ['je **laisse** un pourboire', 'eu deixo uma gorjeta'],
          ]),
          block('Deixar alguém fazer', 'O segundo verbo vem no infinitivo.', [
            ['**laisse**-moi parler', 'me deixe falar'],
          ]),
        ],
      },
    }),
    s('oublier', 'verb', {
      definition: 'ne plus avoir une chose en tête',
      definitionPt: 'não ter mais uma coisa na cabeça',
      translationPt: 'esquecer', english: 'to forget', topics: ['actions'],
      antonym: ['se rappeler', 'lembrar-se'],
      examples: [
        x("J'____ toujours la crème solaire.", 'oublie', 'Eu sempre esqueço o protetor solar.'),
        x("N'____ pas vos chapeaux.", 'oubliez', 'Não esqueçam os seus chapéus.', 'i'),
        x('Elle a ____ ses clés chez moi.', 'oublié', 'Ela esqueceu as chaves na minha casa.', 'pc'),
      ],
      explanation: {
        lead: '**Oublier** é "esquecer". Lembre de "olvidar", que o português antigo usava.',
        blocks: [
          block('Sem "de"', 'O que se esquece vem direto. Só o verbo pede **"de"**.', [
            ["j'ai **oublié** mon sac", 'eu esqueci a minha bolsa'],
            ["j'ai **oublié de** payer", 'eu esqueci de pagar'],
          ]),
        ],
      },
    }),
    s('changer', 'verb', {
      definition: 'devenir différent ; prendre une autre chose',
      definitionPt: 'ficar diferente; pegar outra coisa',
      translationPt: 'mudar, trocar', english: 'to change', topics: ['actions'],
      antonym: ['rester', 'continuar igual'],
      examples: [
        x('Le lac ____ de couleur le soir.', 'change', 'O lago muda de cor à noite.'),
        x('Je voudrais ____ de chambre.', 'changer', 'Eu queria trocar de quarto.', 'inf'),
        x("Vous n'avez pas ____ !", 'changé', 'O senhor não mudou nada!', 'pc'),
      ],
      explanation: {
        lead: '**Changer** é "mudar" e "trocar". O "an" soa pelo nariz.',
        blocks: [
          block('Trocar de: changer de', 'A coisa vem depois de **"de"**, sem artigo.', [
            ['**changer de** train', 'trocar de trem'],
            ["**changer d'**avis", 'mudar de ideia'],
          ]),
          block('Trocar dinheiro', 'No banco ou na casa de câmbio.', [
            ["je voudrais **changer** de l'argent", 'eu queria trocar dinheiro'],
          ]),
        ],
      },
    }),
    s('hier', 'adverb', {
      definition: "le jour avant aujourd'hui",
      definitionPt: 'o dia antes de hoje',
      translationPt: 'ontem', english: 'yesterday', topics: ['time'],
      antonym: ['demain', 'amanhã'],
      examples: [
        x('____, nous avons vu un cerf.', 'Hier', 'Ontem, nós vimos um veado.', 'pc', { wrong: ['Demain', 'Personne', 'Où'] }),
        x('Le vent était fort ____ soir.', 'hier', 'O vento estava forte ontem à noite.', 'im', { wrong: ['demain', 'très', 'personne'] }),
        x('Elle est arrivée ____.', 'hier', 'Ela chegou ontem.', 'pc', { wrong: ['demain', 'rien', 'très'] }),
      ],
      explanation: {
        lead: '**Hier** é "ontem". O "h" é mudo e o "r" se ouve: "iér".',
        blocks: [
          block('Junte com a parte do dia', 'Não precisa de "à" nem de "de".', [
            ['**hier** matin', 'ontem de manhã'],
            ['**hier** soir', 'ontem à noite'],
          ]),
          block('Anteontem', 'O francês põe "antes" na frente.', [
            ['avant-**hier**', 'anteontem', 'avɑ̃tjɛʁ'],
          ]),
        ],
      },
    }),
    s('demain', 'adverb', {
      definition: "le jour après aujourd'hui",
      definitionPt: 'o dia depois de hoje',
      translationPt: 'amanhã', english: 'tomorrow', topics: ['time'],
      antonym: ['hier', 'ontem'],
      examples: [
        x('____, on se lève tôt.', 'Demain', 'Amanhã, a gente acorda cedo.', 'p', { wrong: ['Hier', 'Personne', 'Très'] }),
        x('Le bateau part ____ à neuf heures.', 'demain', 'O barco sai amanhã às nove horas.', 'p', { wrong: ['hier', 'personne', 'rien'] }),
        x('À ____, dors bien !', 'demain', 'Até amanhã, durma bem!', 'i', { wrong: ['hier', 'personne', 'très'] }),
      ],
      explanation: {
        lead: '**Demain** é "amanhã". Por dentro tem **"main"**, com o mesmo som pelo nariz.',
        blocks: [
          block('Até amanhã', 'O **"à"** antes de um tempo é a despedida.', [
            ['à **demain** !', 'até amanhã!'],
            ['à **lundi** !', 'até segunda!'],
          ]),
          block('Depois de amanhã', 'Basta pôr "après" na frente.', [
            ['après-**demain**', 'depois de amanhã'],
          ]),
        ],
      },
    }),
    s('loin', 'adverb', {
      definition: 'à une grande distance',
      definitionPt: 'a uma grande distância',
      translationPt: 'longe', english: 'far', topics: ['places'],
      antonym: ['près', 'perto'],
      examples: [
        x("La plage est ____ d'ici.", 'loin', 'A praia fica longe daqui.', 'p', { wrong: ['personne', 'très', 'rien'] }),
        x("N'allez pas trop ____ !", 'loin', 'Não vão muito longe!', 'i', { wrong: ['personne', 'rien', 'où'] }),
        x("Leur village n'est pas ____.", 'loin', 'A vila deles não fica longe.', 'p', { wrong: ['personne', 'rien', 'très'] }),
      ],
      explanation: {
        lead: '**Loin** é "longe". O **"oin"** soa "uã" pelo nariz: "luã".',
        blocks: [
          block('Longe de: loin de', 'Antes de vogal, vira **"d\'"**.', [
            ['**loin de** la ville', 'longe da cidade'],
            ["**loin d'**ici", 'longe daqui'],
          ]),
          block('É longe?', 'A pergunta que decide entre ir a pé ou de táxi.', [
            ["c'est **loin** ?", 'é longe?'],
          ]),
        ],
      },
    }),
    s('près', 'adverb', {
      definition: 'à une petite distance',
      definitionPt: 'a uma pequena distância',
      translationPt: 'perto', english: 'near', topics: ['places'],
      antonym: ['loin', 'longe'],
      examples: [
        x('Le lac est tout ____.', 'près', 'O lago fica bem perto.', 'p', { wrong: ['personne', 'rien', 'où'] }),
        x('Ils habitent ____ de chez nous.', 'près', 'Eles moram perto da nossa casa.', 'p', { wrong: ['entre', 'contre', 'personne'] }),
        x("Viens plus ____, je n'entends pas.", 'près', 'Venha mais perto, eu não ouço.', 'i', { wrong: ['personne', 'où', 'rien'] }),
      ],
      explanation: {
        lead: '**Près** é "perto". Soa igual a **prêt** (pronto).',
        blocks: [
          block('Perto de: près de', 'O **"de"** muda para **"du"** ou **"des"** como sempre.', [
            ['**près de** la gare', 'perto da estação'],
            ['**près du** lac', 'perto do lago'],
          ]),
          block('Perto ou pronto?', 'A mesma fala, duas escritas.', [
            ["c'est **près**", 'é perto'],
            ["c'est **prêt**", 'está pronto'],
          ]),
        ],
      },
    }),
    s('souvent', 'adverb', {
      definition: 'beaucoup de fois',
      definitionPt: 'muitas vezes',
      translationPt: 'frequentemente, muitas vezes', english: 'often', topics: ['time'],
      antonym: ['rarement', 'raramente'],
      examples: [
        x('Il pêche ____ avec son père.', 'souvent', 'Ele pesca muitas vezes com o pai.', 'p', { wrong: ['personne', 'où', 'très'] }),
        x('On mange ____ dehors en été.', 'souvent', 'A gente come muitas vezes fora no verão.', 'p', { wrong: ['personne', 'très', 'où'] }),
        x('Tu viens ____ ici ?', 'souvent', 'Você vem sempre aqui?', 'p', { wrong: ['très', 'personne', 'rien'] }),
      ],
      explanation: {
        lead: '**Souvent** é "muitas vezes". O "t" é mudo e o final soa pelo nariz.',
        blocks: [
          block('Depois do verbo', 'Em português, a ordem varia. Em francês, ele vem logo depois.', [
            ['je lis **souvent**', 'eu leio muitas vezes'],
          ]),
          block('"Você vem sempre aqui?"', 'Nessa pergunta, o "sempre" do português é souvent, e não toujours.', [
            ['tu viens **souvent** ?', 'você vem sempre?'],
          ]),
        ],
      },
    }),
    s('seulement', 'adverb', {
      definition: 'pas plus que cela',
      definitionPt: 'não mais que isso',
      translationPt: 'só, somente', english: 'only', topics: ['descriptions'],
      examples: [
        x("J'ai ____ dix euros.", 'seulement', 'Eu tenho só dez euros.', 'p', { wrong: ['personne', 'très', 'où'] }),
        x('Elle a ____ deux semaines de vacances.', 'seulement', 'Ela tem só duas semanas de férias.', 'p', { wrong: ['personne', 'très', 'où'] }),
        x("Ce n'est pas ____ beau, c'est magique.", 'seulement', 'Não é só bonito, é mágico.', 'p', { wrong: ['personne', 'rien', 'où'] }),
      ],
      explanation: {
        lead: '**Seulement** é "somente". Vem de seul (sozinho, único) com "-ment", o nosso "-mente".',
        blocks: [
          block('O final "-ment"', 'É igual a "-mente": forma palavras que dizem como algo é.', [
            ['seule**ment**', 'somente'],
            ['vrai**ment**', 'realmente'],
          ]),
          block('Só, na conversa', 'O francês também usa **"juste"**, mais curto.', [
            ['**juste** un café', 'só um café'],
          ]),
        ],
      },
    }),
    s('sous', 'preposition', {
      definition: 'dans une position plus basse que',
      definitionPt: 'numa posição mais baixa que',
      translationPt: 'embaixo de, sob', english: 'under', topics: ['places'],
      antonym: ['sur', 'em cima de'],
      examples: [
        x('Le chat dort ____ la table.', 'sous', 'O gato dorme embaixo da mesa.', 'p', { wrong: ['contre', 'entre', 'où'] }),
        x('Nous passons ____ la cascade.', 'sous', 'Nós passamos debaixo da cachoeira.', 'p', { wrong: ['très', 'où', 'et'] }),
        x('Tes chaussures sont ____ le lit.', 'sous', 'Seus sapatos estão embaixo da cama.', 'p', { wrong: ['et', 'où', 'très'] }),
      ],
      explanation: {
        lead: '**Sous** é "embaixo de". O "s" do fim é mudo: diga "su".',
        blocks: [
          block('Sous ou sur?', 'Uma letra troca "embaixo" por "em cima". O som também muda: "su" e "sü".', [
            ['**sous** la table', 'embaixo da mesa'],
            ['**sur** la table', 'em cima da mesa'],
          ]),
          block('Na chuva, no sol', 'O francês fica "debaixo" da chuva.', [
            ['**sous** la pluie', 'na chuva'],
          ]),
        ],
      },
    }),
    s('pendant', 'preposition', {
      definition: "du début à la fin d'une période",
      definitionPt: 'do começo ao fim de um período',
      translationPt: 'durante', english: 'during, for', topics: ['time'],
      examples: [
        x('Il dort ____ le voyage.', 'pendant', 'Ele dorme durante a viagem.', 'p', { wrong: ['contre', 'sous', 'entre'] }),
        x('On a marché ____ trois heures.', 'pendant', 'A gente andou durante três horas.', 'pc', { wrong: ['sous', 'contre', 'entre'] }),
        x('Ne parle pas ____ le film !', 'pendant', 'Não fale durante o filme!', 'i', { wrong: ['sous', 'très', 'contre'] }),
      ],
      explanation: {
        lead: '**Pendant** é "durante". Os dois sons pelo nariz são iguais: "pã-dã".',
        blocks: [
          block('Um período com começo e fim', 'A ação já terminou ou tem fim marcado.', [
            ['**pendant** une heure', 'durante uma hora'],
          ]),
          block('Pendant ou depuis?', 'Com depuis, a ação continua até agora.', [
            ["j'ai dormi **pendant** deux heures", 'eu dormi durante duas horas'],
            ['je dors **depuis** deux heures', 'estou dormindo há duas horas'],
          ]),
        ],
      },
    }),
    s('chaque', 'adjective', {
      definition: 'tous, mais un par un',
      definitionPt: 'todos, mas um por um',
      translationPt: 'cada', english: 'each, every', topics: ['descriptions'],
      examples: [
        x('____ matin, il nourrit les poules.', 'Chaque', 'Toda manhã, ele alimenta as galinhas.', 'p', { wrong: ['Tous', 'Même', 'Seule'] }),
        x('Il y a une surprise dans ____ boîte.', 'chaque', 'Tem uma surpresa em cada caixa.', 'p', { wrong: ['toutes', 'vraies', 'même'] }),
        x('____ bateau a un capitaine.', 'Chaque', 'Cada barco tem um capitão.', 'p', { wrong: ['Tous', 'Mêmes', 'Seuls'] }),
      ],
      explanation: {
        lead: '**Chaque** é "cada". Nunca muda e só anda com palavra no singular.',
        blocks: [
          block('Cada ou todos os', 'As duas frases querem dizer quase o mesmo.', [
            ['**chaque** jour', 'cada dia'],
            ['**tous les** jours', 'todos os dias'],
          ]),
          block('Cada um', 'Sozinho, vira chacun.', [
            ['**chacun** son tour', 'cada um na sua vez'],
          ]),
        ],
      },
    }),
    s('quel', 'adjective', {
      definition: 'sert à demander une précision',
      definitionPt: 'serve para pedir uma informação exata',
      translationPt: 'qual, que', english: 'which, what', topics: ['communication'],
      examples: [
        x('____ poisson voulez-vous ?', 'Quel', 'Que peixe o senhor quer?', 'p', { wrong: ['Quelle', 'Quels', 'Quelles'] }),
        x("____ est la couleur de l'eau ?", 'Quelle', 'Qual é a cor da água?', 'p', { wrong: ['Quel', 'Quels', 'Quelles'] }),
        x('____ fruits aimes-tu ?', 'Quels', 'De que frutas você gosta?', 'p', { wrong: ['Quel', 'Quelle', 'Quelles'] }),
      ],
      explanation: {
        lead: '**Quel** é "qual" e "que". Tem quatro escritas e um som só: "quél".',
        blocks: [
          block('Combina com a coisa', 'Masculino, feminino, singular ou plural.', [
            ['**quel** jour ?', 'que dia?'],
            ['**quelle** heure ?', 'que hora?'],
            ['**quelles** couleurs ?', 'que cores?'],
          ]),
          block('Que lindo!', 'Também serve para exclamar, sem artigo.', [
            ['**quelle** surprise !', 'que surpresa!'],
          ]),
        ],
      },
    }),
    s('pain', 'noun', {
      definition: 'aliment fait avec de la farine et cuit au four',
      definitionPt: 'alimento feito com farinha e assado no forno',
      translationPt: 'pão', english: 'bread', gender: 'm', topics: ['food'],
      examples: [
        x('Le ____ est encore chaud.', 'pain', 'O pão ainda está quente.'),
        x('Je mange du ____ avec du fromage.', 'pain', 'Eu como pão com queijo.'),
        x('Il achète trois ____ ronds.', 'pains', 'Ele compra três pães redondos.'),
      ],
      explanation: {
        lead: '**Pain** é "pão". Tem o mesmo som pelo nariz de main (mão) e demain (amanhã).',
        blocks: [
          block('Os pães da padaria', 'A baguete é feminina, e o pão é masculino.', [
            ['un **pain**', 'um pão'],
            ['une **baguette**', 'uma baguete'],
          ]),
          block('Pão com chocolate', 'É o doce mais vendido do café da manhã francês.', [
            ['un **pain** au chocolat', 'um folhado de chocolate'],
          ]),
        ],
      },
    }),
    s('vin', 'noun', {
      definition: 'boisson rouge ou blanche faite avec du raisin',
      definitionPt: 'bebida vermelha ou branca feita com uva',
      translationPt: 'vinho', english: 'wine', gender: 'm', topics: ['food'],
      examples: [
        x('Ce ____ rouge est excellent.', 'vin', 'Este vinho tinto é excelente.'),
        x("Un verre de ____ blanc, s'il vous plaît.", 'vin', 'Uma taça de vinho branco, por favor.'),
        x('Il connaît tous les ____ de Bourgogne.', 'vins', 'Ele conhece todos os vinhos da Borgonha.'),
      ],
      explanation: {
        lead: '**Vin** é "vinho". Soa igual a **vingt** (vinte), com o "n" só pelo nariz.',
        blocks: [
          block('As cores do vinho', 'O tinto é "vermelho" e o rosé é "rosa".', [
            ['du **vin** rouge', 'vinho tinto'],
            ['du **vin** blanc', 'vinho branco'],
          ]),
          block('Uma taça', 'Em francês, é "um copo de vinho".', [
            ['un verre de **vin**', 'uma taça de vinho'],
          ]),
        ],
      },
    }),
    s('bière', 'noun', {
      definition: 'boisson blonde ou brune, avec de la mousse',
      definitionPt: 'bebida clara ou escura, com espuma',
      translationPt: 'cerveja', english: 'beer', gender: 'f', topics: ['food'],
      examples: [
        x('Une ____ bien fraîche, merci !', 'bière', 'Uma cerveja bem gelada, obrigado!'),
        x('Il préfère la ____ au vin.', 'bière', 'Ele prefere cerveja a vinho.'),
        x('Les ____ belges sont célèbres.', 'bières', 'As cervejas belgas são famosas.'),
      ],
      explanation: {
        lead: '**Bière** é "cerveja". Lembre do inglês "beer".',
        blocks: [
          block('Pedir no bar', 'O chope pequeno tem um nome próprio: "un demi".', [
            ['une **bière**', 'uma cerveja'],
            ['un **demi**', 'um chope (25 cl)'],
          ]),
          block('Loira ou morena', 'As cores são as de cabelo.', [
            ['une **blonde**', 'uma clara'],
            ['une **brune**', 'uma escura'],
          ]),
        ],
      },
    }),
    s('repas', 'noun', {
      definition: "ce qu'on mange à midi ou le soir",
      definitionPt: 'o que se come ao meio-dia ou à noite',
      translationPt: 'refeição', english: 'meal', gender: 'm', topics: ['food'],
      examples: [
        x('Le ____ est prêt à midi.', 'repas', 'A refeição fica pronta ao meio-dia.'),
        x('Nous prenons nos ____ dehors.', 'repas', 'Nós fazemos as refeições do lado de fora.'),
        x("C'est un ____ de famille.", 'repas', 'É uma refeição em família.'),
      ],
      explanation: {
        lead: '**Repas** é "refeição". O "s" é mudo, no singular e no plural: "re-pá".',
        blocks: [
          block('As três refeições', 'Os nomes enganam: na França, déjeuner é o almoço.', [
            ['le petit **déjeuner**', 'o café da manhã'],
            ['le **déjeuner**', 'o almoço'],
            ['le **dîner**', 'o jantar'],
          ]),
          block('Antes de comer', 'Todos dizem isto à mesa.', [
            ['bon **appétit** !', 'bom apetite!', 'bɔ̃n‿apeti'],
          ]),
        ],
      },
    }),
    s('fromage', 'noun', {
      definition: 'aliment fait avec du lait, comme le brie',
      definitionPt: 'alimento feito com leite, como o brie',
      translationPt: 'queijo', english: 'cheese', gender: 'm', topics: ['food'],
      examples: [
        x('Ce ____ vient des montagnes.', 'fromage', 'Este queijo vem das montanhas.'),
        x('Vous voulez du ____ ou un dessert ?', 'fromage', 'O senhor quer queijo ou sobremesa?'),
        x('La France a des centaines de ____.', 'fromages', 'A França tem centenas de queijos.'),
      ],
      explanation: {
        lead: '**Fromage** é "queijo". Vem de "forma": o leite é posto numa forma.',
        blocks: [
          block('Queijo antes da sobremesa', 'Na França, ele é uma parte da refeição, depois do prato.', [
            ['un plateau de **fromages**', 'uma tábua de queijos'],
          ]),
          block('Palavras em "-age"', 'Quase todas são masculinas, ao contrário do português.', [
            ['**le** from**age**', 'o queijo'],
            ['**le** voy**age**', 'a viagem'],
          ]),
        ],
      },
    }),
    s('viande', 'noun', {
      definition: "partie d'un animal qu'on mange",
      definitionPt: 'parte de um animal que se come',
      translationPt: 'carne', english: 'meat', gender: 'f', topics: ['food'],
      examples: [
        x('Je ne mange pas de ____.', 'viande', 'Eu não como carne.'),
        x('Cette ____ est trop cuite.', 'viande', 'Esta carne está passada demais.'),
        x('Les ____ sont sur la page deux.', 'viandes', 'As carnes estão na página dois.'),
      ],
      explanation: {
        lead: '**Viande** é "carne" de comer. Vem de "viver": era tudo o que alimenta.',
        blocks: [
          block('O ponto da carne', 'O garçom sempre pergunta.', [
            ['**saignant**', 'malpassado'],
            ['à **point**', 'ao ponto'],
            ['bien **cuit**', 'bem passado'],
          ]),
          block('Sou vegetariano', 'Diga antes de pedir.', [
            ['je ne mange pas de **viande**', 'eu não como carne'],
          ]),
        ],
      },
    }),
    s('poisson', 'noun', {
      definition: "animal qui vit dans l'eau et qui a des écailles",
      definitionPt: 'animal que vive na água e que tem escamas',
      translationPt: 'peixe', english: 'fish', gender: 'm', topics: ['animals', 'food'],
      examples: [
        x("Le ____ du jour, c'est la dorade.", 'poisson', 'O peixe do dia é a dourada.'),
        x('On voit des ____ sous le bateau.', 'poissons', 'A gente vê peixes embaixo do barco.'),
        x('Il fait cuire le ____ au feu de bois.', 'poisson', 'Ele assa o peixe na lenha.'),
      ],
      explanation: {
        lead: '**Poisson** é "peixe". Cuidado: com um "s" só, "poison" é veneno!',
        blocks: [
          block('Dois "s" ou um?', 'Dois soam "s"; um só, entre vogais, soa "z".', [
            ['un poi**ss**on', 'um peixe'],
            ['un poi**s**on', 'um veneno'],
          ]),
          block('Primeiro de abril', 'A pegadinha francesa é um peixe de papel colado nas costas.', [
            ["**poisson** d'avril !", 'primeiro de abril!'],
          ]),
        ],
      },
    }),
    s('bateau', 'noun', {
      definition: "véhicule qui va sur l'eau",
      definitionPt: 'veículo que anda na água',
      translationPt: 'barco', english: 'boat', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ traverse le lac.', 'bateau', 'O barco atravessa o lago.'),
        x('Nous visitons les canyons en ____.', 'bateau', 'Nós visitamos os cânions de barco.'),
        x('Les ____ rentrent avant la nuit.', 'bateaux', 'Os barcos voltam antes da noite.'),
      ],
      explanation: {
        lead: '**Bateau** é "barco". Termina em **"-eau"**, que soa "ô": "ba-tô".',
        blocks: [
          block('O plural leva "x"', 'Palavras em **"-eau"** ganham "x", que é mudo.', [
            ['un bat**eau**', 'um barco'],
            ['des bat**eaux**', 'barcos'],
          ]),
          block('De barco: en', 'Como en voiture e en train.', [
            ['**en** bateau', 'de barco'],
          ]),
        ],
      },
    }),
    s('lac', 'noun', {
      definition: "grande étendue d'eau entourée de terre",
      definitionPt: 'grande extensão de água cercada de terra',
      translationPt: 'lago', english: 'lake', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ est vert comme une émeraude.', 'lac', 'O lago é verde como uma esmeralda.'),
        x('On loue un kayak sur le ____.', 'lac', 'A gente aluga um caiaque no lago.'),
        x('La Suisse a beaucoup de ____.', 'lacs', 'A Suíça tem muitos lagos.'),
      ],
      explanation: {
        lead: '**Lac** é "lago". Aqui o "c" do fim se ouve: "lák".',
        blocks: [
          block('Consoantes que se ouvem no fim', 'São quase sempre "c", "r", "f" e "l".', [
            ['un la**c**', 'um lago'],
            ['la me**r**', 'o mar'],
            ['un œu**f**', 'um ovo'],
          ]),
          block('À beira do lago', '"Au bord de" serve para lago, mar e rio.', [
            ['au bord du **lac**', 'à beira do lago'],
          ]),
        ],
      },
    }),
    s('pied', 'noun', {
      definition: 'partie du corps au bout de la jambe',
      definitionPt: 'parte do corpo na ponta da perna',
      translationPt: 'pé', english: 'foot', gender: 'm', topics: ['health'],
      examples: [
        x("J'ai mal au ____ droit.", 'pied', 'Estou com dor no pé direito.'),
        x('Tes ____ sont pleins de sable.', 'pieds', 'Seus pés estão cheios de areia.'),
        x('On va au lac à ____.', 'pied', 'A gente vai ao lago a pé.'),
      ],
      explanation: {
        lead: '**Pied** é "pé". O "d" é mudo: diga "piê".',
        blocks: [
          block('A pé', 'A expressão é igual ao português.', [
            ['à **pied**', 'a pé'],
          ]),
          block('Descalço', 'O francês diz "pés nus".', [
            ['**pieds** nus', 'descalço'],
          ]),
        ],
      },
    }),
    s('œil', 'noun', {
      definition: 'partie du visage qui sert à voir',
      definitionPt: 'parte do rosto que serve para ver',
      translationPt: 'olho', english: 'eye', gender: 'm', topics: ['health'],
      examples: [
        x("J'ai du sable dans l'____.", 'œil', 'Estou com areia no olho.'),
        x("Ferme les ____ et compte jusqu'à dix.", 'yeux', 'Feche os olhos e conte até dez.', 'i'),
        x('Elle a de beaux ____ noirs.', 'yeux', 'Ela tem belos olhos pretos.'),
      ],
      explanation: {
        lead: '**Œil** é "olho", com um plural que não se parece em nada: **yeux**.',
        blocks: [
          block('Um olho, dois olhos', 'No plural, o "s" de "les" gruda e soa "z": "lê-ziê".', [
            ['un **œil**', 'um olho'],
            ['les **yeux**', 'os olhos'],
          ]),
          block('Olhos azuis', 'A cor vem depois, no plural.', [
            ['les **yeux** bleus', 'os olhos azuis'],
          ]),
        ],
      },
    }),
    s('cœur', 'noun', {
      definition: "partie du corps qui fait circuler le sang ; aussi, symbole d'amour",
      definitionPt: 'parte do corpo que faz circular o sangue; também, símbolo do amor',
      translationPt: 'coração', english: 'heart', gender: 'm', topics: ['health', 'feelings'],
      examples: [
        x('Mon ____ bat très vite.', 'cœur', 'Meu coração está batendo muito rápido.'),
        x('Il a un grand ____.', 'cœur', 'Ele tem um coração enorme.'),
        x('Elle dessine des ____ partout.', 'cœurs', 'Ela desenha corações em todo lugar.'),
      ],
      explanation: {
        lead: '**Cœur** é "coração". Soa "kér" com a boca arredondada, como sœur.',
        blocks: [
          block('De cor', 'O francês também "sabe de coração".', [
            ['par **cœur**', 'de cor'],
          ]),
          block('No coração da cidade', 'Fala do centro, como em português.', [
            ['au **cœur** de la ville', 'no coração da cidade'],
          ]),
        ],
      },
    }),
    s('corps', 'noun', {
      definition: 'la tête, les bras, le ventre et les jambes',
      definitionPt: 'a cabeça, os braços, a barriga e as pernas',
      translationPt: 'corpo', english: 'body', gender: 'm', topics: ['health'],
      examples: [
        x('Le ____ a besoin de sommeil.', 'corps', 'O corpo precisa de sono.'),
        x("J'ai mal dans tout le ____.", 'corps', 'Estou com dor no corpo todo.'),
        x("L'eau froide réveille le ____.", 'corps', 'A água fria acorda o corpo.'),
      ],
      explanation: {
        lead: '**Corps** é "corpo". Tem duas letras mudas no fim: diga só "cór".',
        blocks: [
          block('O "p" e o "s" não se ouvem', 'O singular e o plural são iguais.', [
            ['le **corps**', 'o corpo'],
            ['les **corps**', 'os corpos'],
          ]),
        ],
      },
    }),
    s('mois', 'noun', {
      definition: 'période de trente jours, comme mai ou juin',
      definitionPt: 'período de trinta dias, como maio ou junho',
      translationPt: 'mês', english: 'month', gender: 'm', topics: ['time'],
      examples: [
        x('Ce ____ a trente et un jours.', 'mois', 'Este mês tem trinta e um dias.'),
        x('Elle reste six ____ à Capitólio.', 'mois', 'Ela fica seis meses em Capitólio.'),
        x('Le ____ prochain, je change de travail.', 'mois', 'No mês que vem, eu mudo de trabalho.'),
      ],
      explanation: {
        lead: '**Mois** é "mês". Soa "muá", igualzinho a **moi** (eu, mim).',
        blocks: [
          block('Mês ou eu?', 'O artigo ou o número mostra que é mês.', [
            ['un **mois**', 'um mês'],
            ['pour **moi**', 'para mim'],
          ]),
          block('Em janeiro: en', 'Os nomes dos meses não levam maiúscula.', [
            ['**en** janvier', 'em janeiro'],
            ['au **mois de** juillet', 'no mês de julho'],
          ]),
        ],
      },
    }),
    s('amour', 'noun', {
      definition: "sentiment très fort pour quelqu'un",
      definitionPt: 'sentimento muito forte por alguém',
      translationPt: 'amor', english: 'love', gender: 'm', topics: ['feelings'],
      antonym: ['haine', 'ódio'],
      examples: [
        x("C'est une belle histoire d'____.", 'amour', 'É uma bela história de amor.'),
        x("L'____ rend aveugle, dit-on.", 'amour', 'O amor é cego, dizem.'),
        x('Elle chante ses ____ perdus.', 'amours', 'Ela canta os seus amores perdidos.'),
      ],
      explanation: {
        lead: '**Amour** é "amor". O **"ou"** soa "u": diga "a-mur".',
        blocks: [
          block('Chamar alguém com carinho', 'Como o nosso "meu amor".', [
            ['mon **amour**', 'meu amor'],
          ]),
          block('Música de amor', 'Entre as duas palavras, o "de" encurta.', [
            ["une chanson d'**amour**", 'uma música de amor'],
          ]),
        ],
      },
    }),
    s('chien', 'noun', {
      definition: 'animal qui aboie et garde la maison',
      definitionPt: 'animal que late e cuida da casa',
      translationPt: 'cachorro', english: 'dog', gender: 'm', topics: ['animals'],
      examples: [
        x('Notre ____ adore nager.', 'chien', 'Nosso cachorro adora nadar.'),
        x('Attention au ____ !', 'chien', 'Cuidado com o cachorro!'),
        x('Les ____ sont interdits ici.', 'chiens', 'É proibida a entrada de cachorros aqui.'),
      ],
      explanation: {
        lead: '**Chien** é "cachorro". Lembre de "cão". Soa "xiẽ", pelo nariz.',
        blocks: [
          block('Fêmea', 'O feminino faz o "n" aparecer no som.', [
            ['un **chien**', 'um cachorro'],
            ['une **chienne**', 'uma cachorra'],
          ]),
          block('Tempo de cachorro', 'É o tempo horrível, com frio e chuva.', [
            ['un temps de **chien**', 'um tempo horrível'],
          ]),
        ],
      },
    }),
    s('chat', 'noun', {
      definition: 'petit animal qui ronronne et chasse les souris',
      definitionPt: 'pequeno animal que ronrona e caça ratos',
      translationPt: 'gato', english: 'cat', gender: 'm', topics: ['animals'],
      examples: [
        x('Le ____ regarde les poissons.', 'chat', 'O gato olha os peixes.'),
        x('Elle a trois ____ noirs.', 'chats', 'Ela tem três gatos pretos.'),
        x('Mon ____ ne sort jamais.', 'chat', 'Meu gato nunca sai.'),
      ],
      explanation: {
        lead: '**Chat** é "gato". O "t" é mudo: soa como o nosso "chá".',
        blocks: [
          block('Gata', 'No feminino, os dois "t" se ouvem.', [
            ['un **chat**', 'um gato'],
            ['une **chatte**', 'uma gata'],
          ]),
          block('Gato na garganta', 'Quem está rouco tem "um gato na garganta".', [
            ['avoir un **chat** dans la gorge', 'estar com pigarro'],
          ]),
        ],
      },
    }),
    s('voyage', 'noun', {
      definition: 'déplacement vers un endroit lointain',
      definitionPt: 'deslocamento para um lugar distante',
      translationPt: 'viagem', english: 'trip, journey', gender: 'm', topics: ['transport'],
      examples: [
        x('Ce ____ change ma vie.', 'voyage', 'Esta viagem muda a minha vida.'),
        x('Ils préparent leur ____ en Afrique.', 'voyage', 'Eles preparam a viagem para a África.'),
        x('Bon ____ et à bientôt !', 'voyage', 'Boa viagem e até logo!'),
      ],
      explanation: {
        lead: '**Voyage** é "viagem", mas em francês é **masculino**: un voyage.',
        blocks: [
          block('Boa viagem', 'Por isso é "bon", e não "bonne".', [
            ['**bon** voyage !', 'boa viagem!'],
          ]),
          block('De mochila, de férias, de lua de mel', 'Alguns tipos de viagem.', [
            ['un **voyage** organisé', 'uma excursão'],
            ['un **voyage** de noces', 'uma lua de mel'],
          ]),
        ],
      },
    }),
    s('lumière', 'noun', {
      definition: 'ce qui permet de voir, comme le soleil ou une lampe',
      definitionPt: 'o que permite ver, como o sol ou uma lâmpada',
      translationPt: 'luz', english: 'light', gender: 'f', topics: ['home', 'nature'],
      antonym: ['obscurité', 'escuridão'],
      examples: [
        x("Allume la ____, s'il te plaît.", 'lumière', 'Acenda a luz, por favor.', 'i'),
        x('La ____ du matin est douce.', 'lumière', 'A luz da manhã é suave.'),
        x('On voit les ____ du village.', 'lumières', 'A gente vê as luzes da vila.'),
      ],
      explanation: {
        lead: '**Lumière** é "luz". Lembre de "iluminar" e de "lume".',
        blocks: [
          block('Acender e apagar', 'Os dois verbos que faltam no quarto do hotel.', [
            ['**allumer** la lumière', 'acender a luz'],
            ['**éteindre** la lumière', 'apagar a luz'],
          ]),
          block('Cidade-Luz', 'É o apelido de Paris.', [
            ['la Ville **Lumière**', 'a Cidade-Luz'],
          ]),
        ],
      },
    }),
    s('verre', 'noun', {
      definition: 'objet transparent pour boire',
      definitionPt: 'objeto transparente para beber',
      translationPt: 'copo; vidro', english: 'glass', gender: 'm', topics: ['food', 'home'],
      examples: [
        x("Un ____ d'eau, s'il vous plaît.", 'verre', 'Um copo de água, por favor.'),
        x('Il casse un ____ par semaine.', 'verre', 'Ele quebra um copo por semana.'),
        x('Les ____ sont dans le placard.', 'verres', 'Os copos estão no armário.'),
      ],
      explanation: {
        lead: '**Verre** é "copo" e também "vidro", o material.',
        blocks: [
          block('Copo ou vidro', 'O "en" mostra do que é feito.', [
            ["un **verre** d'eau", 'um copo de água'],
            ['une table **en verre**', 'uma mesa de vidro'],
          ]),
          block('Quatro palavras com um som só', 'Verre, vert (verde), vers (em direção a) e ver (minhoca) soam iguais.', [
            ['un **verre** **vert**', 'um copo verde'],
          ]),
        ],
      },
    }),
    s('table', 'noun', {
      definition: 'meuble où on mange',
      definitionPt: 'móvel onde se come',
      translationPt: 'mesa', english: 'table', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('La ____ est mise pour six.', 'table', 'A mesa está posta para seis.'),
        x("Une ____ près de la fenêtre, c'est possible ?", 'table', 'Uma mesa perto da janela, é possível?'),
        x('Ils poussent les ____ pour danser.', 'tables', 'Eles empurram as mesas para dançar.'),
      ],
      explanation: {
        lead: '**Table** é "mesa". Lembre de "tábua".',
        blocks: [
          block('À mesa!', 'O chamado de toda casa francesa.', [
            ['à **table** !', 'venham comer!'],
          ]),
          block('No restaurante', 'Diga para quantas pessoas é.', [
            ['une **table** pour deux', 'uma mesa para dois'],
          ]),
          block('Pôr a mesa: mettre', 'Igual ao português.', [
            ['**mettre** la table', 'pôr a mesa'],
          ]),
        ],
      },
    }),
    s('bleu', 'adjective', {
      definition: 'de la couleur du ciel',
      definitionPt: 'da cor do céu',
      translationPt: 'azul', english: 'blue', topics: ['descriptions'],
      examples: [
        x("L'eau est ____ à midi.", 'bleue', 'A água é azul ao meio-dia.'),
        x('Elle met sa robe ____.', 'bleue', 'Ela põe o vestido azul.'),
        x('Il a les yeux ____.', 'bleus', 'Ele tem olhos azuis.'),
      ],
      explanation: {
        lead: '**Bleu** é "azul". O **"eu"** é aquele "ê" de boca arredondada.',
        blocks: [
          block('A cor vem depois', 'Igual ao português, e combina com a coisa. O som não muda.', [
            ['un pantalon **bleu**', 'uma calça azul'],
            ['une robe **bleue**', 'um vestido azul'],
          ]),
          block('Carne "azul"', 'No restaurante, é a carne quase crua.', [
            ['un steak **bleu**', 'um bife quase cru'],
          ]),
        ],
      },
    }),
    s('vert', 'adjective', {
      definition: "de la couleur de l'herbe",
      definitionPt: 'da cor da grama',
      translationPt: 'verde', english: 'green', topics: ['descriptions'],
      examples: [
        x('Le lac est ____ et profond.', 'vert', 'O lago é verde e fundo.'),
        x("J'aime les pommes ____.", 'vertes', 'Eu gosto de maçã verde.'),
        x('Prends la porte ____, à gauche.', 'verte', 'Pegue a porta verde, à esquerda.', 'i'),
      ],
      explanation: {
        lead: '**Vert** é "verde". No masculino o "t" é mudo; no feminino ele se ouve.',
        blocks: [
          block('"Vér" e "vért"', 'O "e" do feminino acorda a consoante.', [
            ['un thé **vert**', 'um chá verde'],
            ['une pomme **verte**', 'uma maçã verde'],
          ]),
          block('Sinal verde', 'O semáforo se chama "fogo".', [
            ['le feu est **vert**', 'o sinal está verde'],
          ]),
        ],
      },
    }),
    s('blanc', 'adjective', {
      definition: 'de la couleur de la neige',
      definitionPt: 'da cor da neve',
      translationPt: 'branco', english: 'white', topics: ['descriptions'],
      antonym: ['noir', 'preto'],
      examples: [
        x('Sa chemise ____ est sale.', 'blanche', 'A camisa branca dele está suja.'),
        x('Le bateau est ____ et rouge.', 'blanc', 'O barco é branco e vermelho.'),
        x('Des oiseaux ____ suivent le bateau.', 'blancs', 'Pássaros brancos seguem o barco.'),
      ],
      explanation: {
        lead: '**Blanc** é "branco". O "c" é mudo, e o "an" soa pelo nariz.',
        blocks: [
          block('Um feminino diferente', 'O "c" vira **"ch"**, que se ouve.', [
            ['un mur **blanc**', 'uma parede branca'],
            ['une page **blanche**', 'uma página em branco'],
          ]),
          block('A montanha mais alta dos Alpes', 'Agora você entende o nome dela.', [
            ['le mont **Blanc**', 'o Monte Branco'],
          ]),
        ],
      },
    }),
    s('noir', 'adjective', {
      definition: 'de la couleur du charbon et de la nuit',
      definitionPt: 'da cor do carvão e da noite',
      translationPt: 'preto', english: 'black', topics: ['descriptions'],
      antonym: ['blanc', 'branco'],
      examples: [
        x('Un café ____, sans sucre.', 'noir', 'Um café preto, sem açúcar.'),
        x('Elle porte des lunettes ____.', 'noires', 'Ela usa óculos pretos.'),
        x('Le ciel est ____, il va pleuvoir.', 'noir', 'O céu está preto, vai chover.'),
      ],
      explanation: {
        lead: '**Noir** é "preto". O **"oi"** soa "uá": diga "nuár".',
        blocks: [
          block('Está escuro', 'Com "il fait", fala da falta de luz.', [
            ['il fait **noir**', 'está escuro'],
          ]),
          block('O feminino não muda o som', 'Só a escrita ganha um "e".', [
            ['un chat **noir**', 'um gato preto'],
            ['une voiture **noire**', 'um carro preto'],
          ]),
        ],
      },
    }),
    s('rouge', 'adjective', {
      definition: 'de la couleur du sang et des tomates',
      definitionPt: 'da cor do sangue e dos tomates',
      translationPt: 'vermelho', english: 'red', topics: ['descriptions'],
      examples: [
        x('Tu es tout ____, mets de la crème !', 'rouge', 'Você está todo vermelho, passe protetor!', 'i'),
        x('Ces fruits ____ sont délicieux.', 'rouges', 'Estas frutas vermelhas são deliciosas.'),
        x('La voiture ____ est à moi.', 'rouge', 'O carro vermelho é meu.'),
      ],
      explanation: {
        lead: '**Rouge** é "vermelho". O **"ou"** soa "u" e o "g" soa "j": "ruj".',
        blocks: [
          block('Masculino e feminino iguais', 'Termina em "e", então não muda.', [
            ['un vin **rouge**', 'um vinho tinto'],
            ['une fleur **rouge**', 'uma flor vermelha'],
          ]),
          block('Batom', 'O francês diz "vermelho para os lábios". "Bâton" é um pedaço de pau.', [
            ['le **rouge** à lèvres', 'o batom'],
          ]),
        ],
      },
    }),
    s('libre', 'adjective', {
      definition: "qui n'est pas occupé ou pas en prison",
      definitionPt: 'que não está ocupado ou não está preso',
      translationPt: 'livre', english: 'free', topics: ['descriptions', 'places'],
      antonym: ['occupé', 'ocupado'],
      examples: [
        x('Cette table est ____ ?', 'libre', 'Esta mesa está livre?'),
        x('Vous êtes ____ samedi soir ?', 'libres', 'Vocês estão livres no sábado à noite?'),
        x('Le lion est enfin ____.', 'libre', 'O leão enfim está livre.'),
      ],
      explanation: {
        lead: '**Libre** é "livre". Grátis é outra palavra: **gratuit**.',
        blocks: [
          block('Livre ou grátis?', 'Dizemos "entrada livre"; na França, isso só quer dizer que não precisa de convite.', [
            ['entrée **libre**', 'entrada livre'],
            ["c'est **gratuit**", 'é grátis'],
          ]),
          block('Livre ou livro?', 'Lembre: com "b", livre; com "v", livro.', [
            ['un jour **libre**', 'um dia livre'],
          ]),
        ],
      },
    }),
    s('facile', 'adjective', {
      definition: "qu'on fait sans effort",
      definitionPt: 'que se faz sem esforço',
      translationPt: 'fácil', english: 'easy', topics: ['descriptions'],
      antonym: ['difficile', 'difícil'],
      examples: [
        x("Nager dans le lac, c'est ____.", 'facile', 'Nadar no lago é fácil.'),
        x('Ces exercices sont trop ____.', 'faciles', 'Estes exercícios são fáceis demais.'),
        x("C'est une recette ____.", 'facile', 'É uma receita fácil.'),
      ],
      explanation: {
        lead: '**Facile** é "fácil". O "c" soa "s" e o "e" do fim é mudo.',
        blocks: [
          block('É fácil fazer: de', 'Antes do verbo, entra **"de"** ou **"à"**.', [
            ["c'est **facile à** faire", 'é fácil de fazer'],
          ]),
          block('Facilmente', 'É só somar "-ment".', [
            ['facile**ment**', 'facilmente'],
          ]),
        ],
      },
    }),
    s('difficile', 'adjective', {
      definition: "qui demande beaucoup d'effort",
      definitionPt: 'que pede muito esforço',
      translationPt: 'difícil', english: 'difficult', topics: ['descriptions'],
      antonym: ['facile', 'fácil'],
      examples: [
        x('Le chemin est ____ sous la pluie.', 'difficile', 'O caminho é difícil na chuva.'),
        x('Ce sont des mots ____.', 'difficiles', 'São palavras difíceis.'),
        x('Mon fils est ____, il ne mange rien.', 'difficile', 'Meu filho é difícil, ele não come nada.'),
      ],
      explanation: {
        lead: '**Difficile** é "difícil". Os dois "f" soam como um só.',
        blocks: [
          block('Difícil de dizer', 'Com **"à"** antes do verbo.', [
            ["c'est **difficile à** dire", 'é difícil de dizer'],
          ]),
          block('Pessoa difícil', 'Também fala de quem é exigente para comer.', [
            ['il est **difficile**', 'ele é exigente'],
          ]),
        ],
      },
    }),
    s('mauvais', 'adjective', {
      definition: "qui n'est pas de bonne qualité",
      definitionPt: 'que não é de boa qualidade',
      translationPt: 'ruim, mau', english: 'bad', topics: ['descriptions'],
      antonym: ['bon', 'bom'],
      examples: [
        x('La route est en ____ état.', 'mauvais', 'A estrada está em mau estado.'),
        x("C'est une très ____ idée.", 'mauvaise', 'É uma péssima ideia.'),
        x('Il a de ____ notes en maths.', 'mauvaises', 'Ele tem notas ruins em matemática.'),
      ],
      explanation: {
        lead: '**Mauvais** é "ruim" ou "errado". Soa "mô-vé", com o "s" mudo.',
        blocks: [
          block('Ruim', 'Vem antes do substantivo, como bon.', [
            ['un **mauvais** film', 'um filme ruim'],
            ['une **mauvaise** nouvelle', 'uma má notícia'],
          ]),
          block('Errado', 'Para número, rua ou resposta que não é a certa.', [
            ['le **mauvais** numéro', 'o número errado'],
          ]),
          block('O tempo está feio', 'Com "il fait", fala do clima.', [
            ['il fait **mauvais**', 'o tempo está feio'],
          ]),
        ],
      },
    }),
  ],
}
