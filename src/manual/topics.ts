import { skippedPerDay } from '../study/skipped.ts'
import { BOSS_FUEL, PERFECT_FIRST_TRY_FUEL } from '../game/bossBonus.ts'
import { DECK_VOUCHER_PRICE, FEATURE_VOUCHERS } from '../game/vouchers.ts'
import { BRONZE_REACH } from '../game/road.ts'
import { PASS_FROM } from '../game/score.ts'
import { BRONZE_FROM, SILVER_FROM } from '../game/testStats.ts'
import { BOSS_PASS_SHARE, BOSS_RETRY_HOURS, BOSS_TRIES_IN_A_ROW, CITY_BOSS_QUESTIONS, ROUND_ONE_QUESTIONS } from '../game/boss.ts'
import { CUSTOMS_QUESTIONS } from '../game/customs.ts'
import { FINAL_FUEL, FINAL_LOCK_HOURS, FINAL_PER_LEVEL, FINAL_ROUND2_FROM, FINAL_TRIES_PER_DAY } from '../game/finalBoss.ts'
import { CITY_KM, KM_SCALE } from '../game/km.ts'
import { PERFECT_BONUS_SHARE, PLACEMENT_BONUS } from '../game/placement.ts'
import { BOSS_GREEN_SHARE, BOSS_READY_SHARE, STUDY_AHEAD_LIMIT } from '../game/progress.ts'
import { fmt, SHELVES, SPARE_TIRE } from '../game/shop.ts'
import { HOTEL } from '../game/vacation.ts'
import { DICTATION_PACK_PRICE } from '../dictation/packs.ts'
import { RIVAL_FUEL } from '../workshop/rival.ts'
import { LEGS } from '../content/legs.ts'
import { INTRO } from '../content/intro.ts'
import { PENALTY, WRONG_ANSWER_CAP } from '../study/scoring.ts'
import { dailySplit, REVIEW_SHARE } from '../study/session.ts'
import { byLanguage, COURSE, GUESS_GAME, isEnglish } from '../language.ts'
import { isNewLook } from '../release.ts'
import { HAS_MAP } from '../content/illustratedMap.ts'
import { plain, type ManualEntry } from './search.ts'
import { inFrench } from './french.ts'
import { inItalian } from './italian.ts'
import { inSpanish } from './spanish.ts'

// The in-app manual (screen "📘 Manual"): groups of short topics, each a few bullets.
// It explains how the app works today: no history, no "this changed in version X".
// Bullets are plain strings, with **bold** marks, so the search can read them.

export type ManualTopic = {
  id: string
  title: string
  /** A paragraph before the bullets. */
  intro?: string
  bullets: string[]
  /**
   * Sub-topics shown as smaller folds after the bullets. Only for long topics whose bullets split
   * into clear subjects (each fold with at least a few lines), never for a short topic.
   */
  sections?: ManualSection[]
  /** A paragraph after the bullets. */
  outro?: string
  /** A small table after the bullets. */
  table?: { head: string[]; rows: string[][] }
  /** A ready-made piece of the screen shown before the bullets. */
  widget?: 'legs' | 'trafficLight'
}

export type ManualSection = { title: string; bullets: string[] }

export type ManualGroup = { id: string; title: string; topics: ManualTopic[] }

const pct = (share: number) => `${Math.round(share * 100)}%`
const pass = pct(BOSS_PASS_SHARE)
const ready = pct(BOSS_READY_SHARE)
const green = pct(BOSS_GREEN_SHARE)

/** What came with the new look (release.ts) is only explained to who already sees it. */
const newLook = isNewLook()

