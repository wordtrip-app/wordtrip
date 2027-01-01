# 04 · Trilhas e práticas

Tudo aqui é **prática fora do calendário de revisões** dos cards da rota (exceto onde dito): dá km
de "demais", conta para a sequência e grava cada resposta em `practiceLog` (com a trilha e o
detalhe), mas não mexe no FSRS das palavras. As trilhas guardam o recorde dos chefões em
`schoolLessons` (melhor nota, total, data da primeira vitória).

**Padrão das trilhas da Autoescola:** desafios em cadeia; o primeiro está aberto e cada chefão
vencido abre o seguinte, **sem esperar o mapa**. O que está adiante da viagem mostra
`💡 Recomendado ao …`. Os chefões se vencem com **70%**, não têm limite de tentativas e, se o aluno
sair no meio, recomeçam do zero (aviso leve). Cada desafio mostra, num título de três linhas, o ícone e
"Desafio N", a medalha da melhor nota ao lado do assunto e uma linha cinza com a nota ou o progresso (ver docs/03). Treinos livres têm quantidade escolhida: mínimo 10
(ou tudo, se houver menos), máximo o disponível, até 50 (`roundSize.ts`).

**Um chefão por tema** (`school/bossCast.ts`, telas em `components/TrailBoss.tsx`): o mesmo personagem em todos os
desafios do tema e em todos os cursos. A prova não depende dele: ele é só o rosto, o nome e as falas.

| Tema | Chefão |
|---|---|
| Gramática | 👩‍🏫 Dona Vírgula |
| Palavras-coringa | 🤹 Joca Coringa |
| Números | 👨‍🔬 Professor Tabuada |
| Direções | 🤠 Norberto Sem-Norte |
| Ditado | 💃 Madame Gramofone |
| IPA | 🧑‍🌾 Guarda-florestal Orelhão |
| Habilitação (CNH) | 🧑‍✈️ Seu Freitas Freio de Mão |
| Oficina | 🧰 Zé Ferrugem (falas próprias, `workshop/rival.ts`) |

- No topo de cada trilha, um cartão com o rosto e o nome. **⚔️ Enfrentar** abre a **página do chefão**, sempre colorida:
  retrato, fala (muda de um desafio para outro, sempre a mesma no mesmo desafio), desafio, tamanho da prova, 🥇 70% e a
  melhor nota. A prova só começa no botão dela, e o aviso de saída também.
- No resultado, o rosto ao lado do título ("Você venceu a Dona Vírgula!" ou "A Dona Vírgula venceu desta vez"), a fala
  e, na vitória, **📤 Compartilhar a vitória** (`trailBossCard`): chefão, tema, nome do desafio e nota. Na derrota,
  ⚔️ Tentar de novo na hora (menos a CNH). A página de um desafio vencido também compartilha, com a melhor nota.
- **Desafio Final** é a prova que fecha a trilha (Números, IPA e a CNH); **Desafio Bônus**, os níveis avançados depois dela.
- Quem completa a trilha ganha a **conquista** dela (docs/03, Mural): um cartão no resultado e, depois, no topo da página da trilha.
- As imagens (as mesmas em todos os cursos) ficam em `public/mapa/v2/autoescola/`, na lista `TRAIL_BOSS_PICTURES` de
  `components/pictures.ts`. Sem imagem, o emoji aparece sobre as cores do tema.

**Espanhol:** as mesmas trilhas, com conteúdo próprio em subpastas `es/`; o que muda está em
[11-espanhol.md](11-espanhol.md), seções Autoescola e Painel do motorhome.

**Francês:** as trilhas da Autoescola também têm conteúdo próprio, em subpastas `fr/` ([12-frances.md](12-frances.md), seções
Autoescola, Painel do motorhome e Qui suis-je ?).

**Italiano:** idem, em subpastas `it/` ([13-italiano.md](13-italiano.md), seções "Autoescola" e "Chi sono?").

## 🚗 Autoescola e CNH (`src/school/`)

- Para quem se declarou "do zero" ou "pré-iniciante": o mapa fica trancado (cidades com cadeado)
  até a **prova da CNH**. Os outros níveis já começam com a CNH.
- **10 aulas iniciais:** alfabeto, cumprimentos, números, pronomes e verbo *to be*, cores, família,
  casa e objetos, comida, tempo (dias e meses), perguntas. Cada item = inglês + português + emoji,
  com IPA dos dois sotaques (`school/ipa.ts`), que aparece também na lista "conheça as palavras". Aula = "conheça as palavras" (ouvir e repetir) +
  quiz de múltipla escolha (ver em português → escolher o inglês; ver o inglês → escolher o
  português; ouvir → escolher). Aula passa com **80%**, repetível à vontade.
- **CNH:** 30 perguntas de todas as aulas, 70%, regras de tentativa iguais às do chefão. Com a CNH
  o mapa abre e o selo aparece no topo do mapa.
- A Autoescola fica sempre aberta para "reciclagem": no Início, é o botão **🪪 Habilitação** do bloco
  🚗 Autoescola, que reúne as trilhas (o Painel do motorhome reúne as ferramentas; ver docs/05).

## 🔢 Trilha dos números (`src/numbers/`)

- 6 desafios (blocos retráteis) + 🏔️ Desafio Bônus; cada **nível é um baralho de 30 cards
  fixos**, cada card com FSRS e semáforo próprios (tabela `numberCards`, id
  `num:<nível>:<item>`), como um pacote.

| Desafio | Níveis (abre após vencer…) |
|---|---|
| 1 · Números | Números 1 (0–100 e centenas; livre) · Números 2 (milhares, milhões, decimais, zero "oh"; após Números 1) |
| 2 · Preços | Preços (após Números 1) — dólar no US, libra no UK, jeito completo e do dia a dia |
| 3 · Horas | Horas (após Preços) — digital e tradicional, a.m./p.m., noon/midnight |
| 4 · Datas | Datas 1 (dia, mês, ordinais, andares, endereços; após Horas) · Datas 2 (anos, décadas, séculos, BC/AD; após Datas 1) |
| 5 · Medidas | Medidas (após Datas 1) · Medidas 2: conversões (após Medidas; perguntas de escolher + frase em inglês para memorizar) |
| 6 · Contas | Contas 1 (quatro operações e frações; após Medidas) |
| Bônus | Contas 2 (%, potência, raiz, média, sinais; após Contas 1; 💡 A2 ou 6.000 km) · Contas 3 (geometria; após Contas 2; 💡 B1 ou 15.000 km) |

- Jeitos de perguntar misturados: **read** (ver e escolher como se fala), **listen** (ouvir e
  digitar em algarismos), **write** (ler por extenso e digitar), **hear** (ouvir e escolher, para o
  que não se digita, como datas), **quiz** (escolha própria, nas conversões). Opções erradas:
  confusões clássicas (*thirteen × thirty*) e itens vizinhos.
- Treino = o baralho inteiro, 🔴 primeiro. Card igual ao da rota (tarja, semáforo, formas por
  extenso separadas por "ou (or)" com pausa no áudio, tradução, IPA dos dois sotaques, "Volta em").
  Nota com a 🧪 avaliação automática (`numbers/grading.ts`, mesma escada do card): digitou certo =
  Fácil, escolheu = Bom, typo "Quase!" desce um degrau, erro = Errei; sem Super Fácil. Desligada:
  botões Difícil/Bom/Fácil depois de acertar; erro = Errei. Vírgula decimal é aceita com aviso.
- Medidas mostram embaixo da resposta a **📋 tabela** retrátil da medida (fórmula, valores
  comuns, truque; `guides.ts`).
- O Professor Tabuada aparece quando 24 de 30 (80%) estão 🟡/🟢: 20 perguntas sem repetir card. Vencer os 6
  desafios (não o Bônus) abre o **🏆 Desafio Final** (20 perguntas) → 🔢 Selo dos números.
- Só o nível da vez começa aberto; nível vencido troca o ícone pela 🥇 e fica com o botão esmaecido.
- **Treino livre** abaixo da trilha: categorias (cores incluídas), nível e quantidade; não mexe na
  trilha.

## 🧭 Direções (`src/directions/`)

- No roteiro britânico, as palavras e os caminhos são os de lá ([15-roteiro-britanico.md](15-roteiro-britanico.md)).
- 5 desafios, todos prontos: 🧭 As palavras do caminho, 🏢 Em lugares fechados, 🚶 Na rua, 🚕 No
  transporte e 🛰️ GPS e instruções longas.
