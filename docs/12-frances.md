# 12 · Curso de francês (em construção)

Terceiro idioma do WordTrip, ensinado **a partir do português**, no modelo do espanhol
([11-espanhol.md](11-espanhol.md)): mesmos cards, FSRS e chefões, com conteúdo próprio. Hoje existem a **base do
código, as 80 cidades completas (4.000 palavras, com as quatro Aduanas e o Chefão Final), os 73 pacotes da
lojinha e a Autoescola**, só no modo desenvolvedor. O resto mostra
"🚧 Em preparo". Cidades, pacotes e etapas novas só com ordem do dono do projeto.

## Regras aprovadas

- **Tamanho igual ao dos outros:** 80 cidades de 50 palavras; A1 12, A2 12, B1 26, B2 30.
- **Palavras pela frequência no francês**, seja qual for a coincidência com os outros cursos.
- **Frases:** para a mesma palavra, no máximo metade repete a ideia da frase do inglês ou do espanhol.
  Todas são originais, nunca tradução literal.
- **Base sempre o português;** cada card guarda a palavra em inglês (`english`).
- **Roteiro:** nenhuma cidade repete o inglês ou o espanhol, e a viagem não volta a um lugar já visitado. Brasil, de sul a
  norte (A1); Guiana Francesa, Antilhas e Haiti (A2); Canadá, África e Oceano Índico (B1); Mônaco, Suíça, Luxemburgo,
  Bélgica e França (B2), até a Torre Eiffel. A lista está em `src/content/fr/journey.ts` (o teste confere a regra).
- **Aduanas e fim:** A1 na ponte do Oiapoque, depois de Macapá; A2 no porto de Cap-Haïtien; B1 no porto de Túnis; B2 na
  Torre Eiffel. 🏆 Chefão Final: **D'Artagnan e os Três Mosqueteiros**.
- **Sotaques:** França como base e Quebec como segundo.
- **Bíblia:** Néo-Crampon Libre (`francl`, no corpus `BibleNLP/ebible`, CC BY-SA 4.0, com crédito). Não usar a `frasbl`:
  tem erros de tradução.
- **Dicionário:** Wikcionário em francês (CC BY-SA, com crédito na tela). Ainda não feito.
- **Veículo:** micro-ônibus off-road amarelo. Ainda não feito.
- **Jogo:** o Who am I? se chama **Qui suis-je ?**. Ainda não feito.

## No código

- Escolha do idioma, banco próprio (`wordtrip-fr`) e recarga: iguais aos do espanhol ([11-espanhol.md](11-espanhol.md)).
- **Três idiomas:** o que muda por curso usa `byLanguage({ en, es, fr })` (`src/language.ts`), que obriga a dizer o que cada
  idioma faz. `isSpanish` e `isFrench` ficam só para o que é mesmo de um curso.
- **Formas:** `src/study/courseForms.ts` junta conjugação, plural e gênero do espanhol e do francês com a mesma interface.
- **Página sem conteúdo em francês** fica em `OnlyIn` (`App.tsx`, lista `WITH_PANEL`), que mostra "🚧 Em preparo". A
  lojinha e o Bagageiro usam `WITH_SHOP`, e a Autoescola, `WITH_SCHOOL`; as duas já incluem o francês. Ao criar o conteúdo, inclua o francês nela e tire o tópico de `NOT_YET`, em `src/manual/french.ts`.
- **Conteúdo só do idioma em uso:** ver "Build e PWA" em [07-arquitetura-testes-deploy.md](07-arquitetura-testes-deploy.md).

## Conteúdo (`src/content/fr/`)

| Arquivo | O que tem |
|---|---|
| `journey.ts` | as 80 cidades; `SHIPPED` diz quantas de cada trecho já têm palavras |
| `stories.ts` | chefão e curiosidade (pt/fr) de cada cidade, fiscais das Aduanas, Chefão Final |
| `phases/NN-*.ts` | as 50 palavras de cada cidade, com `frenchSense('A1')` e `x(...)` de `helpers.ts`, as frases do dia a dia (`frenchPhrase`) e as conversas do B1 e do B2 (`frenchDialogue`) |
| `packs/<pacote>.ts` | os pacotes da lojinha, com `packWords(...)`, `passage(...)` e `why(...)` de `packs/helpers.ts` |
| `wildcards/<verbo>.ts` | os 8 desafios das Palavras-coringa, com `wild(...)` e `fromRoute(...)` de `wildcards/helpers.ts` |
| `verbs.ts` | conjugador: regras dos regulares e, por verbo, só o que foge delas |
| `forms.ts`, `formRows.ts` | plural, feminino, forma antes de vogal (nouvel) e a tabela de formas do card |
| `elision.ts` | je → j', le → l'; h aspirado (le héros) |
| `ipa.ts`, `ipaExceptions.ts` | IPA pela grafia, na França e no Quebec, e as palavras que fogem das regras (tabela gerada) |
| `englishIpa.ts` | IPA americano da palavra em inglês (tabela gerada) |
| `course.ts` | junta as partes do curso para o app carregar |

