# Próximos passos e ideias pendentes

O que ainda **não** está no app. Quando um item for feito, ele sai daqui (e ganha a linha no
`CHANGELOG.md`). Nada daqui começa sem ordem explícita do Ronaldo, mesmo os aprovados.

Legenda: ✅ **aprovado**, aguarda a ordem · 💭 **ideia**, ainda não decidida · ⏸️ **em espera**
(depende de algo antes).

## Rota principal (mapa)

- ⏸️ **🗺️ Mapa ilustrado: sair do modo desenvolvedor** depois dos últimos retoques (todas as
  imagens já estão prontas). Ao liberar: trocar
  `RELEASED` para `true` em `src/release.ts` (só o inglês, nos dois roteiros; espanhol, francês e italiano seguem no modo
  desenvolvedor, com o simulador), pôr a novidade em `game/news.ts` e tirar destes docs os "modo desenvolvedor até o mapa sair". Junto com o mapa saem do modo
  desenvolvedor: as imagens do roteiro (bolinhas, 🏙️ Visitar a cidade, retratos dos chefões,
  cartões-postais com imagem, capas das páginas da Autoescola, do Painel, do Diário, do Dicionário, do Dashboard e dos Ajustes), os pacotes e baralhos
  em preparo (`devOnly`: Música 2 e 3, Família 2, Namoro 2, Países 1 a 4, Capitais 1 e 2, Trabalho 1 a 3, Casa 1 e 2, Escola 1 e 2, Feriados 1 e 2, Mercado 1 a 4, Aeroporto 1 e 2, Salão 1 e 2, Negócios 1 e 2, Tecnologia 1 e 2, Polícia 1 e 2, Ruas 1 e 2, Viagem 1 a 3, Chat 1, Cinema 1, Política 1, Ciência 1, Comida e Clima, Vida noturna 1 e 2, Shopping 1 e 2, Religião 1 a 4, Bíblia 1 a 5, Mente 1 e 2, Vida 1, Ambiente 1, Cozinha 1, História 1 e 2, Literatura 1 e 2, todos já com imagem e explicados no manual do app), os viajantes desenhados (cadastro, Ajustes, foto de perfil e cenário no Início) a placa 3D no lugar do 🚗 da Autoescola, as imagens de compartilhar ilustradas, as imagens dos pacotes da lojinha (círculos, retrato do mini chefão, ✉️ Selos no lugar dos ímãs) e o ícone 3D no lugar do 🚐 (com a capa sem emoji e sem "Ver no mapa").

- ✅ **🎡 Roteiro britânico, etapa 6:** a liberação para todos. O que falta está no fim de [15-roteiro-britanico.md](15-roteiro-britanico.md).

- 💭 Recompensas grátis por constância: ⛽ e estepe grátis em marcos de sequência (7, 30, 100 dias);
  marco de km (ex.: 10.000) = carta rara do "Who am I?" com um lugar da cidade de partida.

## Trilhas da Autoescola


- 💭 **📻 Rádio:** editar uma música (versos, tradução e cards) sem precisar apagar e criar de
  novo.

## Lojinha (Parada no posto)

Plano aprovado em 13/12. Regras: 30 palavras por frequência; tema grande em até 4 níveis, cada
nível uma prateleira acima do anterior; nenhuma palavra repete a rota ou outro pacote (teste);
nível "Expressões" (idiomáticas do tema) fica uma prateleira acima do vocabulário do tema.
Lotes de 2 a 4 pacotes por PR. Feitos: os 7 Básicos originais, Saúde 1 a 4, Esportes 2 a 4, Música 2 e 3, Família 2, Namoro 2, Animais selvagens, Países 1 a 4, Capitais 1 e 2, Trabalho 1 a 3, Casa 1 e 2, Escola 1 e 2, Feriados 1 e 2, Mercado 1 a 4, Aeroporto 1 e 2, Salão 1 e 2, Negócios 1 e 2, Tecnologia 1 e 2, Polícia 1 e 2, Ruas 1 e 2, Viagem 1 a 3, Chat 1, Cinema 1, Política 1, Ciência 1, Comida 1, Noite 1 e 2, Shopping 1 e 2, Religião 1 a 4, Bíblia 1 a 5, Mente 1 e 2, Vida 1, Ambiente 1, Cozinha 1, História 1 e 2, Literatura 1 e 2. Com eles a lojinha está completa.
Desde 22/12 todo pacote novo nasce só no modo desenvolvedor (`devOnly`) e sai junto com o mapa ilustrado, com as imagens prontas.