- Cada desafio tem o seu mapinha (`map`: lugares + linhas). O 1º é um bairro (`TOWN`); o 2º é o
  térreo de um shopping (`MALL`), com o mesmo desenho (corredor principal e dois corredores
  cruzando), para "à esquerda/à direita" funcionar igual. O 3º é o centro da cidade (`STREETS`),
  de novo com o mesmo desenho, com o semáforo na primeira esquina, quadras contadas e pontos de
  referência ("continue até ver o hospital"). O 4º é um mapa de metrô (`SUBWAY`, `stations: true`):
  linha vermelha na horizontal e azul na vertical, cruzando na Central; o aluno sai do 📍 em
  Airport e toca a estação onde desce (contar paradas, sentido, baldeação). O 5º é uma rodovia
  (`HIGHWAY`): o aluno sai do 🚗, com placas EXIT 1 a 3, alças dos dois lados e uma bifurcação; o
  GPS é **só ouvido** (`listenFirst`): o texto aparece depois da resposta ou com 👁️ Mostrar o texto. O 2º ensina a pegadinha do andar: nos
  EUA, *first floor* é o térreo.
- Cada desafio: **✍️ palavras** (rodadas de 10: ver português, ver inglês ou ouvir), **🗺️ Siga o
  caminho** (rodadas de 6: o app lê e mostra instruções e o aluno toca, num mapinha SVG, o lugar
  aonde elas levam, saindo do 📍) e **⚔️ chefão** (14 palavras + 6 caminhos, 70%). O
  chefão só aparece depois de **16 respostas de treino** no desafio (uma rodada de cada, contadas no
  `practiceLog`, `bossReady`); vencido, fica sempre disponível.
- Depois da resposta, a palavra mostra a **IPA** do sotaque (`directions/ipa.ts`, nos 4 idiomas) e 🔊 🐢;
  no Siga o caminho, 🔊 🐢 ficam sempre antes da frase.
- **Tela do Siga o caminho:** explicação em 2 linhas + "mais" fora do painel; a instrução numa janela com
  alça de altura (`PassageWindow`); o mapa ocupa o espaço que sobra até o rodapé (`useMapHeight`), para
  caber inteiro; veredito acima do mapa e Continuar preso no rodapé. **Traduzir** abre a tradução antes
  da resposta: já vem aberta no modo iniciante, não existe no chefão e, quando o treino é só
  ouvir (GPS, `listenFirst`), só aparece depois de "Mostrar o texto".
- Aberta desde o início (útil para quem vai viajar logo).

## 🕵️ Who am I? (`src/whoami/`, conteúdo em `content/en/whoami/`, tela `WhoAmI`, `/who-am-i`)

- No curso de espanhol o jogo se chama **¿Quién soy?** e tem baralhos próprios ([11-espanhol.md](11-espanhol.md)).
- Jogo de adivinhar no estilo Perfil. Peça do painel (`whoami`): aparece trancada com a CNH e abre
  ao passar na 🛂 Aduana do B1 (`customs:B1`).
- 6 baralhos de 30 cartas (`DECKS`), dos temas mais fáceis para o mais difícil: 🍔 Comida, 🛋️ Objetos
  de casa, 👩‍⚕️ Profissões, 🎬 Filmes e séries, 💼 Negócios e finanças, 🏞️ Lugares dos EUA (no roteiro britânico, 🏰 Lugares do mundo britânico), todos prontos. Um baralho sem cartas
  mostraria 🚧 Em breve (o código ainda aceita isso, para baralhos futuros).
- **Desbloqueio:** Comida é o presente da Aduana do B1. Vencer o chefão das cidades 56, 62,
  68, 74 e 80 (`CHOICE_MILESTONES`) dá **mais um baralho** (`settings.whoAmIDecks`),
  sem poder trocar depois: o primeiro é sempre Objetos de casa, Lugares dos EUA só abre depois de todos os
  outros, e entre eles o aluno escolhe a ordem (`choosable` em `deckAccess`). Quem já jogou Lugares dos EUA,
  do tempo em que era o primeiro, continua com ele aberto. Atalhos na prateleira 🎫 VIP da lojinha (docs/03): o voucher do jogo abre a peça com Comida, e cada voucher de baralho abre um baralho sem gastar escolha (`deckAccess` lê `deckVouchers`).
- **Baralhos da lojinha:** Países 1 a 4 ("I am a country.", do Básico ao Premium) e Capitais 1 e 2 ("I am a capital.", Especiais e Premium) e Literatura 2 Clássicos ("I am a classic book.", Premium: 30 livros clássicos pelo título em inglês; a pista mais fácil dá o título no Brasil, e a carta virada mostra os dois, sem bandeira) (`SHOP_DECKS`) são vendidos nas
  prateleiras (docs/03) e abrem na compra, mesmo com o jogo ainda trancado: jogam em
  `/baralho/<id>`, fora da trava da peça, com as mesmas regras, pontos e medalhas. Na carta virada, a resposta vem com a bandeira do país ("✔️ 🇧🇷 Brazil"; nas Capitais, a do país dela: "✔️ 🇧🇷 Brasília"; `flags.ts`); nunca numa pista, porque entregaria a resposta. Como são pacotes da lojinha (do Básico ao Premium), seguem a regra geral dos baralhos: botão **Traduzir** (grátis, não tira ponto) mostra embaixo de cada pista aberta a tradução em português (`cluesPt`), e a carta virada mostra também o nome do país ou da capital em português (`answerPt`); com o **modo iniciante** ligado em Ajustes, a tradução já vem aberta. A resposta continua digitada em inglês. Os 6 baralhos do mapa (B1) não têm tradução.
- **Áudio e pular** (todos os baralhos): cada pista aberta tem um 🔊 pequeno (velocidade normal), e a
  carta virada tem 🔊 🐢 e a IPA da resposta (`content/en/whoami/ipa.ts`, gerado por
  `scripts/build-whoami-ipa.mjs`). No fim da página, sem ficar preso, **Pular esta carta** manda a carta
  para o fim da rodada com as pistas e os erros que já tinha; na última carta, encerra a rodada.
- **Página do baralho**: cada baralho aberto, do mapa ou da
  lojinha, ganha uma página como a do pacote da lojinha (`DeckPage`): a imagem quadrada do
  baralho (`public/mapa/v2/baralhos/`) com o nome, presa no topo no lugar da capa do jogo, o texto do baralho (`about`), 🕵️ Seu placar
  (medalha, pontos, cartas jogadas, quanto falta para a próxima medalha), 🕵️ Jogar o baralho
  (`?jogar=1`) e o retrátil das cartas já jogadas com a melhor marca de cada uma (as não jogadas
  ficam escondidas, para não entregar respostas). Na lista do Who am I? e no 🧳 Bagageiro, tocar no
  círculo abre a imagem e tocar no resto da linha abre a página.
  Na rodada, a imagem do baralho também fica presa no topo (`DeckCover`); a capa do jogo só aparece na
  página principal.
- **Carta:** "I am a place." e 10 botões numerados. Por trás deles estão as 10 pistas (escritas da
  mais difícil para a mais fácil), **embaralhadas a cada vez**. O aluno toca num número, lê a pista e
  digita o palpite ou abre outra. A pista mais nova fica no topo da lista, e o campo do palpite com o
  botão Responder fica preso no rodapé. Palpite errado mostra, em cima do campo, um aviso com as
  tentativas que restam; as frases mudam a cada erro e são sorteadas (`whoami/messages.ts`).
- **📷 Sua imagem** (`GameCardPicture`, id `en:whoami:<id da carta>`, `whoami/picture.ts`): opcional, em
  todos os baralhos (lojinha também). O convite aparece só com a carta virada e na lista de cartas
  jogadas da página do baralho, nunca durante as pistas. Fica com as imagens dos cards: mesmo corte,
  mesmo limite de 500 e mesmo .zip; não conta como personalizada na Funilaria.
- **Pontos (= km e ⛽):** a carta vale 10. A 1ª pista é grátis, cada pista a mais tira 1 e cada
  palpite errado tira 2. Acertou: ganha o que sobrou (mínimo 1). Com 3 erros ou 0 pontos, a carta é
  perdida: o app mostra a resposta e as pistas abertas, e ela vale 0. Não há alternativas.
- **Resposta:** aceita a resposta e os outros nomes (`accepted`), sem diferenciar maiúsculas, com ou
  sem *the*, pontos ou "Saint/St."; em nomes de 6 letras ou mais, aceita um erro de digitação.
- **Placar do baralho** = soma da melhor marca de cada carta (teto 300). Só o que passa da marca
  anterior vira km e ⛽ (`kmGain`). Uma carta já jogada só melhora a marca **7 dias** depois da
  última vez que contou; antes disso, ela entra como **treino**, sem km. A rodada traz primeiro as
  cartas que ainda podem pontuar, em ordem aleatória; se nenhuma pode, a rodada inteira é treino.
