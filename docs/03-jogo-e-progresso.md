# 03 · Jogo e progresso

Código principal: `src/game/` (km, progress, boss, bossBonus, attempts, examGuard, features,
placement, shop, vacation, stats, reports, testStats, cheers, trailBosses), `src/shop/store.ts`.
As funções de `src/game/` são puras (sem banco) e testadas.

> O inglês tem dois roteiros com o mesmo progresso (só no modo desenvolvedor): o que muda está em
> [15-roteiro-britanico.md](15-roteiro-britanico.md).

## Km, combustível e nível

- Cada resposta vale **km fixos**, que não dependem da nota e crescem com o trecho em que o
  viajante está (o trecho da primeira cidade cujo chefão ainda não foi vencido):

| Trecho | Revisão | Nova | Demais |
|---|---|---|---|
| A1 | 3 | 2 | 1 |
| A2 | 4 | 3 | 2 |
| B1 | 5 | 4 | 3 |
| B2 | 6 | 5 | 4 |

  **Demais** = toda prática fora dos cards da rota: Autoescola, trilhas, gramática, Oficina,
  favoritos, ditados (inclusive os da sessão) e **cards de pacote da lojinha**. Erros de prova não
  dão km. Duelo não dá km.
- Os km ficam em `days.xp`. Km nunca diminuem. Se a escala mudar, suba `KM_SCALE_VERSION`
  (`kmMigration.ts`): os km de todos os dias são recalculados do histórico ao abrir o app.
- **Nível do viajante** (📈): nível 2 com 100 km, depois +200, +300… (`levelOf`).
- Os pontos do 🕵️ Who am I? viram km (1 ponto = 1 km, até 300 por baralho; veja docs/04).
- **⛽ Combustível** = km totais + bônus − gastos. Bônus que não são km do estudo:
  chefão de cidade **+50**, Aduana **+200** (só na 1ª vitória), 🏆 Chefão Final **+1.000** (só na 1ª vez com ouro nos dois rounds), gabarito na 1ª tentativa **+25**,
  vitória sobre o rival da Oficina **+75**, dia de hotel vencido sem uso **+100**, e os km do
  nivelamento (abaixo). Gastar ⛽ nunca reduz km ou nível.
- **⛽ Extrato** (Dashboard, `fuelLedger.ts`): cada entrada e saída do tanque com data, refeita do
  histórico (nada novo é gravado): km de cada dia, nivelamento, 1ª vitória de cada chefão e
  Aduana, gabarito na 1ª tentativa (na data da 1ª tentativa), 🏆 Chefão Final, vitórias sobre o
  rival, dia de hotel vencido (no dia seguinte ao fim dos 6 meses) e as compras com custo (pacote,
  ditado, estepe, voucher; pelo preço de hoje se ele baixou). A soma de tudo é sempre igual ao ⛽
  do Início (teste garante).
- **Km estimado por cidade** (só referência no mapa e para recomendações): A1 500, A2 750,
  B1 1.200, B2 1.500 (`CITY_KM`). Início do A2 ≈ 6.000 km; do B1 ≈ 15.000 km.

## Cidades, desbloqueio e chefões (`progress.ts`, `boss.ts`)

- Status de cada cidade: `done` (chefão vencido), `pending` (só 🥈 ou 🥉: a viagem seguiu e o 🏆
  espera, abaixo), `current` (a primeira sem medalha), `open`
  (aberta desde o início para intermediário/avançado: todo o A1), `early` (aberta para estudo à
  frente do motorhome, abaixo), `ahead`.
- Palavras novas só vêm de cidades desbloqueadas (`unlockedPhaseIds`): todas até a atual (mais o
  A1 inteiro para intermediário/avançado). Pelo chefão, a próxima abre quando o chefão da anterior
  dá uma medalha; a 1ª cidade de um trecho novo só vira `current` quando a Aduana do trecho anterior
  abre a estrada (até lá, nenhuma cidade é `current`: o motorhome espera na fila da aduana).
- **Cidades à frente do motorhome** (`early`, `STUDY_AHEAD_LIMIT = 2`, `meetsStudyGoals`): para
  quem aprende rápido não ficar sem palavras novas enquanto os 🟢 levam tempo, até **2 cidades
  depois da atual** abrem para estudo, cada uma quando a cidade anterior tem **todas as palavras
  vistas e 80% 🟡/🟢** (sem a meta de 🟢), **só dentro do trecho atual**: as cidades do trecho
  seguinte esperam a Aduana. Cidade já começada fica aberta. As palavras entram na
  Sessão do dia normalmente (meta diária e modo recuperação controlam o acúmulo). Km, ⛽, 🏆 e
  recompensas continuam só com o chefão, e os **chefões seguem em ordem**: o de uma cidade `early`
  só abre depois que o da anterior dá uma medalha (tela do chefão mostra 🔒). No mapa, a cidade `early`
  mostra "📖 Aberta para estudo" e o semáforo; a 1ª trancada depois dela diz o que falta
  (`studyOpening`). Funções de recurso (ditados etc.) usam só o desbloqueio pelo chefão.
- **A viagem com 🏆, 🥈 e 🥉** (`road.ts`, `roadOf`; medalhas pela melhor nota, tentativa deixada no
  meio não conta):

  | Medalha | Nota | O que libera |
  |---|---|---|
  | 🏆 | ≥ 70% | a cidade está vencida |
  | 🥈 | 50–69% | o próximo chefão, até a Aduana do trecho |
  | 🥉 | 30–49% | no máximo 2 cidades à frente (`BRONZE_REACH`); dois 🥉 seguidos param logo depois. Volta a andar quando o primeiro 🥉 vira 🥈 |
  | nenhuma | < 30% | nada |

  O chefão parado por um 🥉 tem `blockedBy`; a cidade dele continua aberta para estudo.
