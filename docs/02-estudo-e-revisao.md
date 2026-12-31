# 02 · Estudo e revisão

Código principal: `src/study/` (scheduler, scoring, answer, session, examples, grammarTip,
dialogue, speech, pomodoro, activeTime, practice) e `src/screens/Study.tsx`.

## O card de estudo

Um `StudyCard` (tabela `cards`) tem id `${senseId}#meaning`, nasce **só quando o sentido é
respondido pela primeira vez** e guarda o cartão FSRS, o modo de resposta (`choice` ou `typing`),
as sequências que trocam o modo, a origem (`route`, `side-trip`, `explorer`, `pack`) e as frases já
vistas na rodada (`seenExamples`).

**Antes de responder:** selos (semáforo com o tom, "🟡 frágil" ou "🟢 firme"; o 🔴 fica só com o emoji; classe gramatical ou "💬 frase do dia a dia", tempo
verbal da frase, "nova", "🧤 Porta-luvas" / "📻 Rádio" / "📓 Diário" (palavra do aluno, pelo lugar onde ela está), "🏪 Lojinha"; sempre numa linha só: se não couberem, a letra diminui até caber), a definição em inglês com 🔊 e 🐢/🐆 na frente, a frase com
lacuna e os botões **Traduzir** (abre a definição em português), **Dica** (mostra a primeira letra
de cada palavra: `w____`) e, em card novo de múltipla escolha, **Já sei**. Cada palavra da frase e
da definição pode ser tocada para abrir o Dicionário num popup.

**Depois de responder (tudo na mesma tela):** tarja de certo/quase/errado; 💡 dica gramatical se
errou; âncora da Oficina (se houver); o quadro da palavra (`WordHero`), com uma
faixa de ícones sempre no mesmo lugar (🔊 e 🐢/🐆 à esquerda; ☆ 🚨 🖌️ à direita) e, embaixo, a palavra, o IPA do sotaque e a
tradução, cada um numa linha: a letra diminui até caber e só um texto longo demais usa 2 linhas (`OneLine` com `wrap`). Com 📷 imagem do aluno (docs/04), a miniatura de 84 px fica à direita desses textos e o toque amplia; nunca aparece antes de responder nem nas provas. ☆ favorito, 🚨 (apagada; acesa = "tenho dificuldade", manda a palavra para a Oficina, docs/04) e 🖌️ (apagado; aceso = card na 🖌️ Funilaria para personalizar, docs/04; no meio do estudo ele só marca, nunca tira o aluno do card). Depois, a frase completa com tradução e o significado, com 🔊 e 🐢/🐆 ao lado de cada título; o bloco retrátil **Mais sobre
a palavra** (primeiro a origem em pílulas, numa linha só: "📍 Salvador · A1 · 5/80", a prateleira e o pacote "🧃 Básicos · 👕 Roupas 1 · Moda", "🃏 Palavras-coringa · Desafio 2: take" ou, nas palavras do aluno, "🧤 Porta-luvas · 🔖 Achados · <baralho>", "📻 Rádio · <música>" ou "📓 Diário de bordo · achada em: …" (`ownWordOrigin`); só texto, sem atalho, para não tirar o aluno do estudo; depois o outro sotaque e, no curso de espanhol, logo abaixo dele a palavra em inglês (`OtherPronunciation`), sempre na ordem 🔊 🐢, bandeira, palavra, IPA; nota de uso, "Também valem", conjugação dos verbos, plural dos substantivos que fogem da regra, comparação dos adjetivos, sinônimos e
antônimo num bloco com 🔊, 🐢/🐆, IPA e tradução (`RelatedWords`), 🎙️ Treinar a pronúncia); os quatro botões de nota; e o rodapé fixo
com "Volta em…" e **Continuar** (a cor nova fica só no selo do topo). O app lembra se o aluno prefere esse bloco aberto
(`localStorage`). O selo do semáforo no topo do card também passa a mostrar a cor e o tom novos
(ex.: de "🟡 firme" para "🟢 frágil"), acompanhando a nota escolhida.

