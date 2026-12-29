# 06 · Dados, backup e sincronização

## Onde cada coisa fica

- **Conteúdo** (palavras, frases, cidades, pacotes, trilhas): estático, em `src/content/` e nos
  módulos das trilhas; vai dentro do bundle e funciona offline.
- **Progresso do aluno:** IndexedDB, banco `wordtrip`, via Dexie (`src/db/db.ts`). O app pede
  `navigator.storage.persist()` para o navegador não apagar os dados com pouco espaço.
- **Um banco por idioma:** o curso de espanhol usa `wordtrip-es`, o de francês, `wordtrip-fr`, e o de italiano, `wordtrip-it` (com `-dev` no modo desenvolvedor), escolhido por
  `wordtrip.language` no `localStorage`; um seguro de outro idioma é recusado ([11-espanhol.md](11-espanhol.md)).
- **Perfil de teste do modo desenvolvedor:** outro banco, `wordtrip-dev` (`src/db/devProfile.ts`).
  Ligar o modo desenvolvedor recarrega o app nesse banco; na primeira vez ele nasce como cópia da
  viagem (mesmas tabelas do seguro). Tudo o que se faz lá (estudo, revisões, chefões, compras) fica
  só lá; ao desligar, o app recarrega no banco `wordtrip`, intacto. No cartão do modo desenvolvedor
  em Ajustes: 🔄 Copiar minha viagem (troca o perfil de teste por uma cópia nova) e 🧹 Começar do zero
  (apaga e abre o cadastro), os dois com confirmação. A sincronização com o Drive fica desligada no
  modo desenvolvedor (`syncAvailable`), para o perfil de teste nunca subir por cima da viagem.
- **🧪 Simulador do mapa:** só no perfil de teste (`src/db/devSimulation.ts`). Troca as provas do mapa
  em `bossAttempts` por vitórias inventadas (`simulated`) e guarda as originais, com a memória dos
  avisos, em `localStorage` (`wordtrip.devSim.saved`; ponto simulado em `wordtrip.devSim.stop`). O ↺
  devolve tudo; prova do mapa feita durante a simulação se perde. CNH, pacotes e cards não mudam.
- **Preferências do aparelho** em `localStorage` (não vão no backup): tema (`wordtrip-theme`),
  modo desenvolvedor (`wordtrip.devMode`), estado da sincronização (`wordtrip:sync`), token do
  Google (`wordtrip:drive-token`, vale ~1 h), "Mais sobre a palavra" aberto (`wordtrip:more-word-open`), "💬 Explicação" aberta (`wordtrip:explanation-fold`).
- **Dicionário:** `public/data/<idioma>/dictionary.json` (WordNet no inglês, Wikcionário no espanhol), gerado no build,
  baixado sob demanda e guardado no Cache Storage (fora do precache do PWA).

## Tabelas (`WordTripDB`)