- **Próximo trecho:** pede 🏆 em **todas** as cidades. Com 🏆 na Aduana abre inteiro; com 🥈, até a
  metade (`halfOf`: cidades 18, 37 e 65), inclusive para estudo; com alguma cidade abaixo do 🏆, fica
  fechado, qualquer que seja a nota da Aduana (que pode ser feita antes). O 🥉 na Aduana não abre nada.
- **Só com o 🏆:** cartão-postal, ⛽, recompensa pessoal, foto do álbum, upgrade do motorhome, 💎 e
  💯. **Ao passar** (com qualquer medalha): peças do painel e baralhos do Who am I? (`TripState.beaten`
  = `road.crossed`).
- **Pendentes:** contorno amarelo e melhor nota no Roteiro, "N pendentes" no título do trecho e botão
  de refazer; a parada 🚧 Metade do trecho aparece depois da cidade do meio. No 📢 Quadro
  (`roadNotices.ts`): ❗ para o que para a viagem (o 🥉 ou a metade) e um só ⏰ para as outras.
- A espera de 24 h vale para refazer, mas não para a viagem de quem já tem medalha.
- O **chefão abre** com três metas (`bossGoals`/`meetsBossGoals` em `src/game/progress.ts`):
  **todas** as palavras da cidade já respondidas pelo menos uma vez (com cor), **80%** em 🟡/🟢
  (40 de 50) **e** pelo menos **30%** em 🟢 (15), arredondando para cima. As mesmas metas valem
  para o mini chefão dos pacotes da lojinha (30 vistas, 24 e 9). A meta do
  verde garante revisões antes da prova, que é sem dica e sem alternativa. Frases do A2 não contam;
  no B1 só as 50 palavras contam para liberar.
- **Aberto uma vez, não fecha mais:** a cidade entra em `settings.openedBosses` assim que bate as
  três metas (Início, mapa ou tela do chefão), e um chefão já tentado também conta como aberto.
  Depois disso valem só as regras de tentativas e espera.
- No mapa, logo abaixo do semáforo da cidade, e na tela do chefão, enquanto ele não abre, aparece
  **uma linha de texto** com as duas metas calculadas para a cidade (`BossGoals`): `⚔️ Para abrir o
  chefão: pelo menos 15 palavras 🟢 e 40 em 🟡 ou 🟢.` A tela do chefão acrescenta a contagem atual
  (no mapa o semáforo já mostra). A linha some quando o chefão abre.
- **Prova do chefão (A1 e A2):** 20 perguntas escritas (a última cidade do trecho também), só com palavras já estudadas, cada uma com uma frase sorteada, sem tradução e sem dica.
- **Chefão do B1 em diante: 2 rounds seguidos, numa tentativa só, cada um valendo metade da nota.**
  - **Round 1 · Palavras:** 14 perguntas escritas (`ROUND_ONE_QUESTIONS`), iguais às do A1/A2. `roundOneWords`
    prefere as palavras que a conversa sorteada não pede e, entre elas, as que menos caíram nas tentativas
    anteriores (`senseIds` da tentativa, com as palavras dos dois rounds): em 3 tentativas quase toda a cidade cai.
  - **Round 2 · Conversa:** a conversa descrita abaixo. Não repete até passar por todas as da cidade
    (`talk` da tentativa, `pickBossTalk`), nem começa a volta seguinte pela última feita.
    **▶️ Ouvir tudo** (com ⏸️ Pausar e ⏹️ Parar, docs/02) aparece no fim da conversa (preso no rodapé) e no resultado.
  - **Nota final:** a média das notas dos dois rounds (`rounds` da tentativa, `roundsPct`), sem mínimo por round.
    Entre os rounds há uma parada sem placar; sair dali também conta como derrota. O resultado mostra cada round
    com uma casa decimal e a nota final com a medalha. Tentativas antigas (só a conversa) mantêm a nota.
- **A conversa:** com o personagem, sorteada entre 2 ou mais
  (`bossTalks`), com 8+ falas do viajante (no B2, 10+ e com opinião e argumento). Falas de escolher e lacunas para digitar; lacuna cuja
  palavra ainda não tem card vira de escolher (`choiceForUnstudied`). No modo desenvolvedor, os balões
  mostram o rosto do viajante e o retrato do chefão no lugar dos emojis, sempre coloridos na conversa
  (fora dela, o retrato fica cinza até ser vencido). O resultado de toda prova de chefão traz o retrato ao
  lado do título (`ResultTitle`): colorido na vitória, cinza na derrota. Vencendo, o botão 📮 Ver nos meus
  cartões-postais abre o Roteiro no postal novo.
- **Página do chefão e da Aduana:** só o essencial, com uma linha por medalha (`MedalGoal`: o que 🏆, 🥈 e 🥉 abrem). O resto
  fica no ⓘ ao lado do título, que termina com o link para o manual.
- **Vence com 70%.** Placar escondido durante a prova.
- **Arredondamento de todas as provas do app** (`src/game/score.ts`): arredonda-se a **nota**, não o número de
  acertos. Decimal acima de ,5 sobe, abaixo desce, e ,5 exato fica com a casa decimal (69,5% é 🥈; 69,6% vira 70% e
  passa). A medalha olha sempre a nota arredondada, a mesma que aparece na tela. `passMark` = o menor número de acertos
  cuja nota chega a 70%. Vitórias já gravadas não são recalculadas.