O áudio da resposta toca sozinho depois do efeito sonoro. Heterônimos (*live*, *read*, *lead*,
*tear*, *wind*, *wound*, *bow*) são enviados à voz com grafia alternativa conforme o IPA
(`sayAs` em `speech.ts`). "a.m./p.m." são lidos como letras, sem pausa. Palavras em caixa alta que o
  leitor soletraria (LORD, GOD, I AM, EXIT, STOP, SALE…) vão para a voz em minúsculas (`CAPITALS`).

### Frases que mudam

`pickExample`: cada aparição (nova ou revisão) usa uma frase ainda não vista na rodada; quando
todas foram vistas, começa outra rodada sem repetir a última. O chefão também sorteia a frase.

### Múltipla escolha → escrita

- Todo card começa em **múltipla escolha** (4 opções). As 3 erradas vêm da mesma classe
  gramatical e **na mesma forma da resposta** (se a resposta é *wants*, as erradas também têm
  -s; `formSlot`/`inSlot`). Frases do dia a dia trazem suas próprias opções erradas (`wrong`).
- Card **nunca digitado certo**: **1 acerto com nota ≥ 7** (Bom ou Fácil) → passa à **escrita**.
  É a contraprova: quem marcou Fácil na 1ª vez digita na próxima (~10 dias), e não só depois do 🟢.
- **🟢 exige digitar certo** (`typedRight`, `capUntyped`): sem nenhum acerto digitado, o intervalo
  é cortado em **20 dias** (`UNTYPED_MAX_DAYS`, ainda 🟡) e o card passa à escrita. Erro de forma
  (-s/-ed) na escrita conta como Difícil, erro real como Errei.
- **2 erros seguidos na escrita** → volta à múltipla escolha; um card que já foi digitado certo
  precisa de **2 acertos seguidos com nota ≥ 7** para voltar à escrita.
- **Já sei** (só card novo): troca para escrita; se acertar exato sem tradução e sem dica, aplica
  FSRS "Easy" e o card já fica em escrita (conta como digitado certo), com revisão bem mais distante.

**Teclado:** no celular, nenhum campo de resposta (card, mini-diálogo, provas, Oficina, Números, Gramática) ganha o foco
sozinho, para o teclado não cobrir o card antes da leitura. No computador (mouse), o foco continua (`answerFocus.ts`).

## 🧪 Avaliação automática (`autoGrade.ts`)

Teste em andamento: chave em Ajustes, **ligada por padrão** (`settings.autoGrade`, indefinido =
ligado). Se aprovada, vira o único modo e os botões saem. Ligada:

- **Card:** campo de digitar sempre visível; **Traduzir**, **Dica** e **Ver alternativas**. Abrir as
  alternativas troca o campo pelas 4 opções e não fecha mais. Não existe **Já sei** (digitar é o
  "já sei") nem a troca escolha → escrita: o modo de cada resposta é o que o aluno usou. Texto
  abaixo das ajudas: no card novo, "se não souber, use as ajudas" (não incentivar chute: acertar
  chutando adia demais a volta); nos passos de aprendizado, "abrir as alternativas vale no máximo
  Bom"; na revisão, "abrir as alternativas vale no máximo Difícil".
- **Nota:** começa em **Fácil** se digitou, **Bom** se abriu as alternativas no card novo ou nos
  passos de aprendizado, e **Difícil** se abriu as alternativas numa **revisão** (card já aprendido,
  estado FSRS Review, 🟡 ou 🟢: ali o objetivo é lembrar sozinho, então a palavra volta mais cedo);
  cada ajuda
  (Traduzir, Dica, typo "Quase!") desce um degrau, até **Difícil**. Errou = **Errei**; erro de forma
  = **Difícil**. **Difícil na revisão com ajuda ou alternativas** (não o erro de forma) encurta o
  prazo: o FSRS puro ainda esticaria (🟢 de 60 dias voltaria em ~4 meses), então a palavra volta em
  **1/4 do prazo anterior, entre 2 e 20 dias** (🟡), e a estabilidade cai para esse prazo
  (`shrinkAfterHardReview`, `HARD_REVIEW` em `scheduler.ts`; não vale no mesmo dia). Notas gravadas: Super Fácil 10, Fácil 9, Bom 8, Difícil 5, Errei 2.