| Tema | 🧃 Básicos | 🥨 Do dia a dia | ☕ Especiais | 🎁 Premium |
|---|---|---|---|---|
| Saúde | feito | feito | feito | feito |
| Esportes | feito | feito | feito | feito |
| Música | feito | feito | feito | |
| Família / Namoro | feitos | feitos | | |
| Países ("Who am I?") | feito | feito | feito | feito |
| Trabalho | | feito | feito | feito |
| Casa e reparos | | feito | feito | |
| Escola | | feito | feito | |
| Feriados | | feito | feito | |
| Mercado e compras | feito | feito | feito | feito |
| Aeroporto | | feito | feito | |
| Viagem e turismo (locomoção, hospedagem, passeios) | feito | feito | feito | |
| Animais (1 Pets, 2 Savana) | feito | feito | | |
| Religião (1 Igreja, 2 Fé, 3 Teologia, 4 Apologética) | feito | feito | feito | feito |
| Bíblia (1 Jesus e o início da Igreja, 2 Sabedoria e poesia, 3 Fundação e história, 4 Mensagens e promessas, 5 Instruções e o futuro) | feito (1) | feito (2) | feito (3) | feito (4 e 5) |
| Salão | | feito | feito | |
| Shopping | | feito | feito | |
| Negócios (2 = Expressões) · Tecnologia · Polícia e justiça · Gírias | | | feito | feito |
| Capitais ("Who am I?") | | | feito | feito |
| Chat e internet · Cinema e séries | | | feito | |
| Noite (2 = Expressões) | | | feito | feito |
| Política e notícias · Ciência | | | | feito |
| Comida (1 = expressões de comida e clima) | | | feito | |
| Mente (1 Sentimentos e humor, 2 Saúde mental) | | feito | feito | |
| Vida (1 Momentos da vida) | | feito | | |
| Ambiente (1 Meio ambiente) | | | feito | |
| Cozinha (1 Utensílios e receitas) | | feito | | |
| História (1 Reinos e impérios, 2 Guerras e revoluções) | | | feito | feito |
| Literatura (1 Livros e leitura, 2 Clássicos = baralho do Who am I?) | | | feito | feito |

Os títulos e exemplos de palavras de cada pacote ficam na planilha de acompanhamento da lojinha.
Shopping reúne as lojas e serviços de um shopping (praça de alimentação, estacionamento,
diversão) e pode receber sobras de outros temas que caibam num shopping.

Países e Capitais usam o motor do jogo "Who am I?" (baralho comprado na prateleira, docs/03), com tradução das pistas e do nome (botão Traduzir; aberta no modo iniciante; docs/04). Cozinha, Camping, Clima, Shopping (compras em geral), Dinheiro, Festas
e Emoções saíram como vocabulário: a rota já cobre 68% a 93% das palavras deles.

- ✅ Formato novo na lojinha: pacotes de diálogos (6 cenas de um tema). Preço a definir na escala
  atual. (Os baralhos do "Who am I?" na prateleira já existem: Países.)
- ⏸️ **Personalização com ⛽** (cor do motorhome, adesivos, personagem e pet): em espera desde
  13/12. Só faz sentido com trabalho gráfico próprio; o app segue simples, com emojis.

## Comunidade

- 💭 Ranking automático entre amigos. Precisa guardar dados fora do celular; só faria sentido
  junto com a sincronização, sem servidor pago.

## Estudo e jogo

- ✅ **🧪 Avaliação automática como único modo** (aprovada em 12/12): saem os botões de nota, o Já sei,
  a troca escolha → escrita e a chave em Ajustes (docs/02).