- **Tentativas:** depois da 1ª derrota de uma rodada, revanche na hora; depois de **2 tentativas
  seguidas sem o 🏆**, espera **24 h**.
- **Começou, valeu:** a tentativa é gravada como perdida ao começar (`startAttempt`) e completada
  no fim. Sair da tela pela barra de baixo pede confirmação; recarregar/fechar pede confirmação do
  navegador. Trocar de app e voltar não cancela.
- **Cada palavra que a prova pegou conta como erro, mesmo vencendo** (`markExamMisses`): FSRS Again
  (🔴, revisão em minutos) e um `ReviewEntry` com `exam: true` (não dá km e fica fora do % de
  acertos dos relatórios, mas entra nas Palavras mais difíceis e nas regras da Oficina, exceto erro
  de forma; o tipo do erro vai junto em `errorKind`). Na conversa, os
  mini-diálogos da cidade também voltam para revisão quando há erro. Se a lacuna da fala serve a duas
  palavras da cidade com a mesma escrita, vale a que tem a frase de exemplo mais parecida com a fala
  em volta da lacuna (`senseOfLine`).
- Cada erro é salvo na tentativa com seu **tipo** (`errorKind.ts`): 3ª pessoa sem -s, -s onde não
  vai, passado -ed, passado irregular, particípio, -ing, plural, singular, forma base, ortografia,
  palavra trocada, fala escolhida errada. O fim da prova mostra **🔍 Onde você mais errou** (% por
  tipo), com botão para o assunto da Gramática (`/gramatica?tema=`) ou para a Oficina.
- O resultado de toda prova abre no topo da página (`openAtTop`).
- **Vitória:** cartão-postal, recompensa pessoal liberada, próxima cidade, ⛽, peças novas do painel
  (cartão 🆕). Na última cidade do trecho, a vitória abre a 🛂 Aduana.
- **Refazer a prova** depois de vencer (Revisitar a cidade): sem prêmio e sem espera; as refeitas
  ficam separadas no Dashboard. A **melhor nota** aparece no mapa ao lado do 🏆 e no Revisitar.
  No fim da refeita (chefão, Aduana e mini chefão de pacote), uma mensagem compara a nota com o
  recorde de antes (`recordNote` em `game/testStats.ts`): 🎊 Novo recorde (quantos pontos faltam
  para 100%), 💯 Nota máxima, 🎯 Empatou ou 💪 Não foi dessa vez (o recorde continua valendo).
- Nenhuma prova repete pergunta na mesma rodada (`distinct.ts` para geradores aleatórios).

## 🛂 Aduana: a prova do trecho (`customs.ts`, tela `Customs`)

- Depois da última cidade de cada trecho (A1, A2, B1 e B2) há uma **caixa própria no mapa**, a
  Aduana, com 🔒 no lugar do ícone até o chefão dessa cidade dar uma medalha; aberta, mostra 🛂.
- Id da tentativa: `customs:A1`, `customs:A2`, `customs:B1`, `customs:B2` (`customsId`).
- **50 perguntas escritas** (`CUSTOMS_QUESTIONS`), sorteadas entre as palavras já estudadas de
  todas as cidades do trecho, sem tradução e sem dica, nos quatro níveis (no B1 e no B2 o chefão
  da última cidade continua sendo a conversa; a Aduana é escrita). Personagem: o fiscal do trecho
  (`CUSTOMS_OFFICERS` em `stories.ts`), com 🛂 ou, no modo desenvolvedor, o retrato (cinza até passar).
- Mesmas regras do chefão: 70%, revanche na hora e espera de 24 h depois de 2 derrotas seguidas,
  começou valeu, erros voltam para revisão, refazer depois de vencer sem prêmio.
- **Passando:** +200 ⛽, o upgrade do motorhome do trecho e a 1ª cidade do próximo trecho abre (com 🏆 em todas as
  cidades; com 🥈 abre só até a metade, ver acima).
- Não é cidade: fica fora de "N de M cidades" no mapa e de "🏆 12 de 12" no Dashboard (aparece no
  retrátil do nível com 🛂 quando vencida). O nivelamento que pula um trecho grava também a
  Aduana dele como vencida, com a nota da prova.

## 🏆 Chefão Final: a prova da viagem inteira (`finalBoss.ts`, tela `FinalBoss`)

- Caixa própria no mapa, fora dos retráteis dos trechos, logo abaixo do Trecho 4 (`FinalStop`):
  🔒 até passar na 🛂 Aduana do B2; depois, a bandeira dos EUA (SVG, `Flag` "US"). Personagem: o
  Tio Sam (`FINAL_BOSS` em `stories.ts`), também com a bandeira (na tela da prova, no modo desenvolvedor, o retrato dele). O troféu continua 🏆. Rota
  `/chefao-final`.
- **2 rounds** de 100 perguntas escritas, sem tradução e sem dica: Round 1 = 50 palavras do A1 +
  50 do A2; Round 2 = 50 do B1 + 50 do B2, misturadas na ordem. Ids `final:1` e `final:2`.
- **Medalha por round** pela melhor nota (🥉 30–49%, 🥈 50–69%, 🥇 ≥ 70%). O **🏆** vem com 70% nos
  dois rounds (em qualquer ordem): +1.000 ⛽ uma vez e 🗝️ **Chave das Américas** no Mural. No
  cartão do Roteiro, a nota só aparece depois dos **2 rounds terminados**; antes, o round feito mostra
  só "feito ✓". Round pausado não conta como nota (`roundBest`).