- **Medalhas** pelo placar: 🥇 210 (70%), 🥈 150, 🥉 90. Cada baralho com cartas entra na 💎 Platina
  (🥇) e no 💯 (bloco da Autoescola, peso 30), veja docs/03.
- Cada carta salva numa linha `schoolLessons` (`whoami:<id da carta>`: `best` e `playedAt`). Os km
  ficam também em `days.gameKm`, para sobreviver a uma mudança de escala de km.
- Não usa FSRS, semáforo nem Revisões: as cartas não são cards de estudo.

## 🃏 Palavras-coringa (`src/wildcards/`, conteúdo em `content/en/wildcards/`)

- Verbos que servem para quase tudo. A trilha é **completa**: traz todos os sentidos e phrasal
  verbs do verbo, inclusive os que já estão no mapa ou num pacote (`fromRoute`: o 1º sentido
  `:v:1` de cada verbo, get on/off/up, take off, keep away e, dos pacotes, take up e put on). Esses
  usam **o mesmo card** (ninguém revisa o mesmo sentido duas vezes; visto na trilha, já conta como
  visto na cidade) e ganham 3 frases novas da trilha, diferentes das do mapa. Expressões prontas
  (take care, have fun, make sure…) ficam só no mapa. Grátis, aberta desde o início.
- Um desafio por verbo, em cadeia (ícone 🃏 em todos, título = o verbo). Trilha completa, 8
  desafios: **get** (18), **take** (18), **make** (14), **have** (13), **go** (14), **put** (14),
  **keep** (14) e **come** (14), cada card próprio com 3 frases.
- **Exceção ao resto deste arquivo:** as palavras são **cards de verdade**, no FSRS, estudados como
  os de um pacote da lojinha (sessão `pack` com `coringa=<verbo>`, cota dos pacotes, degustação de
  10, selo 🃏 Coringa; ver docs/02). **🏋️ Treinar as palavras** = `revisit` do desafio.
- Cada desafio mostra a barra do semáforo (depois da 1ª palavra vista), "N de M palavras vistas" e,
  num retrátil fechado, a lista das palavras (padrão favoritos, semáforo à esquerda).
- **⚔️ Chefão:** 10 perguntas escritas (sem tradução nem dica, `BossQuestionCard`), 70%,
  aparece quando **todas as palavras do desafio foram vistas** (ou depois de enfrentado uma vez).
  Recorde em `schoolLessons` (`wild:<id>`); palavras erradas voltam para a revisão em 🔴
  (`markExamMisses`), como no pacote. Sem limite de tentativas; vencer abre o próximo desafio.

## 📝 Gramática (`src/grammar/`)

Trilha em 4 grupos, cada um com sua cadeia de desafios (o 1º de cada grupo aberto):

| Grupo | Desafios, em ordem |
|---|---|
| ⏳ Tempos verbais | present simple, negativa no presente, present continuous, past simple, future will, going to, present perfect |
| 📐 Regrinhas | a/an, singular e plural, in/on/at (tempo), in/on/at (lugar), posse 1 (my/his/their, ’s e s’), much/many, comparativos (bigger than, more famous than, as … as), the com países, posse 2 (mine/yours, whose, a friend of mine), superlativos (the biggest, the most famous), for/since, make/do, say/tell |
| 🔗 Conectivos | 1 and/but/or/because/so · 2 first/then/after that/finally/also · 3 however/although/even though/instead · 4 besides/by the way/anyway/actually/therefore · 5 nevertheless/furthermore/moreover/whereas |
| 🪤 Armadilhas | pronúncias que constrangem (beach × bitch), falsos cognatos, frases que soam grosseiras (I want → Could I have…) |

- Tempos verbais: frases **geradas** a partir dos verbos da rota (`VERB_FORMS`) com marcador de
  tempo e tradução por um conjugador português próprio (`portuguese.ts`); escolher ou digitar.
  Regrinhas, conectivos e armadilhas: frases escritas à mão (`rules.ts`), sempre de escolher.
- Cada desafio: treino de 10 frases; **chefão** (10 perguntas, 70%) aparece depois de **10
  respostas treinadas** naquele assunto (contadas no `practiceLog`). Vencer abre o próximo desafio
  do grupo e libera o assunto no **🎯 Treino livre** (`/gramatica/livre`), que só tem assuntos
  vencidos. Desafio já vencido fica aberto mesmo que um desafio novo entre antes dele na cadeia.
- Marcos recomendados em `GRAMMAR_TOPIC_OPENS` (`game/features.ts`), na ordem em que o assunto
  aparece nas frases da viagem. Ao entrar, só o próximo desafio a vencer vem aberto.
- `/gramatica?tema=<id>` abre direto um assunto (link dos padrões de erros do Dashboard).

## 🏕️ Trilha de IPA no camping (`src/ipa/`)

- 39 sons do inglês, cada um com símbolo grande, comparação com o português e dicas, em 5
  desafios: 🎣 Pescaria (ə, ɪ, iː, æ, θ), 🧗 Escalada (outras vogais), 🌲 Trilha na mata
  (ditongos), 🛶 Canoagem (consoantes traiçoeiras), 🔥 Fogueira (o resto).
- **Treinar:** cada som é um card FSRS (`ipaCards`), sessões de 10 com até 4 sons novos do
  desafio atual. Perguntas: ouvir uma palavra e escolher o símbolo, ver o símbolo e escolher a
  palavra, par mínimo (ship × sheep). Respostas em `ipaReviews`. Os símbolos seguem o sotaque.
- **Semáforo:** acertar = Bom, errar = Errei (sem a regra da escrita: 🟢 = próxima volta ≥ 21
  dias). Repetir o som no mesmo dia não mexe na agenda. Sem erros, chega ao 🟢 em 4 a 14 dias.
  Cada som da lista mostra erros e acertos do treino (de `ipaReviews`; chefões não contam) e
  quando volta; ⓘ "Como um som chega ao 🟢" ao lado da legenda.
- Chefão do desafio quando 80% dos sons estão 🟡/🟢 (70% para vencer). Tem 2 perguntas por som
  (mínimo 10); o mesmo som nunca repete a pergunta: muda o tipo e, se der, a palavra. Depois de vencer, **👂
  Treinar os sons deste desafio** e ⚔️ Enfrentar de novo. Recomendados: desafio 2 após a CNH,
  3 após o chefão da cidade 1, 4 após São Paulo, 5 após o Rio. **Desafio Final**
  (20 perguntas de todos os sons) → conquista 👂 Ouvido afiado.

## 🎧 Ditado (`src/dictation/`)

- O app lê uma frase (voz do navegador) e o aluno escreve a frase inteira. Correção palavra por
  palavra, ignorando maiúsculas e pontuação: ✔ certa, ≈ quase (ortografia), ✘ errada, … faltou,
  − a mais; duas linhas (o que foi digitado e a correta, com tradução). Tudo verde = "✔ Perfeito!";
  só erros pequenos = "😉 Considerei correta".
- Frases vêm de palavras **já estudadas** (sem aspas nem algarismos, 4+ palavras), começando pelas
  vistas há mais tempo; nunca das palavras da própria sessão.
- **Na Sessão do dia**, a partir de Medellín (`en:a2:10`): 1 ditado a cada 6 cards, até 3.
- **Trilha** (8 desafios, recomendados no marco indicado): 🚲 Frases curtas 4–6 palavras (cidade
  4) · 🛵 médias 7–9 (cidade 6) · 🔗 contrações (cidade 8) · 🚗 longas 10+ (fim do A1) · ⏩
  velocidade normal, sem 🐢, 2 audições (A2 cidade 4) · ❓ perguntas e falas de diálogo (A2 cidade
  8) · 💬 frases do dia a dia (A2 cidade 10) · 📜 duas frases seguidas (B1 cidade 1). Treinos de 10;
  chefão de 8 frases depois de 10 treinadas, vence com 70% **das palavras**.
- **🎧 Treino livre** (`/ditado/livre`, `src/dictation/freeRound.ts`): página própria, aberta pelo
  botão no topo da trilha após vencer o desafio 1. Mesmos filtros das 🔁 Revisões (Nível,
  Semáforo, Tema, Origem, com chave e contagem em cada botão) sobre as frases dos cards já
  respondidos, mais **Tipo de frase** (🚲 Curtas, 🛵 Médias, 🔗 Contrações, 🚗 Longas, ❓
  Perguntas, 💬 Dia a dia; cada tipo abre ao vencer o seu desafio) e **🎯 Só as que mais
  errei** (frases cuja última tentativa não foi perfeita, a pior primeiro). O Tema abre com o
  desafio 2 e o Só as que mais errei com o 3. Sem filtro, 70% das frases vêm das últimas 3
  cidades. Rodadas de 10 a 50 frases, com 🔊 e o 2º botão (🐢/🐆, velocidade dos Ajustes).
  Links antigos `?livre=…` levam à página nova.