- **Super Fácil:** só card novo, digitado exato sem nenhuma ajuda, e nunca no modo iniciante nem
  em frase do dia a dia (o português já aparece). `applySuperEasy`: estado Review com intervalo
  sorteado de **21 a 30 dias** (🟢) e estabilidade igual ao intervalo; conta como digitado certo.
- **Mini-diálogo:** começa em Fácil se as lacunas eram digitadas, Bom se eram de escolher; ajudas e
  typo descem; qualquer fala errada = Errei. Sem Super Fácil.
- Depois de responder aparece "Nota: X · motivo" no lugar dos botões.
- **Trilha dos 🔢 Números:** a mesma chave vale nos treinos dos desafios (ver docs/04).
- O `ReviewEntry` grava `autoGraded` e `openedOptions`; `knownShortcut` marca o Super Fácil.
- Tudo o mais segue igual: 🟢 só com acerto digitado (`capUntyped`), regra do mesmo dia, Oficina,
  chefões e provas (que já não usam botões).

Desligada, vale o resto desta página (botões, Já sei, escolha → escrita).

## Respostas aceitas (`src/study/answer.ts`)

- Normaliza caixa, espaços, apóstrofo curvo e pontuação final.
- Valem como iguais: **contrações** por extenso (*I'm* = *I am*, *can't* = *cannot*), **grafia
  britânica** (*colour*, *favourite*, *centre*…), e as alternativas cadastradas no exemplo
  (`accepted`).
- **Plural só quando a frase obriga** (`src/study/number.ts`): se a resposta é o plural de um
  substantivo e nada na frase impede o singular (*I play soccer with my ____*), o singular também
  vale, aplicado a todo o conteúdo ao carregar. A frase obriga o plural com número, *these/those*,
  *many/some/all*, verbo concordando (*are*, *live*, *they*), ou substantivo sem artigo (*We visit
  new ____*). Palavras de comida podem ser massa (*onion*), então sem artigo não contam.
- **Resposta de uma palavra precisa ser exata.** Letra trocada é erro (o card vai para 🔴).
- **Resposta de várias palavras:** perdoa uma letra trocada (distância 1) numa palavra de 5+
  letras, marcando como **typo** ("Quase!"), mas **nunca** quando: a palavra é verbo (qualquer
  forma de `VERB_FORMS`), o erro só tira/põe um -s ou -d final, ou o erro vira outra palavra real
  (*then/than*, *were/where*… lista `REAL_WORDS`).
- **Responder em branco** (`looksLikeSlip`, `BlankAnswerPopup`): se nada foi escrito e nenhuma ajuda
  (Traduzir, Dica) foi pedida, o app pergunta antes de avaliar como Errei: "Voltar ao card" ou
  "Continuar como Errei". Vale nos cards, nos mini-diálogos e nos ditados (no ditado, sempre que
  estiver em branco). Com alguma ajuda pedida, conta direto como Errei. Vale também em **toda prova e
  todo exercício de digitar** (`useBlankGuard`: chefões, Aduana, Chefão Final, nivelamento, mini
  chefões, Números, Gramática, Oficina, rival, favoritos): "Voltar à pergunta" ou "Continuar sem
  responder".
- Na múltipla escolha não existe typo: opção diferente é erro.
- Quando o aluno acerta, "Também valem" lista as outras respostas aceitas.

## Dica gramatical depois do erro (`grammarTip.ts`)

Só nas lições (nunca nas provas). Compara o que foi digitado com a forma pedida e explica:
3ª pessoa (+s), passado regular (+ed) ou irregular, particípio, -ing, plural (regular ou
irregular), "aqui fica sem -s", "aqui vai a forma base", ou "atenção à ortografia" (com as letras
que faltaram destacadas, `letterDiff`). Se for outra palavra, não mostra dica.