- **Abertura:** cada round abre com as metas do chefão (todas as palavras dos dois níveis vistas,
  80% 🟡/🟢 e 30% 🟢); aberto uma vez (`settings.openedBosses`) ou já tentado, não fecha. O Round 2
  pede também **50%** no Round 1.
- **Tentativas:** 2 por round por dia (dia local) enquanto a melhor nota do round está abaixo de
  50%; da 🥈 em diante, livres. Começou, valeu.
- **Pausa na metade:** ao chegar a 50 respostas, o app pergunta se quer pausar ou seguir. Pausado,
  o round guarda as respostas (`answered`, `correct`, `mistakes`, `paused`) e pode ser retomado em
  até **24 h do começo da tentativa**; depois disso conta como deixado no meio. Retomado, não pausa
  de novo (sair então conta como perdida). O botão voltar do celular e a barra de
  baixo perguntam antes de sair, em toda prova (`useExamGuard`); trocar de app não pergunta.
- **Sem repetir palavra em 24 h:** a 1ª tentativa de um round abre uma janela de 24 h; as palavras
  de todas as tentativas dessa janela (`senseIds`) ficam fora das novas. A próxima tentativa
  depois da janela abre outra, e aí as palavras podem voltar. Assim cada erro conta uma vez por
  janela (FSRS Again, como nas outras provas, marcado ao pausar e ao terminar).
- No Dashboard → Provas, os rounds ficam no retrátil próprio "🏆 Chefão Final" (com a medalha do
  round). Fora da contagem de cidades.

## Outras provas (mesmo padrão: 70%, placar só no fim, começou valeu)

| Prova | Id da tentativa | Regras |
|---|---|---|
| CNH (Autoescola) | `school:cnh` | 30 perguntas de todas as aulas; revanche igual à do chefão |
| Nivelamento A1 / A2 | `placement:A1`, `placement:A2` | 50 perguntas do trecho; 5 tentativas (2ª na hora, depois 24 h, 1 semana, 1 mês) |
| Mini chefão de pacote | `pack:<packId>` | 20 perguntas escritas; abre com as metas do chefão da cidade (todas vistas, 80% 🟡/🟢, 30% 🟢) e, depois de enfrentado uma vez, não fecha mais; erros contam como nas cidades |
| Chefões das trilhas (Autoescola) | linhas em `schoolLessons` | um personagem por tema (docs/04); sem limite de tentativas; sair só recomeça do zero (aviso mais leve) |

**Nivelamento** (só intermediário e avançado, em degraus A1 → A2; `placement.ts`, `released.ts`).
A prova só aceita a palavra exata do card, e avisa isso antes. Passar:

- **Cidades:** ficam **liberadas** (`CityStatus` `released`, "🔓 Liberada pelo nivelamento"), não
  vencidas: sem 🏆, sem cartão-postal, sem ouro na 💎 e 0 no 💯. Todos os chefões do trecho ficam
  abertos, em qualquer ordem, e o motorhome segue para o trecho seguinte. O que abre pela viagem
  (peças do painel, trilhas) abre como se as cidades tivessem sido vencidas.
- **Aduana do trecho:** vencida, com a **nota real** da prova (vale 1 ouro e entra no 💯). Nos
  relatórios, a prova e a Aduana contam como uma prova só.
- **Km e ⛽:** os km estimados do trecho (A1 6.000, A2 9.000), o ⛽ dos chefões e da Aduana e, no
  gabarito, +10% dos km em ⛽. Vencer depois o chefão de uma cidade liberada dá 🏆 e cartão-postal,
  mas não paga o ⛽ de novo nem repete as peças novas.
- **As 50 palavras da prova** (`askedCards`): certa = **Super Fácil** (🟢), de volta entre 21 e 60
  dias; errada = **Errei** (🔴), 3 por dia a partir de hoje, somando as provas seguidas. Palavra que
  já tinha card guarda o histórico: o acerto nunca adianta a revisão dela, e o erro conta normal.
- **As outras palavras não estudadas** (`skippedCards`): entram em 🟡 na **fila das puladas**
  (docs/02), uma fila só para todas as provas.

Reprovar não mexe em nenhuma palavra. No banco, passar grava uma linha `passed` + `skipped` +
`released` por cidade e para a Aduana. Quem passou antes da 1.248 (linhas sem `released`) segue a
mesma regra, lida na hora, sem migração, e vê uma vez o aviso "O nivelamento mudou" no 📢 Quadro de
avisos; a 💎 já conquistada não se perde.

## Medalhas e troféus

- 🏆 só para os chefões do mapa principal.
- 🥇 para chefões das trilhas, mini chefões dos pacotes e o rival da Oficina.
- Nas trilhas (direções, gramática, IPA, ditado), todo desafio tem o mesmo título em três
  linhas (`ChallengeHead`, dados de `trailBossSummary`): ícone do desafio + "Desafio N" em cinza;
  medalha (ou 🔒 fechado, 🚧 em breve) na mesma coluna + assunto em negrito; e, menor e em cinza,
  `vencido · melhor nota 80%`, `melhor nota 55% · ainda não vencido` ou o progresso (mesma régua
  do Dashboard; 🥇 só depois de vencer).
- Na trilha dos números, que tem níveis dentro dos desafios: o desafio fica numa linha só
  (`🔢 Desafio 1 · Números · vencido`, com 🥇 à direita quando todos os níveis foram vencidos), e
  cada nível mostra `Números 1 · até 100 e as centenas`, com a 🥇 no lugar do ícone depois de
  vencido e, embaixo, a nota ou "aberto"/"fechado".
- Ao entrar numa página de trilha, a tela rola até o primeiro desafio ainda não vencido
  (`useScrollToNextChallenge`, que procura `data-next-challenge`).
