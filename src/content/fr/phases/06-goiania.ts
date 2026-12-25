import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 6: Goiânia. The kitchen and the garden, the house, the market, and where things are (devant,
// derrière, dedans, dehors).

const s = frenchSense('A1')

export const phase06: Phase = {
  id: 'fr:a1:06',
  number: 6,
  cefr: 'A1',
  city: 'Goiânia',
  region: 'GO',
  arrival: 'Cheiro de milho verde na entrada da cidade. Em Goiânia você ajuda na cozinha, passeia nos parques e descobre onde fica cada coisa: na frente, atrás, dentro e fora.',
  senses: [
    s('connaître', 'verb', {
      definition: 'avoir déjà vu une personne ou un lieu',
      definitionPt: 'já ter visto uma pessoa ou um lugar',
      translationPt: 'conhecer', english: 'to know', topics: ['people'],
      antonym: ['ignorer', 'ignorar, não saber'],
      examples: [
        x('Je ____ un bon restaurant ici.', 'connais', 'Eu conheço um bom restaurante aqui.'),
        x('Vous ____ ma cousine ?', 'connaissez', 'O senhor conhece a minha prima?'),
        x("Ils se sont ____ à l'université.", 'connus', 'Eles se conheceram na universidade.', 'pc'),
      ],
      explanation: {
        lead: '**Connaître** é "conhecer" pessoas e lugares. Para "saber" algo, use savoir.',
        blocks: [
          block('Conhecer ou saber?', 'Depois de connaître vem um nome. Depois de savoir vem um fato ou um verbo.', [
            ['je **connais** Goiânia', 'eu conheço Goiânia'],
            ['je **sais** nager', 'eu sei nadar'],
          ]),
          block('O chapéu do "î"', 'Só aparece antes de "t".', [
            ['je conna**i**s', 'eu conheço'],
            ['il conna**î**t', 'ele conhece'],
          ]),
        ],
      },
    }),
    s('dormir', 'verb', {
      definition: 'fermer les yeux et se reposer la nuit',
      definitionPt: 'fechar os olhos e descansar à noite',
      translationPt: 'dormir', english: 'to sleep', topics: ['actions', 'home'],
      antonym: ['se réveiller', 'acordar'],
      examples: [
        x('Le bébé ____ dans le jardin.', 'dort', 'O bebê está dormindo no jardim.'),
        x('Je ____ mal quand il fait chaud.', 'dors', 'Eu durmo mal quando está calor.'),
        x('Vous avez bien ____ ?', 'dormi', 'Vocês dormiram bem?', 'pc'),
      ],
      explanation: {
        lead: '**Dormir** se escreve como em português. No singular, o "m" desaparece.',
        blocks: [
          block('Dor- ou dorm-', 'O "m" volta com nous, vous e ils.', [
            ['je **dors**', 'eu durmo'],
            ['nous **dormons**', 'nós dormimos'],
          ]),
          block('Pegar no sono', 'Para "adormecer", o verbo ganha um começo.', [
            ['je **dors**', 'eu estou dormindo'],
            ["je m'**endors**", 'eu pego no sono'],
          ]),
        ],
      },
    }),
    s('porter', 'verb', {
      definition: 'avoir un vêtement sur soi ; tenir un poids',
      definitionPt: 'ter uma roupa no corpo; segurar um peso',
      translationPt: 'usar, vestir; carregar', english: 'to wear; to carry', topics: ['clothes', 'actions'],
      examples: [
        x('Elle ____ un tablier jaune.', 'porte', 'Ela está usando um avental amarelo.'),
        x('Je peux ____ votre valise ?', 'porter', 'Posso carregar a sua mala?', 'inf'),
        x('Ils ____ des lunettes de soleil.', 'portent', 'Eles usam óculos de sol.'),
      ],
      explanation: {
        lead: '**Porter** é "carregar" e também "usar" uma roupa. Lembre de "portar".',
        blocks: [
          block('Usar uma peça', 'Roupa, óculos, barba, perfume: tudo é porter.', [
            ['je **porte** des lunettes', 'eu uso óculos'],
          ]),
          block('Vestir ou estar usando?', 'Mettre é o gesto de pôr; porter é estar com a peça.', [
            ['je **mets** un pull', 'eu ponho um suéter'],
            ['je **porte** un pull', 'eu estou de suéter'],
          ]),
        ],
      },
    }),
    s('garder', 'verb', {
      definition: 'ne pas jeter ni donner ; aussi, surveiller',
      definitionPt: 'não jogar fora nem dar; também, tomar conta',
      translationPt: 'guardar; cuidar de', english: 'to keep; to look after', topics: ['actions'],
      antonym: ['jeter', 'jogar fora'],
      examples: [
        x("Je ____ les graines pour l'an prochain.", 'garde', 'Eu guardo as sementes para o ano que vem.'),
        x('Ma mère ____ mes enfants le mardi.', 'garde', 'Minha mãe cuida dos meus filhos às terças.'),
        x('____ la monnaie !', 'Gardez', 'Fique com o troco!', 'i'),
      ],
      explanation: {
        lead: '**Garder** é "ficar com" algo e também "tomar conta" de alguém.',
        blocks: [
          block('Fique com o troco', 'A frase de quem dá gorjeta.', [
            ['**gardez** la monnaie', 'fique com o troco'],
          ]),
          block('Guardar no armário é ranger', 'Para arrumar uma coisa no lugar, o verbo muda.', [
            ['je **garde** la boîte', 'eu fico com a caixa'],
            ['je **range** la boîte', 'eu guardo a caixa (no lugar)'],
          ]),
        ],
      },
    }),
    s('sentir', 'verb', {
      definition: 'percevoir avec le nez ou avec le corps',
      definitionPt: 'perceber com o nariz ou com o corpo',
      translationPt: 'cheirar; sentir', english: 'to smell; to feel', topics: ['actions', 'feelings'],
      examples: [
        x('Ça ____ bon dans la cuisine !', 'sent', 'Está cheirando bem na cozinha!'),
        x('Tu ____ le vent sur ton visage ?', 'sens', 'Você sente o vento no rosto?'),
        x('Ces roses ne ____ rien.', 'sentent', 'Estas rosas não têm cheiro.'),
      ],
      explanation: {
        lead: '**Sentir** é "sentir" e, muitas vezes, "cheirar".',
        blocks: [
          block('Cheiro bom ou ruim', 'A palavra que vem depois não muda.', [
            ['ça **sent** bon', 'está cheirando bem'],
            ['ça **sent** mauvais', 'está cheirando mal'],
          ]),
          block('Como a pessoa está: se sentir', 'Para saúde e emoção, entra o "me".', [
            ['je me **sens** bien', 'eu me sinto bem', 'ʒə mə sɑ̃ bjɛ̃'],
          ]),
        ],
      },
    }),
    s('essayer', 'verb', {
      definition: 'faire une chose pour voir si elle marche ou plaît',
      definitionPt: 'fazer uma coisa para ver se funciona ou agrada',
      translationPt: 'tentar; experimentar', english: 'to try', topics: ['actions', 'clothes'],
      examples: [
        x('____ cette sauce, elle est douce.', 'Essaie', 'Experimente este molho, ele é suave.', 'i'),
        x('Je peux ____ ces chaussures ?', 'essayer', 'Posso experimentar estes sapatos?', 'inf'),
        x("On a ____ d'ouvrir la fenêtre.", 'essayé', 'A gente tentou abrir a janela.', 'pc'),
      ],
      explanation: {
        lead: '**Essayer** é "tentar" e "experimentar". Lembre de "ensaiar".',
        blocks: [
          block('Tentar fazer: de', 'Antes de outro verbo, use **"de"**.', [
            ["j'**essaie de** comprendre", 'eu tento entender'],
          ]),
          block('Na loja de roupa', 'A frase para o provador.', [
            ['je peux **essayer** ?', 'posso experimentar?'],
          ]),
        ],
      },
    }),
    s('préparer', 'verb', {
      definition: "faire tout ce qu'il faut avant un moment ou un repas",
      definitionPt: 'fazer tudo o que é preciso antes de um momento ou de uma refeição',
      translationPt: 'preparar', english: 'to prepare', topics: ['food', 'actions'],
      examples: [
        x('Je ____ une salade pour ce soir.', 'prépare', 'Eu preparo uma salada para hoje à noite.'),
        x('Ils ____ la fête du village.', 'préparent', 'Eles preparam a festa da vila.'),
        x('Tu as ____ ta valise ?', 'préparé', 'Você arrumou a mala?', 'pc'),
      ],
      explanation: {
        lead: '**Préparer** é "preparar": comida, festa, viagem ou prova.',
        blocks: [
          block('Arrumar a mala', '"Préparer" e "faire" servem para mala.', [
            ['je **prépare** ma valise', 'eu arrumo a mala'],
          ]),
          block('Se arrumar', 'Com "me", é a pessoa que se prepara.', [
            ['je me **prépare**', 'eu me arrumo'],
          ]),
        ],
      },
    }),
    s('servir', 'verb', {
      definition: 'donner à manger ou à boire ; aussi, être utile',
      definitionPt: 'dar de comer ou de beber; também, ser útil',
      translationPt: 'servir', english: 'to serve', topics: ['food', 'actions'],
      examples: [
        x('On ____ le déjeuner à partir de midi.', 'sert', 'O almoço é servido a partir do meio-dia.'),
        x('Je vous ____ un peu de riz ?', 'sers', 'Eu sirvo um pouco de arroz para o senhor?'),
        x('Ces bouteilles ____ de vases.', 'servent', 'Estas garrafas servem de vasos.'),
      ],
      explanation: {
        lead: '**Servir** se escreve como em português. No singular, perde o "v".',
        blocks: [
          block('Para que serve?', 'A pergunta para um objeto estranho.', [
            ['ça **sert** à quoi ?', 'para que serve isso?'],
          ]),
          block('Sirva-se', 'O convite à mesa, para uma pessoa ou várias.', [
            ['**servez**-vous !', 'sirva-se!; sirvam-se!'],
          ]),
        ],
      },
    }),
    s("s'asseoir", 'verb', {
      definition: 'poser son corps sur une chaise',
      definitionPt: 'pôr o corpo numa cadeira',
      translationPt: 'sentar-se', english: 'to sit down', topics: ['actions', 'home'],
      antonym: ['se lever', 'levantar-se'],
      examples: [
        x("Je m'____ près de la porte.", 'assieds', 'Eu me sento perto da porta.'),
        x("Il s'____ toujours au fond.", 'assied', 'Ele sempre se senta no fundo.'),
        x('____-vous, je vous en prie.', 'Asseyez', 'Sentem-se, por favor.', 'i'),
      ],
      explanation: {
        lead: '**S\'asseoir** é "sentar-se". O verbo é difícil: decore as frases prontas.',
        blocks: [
          block('Os dois convites', 'Um para amigos, outro para visitas.', [
            ['**assieds**-toi !', 'sente-se! (informal)'],
            ['**asseyez**-vous !', 'sente-se!; sentem-se!'],
          ]),
          block('Já sentado: assis', 'Para quem está na cadeira, use être assis.', [
            ['je suis **assis**', 'eu estou sentado'],
            ['elle est **assise**', 'ela está sentada'],
          ]),
        ],
      },
    }),
    s('rire', 'verb', {
      definition: 'montrer sa joie avec la bouche et la voix',
      definitionPt: 'mostrar a alegria com a boca e a voz',
      translationPt: 'rir', english: 'to laugh', topics: ['feelings'],
      antonym: ['pleurer', 'chorar'],
      examples: [
        x('Mon oncle ____ très fort.', 'rit', 'Meu tio ri muito alto.'),
        x('Pourquoi vous ____ ?', 'riez', 'Por que vocês estão rindo?'),
        x('Nous avons ____ toute la soirée.', 'ri', 'Nós rimos a noite inteira.', 'pc'),
      ],
      explanation: {
        lead: '**Rire** é "rir". Quase todas as formas soam só "ri".',
        blocks: [
          block('É brincadeira', 'A expressão tranquiliza quem levou a sério.', [
            ["c'est pour **rire**", 'é brincadeira'],
          ]),
          block('Rir e sorrir', 'O segundo ganha "sou-" na frente.', [
            ['**rire**', 'rir'],
            ['**sourire**', 'sorrir'],
          ]),
        ],
      },
    }),
    s('pleurer', 'verb', {
      definition: 'avoir des larmes dans les yeux',
      definitionPt: 'ter lágrimas nos olhos',
      translationPt: 'chorar', english: 'to cry', topics: ['feelings'],
      antonym: ['rire', 'rir'],
      examples: [
        x('Le bébé ____, il a faim.', 'pleure', 'O bebê está chorando, está com fome.'),
        x('Je ____ quand je coupe des oignons.', 'pleure', 'Eu choro quando corto cebola.'),
        x('Ils ont ____ à la gare.', 'pleuré', 'Eles choraram na estação.', 'pc'),
      ],
      explanation: {
        lead: '**Pleurer** é "chorar". Não confunda com **pleuvoir** (chover).',
        blocks: [
          block('Chora ou chove?', 'Os sons são quase iguais: no choro se ouve o "r".', [
            ['il **pleure**', 'ele está chorando'],
            ['il **pleut**', 'está chovendo'],
          ]),
        ],
      },
    }),
    s('lui', 'pronoun', {
      definition: "l'homme dont on parle, après « avec » ou « pour »",
      definitionPt: 'o homem de quem se fala, depois de "com" ou "para"',
      translationPt: 'ele; lhe', english: 'him', topics: ['people'],
      antonym: ['elle', 'ela'],
      examples: [
        x('Je danse avec ____ ce soir.', 'lui', 'Eu danço com ele hoje à noite.', 'p', { wrong: ['il', 'je', 'tu'] }),
        x('Ce cadeau est pour ____.', 'lui', 'Este presente é para ele.', 'p', { wrong: ['il', 'tu', 'je'] }),
        x('Je ____ téléphone chaque dimanche.', 'lui', 'Eu ligo para ele todo domingo.', 'p', { wrong: ['je', 'tu', 'moi'] }),
      ],
      explanation: {
        lead: '**Lui** é "ele" depois de outra palavra. Antes do verbo, é "para ele" ou "para ela".',
        blocks: [
          block('Depois de avec, pour e chez', 'Aqui, só vale para homem.', [
            ['avec **lui**', 'com ele'],
            ['avec **elle**', 'com ela'],
          ]),
          block('Antes do verbo: lhe', 'Aqui, vale para os dois.', [
            ['je **lui** parle', 'eu falo com ele; eu falo com ela'],
          ]),
        ],
      },
    }),
    s('eux', 'pronoun', {
      definition: 'les personnes dont on parle, après « avec » ou « pour »',
      definitionPt: 'as pessoas de quem se fala, depois de "com" ou "para"',
      translationPt: 'eles', english: 'them', topics: ['people'],
      antonym: ['elles', 'elas'],
      examples: [
        x('Mes voisins sont drôles, je sors avec ____.', 'eux', 'Meus vizinhos são engraçados, eu saio com eles.', 'p', { wrong: ['ils', 'je', 'il'] }),
        x('On mange chez ____ demain.', 'eux', 'A gente come na casa deles amanhã.', 'p', { wrong: ['ils', 'il', 'tu'] }),
        x('Ce gâteau est pour ____.', 'eux', 'Este bolo é para eles.', 'p', { wrong: ['ils', 'je', 'il'] }),
      ],
      explanation: {
        lead: '**Eux** é "eles" depois de outra palavra. **Ils** só aparece antes do verbo.',
        blocks: [
          block('Depois de avec, pour e chez', 'É o plural de lui.', [
            ['avec **lui**', 'com ele'],
            ['avec **eux**', 'com eles'],
          ]),
          block('O som', 'É um "ê" com a boca arredondada, sem mais nada. O "x" é mudo.', [
            ['chez **eux**', 'na casa deles'],
          ]),
        ],
      },
    }),
    s('aucun', 'adjective', {
      definition: 'pas un seul',
      definitionPt: 'nem um só',
      translationPt: 'nenhum', english: 'no, not any', topics: ['descriptions'],
      antonym: ['tous', 'todos'],
      examples: [
        x("Je n'ai ____ problème avec lui.", 'aucun', 'Eu não tenho nenhum problema com ele.', 'p', { wrong: ['aucune', 'tous', 'plusieurs'] }),
        x("Il n'y a ____ chaise dehors.", 'aucune', 'Não tem nenhuma cadeira lá fora.', 'p', { wrong: ['aucun', 'toutes', 'plusieurs'] }),
        x("____ magasin n'est ouvert.", 'Aucun', 'Nenhuma loja está aberta.', 'p', { wrong: ['Aucune', 'Tous', 'Plusieurs'] }),
      ],
      explanation: {
        lead: '**Aucun** é "nenhum" e **aucune** é "nenhuma". Pede o **"ne"** antes do verbo, sem o "pas".',
        blocks: [
          block('Ne + verbo + aucun', 'Nunca use com pas.', [
            ["je **n'**ai **aucun** ami ici", 'eu não tenho nenhum amigo aqui'],
          ]),
          block('Respostas curtas', 'Aqui o "ne" nem aparece.', [
            ['**aucune** idée', 'não faço ideia'],
            ['**aucun** problème', 'nenhum problema'],
          ]),
        ],
      },
    }),
    s('plusieurs', 'adjective', {
      definition: 'plus de deux, sans dire le nombre',
      definitionPt: 'mais de dois, sem dizer o número',
      translationPt: 'vários, várias', english: 'several', topics: ['descriptions'],
      antonym: ['aucun', 'nenhum'],
      examples: [
        x('Elle parle ____ langues.', 'plusieurs', 'Ela fala várias línguas.', 'p', { wrong: ['aucune', 'chaque', 'toute'] }),
        x('Il y a ____ parcs dans cette ville.', 'plusieurs', 'Tem vários parques nesta cidade.', 'p', { wrong: ['aucun', 'chaque', 'tout'] }),
        x("J'ai essayé ____ fois.", 'plusieurs', 'Eu tentei várias vezes.', 'pc', { wrong: ['aucune', 'chaque', 'toute'] }),
      ],
      explanation: {
        lead: '**Plusieurs** é "vários" e "várias". A mesma forma serve para os dois.',
        blocks: [
          block('Sempre plural, nunca muda', 'Não existe feminino.', [
            ['**plusieurs** amis', 'vários amigos'],
            ['**plusieurs** amies', 'várias amigas'],
          ]),
          block('Uma escada de quantidade', 'Do menos ao mais.', [
            ['**quelques** jours', 'alguns dias'],
            ['**plusieurs** jours', 'vários dias'],
            ['**beaucoup de** jours', 'muitos dias'],
          ]),
        ],
      },
    }),
    s('là', 'adverb', {
      definition: 'à cet endroit',
      definitionPt: 'nesse lugar',
      translationPt: 'aí, ali, lá', english: 'there', topics: ['places'],
      antonym: ['ici', 'aqui'],
      examples: [
        x('Ne reste pas ____, tu vas te mouiller.', 'là', 'Não fique aí, você vai se molhar.', 'i', { wrong: ['très', 'personne', 'où'] }),
        x('Votre table est ____, près du mur.', 'là', 'A mesa do senhor é ali, perto da parede.', 'p', { wrong: ['très', 'rien', 'personne'] }),
        x("Le directeur n'est pas ____.", 'là', 'O diretor não está.', 'p', { wrong: ['très', 'personne', 'rien'] }),
      ],
      explanation: {
        lead: '**Là** é "aí" ou "ali". Com acento, é lugar; sem acento, **la** é "a".',
        blocks: [
          block('Está ou não está?', 'Para dizer que alguém está presente, use être là.', [
            ['il est **là**', 'ele está aqui; ele está aí'],
            ["elle n'est pas **là**", 'ela não está'],
          ]),
          block('Mais longe: là-bas', 'Para o que se aponta ao longe.', [
            ['**là-bas**', 'lá longe'],
          ]),
        ],
      },
    }),
    s('dehors', 'adverb', {
      definition: "à l'extérieur",
      definitionPt: 'no exterior',
      translationPt: 'fora, lá fora', english: 'outside', topics: ['places', 'home'],
      antonym: ['dedans', 'dentro'],
      examples: [
        x('Les enfants jouent ____.', 'dehors', 'As crianças brincam lá fora.', 'p', { wrong: ['personne', 'très', 'rien'] }),
        x('Il fait froid ____, entrez.', 'dehors', 'Está frio lá fora, entrem.', 'i', { wrong: ['personne', 'très', 'où'] }),
        x('On dîne ____ ce soir ?', 'dehors', 'Vamos jantar fora hoje?', 'p', { wrong: ['personne', 'très', 'rien'] }),
      ],
      explanation: {
        lead: '**Dehors** é "fora". O "h" e o "s" são mudos: "de-ór".',
        blocks: [
          block('Lá fora, sem mais nada', 'A palavra já traz o "lá".', [
            ['il est **dehors**', 'ele está lá fora'],
          ]),
          block('Fora daqui!', 'Dito com raiva, é uma ordem.', [
            ['**dehors** !', 'fora!'],
          ]),
        ],
      },
    }),
    s('dedans', 'adverb', {
      definition: "à l'intérieur",
      definitionPt: 'no interior',
      translationPt: 'dentro', english: 'inside', topics: ['places'],
      antonym: ['dehors', 'fora'],
      examples: [
        x('Ouvre la boîte et regarde ____.', 'dedans', 'Abra a caixa e olhe dentro.', 'i', { wrong: ['personne', 'très', 'rien de'] }),
        x('Il pleut, restons ____.', 'dedans', 'Está chovendo, vamos ficar aqui dentro.', 'i', { wrong: ['personne', 'rien', 'très'] }),
        x("Le sac est vide, il n'y a rien ____.", 'dedans', 'A bolsa está vazia, não tem nada dentro.', 'p', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Dedans** é "dentro", sem dizer dentro de quê. **Dans** precisa da coisa depois.',
        blocks: [
          block('Dans ou dedans?', 'Repare onde a frase termina.', [
            ['**dans** la boîte', 'dentro da caixa'],
            ['il est **dedans**', 'ele está dentro'],
          ]),
          block('Dentro e fora', 'Começam do mesmo jeito.', [
            ['**dedans**', 'dentro'],
            ['**dehors**', 'fora'],
          ]),
        ],
      },
    }),
    s('tard', 'adverb', {
      definition: "après l'heure normale",
      definitionPt: 'depois da hora normal',
      translationPt: 'tarde', english: 'late', topics: ['time'],
      antonym: ['tôt', 'cedo'],
      examples: [
        x('Il est ____, je rentre.', 'tard', 'Está tarde, eu vou para casa.', 'p', { wrong: ['personne', 'rien', 'où'] }),
        x('Elle se couche très ____.', 'tard', 'Ela vai dormir muito tarde.', 'p', { wrong: ['personne', 'rien', 'où'] }),
        x('Mieux vaut ____ que jamais.', 'tard', 'Antes tarde do que nunca.', 'p', { wrong: ['personne', 'où', 'très'] }),
      ],
      explanation: {
        lead: '**Tard** é "tarde", mas só para "depois da hora". O "d" é mudo.',
        blocks: [
          block('A tarde do dia é outra palavra', 'Não confunda com o período depois do almoço.', [
            ['il est **tard**', 'está tarde'],
            ["l'**après-midi**", 'a tarde'],
          ]),
          block('Mais tarde', 'Serve também para se despedir.', [
            ['à plus **tard** !', 'até mais tarde!'],
          ]),
        ],
      },
    }),
    s('tôt', 'adverb', {
      definition: "avant l'heure normale",
      definitionPt: 'antes da hora normal',
      translationPt: 'cedo', english: 'early', topics: ['time'],
      antonym: ['tard', 'tarde'],
      examples: [
        x('Le marché ouvre très ____.', 'tôt', 'A feira abre muito cedo.', 'p', { wrong: ['personne', 'rien', 'où'] }),
        x('Je me lève ____ pour courir.', 'tôt', 'Eu acordo cedo para correr.', 'p', { wrong: ['personne', 'très', 'rien'] }),
        x('Vous arrivez trop ____ !', 'tôt', 'Vocês chegaram cedo demais!', 'p', { wrong: ['personne', 'rien', 'très'] }),
      ],
      explanation: {
        lead: '**Tôt** é "cedo". Os dois "t" enganam: só o primeiro se ouve, "tô".',
        blocks: [
          block('Cedo e tarde', 'Os opostos do relógio.', [
            ['**tôt** le matin', 'de manhã cedo'],
            ['**tard** le soir', 'tarde da noite'],
          ]),
          block('Mais cedo ou mais tarde', 'A expressão é igual ao português, só que com a ordem trocada.', [
            ['**tôt** ou tard', 'mais cedo ou mais tarde'],
          ]),
        ],
      },
    }),
    s('peu', 'adverb', {
      definition: 'en petite quantité',
      definitionPt: 'em pequena quantidade',
      translationPt: 'pouco', english: 'little, not much', topics: ['descriptions'],
      antonym: ['beaucoup', 'muito'],
      examples: [
        x('Il parle ____, mais il écoute.', 'peu', 'Ele fala pouco, mas escuta.', 'p', { wrong: ['personne', 'très', 'où'] }),
        x('Il y a ____ de monde au parc.', 'peu', 'Tem pouca gente no parque.', 'p', { wrong: ['très', 'personne', 'où'] }),
        x('Je voudrais un ____ de sel.', 'peu', 'Eu queria um pouco de sal.', 'p', { wrong: ['très', 'rien', 'où'] }),
      ],
      explanation: {
        lead: '**Peu** é "pouco". Com **"un"** na frente, vira "um pouco".',
        blocks: [
          block('Pouco ou um pouco?', 'A diferença é a do português.', [
            ['**peu** de temps', 'pouco tempo'],
            ['**un peu** de temps', 'um pouco de tempo'],
          ]),
          block('Devagarinho', 'Repita a palavra e ela vira "aos poucos".', [
            ['**peu** à **peu**', 'aos poucos'],
          ]),
        ],
      },
    }),
    s('devant', 'preposition', {
      definition: "du côté du visage ou de l'entrée",
      definitionPt: 'do lado do rosto ou da entrada',
      translationPt: 'na frente de', english: 'in front of', topics: ['places'],
      antonym: ['derrière', 'atrás de'],
      examples: [
        x('On se retrouve ____ le cinéma.', 'devant', 'A gente se encontra na frente do cinema.', 'p', { wrong: ['pendant', 'contre', 'très'] }),
        x('Il y a un arbre ____ ma fenêtre.', 'devant', 'Tem uma árvore na frente da minha janela.', 'p', { wrong: ['pendant', 'très', 'où'] }),
        x('Ne passe pas ____ la télé !', 'devant', 'Não passe na frente da televisão!', 'i', { wrong: ['depuis', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Devant** é "na frente de". O "de" já está incluído.',
        blocks: [
          block('Sem "de" depois', 'O lugar vem direto.', [
            ['**devant** la gare', 'na frente da estação'],
          ]),
          block('Em frente, do outro lado da rua', 'Aí a expressão é outra.', [
            ["**devant** l'hôtel", 'na frente do hotel'],
            ["**en face de** l'hôtel", 'em frente ao hotel (do outro lado)'],
          ]),
        ],
      },
    }),
    s('derrière', 'preposition', {
      definition: 'du côté du dos',
      definitionPt: 'do lado das costas',
      translationPt: 'atrás de', english: 'behind', topics: ['places'],
      antonym: ['devant', 'na frente de'],
      examples: [
        x('Le jardin est ____ la maison.', 'derrière', 'O jardim fica atrás da casa.', 'p', { wrong: ['pendant', 'très', 'où'] }),
        x('Le chat se cache ____ le rideau.', 'derrière', 'O gato se esconde atrás da cortina.', 'p', { wrong: ['pendant', 'très', 'depuis'] }),
        x('Qui est ____ la porte ?', 'derrière', 'Quem está atrás da porta?', 'p', { wrong: ['pendant', 'très', 'depuis'] }),
      ],
      explanation: {
        lead: '**Derrière** é "atrás de". Como devant, não leva "de" depois.',
        blocks: [
          block('Na frente e atrás', 'Aprenda o par.', [
            ['**devant** moi', 'na minha frente'],
            ['**derrière** moi', 'atrás de mim'],
          ]),
        ],
      },
    }),
    s('cuisine', 'noun', {
      definition: "pièce où on prépare les repas ; aussi, l'art de les faire",
      definitionPt: 'cômodo onde se preparam as refeições; também, a arte de fazê-las',
      translationPt: 'cozinha; culinária', english: 'kitchen; cooking', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('La ____ sent le maïs.', 'cuisine', 'A cozinha cheira a milho.'),
        x("J'adore la ____ de ma grand-mère.", 'cuisine', 'Eu adoro a comida da minha avó.'),
        x('Ils vendent des ____ modernes.', 'cuisines', 'Eles vendem cozinhas modernas.'),
      ],
      explanation: {
        lead: '**Cuisine** é o cômodo e também a comida de um lugar ou de uma pessoa.',
        blocks: [
          block('Cozinhar: faire la cuisine', 'O francês "faz a cozinha".', [
            ['je fais la **cuisine**', 'eu cozinho'],
          ]),
          block('O som "ui"', 'Faça bico de "u" e corra para o "i".', [
            ['la c**ui**sine', 'a cozinha'],
            ['la n**ui**t', 'a noite'],
          ]),
        ],
      },
    }),
    s('jardin', 'noun', {
      definition: "terrain avec des plantes, près d'une maison",
      definitionPt: 'terreno com plantas, perto de uma casa',
      translationPt: 'jardim', english: 'garden', gender: 'm', topics: ['home', 'nature'],
      examples: [
        x('Mon père travaille dans le ____.', 'jardin', 'Meu pai trabalha no jardim.'),
        x('Ce ____ a mille roses.', 'jardin', 'Este jardim tem mil rosas.'),
        x('Les ____ publics ferment à vingt heures.', 'jardins', 'Os jardins públicos fecham às oito da noite.'),
      ],
      explanation: {
        lead: '**Jardin** é "jardim" e também "quintal". O "-in" soa pelo nariz.',
        blocks: [
          block('Horta e quintal', 'O francês usa a mesma palavra para onde se planta comida.', [
            ['un **jardin** potager', 'uma horta'],
          ]),
          block('Jardim de infância', 'A França usa outro nome: "escola maternal".', [
            ["l'école **maternelle**", 'o jardim de infância'],
          ]),
        ],
      },
    }),
    s('arbre', 'noun', {
      definition: 'grande plante avec un tronc et des branches',
      definitionPt: 'planta grande com um tronco e galhos',
      translationPt: 'árvore', english: 'tree', gender: 'm', topics: ['nature'],
      examples: [
        x('Cet ____ donne des mangues.', 'arbre', 'Esta árvore dá mangas.'),
        x("Un oiseau chante dans l'____.", 'arbre', 'Um pássaro canta na árvore.'),
        x('Il y a cent ____ dans le parc.', 'arbres', 'Tem cem árvores no parque.'),
      ],
      explanation: {
        lead: 'Em francês, árvore é **masculino**: un arbre.',
        blocks: [
          block('Um, e não uma', 'O "l\'" esconde o gênero. Aprenda sempre com "un".', [
            ['**un** arbre', 'uma árvore'],
            ['**un** grand arbre', 'uma árvore grande'],
          ]),
          block('Árvore de Natal', 'Costuma ser um pinheiro, "sapin".', [
            ['un **sapin** de Noël', 'uma árvore de Natal'],
          ]),
        ],
      },
    }),
    s('fleur', 'noun', {
      definition: "partie colorée d'une plante, qui sent souvent bon",
      definitionPt: 'parte colorida de uma planta, que muitas vezes cheira bem',
      translationPt: 'flor', english: 'flower', gender: 'f', topics: ['nature'],
      examples: [
        x("Cette ____ s'ouvre la nuit.", 'fleur', 'Esta flor se abre à noite.'),
        x('Il offre des ____ à sa femme.', 'fleurs', 'Ele dá flores para a esposa.'),
        x('Une ____ pousse entre les pierres.', 'fleur', 'Uma flor cresce entre as pedras.'),
      ],
      explanation: {
        lead: '**Fleur** é "flor". O **"eu"** é aberto, como em heure e sœur.',
        blocks: [
          block('Um buquê', 'Você já conhece a palavra: "bouquet" é francês.', [
            ['un bouquet de **fleurs**', 'um buquê de flores'],
          ]),
          block('Couve-flor', 'O francês também põe a flor no legume.', [
            ['un chou-**fleur**', 'uma couve-flor'],
          ]),
        ],
      },
    }),
    s('fruit', 'noun', {
      definition: 'aliment sucré qui pousse sur une plante',
      definitionPt: 'alimento doce que nasce numa planta',
      translationPt: 'fruta', english: 'fruit', gender: 'm', topics: ['food'],
      examples: [
        x('Mange un ____ après le repas.', 'fruit', 'Coma uma fruta depois da refeição.', 'i'),
        x('Les ____ du marché sont mûrs.', 'fruits', 'As frutas da feira estão maduras.'),
        x('Un jus de ____ sans glace, merci.', 'fruits', 'Um suco de frutas sem gelo, obrigado.'),
      ],
      explanation: {
        lead: 'Em francês, fruta é **masculino**: un fruit. O "t" é mudo.',
        blocks: [
          block('Um, e não uma', 'Diga "um fruit".', [
            ['**un** fruit', 'uma fruta'],
          ]),
          block('Os nomes das frutas', 'Quase todos são femininos, como em português.', [
            ['une **pomme**', 'uma maçã'],
            ['une **banane**', 'uma banana'],
            ['un **ananas**', 'um abacaxi'],
          ]),
        ],
      },
    }),
    s('légume', 'noun', {
      definition: "plante qu'on mange, comme la carotte ou le chou",
      definitionPt: 'planta que se come, como a cenoura ou o repolho',
      translationPt: 'legume, verdura', english: 'vegetable', gender: 'm', topics: ['food'],
      examples: [
        x('La carotte est mon ____ préféré.', 'légume', 'A cenoura é o meu legume preferido.'),
        x('Une soupe de ____ pour ce soir.', 'légumes', 'Uma sopa de legumes para hoje à noite.'),
        x("Les enfants n'aiment pas les ____ verts.", 'légumes', 'As crianças não gostam de legumes verdes.'),
      ],
      explanation: {
        lead: '**Légume** vale para legumes e verduras. O francês não separa os dois.',
        blocks: [
          block('Folhas também', 'Alface e espinafre são légumes.', [
            ['les **légumes** verts', 'os legumes e as verduras'],
          ]),
          block('A salada é a alface', '"Une salade" pode ser o prato ou o pé de alface.', [
            ['une **salade**', 'uma salada; uma alface'],
          ]),
        ],
      },
    }),
    s('riz', 'noun', {
      definition: "petits grains blancs qu'on cuit à l'eau",
      definitionPt: 'pequenos grãos brancos que se cozinham na água',
      translationPt: 'arroz', english: 'rice', gender: 'm', topics: ['food'],
      examples: [
        x('Le ____ est cuit, à table !', 'riz', 'O arroz está pronto, para a mesa!'),
        x('Je voudrais du ____ avec le poulet.', 'riz', 'Eu queria arroz com o frango.'),
        x('Au Brésil, on mange du ____ tous les jours.', 'riz', 'No Brasil, a gente come arroz todos os dias.'),
      ],
      explanation: {
        lead: '**Riz** é "arroz". O "z" é mudo: soa igual a "il rit" (ele ri).',
        blocks: [
          block('Du riz', 'Como comida não contada, leva **"du"**.', [
            ['**du** riz et des haricots', 'arroz e feijão'],
          ]),
          block('Arroz-doce', 'É sobremesa de avó na França também.', [
            ['du **riz** au lait', 'arroz-doce'],
          ]),
        ],
      },
    }),
    s('sel', 'noun', {
      definition: "poudre blanche qu'on met dans les plats ; la mer en a aussi",
      definitionPt: 'pó branco que se põe nos pratos; o mar também tem',
      translationPt: 'sal', english: 'salt', gender: 'm', topics: ['food'],
      antonym: ['sucre', 'açúcar'],
      examples: [
        x('Il manque du ____ dans la soupe.', 'sel', 'Falta sal na sopa.'),
        x("Passe-moi le ____, s'il te plaît.", 'sel', 'Me passe o sal, por favor.', 'i'),
        x('Ces ____ viennent de Guérande.', 'sels', 'Estes sais vêm de Guérande.'),
      ],
      explanation: {
        lead: '**Sel** é "sal". O "l" se ouve bem: não vira "u" como em português.',
        blocks: [
          block('O "l" francês', 'A língua encosta atrás dos dentes, até no fim da palavra.', [
            ['le se**l**', 'o sal'],
            ['le cie**l**', 'o céu'],
          ]),
          block('Uma pitada', 'A medida das receitas.', [
            ['une pincée de **sel**', 'uma pitada de sal'],
          ]),
        ],
      },
    }),
    s('sucre', 'noun', {
      definition: 'poudre blanche qui rend le café doux',
      definitionPt: 'pó branco que deixa o café doce',
      translationPt: 'açúcar', english: 'sugar', gender: 'm', topics: ['food'],
      antonym: ['sel', 'sal'],
      examples: [
        x('Un café sans ____, merci.', 'sucre', 'Um café sem açúcar, obrigado.'),
        x('Il y a trop de ____ dans ce jus.', 'sucre', 'Tem açúcar demais neste suco.'),
        x('Tu veux un ou deux ____ ?', 'sucres', 'Você quer um ou dois torrões de açúcar?'),
      ],
      explanation: {
        lead: '**Sucre** é "açúcar". Não confunda com "suco", que é **jus**.',
        blocks: [
          block('Açúcar ou suco?', 'A palavra parecida engana.', [
            ['du **sucre**', 'açúcar'],
            ['un **jus**', 'um suco'],
          ]),
          block('Um açúcar, dois açúcares', 'Na França, o torrão é contado.', [
            ['deux **sucres**', 'dois torrões de açúcar'],
          ]),
        ],
      },
    }),
    s('lait', 'noun', {
      definition: 'boisson blanche qui vient de la vache',
      definitionPt: 'bebida branca que vem da vaca',
      translationPt: 'leite', english: 'milk', gender: 'm', topics: ['food'],
      examples: [
        x('Le bébé boit son ____.', 'lait', 'O bebê bebe o leite dele.'),
        x('Je mets du ____ dans mon thé.', 'lait', 'Eu ponho leite no meu chá.'),
        x('Ce fromage est au ____ de chèvre.', 'lait', 'Este queijo é de leite de cabra.'),
      ],
      explanation: {
        lead: '**Lait** é "leite". Só se ouve "lé": o "t" é mudo.',
        blocks: [
          block('Café com leite', 'Com **"au"**, que mostra o ingrediente.', [
            ['un café **au lait**', 'um café com leite'],
          ]),
          block('Doce de leite', 'O francês diz "geleia de leite".', [
            ['de la confiture de **lait**', 'doce de leite'],
          ]),
        ],
      },
    }),
    s('œuf', 'noun', {
      definition: 'aliment rond et blanc que donne la poule',
      definitionPt: 'alimento redondo e branco que a galinha dá',
      translationPt: 'ovo', english: 'egg', gender: 'm', topics: ['food'],
      examples: [
        x('Je mange un ____ au petit déjeuner.', 'œuf', 'Eu como um ovo no café da manhã.'),
        x('Il faut trois ____ pour le gâteau.', 'œufs', 'São necessários três ovos para o bolo.'),
        x("L'____ est tombé par terre.", 'œuf', 'O ovo caiu no chão.', 'pc'),
      ],
      explanation: {
        lead: '**Œuf** é "ovo". No plural, o "f" desaparece do som.',
        blocks: [
          block('Um "ef", dois "ê"', 'No singular o "f" se ouve. No plural, só fica a vogal.', [
            ['un œu**f**', 'um ovo'],
            ['des œu**fs**', 'ovos', 'dez‿ø'],
          ]),
          block('Como você quer o ovo?', 'Três jeitos do café da manhã.', [
            ['un **œuf** au plat', 'um ovo frito', 'œ̃n‿œf o pla'],
            ['un **œuf** dur', 'um ovo cozido', 'œ̃n‿œf dyʁ'],
            ['des **œufs** brouillés', 'ovos mexidos', 'dez‿ø bʁuje'],
          ]),
        ],
      },
    }),
    s('assiette', 'noun', {
      definition: 'objet rond et plat où on met son repas',
      definitionPt: 'objeto redondo e raso onde se põe a refeição',
      translationPt: 'prato', english: 'plate', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('Finis ton ____ !', 'assiette', 'Limpe o prato!', 'i'),
        x('Mets quatre ____ sur la table.', 'assiettes', 'Ponha quatro pratos na mesa.', 'i'),
        x('Cette ____ est à ma grand-mère.', 'assiette', 'Este prato é da minha avó.'),
      ],
      explanation: {
        lead: '**Assiette** é o prato de louça. A comida do cardápio é **plat**.',
        blocks: [
          block('Prato de louça ou prato de comida?', 'Em português, é a mesma palavra.', [
            ['une **assiette** blanche', 'um prato branco'],
            ['le **plat** du jour', 'o prato do dia'],
          ]),
          block('Prato fundo e prato raso', 'O francês diz "oco" e "chato".', [
            ['une **assiette** creuse', 'um prato fundo'],
          ]),
        ],
      },
    }),
    s('couteau', 'noun', {
      definition: 'objet qui coupe la viande et le pain',
      definitionPt: 'objeto que corta a carne e o pão',
      translationPt: 'faca', english: 'knife', gender: 'm', topics: ['home', 'food'],
      examples: [
        x('Ce ____ ne coupe pas.', 'couteau', 'Esta faca não corta.'),
        x('Attention, le ____ est pointu !', 'couteau', 'Cuidado, a faca é pontuda!'),
        x('Les ____ sont dans le tiroir.', 'couteaux', 'As facas estão na gaveta.'),
      ],
      explanation: {
        lead: '**Couteau** é "faca" e é masculino. Lembre de "cutelo".',
        blocks: [
          block('Os talheres', 'Cada um com o seu gênero.', [
            ['un **couteau**', 'uma faca'],
            ['une **fourchette**', 'um garfo'],
            ['une **cuillère**', 'uma colher'],
          ]),
          block('Plural com "x"', 'Como bateau: "-eau" vira "-eaux".', [
            ['des cout**eaux**', 'facas'],
          ]),
        ],
      },
    }),
    s('lit', 'noun', {
      definition: 'meuble où on dort',
      definitionPt: 'móvel onde se dorme',
      translationPt: 'cama', english: 'bed', gender: 'm', topics: ['home'],
      examples: [
        x('Mon ____ est trop petit.', 'lit', 'Minha cama é pequena demais.'),
        x("Il reste au ____ jusqu'à midi.", 'lit', 'Ele fica na cama até o meio-dia.'),
        x("Une chambre avec deux ____, s'il vous plaît.", 'lits', 'Um quarto com duas camas, por favor.'),
      ],
      explanation: {
        lead: '**Lit** é "cama". Lembre de "leito". Soa igual a "il lit" (ele lê): só "li".',
        blocks: [
          block('Ir para a cama', 'Com **"au"**, sem dizer "minha".', [
            ['je vais **au lit**', 'eu vou para a cama'],
          ]),
          block('Fazer a cama', 'Igual ao português.', [
            ['je fais mon **lit**', 'eu arrumo a minha cama'],
          ]),
        ],
      },
    }),
    s('fenêtre', 'noun', {
      definition: 'ouverture dans un mur, avec une vitre',
      definitionPt: 'abertura numa parede, com um vidro',
      translationPt: 'janela', english: 'window', gender: 'f', topics: ['home'],
      examples: [
        x('Ouvre la ____, il fait chaud.', 'fenêtre', 'Abra a janela, está calor.', 'i'),
        x('Ma ____ donne sur le parc.', 'fenêtre', 'Minha janela dá para o parque.'),
        x('Les ____ sont fermées la nuit.', 'fenêtres', 'As janelas ficam fechadas à noite.'),
      ],
      explanation: {
        lead: '**Fenêtre** é "janela". O chapéu do "ê" lembra o "s" de "defenestrar".',
        blocks: [
          block('Janela no trem ou no avião', 'Para pedir o assento, existe outra palavra.', [
            ['côté **fenêtre**', 'do lado da janela'],
            ['côté **couloir**', 'do lado do corredor'],
          ]),
        ],
      },
    }),
    s('salle', 'noun', {
      definition: 'grande pièce pour un usage précis',
      definitionPt: 'cômodo grande para um uso específico',
      translationPt: 'sala', english: 'room, hall', gender: 'f', topics: ['home', 'places'],
      examples: [
        x('La ____ à manger est au fond.', 'salle', 'A sala de jantar fica no fundo.'),
        x('Le concert est dans une petite ____.', 'salle', 'O show é numa sala pequena.'),
        x('Il y a deux ____ dans ce restaurant.', 'salles', 'Tem dois salões neste restaurante.'),
      ],
      explanation: {
        lead: '**Salle** quase nunca vem sozinha: a palavra seguinte diz para que ela serve.',
        blocks: [
          block('Os cômodos com "salle"', 'Banheiro, jantar e aula.', [
            ['la **salle** de bains', 'o banheiro (com chuveiro)'],
            ['la **salle** à manger', 'a sala de jantar'],
            ['la **salle** de classe', 'a sala de aula'],
          ]),
          block('Sala de estar: salon', 'A sala do sofá tem outro nome.', [
            ['le **salon**', 'a sala de estar'],
          ]),
        ],
      },
    }),
    s('pluie', 'noun', {
      definition: 'eau qui tombe des nuages',
      definitionPt: 'água que cai das nuvens',
      translationPt: 'chuva', english: 'rain', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ fait du bien au jardin.', 'pluie', 'A chuva faz bem ao jardim.'),
        x('On marche sous la ____.', 'pluie', 'A gente anda na chuva.'),
        x('En janvier, il y a de grosses ____.', 'pluies', 'Em janeiro, tem chuvas fortes.'),
      ],
      explanation: {
        lead: '**Pluie** é "chuva". O verbo é parecido: **il pleut** (está chovendo).',
        blocks: [
          block('A coisa e o verbo', 'Não troque um pelo outro.', [
            ['la **pluie**', 'a chuva'],
            ['il **pleut**', 'está chovendo'],
          ]),
          block('Na chuva: sous', 'O francês fica "debaixo" dela.', [
            ['**sous la pluie**', 'na chuva'],
          ]),
        ],
      },
    }),
    s('feu', 'noun', {
      definition: 'ce qui brûle, avec des flammes ; aussi, lumière rouge ou verte dans la rue',
      definitionPt: 'o que queima, com chamas; também, luz vermelha ou verde na rua',
      translationPt: 'fogo; semáforo', english: 'fire; traffic light', gender: 'm', topics: ['home', 'transport'],
      examples: [
        x('Le ____ réchauffe la maison.', 'feu', 'O fogo aquece a casa.'),
        x('Tourne à droite au ____.', 'feu', 'Vire à direita no semáforo.', 'i'),
        x('Attention, les ____ sont rouges !', 'feux', 'Atenção, os semáforos estão vermelhos!', 'p'),
      ],
      explanation: {
        lead: '**Feu** é "fogo" e também "semáforo". O plural leva "x" mudo.',
        blocks: [
          block('Fogo e semáforo', 'A segunda tradução aparece nas direções.', [
            ['le **feu** de bois', 'o fogo de lenha'],
            ['le **feu** rouge', 'o sinal vermelho'],
          ]),
          block('Fogos de artifício', 'No 14 de julho, todo mundo vai ver.', [
            ["un **feu** d'artifice", 'fogos de artifício'],
          ]),
        ],
      },
    }),
    s('cadeau', 'noun', {
      definition: "objet qu'on offre pour un anniversaire ou à Noël",
      definitionPt: 'objeto que se dá num aniversário ou no Natal',
      translationPt: 'presente', english: 'gift', gender: 'm', topics: ['feelings', 'people'],
      examples: [
        x("J'ai un ____ pour toi.", 'cadeau', 'Tenho um presente para você.'),
        x('Elle ouvre ses ____ à minuit.', 'cadeaux', 'Ela abre os presentes à meia-noite.'),
        x('Ce livre est un beau ____.', 'cadeau', 'Este livro é um belo presente.'),
      ],
      explanation: {
        lead: '**Cadeau** é "presente". Falso amigo: não tem nada a ver com "cadeado".',
        blocks: [
          block('Plural em "-eaux"', 'O som continua "ca-dô".', [
            ['un cad**eau**', 'um presente'],
            ['des cad**eaux**', 'presentes'],
          ]),
          block('É para presente', 'A frase para a loja embrulhar.', [
            ["c'est pour offrir : un paquet-**cadeau**, s'il vous plaît", 'é para presente: um embrulho, por favor'],
          ]),
        ],
      },
    }),
    s('marché', 'noun', {
      definition: 'endroit où on vend des fruits et des légumes',
      definitionPt: 'lugar onde se vendem frutas e legumes',
      translationPt: 'feira, mercado', english: 'market', gender: 'm', topics: ['places', 'food'],
      examples: [
        x('Le ____ est ouvert le samedi.', 'marché', 'A feira abre aos sábados.'),
        x('On achète des œufs au ____.', 'marché', 'A gente compra ovos na feira.'),
        x('Les ____ de nuit sont pleins de monde.', 'marchés', 'As feiras noturnas ficam cheias de gente.'),
      ],
      explanation: {
        lead: '**Marché** é a feira ou o mercado de rua. O mercado grande é **supermarché**.',
        blocks: [
          block('Ir à feira', 'Com **"au"**.', [
            ['je vais **au marché**', 'eu vou à feira'],
          ]),
          block('Barato: bon marché', 'Ao pé da letra, "bom mercado".', [
            ["c'est **bon marché**", 'é barato'],
          ]),
        ],
      },
    }),
    s('plein', 'adjective', {
      definition: "qui n'a plus de place",
      definitionPt: 'que não tem mais espaço',
      translationPt: 'cheio', english: 'full', topics: ['descriptions'],
      antonym: ['vide', 'vazio'],
      examples: [
        x('Le panier est ____ de tomates.', 'plein', 'A cesta está cheia de tomates.'),
        x('La salle est ____ ce soir.', 'pleine', 'A sala está cheia hoje à noite.'),
        x('Les verres sont ____.', 'pleins', 'Os copos estão cheios.'),
      ],
      explanation: {
        lead: '**Plein** é "cheio". Soa pelo nariz, como em pain. O feminino solta o "n".',
        blocks: [
          block('Cheio de: plein de', 'Na conversa, "plein de" também é "um monte de".', [
            ['**plein de** sable', 'cheio de areia'],
            ["j'ai **plein d'**amis", 'eu tenho um monte de amigos'],
          ]),
          block('Encher o tanque', 'No posto, peça "o cheio".', [
            ["le **plein**, s'il vous plaît", 'encha o tanque, por favor'],
          ]),
        ],
      },
    }),
    s('vide', 'adjective', {
      definition: "sans rien à l'intérieur",
      definitionPt: 'sem nada no interior',
      translationPt: 'vazio', english: 'empty', topics: ['descriptions'],
      antonym: ['plein', 'cheio'],
      examples: [
        x('Le frigo est ____.', 'vide', 'A geladeira está vazia.'),
        x('Ces bouteilles sont ____.', 'vides', 'Estas garrafas estão vazias.'),
        x('La rue est ____ à cette heure.', 'vide', 'A rua fica vazia a esta hora.'),
      ],
      explanation: {
        lead: '**Vide** é "vazio" e "vazia". Termina em "e", então não muda no feminino.',
        blocks: [
          block('Cheio e vazio', 'O par completo.', [
            ['un verre **plein**', 'um copo cheio'],
            ['un verre **vide**', 'um copo vazio'],
          ]),
          block('A feira de garagem', 'O francês "esvazia o sótão".', [
            ['un **vide**-grenier', 'uma feira de usados'],
          ]),
        ],
      },
    }),
    s('doux', 'adjective', {
      definition: 'agréable à toucher ; pas trop fort',
      definitionPt: 'agradável de tocar; não muito forte',
      translationPt: 'suave, macio, doce', english: 'soft, gentle, sweet', topics: ['descriptions'],
      antonym: ['dur', 'duro'],
      examples: [
        x('Cette couverture est très ____.', 'douce', 'Este cobertor é muito macio.'),
        x("Il parle d'une voix ____.", 'douce', 'Ele fala com uma voz suave.'),
        x("L'hiver est ____ à Goiânia.", 'doux', 'O inverno é ameno em Goiânia.'),
      ],
      explanation: {
        lead: '**Doux** é "suave" no toque, na voz e no clima. Para comida com açúcar, use **sucré**.',
        blocks: [
          block('Doce ou com açúcar?', 'Dizemos "café doce"; o francês diz "açucarado".', [
            ['une voix **douce**', 'uma voz doce'],
            ['un café **sucré**', 'um café doce'],
          ]),
          block('Doux e douce', 'O "x" é mudo. No feminino, ouve-se um "s".', [
            ['un vent **doux**', 'um vento suave'],
            ['la peau **douce**', 'a pele macia'],
          ]),
        ],
      },
    }),
    s('frais', 'adjective', {
      definition: "un peu froid ; aussi, qui vient d'être fait ou cueilli",
      definitionPt: 'um pouco frio; também, que acabou de ser feito ou colhido',
      translationPt: 'fresco', english: 'fresh, cool', topics: ['descriptions', 'food'],
      examples: [
        x('Du poisson ____, monsieur !', 'frais', 'Peixe fresco, senhor!'),
        x('Je voudrais une boisson ____.', 'fraîche', 'Eu queria uma bebida gelada.'),
        x('Ces herbes sont bien ____.', 'fraîches', 'Estas ervas estão bem frescas.'),
      ],
      explanation: {
        lead: '**Frais** é "fresco": comida nova ou temperatura agradável.',
        blocks: [
          block('Um feminino com "ch"', 'Frais soa "fré". Fraîche soa "fréx".', [
            ['du pain **frais**', 'pão fresco'],
            ["de l'eau **fraîche**", 'água fresca'],
          ]),
          block('Está fresquinho', 'O clima usa "il fait".', [
            ['il fait **frais** ce matin', 'está fresco hoje de manhã'],
          ]),
        ],
      },
    }),
    s('jaune', 'adjective', {
      definition: 'de la couleur du citron et du maïs',
      definitionPt: 'da cor do limão-siciliano e do milho',
      translationPt: 'amarelo', english: 'yellow', topics: ['descriptions'],
      examples: [
        x('Le minibus ____ arrive !', 'jaune', 'O micro-ônibus amarelo está chegando!'),
        x('Les bananes sont ____.', 'jaunes', 'As bananas são amarelas.'),
        x('Elle a peint la cuisine en ____.', 'jaune', 'Ela pintou a cozinha de amarelo.', 'pc'),
      ],
      explanation: {
        lead: '**Jaune** é "amarelo". Soa "jôn". Não muda no feminino.',
        blocks: [
          block('Pintar de: en', 'A cor vem com **"en"**.', [
            ['peindre **en jaune**', 'pintar de amarelo'],
          ]),
          block('A gema do ovo', 'O francês fala do "amarelo" e do "branco".', [
            ["le **jaune** d'œuf", 'a gema do ovo'],
            ["le **blanc** d'œuf", 'a clara do ovo'],
          ]),
        ],
      },
    }),
    s('gentil', 'adjective', {
      definition: 'bon avec les autres',
      definitionPt: 'bom com os outros',
      translationPt: 'gentil, bonzinho', english: 'kind, nice', topics: ['feelings', 'people'],
      antonym: ['méchant', 'malvado'],
      examples: [
        x('Vous êtes très ____, madame.', 'gentille', 'A senhora é muito gentil.'),
        x('Mon voisin est ____ avec les animaux.', 'gentil', 'Meu vizinho é bonzinho com os animais.'),
        x('Merci, vous êtes ____ !', 'gentils', 'Obrigado, vocês são gentis!'),
      ],
      explanation: {
        lead: '**Gentil** é "gentil" e "bonzinho". No masculino, o "l" é mudo: "jã-tí".',
        blocks: [
          block('O feminino aparece no som', 'Termina em **"-ille"**, como fille.', [
            ['il est **gentil**', 'ele é gentil'],
            ['elle est **gentille**', 'ela é gentil'],
          ]),
          block('Que gentileza!', 'A resposta para um favor ou um elogio.', [
            ["c'est **gentil** !", 'que gentileza!'],
          ]),
        ],
      },
    }),
    s('joli', 'adjective', {
      definition: 'agréable à voir, sans être extraordinaire',
      definitionPt: 'agradável de ver, sem ser extraordinário',
      translationPt: 'bonito, lindinho', english: 'pretty', topics: ['descriptions'],
      antonym: ['laid', 'feio'],
      examples: [
        x('Quelle ____ robe !', 'jolie', 'Que vestido bonito!'),
        x('Ce petit parc est très ____.', 'joli', 'Este parquinho é muito bonito.'),
        x('Elle a de ____ mains.', 'jolies', 'Ela tem mãos bonitas.'),
      ],
      explanation: {
        lead: '**Joli** é "bonito" de um jeito mais leve que beau. Vem antes do substantivo.',
        blocks: [
          block('Joli ou beau?', '**Joli** encanta; **beau** impressiona.', [
            ['une **jolie** maison', 'uma casinha bonita'],
            ['un **beau** paysage', 'uma bela paisagem'],
          ]),
          block('Masculino e feminino', 'O som é igual.', [
            ['un **joli** jardin', 'um jardim bonito'],
          ]),
        ],
      },
    }),
  ],
}