- **Ditados temáticos** da lojinha (400 ⛽): Aeroporto e imigração, No restaurante, Hotel e
  hospedagem; 20 frases cada, rodadas de 10 começando pelas não dominadas; dominada = 90% das
  palavras certas. Resultados em `dictations` (id `<packId>#<n>`).

## 🔧 Oficina e o rival (`src/workshop/`)

Papéis: a **Oficina conserta**, o **Zé Ferrugem prova** e as **🔁 Revisões treinam**.

- **Quem entra** (`workshopQueue`, `struggling`): só palavras que travam de verdade. Um erro solto
  (distração, toque errado, palavra nova) não basta: o FSRS já traz a palavra antes.
  - **🚨 marcada pelo aluno** (card depois de responder, card aberto do ⭐ Favoritos, cards do
    Dicionário; tabela `struggles`): entra sempre, na frente da fila, com "🚨 você marcou"; a marca
    sai sozinha no conserto.
  - **Teimosa:** erro em **3 dias diferentes nos últimos 30**.
  - **Esquecida:** sabia (acerto num dia anterior) e errou, em **2 dias nos últimos 60**.
  - Só conta erro de palavra: digitação é acerto e **erro de forma** (-s, -ed…, docs/02) fica de
    fora; vários erros no mesmo dia contam como 1. Erros de prova contam igual.
- Fila de até **10**: 🚨 primeiro (marca mais antiga primeiro), depois as que travam, piores primeiro
  (dias esquecidos × 2 + dias com erro). Precisa de pelo menos 3 para o convite no Início (1ª vez, a
  cada 30 dias ou depois de vencer um chefão de cidade).
- Quatro estações por palavra: **⚓ âncora** (associação escrita pelo aluno, uma por palavra,
  mostrada no card nas revisões; as 600 palavras do A1 têm sugestão com "✏️ Usar esta âncora"),
  **✍️ produção** (português → inglês), **🎧 ditado** e **💬 frase própria** (precisa usar a palavra
  em alguma forma).
- **Conserto único:** terminou as 4 estações, a palavra sai da fila na hora (`workshops` guarda a
  data). Só volta se **cumprir a regra de novo só com erros depois do conserto**; aí aparece com
  **🔙 voltou** e a
  estação da âncora mostra a antiga para manter ou trocar.
- **⚓ Minhas âncoras** (`/oficina/ancoras`, botão dentro da Oficina): retráteis por tema (primeiro
  tema da palavra, "Outras" no fim), todos fechados, com o resumo "N · 🔴2 🟡3"; dentro, ordem
  alfabética com o semáforo da palavra e ✏️ editar / 🗑️ apagar. A busca (palavra, tradução ou texto)
  mostra os resultados abertos, sem os grupos.
- **🩺 Reforço sob medida** (`grammarBoost.ts`, no topo da Oficina): quando o mesmo erro de forma
  aparece **5+ vezes em 30 dias, em 2+ dias** (lições e provas), mostra o tipo, a regra e
  "📝 Treinar (10)" (treino do assunto na Gramática, `/gramatica?tema=…&modo=treino`, frases
  geradas com os verbos da rota). Uma rodada de treino do assunto com **80%+** (qualquer um dos
  dois treinos) zera a contagem (`schoolLessons` `boost:<assunto>`). Sem links externos.
- **🎯 Treino misturado com as suas frases** (`ownSentences.ts`, `formContrast.ts`,
  `/gramatica?tema=…&modo=suas&tipo=<erro>`): aparece no Reforço, acima de "📝 Frases variadas (10)", quando
  há **3+ frases de cards** na forma errada (dos sentidos com mais erros desse tipo nos últimos 30 dias; com
  menos, todo o histórico). O botão é a pergunta que a rodada faz: "Singular ou plural?", "Com -s ou sem
  -s?", "Qual forma combina?" (gênero e número) ou "Qual é a forma certa?" (tempos). Linha "Frases
  misturadas dos seus cards: goes, makes… e mais N".
  - Rodada de 10, **digitada** (sem alternativas): **5 na forma que o aluno erra e 5 nas outras formas dos
    mesmos cards**, em ordem sorteada, para treinar a leitura da frase e não só a ortografia. As frases vêm
    como estão no card (📌 Sua frase).
  - No presente simples (3ª pessoa sem -s e -s onde não vai), cada metade tem até 3 frases do card e completa
    com variações (🔀): troca de quem faz a ação (He, She, My brother, My friend, I, You, We, They, My
    parents), a negativa (doesn't/don't ____) e a pergunta (Does/Do … ____?). Só varia frase que começa com
    uma pessoa logo antes da lacuna; sem troca de pessoa se o resto aponta para ela (his, her, my…); nenhuma
    variação com outro verbo da mesma pessoa ("sits … and reads"), nem com be ou have got.
  - Cada frase do card entra no máximo 2 vezes. O que faltar para 10 vem das frases geradas do assunto.
  - Nos treinos que misturam tempos, a tradução aparece antes da resposta (a frase sozinha aceitaria mais de um).
  - Depois de responder: a **pista** da frase destacada ("Every", "The bus", "don't") com o porquê; sem pista
    clara, a regra do assunto. Nos outros idiomas, o nome da forma ("particípio no feminino"). Nas variações,
    a frase original do card com a tradução (📌 No seu card).
  - Substantivo que também é verbo (drinks, books) conta como erro de plural, não de 3ª pessoa.
- No fim do conserto, botão **🔁 Treinar nas Revisões** (abre as Revisões com o filtro da Oficina).
- **🧰 Zé Ferrugem:** o banco dele é só o que já foi **consertado** (mais antigos primeiro). Com 10
  palavras ainda não desafiadas, ele provoca e desafia: ler a frase em português e digitar a
  palavra; 70% → **75 ⛽** e conquista no Mural. Mesmas palavras até vencer; depois volta com outras
  10 (`schoolLessons` `rival:N`).

## 🖌️ Funilaria (`src/bodyshop/`, telas `Bodyshop` em `/funilaria` e `BodyshopEdit` em `/funilaria/:id`)

O aluno personaliza os cards do app (só cards de palavra; frases prontas, minidiálogos e as
palavras próprias do Diário ficam de fora: estas se editam no Diário).

- **🖌️ no card** (depois de responder, card aberto dos ⭐ Favoritos e Dicionário), ao lado da ☆ e da
  🚨: apagado; o toque **marca** o card para a Funilaria (acende, aviso "Foi para a Funilaria"
  com "Personalizar agora"; no estudo, "Personalize quando quiser no 🎛️ Painel"). Tocar de novo num card só marcado tira a marca. Card já personalizado:
  o toque abre a edição. No meio do estudo (e no Dicionário aberto do card) o 🖌️ só marca: nunca
  tira o aluno do card, porque a resposta só é salva no Continuar.
- **Página 🖌️ Funilaria** (botão no 🎛️ Painel, sempre aberto, como os ⭐ Favoritos): busca de
  qualquer palavra já vista (card do app; escolher abre a edição); retrátil **📌 Para
  personalizar** (marcadas e ainda sem mudança, mais antigas primeiro, com a data; aberto quando
  tem alguma) e **✅ Personalizadas** (fechado; sub-retráteis por tema, fechados, com "N 🔴1 🟡2";
  dentro, ordem alfabética com etiqueta do que mudou: "2 frases · tradução · significado · mais",
  `changeTags`). Tocar na palavra abre a edição.
- **Edição** (esqueleto do card, já preenchido com o card como o aluno vê hoje): a palavra fica
  travada (🔒); tradução da palavra; as frases do app, cada uma com ✏️ Editar (texto, lacuna por
  toque quando o app não acha a palavra, tradução) e ↺ Restaurar original; até **2 frases do aluno**
  além das do app (`MAX_OWN_SENTENCES`), com **↻ Outra frase do app**: frases reais de outros cards
  que usam a palavra (outros sentidos dela primeiro, já com tradução) e exemplos do WordNet da mesma
  classe (`suggestSentences`; pula a frase em que a forma é outra palavra, como left = esquerda);
  significado e tradução dele, com 🔎 Wiktionary e 🌐 Google Tradutor; **⚓ âncora** (a mesma da
  Oficina e da ⚓ Minhas âncoras, mostrada no card nas revisões); Mais sobre a palavra (formas do
  verbo, sinônimos, antônimo). "↺ Voltar o card inteiro ao original" pede confirmação em 2 passos
  (`TwoStepButton`) e falta salvar.