## Erro de forma (`errorKind.ts`, `isFormError`)

Toda resposta errada (lições e provas) grava o **tipo do erro** no `ReviewEntry` (`errorKind`):
3ª pessoa sem -s, -s onde não vai, -ed, irregular, particípio, -ing, plural, singular, forma base,
ortografia ou palavra trocada. Os tipos de gramática (os que têm assunto na Gramática) são **erro
de forma**: a palavra certa na forma errada. Só conta quando o que foi escrito é a mesma palavra
(outra forma dela, ou regularizada: *goed*); outra palavra, como uma opção errada (*snowboards* no
lugar de *does*), é erro real. Nas lições, erro de forma:
- continua aparecendo como errado (tarja vermelha, dica), com a frase "Você sabia a palavra e errou
  só a forma: conta como Difícil e não vai para a Oficina";
- começa em **Difícil** e a nota fica no máximo **6** (Difícil → FSRS Hard, sem 🔴); o aluno ainda
  pode escolher Errei;
- não conta para a Oficina nem para as Palavras mais difíceis; alimenta o 🩺 Reforço sob medida
  (docs/04).
Nas provas o erro de forma continua valendo como erro (nota, FSRS Again), mas também fica fora da
Oficina.

## Sinônimo do card (`synonym.ts`, `isCardSynonym`)

Só nas lições (cards de estudo). Se a resposta errada é um dos **sinônimos cadastrados no card**
(*client* no card de *customer*), escrito exatamente como está lá ou na forma que a frase pede
(*clients* no lugar de *customers*, *asked* no lugar de *invited*), a pessoa sabia a ideia:
- tarja amarela, sem som de erro: "Quase! … é um sinônimo. O card pede …";
- conta como **Difícil**; numa revisão, volta em **1/4 do prazo anterior** (2 a 20 dias), como o
  Difícil por ajuda;
- não vai para a Oficina nem para as Palavras mais difíceis, e não conta como "digitou certo" para o
  🟢. Grava `errorKind: 'synonym'` e `correct: false` (nos relatórios de acertos segue como não acerto).

Sinônimo com letra trocada é erro. Nas **provas** nada muda: só vale a palavra do card e as
alternativas cadastradas (`accepted`).

## Nota e FSRS (`scoring.ts`, `scheduler.ts`)

- Quatro botões: **Errei (2) · Difícil (5) · Bom (8) · Fácil (10)**. Sem números visíveis.
- O botão do **último acerto** já vem marcado (memória da visita); erro começa em Errei (erro de
  forma, em Difícil).
- Nota final = nota escolhida − **typo 2** − **tradução 3** − **dica 2**, limitada a 0–10; resposta
  errada fica no máximo **3** (erro de forma: **6**). Se o desconto muda a faixa, aparece um aviso discreto embaixo dos
  botões. Os botões Traduzir e Dica não mostram desconto.
- **Modo iniciante** (`beginnerMode`): a tradução da definição já vem aberta e não desconta.
  Frases do dia a dia mostram sempre a situação em português, sem desconto.
- Faixas → rating do FSRS: 0–3 Again, 4–6 Hard, 7–8 Good, 9–10 Easy. ts-fsrs com `enable_fuzz`.
- Card que volta em menos de 15 minutos (passos de aprendizado) é repetido no fim da mesma sessão.
- **Repetição no mesmo dia** (`effectiveRating`): se o card já foi respondido hoje (dia do
  calendário), um card já em Review que acerta **não mexe na agenda**; errar conta normalmente. Nos
  passos de aprendizado (ou reaprendizado), Fácil vira Good. Assim Revisões e Revisitar repetidos
  não pintam 🟢 sem a passagem do tempo (medido: 3 Fáceis numa tarde levavam 11 → 25+ dias). Nada
  muda na tela; o `ReviewEntry`, os km e o dia contam igual.
- Cada resposta grava um `ReviewEntry` (nota dada, nota final, certo, typo, tradução, dica, Já sei,
  duração) e soma no dia (`days`): cards, novas e km.

## Semáforo (`lightOf`)