- Dashboard → Provas: medalha da **melhor nota** — 🥉 30–49%, 🥈 50–69%, 🥇 ≥ 70%, sem medalha abaixo de 30%; chefões do mapa
  vencidos mostram 🏆. A métrica é sempre **percentual**, nunca nota escolar.
- **🏆 Mural de conquistas** (fim do Roteiro; regras em `game/achievements.ts`, telas em `components/Achievement.tsx`): 🗝️ chave
  do Chefão Final (uma por roteiro), CNH, recompensas pessoais, cada vitória sobre o 🧰 Zé Ferrugem e uma conquista por trilha
  da Autoescola. **Todos os chefões da trilha vencidos:** 📝 Pena de ouro (Gramática), 🃏 Carta mestra (Palavras-coringa),
  🧭 Bússola de ouro (Direções), 🎧 Gramofone de ouro (Ditado). **Desafio Final:** 🔢 Selo dos números, 👂 Ouvido afiado (IPA).
  **🥇 em todos os baralhos do Who am I? da Autoescola** (sem os da lojinha): 🕵️ Lupa de ouro. A data é a da última vitória.
  Conquista ganha é guardada (`badge:<trilha>` em `schoolLessons`, por `useKeepBadges`) e não se perde quando entra desafio novo.
  Ela aparece no resultado do chefão que a completou, na página da trilha e no Mural, com 📤. A CNH continua também no topo do mapa;
  💎 Platina e 🌟 Lenda da Estrada ficam no Dashboard, com 📤.
- 🏁 aparece só no calendário de sequência.

## O painel que cresce (`features.ts`)

Cada recurso tem um marco em que **aparece trancado** (🔒, mostrando o que o abre) e outro em que
**abre**. `start` = desde o início; `license` = depois da CNH (quem não precisa de CNH já começa com
ela); senão, o chefão da cidade indicada.

| Peça | Aparece | Abre |
|---|---|---|
| 🔢 Números, horas e cores · 🧭 Direções · 🃏 Palavras-coringa · 🏕️ IPA · 🎧 Ditado · 📝 Gramática · 🏪 Lojinha · ☁️ Sincronizar pelo Google Drive | início | início |
| 🚌 Caravana | CNH | chefão da cidade 1 (o 📲 convite do app funciona desde o começo) |
| 🔧 Oficina | chefão da cidade 1 | chefão de São Paulo (cidade 2) |
| 🏨 Hotel | CNH | chefão dos Lençóis (cidade 6) |
| 📤 Exportar para Excel e SQL | chefão da cidade 1 | chefão de Noronha (cidade 7) |
| 📻 Rádio | CNH | Aduana do A2 (quem já tem música fica com ele aberto: `TripState.kept`) |
| 🔁 Revisões | CNH | chefão de Manaus (cidade 8) |

No Início, os botões do Autoescola e do Painel do motorhome aparecem **desde o começo**, mesmo antes
do marco "Aparece" (que vale para os outros lugares, como Ajustes). Tocar numa peça fechada abre a
**espiada** (`FeatureGate` + `src/game/peek.ts`): em que bloco ela fica, "🔒 Abre ao …" com as cidades
que faltam (até 3 pelo nome), "O que tem aqui" (3 linhas), "Uma espiada" (um exemplo inventado) e
"🗺️ Ver no mapa". A Garagem lista as peças na ordem em que abrem. O **modo desenvolvedor** abre tudo,
menos enquanto o 🧪 simulador do mapa está ligado: aí os cadeados são os daquele ponto da viagem.

As trilhas da Autoescola não esperam a viagem: dentro de cada uma, vencer o chefão abre o próximo
desafio. O que está adiante da viagem mostra **💡 Recomendado ao …** (componente `Recommend`);
os marcos recomendados ficam em cada trilha (docs/04) e em `GRAMMAR_TOPIC_OPENS`.

## 📢 Quadro de avisos (`notices.ts`, `noticeStore.ts`, `news.ts`, componente `NoticeBoard`)

No Início (docs/05). Cada aviso tem id estável, grupo, ícone, título, uma linha e, se couber, um
botão que leva até lá. Ordem: **❗ Atenção** > **🎉 Abriu** > **⏰ Lembrete** > **📰 Novidade**;
dentro do grupo, a ordem em que os motivos são montados.

| Grupo | Avisos |
|---|---|
| ❗ Atenção | 🆙 versão nova pronta (botão "Atualizar agora" recarrega o app; ver docs/07) · chefão da cidade apareceu (com as peças que ele abre) · Aduana abriu · seguro vencido · Google Drive pede um toque (login expirado ou outra viagem no Drive; leva a Ajustes) · convite para guardar no Google Drive (desligado e já com algum dia de estudo) · 📲 instalar o app (some quando instalado; quem fechou o card antigo não vê) |
| 🎉 Abriu | cidade à frente aberta para estudo · peça nova (as que abrem com marco, não as do começo) · desafio de IPA, Ditado ou Gramática que abriu antes do marco recomendado e ainda não foi começado, quando a viagem chega ao marco · prateleira da lojinha que chegou ao trecho recomendado · baralho novo do 🕵️ Who am I? · 10 ou mais palavras esperando em 📥 Completar palavras (volta a cada dezena, `inboxNoticeStep`) |
| ⏰ Lembrete | IPA ou Números (agenda própria): **5 dias** sem treino e **5+ revisões vencidas** · desafio de Gramática, Ditado ou Direções treinado e sem chefão vencido, **7 dias** parado · Oficina · Zé Ferrugem |
| 📰 Novidade | linhas de `NEWS` (`news.ts`) com versão maior que `settings.newsFrom` |

