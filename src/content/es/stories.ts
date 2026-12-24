import type { Cefr } from '../types.ts'
import type { CityStory } from '../en/stories.ts'

// The characters of the Spanish trip, all different from the English ones.

export const CUSTOMS_OFFICERS: Record<Cefr, { name: string; about: string }> = {
  A1: { name: 'Agente Graciela, da aduana uruguaia', about: 'Antes de o motorhome embarcar no rio da Prata, ela confere a bagagem e todo o espanhol que você aprendeu no Brasil, no Paraguai e no Uruguai.' },
  A2: { name: 'Fiscal Wayra, da aduana do Peru', about: 'Na saída para o Equador, abre a mala e o caderno: quer ver por escrito todo o espanhol do trecho, da Argentina a Nazca.' },
  B1: { name: 'Capitão Evaristo, do porto de Veracruz', about: 'Ninguém sobe no navio para a Espanha sem a prova dele: todo o espanhol do trecho, do Equador ao México.' },
  B2: { name: 'Dona Leocádia, guardiã da porta de Toledo', about: 'Carimba o último visto da viagem. Antes, confere por escrito todo o espanhol da Espanha, de Tenerife a Toledo.' },
}

export const FINAL_BOSS = {
  icon: '🐴',
  name: 'Dom Quixote e Sancho Pança, de La Mancha',
  about: 'O cavaleiro e o escudeiro esperam ao lado dos moinhos. Dom Quixote jura que você é um gigante; para convencê-lo, só respondendo a tudo o que a viagem ensinou, do Brasil a Toledo.',
}