- ✅ **Recalibrar o km estimado por cidade** (≈ 16/12): olhar o `practiceLog` do Ronaldo depois de
  ~2 semanas de uso e ajustar se a prática livre estiver mudando muito o ritmo.
- ✅ **Interface em inglês**, sugerida ao chegar no B1 (o campo `uiLanguage` já existe no perfil,
  sem tela ainda).
- ✅ **Emojis repetidos** (regra "um emoji, uma função", docs/09): revisar os que já têm dois
  sentidos, como 🎯 (Treino livre, Acertos, Treinar favoritos e Priorizar os mais fracos).
- ⏸️ **Links externos por assunto de gramática** (vídeos e sites grátis dentro do 🩺 Reforço sob
  medida): adiado em 08/12. Precisam de internet, quebram com o tempo e pedem curadoria; o gerador
  de frases da Gramática já cobre o reforço. Se voltar, só fontes estáveis (British Council, BBC).
- ✅ **Refazer as imagens no estilo detalhado** ([14-estilo-das-imagens.md](14-estilo-das-imagens.md)), aprovado em
  27/12 para todos os idiomas. Cada idioma só começa quando o dono pedir.

## Projeto e publicação

- ✅ **Manual em inglês** quando o beta em inglês terminar, antes do espanhol, mantendo as duas
  versões.
- ✅ **Espanhol:** começou em 24/12, só no modo desenvolvedor (base do código, as 80 cidades,
  as quatro Aduanas, o Chefão Final, a lojinha, a Autoescola e o Painel do motorhome). O resto do curso só com ordem. Regras aprovadas e lista do que falta em [11-espanhol.md](11-espanhol.md).
- ✅ **Francês:** começou em 25/12, só no modo desenvolvedor (base do código, as 80
  cidades, com as Aduanas e o Chefão Final, os 73 pacotes da lojinha, a Autoescola, o Painel, o jogo e o dicionário offline). O resto só com ordem. Regras aprovadas e lista do que falta em [12-frances.md](12-frances.md).
- ✅ **Italiano:** começou em 26/12, só no modo desenvolvedor (base do código, as 80 cidades completas, com o Chefão Final, os 73 pacotes da lojinha, a Autoescola, o Painel, o jogo e o dicionário offline). O resto só com ordem. Regras aprovadas e
  lista do que falta em [13-italiano.md](13-italiano.md).
- ✅ **🧠 Completar com IA na 📻 Rádio:** as mesmas telas do Diário (docs/04), só com a lista de palavras no pedido (nunca um
  verso) e o verso em cima dos até 2 significados, para o aluno escolher. Só começa depois que o dono testar o Diário. O tamanho
  do pedido (30) e as regras por nível ainda podem mudar com os testes nas IAs. Nos outros idiomas, falta testar o pedido.
- 💭 Domínio próprio (opcional): outra migração do mesmo tipo (salvar o progresso antes e cadastrar
  a nova origem no cliente OAuth, docs/06).
- 💭 Verificar a marca no Google (login com nome e logo): pede provar a posse do domínio (docs/06).

## Limitações conhecidas

- **Passeios:** o app propõe o sentido mais comum de cada palavra; em textos com gírias ou
  expressões ("drive me up the wall") ele erra. Dá para conferir no ✏️ antes de criar o baralho.
- **Dicionário offline (WordNet):** não traz tradução em português nem expressões idiomáticas; a
  tradução das palavras próprias é manual ou vem da IA do aluno (🧠, docs/04).
- **Palavras próprias:** a IPA só vem quando o app conhece a palavra; nas outras é um campo opcional.
- **Lembretes:** sem servidor, o app não toca o celular sozinho nem sabe à noite se a sequência do
  dia já está garantida. Por isso os lembretes vão para a agenda do celular (Ajustes → ⏲️) e o da
  noite toca todo dia. Aviso só quando falta estudar exigiria push com servidor.
- **Voz masculina:** depende das vozes instaladas no aparelho; em alguns celulares não existe, e o
  app avisa em Ajustes.