- **OK** ou o botão do aviso marcam lido (`settings.notices`). O que abriu e as novidades não voltam.
  Lembretes, seguro, Drive e versão nova voltam **3, 6 e 12 dias** depois de cada OK enquanto o motivo durar;
  depois descansam até o motivo acabar (o registro é apagado e um motivo novo começa do zero).
- No máximo **1 lembrete novo por dia** entra no quadro.
- O aviso some sozinho quando o motivo acaba, mesmo sem OK.
- Primeira vez: quem já viajava começa com os 🎉 atuais marcados como lidos e lê as novidades a
  partir da 1.122; quem começa agora lê a partir da versão instalada.
- **Novidade nova:** acrescente uma linha em `NEWS` no PR que traz algo que o viajante deve saber
  (pacotes, desafios, mudanças técnicas visíveis), com a versão do PR. Ids nunca mudam.
- Sem servidor, o quadro só existe com o app aberto: não há notificação no celular.

## Lojinha "Parada no posto" (`shop.ts`)

- Aberta desde o início. A rota é sempre grátis; a lojinha só vende o que fica fora dela. Dicas e
  tradução nunca custam ⛽.
- **Pacotes de palavras** (30 palavras, nível A2 de conteúdo) em 4 prateleiras, todas abertas, com
  💡 Recomendado quando a prateleira está acima do trecho atual (ou dos km estimados dele):

| Prateleira | Nome | Recomendada no | Preço |
|---|---|---|---|
| 1 | 🧃 Básicos | A1 | 100 ⛽ |
| 2 | 🥨 Do dia a dia | A2 | 200 ⛽ |
| 3 | ☕ Especiais | B1 | 300 ⛽ |
| 4 | 🎁 Premium | B2 | 400 ⛽ |

  Cada pacote e baralho tem **tema** (uma palavra + nível, sempre com número: Saúde 1, Hobbies 1),
  **título** e **subtítulo** (`theme`, `title`, `subtitle`); fora da prateleira o nome é
  "Tema · Título" (Animais 1 · Pets). Na prateleira, pacotes e baralhos ficam juntos, em ordem de
  tema e nível (`shelfOrder`); prateleiras sem pacote mostram os temas "em
  breve" (`COMING_SOON`). Um teste confere tema de uma palavra, níveis 1, 2, 3… sem buraco e que
  nenhum nível desce de prateleira. Tema grande vira **níveis** (até 4, do mais frequente ao menos
  frequente), cada nível uma prateleira acima do anterior (ex.: Saúde 1 nos Básicos, Saúde 2 no
  Dia a dia). Palavra de pacote nunca repete uma palavra da rota nem de outro pacote.
- **Pacote em preparo (`devOnly`):** pacote novo nasce só no **modo desenvolvedor** e é liberado
  junto com o mapa ilustrado, quando as imagens dele estiverem na pasta. Hoje: Música 2 e 3,
  Família 2, Namoro 2, Trabalho 1 a 3, Casa 1 e 2, Escola 1 e 2, Feriados 1 e 2, Mercado 1 a 4, Aeroporto 1 e 2, Salão 1 e 2,
  Negócios 1 e 2, Tecnologia 1 e 2, Polícia 1 e 2, Gírias 1 e 2, Viagem 1 a 3, Chat 1,
  Cinema 1, Política 1, Ciência 1, Comida 1, Noite 1 e 2, Shopping 1 e 2, Religião 1 a 4, Bíblia 1 a 5, Mente 1 e 2, Vida 1, Ambiente 1, Cozinha 1, História 1 e 2, Literatura 1, os 4 baralhos de Países, os 2 de Capitais e o Literatura 2. Fora do modo desenvolvedor ele não aparece na
  prateleira, não conta na 💎 Platina, no 💯 nem nas contagens de conteúdo (`releasedPacks`,
  `releasedShopDecks`); quem já comprou continua com ele no Bagageiro.
