# 05 · Telas e navegação

Rotas em `src/App.tsx` (HashRouter: os links são `#/caminho`, funcionam offline e no GitHub
Pages). Sem perfil, o app mostra só o **cadastro** (`Onboarding`).

## Barra de baixo

🏠 Início (`/`) · 🗺️ Mapa (`/mapa`) · 📓 Diário (`/diario`) · 📖 Dicionário (`/dicionario`) ·
📊 Dashboard (`/painel`) · ⚙️ Ajustes (`/ajustes`). Durante uma prova, tocar na barra pede
confirmação (`mayLeave`). Se uma tela quebrar, ela vira "🛠️ Esta tela travou" (erro + botões
para voltar, recarregar ou 🧹 Atualizar o app) e a barra continua funcionando (ver docs/07).

## Rotas

| Rota | Tela | Observação |
|---|---|---|
| `/estudar?tipo=…` | Study | sessões (ver docs/02); params `cidade`, `pacote`, `desvio` |
| `/chefao/:phaseId` | Boss | chefão da cidade (no modo desenvolvedor, retrato redondo, cinza até vencer, tocar mostra inteiro) |
| `/aduana/:cefr` | Customs | 🛂 Aduana, a prova do trecho (`/aduana/A1` etc.) |
| `/chefao-final` | FinalBoss | 🏆 Chefão Final: os 2 rounds, a pausa na metade e o resultado do round |
| `/revisitar/:phaseId` | Revisit | página da cidade: 🏙️ Visitar (atual ou aberta para estudo) ou 🗺️ Revisitar (vencida); foto da cidade e nº no topo, treinar as palavras já estudadas, chefão com retrato (cinza até vencer), metas, enfrentar ou refazer |
| `/personagens` | Characters | (modo desenvolvedor) 👥 Conhecer: grade dos viajantes e pets, janela com curiosidade |
| `/personagens/escolher` | CharactersPick | (modo desenvolvedor) 🎮 Escolher motorista, copiloto e pets: barra fixa + carrossel |
| `/diario`, `/diario/completar/:id`, `/diario/ia`, `/diario/passeio/novo`, `/diario/passeio/:id`, `/diario/desvio/:id` | Journal, ExplorerForm, JournalAi, TripNew, DetourView | `passeio/:id` = próximo baralho das 📋 Sobras ou rascunho; `desvio/novo` redireciona para `passeio/novo`; `desvio/:id` só para desvios antigos |
| `/painel` | Dashboard | |
| `/garagem` | Garage | peças do painel |
| `/loja`, `/loja/:slug`, `/bagageiro` | Shop, PackScreen, Luggage | peça `shop` |
| `/caravana`, `/duelo`, `/duelo/novo` | Caravan, Duel | |
| `/dicionario`, `/dicionario/:word` | Dictionary | palavra com IPA (sotaque de Ajustes) e 🔊 + 2ª velocidade na mesma linha; sentidos da rota/lojinha com semáforo, ☆, 🚨, tradução da definição e estatística (docs/04); sentidos do WordNet; ⓘ no título. Aberta também pelas 🧗 Palavras mais difíceis |
| `/numeros`, `/direcoes`, `/coringas`, `/ipa`, `/gramatica`, `/gramatica/livre`, `/ditado`, `/ditado/livre` | trilhas | |
| `/who-am-i` | WhoAmI | 🕵️ Who am I?: baralhos e rodada (`?baralho=places`; no modo desenvolvedor abre a página do baralho e a rodada vem com `&jogar=1`) |
| `/baralho/:id` | ShopDeckRound | rodada de um baralho do Who am I? comprado na lojinha (Países), sem a trava da peça (no modo desenvolvedor, a página do baralho; rodada em `?jogar=1`) |
| `/oficina`, `/oficina/rival`, `/oficina/ancoras` | Workshop, Rival, Anchors | peça `workshop` |
| `/favoritos`, `/card/:id` | Favorites, CardView | card só para consulta |
| `/funilaria`, `/funilaria/:id` | Bodyshop, BodyshopEdit | 🖌️ Funilaria (docs/04): busca, 📌 Para personalizar e ✅ Personalizadas; edição do card (aberta pela lista, pela busca ou pelo 🖌️ do card) |
| `/revisoes` | Reviews | 🔁 Revisões: treino com filtros (abre no chefão de Manaus) |
| `/hotel`, `/radio` | Hotel, Radio | peças |
| `/radio/nova`, `/radio/:id`, `/radio/:id/letra`, `/radio/:id/ditado` | RadioNew, RadioSong, RadioLyrics, RadioDictation | nova música; página da música (com mini chefão); 🎵 Complete a letra; 🎧 Ditado dos versos |
| `/autoescola`, `/nivelamento` | School, Placement | |
| `/manual`, `/dicas` | Manual, Tips | manual do app e "Como estudar melhor" |
| `/sobre` | About | ℹ️ Sobre: texto de propaganda com os números do conteúdo em negrito (ver abaixo) |
| `/instalar` | Install | 📲 Instalar o app: passos por aparelho em retráteis (iPhone Safari, iPhone Chrome, Android, computador); o do aparelho atual abre sozinho com "seu aparelho"; no iPhone, como levar a viagem do navegador para o ícone; e o que fazer antes de apagar o ícone |

Telas de peça usam `FeatureGate`: enquanto a peça está fechada, mostram o que ela é e o que a abre.

## Cadastro (`Onboarding`)

Abre na página **ℹ️ Sobre** (`About`, com o botão "🚐 Começar a viagem" e os links de Privacidade e Termos). Depois, passos: apresentação ("Começar uma viagem nova" ou "Já tenho uma viagem", que procura no Google Drive (sem viagem na conta: tentar outra) ou abre um
arquivo de seguro, mostra a ficha do que achou antes de abrir e pula o cadastro; se há Cópias da viagem no aparelho, elas aparecem antes de tudo, docs/06) → nome e cidade
de partida (não pode ser um destino da rota: aviso e botão bloqueado, ver docs/01) → nível de inglês (5 opções, cada uma explica onde a viagem começa) e sotaque → quem
dirige (🧔/👩) → pet (🐶/🐱/sem pet, com nome) → nome do motorhome → cards por dia (10–100) e
minutos por dia (com explicação do pomodoro acima de 30 min). Níveis do zero, pré e iniciante ligam
o modo iniciante. Depois do cadastro aparece "Como estudar melhor" (`/dicas`).
O nome do viajante e o do pet são opcionais: em branco, valem os nomes padrão (cada viajante
desenhado tem o seu; no cadastro só com emojis, o cachorro é Caramelo e o gato, Mia; `game/traveler.ts`), e
Ajustes também volta ao padrão se o campo ficar vazio.

