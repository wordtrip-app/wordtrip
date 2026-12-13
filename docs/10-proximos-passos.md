# Próximos passos e ideias pendentes

O que ainda **não** está no app. Quando um item for feito, ele sai daqui (e ganha a linha no
`CHANGELOG.md`). Nada daqui começa sem ordem explícita do Ronaldo, mesmo os aprovados.

Legenda: ✅ **aprovado**, aguarda a ordem · 💭 **ideia**, ainda não decidida · ⏸️ **em espera**
(depende de algo antes).

## Rota principal (mapa)

- ✅ **Jogo "Who am I?"** (estilo Perfil, no B2): cartas "I am a place / an object / a job" com até
  10 dicas em inglês, da mais difícil para a mais fácil; menos dicas = mais km e ⛽. Baralhos:
  Lugares dos EUA, Profissões, Comida, Objetos de casa, Filmes e séries, Negócios e finanças. O
  1º baralho é presente ao passar na Aduana do B1 (antes disso, cadeado no Início).
- ✅ **Palavras-coringa** (*get*, *take*, *make*, *have*, *go*…): trilha própria na Autoescola (não
  mexe no mapa, que está fechado), um desafio por verbo com os outros sentidos e phrasal verbs, cards
  na revisão. Hoje cada uma tem só o 1º sentido (`:v:1`).
- 💭 Recompensas grátis por constância: ⛽ e estepe grátis em marcos de sequência (7, 30, 100 dias);
  marco de km (ex.: 10.000) = carta rara do "Who am I?" com um lugar da cidade de partida.

## Trilhas da Autoescola

- ✅ **📻 Rádio:** o aluno cola a letra de uma música e o app separa as palavras para treinar
  (ditado e lacunas). A letra fica só no aparelho; o app não traz letras prontas (direito
  autoral). Hoje a peça abre no chefão de Foz com a tela "em construção". O Ronaldo considera
  importante, não firula.

## Lojinha (Parada no posto)

Plano aprovado em 13/12. Regras: 30 palavras por frequência; tema grande em até 4 níveis, cada
nível uma prateleira acima do anterior; nenhuma palavra repete a rota ou outro pacote (teste);
nível "Expressões" (idiomáticas do tema) fica uma prateleira acima do vocabulário do tema.
Lotes de 2 a 4 pacotes por PR. Feitos: os 7 Básicos originais, Saúde 1, Animais selvagens.

| Tema | 🧃 Básicos | 🥨 Do dia a dia | ☕ Especiais | 🎁 Premium |
|---|---|---|---|---|
| Saúde | feito | ✅ 2 Consulta e farmácia | ✅ 3 Hospital e emergência | 💭 4 Anatomia |
| Esportes | feito | 💭 2 Academia e treino | 💭 3 Olimpíadas | 💭 4 Expressões |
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

Países e Capitais esperam o jogo "Who am I?". Cozinha, Camping, Clima, Shopping, Dinheiro, Festas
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