- **📝 Salvar rascunho** guarda a edição pela metade (`customizations.draft`) sem mudar o card, que
  só muda com **💾 Salvar no card**. Ao reabrir, a edição volta como estava; a lista mostra "📝
  rascunho". Salvar no card apaga o rascunho. Os dois botões ficam presos no rodapé.
- **Como guarda** (`customizations`, docs/06): só os campos que diferem do app (`customizationFrom`).
  O conteúdo nunca muda: a versão do aluno é uma camada por cima (`overlay.ts`, aplicada na memória
  ao abrir o app e a cada mudança da tabela, inclusive seguro e sync). Correção futura do app num
  campo que o aluno não mexeu chega a ele. Salvar sem nenhuma diferença deixa o card só marcado.
- **📤 Enviar correção para o app** (na edição de um card já personalizado; opcional): abre o
  formulário de 💡 Sugestões já preenchido (`correctionFormUrl` em `src/suggestions.ts`): tipo
  "Conteúdo (palavra, tradução ou áudio errado)" e as mudanças ("original" → "do aluno",
  `correctionText`). O aluno só envia.
- **Onde vale:** no estudo e nos treinos (Sessão do dia, 🔁 Revisões, ⭐ Favoritos, 🔧 Oficina) e nas provas.
  Frase editada fica na mesma posição; as do aluno entram depois e se revezam com as outras. O
  progresso (semáforo e agenda) não muda.
- **Nas provas** (`examVersionOf`): chefões, mini chefões, Aduana, Chefão Final (todas por
  `makeBossQuestions`) e o Zé Ferrugem perguntam a **versão do aluno**. O que entregaria a resposta
  (card personalizado antes da 1.264) volta ao original naquela parte: o significado, ou a frase dele
  com a palavra fora da lacuna. As conversas do B1/B2 não mostram o significado, então nada muda nelas.
- **O significado não pode ter a resposta** (`giveaway.ts`, `meaningGiveaway`): Salvar no card é
  recusado se a palavra, uma forma dela ou a resposta de uma frase estiver no significado (em
  português, só a palavra idêntica com mais de 3 letras). O que o significado original já diz é aceito.
- **Onde vale só o original** (`originalOf`): o nivelamento; o **⚔️ Duelo**, porque o
  amigo tem o card do app; e o **🎧 Ditado**, que usa só as frases do app (`own`).

### 📷 Sua imagem (`src/pictures/`)

- Uma imagem por card, escolhida pelo aluno como gancho de memória. O campo **📷 Sua imagem**
  (`CardPictureField`) fica na edição da 🖌️ Funilaria (cards do app), em Completar a palavra
  (palavras do aluno: Diário, Porta-luvas e Rádio) e na estação ⚓ da 🔧 Oficina. Escolher, trocar e
  tirar **salvam na hora**, sem depender do Salvar da tela.
- **Padrão automático** (`toCardPicture`): quadrado do centro, 512×512, WebP (JPEG no Safari), cerca
  de 30 a 50 KB. Limite de **500 imagens** (`MAX_PICTURES`, uns 25 MB).
- **Onde aparece:** no quadro da palavra (`WordHero`), só depois de responder e no card aberto dos
  ⭐ Favoritos. Nunca nas provas.
- Na página da Funilaria, card com imagem conta como **✅ Personalizada** (etiqueta "imagem"), mesmo
  sem outra mudança. Apagar uma palavra do aluno apaga a imagem dela.
- **Só no aparelho** (docs/06). Ajustes → **📷 Suas imagens** baixa todas num .zip e carrega de volta.
  O nome de cada arquivo leva a palavra e o id do card (`serve__en_serve_v_1.webp`, com `_` no lugar
  de `:`), e é por ele que a imagem volta ao card certo (`src/cardFiles.ts`). Carregar troca a imagem que já
  estiver no card. Nas palavras do aluno, numeradas em cada aparelho, a palavra também precisa bater:
  no aparelho novo, primeiro o seguro, depois as imagens.

## 🔁 Revisões (`/revisoes`, `study/customRound.ts`)

- Treino sob medida no Painel; abre no chefão de Manaus (cidade 8). Só **cards já respondidos**
  (com cor) do 🗺️ mapa, da 🏪 lojinha, das 🃏 Coringas, do 🧤 Porta-luvas e do 📻 Rádio. As
  outras trilhas da Autoescola ficam de fora (cards diferentes, com treino livre próprio); palavra
  solta do Diário (sem baralho nem música) também.
- 4 filtros retráteis, cada um com chave liga/desliga (desligado ou sem escolha = vale tudo;
  fechado, mostra o resumo ao lado do título): **nível** (trechos com cards vistos), **semáforo**
  (🔴🟡🟢), **tema** (`TOPIC_PT`; palavras próprias não têm tema e saem com ele ligado) e
  **🧭 Origem**: 🗺️ Mapa, 🏪 Lojinha por pacote (`packTag`, abaixo), 🃏 Coringas, 🧤 Porta-luvas (🔖 Achados, 🛣️ Passeios), 📻 Rádio por gênero e
  🖌️ Funilaria (cards que o aluno editou ou em que pôs imagem). Só
  aparece o que tem card visto. Cada opção mostra quantos cards passam com os outros filtros.
- **🏪 Lojinha na Origem** (`OriginFilter`, também no treino livre do Ditado): só o botão **Todos** (1º
  toque marca tudo, 2º tira tudo) e as 4 prateleiras, que marcam todos os seus pacotes. Os pacotes ficam
  recolhidos dentro das prateleiras escolhidas; tirando um, a prateleira fica contornada, com "19/20".
- O **nível** é o trecho do mapa: com ele ligado, cards de outras origens só entram se a origem
  deles estiver escolhida. Uma palavra 📍 do mapa que está numa música ou nas Coringas tem as duas
  origens (um card só na rodada).
- **Cota por origem** (`splitQuota`): a quantidade é dividida por igual entre os grupos de origem
  presentes (mapa, lojinha, Coringas, Porta-luvas, Rádio); grupo com menos cards que a sua parte
  entra inteiro e a sobra vai para os outros (20 com 300 / 50 / 4 → 8 / 8 / 4). Card com várias
  origens é sorteado no grupo menos comum (Rádio antes do mapa). A Funilaria só tem cota própria
  quando é a única origem do card no filtro.
- Chave **🔧 Só palavras consertadas na Oficina** (aparece quando há alguma; `?oficina=1` na URL,
  que a Oficina usa no botão de treino).
- Quantidade de 10 a 50 (padrão 20, `RoundSize`). Os cards são **sorteados ao começar** e vêm
  embaralhados: os mesmos filtros nunca repetem a ordem. **🎯 Priorizar os mais fracos** (desligado
  por padrão) pega, dentro de cada grupo, os de menor retrievability do FSRS e também embaralha.
- Vale como revisão (FSRS, semáforo, km), como o Revisitar a cidade. Repetir o mesmo card no
  mesmo dia não pinta 🟢 (regra do mesmo dia, docs/02).

## ⭐ Favoritos (`src/favorites/`)

- ☆ no card depois de responder e nos cards do Dicionário marca o **sentido** (`favorites`).
- Página `/favoritos`: busca em inglês ou português por qualquer palavra já vista, inclusive das
  trilhas (aulas, cores, Direções, num grupo próprio); lista por tema em ordem alfabética com
  pronúncia e tradução; tocar abre o card só para consulta (`/card/:id`).
- **🎯 Treinar favoritos:** frases para completar (quantidade escolhida, filtro "só 🔴"); "💡 Ver
  opções" troca a digitação por 4 alternativas sem penalidade. 🔊 🐢 no começo da frase (pausa na
  lacuna antes de responder), pílula do tempo verbal e 🖌️ num canto fixo. Não mexe no FSRS. Palavras das
  trilhas não entram no treino (não têm frases).

## 📓 Diário de bordo, Passeios e Dicionário

- **Página do Diário** (`Journal`): cinco painéis fechados (`FoldPanel`: ícone com cor própria, título, uma frase curta,
  contagem quando há algo esperando e ⓘ com o resto) em três grupos, na ordem de uso: **Juntar palavras** (✍️ Anotar
  uma palavra nova, 📥 Completar palavras), **Montar baralhos** (🎴 Montar um baralho, 🛣️ Fazer um passeio) e **Meus
  baralhos** (🗂️ Editar baralhos). Nas telas do Diário, Rascunho e Salvar ficam presos no rodapé
  (`radio-actions`) e 💾 Salvar rascunho não sai da página.