| Estado | Regra |
|---|---|
| sem cor | card nunca respondido (FSRS `New`) |
| 🔴 Descobrindo | última resposta errada (`missed`), até o próximo acerto |
| 🟡 Aprendendo | acertou; intervalo < 21 dias (1º acerto já é 🟡) |
| 🟢 Aprendido | estado Review com intervalo ≥ 21 dias (`LEARNED_DAYS`); só depois de um acerto digitado |

**Tons (`toneOf`, em `src/study/lights.ts`):** 🟡 e 🟢 se dividem em **frágil** e **firme** pelo
intervalo: 🟡 frágil até 7 dias, 🟡 firme de 8 a 20 (`FIRM_DAYS`), 🟢 frágil de 21 a 59, 🟢 firme a
partir de 60 (`GREEN_FIRM_DAYS`). É só informação: não muda nenhuma regra (chefões, metas).
Aparece no selo do card de estudo ("🟡 frágil"), nos cards dos 🔢 Números, no Dicionário e na tela do card
("🟡 frágil · volta em 5 dias", sem o nome do estado) e nas barras do semáforo (ao tocar).

Cartões antigos sem o campo `missed` usam a regra antiga (não-Review = 🔴) até a próxima
resposta. **Para chefões e mini chefões conta todo card 🟡 ou 🟢** (`countsForBoss`), exatamente o
que a tela mostra.

## Meta diária e sessões (`session.ts`)

- Meta = **cards por dia** (`cardsPerDay`, padrão 15, ajustável de 10 a 100 no cadastro e em
  Ajustes). **70% revisões** (arredondado para baixo) e o resto **novas**: 15 → 10 + 5.
- **A revisão vence num dia, não numa hora** (`dueReviews` usa `endOfDay`): tudo que vence até
  23:59 de hoje, mais as atrasadas, já está no Plano de hoje desde a manhã; Plano e Dashboard
  contam o mesmo. O plano só cresce durante o dia com uma palavra errada que ficou para minutos
  depois (o usuário saiu da sessão antes de ela voltar), venha de onde vier (sessão do dia,
  pacote, Revisitar, 🔁 Revisões).
- Revisões entram por **maior risco de esquecer** (menor retrievability). As que não cabem ficam
  para o dia seguinte. O risco decide **quais** entram; a **ordem** é sorteada a cada entrada
  (`shuffled`; na Só revisão, em grupos de 20 para as mais urgentes ficarem na frente,
  `shuffledInBlocks`). A data das revisões não muda. O último card visto não abre a sessão
  seguinte, a não ser que só reste ele (`notFirst`; vale para todas as sessões).
- **Sair sem Continuar** (`pendingAnswer.ts`): depois de ver a resposta, sair da tela grava a nota
  já obtida, como se fosse Continuar. Se o celular fechar o app, a nota fica no aparelho e é gravada
  na próxima abertura. A mesma resposta nunca conta duas vezes. Vale nos cards, mini-diálogos e
  passagens; nos ditados não.
- **Só a revisão de um card vencido hoje gasta vaga** (`usesReviewSlot`, contada em
  `days.dueReviewsDone`): card já estudado, vencido até o fim do dia e ainda não respondido hoje.
  Treinar cards não vencidos (Revisitar, 🔁 Revisões) e repetir um erro na mesma sessão não tiram
  vaga. Dias salvos antes da 1.62 não têm o campo: vale a conta antiga (cards − novas).
- Vaga de revisão sobrando vira palavra nova, até no máximo **metade da meta** (`newCap`).
- **Fila das puladas** (`skipped.ts`): as palavras que o nivelamento pulou e que ainda não
  apareceram (`isSkipped`: `source: 'side-trip'`, sem resposta) ficam fora das vencidas e do modo
  recuperação. A cada dia vêm até **1/3 das vagas de revisão** (`skippedPerDay`: meta 15 → 3, 30 → 7,
  50 → 11), dentro dessas vagas, na Sessão do dia e na Só revisão; no modo recuperação a fila para. O
  teto é um só, mesmo com duas provas seguidas, e o trecho mais alto vem primeiro. Na 1ª vez a
  palavra é um **card novo** para a nota (selo "pulada"; digitou sem ajuda = Super Fácil), mas conta
  como revisão nos km e na meta (`days.skippedDone`); depois segue o próprio histórico. Em Revisitar
  a cidade e nas 🔁 Revisões dá para adiantar a fila sem gastar a meta. O Plano de hoje mostra
  quantas vêm e quantas faltam; a previsão do Dashboard avisa que elas estão fora da conta, e o
  Dicionário mostra "pulada no nivelamento · volta aos poucos".