**Viajantes desenhados** (modo desenvolvedor até o mapa sair): no cadastro, o passo "Quem vai na
viagem?" usa o mesmo seletor do 🎮 Escolher (`TeamPicker` em `screens/Characters.tsx`: barra
Motorista | Copiloto | Pet 1 | Pet 2 e carrossel; cabe na tela do celular sem rolar; a equipe só é
salva no fim do cadastro), seguido dos nomes opcionais do copiloto, do Pet 1 e do Pet 2 (só os
escolhidos) e de uma nota com o caminho para conhecer os
personagens depois (Ajustes → Viajante e motorhome → 👥 Conhecer, que não aparece no cadastro). Em
Ajustes, os emojis viram 30 viajantes ilustrados em círculos (um sempre escolhido; cada um carrega o 🧔/👩 que o
resto do app ainda usa) e o pet ganha o desenho (`components/Traveler.tsx`, imagens em
`public/mapa/v2/personagens/`, com o corpo inteiro e o círculo `-c` de fundo transparente; cada
personagem tem o seu tom pastel atrás do rosto, `faceTint` em `components/pictures.ts`, o mesmo em
todo lugar, inclusive nas imagens de compartilhar). Em Ajustes → Viajante e motorhome, **Personagens**
mostra a equipe lado a lado (motorista, copiloto, Pet 1 e Pet 2, só os escolhidos) e dois botões:
**👥 Conhecer** abre `/personagens`: no topo, a capa "foto de família" (todos os viajantes e pets em
volta do veículo do idioma, `v2/<idioma>/familia-capa.webp`; tocar abre a foto inteira, `familia.webp`,
montada com os recortes), depois a grade em blocos (viajantes: turma por turma, homens e depois mulheres; pets:
cachorros e depois gatos, sem subtítulos), e o toque num personagem abre uma janela como a da cidade
no mapa (corpo inteiro, nome, raça do pet, turma e 💡 Curiosidade, com ‹ › para o próximo). **Turmas por viagem** (`trip`: 3 homens, 3 mulheres,
1 cachorro e 1 gato em cada). **EUA:** Davi, Lucas, Gabriel, Lara, Mei, Jéssica; Margot e Noir. **Reino Unido:** Beto,
Rafa, Júnior, Luana, Bia, Dona Rosa; Luna e Tim Maia. **Espanha:** Antônio, Seu Tião, Paulo, Zélia, Cida, Maitê; Thor e
Chantilly. **França:** Otávio, Kenji, Ícaro, Samira, Dona Tereza, Naomi; Croissant e Colombina. **Itália:** Seu Aldo,
Tobias, Enzo, Dona Filomena, Ayla, Soraia; Grissina e Conte. Cada um vê e escolhe só a turma dos idiomas que
já começou neste aparelho (`startedLanguages` em `db/db.ts` procura um perfil no banco de cada idioma),
e ela vale em qualquer idioma. A turma ainda fechada aparece no fim de 👥 Conhecer, com 🔒 e em cinza.
O inglês abre as duas turmas dele (EUA e Reino Unido), nos dois roteiros. Quem já estava escolhido
continua valendo; se o personagem saiu do app, entra o primeiro parecido da turma da viagem (e a vaga do copiloto ou do
Pet 2 fica livre). No
cadastro ninguém vem escolhido: sem tocar em ✓ Escolher para o motorista, as outras vagas e o Continuar
ficam travados (o pet inicial é o cachorro da turma da viagem). No modo desenvolvedor, Ajustes tem
**👥 Ver só os personagens deste idioma** (`devTeam.ts`), que finge que só o idioma atual foi começado. **🎮 Escolher**
abre `/personagens/escolher`: barra fixa no topo (Motorista | Copiloto | Pet 1 | Pet 2, cada botão com
o rosto de quem está na vaga) e embaixo um carrossel (`useFlick`: segue o dedo e gira conforme a força, como roleta; um toque para; ou ‹ ›, o da vaga atual no meio, com a
curiosidade embaixo em 2 linhas + mais/menos) e ✓ Escolher, preso no rodapé, que passa para a vaga seguinte. Quem está na outra vaga do mesmo
tipo não aparece no carrossel. Motorista é obrigatório; copiloto e pets são opcionais (o último
card do carrossel é **Nenhum**, a um toque no ‹ a partir do primeiro; sem o Pet 1, o Pet 2 sobe). Copiloto e pets podem ter nome próprio,
no cadastro e em Ajustes; em branco, vale o do personagem. Trocar o motorista ou o Pet 1 troca também o
nome salvo, se ele ainda era o nome padrão do anterior. O Pet 1 é o da foto de perfil; copiloto e
Pet 2 vão para as fotos da viagem. Dados: `TRAVELERS` (30) e `PET_BREEDS` (10, ids estáveis)
em `game/traveler.ts`, com nome padrão e `about`; no perfil, `traveler`, `copilot`, `pet` +
`petBreed`, `pet2`, `copilotName` e `pet2Name`. Perfil antigo, só com 🧔 ou 👩:
o primeiro viajante ou a primeira viajante da turma. No Início, a capa é a do idioma (`v2/<idioma>/capa.webp`: a mesma
paisagem, com o veículo e o destino de cada um; no roteiro britânico, `en/capa-londres.webp`), tocar nela **amplia** a imagem inteira, o ℹ️ vira um botão redondo no
canto e a **foto de perfil** (o viajante, com o pet num círculo pequeno) fica sobre a borda da capa,
com a frase do motorhome ao lado numa linha só, com o destino do idioma em estudo e a bandeira ("O
Motorhome segue rumo aos EUA 🇺🇸", `COURSE.finalCountry.toIt`). Tocar na foto (do viajante ou do pet, cada um no seu círculo) abre a foto própria
em tamanho grande, se houver; senão mostra, numa polaroide (filtro vintage em toda a foto, para o desenho combinar com o
fundo), o viajante e o pet ao lado do
motorhome (cenário de fim de tarde, ou de lua cheia das 18h às 6h: `v2/cenarios/<idioma>-dia.webp` e `-noite.webp`; os do francês e do italiano são uma montagem provisória) e o botão 📷 Fotos do Início, onde a pessoa pode usar uma
foto sua e uma do pet (cortadas em quadrado de 512 px, guardadas no perfil e no seguro). Essas fotos
aparecem no Início e no Roteiro, onde "Braddock está aqui" mostra o viajante e o pet (ou as fotos) em
dois circulinhos no lugar dos emojis.

## Início (`Home`), de cima para baixo

1. Cabeçalho com **capa**: a imagem da viagem (`src/assets/cover.webp`, 1200×655, ~80 KB) de
   ponta a ponta, 150 px de altura, cantos de baixo arredondados. Sobre o céu, em pílulas quase
   transparentes, "Fase N · Cidade" (na fila da Aduana: "🛂 Aduana do trecho A1") e a saudação (com 🚐;
   no modo desenvolvedor, só o nome); no canto de baixo, as pílulas "🗺️ Ver no mapa" (só com cidade
   atual, fora do modo desenvolvedor) e "ℹ️ Sobre". Embaixo, a
   frase do motorhome e os números da viagem em **4 blocos de mesma largura, sempre numa linha**
   (ícone ao lado do número, unidade embaixo; tocar abre o ⓘ): 🎓 trecho (ou CNH), 🛣️ km (com
   ponto do milhar), ⛽ e 📈 nível. Número longo encolhe a letra até caber (`OneLine`). O Início
   tem espaço menor entre os blocos (10 px) e cards com 12 px de margem, para os blocos principais
   caberem na tela.
2. **📢 Quadro de avisos** (só quando há aviso; regras em docs/03): o aviso mais urgente, com o
   botão da ação e **OK**; "▾ Mais N avisos" (com os ícones dos outros) abre a lista e "▴ Mostrar
   menos" fecha. Cada aviso: ícone, grupo (❗ Atenção, 🎉 Abriu, ⏰ Lembrete, 📰 Novidade · vN),
   título, uma linha de texto. Acima dele, o cartão **☁️ Progressos juntados** (`JoinedCard`) até tocar em Continuar ou Desfazer. O convite do chefão, a Aduana, o seguro, o Google Drive, a dica de
   instalar, a Oficina e o Zé Ferrugem vivem aqui (não têm mais card próprio).
3. Duelo esperando (se veio de um link antes do cadastro).
4. Calendário da sequência (semana; toca para abrir o mês). Embaixo, em letra pequena, a reserva:
   "🛞 2 estepes · 🏨 1 dia de hotel" (cada item só com 1 ou mais; some sem nenhum).
5. "Primeiro, a Autoescola" (só para quem precisa da CNH).
6. **Plano de hoje** (ⓘ curto com link para o tópico do manual `/manual?topico=cards-sessao`, que avisa quando as novas da cidade acabam; revisões + novas, minutos estimados, aviso de recuperação, "Hoje: N cards ·
   X de Y min · Z km"), botões **Sessão do dia**, Só revisão, Só novas.
7. **🚗 Autoescola** (as trilhas, com medalhas) e **🎛️ Painel do motorhome** (as ferramentas
   da viagem): dois cards com botões em grade de 2 colunas, nomes curtos e a mesma altura
   (`src/game/practice.ts`). Autoescola: 📝 Gramática, 🃏 Coringas, 🔢 Números, 🧭 Direções,
   🎧 Ditado, 🏕️ IPA, 🕵️ Who am I? e 🪪 Habilitação (aulas e CNH: 1º botão antes da CNH, último
   dos abertos depois). Painel: 🔁 Revisões, 🔧 Oficina, ⭐ Favoritos, 🏪 Lojinha, 🖌️ Funilaria, 🧤 Porta-luvas
   (rótulo com hífen que não quebra), 🏨 Hotel, 🚌 Caravana e 📻 Rádio. Em cada card, os abertos por importância e os trancados (🔒 + ícone +
   "chefão de …" numa linha) no fim, na ordem em que abrem. **Todos aparecem desde o começo** e
   o trancado também abre: a página mostra a espiada (`FeatureGate`). Só os 4 primeiros
   aparecem; "▾ Ver todas (N)" mostra o resto e "▴ Mostrar menos" fecha. Começa sempre fechado.
   Botões em 2 colunas; com número ímpar, o último ocupa a linha inteira (`.gym-grid`, só CSS).
   **Ordem do aluno** (`components/ButtonBlock.tsx`, `settings.blockOrders`): segurar um botão
   aberto (0,45 s) abre o bloco inteiro e deixa arrastar; "solte aqui" marca o lugar e uma linha
   mostra os 4 que aparecem sempre. Cada soltura já salva; **✔ Pronto** sai e **↺ Ordem do app**
   volta ao padrão. Os 🔒 ficam no fim e não se movem; quando um abre, entra depois dos botões do
   aluno. A linha "Segure um botão para mudar a ordem" some depois da primeira mudança; o ⓘ do bloco continua
   explicando. A janela
   dos blocos no mapa ilustrado segue a mesma ordem.
   No modo desenvolvedor, o Painel (aqui e na janela do mapa) tem também 📋 Roteiro (`ROTEIRO`), um
   atalho depois dos botões abertos; as setas ‹ › não passam por ele.
   O Painel termina com a linha "N de M peças instaladas · Próxima: … · Ver a 🎛️ Garagem ›". A
   peça aberta por 🎫 voucher conta como instalada e sai da "Próxima"; na Aduana e no 📢 Quadro ela
   não aparece de novo como peça nova.
8. Prova de nivelamento (intermediário/avançado, enquanto houver tentativa). No Roteiro, a cidade
   liberada por ela mostra "🔓 Liberada pelo nivelamento", ⚔️ Enfrentar o chefão e 🏙️ Visitar a cidade.
9. 🚦 Como ler o semáforo (retrátil, começa fechado) + link para o manual.

## Mapa (`Map`)

- Topo: "Trecho N · nível · região", botão para o Mural, explicação curta. Sem CNH: aviso "Estrada
  fechada" e cidades com cadeado.
- Os 4 trechos são **retráteis**; o trecho atual começa aberto. Cada cidade também é retrátil
  (nome, estado com bandeira, ponto turístico); a **atual vem aberta e a tela rola até ela**.
- Cidade: no modo desenvolvedor (até o mapa ilustrado ser liberado; fora dele, o ícone da cidade e
  🔒), a bolinha mostra o cartão-postal da cidade com a regra do mapa ilustrado (colorido quando
  alcançada ou aberta para estudo, cinza com 🔒 nas próximas, só 🔒 nas distantes; tocar abre só a
  imagem no meio da tela, em cinza quando a bolinha está cinza), km estimados, contagem 🔴🟡🟢, % para o
  chefão, nome do chefão, ⓘ com a curiosidade (PT/EN; some nas cidades 🔒, a mesma regra do mapa
  ilustrado), prévia de temas e palavras e texto de chegada (2 linhas + "… mais"), campo
  "🎁 Definir uma recompensa" (cidade atual), "🏙️ Visitar a cidade" (atual e abertas para
  estudo; só no modo desenvolvedor por enquanto), 🏆 com a melhor nota e "🗺️ Revisitar a cidade" (vencidas). Cidades sem conteúdo aparecem "em preparação".
- Cidades abertas para estudo à frente do motorhome (`early`, docs/03) vêm abertas, com
  "📖 Aberta para estudo…" e o semáforo (sem botão de chefão); a 1ª trancada depois delas diz o que
  a abre ("🔒 Abre para estudo quando…").
- Depois da última cidade de cada trecho, a caixa **🛂 Aduana · fim do trecho A1** (`CustomsStop`):
  🔒 e "Abre quando você passar pelo chefão de …" antes; aberta, "🚐 … está na fila da aduana", 50
  perguntas, prêmio e botão 🛂 Enfrentar a aduana; vencida, "🛂 Passaporte carimbado" com a
  melhor nota e 🔁 Refazer a prova. Não entra na contagem de cidades do trecho.
- Abaixo dos 4 trechos, fora dos retráteis, a caixa **Chefão Final · Estados Unidos** (`FinalStop`),
  com 🔒 ou a bandeira dos EUA no lugar do ícone. Fechada mostra só o nome e "Tio Sam confere o
  inglês da viagem inteira"; abre ao tocar (já aberta quando é a próxima parada). Trancada, diz
  que abre com a Aduana do B2 e qual é o prêmio; aberta, "🚐 … está estacionado na Times Square", os 2 rounds com medalha
  e nota e o botão 🏆 Enfrentar o Chefão Final; com o 🏆, "🗝️ Chave das Américas no Mural" e
  🔁 Refazer os rounds. Round pausado mostra "⏸️ pausado em 50 de 100" e o botão vira ▶️ Continuar o Round N (também no
  modo desenvolvedor, onde todos os rounds ficam abertos).
- Fim: card do motorhome (nome, upgrades), 📮 cartões-postais (retráteis por mês; no modo desenvolvedor, cada um com a
  imagem da cidade de um lado e o verso com o carimbo WORDTRIP e a data da 1ª vitória; tocar amplia, com ‹ anterior / próximo › e 📤 Compartilhar) e 🧲 ímãs de
  geladeira (no modo desenvolvedor, **✉️ Selos**: a imagem do pacote com borda serrilhada, carimbo azul com a data e o nome embaixo; tocar amplia, com ‹ anterior / próximo ›, 📤 Compartilhar e um botão para a página do pacote), os dois retráteis fechados com a contagem no título (abertos quando a tela de vitória manda para lá, `RoteiroTarget`), botão
  da lojinha e 🏆 Mural de conquistas (retrátil, por mês). No modo desenvolvedor, o Mural mostra as conquistas como selos, 3 por linha:
  imagem, carimbo vinho com a origem (trilha ou cidade) e a data, e o nome embaixo; tocar amplia, com ‹ anterior / próximo › e 📤. A recompensa pessoal é um presente: o
  app escreve o texto na placa (só na imagem grande e na de compartilhar) e o carimbo sobe para não cobrir a placa. Fora dele, é uma lista de texto. No modo desenvolvedor, entre os postais e os selos,
  o retrátil **📸 Álbum da viagem (N de 9)**, descrito abaixo.

**📸 Álbum da viagem** (modo desenvolvedor até o mapa sair; `game/album.ts`, `components/Album.tsx`,
cenários em `public/mapa/v2/album/<id>.webp`, 3:4, sem pessoas): 9 fotos da equipe (motorista,
copiloto, Pet 1 e Pet 2, os que estiverem escolhidos) em lugares marcantes. Cada foto é tirada ao
vencer o chefão da cidade dela: Rio de Janeiro (3), Foz do Iguaçu (12), Santiago (16), Machu Picchu
(19), Santa Fe · Rota 66 (39), Las Vegas (42), Banff (55) e Brooklyn (74); a última, em Times Square,
ao vencer o Chefão Final. O 🎡 roteiro britânico tem o seu próprio álbum (docs/15). Grade de polaroides (3 por linha): tiradas em cor com o lugar e a data;
as do trecho em que o aluno está (ou de um trecho já alcançado) em cinza, já com a equipe na cena,
o lugar e a cidade; as dos trechos seguintes só com 🔒 no lugar da imagem (`photoLook`, pela primeira
cidade com chefão ainda não vencido). Tocar abre a foto grande (nomes da equipe, lugar,
motorhome e data), com 📤 Compartilhar (imagem ilustrada, tipo `album` em `share/drawArt.ts`),
Fechar e ‹ › (ou deslizar) entre as fotos tiradas. A equipe fica no lado livre do chão (`side`), em
uma de duas poses (`pose`: quem fica espelhado, de frente para o outro, e onde ficam os pets); cada
personagem tem uma sombra no chão (a própria silhueta achatada e inclinada para o lado oposto à luz
da cena, `shadow`; à noite, mais curta e suave). O resultado do chefão que tira uma foto (e o do
Chefão Final) mostra "📸 Foto nova no álbum!" com 📸 Ver a foto. O mesmo álbum abre pelo botão
**📸 Álbum** da barra do mapa ilustrado.

## Dashboard

Topo: **🧭 Acumulado histórico**. Depois, blocos retráteis. **Todos começam fechados**: o usuário abre o que quer ver.
🚦 Suas palavras · 🔥 Constância (com botão de compartilhar o resumo da semana) · ⏱️ Tempo de
estudo (7 dias, com a linha tracejada da média histórica e, embaixo, a média dos dias de estudo
dos últimos 7 × a histórica e a diferença em minutos; `studyAverages` em `game/stats.ts`: as duas
contam só os dias com estudo, para uma parada longa não puxar a média para baixo) · 📅 Revisões dos próximos dias (7, 30 ou 60) · 🎯 Acertos · 🔍 Padrões de erros · 🧗 Palavras mais difíceis (atalho para a Oficina) · 🏷️ Por tema · 🏕️ Trilha de IPA ·
📚 Tamanho do vocabulário · ⛽ Extrato do combustível ·
📝 Provas (trilhas agrupadas e retráteis, em %) · 🗓️ Relatório por período (Mensal/Anual).
- ⏱️ Tempo de estudo: a linha da média é sólida (sem transparência) e sem rótulo; tocar no gráfico
  mostra "média N min" num selo sólido, e outro toque esconde.
- 🔥 Constância (lógica em `game/constancy.ts`): dias seguidos, dias de estudo e tempo total; o
  calendário das **últimas 12 semanas** (segunda a domingo, uma coluna por semana: estudou, 🛞
  estepe, 🏨 hotel, parado; dias antes do primeiro estudo e depois de hoje ficam vazios). O dia
  estudado tem 4 tons pelos km do dia comparados ao melhor dia das 12 semanas (até ¼, até ½, até ¾,
  mais), como o gráfico de contribuições do GitHub; **maior
  sequência**, **estepes usados** e **dias de hotel** (os três desde o primeiro dia); e "Nas últimas
  12 semanas: N de M dias com estudo (%)", contando a partir do primeiro estudo ou do recomeço, se
  forem depois do início da janela (hoje só entra depois de estudado).
- **Recomeço** (`restartDate`): depois de **14 dias ou mais seguidos sem estudo** (sem estepe nem
  hotel), o % de dias com estudo da 🔥 Constância passa a contar do dia da volta. Nada é apagado; maior sequência, estepes, hotel e os totais continuam do
  primeiro dia.
- 🎯 Acertos (lógica em `game/grades.ts`): barras em pares por nota (Errei, Difícil, Bom, Fácil,
  Super Fácil), histórico (tom claro) × **últimos 30 dias de estudo** (os 30 últimos dias com
  respostas; dias parados ficam de fora), em % das respostas de cada lado; a frase compara o Errei
  dos dois lados; os 5 quadros com o total de cada nota desde o começo (número em negrito, % menor e
  cinza); e os 3 indicadores (acertos, respostas, com tradução) dos mesmos 30 dias de estudo. A nota
  vem da nota final (faixas 0–3, 4–6, 7–8, 9–10); Super Fácil = avaliação automática com
  `knownShortcut`. Palavras pegas nas provas (`exam`) ficam fora.
- 🔍 Padrões de erros (`ErrorCompare`, lógica em `game/errorCompare.ts`): erros de gramática
  (os tipos com tema na Gramática) e de ortografia, das provas e do dia a dia; palavra trocada e
  fala escolhida errada ficam de fora (já estão em 🧗 Palavras mais difíceis e na Oficina). Chave
  **Últimos 30 dias | Tudo**; legenda com o total de cada lado; gráfico de barras horizontais, duas
  por tipo (provas em verde-petróleo, dia a dia em âmbar), cada uma em % dos erros do seu lado
  (para comparar lados de tamanhos diferentes), sem alerta de diferença. Depois, o quadro
  **🎯 Antes da próxima prova** com o tipo mais frequente dos últimos 30 dias e o botão "Treinar
  agora"; e um retrátil por tipo (contagem ■ provas ■ dia a dia ao lado) com a regra curta, os 4
  últimos erros (~~digitado~~ → certo · onde: nome da prova ou "dia a dia"), o aviso do 🩺 Reforço
  sob medida quando ativo e o botão 📝 Treinar na Gramática (ortografia: 🔧 Reforçar na Oficina).
- 📝 Provas → ⚔️ Chefões das cidades (`cityTestsByLeg`): no topo, "⏳ Próximo: cidade" (ou a Aduana) com
  tentativas e melhor nota quando o chefão atual já foi tentado; depois um retrátil por nível
  ("A1 · Brasil", "🏆 12 de 12" à direita), que só aparece quando o 1º chefão do nível é vencido.
  A Aduana do nível aparece no mesmo retrátil (🛂 quando vencida), sem entrar na contagem. A cidade aparece com o número ("🏆 12. Foz do Iguaçu"), o mesmo da cidade
  equivalente no outro roteiro do inglês.
- 📝 Provas → 🏆 Chefão Final: um retrátil com os 2 rounds (medalha da melhor nota de cada).
- 📝 Provas → ordem dos retráteis: ⚔️ Chefões das cidades, 🏆 Chefão Final, 📋 Autoescola e
  nivelamento, as trilhas (Gramática, IPA, Ditado, Números, Direções, Palavras-coringa) e, por
  último, 🏪 Lojinha (mini-chefões dos pacotes, ids `pack:`).
- **📚 Tamanho do vocabulário** (aparece mesmo sem estudo): 3 quadros (palavras, cards, frases do
  app inteiro: mapa, lojinha e 🃏 Palavras-coringa) e 3 sub-retráteis: 🗺️ Mapa (por trecho),
  🏪 Lojinha (por prateleira + 🎧 Ditados temáticos) e 🚗 Autoescola (🃏 e 🕵️ Who am I?), cada
  linha com cards e frases. "Seus cards" (🧤 Porta-luvas: baralhos e cards; 📻 Rádio: músicas e
  cards) só aparece se houver algum. No fim, "Você já estudou N desses cards (x%)". Contagem em
  `content/stats.ts` (`contentStats`), a mesma da página Sobre.
- **⛽ Extrato do combustível**: botões de período (Últimos 30 dias, padrão · Este mês · Mês
  passado · Este ano · Tudo · 📅 Datas com "De/Até"); a conta "Saldo no início + Entradas − Saídas
  = Saldo no fim" e "✔️ Confere com o tanque" quando o período termina hoje e o saldo bate com o ⛽
  do Início; depois Entradas e Saídas por tipo (retráteis com o total; aberto, os lançamentos do
  mais recente ao mais antigo: "03/12 · Buenos Aires +50"). Tipo sem movimento no período não
  aparece. Lógica em `game/fuelLedger.ts` (regras em docs/03).
- Depois de 📝 Provas e antes dos relatórios por período, dois retráteis (`Crowns`): **💎 Platina**
  (fechado: "· 57 de 127 ouros" ou "· conquistada"; aberto: total, barra e a contagem por tipo, e
  o selo com a data quando conquistada) e **💯 Zerar o app** (fechado: "· 42%"; aberto: total,
  barra e os 3 blocos com o peso de cada um; tocar num bloco mostra as 3 provas mais perto dos
  100%; o selo 🌟 Lenda da Estrada com a data quando completo).
- 📝 Provas: cada prova no mesmo molde (`TestRow`): medalha ou 🏆 numa coluna fixa à esquerda;
  título em negrito com o resto do nome em cinza na mesma linha (o corte é no primeiro " · ", ex.:
  **Tempos verbais** · Desafio 1 · Presente simples). Embaixo, uma informação por linha: "Até passar (3): 50% · 60% · 75%",
  "Refeitas (2): 60% · 65%", "Vencido em", "Melhor nota em" e "Média geral: 62%". Só a melhor nota
  da prova inteira (`bestTry`, a primeira a chegar nela) tem pílula: verde se passou, vermelha se não.
  Datas (`testDates`): vitória e melhor nota no mesmo dia = só "Vencido em"; em dias diferentes, as
  duas. Ainda não vencida: só "Melhor nota em" se foi no dia da última prova; senão "Última prova
  em" e "Melhor nota em". 🚪 = saiu no meio. As trilhas (`schoolLessons`) só guardam a melhor nota e
  a data da vitória, então mostram "Melhor nota" (com pílula) e "Vencido em".
  No retrátil 🏪 Lojinha, o título é só o nome do pacote (sem "Mini-chefão").
  Uma linha fina separa as provas.
- Todo bloco do Dashboard tem um ⓘ no título (`Fold` com `info`) com a explicação; o texto
  explicativo não fica solto no bloco.
- Barras do semáforo (`StackedBar`: Dashboard, Por tema, cidades do mapa, pacotes, Bagageiro, Coringas, Rádio; todas com o zoom frágil/firme ao tocar) seguem a ordem do semáforo: 🔴 à esquerda, 🟡, 🟢 à direita. Tocar (ou passar o
  mouse) mostra embaixo "🔴 25% · 🟡 30% · 🟢 45%" (e "sem cor" se houver card nunca respondido);
  tocar de novo esconde.
- 🚦 Suas palavras e cada tema de 🏷️ Por tema: a barra fechada mostra só as 3 cores. Tocar
  **amplia** (zoom): amarelo e verde se dividem em dois tons, **frágil** (claro) antes de
  **firme** (escuro), ver os tons em docs/02, e a legenda mostra a linha "🔴 x% · 🟡 y% · 🟢 z%"
  e, embaixo, um quadradinho com a cor de cada tom, na ordem da barra (`toneLegend`):
  "Descobrindo · volta em minutos ou horas", "39% frágeis · volta em até 7 dias" etc. (% dentro da
  cor). Tocar de novo volta às 3 cores. Os quadros de contagem seguem com 3 cores.
- 🏷️ Por tema: cada tema com ícone (`TOPIC_ICON`; exceção aprovada à regra de não repetir emoji)
  e resumo curto em letra menor, sem quebrar linha: "23 palavras · 95% ✔️". Cada palavra conta uma vez
  só, no primeiro tema dela, e as sem tema entram em 📓 Outras: a soma bate com 🚦 Suas palavras.
- 📅 Revisões dos próximos dias: a coluna de hoje mostra em tom claro as revisões que não cabem na
  meta do dia; elas somam, também em tom claro, na coluna de amanhã (o total fica em cima). Tocar
  numa barra destaca o dia (as outras ficam apagadas) e mostra embaixo "Segunda · 30 revisões" e a
  soma por origem (`forecastOrigins` + `wordOrigin`: 📍 cidade, prateleira da lojinha, 🃏
  Palavras-coringa, 📓 Diário de bordo), da maior para a menor, **sem nomear palavras** (a revisão
  continua surpresa). Hoje inclui as atrasadas e a linha "35 no plano de hoje · 13 ficam para
  amanhã"; amanhã ganha "➕ Que não couberam hoje". Tocar de novo fecha. As pílulas **7 | 30 | 60
  dias** (7 ao entrar) trocam as barras por um calendário como o da Constância: um quadrado por dia,
  semanas em colunas, segunda a domingo, hoje com contorno. Quanto mais escuro, mais revisões; os 4
  tons dividem os dias com revisão em quartos (`heatShades`), para os primeiros dias, sempre cheios,
  não apagarem os outros. Em 30 dias o número aparece no quadrado. Tocar abre "15/01 · em 20 dias · 6
  revisões" com a mesma soma por origem. No fim, "Depois desses 60 dias: N palavras" (`dueAfter`).
- 🧗 Palavras mais difíceis: até **30** (respostas erradas do histórico, provas incluídas, sem erros de forma; cada erro
  conta uma vez), em sub-retráteis por tema (primeiro tema da palavra). Dentro do tema: 🔴 primeiro,
  depois mais erros (`worstFirst`). O tema fica no lugar da sua primeira palavra; no empate, vale a
  segunda, depois o tema com mais palavras, depois a ordem alfabética ("Outras" perde os empates).
  Assim o tamanho do tema não muda a posição. Todos fechados, com o título "Tema · N" e o
  resumo do semáforo à direita; cada palavra no padrão dos favoritos: `🟡 1. look · olhar` e os
  erros alinhados à direita.

## Ajustes (blocos retráteis)

🚐 Viajante e motorhome · 🧭 Roteiro da viagem (só no inglês e no visual novo: 🗽 Américas | 🎡 Mundo britânico, com o cartão do 🛂 visto quando houver) · 📚 Estudo (meta em minutos, cards por dia, modo iniciante, 🧪 avaliação automática, pomodoro) ·
⏲️ Lembretes na agenda (horários da manhã e da noite; links do Google Agenda e arquivo .ics) ·
🎨 Aparência, sotaque e sons (no italiano, sem a escolha de sotaque: "Aparência, voz e sons"; tema claro/escuro/automático, sotaque principal, vozes, velocidade da
fala, efeitos sonoros) · 🛡️ Seguro da viagem (ficha da viagem; Google Drive, com "Progressos juntados" ou "Achei outra viagem no seu Drive" quando for o caso; Cópias da viagem; arquivo de seguro; lembretes;
lembrete em dias; lembrete ao fim de lição) · 📤 Exportar dados (🔒 até abrir) · 🎙️ Suas gravações · 📷 Suas imagens (nas duas, .zip para levar a outro aparelho) ·
📘 Ajuda (manual, dicas, ℹ️ Sobre o WordTrip, 📲 Instalar o app) · 💡 Sugestões (formulário externo) · 🧨 Zerar tudo (digitar ZERAR). No
fim, a versão do app: tocar 5 vezes liga o **modo desenvolvedor** (`src/dev.ts`, só neste
navegador): abre todas as cidades, peças e trilhas, mostra botões de teste por cidade e compra de
graça. No cartão dele ficam 🗣️ Idioma da viagem (Inglês | Espanhol | Francês | Italiano, em duas linhas; recarrega o app no banco do
outro idioma, que na primeira vez abre o cadastro). No mesmo cartão, **👁️ Ver como todos vão ver**
mantém o visual novo e o perfil de teste, mas devolve as travas, os preços e as provas normais (some com os botões 🛠️). No inglês, o cadastro pergunta **Para onde você vai?** ([15-roteiro-britanico.md](15-roteiro-britanico.md)).

## 🗺️ Mapa ilustrado (`IllustratedMap`, `/mapa-ilustrado`, só no modo desenvolvedor)

Faz parte do **visual novo** (`src/release.ts`): enquanto ele não é liberado, só aparece no modo desenvolvedor, e fora dele a rota volta para Ajustes (`components/NewLookOnly.tsx`). O mesmo vale para tudo o que este manual marca como "modo desenvolvedor até o mapa sair".
No modo desenvolvedor, o botão 🗺️ Mapa da barra de baixo abre esta página (o mapa ilustrado vira a
página principal do mapa; o botão fica aceso também no Roteiro), e o topo desta página e da página
🗺️ Mapa da jornada ganha duas abas (`components/MapTabs.tsx`, nomes provisórios): 🗺️ Mapa (o
ilustrado) e 📋 Roteiro (a lista atual), que passa a ser aberta por aqui.
No Roteiro as abas ficam presas no topo ao rolar.
Mapa da viagem em estilo de parque de diversões. A tela e as regras (`game/illustratedMap.ts`) são as mesmas em
todos os cursos; as posições e as imagens são de cada um: inglês em `content/en/illustratedMap.ts` e `public/mapa/`,
roteiro britânico em `content/en/uk/illustratedMap.ts` e `public/mapa/uk/`, espanhol em `content/es/illustratedMap.ts` e `public/mapa/es/`. `content/illustratedMap.ts` entrega o do idioma em uso.
O francês e o italiano ainda não têm mapa (`HAS_MAP`): neles só aparece o Roteiro. Abaixo, os exemplos são do inglês; o que muda no
espanhol está em [11-espanhol.md](11-espanhol.md) e, no roteiro britânico, em [15-roteiro-britanico.md](15-roteiro-britanico.md).

- **Panorama:** faixa "WordTrip" no alto, os 4 trechos contornados pela costa (vencido = verde
  fixo, atual = vermelho pulsando, futuro = branco, com fronteiras em linhas paralelas), pílula
  com o nome de cada trecho e o 🏆 Chefão Final (Tio Sam) num alfinete dourado na divisa do
  Canadá com os EUA. Alfinetes do Tio Sam e das aduanas: vermelhos até vencer, verdes depois; o da
  aduana leva o nível (A1, A2, B1, B2) dentro. Tocar no trecho atual abre direto a
  parte onde o motorhome está; nos outros, a primeira parte (`mapOfLeg`).
- **Mapas dos trechos:** A1, A2, B1 em duas partes (25–38 e 39–50), B2 em duas partes (51–60 e
  61–73) e Nova York (74–80). Todo mapa tem as pílulas transparentes **‹ anterior** e **próximo ›**, fixas
  nos cantos de cima, na ordem da viagem (o primeiro só tem próximo; o último, só anterior); 🔍 Geral
  volta ao panorama. O círculo tracejado no mapa fica só na entrada do B2 parte 2 e na de Nova York
  (ou Londres), junto com o próximo ›. Mapas deitados abrem preenchendo a altura da tela.
- **Sem rolar quando dá:** cada mapa mostra só o pedaço que interessa (`shown`, em % da altura da
  imagem). Numa tela mais alta aparece mais mapa, sem aumentar o zoom; quando as cidades ocupam a imagem toda, ainda se rola.
- **Onde o mapa abre:** no motorhome (cidade ou aduana) quando ele está nesse mapa; senão na primeira
  cidade indo para a frente (ou vindo do panorama) e na última voltando. O panorama abre no topo.
- **Mapa cinza** até a primeira cidade dele ser alcançada ou abrir para estudo, com uma linha
  discreta embaixo do mapa ("ganha cor quando a cidade N abrir para estudo"); continua navegável.
- **🚗 Autoescola e Painel:** na barra de abas do topo (`MapTabs`, no Mapa e no Roteiro), depois de
  🗺️ Mapa e 📋 Roteiro e de um tracinho, ficam a placa 3D + Autoescola e o motorhome + Painel (nada
  sobre o mapa, para não cobrir os alfinetes). Eles não são abas: abrem por cima da página uma janela
  (`BlockWindow`) com a capa do bloco no topo e todos os botões do bloco em círculos com o
  recorte da capa de cada página (os mesmos do Início; 🔒 em cinza, abre a espiada; nomes longos, como Habilitação e Porta-luvas, em letra menor para caber numa linha) e um botão
  para trocar de bloco.
- **Capas das páginas** (modo desenvolvedor até o mapa sair): cada página da Autoescola e do Painel
  ganha no topo uma capa ilustrada larga (3:1) e, logo abaixo, uma linha só com o bloco em letra
  menor e cinza e o nome curto da página ("🚗 Autoescola · 📝 Gramática ⓘ"). O título próprio da
  página (marcado `page-title`) some e o ⓘ dele vai para o fim dessa linha. Capa e linha ficam presas
  no topo, com sombra suave; as barras presas da própria página (legendas da Gramática e do Rádio)
  ficam logo abaixo (`--cover-h`). No computador (mouse e janela com 700 px ou mais), a capa tem
  metade da altura (6:1), porque presa no topo ela tomava muito da janela; no celular segue 3:1.
  Toda página da Autoescola e do Painel tem o seu ⓘ no título (resumo da página). No fim da linha,
  **‹ ›** levam à página anterior e à próxima, na ordem das janelas do mapa: os botões abertos da
  Autoescola e depois os do Painel (com a ordem que o aluno escolheu), dando a volta do último ao
  primeiro (`pageSequence`/`pageNeighbours` em `game/practice.ts`). Só aparecem na tela principal da
  página (a que tem `page-title`): dentro de um exercício, treino, rodada ou mini chefão elas somem (o 👂 Treinar
  da IPA e o conserto em andamento da Oficina, que ficam na tela principal, usam `in-exercise`). A linha diminui a letra (até 70%, `useFitTitle`/`fitTitle` em `components/fitTitle.ts`, usado também pela capa de Conhecer os personagens) para o nome caber; só depois disso corta com "…". No Painel, a linha diz só "🎛️ Painel". Duas páginas fora
  dos botões também têm capa, desenhada pela própria página (`PageCover page={…}`, só na tela
  principal): o 🎧 Treino livre do Ditado (mesma capa do Ditado; as ‹ › são as do Ditado) e o 📋 Roteiro (capa `roteiro`,
  linha "🗺️ Mapa · 📋 Roteiro"; as abas do mapa ficam presas logo abaixo, e a cidade aberta ao
  entrar para logo abaixo delas). O **Diário**, o **Dicionário** (também com uma palavra aberta), o **Dashboard** e os
  **Ajustes** têm capa no mesmo padrão, com uma linha só com o nome da página, sem bloco nem ‹ › (`TAB_COVERS`). Arquivos: `components/PageCover.tsx`, imagens em
  `public/mapa/v2/capas/<nome>.webp` (iguais em todos os idiomas, sem veículo) e o recorte redondo `<nome>-c.webp`, lista em
  `components/pictures.ts` (capa recortada de novo ganha nome novo, `-v2`, e mantém o recorte
  redondo original). No modo desenvolvedor, o 🚗 da Autoescola vira uma placa amarela 3D de
  bifurcação (`SchoolIcon`, `src/assets/school-sign-3d.webp`), no Início, no mapa e nas capas.
- **Rota ondulada** entre as cidades (curvas que fogem dos monumentos; algumas desenhadas à mão),
  cheia no que já foi percorrido e pontilhada no resto, com a bolinha de cada cidade sempre
  visível. Termina no alfinete 🛂 da aduana, na fronteira de saída do trecho.
- **Alfinetes:** o da cidade (número dentro) fica na rota, à esquerda do monumento; o motorhome
  🚐, à direita. Chefão vencido: o alfinete da cidade passa para o lugar exato onde estava o motorhome e o 📌 fica
  na rota (os dois lugares de cada cidade estão explicados em [08-conteudo.md](08-conteudo.md)). Botões 📍 Cidades e 📌 Alfinetes escondem cada camada; ao lado, **📸 Álbum** (também no
  panorama) abre o álbum da viagem numa janela (só no inglês).
- **Sem spoiler:** imagem da cidade colorida até onde o motorhome chegou ou aberta para estudo; do chefão, só depois de
  vencido. A 1ª cidade de um trecho (13, 25, 51), o
  mapa e o contorno dele só ganham cor depois da 🛂 Aduana anterior; na fila da aduana, o motorhome
  ainda está no trecho de antes (`reachedCity`). Em cinza: o resto do trecho atual e uma janela de 12 cidades à frente (11 chefões).
  Depois disso, 🔒. Fiscal da aduana: cinza ao entrar no trecho, colorido ao chegar na aduana. Tio
  Sam: cinza a partir da 1ª cidade do B1, colorido depois da última aduana. A cada chefão vencido
  que tira imagens do cadeado, o 📢 Quadro de avisos mostra um 🎉 "Imagem nova no mapa" com as
  cidades e chefões (só no modo desenvolvedor por enquanto; o aviso seguinte substitui o anterior).
- **Janela da cidade:** abre no topo (imagem inteira), com o cartão-postal, região e monumento,
  situação, 💡 Curiosidade (depois de chegar ou de abrir para estudo, como no roteiro), botões ‹ ›
  ao lado do nome para a cidade anterior e a seguinte, e o link 📋 Ver esta cidade no roteiro (abre o
  roteiro com o trecho e a cidade abertos). Botões lado a lado presos no rodapé: ⚔️ Chefão
  (retrato, nome, "🏆 Vencido · dd/mm/aa" com a data da primeira vitória, descrição e, depois de chegar ou abrir para estudo, o link para a página do chefão) e Fechar. A
  janela do chefão tem ‹ › no mesmo lugar, para o chefão anterior e o seguinte. A
  aduana e o Tio Sam abrem a mesma janela com o retrato e, quando já dá para avistar, o link para a página da prova.
- **Zoom** só com dois dedos, Ctrl + roda do mouse ou o gesto de pinça do touchpad (o mouse também
  arrasta). A roda sozinha rola como em qualquer página (o mapa e depois a página). Os alfinetes mantêm o
  tamanho e se afastam.
- **🧪 Simular:** régua com as 85 provas do mapa, na ordem (80 cidades, 4 aduanas e o Chefão Final),
  e um campo para digitar o número exato de chefões de cidade (no fim de um trecho, o botão 🛂 diz se a Aduana também foi vencida),
  para ver o app em qualquer ponto da viagem. Vale no app todo, até o ↺, mesmo trocando de tela ou
  recarregando: cadeados da Autoescola, do Painel e da Garagem, roteiro, álbum e 📢 Quadro de avisos
  (os avisos do último chefão simulado voltam como novos). Fora do mapa, uma faixa no topo lembra que
  é simulação e tem ↺ Encerrar. As regras ficam em `game/mapSim.ts`; ver docs/06. O 🧪 no canto do título esconde a régua, para ver a página como o
  viajante vai ver.

## Manual (`Manual`)

- Texto em `src/manual/topics.ts`: grupos (🗺️ A viagem, ♣️ Os cards, 🚗 Autoescola, 🎛️ Painel do
  motorhome, 📓 Diário e Dicionário, 🔥 Constância, 📊 Dashboard e avisos, ⚙️ Ajustes), cada um com
  tópicos curtos em bullets. **A Ajuda segue o app:** cada botão da Autoescola e do Painel tem o seu
  tópico no grupo do bloco onde ele está, com o mesmo ícone e na mesma ordem (um teste confere o
  grupo e o ícone); a Habilitação vem primeiro na Autoescola. Km e combustível ficam em A viagem. O
  grupo Ajustes segue a ordem dos blocos da tela de Ajustes, mais o passo a passo 📱 Levar tudo para
  outro celular (seguro, .zip das gravações e das imagens), depois de 📷 Suas imagens.
- Tópico longo, cujos bullets se dividem em assuntos claros, ganha **sub-retráteis** (`sections`),
  depois dos bullets gerais: 📊 Dashboard (um por bloco, na ordem da tela), 🏪 Lojinha (Pacotes,
  Treinar, Ditados, Estepe, VIP), 📻 Rádio e 🔢 A nota de cada card. Tópico de um assunto
  só fica em bullets, mesmo com 8–9 itens: nada de retrátil com uma linha solta.
- O que abre dentro de um grupo tem linha-guia à esquerda e setas na cor do app; os sub-retráteis
  ficam em caixinhas, depois da chamada "N assuntos para abrir:", para não parecerem texto do
  tópico. Nada de setas vermelhas ou verdes: essas cores são do semáforo.
- Explica só como o app funciona hoje: nada de histórico nem "mudou na versão X".
- Ao entrar, tudo fechado (inclusive 📌 Em resumo), com a frase "Toque num assunto para abrir, ou
  busque uma palavra". Exceção: um link com `?topico=<grupo>-<tópico>` (ex.: `cards-sessao`) já
  abre esse tópico e o grupo dele (um teste confere que todo link aponta para um tópico que existe).
- Busca no topo (`src/manual/search.ts`): sem diferenciar acento nem maiúscula, todas as palavras
  digitadas precisam aparecer no tópico. Cada resultado mostra o caminho (Grupo › Tópico) e um
  trecho; o toque abre o grupo e o tópico e rola até ele. Cada sub-retrátil é um resultado próprio
  (Grupo › Tópico › Sub-tópico) e abre direto.
- Os números das regras vêm das constantes do código (`BOSS_PASS_SHARE`, `KM_SCALE`…).

## Padrão visual

- Coluna única, até 640 px, cartões (`.card`) arredondados com borda; espaço padrão de 16 px entre
  blocos. Cores em variáveis CSS (`src/index.css`): tema claro e escuro (segue o sistema ou a
  escolha em Ajustes, guardada em `localStorage`). Cor principal verde-petróleo.
- **Retráteis** (`Fold` ou `<details>`): ao entrar numa tela, só o que importa agora vem aberto
  (nível da vez, desafio a vencer, trecho/cidade atual, primeiro bloco do Dashboard). Listas longas
  de opções (treino livre da gramática, prateleiras) começam fechadas com um resumo ao lado do
  título ("N de M disponíveis").
- **Explicações** com ⓘ (`InfoIcon`/`Info`): tocar abre um balão; nada de textos longos soltos. O
  balão é igual nos dois temas: painel cinza-claro (#f1f5f9), texto escuro e links no verde do tema
  claro, mesmo com o app no escuro.
- **Página da lojinha**, de cima para baixo: 🔎 busca, dois painéis pequenos lado a lado (⛽ para gastar e
  🛞 estepes; tocar no estepe abre a explicação e a compra), 🧳 Bagageiro em verde pastel (`--owned`) e as
  prateleiras fechadas, cada uma com ícone, nome, quantos pacotes estão à venda e o preço
  (`ShelfSummary`). Assim as prateleiras já aparecem ao abrir a página.
- **Prateleiras da lojinha:** o ⓘ do título "🏪 Lojinha do posto" guarda o resumo da página, "📦 Cada
  pacote tem 30 palavras", a regra dos níveis e "📖 Ver no manual →" (tópico Lojinha). Cada pacote
  ou baralho: círculo de 64 px com a imagem (modo desenvolvedor; fora dele, o emoji no lugar) e, ao
  lado, 3 linhas: tema e nível (menor, cinza), título (negrito) e subtítulo; embaixo, a descrição
  alinhada à esquerda com 2 linhas + mais/menos e os botões. Sem contagem de palavras ou cartas.
- **Textos de apresentação e explicação** (topo das telas e dos blocos, 💡 Recomendado) usam
  `MoreText`: 2 linhas e "… mais" para abrir; aberto, termina em "menos". Só aparece o "mais"
  quando o texto passa de 2 linhas, então no computador quase nunca aparece. Fecha de novo ao sair
  da tela. Vale também para as explicações de Ajustes (seguro, Drive, lembretes, meta, avaliação,
  pomodoro, vozes, velocidade, gravações, imagens, exportar). Avisos (⚠, modo recuperação, Zerar tudo),
  confirmações, resultados e perguntas dos cards nunca encolhem.
  Dicas longas viram tabelinha retrátil (fórmula, valores comuns, truque).
- **Texto justificado só em parágrafos longos** (≥ 160 caracteres, marcados por `useLongText`);
  textos curtos alinhados à esquerda.
- Botão principal da tela com `primary`; ação de continuar fixa no rodapé (`sticky-action`), também nos exercícios da Autoescola e das trilhas, com a correção rolada para a tela (`scrollToReveal`). No
  celular, no máximo 2–3 botões por linha (`.row`); grades de 2 colunas para menus.
- Itens vencidos ficam esmaecidos só no ícone e no botão de repetir (semáforo e 🏆 seguem normais).
- **Listas de palavras** no padrão dos favoritos (`FavoriteRow`): `🟡 try /traɪ/ tentar`, com o
  semáforo antes da palavra (favoritos, dicionário, "Ver as 30 palavras" dos pacotes). Na IPA:
  `🔴 /ɪ/ sit 🆕`, com o espaço do semáforo reservado para os símbolos ficarem alinhados.
- Contagens de semáforo no formato `🔴 N 🟡 N 🟢 N` + "X de 30 vistos" em cinza claro.
- Bandeiras BR/US/UK em SVG (`Flag.tsx`), porque emoji de bandeira vira letras no Windows.
- Sons de acerto e erro sintetizados com Web Audio (sem arquivos), desligáveis.

## ℹ️ Sobre (`About`)

Primeira tela do cadastro e página `/sobre` (Início → pílula "ℹ️ Sobre"; Ajustes → 📘 Ajuda).
A imagem da capa no topo, "Do Brasil a Nova York, palavra por palavra 🚐" e um texto de
propaganda em blocos (abertura, 🗺️ A viagem, 🚗 Autoescola, 🎛️ Painel do motorhome, 🍒 A cereja do
bolo: Porta-luvas e Rádio) com os **números em negrito** vindos de `contentStats` (palavras, cards,
"mais de N" frases arredondado para baixo, cidades por trecho, chefões, aduanas, trilhas, pacotes,
prateleiras). No modo desenvolvedor entram também os pacotes e baralhos em preparo (`devOnly`). Os números crescem sozinhos com cada cidade ou pacote novo. No cadastro termina com
"🚐 Começar a viagem"; fora dele, sem botão.