- **Explorador:** o aluno anota uma palavra achada por aí (campo da palavra + "Frase onde você viu",
  opcional; vai para **📥 Completar palavras**, onde o card pela metade pode ficar como rascunho, `explorer.draft`). Se já existe na rota, o sentido é estudado antes
  ("encontrada na estrada"). Se não, ele monta o card no **esqueleto do card** (`CardSkeleton`,
  regras em `src/explorer/skeleton.ts`), no mesmo layout do estudo: 🔊🐢 no canto e, na largura toda, palavra, IPA (já preenchida quando o app
  conhece; nos outros idiomas o app calcula, sem campo) e tradução da **palavra** (`translationPt`, sugerida por
  `synonymPt`), **Na frase** com até 3 frases (`gap` + `moreGaps`; o card mostra uma por vez, como
  os da rota) e tradução de cada uma (`gap.pt`), **Significado** em inglês (obrigatório; vem do
  WordNet, ↻ troca o sentido) e a tradução do significado (`meaningPt`, vira `definitionPt`), com
  links 🔎 Wiktionary e 🌐 Google Tradutor. A lacuna é achada com `makeGap`; se não achar (ou o
  aluno quiser outra), ele toca na palavra da frase. **↻ Frase do app** passa pelas frases dos cards do app com a
  palavra, em qualquer forma e já traduzidas (`appSentences`; sem nenhuma, o botão some), e volta à frase que estava lá;
  **✕ Limpar a frase** deixa o campo em branco. Frase, significado e as traduções deles crescem com o texto e podem ser
  esticados pelo canto (também na Rádio e na Funilaria). **Mais sobre a palavra** (opcional,
  fechado): classe, formas do verbo (`guessVerbForms`: irregulares da lista do dicionário, as outras
  pelas regras; editáveis), um sinônimo e um antônimo com tradução (`relatedPt`). Sentido próprio
  tem id `ex:<id>`. A palavra completa fica **pronta**; ela só é estudada dentro de um baralho
  (abaixo). Dá km e estatística, mas não libera chefões.
  O título da tela tem ⓘ com o resumo.
- **🧠 Completar com IA** (nos quatro cursos; regras em `src/aicards/`, telas em `components/AiCards.tsx`): o
  app escreve um pedido (`aiRequest`) com até 30 palavras (`AI_WORDS_MAX`), cada uma com a frase onde apareceu, no nível do
  trecho mais adiantado do aluno (`LEVEL_RULES`: tamanho das frases, tempos verbais e vocabulário de A1 a B2) e no sotaque dele.
  O aluno copia, cola na IA que já usa, copia a resposta e toca em **Colar resposta** (se o aparelho não deixar, abre um
  campo; arquivo .txt é a segunda opção). `readAiAnswer` lê card por card, com texto em volta, resposta cortada ou card
  quebrado (o Gemini esquece colchetes, põe a 1ª frase dentro de `sentencePt` ou manda um card por significado), e deixa de fora, com o motivo, a palavra que não veio, sem tradução ou significado, sem lacuna que funcione
  (o app acha a forma na frase, `blankIn`) ou com o significado que entrega a resposta. **Confira os cards**: lista com
  tudo marcado, ✏️ abre o esqueleto do card, e **Pedir de novo só estas N** copia um pedido com as que falharam, sem perder
  as boas. Sem frase, a IA manda até 2 significados e o aluno escolhe. A frase do aluno continua a 1ª; as da IA são a 2ª e
  a 3ª; a IPA do app e as formas dos verbos vencem as da IA. Nenhum card é criado antes de **✔ Guardar**. Nos outros cursos
  o pedido troca a IPA (o app lê sozinho) pelo gênero dos substantivos, os exemplos e os tempos verbais são do idioma
  (`ASKS`), e a lacuna sai das formas do curso; verbo que o dicionário não tem usa a resposta que a IA marcou (`blankSaidByAi`).
  **💾 Salvar rascunho** na conferência guarda a resposta, os significados escolhidos, as edições e as desmarcadas (`AiDraft`):
  no Passeio e no Rádio dentro do rascunho deles, no Diário em `settings.aiDraft`. O botão vira **🧠 Continuar a conferência da IA**;
  palavra já completada à mão sai da lista, e a escolhida depois aparece como “ainda não foi pedida” (`resumeDraft`). Guardar
  ou 🗑️ Descartar rascunho apaga o rascunho. O card fica com
  `custom.ai` e mostra "🧠 feito com IA" em Mais sobre a palavra (vai junto no baralho compartilhado). Entradas: em 📥
  Completar palavras (`/diario/ia`, que usa o dicionário offline para achar a forma básica; as da rota e as com rascunho ficam para
  completar à mão) e no 🛣️ Passeio (as marcadas que o aluno ainda não editou; copiar o pedido já salva o rascunho, para nada
  se perder se o celular fechar o app) e no 📻 Rádio (as palavras próprias da música que o aluno ainda não preencheu; vão **só
  as palavras, nunca um verso**; na conferência o verso aparece em cima dos significados, para escolher o que combina, e segue
  a 1ª frase do card; guardar preenche o card na tela da música, e copiar o pedido salva o rascunho). O ⓘ diz em quais IAs foi testado, sem garantia.
- **🎴 Montar baralho** (`/diario/baralho/novo`, `DeckBuilder`; regras em `src/deck/`): de 10 a 30
  palavras prontas fora de baralho (`looseEntries`), com atalhos Todas/nenhuma, 10 mais antigas e
  10 mais recentes, ✏️ para editar a palavra (volta à tela), nome até 40 letras (em branco =
  "Baralho N", N = maior número padrão + 1, `defaultDeckName`), **Colocar em** baralho novo ou
  completar um baralho com vaga, 💾 Salvar rascunho (`deck.draft`, palavras ainda soltas) e ✔ Criar
  baralho, que abre a página dele no Porta-luvas. Um baralho é uma linha de `detours` com `deck`
  (prateleira `finds` = 🔖 Achados, `trips` = 🛣️ Passeios); as palavras apontam para ele por
  `detourId`, então cada palavra do aluno fica em **um baralho só** (palavras 📍 da rota podem
  estar também na rota e numa música: é o mesmo card). O 📢 Quadro avisa (🎉) quando há 10 ou mais
  palavras em 📥 Completar palavras, e de novo a cada dezena (`inboxNoticeStep`). Sair do card da palavra, da
  🖌️ Funilaria ou da montagem do baralho com mudança não salva pergunta antes (`LEAVE_UNSAVED_WARNING`).
- **🗂️ Meus baralhos:** por prateleira (retráteis fechados), com Editar (`/diario/baralho/:id`:
  renomear, marcar e desmarcar palavras, 🗑️ Excluir baralho) e 📝 Rascunhos (Continuar; os de
  Passeio também). Palavra tirada de um baralho, ou de um baralho excluído, volta para as prontas
  **com o histórico** (a de um Passeio volta para as 📋 Sobras dele). Em 🛣️ Passeios, cada texto
  mostra os baralhos, "N baralhos · 📋 M sobras", 🎴 Baralho com as sobras e 🗑️ Excluir passeio;
  editar um baralho de Passeio só mistura palavras do mesmo texto.