- **Modo recuperação:** liga quando as revisões vencidas passam da meta inteira; aí as novas pausam
  e a meta toda vai para revisões. Desliga quando as vencidas cabem nas vagas de revisão do dia.
- As novas da Sessão do dia são **só da rota**, na ordem das cidades **desbloqueadas**. As
  palavras do Diário são estudadas só no baralho delas (🧤 Porta-luvas), na música (📻 Rádio) ou num
  desvio antigo, com a cota extra (abaixo). A ordem em que as novas aparecem é embaralhada. Quando
  as novas das cidades abertas acabam antes da cota, o Plano de hoje mostra menos novas e o ⓘ
  dele explica por quê ("As novas de X acabaram: a próxima cidade abre quando X tiver todas as palavras vistas e 80%
  delas amarelas ou verdes", ou "depois do chefão de Y" quando já há 2 cidades à frente; ver
  docs/03).
- O Plano de hoje e o Dashboard se recalculam quando o dia vira (`useToday`: relógio a cada 30 s,
  ao voltar para o app ou focar a janela), mesmo com o app aberto desde antes da meia-noite.
- Estimativa no Plano de hoje: ~12 s por revisão, ~30 s por nova.

| Sessão (`/estudar?tipo=`) | O que traz |
|---|---|
| `mixed` · Sessão do dia | revisões do dia + novas, espalhadas (`interleave`); a partir de Medellín, 1 ditado a cada 6 cards (até 3) |
| `reviews` · Só revisão | todas as revisões vencidas, sem limite, sorteadas em grupos de 20 |
| `new` · Só novas | novas dentro da meta (desligado no modo recuperação) |
| `pack` · pacote da lojinha (`pacote=`) ou desafio das 🃏 Palavras-coringa (`coringa=<verbo>`) | revisões do pacote + até 10 novas da **cota dos pacotes** (abaixo); os **10 primeiros cards** do pacote são uma **degustação**, a qualquer hora (se a sessão parar no meio, o resto da degustação continua liberado). Revisões e novas vêm embaralhadas; na Bíblia, as passagens novas são sorteadas entre todas as que faltam |
| `revisit` · Revisitar a cidade / Treinar o pacote | até 20 palavras já estudadas da cidade (ou do pacote, com `pacote=`, ou do desafio coringa, com `coringa=`), as de maior risco primeiro (vencidas ou não), valendo como revisão |
| `custom` · 🔁 Revisões | cards já respondidos (mapa, lojinha, Coringas, Porta-luvas, Rádio) que passam nos filtros (nível, semáforo, tema, origem), 10 a 50 divididos por igual entre as origens, sorteados e embaralhados a cada vez (ou os de maior risco primeiro, embaralhados), valendo como revisão; filtros na URL (`nivel`, `cor`, `tema`, `origem`, `oficina`, `n`, `fracos`) |
| `detour` · baralho do 🧤 Porta-luvas (Achados ou Passeio), música do 📻 Rádio ou desvio antigo (`desvio=<id>`, `voltar=` volta à página) | revisões do baralho + até 10 novas da **cota extra** (abaixo), com a degustação de 10 na 1ª sessão, como os pacotes |
| `city` · só no modo desenvolvedor | até 10 novas de uma cidade, mesmo trancada |

Terminar a Sessão do dia marca `sessionDone`; terminar qualquer sessão com cards marca
`exerciseDone` (ver sequência em docs/03). Sessão vazia mostra "Tudo em dia!" (no pacote, com o
motivo: falta a Sessão do dia, cota usada ou modo recuperação).

