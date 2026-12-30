import { phase69 } from '../../phases/69-salem.ts'
import { phrase } from '../../../helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Pendle (B2): the words of Salem, told here.

export const pendle: Stop = {
  from: phase69,
  arrival: 'Uma colina escura, vilas de pedra e um caminho por onde, em 1612, levaram os acusados de bruxaria. Hoje há bruxas nas placas de ônibus e chapéus pontudos na vitrine. O vocabulário de hoje é de julgamento, boato e superstição.',
  words: {
    'en:phr:knock-on-wood': explained(phrase('Touch wood', 'ˈtʌtʃ ˈwʊd', 'ˈtʌtʃ ˈwʊd', {
      cefr: 'B2', topics: ['communication'],
      definition: 'what you say so that your good luck will continue',
      definitionPt: 'o que se diz para a sorte continuar',
      translationPt: 'bater na madeira',
      example: { text: 'I’ve never been ill on a trip, touch ____.', answer: 'wood', wrong: ['stone', 'metal', 'glass'], pt: 'Nunca fiquei doente numa viagem, bate na madeira.' },
    }), 'Reino Unido: **touch wood**. EUA: **knock on wood**.'),
    'en:phr:a-skeleton-in-the-closet': explained(phrase('A skeleton in the cupboard', 'ə ˈskɛlɪtən ɪn ðə ˈkʌbɚd', 'ə ˈskelɪtən ɪn ðə ˈkʌbəd', {
      cefr: 'B2', topics: ['family'],
      definition: 'a secret that a family is ashamed of',
      definitionPt: 'um segredo de que a família tem vergonha',
      translationPt: 'um segredo guardado a sete chaves',
      example: { text: 'Every old family has a skeleton in the ____.', answer: 'cupboard', wrong: ['kitchen', 'garden', 'drawer'], pt: 'Toda família antiga tem um segredo guardado.' },
    }), 'Reino Unido: **a skeleton in the cupboard**. EUA: **a skeleton in the closet**.'),
  },
  sentences: {
    'accuse:v:1': { 0: ['In 1612, a young girl ____ her own family of witchcraft.', 'accused', 'Em 1612, uma menina acusou a própria família de bruxaria.'] },
    'confess:v:1': { 0: ['In Salem, people who ____ to witchcraft were not killed.', 'confessed', 'Em Salem, quem confessou bruxaria não foi morto.'] },
    'condemn:v:1': { 0: ['The court ____ ten people to death.', 'condemned', 'O tribunal condenou dez pessoas à morte.'] },
    'acquit:v:1': { 0: ['The jury ____ one woman, and she went home.', 'acquitted', 'O júri absolveu uma mulher, e ela foi para casa.'], 2: ['In another case, the king himself ____ the women.', 'acquitted', 'Em outro caso, o próprio rei absolveu as mulheres.'] },
    'execute:v:1': { 0: ['Ten people were ____ without real proof.', 'executed', 'Dez pessoas foram executadas sem provas de verdade.'] },
    'debunk:v:1': { 2: ['She’s ____ myths about Pendle on her channel.', 'debunking', 'Ela está desmentindo mitos sobre Pendle no canal dela.'] },
    'trial:n:1': { 0: ['The witch ____ lasted only two days.', 'trial', 'O julgamento das bruxas durou só dois dias.'] },
    'testimony:n:1': { 0: ['The judges believed the girl’s ____ about her family.', 'testimony', 'Os juízes acreditaram no depoimento da menina sobre a família.'] },
    'jury:n:1': { 0: ['The ____ listened to a child and believed her.', 'jury', 'O júri ouviu uma criança e acreditou nela.'] },
    'superstition:n:1': { 1: ['In 1612, ____ was stronger than reason.', 'superstition', 'Em 1612, a superstição era mais forte que a razão.'] },
    'tarot:n:1': { 0: ['A fortune teller read my ____ cards for twenty pounds.', 'tarot', 'Uma cartomante leu as minhas cartas de tarô por vinte libras.'] },
    'supernatural:adj:1': { 0: ['People in 1612 believed in ____ powers.', 'supernatural', 'As pessoas em 1612 acreditavam em poderes sobrenaturais.'] },
    'psychic:adj:1': { 2: ['____ readings cost fifty pounds an hour here.', 'Psychic', 'Aqui, uma consulta com vidente custa cinquenta libras a hora.'] },
    'falsely:adv:1': { 0: ['Whole families were ____ accused.', 'falsely', 'Famílias inteiras foram acusadas falsamente.'] },
    'rationally:adv:1': { 1: ['Nobody acted ____ in 1612.', 'rationally', 'Ninguém agiu racionalmente em 1612.'] },
  },
  phrases: {

  },
  talks: {
    'salem-night-walk-witch-trials': {
      with: 'Abigail, uma guia de capa preta',
      scene: ['It’s October, and a guide in a black cape takes your group through a village at the foot of Pendle Hill at night, to tell the true story of 1612.', 'É outubro, e uma guia de capa preta leva o seu grupo à noite por uma vila ao pé da colina de Pendle, para contar a história verdadeira de 1612.'],
      title: ['A night walk about the Pendle witches', 'Com uma guia de capa preta, à noite: as acusações de 1612, o julgamento, o cemitério antigo, uma casa que range e as lojas de tarô e poções'],
      0: ['Good evening. Tonight, no fake ghosts: only the true story. It started with a beggar, a pedlar and some pins.', 'Boa noite. Hoje, nada de fantasmas de mentira: só a história verdadeira. Tudo começou com uma mendiga, um vendedor e uns alfinetes.'],
      1: ['I read that in 1612, a young girl ____ her own family of witchcraft.', 'Li que, em 1612, uma menina acusou a própria família de bruxaria.'],
      2: ['Yes, she was about nine. And the villages were afraid.', 'Sim, ela tinha uns nove anos. E as vilas estavam com medo.'],
      4: ['In a few months, the prison in Lancaster was full.', 'Em poucos meses, a prisão de Lancaster estava cheia.'],
      5: ['How many? Whole families were ____ accused, right?', 'Quantos? Famílias inteiras foram acusadas falsamente, né?'],
      7: ['Like the girl? The judges believed the girl’s ____ about her family.', 'Como a menina? Os juízes acreditaram no depoimento da menina sobre a família.'],
      8: ['Exactly. They put her on a table so that everyone could see her. And who do you think was accused first?', 'Exatamente. Eles a puseram em cima de uma mesa para todos a verem. E quem você acha que foi acusado primeiro?'],
      10: ['Sadly, yes. The two oldest women were almost eighty.', 'Infelizmente, sim. As duas mais velhas tinham quase oitenta anos.'],
      11: ['It’s terrible. Ten people were ____ without real proof.', 'É terrível. Dez pessoas foram executadas sem provas de verdade.'],
      12: ['Here is the old churchyard. Watch your step.', 'Aqui está o velho cemitério da igreja. Olhe onde pisa.'],
      16: ['Now, an old farmhouse. They say a spirit still walks inside.', 'Agora, uma casa de fazenda antiga. Dizem que um espírito ainda anda lá dentro.'],
      20: ['Last stop: the shops. Today, the witches sell souvenirs.', 'Última parada: as lojas. Hoje as bruxas vendem lembrancinhas.'],
    },
    boss0: {
      scene: ['Goody Alice reads tarot cards in a small shop full of candles. She says her grandmother’s grandmother was one of the accused, and that the family really has the gift. She wants to debate it with you.', 'Goody Alice lê cartas de tarô numa lojinha cheia de velas. Ela diz que a avó da avó dela foi uma das acusadas e que a família tem mesmo o dom. Ela quer debater isso com você.'],
      0: ['Come in. I knew you were coming. The cards told me. And the bell on the door.', 'Entre. Eu sabia que você vinha. As cartas me contaram. E o sino da porta também.'],
      2: ['Of course you are. You’re a Taurus, right? Stubborn, and a bad speller.', 'Claro que não acredita. Você é de Touro, né? Teimoso, e escreve com erros.'],
      6: ['And my grandmother’s tea cured a man’s headache!', 'E o chá da minha avó curou a dor de cabeça de um homem!'],
      7: ['The tea is just a ____. It works because he believes in it.', 'O chá é só um placebo. Funciona porque ele acredita.'],
      11: ['This village is the answer. In 1612, ____ was stronger than reason, and ten people died.', 'Esta vila é a resposta. Em 1612, a superstição era mais forte que a razão, e dez pessoas morreram.'],
      12: ['I know. My family was on that hill. Those were cruel people.', 'Eu sei. A minha família estava naquela colina. Aquilo era gente cruel.'],
      14: ['Hmm. A fair judge at last. So you believe in nothing?', 'Hum. Um juiz justo, enfim. Então você não acredita em nada?'],
    },
    boss1: {
      scene: ['Goody Alice also sells a “real haunted house tour”. You paid sixty pounds for it last night, and it was a disaster. You go back to her shop.', 'Goody Alice também vende um “passeio de verdade pela casa mal-assombrada”. Você pagou sessenta libras por ele ontem à noite, e foi um desastre. Você volta à loja dela.'],
      0: ['Ah, the unbeliever! Did my ancestors visit you last night?', 'Ah, o descrente! Os meus antepassados visitaram você ontem à noite?'],
      4: ['My great-aunt liked dolls.', 'A minha tia-avó gostava de bonecas.'],
      8: ['That man is... a cousin. The spirits need help with the lights.', 'Aquele homem é... um primo. Os espíritos precisam de ajuda com as luzes.'],
      12: ['You are accusing a woman of my family? In this village?', 'Você está acusando uma mulher da minha família? Nesta vila?'],
      14: ['Ha! At least you have evidence. They had none. What do you want?', 'Ha! Pelo menos você tem provas. Eles não tinham nenhuma. O que você quer?'],
      16: ['No, no! Here: thirty pounds. And a free love potion.', 'Não, não! Tome: trinta libras. E uma poção do amor grátis.'],
      19: ['Fine. I won’t spill the beans. Every old family has a skeleton in the ____.', 'Está bem. Não vou contar. Toda família antiga tem um segredo guardado.', 'cupboard', ['broomstick', 'gallows', 'cauldron']],
    },
  },
}