| Tabela | Chave | Conteúdo |
|---|---|---|
| `profile` | `'me'` | nome, personagem (e viajante desenhado), copiloto, pet (com a raça) e Pet 2, motorhome, cidade de partida, nível declarado, fotos do Início (data URL de 512 px; as antigas, 256, opcionais) |
| `settings` | `'app'` | meta em cards e minutos, sotaque, vozes, velocidade, pomodoro, modo iniciante, 🧪 avaliação automática (`autoGrade`), recuperação, sons, lembrete do seguro, último backup, recados já mostrados, 📢 avisos lidos (`notices`) e versão das novidades (`newsFrom`), chefões já abertos (`openedBosses`), baralhos do 🕵️ Who am I? escolhidos no mapa (`whoAmIDecks`), ordem dos botões da Autoescola e do Painel escolhida pelo aluno (`blockOrders`; vai no seguro e no Drive), versões de migração (`kmScale`, `numbersTrail`) |
| `cards` | `senseId#meaning` | card de estudo: FSRS (+ `missed`), modo, sequências, origem, frases vistas |
| `reviews` | auto | cada resposta de card (inclui erros de prova com `exam: true`); resposta errada leva o tipo em `errorKind` (desde 1.53) e, com ele, `expected` e `typed` (desde 1.66, para os Padrões de erros); com a avaliação automática, `autoGraded` e `openedOptions` (desde 1.59) |
| `days` | data local `YYYY-MM-DD` | tempo ativo, cards, novas (`newCards`, com as de pacote; `packNewCards` só as de pacote; `dueReviewsDone` = respostas que gastaram vaga de revisão do plano, `skippedDone` = as que eram palavras puladas no nivelamento), km (`xp`), km do 🕵️ Who am I? (`gameKm`, já dentro de `xp`), respostas de prática, `sessionDone`, `exerciseDone` |
| `settings` (Platina e 💯) | — | `platinumAt` e `legendAt`: quando a 💎 Platina e o título 🌟 Lenda da Estrada foram conquistados (nunca se perdem) |
| `bossAttempts` | auto | toda prova: chefões (`en:…`), CNH (`school:cnh`), nivelamento (`placement:A1`), Aduana (`customs:A1`), Chefão Final (`final:1`, `final:2`), pacotes (`pack:en:pack:…`); acertos, total, passou, `unfinished`, `skipped` e `released` (linhas do nivelamento, docs/03), `mistakes`; no Chefão Final também `senseIds`, `answered` e `paused` (campos sem índice, sem versão nova do banco) |
| `rewards` | phaseId | recompensa pessoal e quando foi liberada |
| `explorer` | auto | palavras do Diário (para completar ou prontas, sentido da rota ou próprio com até 3 frases, IPA, formas, sinônimo e antônimo; `detourId` = baralho, música ou desvio antigo onde é estudada; `tripId` = 🛣️ Passeio de onde veio) |
| `detours` | auto | desvios antigos (texto importado), 🛣️ Passeios (`trip`: `leftovers` = 📋 Sobras ainda não completadas, `draft` = rascunho da tela de escolha), baralhos do 🧤 Porta-luvas (`deck`: prateleira, `tripId` do Passeio, `from` = quem enviou um baralho recebido, tentativas do mini chefão, `draft` = rascunho com as palavras escolhidas) e músicas do 📻 Rádio (`song`: artista, gênero, versos, tentativas do mini chefão, melhor % do Complete a letra e do Ditado dos versos; `draft` = rascunho da tela de escolha, sem cards) |
| `ipaCards` / `ipaReviews` | som / auto | FSRS de cada som e respostas do treino de IPA |
| `numberCards` | `num:<nível>:<item>` | FSRS dos cards da trilha dos números |
| `schoolLessons` | id | recorde de aulas e mini chefões: `ipa:*`, `dict:*`, `num:*`, `dir:*`, `gram:*`, `wild:<desafio>` (🃏 Palavras-coringa), `rival:N`, `boost:<assunto>` (rodada de treino com 80%+ que zera o 🩺 Reforço sob medida), `whoami:<carta>` (melhor marca de 0 a 10 em `best` e `playedAt`), aulas da Autoescola |
| `practiceLog` | auto | cada resposta de prática: data, trilha (`school`, `ipa`, `grammar`, `numbers`, `dictation`, `workshop`, `rival`, `directions`, `favorites`, `whoami`), detalhe, km |
| `mnemonics` | senseId | âncora da Oficina |
| `workshops` | auto | sessões da Oficina (palavras e as produzidas certo) |
| `purchases` | auto | compras com ⛽ (pacotes, ditados, `spare-tire`, vouchers `voucher:*` da 🎫 VIP) e dias de hotel (`hotel-day`, custo 0); `usedFor` = dia coberto |
| `duels` | auto | duelos enviados e respondidos |
| `dictations` | auto | ditados feitos (precisão, trilha) |
| `favorites` | senseId | sentidos marcados com ⭐ |
| `struggles` | senseId | palavras marcadas com 🚨 (vão para a Oficina; a marca sai no conserto) |
| `customizations` | senseId | 🖌️ Funilaria: card marcado (`markedAt`) e o que o aluno mudou (`editedAt` e só os campos diferentes do app: tradução, significado, frases por posição, `extra`, sinônimos, antônimo, formas); `draft` = edição salva como rascunho, ainda fora do card |
| `recordings` | `senseId#first/#latest` | áudios do aluno (**só no aparelho**) |
| `cardPictures` | senseId | 📷 imagem do aluno no card ou na carta do Who am I? (`en:whoami:…`), 512×512 (**só no aparelho**) |