**Cota extra** (`packDailyLimit`, `packNewRoom`): pacotes da lojinha, 🃏 Palavras-coringa, 📻
Rádio e 🧤 Porta-luvas são estudo extra e dividem **uma** cota de novas, separada da trilha e **do
mesmo tamanho das novas da meta**, mínimo 5 (15 cards → 5; 50 → 15; 100 → 30). O aluno gasta onde
quiser (só no Rádio, só na lojinha…). Só libera **depois da Sessão do dia** (`sessionDone`, ou nada
sobrando nela) e pausa no modo recuperação. A degustação conta na cota. O dia guarda
`packNewCards` (cards novos de `source` `pack` ou `explorer`); as novas da trilha são `newCards − packNewCards`. Na tela do pacote, depois da
primeira palavra estudada, o botão **🏋️ Treinar as palavras** abre o treino `revisit` do pacote
(também oferecido no "Tudo em dia!" do pacote), que não gasta a meta. Os desafios das
🃏 Palavras-coringa (docs/04) estudam do mesmo jeito: cards com `source: 'pack'`, a mesma cota
(dividida com os pacotes), degustação de 10 na 1ª sessão de cada desafio, km de "demais" e o selo
**🃏 Coringa** no card, no lugar de 🏪 Lojinha.

## Frases do dia a dia e mini-diálogos

- **Frase do dia a dia** (`kind: 'phrase'`): a expressão inteira é o que se aprende; a lacuna é uma
  palavra dela, com 3 opções erradas próprias. Aparecem nas 3 últimas cidades do A2 (fora do
  chefão e do progresso da cidade), em todas as cidades do B1 (≥ 8, cerca de 10 por cidade) e,
  no B2, como expressões idiomáticas (≥ 12, cerca de 15 por cidade).
- **Mini-diálogo** (`kind: 'dialogue'`): uma cena curta é **um card só**. O outro personagem fala;
  nas falas do viajante 🧳 ou se escolhe a palavra da lacuna, ou a fala mais natural entre 3 com
  erros típicos de brasileiro. Começa de escolher; depois de alguns acertos, as lacunas passam a
  ser digitadas (aceitando todas as respostas cadastradas), exceto as marcadas `choiceOnly`.
  Conta como certa só com todas as falas certas (typo vale). No fim, a tela desce até o resultado, e dois botões
  opcionais ficam presos no rodapé, acima do Continuar (`TalkAudio`): **▶️ Ouvir tudo** (nunca começa sozinho;
  leva a tela ao começo da conversa e vira ⏸️ Pausar / ▶️ Retomar, que volta do começo da fala interrompida) e
  **⏹️ Parar**. Sair da tela ou tocar outro som interrompe a conversa.
  No B1, 2 a 3 por cidade, estudados depois das frases; no B2, um diálogo mais longo por cidade.
