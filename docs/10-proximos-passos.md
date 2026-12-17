# Próximos passos e ideias pendentes

O que ainda **não** está no app. Quando um item for feito, ele sai daqui (e ganha a linha no
`CHANGELOG.md`). Nada daqui começa sem ordem explícita do Ronaldo, mesmo os aprovados.

Legenda: ✅ **aprovado**, aguarda a ordem · 💭 **ideia**, ainda não decidida · ⏸️ **em espera**
(depende de algo antes).

## Rota principal (mapa)

- ✅ **🕵️ Who am I?: os 3 baralhos que faltam** (Objetos de casa, Filmes e séries,
  Negócios e finanças), 30 cartas de 10 pistas cada, um por PR, na data que o Ronaldo agendar. O
  jogo, Lugares dos EUA, Profissões e Comida já estão prontos (docs/04).
- 💭 Recompensas grátis por constância: ⛽ e estepe grátis em marcos de sequência (7, 30, 100 dias);
  marco de km (ex.: 10.000) = carta rara do "Who am I?" com um lugar da cidade de partida.

## Trilhas da Autoescola


- ✅ **📓 Diário em baralhos (🧤 Porta-luvas)**, aprovado em maquete em 17/12
  (`diario-baralhos/`). Feito: o esqueleto do card no Completar a palavra. Faltam, um PR cada:
  (2) 🎴 Montar baralho (10 a 30 palavras prontas, nome até 40 letras, padrão "Baralho N" = maior
  N + 1, rascunho, completar um baralho com vaga), 🗂️ Meus baralhos (editar/excluir; palavra
  tirada volta solta com o histórico; uma palavra própria em um baralho só) e o botão 🧤
  Porta-luvas no Painel com as prateleiras 🔖 Achados e 🛣️ Passeios, página do baralho como a de
  um pacote e mini chefão (🥇70 🥈50 🥉30, fora de ⛽, Provas, 💎 e 💯). Junto, a **cota extra**:
  a Sessão do dia traz só as novas do mapa; lojinha, Rádio, Porta-luvas e Coringas dividem uma
  cota do mesmo tamanho da meta de novas (hoje é metade; o Rádio não tem cota); palavras soltas
  deixam de entrar no estudo do dia e o 📢 Quadro avisa quando há 10 prontas fora de baralho.
  (3) Desvio vira 🛣️ **Passeio**: título até 40 letras ("Passeio N"), texto até 1.500 palavras,
  escolha como no Rádio (ordem por frequência no texto → o app já traduz → mais comum; ✏️ abre
  o esqueleto), vários baralhos por texto e 📋 Sobras do texto (nunca nos Achados). (4) Rádio
  usa o esqueleto do card para criar e editar as palavras.
- 💭 **📻 Rádio:** editar uma música (versos, tradução e cards) sem precisar apagar e criar de
  novo.

## Lojinha (Parada no posto)

Plano aprovado em 13/12. Regras: 30 palavras por frequência; tema grande em até 4 níveis, cada
nível uma prateleira acima do anterior; nenhuma palavra repete a rota ou outro pacote (teste);
nível "Expressões" (idiomáticas do tema) fica uma prateleira acima do vocabulário do tema.
Lotes de 2 a 4 pacotes por PR. Feitos: os 7 Básicos originais, Saúde 1 a 4, Esportes 2 a 4, Animais selvagens.

| Tema | 🧃 Básicos | 🥨 Do dia a dia | ☕ Especiais | 🎁 Premium |
|---|---|---|---|---|
| Saúde | feito | feito | feito | feito |
| Esportes | feito | feito | feito | feito |
| Música | feito | 💭 2 Instrumentos e estúdio | 💭 3 Expressões | |
| Família / Namoro | feitos | 💭 2 In-laws e fases da vida / 💭 2 Expressões | | |
| Países ("Who am I?") | ✅ 1 | ✅ 2 | ✅ 3 | ✅ 4 |
| Trabalho | | ✅ 1 Profissões e escritório | ✅ 2 Entrevista e carreira | ✅ 3 RH e contratos |
| Casa e reparos | | ✅ 1 Cômodos e objetos | ✅ 2 Ferramentas e consertos | |
| Escola | | 💭 1 Sala e material | 💭 2 Sistema escolar dos EUA | |
| Feriados | | ✅ 1 Natal, Ano Novo, Páscoa… | ✅ 2 Feriados dos EUA | |
| Mercado e compras · Aeroporto · Igreja e fé · Salão | | ✅ 1 cada | | |
| Negócios (com dinheiro e banco) · Tecnologia · Polícia e justiça · Inglês das ruas | | | ✅ 1 cada | ✅ 2 cada |
| Capitais ("Who am I?") | | | ✅ 1 | ✅ 2 |
| Chat e internet · Cinema e séries | | | ✅ 1 cada | |
| Política e notícias · Ciência | | | | ✅ 1 cada |
| Comida e Clima (só expressões) | | | 💭 1 | |

Países e Capitais usam o motor do jogo "Who am I?" (já pronto). Cozinha, Camping, Clima, Shopping, Dinheiro, Festas
e Emoções saíram como vocabulário: a rota já cobre 68% a 93% das palavras deles.

- ✅ Formatos novos na lojinha: pacotes de diálogos (6 cenas de um tema) e baralhos extras do
  "Who am I?". Preços a definir na escala atual.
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
- 💭 Se as ilustrações das cidades não ficarem boas, o Claude escreve os prompts e o Ronaldo testa
  gerar as imagens no Gemini.

## Projeto e publicação

- ✅ **Manual em inglês** quando o beta em inglês terminar, antes do espanhol, mantendo as duas
  versões.
- ✅ **Espanhol** depois de validar a V1: jornada, mapa e caixa de sons próprios (a estrutura já é
  multi-idioma).
- 💭 Domínio próprio (opcional): outra migração do mesmo tipo (salvar o progresso antes e cadastrar
  a nova origem no cliente OAuth, docs/06).
- 💭 Publicar o app no Google (sair do modo de teste) se mais pessoas forem sincronizar; hoje cada
  pessoa precisa estar em *Usuários de teste* (até 100).

## Limitações conhecidas

- **Desvios:** o app escolhe o sentido mais comum de cada palavra; em músicas e textos com gírias
  ou expressões ("drive me up the wall") ele erra. Dá para corrigir em Editar.
- **Dicionário offline (WordNet):** não traz tradução em português nem expressões idiomáticas; a
  tradução das palavras próprias é manual.
- **Palavras próprias** (Explorador e Desvios) não têm IPA, só áudio.
- **Lembretes:** sem servidor, o app não toca o celular sozinho nem sabe à noite se a sequência do
  dia já está garantida. Por isso os lembretes vão para a agenda do celular (Ajustes → ⏲️) e o da
  noite toca todo dia. Aviso só quando falta estudar exigiria push com servidor.
- **Voz masculina:** depende das vozes instaladas no aparelho; em alguns celulares não existe, e o
  app avisa em Ajustes.