- **Bíblia 1 a 5** (`packs/bible1.ts` a `bible5.ts`, ids `en:pack:bible-1` a `-5`): 30 cards de
  passagem cada (docs/02), em ordem de facilidade: 🐟 1 Jesus e o início da Igreja (Básicos,
  Evangelhos e Atos), 🌿 2 Sabedoria e poesia (Do dia a dia), 🌈 3 Fundação e história
  (Especiais, Gênesis a Ester), 🦅 4 Mensagens e promessas e ✒️ 5 Instruções e o futuro (os dois na
  Premium: profetas; cartas e Apocalipse). Texto da World English Bible (domínio público, "the
  LORD" no lugar de "Yahweh"), tradução em português nossa. A palavra nova de cada passagem nunca
  repete outra passagem da Bíblia, mas pode existir no mapa (exceção à regra dos pacotes; o teste
  confere as duas coisas e que cada lacuna aparece uma vez só no texto). O id do sentido começa com
  `en:bible:`, para não colidir com a mesma palavra do mapa. O **mini chefão** desses pacotes
  esconde a referência: digitar as lacunas (sem dica e sem alternativas) e escolher a referência
  entre 4; a pergunta só vale com tudo certo. Vence com 70%, como os outros. Os mini chefões são
  personagens bíblicos do tema: Jesus, o rei Davi, Moisés, o profeta Jonas e o apóstolo Paulo. Por
  respeito, nesses pacotes o app nunca diz "mini chefão", "adversário" nem "venci" (`isMasterPack`):
  é o **Mestre** ("Mestre · Bíblia 1 · …", "Seu mestre"), a prova é "a prova do mestre" e a vitória é
  "Fui aprovado por Jesus", também nas imagens de compartilhar.
- **Baralhos do 🕵️ Who am I? na prateleira** (`content/en/whoami/shop.ts`, `SHOP_DECKS`): Países 1
  a 4, um em cada prateleira, pelo preço dela (🌍 1 nos Básicos, 🌏 2 no Do dia a dia, 🎌 3 nos
  Especiais, 🇺🇳 4 na Premium; 30 países cada, pistas cada vez mais difíceis). Comprou, jogou: abre
  na hora, mesmo antes do Who am I? abrir pelo mapa, e não gasta escolha nem voucher. Jogo em
  `/baralho/<id>` (regras do Who am I?, docs/04); no Bagageiro, com o placar e "🕵️ Jogar o baralho";
  com o jogo aberto, aparecem também no fim da página do Who am I?, em "🏪 Baralhos da lojinha".
  Id em `purchases`: `en:whoami:<baralho>`.
- **🔎 Busca** no topo da lojinha (`shopSearch.ts`, `ShopSearch`): a cada letra, até 8 sugestões de
  pacotes e baralhos pelo título, pelo tema ou por uma palavra que o pacote ensina, em inglês (ou
  espanhol) ou em português, sem ligar para acento; diz qual palavra foi achada. Tocar abre a prateleira
  e rola até o pacote, ou abre a página dele se já foi comprado. Cartas dos baralhos do Who am I? não
  aparecem pelo nome (seriam a resposta).
- Pacote comprado sai da prateleira e vai para o **🧳 Bagageiro** (`/bagageiro`, botão no topo da
  lojinha), agrupado pelas mesmas prateleiras (retráteis, fechadas, com "N pacotes" ao lado). Cada
  pacote mostra ícone e nome; com o mini chefão vencido, a linha "🥇 melhor nota 85%"; depois a
  barra do semáforo e o botão (que já traz "N de 30"); os
  ditados temáticos comprados também. Lá o botão "Abrir o pacote" é o de compra invertido
  (`.button.primary.owned`: verde-água claro com texto escuro; no tema escuro, fundo escuro com
  texto claro), para a cor forte ficar só para comprar. A frase das metas do chefão (`BossGoals`)
  fala em "amarelas ou verdes" sem repetir os emojis do semáforo e, na tela do chefão, diz o que
  falta (`missingGoals`).
- Pacote comprado: palavras entram na repetição espaçada com selo 🏪 (km de "demais"); mini chefão
  dá um **ímã de geladeira** (souvenir) colado no motorhome. No modo desenvolvedor (sai junto com o
  mapa ilustrado), cada pacote tem imagem (`public/mapa/v2/pacotes/<id>.webp` e `<id>-chefao.webp`; Escola 2, Feriados 2 e Política 1 têm uma por idioma, `COURSE_PACKS`,
  `PackPicture.tsx`): círculo cinza na prateleira, colorido no Bagageiro e com borda verde depois do
  mini chefão; a tela do pacote mostra o círculo ao lado do nome e o retrato do mini chefão (cinza até
  vencer; tocar amplia); o prêmio vira o **✉️ selo** do pacote, com carimbo azul e a data da vitória; a tela de vitória mostra o
  selo e o botão que abre os ✉️ Selos no Roteiro. Os baralhos do Who am I? vendidos na
  lojinha (Países 1 a 4, Capitais 1 e 2, Literatura 2) também têm círculo (`public/mapa/v2/baralhos/`, lista `DECK_PICTURES`), com borda verde quando têm medalha; a página do Who am I? mostra o mesmo círculo no lugar do emoji, nos 6 baralhos do jogo e nos da lojinha (cinza enquanto fechado). Pacote ainda sem desenho (fora de
  `PACK_PICTURES`, que um teste confere com a pasta) fica só com o emoji: sem círculo, retrato = emoji
  do chefão, selo = emoji do pacote. Vencido, a tela do pacote mostra 🥇, a data da vitória e a
  melhor nota (`bestPct`), como as cidades do mapa, e o botão **🔁 Refazer a prova** (sem prêmio e
  sem espera; as refeitas ficam separadas no Dashboard e contam para o 💯). Palavras novas de pacote têm **cota própria**, liberada
  depois da Sessão do dia (a cota extra, do tamanho das novas da meta, dividida com Coringas, Rádio e Porta-luvas; ver docs/02).
- **Ditados temáticos:** 400 ⛽ cada (20 frases; ver docs/04).
- **🛞 Estepe:** 150 ⛽, no máximo 2 guardados.
- **🎫 VIP** (`vouchers.ts`, componente `VipShelf` na `Shop`): retrátil depois da Premium e antes
  dos ditados, visível com a CNH. Vouchers de peça: 📻 Rádio **4.000 ⛽** e 🕵️ Who am I? **7.000 ⛽**
  (abre o jogo com o baralho Comida). O voucher entra em `TripState.kept` (`keepOpen`) e
  some da prateleira quando a peça já está aberta, pelo mapa ou por ele. Com o Who am I? aberto:
  um voucher por baralho pronto e ainda fechado, **1.000 ⛽** cada (`deckVoucherId`), sem gastar as
  escolhas do mapa; os baralhos sem cartas aparecem em "Em breve". Ids em `purchases`:
  `voucher:radio`, `voucher:whoami`, `voucher:deck:<baralho>`. Não vão para o Bagageiro.
- Gasto = soma das compras, mas pacote comprado por preço antigo conta pelo preço atual (a
  diferença volta ao tanque automaticamente, `spentFuel`).
- Compras ficam na tabela `purchases`. O modo desenvolvedor compra de graça.

## Sequência de dias, estepe e hotel

- **Um dia vale** com **10 min de estudo ativo E pelo menos um exercício inteiro terminado**
  (sessão de cards, aula/prova da Autoescola, rodada de trilha, gramática, IPA, ditado, Oficina,
  chefão). Dias antigos seguem as regras da época (`isStudyDay` com `STREAK_RULE_FROM` e
  `STREAK_BOTH_FROM`): nunca se perde sequência por mudança de regra.
- A sequência conta de hoje (ou de ontem, se hoje ainda não vale) para trás; dias cobertos mantêm
  a sequência mas não somam.
- **Estepe:** ao abrir o app (`applySpareTires`), os dias perdidos desde o último dia de estudo são
  cobertos por estepes, depois por dias de hotel, **só se houver o suficiente para todos**; senão a
  sequência se perde e os estepes ficam guardados.
- **🏨 Descanso no hotel:** a cada **14 dias seguidos** de estudo ganha 1 dia (máximo **7**
  guardados). Reserva a partir de amanhã; dá para cancelar as reservas futuras. Dia não usado em
  **6 meses** vira **100 ⛽**. Os dias se acumulam desde o início, mas só são gastos depois que a
  peça Hotel abre. Cada dia usado é uma compra de custo 0 (`hotel-day`, `usedFor` = data); o saldo
  é recalculado do histórico (`hotelLedger`).
- Calendário: 🏁 estudou, 🛞 estepe, 🏨 hotel, 🚩 sem estudo; hoje destacado até valer; dias antes
  do primeiro estudo ficam neutros.

## 💎 Platina e 💯 Zerar o app (`crowns.ts`, componente `Crowns`)

As duas últimas coroas da viagem, em retráteis próprios do Dashboard. Ambas leem só as provas
salvas (`crownTests`): 80 chefões das cidades, 4 Aduanas, os 2 rounds do Chefão Final, a CNH, os
chefões das trilhas (`TRAIL_BOSSES`, sem os desafios "em breve"; inclui os das 🃏 Palavras-coringa), os baralhos do 🕵️ Who am I? que já têm cartas (placar = soma
das melhores marcas, sobre 300; os baralhos de Países da lojinha também, quando saírem do modo desenvolvedor) e os mini chefões dos pacotes da lojinha (só os liberados, sem `devOnly`; no modo desenvolvedor contam todos os pacotes e baralhos). Nivelamento, Oficina e Zé Ferrugem ficam fora das duas.

- **💎 Platina:** ouro (70% ou mais) em todas as provas, contadas por tipo
  (`platinumGroups`): chefões das cidades, Aduanas, Chefão Final (os 2 rounds valem 1, o 🏆),
  **Chefões da Autoescola** (a CNH e os chefões das trilhas; tocar na linha abre a conta
  da CNH e de cada trilha, `parts`), baralhos do 🕵️ Who am I? (🥇 = 210 de 300; os baralhos abrem pelo mapa sem
  gastar ⛽) e **Mini chefões da lojinha** (tocar na linha abre a conta de cada prateleira: 🧃 Básicos, 🥨 Do dia a dia, ☕ Especiais, 🎁 Premium; todos os publicados; pacote não comprado = sem
  ouro; pacote novo aumenta o total). A cidade liberada pelo
  nivelamento só conta depois de vencer o chefão; a Aduana conta com a nota da prova. Conquistada, a data vai para `settings.platinumAt` e ela nunca se
  perde, mesmo quando entra prova nova.
- **💯 Zerar o app:** cada prova vale a sua **melhor nota** (0 se nunca feita; cidade liberada pelo
  nivelamento = 0 até enfrentar o chefão; pacote não comprado = 0). Dentro de cada bloco, a prova pesa
  pelo nº de perguntas (cidade 20, Aduana 50, round 100, CNH 30, pacote 20, trilha = o total salvo
  ou 10 se nunca feita, baralho do Who am I? = 30). Blocos com peso fixo (`COMPLETION_BLOCKS`): 🗺️ Viagem 60%, 🏫 Autoescola e
  trilhas 25%, 🏪 Lojinha 15%. O % mostrado arredonda para baixo (99% até completar). Com 100%, o
  título **🌟 Lenda da Estrada** vai para `settings.legendAt` e fica para sempre.

## Recompensas, recados e relatórios

- **Recompensa pessoal** (`rewards`): texto livre definido no mapa para a cidade atual; liberada ao
  vencer o chefão e guardada no Mural.
- **Recados de incentivo** (`cheers.ts`): no fim de uma sessão, no máximo um, só para algo novo e
  cada um uma vez (ids em `settings.cheersShown`): relatório do mês pronto, sequência (3, 7, 14, 30,
  60, 100, 200, 365), palavras 🟢 (10…4.000), palavras começadas (25…4.000), km (1.000…100.000),
  semana melhor que a anterior.
- **Relatórios** (Dashboard): Acumulado histórico, Mensal (comparado ao mês anterior) e Anual
  (comparado ao ano anterior), calculados do histórico: dias de estudo, dias cobertos, maior
  sequência, tempo, km, palavras novas, acertos (sem os de prova), cidades, provas e mini chefões
  das trilhas. Tempo: `33 min` → `2h05min` → `73 horas` (a partir de 24 h, `studyTime`).
- **Prova (Dashboard → Provas):** por prova, tentativas até passar, refeitas à parte, melhor nota e sua data,
  **média geral** (todas as tentativas terminadas, até passar e refeitas; as deixadas no meio 🚪
  ficam fora; arredondada, "86%"). Formato das linhas em docs/05.