const ENGLISH_MANUAL: ManualGroup[] = [
  {
    id: 'viagem',
    title: '🗺️ A viagem',
    topics: [
      {
        id: 'rota',
        title: '🗺️ A rota: do A1 ao B2',
        intro: 'São 80 cidades, com 50 palavras cada uma, em quatro trechos, um para cada nível do Quadro Europeu (CEFR). Cada trecho termina na 🛂 Aduana, a prova do trecho todo.',
        widget: 'legs',
        bullets: [],
        outro: 'Cada trecho abre e fecha ao tocar no título (a setinha ▾ mostra isso), e o trecho atual já começa aberto. Cada cidade tem a bandeira do país e um ícone próprio, que aparece no lugar do cadeado quando você chega nela.',
      },
      ...(newLook && isEnglish ? [{
        id: 'roteiros',
        title: '🧭 Dois roteiros: Américas e Mundo britânico',
        bullets: [
          'O inglês tem duas viagens de 80 cidades: 🗽 **Américas**, até Nova York, e 🎡 **Mundo britânico**, até Londres. Você escolhe no cadastro e troca quando quiser em Ajustes → **🧭 Roteiro da viagem**.',
          '**O progresso é um só:** palavras, revisões, km, ⛽, sequência, Diário, lojinha e Autoescola valem nas duas. O que abriu numa fica aberto na outra.',
          '**De cada roteiro:** a cidade atual, os chefões, as Aduanas, os cartões-postais, as recompensas, o álbum e o Chefão Final. Trocar não apaga nada: cada um continua de onde parou.',
          'Na Sessão do dia, as revisões vêm dos dois; as palavras novas, só do roteiro aberto.',
          'No Mundo britânico, os textos usam a grafia de lá (colour, theatre) e palavras de lá (*lift* no lugar de *elevator*). Ao digitar, as duas grafias valem nos dois roteiros. Cada roteiro guarda o seu sotaque.',
          '**🛂 Visto:** terminou um trecho num roteiro? No outro, o visto abre as cidades dele e leva o motorhome para o trecho seguinte. O visto não dá 🏆, km nem ⛽: os chefões ficam esperando e ainda valem tudo isso.',
        ],
      }] : []),
      ...(newLook && HAS_MAP ? [{
        id: 'mapa-ilustrado',
        title: '🗺️ Mapa ilustrado',
        bullets: [
          'O botão 🗺️ Mapa abre o desenho da viagem. No topo, **🗺️ Mapa** mostra o desenho e **📋 Roteiro**, a lista das cidades com as palavras, os chefões e as recompensas.',
          'No panorama, toque num trecho para entrar no mapa dele. **‹ anterior** e **próximo ›** passam de um mapa para o outro, e **🔍 Geral** volta ao panorama.',
          'O motorhome mostra onde você está. Toque numa cidade para ver o cartão-postal, a curiosidade e o chefão.',
          '**As cores acompanham a viagem:** a cidade ganha cor quando você chega nela, e o chefão, quando é vencido. As próximas aparecem em cinza, e as distantes ficam com 🔒.',
          'Os botões 📍 Cidades e 📌 Alfinetes escondem ou mostram os desenhos. Para aproximar, use dois dedos (no computador, Ctrl + a roda do mouse).',
          'As imagens ficam guardadas no celular depois da primeira vez que aparecem. Sem internet, as que você ainda não viu podem não aparecer.',
        ],
      }] : []),
      {
        id: 'nivel',
        title: '🌱 Seu nível e a prova de nivelamento',
        bullets: [
          'O selo 🎓 no topo do Início mostra o seu trecho: Autoescola, A1, A2, B1 ou B2.',
          '**Do zero ou pré-iniciante:** começa na Autoescola. O mapa abre com a CNH.',
          '**Iniciante:** vai direto para o mapa.',
          '**Intermediário ou avançado:** as cidades do Brasil (A1) já começam abertas, e você pode fazer a prova de nivelamento quando quiser.',
          'A prova vem em degraus: a do A1 (50 perguntas; passando, o Brasil fica liberado e o A2 abre) e depois a do A2 (passando, o B1 abre).',
          `Passar dá os km do trecho pulado, que também viram ⛽ (${fmt(PLACEMENT_BONUS.A1)} no A1 e ${fmt(PLACEMENT_BONUS.A2)} no A2). Acertando tudo, mais ${pct(PERFECT_BONUS_SHARE)} em ⛽.`,
          'Cada degrau tem 5 tentativas: a 2ª na hora, depois esperas de 24 horas, 1 semana e 1 mês.',
          'Vale só a palavra exata do card: faça antes alguns exercícios das cidades para pegar o jeito.',
          '**Cidades liberadas:** passar abre todas as cidades do trecho e vence a 🛂 Aduana dele com a sua nota. O 🏆 e o cartão-postal de cada cidade você ganha vencendo o chefão, quando quiser e em qualquer ordem. O ⛽ delas já vem na prova.',
          '**Palavras da prova:** as que você acertou contam como Super Fácil e ficam 🟢 por semanas. As que errou vão para o 🔴 e voltam primeiro, 3 por dia.',
          `**Palavras puladas:** as outras do trecho entram em 🟡 e aparecem aos poucos, em até um terço das revisões do dia (${skippedPerDay(dailySplit(15).reviews)} na meta de 15), sem pausar as novas. Digitou de memória na primeira vez, vale Super Fácil. Fazer duas provas seguidas não aumenta esse limite. Quer adiantar? Treine em 🏙️ Visitar a cidade ou nas 🔁 Revisões.`,
        ],
      },
      {
        id: 'chefoes',
        title: '⚔️ Chefões das cidades',
        bullets: [
          'Cada cidade tem um chefão, um personagem local: o feirante do pastel em São Paulo, o Boto-cor-de-rosa em Manaus, o dançarino de tango em Buenos Aires…',
          `Ele abre quando você já viu **todas** as palavras da cidade pelo menos uma vez, ${ready} delas estão 🟡 ou 🟢 e pelo menos ${green} estão 🟢. Assim você chega à prova depois de algumas revisões, e não só da primeira rodada.`,
          'Abaixo do semáforo da cidade, uma linha mostra as três metas, por exemplo: ver as 50 palavras, 40 amarelas ou verdes e 15 verdes. Na tela do chefão aparece também o que ainda falta. Depois de aberto, o chefão não fecha mais, mesmo se alguma palavra voltar para o 🔴.',
          `São ${CITY_BOSS_QUESTIONS} perguntas escritas, sem tradução e sem dica. Acertando ${pass}, você vence.`,
          `Do B1 em diante, a prova tem **2 rounds** seguidos, e cada um vale metade da nota. No Round 1, ${ROUND_ONE_QUESTIONS} perguntas escritas; no Round 2, uma **conversa** com o personagem. Não há mínimo por round: um compensa o outro. No fim, **▶️ Ouvir tudo** toca a cena toda, com pausa e **⏹️ Parar**.`,
          'O Round 1 prefere palavras que não estão na conversa e que ainda não caíram para você. A conversa também muda a cada tentativa, até passar por todas.',
          'Na conversa, parte das falas é de escolher e parte é de digitar a palavra que falta. No B2, as conversas pedem opinião e argumento: reclamar de uma conta, negociar um aluguel, debater.',
          `**Vencendo:** cartão-postal, a sua recompensa (se definiu), +${BOSS_FUEL.city} ⛽ e o motorhome segue para a próxima cidade. Gabarito na 1ª tentativa: mais ${PERFECT_FIRST_TRY_FUEL} ⛽.`,
          `**Estudar à frente:** você não precisa esperar o chefão para ter palavras novas. Quando a cidade tem todas as palavras vistas e ${ready} delas 🟡 ou 🟢, a próxima já abre para estudo (📖 no mapa). Dá para estudar até ${STUDY_AHEAD_LIMIT} cidades à frente do motorhome, sempre dentro do trecho atual: as cidades do próximo trecho só abrem depois da 🛂 Aduana. Os chefões seguem em ordem: o de uma cidade só abre depois que você passa pelo da anterior.`,
          `**Sem o 🏆 a viagem também anda:** com 🥈 (${SILVER_FROM}% a ${PASS_FROM - 1}%) o próximo chefão abre, e assim até a Aduana do trecho. Com 🥉 (${BRONZE_FROM}% a ${SILVER_FROM - 1}%) você avança no máximo ${BRONZE_REACH} cidades, e dois bronzes seguidos param a viagem até o primeiro virar prata. Abaixo de ${BRONZE_FROM}% o motorhome espera.`,
          '**Cidade pendente:** fica com contorno amarelo no Roteiro, com a sua melhor nota e o botão para refazer o chefão. O cartão-postal, o ⛽ e a recompensa só vêm com o 🏆; as peças do painel abrem ao passar.',
          `**Sem o 🏆:** tente de novo na hora, com perguntas novas. Depois de ${BOSS_TRIES_IN_A_ROW} tentativas seguidas abaixo de ${pass}, espere ${BOSS_RETRY_HOURS} horas. Com 🥈 ou 🥉, a viagem continua durante a espera.`,
          'A última cidade de cada trecho tem um chefão igual ao das outras. Com 🏆 ou 🥈, abre a 🛂 Aduana do trecho.',
          'Toque no ⓘ ao lado de uma cidade aberta para ler uma curiosidade sobre o lugar.',
        ],
      },
      {
        id: 'aduana',
        title: '🛂 Aduana: a prova do trecho',
        bullets: [
          'Depois da última cidade de cada trecho vem a **Aduana**: uma caixa própria no mapa, com 🔒 até você passar pelo chefão dessa cidade.',
          `São ${CUSTOMS_QUESTIONS} perguntas escritas, sorteadas entre as palavras de todas as cidades do trecho que você já estudou. Sem tradução e sem dica; passa com ${Math.round(BOSS_PASS_SHARE * 100)}%.`,
          `As tentativas e a espera são as mesmas do chefão: revanche na hora e, depois de ${BOSS_TRIES_IN_A_ROW} tentativas seguidas sem o 🏆, ${BOSS_RETRY_HOURS} horas.`,
          `**Passando:** +${BOSS_FUEL.customs} ⛽, um upgrade no motorhome e a estrada para o próximo trecho.`,
          `**O próximo trecho pede 🏆 em todas as cidades.** Com 🏆 também na Aduana, ele abre inteiro. Com 🥈 na Aduana (${SILVER_FROM}% ou mais), abre só até a metade, e uma parada 🚧 no Roteiro mostra o que falta.`,
          'A Aduana não é uma cidade: a contagem de cidades do trecho continua, por exemplo, 🏆 12 de 12.',
        ],
      },
      {
        id: 'chefao-final',
        title: '🏆 Chefão Final: a viagem inteira',
        bullets: [
          'Depois da 🛂 Aduana do B2 vem o **Chefão Final**, nos Estados Unidos: o Tio Sam confere todo o inglês da viagem. Ele tem uma caixa própria no mapa, abaixo dos 4 trechos.',
          `São **2 rounds** de ${FINAL_PER_LEVEL * 2} perguntas escritas, sem tradução e sem dica: o Round 1 tem ${FINAL_PER_LEVEL} palavras do A1 e ${FINAL_PER_LEVEL} do A2, misturadas; o Round 2, ${FINAL_PER_LEVEL} do B1 e ${FINAL_PER_LEVEL} do B2.`,
          'Cada round abre com as mesmas metas do chefão, contando todas as palavras dos dois níveis: todas vistas, 80% amarelas ou verdes e 30% verdes. Depois de aberto, não fecha mais.',
          `O Round 2 abre quando você faz ${FINAL_ROUND2_FROM}% ou mais no Round 1.`,
          `Cada round ganha a sua medalha: 🥉 de ${BRONZE_FROM}% a ${SILVER_FROM - 1}%, 🥈 de ${SILVER_FROM}% a 69%, 🥇 de 70% para cima. O **🏆** vem com 70% nos dois rounds: +${fmt(FINAL_FUEL)} ⛽ e a 🗝️ Chave das Américas no Mural.`,
          'No Roteiro, a nota só aparece quando os dois rounds estiverem terminados. Um round pausado aparece como ⏸️, com o botão para continuar.',
          `São ${FINAL_TRIES_PER_DAY} tentativas por round por dia. Com a 🥈 no round, as tentativas ficam livres para buscar o ouro.`,
          `Na metade (50 respostas), o app pergunta se você quer pausar. A tentativa pausada pode ser continuada em até ${FINAL_LOCK_HOURS} horas do começo; depois disso conta como deixada no meio.`,
          `Nas ${FINAL_LOCK_HOURS} horas depois da primeira tentativa de um round, as novas só trazem palavras que ainda não caíram. Assim cada palavra errada volta para a revisão uma vez só.`,
        ],
      },
      {
        id: 'provas',
        title: '📋 Regras das provas',
        bullets: [
          'Valem para chefões, mini chefões, prova da CNH e nivelamento.',
          'Resposta de uma palavra precisa ser exata. Valem também as contrações por extenso (I am), a grafia britânica (colour) e as alternativas do card.',
          'Os acertos ficam escondidos. No fim aparecem o total, o percentual e o resultado.',
          'Nenhuma prova repete pergunta na mesma rodada.',
          'As perguntas usam o card do seu jeito, com o significado e as frases que você mudou na 🖌️ Funilaria. O nivelamento usa o card original do app.',
          'Nos chefões, na CNH, no nivelamento e nos pacotes, **sair da tela da prova** (botão voltar, barra de baixo, recarregar ou fechar o app) conta como tentativa perdida. O app pergunta antes de sair. Olhar outro app rapidinho e voltar não conta.',
          'Nos chefões das trilhas da Autoescola (menos a CNH) não há limite de tentativas: sair no meio só faz recomeçar do zero.',
          'Toda palavra errada num chefão volta para o 🔴, mesmo se você vencer, e conta nas palavras mais difíceis e nas regras da Oficina. Erro de forma (-s, -ed…) não manda a palavra para a Oficina.',
          'No fim aparece **🔍 Onde você mais errou**, com os erros separados por tipo e atalhos para treinar na 📝 Gramática ou na 🔧 Oficina.',
          'A nota de toda prova é arredondada: 69,6% vira 70% e passa; 69,4% vira 69%. Se der meio ponto exato, ele aparece (69,5%) e ainda não passa.',
          'Medalhas: 🏆 nos chefões do mapa. Nas outras provas, 🥇 de 70% para cima, 🥈 de 50% a 69%, 🥉 de 30% a 49% e, abaixo disso, só a nota. As cidades usam a mesma escala enquanto o 🏆 não vem.',
        ],
      },
      {
        id: 'revisitar',
        title: '🏙️ Revisitar a cidade',
        bullets: [
          'Depois de vencer o chefão, a cidade ganha o botão **🗺️ Revisitar a cidade**.',
          '**Treinar as palavras da cidade:** até 20 das que você já estudou, primeiro as mais perto de serem esquecidas. Vale como revisão normal.',
          '**Refazer a prova:** para melhorar a nota. A melhor nota aparece no mapa, ao lado do 🏆.',
          'As refeitas não dão prêmio nem têm espera, e aparecem separadas no Dashboard.',
          'No fim da refeita, o app compara a nota com o seu recorde nessa prova: 🎊 novo recorde, 🎯 empate ou 💪 abaixo (o recorde continua valendo).',
        ],
      },
      {
        id: 'recompensas',
        title: '🎁 Recompensas',
        bullets: [
          'Ao chegar numa cidade, defina no mapa uma recompensa de verdade para quando vencer o chefão: um açaí, um filme, um passeio.',
          'Ter um prêmio concreto à frente ajuda muito nos dias de preguiça.',
          'Vencendo, a recompensa é liberada e vai para o Mural de conquistas, no fim do mapa.',
        ],
      },
      ...(newLook ? [{
        id: 'postais-e-selos',
        title: isEnglish ? '📮 Postais, selos e álbum' : '📮 Postais e selos',
        bullets: [
          'Ficam no fim do 📋 Roteiro. Toque numa imagem para ampliar, passar para a próxima e compartilhar.',
          '**📮 Cartão-postal:** um por chefão vencido, com a cidade e o chefão.',
          '**✉️ Selo:** um por mini chefão de pacote vencido na lojinha, com a data no carimbo.',
          ...(isEnglish ? ['**📸 Álbum da viagem:** 9 fotos da sua equipe em lugares famosos da rota, 8 ao vencer o chefão da cidade e a última no Chefão Final. Cada roteiro tem o seu álbum.'] : []),
        ],
      }] : []),
      {
        id: 'mural',
        title: '🏆 Mural de conquistas',
        bullets: [
          'Fica no fim do 📋 Roteiro e guarda, por mês, a CNH, as suas recompensas, as vitórias sobre o Zé Ferrugem, a chave do Chefão Final e as conquistas das trilhas.',
          'Cada trilha da Autoescola dá uma conquista quando você vence **todos os chefões** dela: Pena de ouro (Gramática), Carta mestra (Palavras-coringa), Bússola de ouro (Direções) e Gramofone de ouro (Ditado).',
          'Nos Números (Selo dos números) e na IPA (Ouvido afiado), ela vem com o **Desafio Final**.',
          `A Lupa de ouro pede 🥇 em todos os baralhos do ${GUESS_GAME} da Autoescola. Os da lojinha não contam.`,
          'Conquista ganha não se perde, mesmo quando a trilha recebe desafios novos. Todas têm 📤 para compartilhar.',
        ],
      },
      {
        id: 'km',
        title: '🛣️ Km e nível',
        intro: 'Cada resposta roda uma quantidade fixa de km, que não depende da nota e cresce a cada trecho:',
        table: {
          head: ['Trecho', 'Revisão', 'Nova', 'Demais'],
          rows: (['A1', 'A2', 'B1', 'B2'] as const).map((leg) => [leg, `${KM_SCALE[leg].review} km`, `${KM_SCALE[leg].fresh} km`, `${KM_SCALE[leg].other} km`]),
        },
        bullets: [
          '**Demais** são as práticas: Autoescola, trilhas, Oficina, ditados e pacotes.',
          'Os km nunca diminuem e sobem o seu nível (100 km para o 2, mais 200 para o 3…).',
          `No mapa, cada cidade mostra quantos km um aluno médio costuma ter ao chegar lá (uns ${fmt(CITY_KM.A1)} km por cidade do A1), só para comparar.`,
        ],
      },
      {
        id: 'combustivel',
        title: '⛽ Combustível',
        bullets: [
          'Cada km vira 1 ⛽ para gastar na lojinha. Gastar ⛽ nunca tira km nem nível.',
          `Extras: chefão de cidade +${BOSS_FUEL.city}, aduana +${BOSS_FUEL.customs}, 🏆 Chefão Final +${fmt(FINAL_FUEL)}, gabarito na 1ª tentativa +${PERFECT_FIRST_TRY_FUEL}, Zé Ferrugem +${RIVAL_FUEL} e dia de hotel vencido +${HOTEL.fuelPerExpiredDay}.`,
          'A prova de nivelamento dá os km (e o ⛽) do trecho pulado.',
          'No Dashboard, o **⛽ Extrato do combustível** mostra cada entrada e cada gasto com a data, em qualquer período (últimos 30 dias, este mês, mês passado, este ano, tudo ou as datas que você escolher). A conta sempre fecha: saldo no início + entradas − saídas = saldo no fim.',
        ],
      },
    ],
  },
  {
    id: 'cards',
    title: '♣️ Os cards',
    topics: [
      {
        id: 'card',
        title: '♣️ O card',
        bullets: [
          'Cada card é um sentido da palavra: a definição em inglês e uma frase com lacuna.',
          'Com a **🧪 Avaliação automática** (ligada em Ajustes), todo card traz o campo para digitar e as alternativas escondidas no botão **Ver alternativas**. Na revisão de uma palavra já aprendida (🟡 ou 🟢), tente lembrar antes de abrir: abrir vale no máximo Difícil, e a palavra volta mais cedo. Na palavra nova, use as ajudas sem medo: chutar e acertar é pior, porque a palavra demora a voltar.',
          'Com ela desligada: no começo você escolhe entre opções. Acertou com nota 7 ou mais (Bom ou Fácil)? Na próxima vez, digita, para confirmar que sabe mesmo. Errando a escrita 2 vezes seguidas, volta às opções; aí precisa de 2 acertos seguidos para digitar de novo.',
          'A definição tem 🔊 para ouvir, antes e depois de responder.',
          'Depois de responder aparecem, na mesma tela: se acertou, a palavra com a pronúncia e a tradução, a frase, a nota (automática ou nos botões) e quando a palavra volta.',
          ...(isEnglish ? ['**💬 Explicação**, logo abaixo do significado, diz em poucas linhas o que engana quem fala português, com no máximo um quadro de exemplos para ouvir (🔊 e 🐢). Está em todos os cards do mapa, da lojinha e das Palavras-coringa. Começa fechada: toque no título para abrir. O próximo card vem do jeito que você deixou.'] : []),
          '**Mais sobre a palavra** guarda o resto: de onde a palavra veio (📍 cidade, prateleira e pacote da lojinha, 🃏 Palavras-coringa, 🧤 Porta-luvas, 📻 Rádio ou 📓 Diário), o outro sotaque, nota de uso, conjugação dos verbos, plural especial (life → lives, incontáveis), comparação dos adjetivos (big → bigger → the biggest), sinônimos, antônimo e 🎙️ Treinar a pronúncia.',
          'Toque na ☆ no quadro da palavra para guardá-la nos ⭐ Favoritos.',
          'Toque na 🚨 quando tiver dificuldade com a palavra: ela acende e a palavra vai para a 🔧 Oficina, na frente da fila.',
          'Pôs uma **📷 imagem sua** no card? Ela aparece ao lado da palavra depois que você responde. Toque para ampliar. Nas provas ela não aparece.',
          'Toque no 🖌️ para levar o card à **🖌️ Funilaria** e personalizá-lo do seu jeito. No meio do estudo ele só marca; depois, abra a 🖌️ Funilaria no 🎛️ Painel.',
          '**Erro de forma:** se você escreveu a palavra certa na forma errada (work no lugar de works), a resposta conta como Difícil, não pinta 🔴 e não vai para a Oficina.',
        ],
      },
      {
        id: 'semaforo',
        title: '🚦 O semáforo',
        widget: 'trafficLight',
        bullets: [
          'Palavra que você ainda não viu fica sem cor.',
          'Acertou na primeira vez: vai para o 🟡. Errou: vai para o 🔴 e fica lá até o próximo acerto.',
          'O 🟢 vem quando a palavra volta em 21 dias ou mais, e só depois de pelo menos um acerto digitando. Sem isso, ela volta em no máximo 20 dias, já pedindo a resposta digitada.',
          'Amarelas e verdes têm um tom. **Frágil**: a palavra volta logo (🟡 em até 7 dias, 🟢 em 21 a 59 dias). **Firme**: ela já aguenta mais tempo (🟡 em 8 a 20 dias, 🟢 em 60 dias ou mais). O tom aparece no card ("🟡 frágil"; depois de responder, ele já mostra a cor e o tom novos) e no Dicionário, junto com quando a palavra volta.',
          'Para liberar chefões e mini chefões, conta toda palavra em 🟡 ou 🟢, exatamente o que a tela mostra. Os chefões das cidades e os mini chefões dos pacotes da lojinha pedem também todas as palavras vistas e uma parte em 🟢.',
        ],
      },
      {
        id: 'frases',
        title: '🔄 Frases que mudam',
        bullets: [
          'Cada card tem pelo menos três frases, em situações diferentes.',
          'A cada vez, o app sorteia uma frase que você ainda não viu. Assim você aprende a palavra, e não a frase de cor.',
          'Com a viagem, a palavra aparece em formas diferentes: she runs, two churches, depois o passado e outros tempos verbais.',
          'As opções erradas vêm sempre na mesma forma da resposta.',
        ],
      },
      {
        id: 'nota',
        title: '🔢 A nota de cada card',
        bullets: [
          'Traduzir e pedir dica fazem parte do aprendizado: use sempre que precisar. A nota só decide quando a palavra volta.',
        ],
        sections: [
          {
            title: '🧪 Avaliação automática',
            bullets: [
              'Ligada em Ajustes (em teste), o app dá a nota pelo que você fez, sem botões. Digitou de memória: **Fácil**. Abriu as alternativas e acertou: **Bom** na palavra nova e nos passos de aprendizado, **Difícil** na revisão de palavra já aprendida (🟡 ou 🟢). Difícil numa revisão por causa de ajuda ou alternativas faz a palavra voltar em 1/4 do prazo anterior (entre 2 e 20 dias), para você reforçar logo. Cada ajuda (Traduzir, Dica, erro de letra) desce um degrau, até **Difícil**. Errou: **Errei**; errou só a forma: Difícil.',
              '**Super Fácil:** só na primeira vez da palavra, digitada exata sem nenhuma ajuda. Vai direto para o 🟢 e volta em 3 a 4 semanas. Não existe no modo iniciante nem nas frases do dia a dia, porque lá o português já aparece.',
            ],
          },
          {
            title: 'Nota pelos botões',
            bullets: [
              'Com a avaliação automática desligada, depois de responder você escolhe **Errei** (2), **Difícil** (5), **Bom** (8) ou **Fácil** (10). O botão do seu último acerto já vem marcado.',
              `Nos botões, descontos: tradução −${PENALTY.translation}, dica −${PENALTY.hint} e, só em frases longas, erro pequeno de ortografia −${PENALTY.typo}. Resposta errada fica em no máximo ${WRONG_ANSWER_CAP}.`,
              'A nota final cai numa faixa: 0–3 Errei, 4–6 Difícil, 7–8 Bom, 9–10 Fácil. Quanto melhor a faixa, mais tempo até a próxima revisão.',
              '**Já sei** (só com a avaliação automática desligada): digitou certo sem tradução e sem dica, a palavra pula para uma revisão bem mais distante.',
            ],
          },
          {
            title: 'Respostas aceitas e dicas de erro',
            bullets: [
              'Resposta de **uma palavra** precisa ser exata: letra trocada é erro. Valem contrações, grafia britânica e as outras respostas que o card aceita.',
              'Respondeu um **sinônimo** que está no card (client no lugar de customer)? No treino conta como Difícil, com um aviso, e a palavra volta mais cedo. Nas provas só vale a palavra que o card pede.',
              'Em **frases longas**, uma letra trocada numa palavra comprida é perdoada, menos no verbo ou quando vira outra palavra (then × than).',
              'Tocou em **Responder** sem escrever nada e sem pedir ajuda? O app pergunta antes de avaliar como Errei, para o caso de um toque sem querer. Nas provas e nos exercícios de digitar, ele também pergunta.',
              'Errou numa lição? Aparece uma 💡 dica sobre o tipo de erro (-s, -ed, -ing, plural, ortografia…). Nas provas não tem dica.',
            ],
          },
        ],
      },
      {
        id: 'sessao',
        title: '📅 A sessão do dia',
        bullets: [
          `A meta de cards por dia (em Ajustes) se divide em até ${pct(REVIEW_SHARE)} de revisões e o resto de palavras novas. Com 15, são ${dailySplit(15).reviews} revisões e ${dailySplit(15).fresh} novas.`,
          'A revisão vence num **dia**, não numa hora: tudo que vence hoje (e o que atrasou) já está no plano desde a manhã. Ele só cresce durante o dia se você errar uma palavra e sair antes de ela voltar.',
          'Quando há mais revisões do que cabe no dia, entram as de maior risco de esquecer. As outras ficam para o dia seguinte.',
          'As palavras do dia são sempre as mesmas, mas a ordem é sorteada cada vez que você entra. Isso não muda a data de nenhuma revisão.',
          'Viu a resposta e saiu sem tocar em Continuar? A nota que você tirou fica gravada do mesmo jeito.',
          'Só as revisões que venciam hoje gastam a meta. Treinar palavras que não venciam (Revisitar a cidade, 🔁 Revisões) não tira vaga do plano, e a repetição de um erro na mesma sessão também não conta.',
          'Sobrou vaga de revisão? Ela vira palavra nova, até metade da meta.',
          'As novas vêm das cidades já abertas, inclusive as que abrem para estudo à frente do motorhome. Quando elas acabam, o ⓘ do plano avisa o que abre a próxima.',
          'O plano vira à meia-noite, mesmo com o app aberto.',
          '**Modo recuperação:** se as revisões atrasadas passarem da meta inteira, as novas pausam até tudo caber de novo.',
          '**Sessão do dia** mistura novas e revisões. Também há **Só novas** (dentro da meta) e **Só revisão** (todas as vencidas, sem limite).',
        ],
      },
      {
        id: 'outros',
        title: '🧩 Outros tipos de card',
        bullets: [
          '**🎧 Ditado:** a partir de Medellín, a sessão traz um ditado a cada 6 cards (até 3). Ouça a frase e escreva inteira.',
          '**💬 Frases do dia a dia:** do fim do A2 em diante, expressões prontas como I’m running late ou No worries. No B1, cerca de 10 por cidade; no B2, cerca de 15 expressões idiomáticas, como Drive a hard bargain.',
          '**🎭 Mini-diálogos:** do B1 em diante, três cenas curtas por cidade (no B2, uma cena mais longa). Você é o viajante e completa as suas falas. Cada cena é um card só. No fim, **▶️ Ouvir tudo** toca a cena toda, se você quiser, com pausa e **⏹️ Parar**.',
          '**🏪 Pacotes:** as revisões das palavras dos pacotes da lojinha entram na mesma sessão, com a etiqueta 🏪. As palavras novas dos pacotes ficam no botão Estudar o pacote.',
        ],
      },
      {
        id: 'pronuncia',
        title: '🎙️ Treinar a pronúncia',
        bullets: [
          'Em Mais sobre a palavra → 🎙️ Treinar a pronúncia: ouça o modelo, toque em Gravar e fale. A gravação para sozinha em 8 segundos.',
          'O app guarda a primeira gravação de cada palavra e a mais recente, para você comparar e ouvir quanto evoluiu.',
          'As gravações ficam só neste aparelho: não vão para o seguro nem para o Drive.',
        ],
      },
    ],
  },
  {
    id: 'autoescola',
    title: '🚗 Autoescola',
    topics: [
      {
        id: 'trilhas',
        title: '🛤️ Como funciona a Autoescola',
        bullets: [
          `As trilhas ficam no bloco **🚗 Autoescola** do Início: Gramática, Coringas, Números, Direções, Ditado, IPA, ${GUESS_GAME} e 🪪 Habilitação.`,
          'O bloco mostra 4 botões, os mais importantes que já abriram. **Ver todas** mostra o resto, com os trancados (🔒) no fim, na ordem em que abrem.',
          '**Mude a ordem do seu jeito:** segure um botão, arraste para o lugar que quiser e toque em ✔ Pronto. Os 4 de cima aparecem sempre. **↺ Ordem do app** volta ao padrão. Os botões com 🔒 ficam no fim e, quando abrem, entram depois dos seus.',
          'Cada trilha tem desafios em ordem. Vencer um desafio abre o próximo, sem esperar o mapa.',
          'O que está adiante da sua viagem mostra 💡 Recomendado, mas dá para treinar mesmo assim.',
          '**Cada tema tem o seu chefão**, o mesmo em todos os desafios: 👩‍🏫 Dona Vírgula (Gramática), 🤹 Joca Coringa (Palavras-coringa), 👨‍🔬 Professor Tabuada (Números), 🤠 Norberto Sem-Norte (Direções), 💃 Madame Gramofone (Ditado), 🧑‍🌾 Guarda-florestal Orelhão (IPA) e 🧑‍✈️ Seu Freitas Freio de Mão (CNH).',
          'Tocar em ⚔️ Enfrentar abre a página do chefão, com a prova e a sua melhor nota. Vence com 70% e não tem limite de tentativas (a CNH tem a regra dela).',
          'Venceu? **📤 Compartilhar a vitória** faz uma imagem com o chefão, o nome do desafio e a nota. Fica também na página do chefão, para depois.',
          'Cada desafio mostra o ícone e o número; embaixo, a medalha ao lado do assunto (🥇 vencido com 70% ou mais, 🥈 de 50% a 69%, 🥉 de 30% a 49%) e, em cinza, a melhor nota ou o progresso.',
          '**Treino livre:** você escolhe a quantidade, de 10 a 50 (ou o que houver disponível).',
          'Os treinos das trilhas não mexem nas revisões da viagem, mas dão km e contam para a sequência.',
        ],
      },
      {
        id: 'habilitacao',
        title: '🪪 Habilitação (aulas e CNH)',
        bullets: [
          'Para quem começa do zero: tire a carteira de motorista antes de viajar.',
          'As aulas: alfabeto, cumprimentos, números, pronomes e verbo to be, cores, família, casa, comida, dias e meses, e perguntas básicas.',
          'Cada aula tem uma parte para ouvir e repetir e um exercício de múltipla escolha.',
          'A **prova da CNH**, com o 🧑‍✈️ **Seu Freitas Freio de Mão**, tem 30 perguntas de todas as aulas. Com 70%, o mapa abre.',
          'Não passou? A 2ª tentativa é na hora. Depois de 2, espere 24 horas.',
          'No bloco 🚗 Autoescola do Início, é o primeiro botão antes da CNH e o último dos abertos depois dela, para reciclagem.',
        ],
      },
      {
        id: 'gramatica',
        title: '📝 Gramática',
        bullets: [
          'Quatro grupos, cada um no seu ritmo: ⏳ Tempos verbais, 📐 Regrinhas, 🔗 Conectivos e 🪤 Armadilhas.',
          '📐 Regrinhas: a/an, plural, preposições, posse (my son’s dog, a friend of mine), comparativos e superlativos (bigger than, the biggest), much/many e outras escolhas pequenas.',
          '🪤 Armadilhas: pronúncias que constrangem (beach × bitch), falsos cognatos (actually × atualmente) e frases que soam grosseiras (I want… × Could I have…).',
          'Cada desafio tem treino de 10 frases e o desafio da 👩‍🏫 **Dona Vírgula**, com 10 perguntas, que aparece depois de 10 frases treinadas.',
          'Ao entrar, só o próximo desafio a vencer fica aberto.',
          '**🎯 Treino livre:** mistura os assuntos já vencidos. Escolha a quantidade e se quer escolher ou digitar.',
        ],
      },
      {
        id: 'coringas',
        title: '🃏 Palavras-coringa',
        bullets: [
          'Verbos que servem para quase tudo (get, take…), com todos os sentidos e os phrasal verbs mais comuns. É grátis e fica aberta desde o começo.',
          'Os sentidos que também estão no mapa (ou num pacote) usam o mesmo card, com 3 frases a mais: se você já estudou na cidade, ele já aparece colorido aqui, e vice-versa.',
          'Um desafio por verbo, com 12 a 16 palavras cada, que entram na sua revisão como as dos pacotes, com o selo 🃏. As palavras novas usam a mesma cota dos pacotes (liberada depois da Sessão do dia), e a primeira vez de cada desafio traz 10 para começar.',
          '**🏋️ Treinar as palavras:** treina as já estudadas do desafio, as mais fracas primeiro, sem gastar a meta do dia.',
          'O 🤹 **Joca Coringa** (10 perguntas escritas, 70%) aparece quando você já viu todas as palavras do desafio. Vencer abre o próximo, sem esperar o mapa. Sem limite de tentativas; as palavras erradas voltam para a revisão em 🔴.',
          'Os 8 desafios: get, take, make, have, go, put, keep e come.',
        ],
      },
      {
        id: 'numeros',
        title: '🔢 Números',
        bullets: [
          '6 desafios: Números, Preços, Horas, Datas, Medidas e Contas. Cada um abre ao vencer o anterior.',
          'Cada nível é um baralho de 30 cards com semáforo. O treino mistura ouvir e digitar, escolher como se fala e escrever em algarismos.',
          'Com 24 dos 30 cards em 🟡 ou 🟢, aparece o 👨‍🔬 **Professor Tabuada** para testar o nível (20 perguntas).',
          'A nota de cada card segue a 🧪 Avaliação automática: digitou certo, **Fácil**; escolheu nas opções, **Bom**; erro de letra desce um degrau; errou, **Errei**. Com ela desligada, você escolhe nos botões.',
          'Os preços seguem o sotaque (dólar ou libra). Em inglês, o ponto e a vírgula do decimal são invertidos.',
          'As medidas trazem a 📋 tabela de conversão, com truques como 30 is hot, 20 is nice, 10 is cold, 0 is ice.',
          'Vencendo os 6 desafios, abre o **Desafio Final** (20 perguntas de todos os níveis) e o 🔢 Selo dos números.',
          '**🏔️ Desafio Bônus:** Contas 2 e 3 (porcentagem, potência, raiz, geometria), num bloco à parte.',
          'Embaixo fica o treino livre, com cores também.',
        ],
      },
      {
        id: 'direcoes',
        title: '🧭 Direções',
        bullets: [
          'Para pedir informação e entender a resposta: na rua, dentro de shoppings, hotéis e aeroportos, no táxi e no GPS. Aberta desde o começo.',
          'Cada desafio tem: **✍️ as palavras**, **🗺️ Siga o caminho** (ouça e toque no mapinha onde as instruções levam) e o desafio do 🤠 **Norberto Sem-Norte** (14 palavras e 6 caminhos), que aparece depois de uma rodada de palavras e uma do Siga o caminho. Depois da resposta, veja a IPA e ouça com 🔊 🐢.',
          'No Siga o caminho, **Traduzir** mostra a instrução em português (no modo iniciante ela já vem aberta). Com o Norberto não há tradução antes da resposta.',
          'Desafios: As palavras do caminho, Em lugares fechados, Na rua, No transporte e GPS. No transporte, o mapa é de metrô: toque a estação onde você desce. No GPS, você só ouve a instrução, como num GPS de verdade; o texto aparece depois da resposta (ou com 👁️ Mostrar o texto).',
          'Atenção ao andar: nos EUA, **first floor** é o térreo e **second floor** é o nosso primeiro andar.',
        ],
      },
      {
        id: 'ditado',
        title: '🎧 Ditado',
        bullets: [
          'Ouça a frase (normal ou 🐢) e escreva inteira. Maiúsculas e pontuação não contam.',
          'Na correção, as cores mostram palavra por palavra: ✔ certa, ≈ quase, ✘ errada, … faltou, − a mais.',
          'As frases vêm das palavras que você já estuda.',
          'Trilha de 8 desafios, de 🚲 Frases curtas a 📜 Duas frases seguidas. O desafio da 💃 **Madame Gramofone** tem 8 frases.',
          '**🎧 Treino livre** (botão no topo da trilha, abre ao vencer o Desafio 1): filtros como nas Revisões (Nível, Semáforo, Tema, Origem) mais Tipo de frase e 🎯 Só as que mais errei. Sem filtro, a maior parte vem das últimas cidades.',
          'No treino livre, o Tema abre com o Desafio 2, o Só as que mais errei com o 3 e cada tipo de frase com o desafio dele.',
          'Na lojinha há ditados temáticos: aeroporto, restaurante e hotel.',
        ],
      },
      {
        id: 'ipa',
        title: '🏕️ IPA (os sons do inglês)',
        bullets: [
          'Os 39 sons do inglês, com o símbolo grande, a comparação com o português e dicas de pronúncia.',
          '5 desafios no camping: 🎣 Pescaria (os 5 sons que mais confundem), 🧗 Escalada, 🌲 Trilha na mata, 🛶 Canoagem e 🔥 Fogueira.',
          'Cada som é um card com semáforo. Perguntas: ouvir e escolher o som, ver o símbolo e escolher a palavra, e par mínimo (ship × sheep).',
          'Cada som fica 🟢 quando a próxima volta passa de 21 dias. Só contam dias diferentes: repetir no mesmo dia treina, mas não mexe na agenda. Um erro volta o som para 🔴.',
          'Na lista, cada som mostra quantos erros e acertos você teve no treino e quando ele volta.',
          'Com 80% dos sons em 🟡 ou 🟢, aparece o 🧑‍🌾 **Guarda-florestal Orelhão**: 2 perguntas por som, sempre diferentes entre si.',
          'No fim vem o **Desafio Final** dele, com 20 perguntas de todos os sons, e o selo 👂 Ouvido afiado.',
          'Os símbolos seguem o sotaque escolhido nos Ajustes.',
        ],
      },
      {
        id: 'who-am-i',
        title: '🕵️ Who am I?',
        bullets: [
          'Jogo de adivinhar: a carta diz "I am a place." e você descobre quem ela é com o mínimo de pistas em inglês. Abre ao passar na 🛂 Aduana do B1.',
          'São 10 botões numerados, com as 10 pistas embaralhadas a cada vez: o nº 1 pode ser a pista mais difícil ou a mais fácil. Toque num número, leia a pista e responda ou abra outro.',
          '**Pontos (viram km e ⛽):** a carta vale 10. A 1ª pista é grátis, cada pista a mais tira 1 e cada palpite errado tira 2. Acertando, você ganha o que sobrou. Com 3 erros ou 0 pontos, a carta é perdida e o app mostra a resposta. A cada erro, um aviso diz quantas tentativas restam.',
          'O 🔊 de cada pista lê a frase, e a carta virada mostra como se pronuncia a resposta (🔊 🐢 e IPA). Travou? **Pular esta carta**, no fim da página, deixa a carta para o fim da rodada.',
          '**📷 Sua imagem:** com a carta virada, dá para colocar uma foto ou figura que ajude a memorizar. Ela nunca aparece durante as pistas. Conta no limite de 500 imagens, junto com as dos cards.',
          'Vale escrever com ou sem *the*, e um errinho de digitação passa em nomes longos.',
          '**Placar do baralho:** a soma da melhor marca de cada carta, até 300. Só o que passa da marca anterior vira km. Uma carta já jogada só pode melhorar 7 dias depois; antes disso, é treino, sem km.',
          '**Medalhas:** 🥇 210 · 🥈 150 · 🥉 90. Cada baralho com 🥇 conta para a 💎 Platina, e o placar entra no 💯.',
          '**Baralhos:** 🍔 Comida é o presente da Aduana do B1. Os outros abrem um a um, vencendo o chefão das cidades 56, 62, 68, 74 e 80: primeiro 🛋️ Objetos de casa; depois 👩‍⚕️ Profissões, 🎬 Filmes e séries e 💼 Negócios e finanças, na ordem que você escolher; e por último 🏞️ Lugares dos EUA, o mais difícil.',
        ],
      },
    ],
  },
  {
    id: 'painel',
    title: '🎛️ Painel do motorhome',
    topics: [
      {
        id: 'garagem',
        title: '🎛️ Como funciona o Painel',
        bullets: [
          'As ferramentas da viagem ficam no bloco **🎛️ Painel do motorhome** do Início: Revisões, Oficina, Favoritos, Lojinha, Funilaria, Porta-luvas, Hotel, Caravana e Rádio.',
          'O bloco mostra 4 botões, os mais importantes que já abriram. **Ver todas** mostra o resto, com os trancados (🔒) no fim.',
          '**Mude a ordem do seu jeito:** segure um botão, arraste para o lugar que quiser e toque em ✔ Pronto. Os 4 de cima aparecem sempre. **↺ Ordem do app** volta ao padrão. Os botões com 🔒 ficam no fim e, quando abrem, entram depois dos seus.',
          'O painel começa simples e ganha uma peça nova a cada conquista. A lojinha, os Favoritos, a Funilaria e o Porta-luvas ficam abertos desde o começo.',
          'O botão com 🔒 mostra o que o abre e, tocando, você dá uma espiada: o que a peça faz, um exemplo e quantas cidades faltam.',
          'Ao vencer um chefão, aparece o cartão 🆕 Peças novas.',
          'A **🎛️ Garagem**, no rodapé do bloco, lista todas as peças: as instaladas e as que ainda vão chegar.',
        ],
      },
      {
        id: 'revisoes',
        title: '🔁 Revisões',
        bullets: [
          'Abre ao vencer o chefão de Manaus.',
          'Monte um treino com os cards que você já respondeu: do mapa, da lojinha, das 🃏 Coringas, do 🧤 Porta-luvas e do 📻 Rádio.',
          'Filtros: nível (trecho do mapa), semáforo (🔴🟡🟢), tema e 🧭 Origem (mapa, prateleiras e pacotes da lojinha, Coringas, 🔖 Achados, 🛣️ Passeios, gêneros do Rádio e 🖌️ Funilaria, os cards que você personalizou). Cada filtro tem uma chave: desligado, vale tudo.',
          'Na 🏪 Lojinha, **Todos** marca ou tira tudo de uma vez, e cada prateleira marca todos os pacotes dela. Abra a prateleira escolhida para tirar um pacote: ela fica contornada, com quantos entram (19/20). Só aparece pacote com palavra já estudada.',
          'Com o nível ligado, cards de fora do mapa só entram se você escolher a origem deles. Suas palavras não têm tema: com o tema ligado, ficam de fora.',
          'A quantidade é dividida por igual entre as origens do treino, para o mapa não engolir o resto. Se uma origem tem poucos cards, entram todos e a sobra vai para as outras.',
          'Escolha a quantidade, de 10 a 50. A ordem é sorteada a cada vez. Com **🎯 Priorizar os mais fracos**, vêm primeiro os de maior risco.',
          'As respostas valem como revisão: mexem no semáforo e na próxima data.',
          'Repetir o mesmo card no mesmo dia não deixa a palavra 🟢: para aprender de verdade, o tempo precisa passar. Errar continua contando.',
          'A chave **🔧 Só palavras consertadas na Oficina** treina só as palavras que passaram por lá.',
        ],
      },
      {
        id: 'oficina',
        title: '🔧 Oficina e o rival Zé Ferrugem',
        bullets: [
          'A Oficina conserta, o 🧰 Zé Ferrugem prova e as 🔁 Revisões treinam.',
          'Junta até 10 palavras que travam de verdade e passa cada uma por 4 estações: ⚓ âncora, ✍️ produção, 🎧 ditado e 💬 uma frase sua.',
          'Entram: as que você marca com 🚨 (primeiro), as que você erra em 3 dias diferentes em 30 dias e as que esquece 2 vezes em 60 dias. Um erro solto não traz a palavra, e vários erros no mesmo dia contam como 1.',
          'Erro de digitação e erro de forma (-s, -ed…) não contam.',
          'Terminou as 4 estações, a palavra está consertada e sai da Oficina na hora. Ela só volta (🔙) se travar de novo, pela mesma regra, com erros depois do conserto; aí dá para manter ou trocar a âncora. A 🚨 se apaga no conserto.',
          'A âncora (uma associação sua) aparece no card quando a palavra volta nas revisões. No A1, cada palavra traz uma 💡 sugestão.',
          '**⚓ Minhas âncoras:** todas as suas âncoras, separadas por tema, com busca, para ✏️ editar ou 🗑️ apagar.',
          '**🩺 Reforço sob medida:** quando o mesmo erro de forma (como a 3ª pessoa sem -s) se repete 5 vezes em 30 dias, em pelo menos 2 dias, a Oficina indica 10 frases daquele assunto na 📝 Gramática. Acertando 80% numa rodada, o aviso some.',
          '**🎯 Treino misturado:** no Reforço, 10 frases dos seus cards para digitar: metade na forma que você mais erra e metade nas outras formas dos mesmos cards, embaralhadas. Assim você treina também descobrir, pela frase, se é singular ou plural, com -s ou sem -s. Depois da resposta, a pista da frase aparece destacada.',
          `Com 10 palavras consertadas, aparece o 🧰 **Zé Ferrugem** para um desafio com elas. Vencendo, +${RIVAL_FUEL} ⛽.`,
        ],
      },
      {
        id: 'favoritos',
        title: '⭐ Favoritos',
        bullets: [
          'Toque na ☆ do card para guardar a palavra.',
          'A página fica em 🎛️ Painel do motorhome → ⭐ Favoritos, com busca por qualquer palavra que você já viu.',
          '**🎯 Treinar favoritos:** frases para completar (dá para escolher só as 🔴), com 🔊 🐢 para ouvir. Não muda as revisões.',
          'Tocar numa favorita abre o card dela, para consultar.',
        ],
      },
      {
        id: 'lojinha',
        title: '🏪 Lojinha do posto',
        bullets: [
          'Fica no 🎛️ Painel do motorhome e no fim do Mapa. A rota é sempre de graça, e dicas e tradução nunca custam ⛽.',
        ],
        sections: [
          {
            title: 'Pacotes de palavras',
            bullets: [
              `Temas extras de 30 palavras, em 4 prateleiras: 🧃 Básicos (${fmt(SHELVES[0].price)} ⛽), 🥨 Do dia a dia, ☕ Especiais e 🎁 Premium. Temas grandes vêm em níveis (Saúde 1, Saúde 2…), cada um numa prateleira acima, e nenhuma palavra de pacote repete o mapa. Todo tema tem número, mesmo com um nível só (Hobbies 1).`,
              'Na prateleira, cada pacote mostra o tema e o nível, o título em negrito e um subtítulo, em ordem de tema (Animais 1, Animais 2, Esportes 1…). O ⓘ ao lado do título da lojinha resume tudo isso.',
              'Pacote comprado sai da prateleira e vai para o **🧳 Bagageiro**, no topo da lojinha, separado pelas mesmas prateleiras. Lá o botão de abrir tem as cores invertidas (fundo claro); a cor forte fica para comprar.',
              'Os pacotes são um estudo extra, com a **cota extra** de palavras novas: do mesmo tamanho das novas da sua meta diária (no mínimo 5), liberada depois que você termina a Sessão do dia e dividida com as 🃏 Palavras-coringa, o 📻 Rádio e o 🧤 Porta-luvas. Você gasta onde quiser. Não tira vagas da trilha e acompanha a meta dos Ajustes.',
              '**🔎 Busca:** no topo da lojinha, digite uma palavra (em inglês ou português) ou um tema e veja qual pacote ensina.',
              'As 10 primeiras palavras de um pacote são uma degustação, a qualquer hora. As revisões do pacote entram também na Sessão do dia, com 🏪.',
              '**📖 Pacotes da Bíblia:** o card é uma passagem com 1 ou 2 lacunas, respondidas uma por vez. O 🔊 lê o texto e a referência. Puxe a alça embaixo do texto para mudar a altura da janela. A prova é com um mestre: complete as lacunas e escolha a referência.',
              ...(newLook && isEnglish ? [`**🕵️ Baralhos para adivinhar:** Países 1 a 4, Capitais 1 e 2 e Literatura 2 são jogados como o ${GUESS_GAME}, com o botão **Traduzir** em cada pista. Funcionam mesmo antes de o ${GUESS_GAME} abrir na Autoescola.`] : []),
              `O mini chefão (20 perguntas) segue as metas do chefão da cidade: todas as palavras vistas, ${ready} em 🟡 ou 🟢 e ${green} em 🟢. Depois de enfrentado uma vez, ele não fecha mais. Vencendo, você ganha ${newLook ? 'um selo' : 'um ímã de geladeira'}, e a tela do pacote mostra a data da vitória e a melhor nota (que aparece também no Bagageiro, ao lado da 🥇). Depois de vencer, dá para refazer a prova quantas vezes quiser para melhorar a nota, sem prêmio e sem espera.`,
            ],
          },
          {
            title: '🏋️ Treinar as palavras',
            bullets: [
              'Na tela do pacote, treina até 20 palavras já estudadas, as mais fracas primeiro, mesmo sem revisão vencida. Não gasta a meta do dia; acertar de novo no mesmo dia não mexe na agenda, e errar volta o card para 🔴.',
            ],
          },
          {
            title: '🎧 Ditados temáticos',
            bullets: [
              `Custam ${fmt(DICTATION_PACK_PRICE)} ⛽ cada: aeroporto, restaurante e hotel, com 20 frases cada.`,
            ],
          },
          {
            title: '🛞 Estepe',
            bullets: [
              `Custa ${fmt(SPARE_TIRE.price)} ⛽ e salva a sequência num dia sem estudo.`,
            ],
          },
          {
            title: '🎫 VIP',
            bullets: [
              `Aparece com a CNH: vouchers que abrem uma peça antes da hora. 📻 Rádio por ${fmt(FEATURE_VOUCHERS[0].price)} ⛽ e 🕵️ ${GUESS_GAME} (com o baralho Comida) por ${fmt(FEATURE_VOUCHERS[1].price)} ⛽. Com o ${GUESS_GAME} aberto, cada baralho pronto custa ${fmt(DECK_VOUCHER_PRICE)} ⛽, sem gastar as escolhas do mapa. É só um atalho: sem voucher, tudo abre pelo mapa.`,
            ],
          },
        ],
      },
      {
        id: 'funilaria',
        title: '🖌️ Funilaria',
        bullets: [
          'Personalize os cards do app: a tradução, as frases, o significado, a ⚓ âncora, os sinônimos, o antônimo e as formas do verbo.',
          'Toque no 🖌️ no quadro da palavra do card e ele vai para **📌 Para personalizar**, na página da Funilaria (botão no 🎛️ Painel). Lá também dá para buscar qualquer palavra que você já viu. Os cards que você mudou ficam em **✅ Personalizadas**, por tema.',
          'Cada frase do app tem ✏️ Editar e ↺ Restaurar original. Você pode pôr até 2 frases suas, escritas por você ou trazidas pelo ↻, que sorteia frases de outros cards do app e do dicionário.',
          '**📷 Sua imagem:** escolha uma foto ou figura que ajude a lembrar da palavra. O app corta um quadrado do centro, reduz e salva na hora. É 1 por card, até 500 no total. Dá para pôr também nas palavras suas (ao editar a palavra) e na estação ⚓ da 🔧 Oficina.',
          '**📝 Salvar rascunho** guarda a edição pela metade, sem mudar o card; **💾 Salvar no card** é o que vale. **↺ Voltar o card inteiro ao original** pergunta antes.',
          'A palavra em si não muda: outra palavra é outro card, e para isso existe o 📓 Diário.',
          'O original do app fica guardado e o seu progresso não muda. O card personalizado vale no estudo, nos treinos e nas provas.',
          '**O significado não pode ter a resposta:** se a palavra do card, ou uma forma dela, estiver nele, o app mostra qual é e não salva. Um card antigo que tenha a resposta entra na prova com o texto original.',
          'Usam só o original do app: o nivelamento, o 🎧 Ditado e o ⚔️ Duelo, porque o seu amigo tem o card do app.',
          'Achou um erro do app? Corrija no seu card e toque em **📤 Enviar correção para o app**: o formulário de 💡 Sugestões abre já preenchido com as suas mudanças, é só enviar. Assim a correção chega a todos.',
        ],
      },
      {
        id: 'porta-luvas',
        title: '🧤 Porta-luvas',
        bullets: [
          'Guarda os baralhos que você montou no 📓 Diário, em duas prateleiras: **🔖 Achados** (palavras que você encontrou por aí) e **🛣️ Passeios** (palavras de um texto ou PDF).',
          'Cada baralho tem semáforo, **📚 Estudar** e mini chefão (🥇 70%, 🥈 50%, 🥉 30%), fora de ⛽, Provas, 💎 e 💯.',
          'As palavras novas usam a cota extra do dia, a mesma da lojinha, do Rádio e das Palavras-coringa.',
          'Para criar, renomear ou excluir um baralho, use o 📓 Diário.',
        ],
      },
      {
        id: 'hotel',
        title: '🏨 Hotel (férias)',
        bullets: [
          `A cada ${HOTEL.earnEveryDays / 7} semanas seguidas de estudo você ganha 1 dia de hotel. Dá para guardar até ${HOTEL.maxDays}.`,
          'No dia de hotel você não precisa estudar, e a sequência continua.',
          'Reserve com pelo menos 1 dia de antecedência em 🎛️ Painel do motorhome → 🏨 Hotel (abre no chefão dos Lençóis Maranhenses). Dá para cancelar.',
          'Sem estepe, o app usa um dia de hotel sozinho para salvar a sequência.',
          `Cada dia vale por 6 meses. Se não for usado, vira ${HOTEL.fuelPerExpiredDay} ⛽.`,
        ],
      },
      {
        id: 'caravana',
        title: '🚌 Caravana e duelo',
        bullets: [
          'A **Caravana** fica no 🎛️ Painel do motorhome, para estudar com os amigos.',
          '**📲 Convide um amigo para o WordTrip:** uma mensagem com um resumo do app e o link para instalar. Funciona desde o primeiro dia; o resto da Caravana abre no chefão da cidade 1.',
          '**Monte sua caravana:** uma mensagem pronta para criar um grupo no WhatsApp.',
          '**Desafio da semana:** uma meta igual para todos (km, dias, minutos ou cards), de segunda a domingo.',
          '**Duelo por link:** 10 perguntas com palavras que você já estudou. Mande o link, o amigo responde às mesmas e devolve o placar.',
          'O duelo é só diversão: não mexe nas revisões e não dá km.',
        ],
      },
      {
        id: 'radio',
        title: '📻 Rádio',
        bullets: [
          'Abre na Aduana do A2. Cada gênero é uma estação, com artistas e músicas em ordem alfabética.',
          'O app não traz letras prontas. A letra fica no seu aparelho e no seu backup.',
        ],
        sections: [
          {
            title: 'Montar o baralho de uma música',
            bullets: [
              'Cole a letra de uma música com a tradução embaixo de cada verso (como no site Letras), ou desligue a chave e use dois campos.',
              'Cada verso vira uma frase numerada. Os repetidos, como o refrão, aparecem uma vez só.',
              'Marque os versos e toque nas palavras que quer estudar. Tocar na palavra vizinha junta uma expressão.',
              'O app já marca 10 palavras que ele ainda não ensina, sem repetir. Os atalhos marcam 10, 15 ou 20, ou só palavras 📍 da rota. 📍 = a palavra já está na rota: você estuda o card da rota antes. Se o sentido da música for outro, desmarque e crie o seu.',
              'Palavra que o dicionário não conhece pede o significado em inglês, a tradução da palavra e, se quiser, a do significado. Os links 🔎 Wiktionary e 🌐 Google Tradutor ajudam (sites de terceiros, com internet).',
              '**🧠 Completar com IA** preenche as palavras escolhidas que você ainda não completou. Quando a IA mandar dois significados, escolha o que combina com o verso.',
              '💾 Salvar rascunho guarda tudo sem sair da página, desde a primeira tela (bastam o artista e o título). Para continuar outro dia, abra em 📝 Rascunhos. Todo verso marcado conta como card; ele fica pronto quando tem a palavra e o significado. ✔ Confirmar mostra os prontos (6/16) e cria o baralho; se faltar algo, o app diz o que é e leva até o verso.',
              'Cada música vira um baralho de 10 a 30 cards, com o verso como frase. Os cards dão km e as revisões entram no estudo do dia, mas não liberam chefões. As palavras novas usam a cota extra do dia, dividida com a lojinha, as Palavras-coringa e o 🧤 Porta-luvas.',
            ],
          },
          {
            title: 'Treinar e provar',
            bullets: [
              '**🎵 Complete a letra:** a música aparece verso por verso, com as suas palavras em branco. Dá para ver a tradução do verso. É treino: não mexe nas revisões.',
              '**🎧 Ditado dos versos:** o app lê um verso que tem cards e você escreve o verso inteiro, com a mesma correção do Ditado. Rodadas de até 10 versos. É treino: não mexe nas revisões.',
              '**🎤 Mini chefão:** até 20 perguntas com os cards da música. Abre como o dos pacotes (todas vistas, 80% amarelas ou verdes e 30% verdes). Vence com 70% (🥇); 🥈 a partir de 50% e 🥉 a partir de 30%. Não dá ⛽ e não entra nas Provas, na 💎 Platina nem no 💯.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'diario',
    title: '📓 Diário e Dicionário',
    topics: [
      {
        id: 'diario',
        title: '📓 Diário de bordo',
        bullets: [
          'A página tem cinco painéis em três grupos, na ordem de uso: **Juntar palavras** (✍️ anotar e 📥 completar), **Montar baralhos** (🎴 com as suas palavras prontas ou 🛣️ com um texto) e **Meus baralhos** (🗂️ editar). Toque para abrir; o ⓘ explica cada um e o número mostra o que está esperando.',
          'Achou uma palavra em inglês por aí? Anote no Diário.',
          'Se ela já está na rota, é estudada antes. Se não está, você cria o card.',
          'Para letras de música, use o 📻 Rádio. Lá, **✏️ Montar o card completo** abre o mesmo esqueleto do card, com o verso como primeira frase. Embaixo dele: 💾 Salvar, ▴ Recolher (nada se perde) e ↻ Resetar original (volta ao começo).',
        ],
      },
      {
        id: 'completar',
        title: '📥 Completar o card',
        bullets: [
          'Ao completar, você monta o card no **esqueleto do card**, igual ao do estudo: a palavra (com a IPA quando o app conhece), a tradução, **Na frase** (até 3 frases; a palavra vira a lacuna e, se o app não achar, você toca nela; **↻ Frase do app** troca por uma frase dos cards do app), o **Significado** em inglês (obrigatório) e a tradução dele. O que o app já sabe vem preenchido; ↻ troca o sentido e os links 🔎 Wiktionary e 🌐 Google Tradutor ajudam a achar o resto.',
          'Sem tempo? **💾 Salvar rascunho** guarda o card pela metade e você continua depois em 📥 Completar palavras.',
          '**Mais sobre a palavra** é opcional: a classe (substantivo, verbo…), as formas do verbo (o app sugere, regular ou irregular), um sinônimo e um antônimo, com a tradução.',
          'Apagar uma palavra apaga o card dela, mas o que você ganhou fica (km, ⛽, meta do dia, histórico). Se cadastrar de novo, ela começa do zero como palavra nova.',
        ],
      },
      {
        id: 'completar-com-ia',
        title: '🧠 Completar com IA',
        bullets: [
          `Muitas palavras para completar? Em 📥 Completar palavras, no 🛣️ Passeio e no 📻 Rádio, **🧠 Completar com IA** deixa a IA que você já usa preencher até 30 cards por vez: tradução, significado e duas frases, no seu nível de ${COURSE.name}.`,
          '**Copiar pedido**, colar na sua IA, copiar a resposta inteira e **Colar resposta** no app. Vão só as palavras e a frase onde cada uma apareceu. No Rádio vão só as palavras: a letra nunca sai do seu aparelho.',
          'O app confere e mostra os cards antes de guardar. **A IA pode errar:** leia as traduções, desmarque o que não quiser e corrija no ✏️. Se alguma palavra ficar de fora, **Pedir de novo** copia um pedido só com as que faltaram. Sem tempo de conferir tudo? **💾 Salvar rascunho** guarda a resposta e as suas escolhas; para voltar, toque em **🧠 Continuar a conferência da IA**.',
          'Só entram palavras que o app não ensina e que você ainda não preencheu à mão. A sua frase continua a primeira do card, e ele mostra **🧠 feito com IA** em Mais sobre a palavra.',
        ],
      },
      {
        id: 'baralhos',
        title: '🎴 Montar baralhos',
        bullets: [
          'A palavra completa fica pronta, mas só entra no estudo dentro de um baralho. Em **🎴 Montar baralho**, escolha de 10 a 30 prontas e dê um nome (em branco, o app chama de Baralho 1, Baralho 2…), ou complete um baralho que ainda tem vaga. Dá para salvar um rascunho. O 📢 Quadro avisa quando 10 palavras guardadas esperam em 📥 Completar palavras.',
          'No card 🎴 Montar baralho, as prontas fora de baralho ficam por letra, em ordem alfabética, com o semáforo e o tom (frágil ou firme). Ao lado da letra: quantas palavras e o % de acertos.',
          'Os baralhos vão para o **🧤 Porta-luvas**, no 🎛️ Painel, na prateleira 🔖 Achados, onde você estuda e faz o mini chefão.',
          'Em **🗂️ Meus baralhos**, no Diário, você renomeia, tira ou põe palavras e exclui um baralho. A palavra tirada volta para as prontas com todo o histórico e pode ir para outro baralho. Cada palavra sua fica em um baralho só.',
        ],
      },
      {
        id: 'compartilhar-baralho',
        title: '📤 Compartilhar um baralho',
        bullets: [
          'Na página do baralho, no 🧤 Porta-luvas, **📤 Compartilhar o baralho** tem dois passos: **1. Enviar a mensagem com a imagem**, um convite com a imagem do baralho e o link do app, e **2. Enviar o arquivo** do baralho (no computador, ele é baixado). Vão as palavras, frases, significados e traduções. Seu progresso, âncoras, imagens, gravações e onde você achou cada palavra ficam com você.',
          'Para carregar um baralho que você recebeu, salve o arquivo no aparelho e use **📂 Carregar baralho recebido**, em 🗂️ Meus baralhos, no Diário. O app mostra tudo antes de guardar: dá para trocar o nome e desmarcar palavras.',
          'O baralho entra nos 🔖 Achados e as palavras novas começam do zero. Palavra 📍 da rota usa o card da rota, mesmo de uma cidade em que você ainda não chegou. Palavra que você já tem no Diário vem desmarcada. Com menos de 10 marcadas, elas vão para as prontas, fora de baralho.',
        ],
      },
      {
        id: 'passeio',
        title: '🛣️ Fazer um passeio',
        bullets: [
          'Em **🛣️ Fazer um passeio**, cole um texto ou PDF em inglês (até 1.500 palavras) e dê um título (em branco, fica Passeio 1, Passeio 2…). O app tira as palavras que você já sabe ou estuda e mostra as novas: primeiro as que mais aparecem no texto, depois as que ele já traduz, depois as mais comuns. Escolha de 10 a 30: a quantidade se combina com **✨ Novas** e **📍 Da rota**. ✏️ abre o esqueleto do card para conferir, com 💾 Salvar, ▴ Recolher e ↻ Resetar. Elas viram o "<título> · baralho 1" na prateleira 🛣️ Passeios do Porta-luvas.',
          'As palavras do texto que você não escolher ficam nas **📋 Sobras** dele, para o próximo baralho do mesmo texto (nunca vão para os Achados). Palavra tirada de um baralho do Passeio também volta para as Sobras.',
        ],
      },
      {
        id: 'dicionario',
        title: '📖 Dicionário',
        bullets: [
          'Cada sentido que você já estuda mostra o semáforo com o tom e quando volta, a tradução da definição, quantos erros e acertos você teve e a cidade da palavra. Toque na ☆ para guardar o sentido nos ⭐ Favoritos, ou na 🚨 para mandá-lo para a 🔧 Oficina.',
          'Tocou numa palavra de um card e ela não está na rota nem na lojinha? No dicionário, use **📓 Guardar no Diário**: ela vai para **📥 Completar palavras** com a frase do card.',
        ],
      },
    ],
  },
  {
    id: 'constancia',
    title: '🔥 Constância',
    topics: [
      {
        id: 'calendario',
        title: '🔥 Calendário da sequência',
        bullets: [
          'O calendário no Início mostra a semana. Toque para ver o mês e use as setas para os meses anteriores.',
          '🏁 estudou · 🛞 o estepe salvou · 🏨 hotel · 🚩 sem estudo.',
          'O dia vale com **10 minutos de estudo** e pelo menos **1 exercício inteiro**: uma sessão de cards, uma aula, uma rodada de trilha ou um chefão.',
          'Embaixo do calendário aparece o que ainda falta para o dia valer e, em letra pequena, quantos 🛞 estepes e 🏨 dias de hotel você tem guardados (só quando há algum).',
        ],
      },
      {
        id: 'estepe',
        title: '🛞 Estepe',
        bullets: [
          `Compre na lojinha: ${fmt(SPARE_TIRE.price)} ⛽ cada, até ${SPARE_TIRE.max} guardados.`,
          'Ficou um dia sem estudar? No dia seguinte o app troca o pneu sozinho e a sequência continua.',
          'Dois dias seguidos sem estudo pedem dois estepes. O dia salvo mantém a sequência, mas não soma um dia.',
        ],
      },
      {
        id: 'recados',
        title: '🎉 Recados de incentivo',
        bullets: [
          'No fim de uma sessão pode aparecer um recado: sequência de dias, palavras aprendidas, km rodados, uma semana melhor que a anterior…',
          'No máximo um por sessão, e cada recado aparece uma vez só.',
        ],
      },
    ],
  },
  {
    id: 'progresso',
    title: '📊 Dashboard e avisos',
    topics: [
      {
        id: 'dashboard',
        title: '📊 Dashboard',
        bullets: [
          'Fica na barra de baixo. Todos os blocos começam fechados: toque no que quiser ver. Cada um tem um ⓘ com a explicação.',
          'As barras seguem a ordem do semáforo: vermelho, amarelo, verde.',
        ],
        sections: [
          {
            title: '🧭 Acumulado histórico',
            bullets: ['No topo da tela: tudo desde o primeiro dia.'],
          },
          {
            title: '🚦 Suas palavras e 🏷️ Por tema',
            bullets: [
              'Suas palavras por cor e, em Por tema, separadas por tema com o percentual de acertos (✔️). Cada palavra entra num tema só, o principal dela.',
              'Toque numa barra para ampliar: o amarelo e o verde se dividem em **frágil** (claro) e **firme** (escuro), com a legenda de quanto é frágil ou firme e quando essas palavras voltam. Toque de novo para voltar às três cores.',
            ],
          },
          {
            title: '🔥 Constância',
            bullets: [
              'Dias seguidos, dias de estudo, tempo total e o calendário das últimas 12 semanas (estudou, 🛞 estepe, 🏨 hotel, parado). Quanto mais km no dia, mais escuro o quadrado.',
              'Embaixo, maior sequência, estepes usados e dias de hotel, desde o primeiro dia, e quantos dias das 12 semanas tiveram estudo.',
              '**Recomeço:** se você ficar 14 dias ou mais sem estudar (sem estepe nem hotel), o percentual de dias com estudo volta a contar do dia da sua volta. Nada é apagado.',
            ],
          },
          {
            title: '⏱️ Tempo de estudo',
            bullets: [
              'Minutos dos últimos 7 dias, com uma linha tracejada na sua média histórica e as duas médias embaixo.',
              'As médias contam só os dias em que você estudou. Toque no gráfico para ver o valor da média.',
            ],
          },
          {
            title: '📅 Revisões dos próximos dias',
            bullets: [
              'A coluna de hoje mostra em tom claro as revisões que não cabem na meta. Elas somam, também em tom claro, na coluna de amanhã.',
              'Toque numa barra para ver quantas revisões do dia vêm de cada cidade, prateleira da lojinha ou trilha (sem mostrar as palavras).',
              '**30 dias** e **60 dias** trocam as barras por um calendário: cada quadrado é um dia, e quanto mais escuro, mais revisões. Toque num quadrado para ver a data, quantos dias faltam e de onde vêm as revisões.',
              'No fim, o total de palavras que só voltam depois desse prazo.',
            ],
          },
          {
            title: '🎯 Acertos',
            bullets: [
              'Suas notas (Errei, Difícil, Bom, Fácil e Super Fácil) em barras: histórico × últimos 30 dias de estudo (dias parados ficam de fora).',
              'Embaixo, o total de cada nota desde o começo e os acertos, respostas e uso da tradução dos últimos 30 dias de estudo.',
            ],
          },
          {
            title: '🔍 Padrões de erros',
            bullets: [
              'Os erros de gramática e de ortografia nas provas e no dia a dia, lado a lado em barras (em % dos erros de cada lado).',
              'Mostra o erro mais frequente para treinar antes da próxima prova e, em cada tipo, os últimos erros e o atalho para treinar.',
            ],
          },
          {
            title: '🧗 Palavras mais difíceis',
            bullets: [
              'Até 30, separadas por tema. No topo fica o tema com a palavra 🔴 de mais erros, tenha ele uma palavra ou várias; no empate, vale a segunda palavra, depois o tema com mais palavras e a ordem alfabética.',
              'Dentro do tema, as 🔴 vêm primeiro e depois as com mais erros.',
              'Erros de forma ficam de fora.',
            ],
          },
          {
            title: '📚 Tamanho do vocabulário',
            bullets: [
              'Quantas palavras, cards e frases o app traz (mapa por trecho, lojinha por prateleira e Autoescola) e, se você tiver, os seus cards do 🧤 Porta-luvas e do 📻 Rádio.',
              'Os números crescem sozinhos com cada cidade ou pacote novo.',
            ],
          },
          {
            title: '⛽ Extrato do combustível',
            bullets: [
              'Entradas (km do estudo, chefões, aduanas, gabaritos, rival, hotel) e saídas (pacotes, ditados, estepes, vouchers) por tipo, com os lançamentos de cada dia.',
              'Escolha o período nos botões; o saldo no fim de um período que termina hoje é o mesmo ⛽ do Início.',
            ],
          },
          {
            title: '📝 Provas',
            bullets: [
              'Cada prova mostra as notas até passar, as refeitas, as datas e a média geral. A prova que você deixou no meio (🚪) conta como tentativa, mas fica fora da média.',
              'Só a melhor nota ganha cor: verde se passou, vermelha se ainda não. A data da melhor nota só aparece quando é diferente da data da vitória (ou da última prova).',
              'Nas trilhas aparecem a melhor nota e a data em que você venceu.',
              'Os chefões das cidades aparecem com o número da cidade e ficam separados por nível (A1 · Brasil etc.); cada nível aparece quando você vence o primeiro chefão dele (ou passa na Aduana pelo nivelamento), e o chefão que você está tentando fica no topo.',
              'Os mini chefões dos pacotes ficam no retrátil próprio 🏪 Lojinha, abaixo das trilhas.',
            ],
          },
          {
            title: '💎 Platina',
            bullets: [
              `Ouro (70% ou mais) em todas as provas da viagem e da Autoescola: chefões das cidades, Aduanas, Chefão Final, chefões da Autoescola (CNH e trilhas), baralhos do 🕵️ ${GUESS_GAME} (🥇 = 210 de 300) e mini chefões da lojinha (todos os pacotes; pacote novo aumenta a conta).`,
              'Toque nas linhas das trilhas e da lojinha para ver cada prova. Oficina, Zé Ferrugem e Rádio não contam.',
              'Conquistada, não se perde mais.',
            ],
          },
          {
            title: '💯 Zerar o app',
            bullets: [
              '100% em todas as provas do app, valendo a melhor nota de cada uma.',
              'Os blocos pesam 60% (Viagem), 25% (Autoescola e trilhas) e 15% (Lojinha); dentro de cada um, cada prova pesa pelo número de perguntas. Toque num bloco para ver as provas mais perto dos 100%.',
              'Chegando a 100%, você ganha o título 🌟 Lenda da Estrada, que fica para sempre.',
            ],
          },
          {
            title: '🗓️ Relatório por período',
            bullets: ['Mensal e anual, comparando com o período anterior.'],
          },
        ],
      },
      {
        id: 'avisos',
        title: '📢 Quadro de avisos',
        bullets: [
          'No Início, logo abaixo dos números da viagem. Mostra o aviso mais urgente; "Mais N avisos" abre os outros.',
          `Ordem: ❗ Atenção (versão nova pronta, chefão, Aduana, seguro, Google Drive, instalar o app), 🎉 Abriu (cidade, peça nova, desafio que chegou na hora recomendada, prateleira da lojinha, baralho do ${GUESS_GAME}), ⏰ Lembrete e 📰 Novidade do app.`,
          'Lembretes: IPA ou Números 5 dias sem treino com 5 revisões vencidas; desafio de Gramática, Ditado ou Direções começado e parado há 7 dias; Oficina e Zé Ferrugem.',
          'OK (ou o botão do aviso) tira o aviso. O que abriu e as novidades não voltam; lembretes voltam depois de 3, 6 e 12 dias se o motivo continuar. No máximo 1 lembrete novo por dia.',
          'O aviso some sozinho quando deixa de fazer sentido. O quadro só aparece com o app aberto: não há notificação no celular.',
          'O app se atualiza sozinho: com internet, a versão nova baixa sem atrapalhar e entra na próxima vez que você abrir o app. Quando ela estiver pronta, o aviso 🆙 deixa atualizar na hora, sem perder nada.',
          'Instalar o app: Ajustes → 📘 Ajuda → 📲 Instalar o app, com os passos do iPhone (Safari e Chrome), do Android e do computador.',
        ],
      },
      {
        id: 'compartilhar',
        title: '📤 Compartilhar',
        bullets: [
          'O app cria imagens prontas para o WhatsApp ou o Instagram, com o link do WordTrip.',
          'Dá para compartilhar o cartão-postal de cada chefão (na vitória ou depois, no 📋 Roteiro), o resumo da semana (no Dashboard), as conquistas das trilhas (na página de cada uma), a 💎 Platina e a 🌟 Lenda da Estrada.',
        ],
      },
    ],
  },
  {
    id: 'ajustes',
    title: '⚙️ Ajustes',
    topics: [
      {
        id: 'viajante',
        title: '🚐 Viajante e motorhome',
        bullets: [
          'Seu nome, a cidade de partida, o nome do motorhome, o personagem e o pet. Nome do viajante ou do pet em branco volta para o nome padrão.',
          'A cidade de partida não pode ser um destino da rota: se for, o app pede um bairro dela ou outra cidade.',
          ...(newLook ? [
            '**A equipe da viagem:** motorista, copiloto e até dois pets. Só o motorista é obrigatório. Toque em **🎮 Escolher** para trocar e em **👥 Conhecer** para ver a história de cada um.',
            'O copiloto e os pets podem ter o nome que você quiser. No Início, toque na foto para usar uma foto sua e uma do seu pet.',
            'Trocar a equipe não muda nada no seu progresso.',
          ] : []),
        ],
      },
      {
        id: 'estudo',
        title: '📚 Estudo',
        bullets: [
          '**⏱️ Meta de estudo por dia:** em minutos. Aparece no Plano de hoje ("12 de 30 min").',
          '**Cards por dia:** de 10 a 100 (padrão 15). A divisão está em Os cards → A sessão do dia.',
          '**🌱 Modo iniciante:** a tradução da definição já vem aberta e não desconta. Vem ligado nos três primeiros níveis.',
          '**🅿️ Pomodoro:** 25 min de estudo e 5 de pausa (15 a cada 4 trechos). Vem ligado para metas acima de 30 min, e o cronômetro só conta o estudo de verdade.',
        ],
      },
      {
        id: 'lembretes',
        title: '⏲️ Lembretes na agenda',
        bullets: [
          'O app funciona sem servidor e sem internet, por isso não consegue tocar o celular sozinho. Os lembretes vão para a agenda do próprio celular.',
          'Escolha o horário da manhã e da noite (padrão 6h e 23h). No Android, toque nos dois botões do Google Agenda e salve cada evento. No iPhone, baixe o arquivo .ics e toque em Adicionar tudo.',
          'A agenda não sabe se você já estudou: o aviso da noite toca todo dia. Se a sequência de hoje já estiver garantida, é só ignorar.',
          'Para mudar ou tirar, edite ou apague os eventos "WordTrip" na agenda.',
        ],
      },
      {
        id: 'aparencia',
        title: '🎨 Aparência, sotaque e sons',
        bullets: [
          '**Tema:** automático, claro ou escuro.',
          '**Sotaque principal:** americano ou britânico. Define o áudio e o primeiro IPA mostrado.',
          '**Vozes:** feminina ou masculina para cada sotaque (padrão: americana feminina e britânica masculina). As vozes vêm do aparelho. Se uma voz não soar em 3 segundos, o app tenta outra; se continuar mudo, confira o volume e se a voz do idioma está instalada no aparelho.',
          '**Velocidade da fala:** ajusta o segundo botão de áudio. O padrão é 0,5 (🐢); acima de 1, ele vira 🐆.',
          '**Sons:** efeitos de acerto e erro.',
        ],
      },
      {
        id: 'seguro',
        title: '🛡️ Seguro da viagem',
        bullets: [
          'Fica em Ajustes. A ficha no topo mostra a cidade, as palavras, o último estudo e quando a viagem foi guardada fora do aparelho. Confira antes de confiar.',
          '**Guardar num arquivo:** salva a viagem toda. **Abrir um arquivo de seguro** mostra o que há nele, quando foi salvo, e compara com a viagem do aparelho antes de trocar. O nome do arquivo tem o dia e a hora.',
          '**Cópias da viagem:** o app guarda sozinho as 5 últimas neste aparelho (uma por dia ao abrir e uma antes de qualquer troca). Tocou errado? Use Voltar; a viagem de agora também vira cópia.',
          'As cópias ficam no aparelho: apagar o app ou limpar os dados do navegador apaga as cópias também. Contra isso, só o arquivo ou o Google Drive.',
          '**No iPhone, o ícone e o navegador guardam viagens separadas.** Estude e guarde sempre pelo mesmo lugar. Apagar o ícone apaga a viagem dele.',
          'Num aparelho novo, toque em **Já tenho uma viagem** na primeira tela. Se ainda houver cópias no aparelho, elas aparecem sozinhas.',
          'O app lembra de guardar a viagem (semanal; dá para mudar ou desligar em Lembretes).',
          'Atualizar o app não apaga nada. Limpar os dados do navegador, desinstalar ou, no iPhone, ficar 7 dias sem abrir fora da tela inicial pode apagar.',
          'Se uma tela travar, o app mostra **🛠️ Esta tela travou** com o erro e botões para voltar. **🧹 Atualizar o app** baixa de novo a versão mais nova sem apagar cards, km nem o seguro.',
        ],
      },
      {
        id: 'drive',
        title: '☁️ Google Drive',
        bullets: [
          'Em Ajustes → 🛡️ Seguro da viagem, toque em **Guardar no meu Google Drive** e entre com a sua conta Google.',
          'A viagem fica numa pasta escondida do seu Drive. O app não vê os seus outros arquivos. A Política de Privacidade está no fim de ℹ️ Sobre.',
          'Sincroniza sozinho ao abrir e ao sair. Quando o login expira (cerca de 1 hora), basta um toque no cartão do Início.',
          'Aparelho novo: toque em **Já tenho uma viagem** e depois em **Procurar no meu Google Drive**.',
          '**Estudou em dois aparelhos? O app junta os dois,** sem você escolher um lado: chefões, respostas, músicas, baralhos, compras e km se somam. Um cartão conta o que veio de cada um.',
          'Respondeu a mesma palavra nos dois? Vale a resposta mais recente. Editou o mesmo card ou baralho nos dois? Fica a edição mais recente, e a outra está em Cópias da viagem.',
          '**Desfazer:** este aparelho volta a ter só o que era dele, e o Drive fica desligado nele. O que está no Drive e no outro aparelho não muda.',
          'Se a viagem do Drive for de outro cadastro, o app não mistura: mostra as duas e pergunta qual abrir.',
          'Abrir um arquivo ou voltar a uma cópia também desliga o Drive neste aparelho, para a viagem antiga não ir por cima da nova. Ao ligar de novo, os progressos se juntam.',
        ],
      },
      {
        id: 'gravacoes',
        title: '🎙️ Suas gravações',
        bullets: [
          'Mostra quantas gravações você tem e o espaço que ocupam, e deixa apagar todas.',
          'No celular, dá para compartilhar os áudios direto para o WhatsApp.',
          '**Baixar tudo em .zip** guarda uma cópia, e **Carregar um .zip** traz de volta. O passo a passo está em 📱 Levar tudo para outro celular.',
          'O nome de cada gravação leva o código do card, e assim ela volta sozinha para o lugar certo. Não mude os nomes dos arquivos.',
          'Se já houver gravações no card, o app junta: a mais antiga fica como primeira e a mais nova como a mais recente.',
        ],
      },
      {
        id: 'imagens',
        title: '📷 Suas imagens',
        bullets: [
          'Mostra quantas imagens você pôs nos cards e nas cartas do 🕵️ jogo de adivinhar, e o espaço que ocupam, e deixa apagar todas.',
          'Elas ficam só neste aparelho: não vão para o seguro nem para o Drive.',
          '**Baixar tudo em .zip** guarda uma cópia, e **Carregar um .zip** traz de volta. O passo a passo está em 📱 Levar tudo para outro celular.',
          'O nome de cada imagem leva o código do card, e assim ela volta sozinha para o lugar certo. Não mude os nomes dos arquivos.',
        ],
      },
      {
        id: 'outro-celular',
        title: '📱 Levar tudo para outro celular',
        bullets: [
          'São até 3 arquivos: o **seguro** (palavras, progresso, Diário e tudo da viagem), o .zip das **gravações** e o .zip das **imagens**. As gravações e as imagens não vão no seguro.',
          '**1. No celular antigo, salve o seguro:** Ajustes → 🛡️ Seguro da viagem → Guardar num arquivo. Se você usa o Google Drive, basta Guardar agora.',
          '**2. Ainda no antigo, baixe os .zip:** Ajustes → 🎙️ Suas gravações → Baixar tudo em .zip. Faça o mesmo em 📷 Suas imagens.',
          '**3. Passe os arquivos para o novo:** eles ficam na pasta de downloads. Mande pelo Google Drive, por e-mail ou pelo WhatsApp, como documento. Não abra os .zip nem mude os nomes de dentro.',
          '**4. No celular novo, carregue primeiro o seguro:** abra o WordTrip e, na primeira tela, toque em Já tenho uma viagem. Abra o arquivo ou procure no Google Drive.',
          '**5. Depois, carregue os .zip:** Ajustes → 🎙️ Suas gravações → Carregar um .zip, e o mesmo em 📷 Suas imagens. Cada arquivo leva o código do card no nome e volta sozinho para o lugar.',
          'O seguro vem antes porque as palavras que você criou precisam já estar no app para receber a gravação e a imagem.',
          'Só apague o app do celular antigo depois de conferir tudo no novo.',
          'O .zip de gravações baixado antes da versão 1.168 não tem o código do card. Baixe outro.',
        ],
      },
      {
        id: 'exportar',
        title: '📤 Exportar dados',
        bullets: [
          'Abre depois do chefão de Fernando de Noronha.',
          '**Planilha (CSV):** uma linha por palavra, para o Excel ou o Google Planilhas.',
          '**SQL:** todas as tabelas do app, para praticar consultas no DB Browser for SQLite.',
          'A exportação não substitui o seguro.',
        ],
      },
      {
        id: 'sobre',
        title: 'ℹ️ Sobre o WordTrip',
        bullets: [
          'Uma página com tudo o que o app oferece: quantas palavras, cards e frases, as cidades de cada trecho, as trilhas da Autoescola, a lojinha, o Porta-luvas e o Rádio.',
          'Ela abre o cadastro e fica sempre à mão: na pílula **ℹ️ Sobre** da capa do Início e em Ajustes → 📘 Ajuda.',
        ],
      },
      {
        id: 'sugestoes',
        title: '💡 Sugestões',
        bullets: [
          'Um formulário rápido para contar um erro, uma tradução estranha ou uma ideia.',
          'Todas as sugestões são lidas.',
        ],
      },
    ],
  },
]

/** How each course words a topic. */
const inCourse = byLanguage<(topic: ManualTopic) => ManualTopic>({ en: (topic) => topic, es: inSpanish, fr: inFrench, it: inItalian })

export const MANUAL = ENGLISH_MANUAL.map((group) => ({ ...group, topics: group.topics.map(inCourse) }))

/** The id a topic gets on the screen (also its anchor). */
export const topicId = (group: ManualGroup, topic: ManualTopic) => `${group.id}-${topic.id}`

export const SUMMARY_ID = 'resumo'

/** The id of a topic's sub-topic fold: "progresso-dashboard--2". */
export const sectionId = (topic: string, index: number) => `${topic}--${index}`

/**
 * Everything the search can find: the summary, every topic and every sub-topic, with its plain
 * text. A topic's entry holds only its own text; each sub-topic is an entry of its own, so the
 * search opens the fold that holds the words.
 */
export function manualEntries(): ManualEntry[] {
  const summary: ManualEntry = { id: SUMMARY_ID, path: ['📌 Em resumo'], text: INTRO.map((i) => i.text).join('\n') }
  return [summary, ...MANUAL.flatMap((group) => group.topics.flatMap((topic) => {
    const id = topicId(group, topic)
    const own: ManualEntry = {
      id,
      path: [group.title, topic.title],
      text: plain([
        topic.title,
        topic.intro,
        topic.widget === 'legs' ? LEGS.map((l) => `${l.cefr} ${l.name}: ${l.places}`).join('\n') : '',
        ...topic.bullets,
        topic.outro,
        topic.table?.rows.map((r) => r.join(' ')).join('\n'),
      ].filter(Boolean).join('\n')),
    }
    const sections = (topic.sections ?? []).map((section, i): ManualEntry => ({
      id: sectionId(id, i),
      path: [group.title, topic.title, section.title],
      text: plain([section.title, ...section.bullets].join('\n')),
    }))
    return [own, ...sections]
  }))]
}