export const STORIES: Record<string, CityStory> = {
  'es:a1:01': {
    boss: { name: 'Seu Ramiro, da banca de jornal', icon: '🧔🏽', about: 'Uruguaio que mora no bairro há 40 anos, ele guarda o último mapa da América do Sul. Só entrega a quem contar, em espanhol, para onde vai.' },
    curiosity: {
      pt: 'Cerca de nove em cada dez palavras do espanhol têm uma parente no português. O desafio está nas que enganam: em espanhol, "exquisito" é delicioso, "vaso" é copo e "apellido" é sobrenome.',
      es: 'Unas nueve de cada diez palabras del español tienen una pariente en portugués. El reto está en las que engañan: "exquisito" en español es delicioso, "vaso" es "copo" y "apellido" es "sobrenome".',
    },
  },
  'es:a1:02': {
    boss: { name: 'Mestre Getúlio, do bugue', icon: '👨🏽‍🌾', about: 'Dirige na areia de olhos fechados e só leva para ver o pôr do sol quem conversa em espanhol com os turistas argentinos do banco de trás.' },
    curiosity: {
      pt: 'As ruas de Jericoacoara são de areia. Por volta de julho, o pôr do sol se alinha com o buraco da Pedra Furada, e muita gente caminha até lá para ver o sol dentro da pedra.',
      es: 'Las calles de Jericoacoara son de arena. Alrededor de julio, la puesta de sol se alinea con el agujero de la Pedra Furada, y mucha gente camina hasta allí para ver el sol dentro de la piedra.',
    },
  },
  'es:a1:03': {
    boss: { name: 'Mestra Lindalva, dos bonecos gigantes', icon: '👩🏾‍🎨', about: 'Faz bonecos de três metros no alto da ladeira. Este ano criou um que só fala espanhol, e você precisa responder a tudo o que ele pergunta.' },
    curiosity: {
      pt: 'No carnaval de Olinda desfilam bonecos gigantes. O mais famoso, o Homem da Meia-Noite, sai à rua à meia-noite desde os anos 1930. O centro histórico é Patrimônio Mundial da UNESCO desde 1982.',
      es: 'En el carnaval de Olinda desfilan muñecos gigantes. El más famoso, el Hombre de la Medianoche, sale a la calle a medianoche desde los años treinta. El centro histórico es Patrimonio Mundial de la UNESCO desde 1982.',
    },
  },
  'es:a1:04': {
    boss: { name: 'Doutora Iracema, do cerimonial', icon: '👩🏽‍💼', about: 'Recebe presidentes de vinte países que falam espanhol e não aceita gafe. Só carimba o seu convite se você souber perguntar, pedir e responder.' },
    curiosity: {
      pt: 'Brasília foi construída em menos de quatro anos e inaugurada em 21 de abril de 1960. Vista de cima, parece um avião. A catedral tem 16 colunas curvas, e a cidade é Patrimônio Mundial da UNESCO desde 1987.',
      es: 'Brasilia se construyó en menos de cuatro años y se inauguró el 21 de abril de 1960. Vista desde arriba, parece un avión. La catedral tiene 16 columnas curvas, y la ciudad es Patrimonio Mundial de la UNESCO desde 1987.',
    },
  },
  'es:a1:05': {
    boss: { name: 'Seu Quirino, do saveiro', icon: '👨🏿‍✈️', about: 'Espera a maré subir para soltar as cordas do barco. Leva um livro em espanhol no convés e só zarpa depois que você ler e contar a história.' },
    curiosity: {
      pt: 'Na maré alta, o mar entra em algumas ruas do centro histórico de Paraty e as deixa como espelhos. As pedras irregulares do calçamento são chamadas de "pé de moleque". Desde 2019, a cidade é Patrimônio Mundial da UNESCO.',
      es: 'Con la marea alta, el mar entra en algunas calles del centro histórico de Paraty y las deja como espejos. Las piedras irregulares del suelo se llaman "pé de moleque". Desde 2019, la ciudad es Patrimonio Mundial de la UNESCO.',
    },
  },
  'es:a1:06': {
    boss: { name: 'Dona Hildegard, da fábrica de chocolate', icon: '👩🏼‍🍳', about: 'Só abre o tacho de chocolate quente para quem descreve, em espanhol, tudo o que há na cozinha dela. Os turistas argentinos já aprenderam.' },
    curiosity: {
      pt: 'Gramado recebe um dos festivais de cinema mais conhecidos do Brasil, criado em 1973. O prêmio é o Kikito, um bonequinho sorridente.',
      es: 'Gramado recibe uno de los festivales de cine más conocidos de Brasil, creado en 1973. El premio es el Kikito, un muñequito sonriente.',
    },
  },
  'es:a1:07': {
    boss: { name: 'Don Epifanio, do posto da fronteira', icon: '👨🏽‍✈️', about: 'Carimba passaportes há trinta anos e cumprimenta em guarani antes de perguntar em espanhol. Quer saber de onde você vem, para onde vai e o que leva na mala.' },
    curiosity: {
      pt: 'O Paraguai tem duas línguas oficiais, o espanhol e o guarani, e muita gente mistura as duas na mesma frase. Essa mistura até ganhou nome: jopará.',
      es: 'Paraguay tiene dos lenguas oficiales, el español y el guaraní, y mucha gente mezcla las dos en la misma frase. Esa mezcla hasta tiene nombre: yopará.',
    },
  },
  'es:a1:08': {
    boss: { name: 'Profesora Ñeca, das ruínas de Trinidad', icon: '👩🏽‍🏫', about: 'Conta a história de cada pedra das missões como se tivesse estado lá. No fim da visita, faz perguntas, e ninguém sai sem responder.' },
    curiosity: {
      pt: 'As ruínas jesuíticas de Trinidad são Patrimônio Mundial da UNESCO desde 1993. Nas paredes da igreja há anjos esculpidos em pedra tocando instrumentos musicais.',
      es: 'Las ruinas jesuíticas de Trinidad son Patrimonio Mundial de la UNESCO desde 1993. En las paredes de la iglesia hay ángeles esculpidos en piedra que tocan instrumentos musicales.',
    },
  },
  'es:a1:09': {
    boss: { name: 'Don Wilmar, das termas', icon: '🧖🏼‍♂️', about: 'Passa o dia de molho na água quente e conhece todas as dores dos visitantes. Só empresta a toalha a quem explicar direitinho onde dói.' },
    curiosity: {
      pt: 'A água quente das termas de Salto vem do Aquífero Guarani, que fica embaixo de quatro países: Brasil, Argentina, Paraguai e Uruguai. Dois craques nasceram na cidade: Luis Suárez e Edinson Cavani.',
      es: 'El agua caliente de las termas de Salto viene del Acuífero Guaraní, que está debajo de cuatro países: Brasil, Argentina, Paraguay y Uruguay. Dos cracks nacieron en la ciudad: Luis Suárez y Edinson Cavani.',
    },
  },
  'es:a1:10': {
    boss: { name: 'Madame Ivonne, da butique', icon: '🕶️', about: 'Vende chapéus de sol a preço de carro e não aceita gaguejo. Se você souber escolher, perguntar o preço e pechinchar, ela faz desconto.' },
    curiosity: {
      pt: 'La Mano, a escultura dos cinco dedos que saem da areia, foi feita em 1982 pelo artista chileno Mario Irarrázabal. Há outra mão dele no deserto do Atacama.',
      es: 'La Mano, la escultura de los cinco dedos que salen de la arena, la hizo en 1982 el artista chileno Mario Irarrázabal. Hay otra mano suya en el desierto de Atacama.',
    },
  },
  'es:a1:11': {
    boss: { name: 'Rubén, do tambor de candombe', icon: '🪘', about: 'Marca o ritmo na esquina e puxa conversa com todo mundo: futebol, notícias, vizinhos. Só deixa você entrar no desfile se der opinião em espanhol.' },
    curiosity: {
      pt: 'A primeira Copa do Mundo foi em Montevidéu, em 1930, e o Uruguai ganhou. O carnaval da cidade é considerado o mais longo do mundo: dura cerca de quarenta dias.',
      es: 'El primer Mundial de fútbol fue en Montevideo, en 1930, y lo ganó Uruguay. El carnaval de la ciudad se considera el más largo del mundo: dura unos cuarenta días.',
    },
  },
  'es:a1:12': {
    boss: { name: 'Dona Amparo, do farol', icon: '👵🏼', about: 'Acende o farol toda tarde e guarda as cartas de quem partiu para a Argentina. Antes de deixar você embarcar, quer ouvir uma despedida bem-feita.' },
    curiosity: {
      pt: 'Colônia do Sacramento foi fundada pelos portugueses em 1680 e trocou de mãos várias vezes entre Portugal e Espanha. O bairro histórico é Patrimônio Mundial da UNESCO desde 1995.',
      es: 'Colonia del Sacramento fue fundada por los portugueses en 1680 y cambió de manos varias veces entre Portugal y España. El barrio histórico es Patrimonio Mundial de la UNESCO desde 1995.',
    },
  },
}