- **Ids:** `fr:<palavra>:<classe>:<n>`, sem acentos e com œ → oe (`fr:soeur:n:1`). Nunca mudam. Duas palavras que só
  diferem no acento (ou, où) dividem a base do id: se a classe for a mesma, a segunda leva `n: 2`.
- **Card:** definição simples em francês (sem a resposta), tradução, 3 frases em pessoas ou formas diferentes, sinônimos e
  antônimo com a tradução, `gender` nos substantivos (**un** ou **une**), `english` e a `explanation`.
- **Frases do dia a dia** (`phrases`, 5 em cada uma das três últimas cidades do A2, 22 a 24, 10 em cada cidade do B1 e 15 expressões em cada cidade do B2, como nos outros cursos): `frenchPhrase('A2')`,
  id `fr:phr:<frase>`, uma frase com lacuna e 3 opções erradas escritas à mão. A resposta é sempre uma palavra da frase.
- **Conversas** (como nos outros cursos): em cada cidade do B1, 3 mini-diálogos na lição (`dialogues`, com `frenchDialogue`, id
  próprio que nunca muda) e 3 conversas de chefão (`bossTalks`, sorteadas na prova, com pelo menos 8 falas suas). Em cada cidade
  do B2, 1 diálogo longo e 2 conversas de argumentação (3 na Torre Eiffel), com pelo menos 10 falas suas. Cerca de metade
  das suas falas repete, com lacuna, uma frase de exemplo da cidade, e assim vale a revisão daquela palavra; as outras são frases
  inteiras, com 3 opções erradas escritas à mão.
- **💬 Explicação** (`explanation`, obrigatória, no lugar da `note`; só no francês): retrátil próprio logo abaixo do Significado
  (`ExplanationFold.tsx`), fora de "Mais sobre a palavra". Começa aberto e lembra a escolha no aparelho. Formato:
  - `lead`: uma ou duas frases com o essencial, para quem parte do zero;
  - `blocks`: 1 ou 2 (no máximo 3) `block(título, texto curto, exemplos)`, **um por ideia**;
  - cada exemplo é `['je **parle**', 'eu falo']`, e a tela põe 🔊, 🐢 e o IPA. O terceiro valor, opcional, é um IPA escrito à
    mão, quando a ligação entre as palavras foge da regra;
  - `**negrito**` destaca palavra ou letra; letra solta leva também aspas (**"ch"**).
- **Tempos das frases** (último valor do `x`): `p` présent, `pc` passé composé, `im` imparfait, `f` futur, `i` impératif,
  `inf` infinitif, `c` conditionnel, `s` subjonctif.
- **Pontuação francesa:** espaço antes de `?`, `!`, `:` e `;`, e aspas « ».
- **Elisão na lacuna:** a frase não pode entregar a resposta. Se a palavra antes da lacuna muda diante de vogal (l', j',
  cet), as opções erradas precisam começar do mesmo jeito.

### Como adicionar uma cidade

1. `phases/NN-<cidade>.ts` com 50 sentidos, cada um com a sua `explanation`; importe em `course.ts`.
2. Some 1 ao trecho em `SHIPPED` (`journey.ts`) e escreva a história em `stories.ts`.
3. Verbo novo, mesmo só como sinônimo, entra em `verbs.ts`.
4. Rode `build-french-ipa.mjs` (Lexique 3.83) e `build-english-ipa.mjs` (CMU). Fontes e comandos estão no topo dos scripts.
   Confira o IPA dos exemplos da Explicação com palavras de grafia igual e som diferente (fils, bus, content): a correção
   vai em `OVERRIDES`. `sens` tem regra própria em `ipa.ts` (le sens /sɑ̃s/, je sens /sɑ̃/).
   Número em algarismos e sigla (B1, Louis XIV) pedem o IPA escrito à mão, no terceiro valor do exemplo.
5. Rode os testes (`fr/french.test.ts`).

### Lojinha

Mesmos 73 temas, ids de prateleira, preços, ícones e imagens do inglês e do espanhol, com palavras, textos, ímãs e mini
chefões próprios (`fr:pack:<slug>`, 30 cards). Todos prontos: 🧃 Básicos (12), 🥨 Do dia a dia (20), ☕ Especiais (26) e
🎁 Premium (15). Ditados temáticos, 🎫 VIP e baralhos chegam com o Painel e o jogo.

- **Palavras:** pela frequência dentro do tema; nenhuma repete a rota, uma frase do dia a dia das cidades nem outro pacote
  (o teste confere).
- **Card:** uma frase só, nível A2, original; definição simples sem a resposta; inglês que um nativo diria; nota de país
  quando a palavra muda (Quebec, Bélgica, Suíça, África).