Mudança de esquema: sempre uma nova `this.version(n).stores({...})` com só as tabelas/índices novos.
Nunca altere versões antigas. `getSettings()` espalha os padrões por cima do salvo, então campos
novos de `Settings` precisam de valor padrão (ou de `undefined` tratado no código).

Migrações de dados rodam ao abrir o app, nesta ordem (`App.tsx`): recalcular km se a escala mudou
(`migrateKm`), reset único da versão antiga da trilha dos números (`resetOldNumbersTrail`), perdão
de provas travadas por um bug passado (`forgiveHungTests`), aplicar estepes/hotel
(`applySpareTires`), sincronização automática. Elas também rodam depois de restaurar um backup ou
baixar do Drive.

## Seguro da viagem (backup) — `src/db/backup.ts`, `copies.ts`, `loadBackup.ts`

- "Seguro" é o **backup**. Tudo fica num bloco só em Ajustes (`TripInsurance`): ficha da viagem, Drive,
  Cópias da viagem, arquivo e lembretes. O botão principal é o Drive, quando aberto; senão, o arquivo.
- **Ficha** (`tripSummary.ts`, `TripCard`): nome, cidade, palavras e último estudo, tirados das tabelas
  do backup. Aparece antes de guardar, de abrir um arquivo e em cada cópia. Só diz ✅ se foi guardada
  fora do aparelho no dia do último estudo ou depois.
- **Aviso de lugar errado:** no navegador do iPhone, ou com 3+ dias sem estudo (`STALE_DAYS`), avisa que
  a viagem de agora pode estar no ícone, em outro navegador ou aparelho. No iPhone também vai ao 📢 Quadro.
- **Arquivo:** `wordtrip-seguro-AAAA-MM-DD.json` com todas as tabelas exceto `recordings` e
  `cardPictures` (`LOCAL_ONLY_TABLES`; valem também para o Drive e a exportação). Datas gravadas como
  `{"$date": "<ISO>"}`. Campo `version` (hoje 1): arquivo de versão mais nova é recusado com aviso.
- **Cópias da viagem** (`copies.ts`): banco à parte, `<banco>-copies`, com as 5 últimas (`MAX_COPIES`):
  uma por dia ao abrir o app (antes das migrações) e uma antes de abrir arquivo, voltar a uma cópia,
  zerar ou baixar do Drive. Viagem igual (impressão digital sem `settings`) não repete. Somem se o app
  ou os dados do navegador forem apagados; voltar a uma cópia não conta como backup.
- **Toda troca passa por `openTrip`:** guarda a cópia (se falhar, nada é trocado), substitui tudo e roda
  as migrações. Tabelas desconhecidas são ignoradas. Gravações e imagens das palavras do aluno seguem a
  palavra (chave: `createdAt` + palavra), mesmo que o número dela mude; as de palavras que saíram ficam
  guardadas no banco das cópias e voltam com elas.
- **Primeira tela:** "Já tenho uma viagem" procura no Drive ou abre um arquivo; se há cópias no
  aparelho, elas aparecem antes de tudo.
- **🧨 Zerar tudo** guarda uma cópia (há a opção de apagar as cópias também) e desconecta do Drive, para
  a viagem nova não substituir a que está lá.
- Lembrete no Início a cada N dias (padrão 7; 0 desliga) desde o último backup ou o início da
  viagem. Ao fim de uma lição, chefão ou mini chefão (`saveNudge`, ligado por padrão): sincroniza
  se o Drive estiver conectado; senão (ou se falhar) mostra lembrete com atalho para o seguro.