- **Passagem da Bíblia** (`kind: 'passage'`, só nos pacotes Bíblia 1 a 5 da lojinha): o card é uma
  passagem de 1 a 3 versículos. No lugar do significado vem a referência (🔊 🐢 📖 John 3:16 · João 3:16, `PassageReference`; 🔊 lê o
  texto com pausa nas lacunas e, no fim, a referência por extenso, `spokenReference`: "John, chapter 3, verse 16") e o texto tem até **2 lacunas numeradas** na ordem em que aparecem.
  A lacuna ✨ é a palavra nova do card (o sentido em si, com IPA, tradução e significado); a outra
  só completa o versículo. Cada versículo fica numa linha própria, com o número de verdade e texto
  justificado (`passageVerses`; onde cada um começa está em `packs/bibleVerses.ts`). Os campos vêm
  **um por vez** (`BlankFields`): botões 1 e 2 (✔ quando preenchido), o **significado em inglês** da
  palavra que falta (o da ✨ é o do sentido, o da outra fica em `packs/bibleMeanings.ts`, pela
  referência; em português também com Traduzir ou no modo iniciante) e a caixa de digitação. Com a
  outra lacuna vazia, o botão de baixo diz "Próxima lacuna" e leva a ela; depois vira Responder.
  Tocar em qualquer palavra do texto ou do significado abre o dicionário, de onde ela vai para o
  Diário com a frase do versículo. A lacuna da vez fica amarela (tocar numa lacuna do texto também
  troca); **Dica** mostra a 1ª letra dela e **Alternativas** troca a caixa por 4 opções só para ela
  (a certa e 3 palavras de grafia parecida tiradas das lacunas da Bíblia); escolher passa sozinho para
  a próxima lacuna vazia. O ⓘ ao lado explica as regras. Traduzir mostra o português embaixo de cada
  versículo com as mesmas lacunas no lugar das respostas (`ptWithBlanks`; as palavras a esconder ficam
  em `packs/biblePtBlanks.ts`). O card abre no topo, sem teclado: o aluno lê antes de tocar numa
  lacuna. O texto fica numa janela com rolagem própria e fundo um pouco diferente do card
  (`PassageWindow`), com uma alça embaixo para mudar a altura (mínimo de umas 3 linhas, máximo 70% da
  tela; guardada no aparelho em `wordtrip.passageHeight`). Vale também no mini chefão, onde os números
  dos versículos só aparecem depois de responder, porque entregariam a referência. Cada
  lacuna recebe a nota da avaliação automática (digitada de memória = Fácil; com alternativas no
  máximo Bom; cada ajuda desce um degrau; nunca Super Fácil) e o **card fica com a nota da lacuna
  pior**. Depois de responder: "✔ Correto! 2 de 2" ou "✘ 1 de 2: faltou a lacuna 1", a palavra
  nova em destaque, o texto com a resposta errada em vermelho → certa em verde, a tradução e o
  significado. Regras puras em `study/passage.ts`; tela no `PassageCard` (`Study.tsx`) e
  `PassageText`.

## Áudio e voz

- Voz do navegador (`speechSynthesis`), grátis e normalmente offline. Velocidade normal 0,9.
- Toda fala passa por `say` (`speech.ts`): espera até 0,8 s a lista de vozes do aparelho na primeira
  vez e, se a voz der erro ou nada soar em 3 s, tenta **uma** vez de novo com outra voz do mesmo
  idioma, de preferência uma instalada no aparelho.
- Segundo botão de velocidade configurável em Ajustes (0,3–2, padrão 0,5): ícone 🐢 "Devagar"
  abaixo de 1, 🐆 "Rápido" acima.
- Voz feminina/masculina por sotaque (padrão: americano feminino, britânico masculino). O gênero é
  adivinhado pelo nome da voz (inclui códigos de vozes Android); sem voz do gênero, usa a primeira
  do idioma e Ajustes avisa.
- Sotaque principal (US ou UK) decide o áudio e o IPA principal; o outro fica em "Mais sobre a palavra".
- O italiano tem um sotaque só: a escolha e a segunda pronúncia não aparecem ([13-italiano.md](13-italiano.md)).
- No francês e no italiano, a nota de uso dá lugar ao retrátil "💬 Explicação", logo abaixo do Significado ([12-frances.md](12-frances.md)). No inglês ([08-conteudo.md](08-conteudo.md)) e no espanhol ([11-espanhol.md](11-espanhol.md)) também, em todos os cards do mapa, da lojinha e das Palavras-coringa. Em todos os idiomas o retrátil vem fechado na primeira vez, e depois cada card vem do jeito que o aluno deixou o anterior.

## Tempo ativo e pomodoro

- **Tempo ativo** (`useActiveTime`): conta segundos só com a tela visível e interação no último
  minuto; grava no dia a cada 15 s.
- **Pomodoro** ("🅿️ Parada para descanso"): 25 min de estudo ativo, 5 de pausa, pausa longa de
  15 a cada 4 blocos. A pausa espera o card atual terminar. Vem **ligado só se a meta diária for
  maior que 30 min** (`POMODORO_GOAL_MINUTES`); meta padrão 30 min. Ajustável em Ajustes.