- **💬 Explicação** curta: o `lead` e no máximo um bloco. Nas passagens da Bíblia, só o `lead`.
- **Verbo:** a lacuna leva só a forma conjugada ou o particípio, nunca o auxiliar nem o pronome (*il s'est ____*).
- **Expressão:** a resposta é a expressão inteira, no infinitivo depois de *aller*, *falloir* etc. As invariáveis
  (*à feu doux*) têm as 3 opções erradas escritas à mão.
- **Bíblia:** texto da Néo-Crampon Libre (CC BY-SA 4.0), com o crédito no texto do pacote, trechos encurtados e **le
  Seigneur** no lugar de "Yahweh" (aprovado). Duas lacunas por passagem; uma é a palavra nova. A tradução em português é nossa.
- **Pacote novo:** arquivo em `packs/`, import em `packs/index.ts`, e depois os dois scripts de IPA, como nas cidades.

## Autoescola

As sete trilhas estão prontas (v1.240). Regras, telas e chefões são os do inglês ([04-trilhas-e-praticas.md](04-trilhas-e-praticas.md)),
no modelo do espanhol; o conteúdo é próprio e fica numa subpasta `fr/` de cada trilha (`src/numbers/fr/`…). O módulo da
trilha escolhe pelo idioma com `byLanguage` e exporta com os mesmos nomes. Os ids dos desafios são os do inglês quando o
assunto é o mesmo: o banco é outro, então o progresso não se mistura.

- **Habilitação:** 10 aulas (alfabeto com é, è, ê e ç; être e avoir no lugar do to be) e a prova da CNH, sem trancar o mapa.
- **Números:** os mesmos 11 baralhos. O foco é de 70 a 99, *un milliard* × *un billion* e o s de *deux cents*. O preço segue
  o sotaque (euro ou dólar do Quebec), e horas e preços aceitam qualquer forma certa (`numbers/ways.ts`). "Conversões"
  virou **Medidas 2: na feira e no bar** (*une livre*, *un demi*, números de sapato, pés do Quebec). O IPA dos números muda
  com a palavra seguinte (*six*, *six mois*, *six ans*): regras em `numbers/fr/ipa.ts`.
- **Direções:** os mesmos 5 mapas e desenhos, com palavras, rotas e nomes de lugares em francês.
- **Gramática:** 37 desafios próprios: 11 tempos (a negativa e os dois passados, com avoir e com être, entram), 17
  regrinhas, 5 conectivos e 4 armadilhas, com 🍁 França × Quebec. O erro de forma num card aponta para o desafio do assunto
  (`frenchTopicOfMistake`, em `study/errorKind.ts`).
- **IPA:** 36 sons e 43 pares mínimos (poisson × poison), nos mesmos 5 desafios do camping.
- **Ditado:** mantém **🔗 Contrações** (*j'ai*, *l'hôtel*, *qu'il*). Médias têm 7 ou 8 palavras e longas, 9 ou mais. Acento ou ç
  esquecido vale "quase", menos quando muda a palavra; `oe` vale por `œ`.
- **Palavras-coringa:** faire, avoir, prendre, mettre, passer, donner, tenir e tomber: outros sentidos do verbo (`n: 2` em
  diante) e expressões (`fr:avoir-envie-de:expr:1`). O sentido 1 e as expressões dos pacotes entram por `fromRoute`, com 3 frases a
  mais. Em expressão só o verbo é conjugado, e o pronome dos verbos com *se* fica fora da lacuna (`verbAndRest`, em
  `forms.ts`). Cada card tem a sua 💬 Explicação.
- **Manual do app:** os tópicos dessas trilhas têm texto próprio em `src/manual/french.ts`.

## Resposta digitada (`src/study/frenchAnswer.ts`)

- **Quase:** acento, ç, hífen ou apóstrofo errado (`tres`, `ca`, `grand mère`), e `je` no lugar de `j'` (ou o contrário).
- **Erro:** quando a grafia vira outra palavra (`ou`/`où`, `sur`/`sûr`) ou outra forma do verbo (`parle`/`parlé`). Pessoa,
  tempo, gênero ou número trocado é erro de forma, como no espanhol.
- `coeur` e `cœur` são a mesma resposta; `j` vale por `j'`.
- **Artigo junto:** `la maison` vale por `maison`; `le maison` é erro de gênero, e a correção mostra o certo.

## Voz e dicionário

- Slot `US` = França (`fr-FR`) e slot `UK` = Quebec (`fr-CA`). Sem voz do Quebec no aparelho, vale a regra comum do áudio.
- O dicionário só conhece as palavras do curso, achadas por qualquer forma (`habitent` → habiter) e com a palavra curta
  grudada (`j'habite`). O link do Wiktionary abre a página online.

## Fontes

- **Lexique 3.83** (lexique.org, CC BY-SA 4.0): confere a pronúncia e dá a frequência. Nunca copie frases de lá.
- **CMU Pronouncing Dictionary:** IPA da palavra em inglês.

## O que falta

ditados temáticos e VIP · Painel do motorhome (Diário, Porta-luvas, Oficina, Rádio, Caravana) ·
Qui suis-je ? · dicionário offline · texto do ℹ️ Sobre · imagens, mapa, personagens e veículo.