- Atualizar o app não apaga dados. Apagam: limpar dados do navegador, desinstalar, mudar o domínio
  do site, ou (iPhone) 7 dias sem abrir o site sem estar instalado na tela inicial. **No iPhone o ícone
  e o navegador têm armazenamentos separados**, e apagar o ícone apaga o dele; no Android, o ícone usa o
  armazenamento do navegador que o instalou.

## Sincronização com o Google Drive — `src/sync/`

- Login com Google Identity Services (token, sem backend), escopo
  `https://www.googleapis.com/auth/drive.appdata`: o app só enxerga a **pasta escondida do app**
  (appDataFolder) no Drive do próprio usuário, nunca os outros arquivos.
- A viagem inteira é **um arquivo** `wordtrip-viagem.json` (mesmo formato do backup).
- Decisão (`plan.ts`, puro e testado), comparando com o que este aparelho sincronizou por último
  (impressão digital FNV-1a dos dados, ignorando a data do backup, e `modifiedTime` do arquivo):
  sem arquivo → envia (se há dados); primeira vez no aparelho → instalação vazia baixa, senão
  conflito; só o Drive mudou → baixa; só o aparelho mudou → envia; os dois → **conflito** (o aluno
  escolhe qual viagem fica; a outra é substituída). Cada opção pede confirmação ("Sim, substituir" /
  "Voltar") dizendo o que será substituído; a que sai fica nas cópias.
- Automática ao abrir o app e quando ele vai para o segundo plano, só com token válido e sem
  conflito pendente. Token expirado: cartão no Início pede um toque. Cada envio conta como backup.
- No cadastro, "Já tenho uma viagem" → "Procurar no meu Google Drive" traz a viagem.
- App vazio nunca envia por cima do Drive: baixa. A viagem que sai numa troca (daqui ou do Drive) fica nas cópias.
- Peça do painel: aparece com a CNH, abre no chefão do Rio.

### Configuração do Google Cloud (sem segredos)

O client id OAuth fica em `src/sync/drive.ts` (`GOOGLE_CLIENT_ID`); é público por natureza (não há
client secret no fluxo de token do navegador). Para recriar:

1. Criar um projeto no Google Cloud e ativar a **Google Drive API**.
2. Tela de consentimento OAuth: tipo externo, escopo `drive.appdata`.
3. Credencial **OAuth client ID** do tipo "Aplicativo da Web", com **origens JavaScript
   autorizadas**: a origem do GitHub Pages (`https://wordtrip-app.github.io`) e
   `http://localhost:5173` para desenvolvimento. Se o domínio mudar, acrescente a nova origem.
4. Colocar o client id em `GOOGLE_CLIENT_ID` (string vazia desliga a sincronização no app).
5. O app está em **modo de teste**: só contas cadastradas em *Público → Usuários de teste* (até
   100) conseguem entrar; as outras recebem erro 403. Para abrir a todos, é preciso publicar o app
   (verificação do Google). Nunca coloque e-mails de testadores no repositório.

## Arquivo de baralho — `src/deck/share.ts`

`wordtrip-baralho-<nome>.txt` leva **um** baralho do 🧤 Porta-luvas para outra pessoa (docs/04). Não é
seguro: não tem progresso, e carregar só acrescenta. Campo `version` (hoje 1): arquivo de versão
mais nova é recusado com aviso. Tudo o que vem no arquivo é conferido campo a campo.

## Exportar dados — `src/db/dataExport.ts`

- **CSV** (`wordtrip-palavras-AAAA-MM-DD.csv`): uma linha por card com palavra, tradução, nível,
  semáforo, revisões, esquecimentos, intervalo, próxima revisão, origem. Separador `;` e BOM para
  o Excel em português.
- **SQL** (`wordtrip-dados-AAAA-MM-DD.sql`): script SQLite com todas as tabelas do backup
  (objetos achatados em colunas `pai_filho`, listas em JSON) e uma tabela `words` para `JOIN` por
  `senseId`.
- Peça do painel: abre no chefão de Noronha. Não substitui o seguro.