- **🧤 Porta-luvas** (`/porta-luvas`, botão do 🎛️ Painel, aberto desde o início): prateleiras 🔖
  Achados e 🛣️ Passeios (esta só quando tiver baralho, com um retrátil por texto: "N baralhos ·
  📋 M sobras"), baralhos em ordem alfabética (com mais de 15, retráteis por letra), cada um com nome, medalha, barra do semáforo e "N palavras · cabem mais
  M". No topo, quanto sobra hoje da **cota extra** (docs/02). Página do baralho
  (`/porta-luvas/:id`, `DeckScreen`): semáforo, 📚 Estudar o baralho (`/estudar?tipo=detour`),
  ⚔️ mini chefão igual ao da música (até 20 perguntas, abre com 100% vistas, 80% amarelas ou
  verdes e 30% verdes; 🥇 70%, 🥈 50%, 🥉 30%; tentativas em `deck.bossTries`, fora de ⛽, Provas, 💎
  e 💯), "Ver as N palavras" e ✏️ Editar o baralho no Diário.
- **Capa e mini chefão dos baralhos** (`src/deck/deckArt.ts`,
  `components/DeckArt.tsx`, imagens em `public/mapa/v2/porta-luvas/`): Achados, Passeios e Rádio têm 3
  capas e 3 mini chefões cada, pelo tamanho do baralho: até 12 cards, 13 a 24, 25 ou mais. O app
  **não explica** essa regra. O nome do baralho é escrito na placa vazia da capa (encolhe, e só depois
  usa 2 linhas); tocar amplia. Nas listas, a capa aparece pequena. O retrato fica cinza até vencer.
  Achados: Nando, Dona Zulmira, Baronesa Valquíria. Passeios: Tico, Marisol, Capitão Ulisses. Rádio:
  Melissa, DJ Tonho, Madame Odila.
- **📤 Compartilhar um baralho** (regras em `src/deck/share.ts`): na página do baralho, uma folha diz o
  que vai e o que não vai, mostra as frases e pergunta se assina com o nome; o app cria
  `wordtrip-baralho-<nome>.txt` (uma linha em português + JSON; `.txt` porque o Chrome não
  compartilha `.json`) e abre o compartilhar do celular, ou baixa o arquivo. São dois passos: **1. 💬
  Enviar a mensagem com a imagem** (convite com o link do app e como carregar, `deckInvite`, e a imagem do baralho, `deckCard`:
  a capa com o nome na placa, quantas palavras e as 5 primeiras; sem o visual novo, o cartão simples; onde não dá para
  compartilhar imagem, ela é baixada e a mensagem vai pelo WhatsApp) e **2. 📤 Enviar o
  arquivo**, porque o WhatsApp joga fora o texto que vai junto com um arquivo. Palavra própria vai
  inteira; palavra 📍 vai só como id do sentido. Não vão: progresso, medalha, âncoras, imagens,
  gravações, mudanças da Funilaria, origem das palavras, texto e 📋 Sobras do Passeio. Músicas do
  📻 Rádio não têm compartilhar (direito autoral da letra).
- **📂 Carregar baralho recebido** (Diário, em 🗂️ Meus baralhos): lê e confere o arquivo (errado,
  estragado ou de versão mais nova: avisa e não muda nada) e abre `/diario/baralho/recebido`
  (`DeckReceived`), onde se troca o nome e se desmarca palavras antes de guardar
  (`saveReceivedDeck`). Entra sempre nos 🔖 Achados, com `deck.from` ("enviado por"). Palavra nova
  começa do zero; 📍 da rota usa o card da rota (adiantado, ou com a cor que já tem); repetida no
  Diário vem desmarcada; 📍 que já está em outro baralho ou Passeio fica lá e não pode ser marcada;
  📍 que o app ainda não conhece fica de fora, com aviso. Menos de 10 marcadas viram prontas, fora
  de baralho. Carregar não dá km.
- **Prontas, por letra** (no card 🎴 Montar baralho): um retrátil por letra (`groupByLetter`: só letras com palavra, sem acento,
  "#" no fim), todos fechados, palavras em ordem alfabética; ao lado, "N palavras · X% ✔️"
  (acertos das respostas, sem provas). Cada palavra mostra o semáforo com o tom (`ToneBadge`).
- **Apagar:** some a entrada e o card do sentido próprio (`deleteEntry`); km, ⛽, totais do dia e
  respostas em `reviews` ficam. Recadastrar cria id novo: card do zero, conta de novo como nova.
- **Guardar no Diário pelo dicionário:** palavra fora da rota e da lojinha que existe no WordNet
  ganha o botão **📓 Guardar no Diário** (popup e aba do Dicionário). Vai para Completar palavras
  com a frase do card onde foi tocada (`sentenceWith`: a frase, ou a definição se a palavra
  estava nela) e a origem "Card de <palavra>". Depois o dicionário mostra "✓ Em Completar palavras, no Diário"
  (na aba, com "Completar agora →"; no popup, sem link, para não sair da sessão) ou, já completa, o
  semáforo dela com "📓 Diário" (`journalEntryOf`). Palavra da rota mantém o link discreto
  "+ Diário de bordo (outro sentido)".
- **🛣️ Fazer um passeio** (`/diario/passeio/novo`, `TripNew`; regras em `src/trip/`): título até
  40 letras (em branco = "Passeio N", `tripTitle`) e um texto ou PDF (`pdfjs-dist`) de até 1.500
  palavras (`TRIP_WORD_LIMIT`; o resto é cortado, com aviso). O app tira palavras gramaticais,
  nomes próprios, marcas de nota da Wikipédia (`[507]`, que emendavam as frases) e as que o aluno já sabe ou estuda (`analyzeText`) e mostra o resumo (palavras,
  diferentes, já sabe, estudando, novas). Escolha: ordem por vezes no texto → o app já traduz →
  mais comum em inglês (mais sentidos no WordNet) → alfabética (`rankWords`); 15 marcadas. **Quantas
  palavras?** 10, 15, 20, 30 ou Todas/nenhuma; **Quais entram?** ✨ Novas e 📍 Da rota, que se combinam com a
  quantidade (`wordsOfKinds`: a palavra escondida sai do baralho e a quantidade se completa com as outras);
  lista de 30 em 30 (Ver mais). Título e resumo do texto ficam num retrátil fechado. Cada palavra mostra a tradução
  (sem ela, o significado) e ✔ pronta ou ⚠️ falta (card proposto: 1º sentido do WordNet, o de verbo quando o texto usou forma de verbo, e a
  frase do texto, sem o resto do parágrafo); ✏️ abre o **esqueleto do card** ali mesmo, com 💾 Salvar (guarda o
  rascunho), ▴ Recolher e ↻ Resetar original, como no Rádio. Palavra 📍 da rota estuda o card da
  rota adiantado; palavra sem sentido no dicionário fica em vermelho até ganhar significado
  (✔ Criar baralho leva até ela). Topo fixo em duas linhas: "<título> · baralho N" e "X marcadas · Y prontas · faltam M" (`tripCount`, até o mínimo
  de 10) + ❓ Ajuda;
  💾 Salvar rascunho (`trip.draft`, sem sair da página) e ✔ Criar baralho (10 a 30), que cria o baralho
  "<título> · baralho N" (`tripDeckName`; os criados antes seguem "<título> N" e contam na numeração) na prateleira 🛣️ Passeios e abre a página dele. O Passeio é uma
  linha de `detours` com `trip`; o baralho aponta para ele por `deck.tripId` e as palavras por
  `tripId`. As não escolhidas ficam nas **📋 Sobras** do texto (`trip.leftovers`, mais as já
  completadas que saíram de um baralho), nunca nos 🔖 Achados; o próximo baralho sai delas
  (`/diario/passeio/:id`). Excluir o Passeio apaga os baralhos, as palavras próprias e os cards
  (📍 da rota ficam). Desvios antigos (antes dos Passeios) continuam abrindo em
  `/diario/desvio/:id`.
- **Dicionário** (`src/dictionary/`): WordNet 3.1 offline, baixado sob demanda (~5 MB
  comprimido) e guardado no Cache Storage; lematização própria e lista de palavras gramaticais.
  Aba própria e popup ao tocar numa palavra; link ao Wiktionary (online). No topo: palavra, IPA
  (sotaque de Ajustes) e 🔊 + 2ª velocidade na mesma linha. Depois, cada sentido da rota ou da
  lojinha: já visto mostra "🟡 frágil · volta em 5 dias" com ☆ e 🚨 à direita, a tradução e a
  definição em inglês, a definição em português (`definitionPt`, itálico menor, quando existe) e
  a linha "4 erros · 2 acertos · 📍 Salvador" (`answerTally`/`tallyText`: zero não aparece; todas
  as respostas contam; 🏪 + pacote nos da lojinha); ainda não visto mostra "na rota · cidade",
  sem ☆ e 🚨. O ⓘ do título explica a página e a ☆/🚨.

## 🎙️ Gravações, 🚌 Caravana e ⚔️ Duelo

- **Treinar a pronúncia:** grava até 8 s com o microfone; guarda a **primeira** e a **mais
  recente** de cada sentido (`recordings`), só no aparelho (fora do backup e do sync). Ajustes
  mostra o espaço, apaga, exporta (.zip ou compartilhar os áudios) e **carrega o .zip de volta**.
  O nome leva a palavra, qual gravação é, o dia e o id do card
  (`serve-primeira-2026-12-02__en_serve_v_1.webm`; regras de nome em `src/cardFiles.ts`, as mesmas
  das 📷 imagens). Ao carregar, junta com as que já estão no card: a mais antiga fica como primeira e
  a mais nova como recente (`mergeClips`). Arquivos de antes da 1.168 não têm o id e não voltam.
- **Caravana:** no topo, **📲 Convide um amigo para o WordTrip** (`appInvite`): mensagem com um
  resumo do app, o nome do cadastro e o link para instalar. Esse card funciona **desde o primeiro
  dia**, também na espiada 🔒 (`FeatureGate` com `openPart`); o resto abre no chefão da cidade 1:
  desafio da semana igual para todos (depende só da data; semana de segunda a domingo; km, dias,
  minutos ou cards), histórico de duelos e 📣 Monte sua caravana (convite com as regras do grupo,
  botão "Convidar para o grupo"). Os dois convites abrem o compartilhar do celular ou o WhatsApp.
- **Duelo por link** (sem servidor): o desafiante responde 10 perguntas de múltipla escolha com
  palavras que já estudou (das 60 primeiras da rota); o link `#/duelo?d=<base64url>` leva as
  perguntas e o placar; o amigo responde as mesmas e recebe o placar com botão de revanche. Se o
  amigo ainda não tem perfil, o duelo espera o cadastro. Não dá km nem mexe nas revisões.
- **Compartilhar:** imagens desenhadas em canvas (`src/share/`) para WhatsApp/Instagram com o
  link do app: cartão-postal, ✉️ selo de pacote, resumo da semana, conquistas, duelo e placar. Toda mensagem compartilhada
  leva o link (`withAppLink` em `share/cards.ts` põe quando falta).
  As imagens são **ilustradas** (`drawArt.ts`, 1080×1350,
  fundo creme, faixa verde com o link): postal = imagem da cidade + carimbo do correio (cidade, data,
  nº) + retrato do chefão com 🏆; selo = imagem do pacote em papel picotado com carimbo azul + retrato do
  mini chefão; conquista = a imagem em papel de selo com carimbo vinho (na recompensa pessoal, o texto vai na placa do presente); CNH = carteira com o rosto do viajante; trecho = mapa do trecho com
  carimbo 🛂 da Aduana; semana = polaroide do viajante no cenário + 4 números; duelo = rosto do
  viajante ⚔️ "?"; placar = os dois rostos com 🏆 no vencedor; os dois convites da Caravana também
  ganham imagem (polaroide no cenário; capa da Caravana com o rosto e um "+"), com a mesma mensagem
  junto. A imagem é montada ao abrir a tela (o celular só abre o compartilhar logo depois do toque);
  se uma imagem falhar, sai o cartão simples.
- **📻 Rádio** (`src/radio/`, telas `Radio`, `RadioNew`, `RadioSong`): abre na **Aduana do A2**
  (escolher sentido e tradução pede mais que o básico); quem já criou uma música fica com ele
  aberto, e o voucher 📻 da prateleira 🎫 VIP abre antes (docs/03). O aluno cola a letra de uma música e a tradução: por padrão num campo só, com a tradução
  embaixo de cada verso (`splitInterleaved`, como mostram os sites de letras), ou em dois campos
  pareados linha por linha (aviso quando o número de linhas não bate). Link sugerido para achar a
  letra: Letras (letras.mus.br). Artista, gênero (lista `GENRES`; ids estáveis) e título com
  tradução opcional. O app não traz letras prontas (direito autoral); a letra fica no aparelho e
  no backup do aluno.
  - **Versos:** cada linha cantada vira um verso numerado; rótulos como "[Chorus]" e linhas vazias
    saem; repetidos (ignorando maiúsculas e pontuação) viram um só, com "×N".
  - **Escolha:** barra fina fixa no topo ("16 cards · 6 prontos · faltam 10 · ❓ Ajuda", que abre o retrátil
    "Como usar"), link "‹ Voltar à letra" (as escolhas ficam; separar de novo
    uma letra mudada pergunta antes), ⓘ no título e botões fixos embaixo **💾 Salvar rascunho**
    e **✔ Confirmar**. O aluno marca versos e toca nas palavras; tocar na vizinha junta uma
    expressão. O app marca de início **10 sugestões** (`suggestions`, `bestSuggestions`): no máximo
    uma por verso, a primeira palavra que o dicionário conhece e que o app não ensina (nem rota nem
    lojinha), **nunca a mesma palavra duas vezes**, sem palavras muito comuns (too, very, just…) e
    nomes; primeiro as que o app sabe traduzir. Atalhos no topo: Todos / nenhum, **10 · 15 · 20**
    sugestões e **Só 📍 da rota** (`routeWords`, revisão sem digitar). Palavra escolhida de novo em
    outro verso mostra "já foi escolhida no verso N" e fica pendente até trocar a palavra ou desmarcar. Palavra 📍 (já na rota) vira
    o **card da rota adiantado**, como no Passeio; se o sentido for outro, o aluno desmarca e cria o
    card dele. Card próprio: sentido do WordNet (↻ troca) e tradução da palavra (sugerida quando o
    app conhece a palavra). Sem sentido no dicionário, abrem os mesmos campos do Diário:
    **significado em inglês (obrigatório)**, tradução da palavra e tradução do significado
    (opcional). Cada palavra tem links 🔎 Wiktionary (`wiktionaryUrl`) e 🌐 Google Tradutor (já
    com a palavra), sites de terceiros com aviso de isenção na Ajuda e na página do Rádio.
    **✏️ Montar o card completo** troca os campos rápidos pelo **esqueleto do card** (o mesmo do
    Diário, `CardSkeleton` com `lockFirst`): o verso fica como 1ª frase, com a lacuna e a tradução
    dele, e dá para pôr mais 2 frases, IPA, formas do verbo, sinônimo e antônimo (`SongPick.extra`);
    embaixo ficam **💾 Salvar** (guarda o rascunho da música), **▴ Recolher / ▾ Abrir** (fecha o esqueleto
    sem perder nada) e **↻ Resetar original** (volta ao começo, com confirmação em 2 passos). **Contagem**
    (`songCount`): todo verso marcado conta, mesmo sem palavra; fica **pronto** com a palavra e o
    significado. A barra e o botão dizem o mesmo: "faltam" = prontos até o total marcado (ou até o mínimo de
    10), botão "✔ Confirmar (6/16)", sempre ativo; acima de 30, "(tire N)". Tocar antes da hora mostra o
    que falta (`songProblem`), com "Próximo ›" e ✕, rola até o primeiro pendente e põe contorno vermelho
    nos versos pendentes, que sai quando o aluno mexe no verso. O botão "N sugeridas" mostra quantas a
    música tem de fato; 15 e 20 só aparecem se marcarem mais. **Rascunho** (`saveSongDraft`): também na
    primeira tela (bastam artista e título) e **sem sair da página**; guarda a tela
    inteira em `detours.song.draft` (sem cards, fora das estações), listado em "📝 Rascunhos" na
    página do Rádio (`/radio/nova?rascunho=<id>`); ao confirmar, o rascunho vira a música e é
    apagado. Sair sem salvar nem confirmar pede confirmação. Lacuna = o próprio verso, com a
    tradução do verso. Editar um card na página da música abre o esqueleto do card no Diário, com o
    verso travado como 1ª frase (a lacuna salva fica: `SkeletonSentence.fixed`), e volta para a
    música (`?voltar=`).
  - **Baralho:** de 10 a 30 cards; guardado como um desvio (`detours.song`) com os cards no
    Diário (`detourId`), treinado em `/estudar?tipo=detour`. Dá km, as novas usam a cota extra (docs/02) e as revisões entram no estudo do dia, mas
    não libera chefões e fica fora de Provas, 💎 e 💯. Apagar a música apaga os cards próprios; as
    palavras da rota continuam na rota.
  - **🎵 Complete a letra** (`/radio/:id/letra`, `src/radio/boss.ts`): os versos da música em
    ordem, com as palavras escolhidas em branco (`lyricParts`; palavras da rota acham a forma no
    verso com `makeGap`). Um verso por vez, com "Ver a tradução do verso"; versos sem lacuna
    aparecem em cinza. Correção igual à dos cards (`checkAnswer`). É treino: não mexe na agenda.
    Guarda a melhor % (`song.lyricsBest`), mostrada no botão.
  - **🎧 Ditado dos versos** (`/radio/:id/ditado`): rodadas de até 10 versos que têm cards, em
    ordem aleatória, com o mesmo cartão e a mesma correção do Ditado (`DictationCard`,
    `checkDictation`). É treino: não dá km, não mexe na agenda e fica fora do histórico do Ditado
    (tabela `dictations`). Guarda a melhor média da rodada (`song.dictationBest`).
  - **🎤 Mini chefão da música:** até 20 perguntas escritas com os cards já estudados (todos, no
    modo desenvolvedor), sem tradução nem dica, como o dos pacotes. Abre com 100% vistas, 80%
    amarelas ou verdes e 30% verdes; enfrentado uma vez, fica aberto. Vence com 70% (🥇); 🥈 a
    partir de 50% e 🥉 a partir de 30% (melhor tentativa). 2 tentativas seguidas, depois 24 h;
    vencido, encerra. Erros voltam para 🔴. As tentativas ficam na própria música
    (`song.bossTries`), fora de `bossAttempts`: não dão ⛽ e ficam fora de Provas, 💎 e 💯. A
    medalha aparece na página e ao lado da música na estação.
  - **Telas:** `/radio` = estações por gênero (retráteis fechados, "N músicas"), artista e música
    em ordem alfabética, com cards e medalha; `/radio/nova` = formulário e escolha; `/radio/:id` =
    semáforo, 📚 Estudar, 🎵 Complete a letra, 🎧 Ditado dos versos, mini chefão e os cards.
