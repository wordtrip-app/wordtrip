# 12 · Curso de francês (em construção)

Terceiro idioma do WordTrip, ensinado **a partir do português**, no modelo do espanhol
([11-espanhol.md](11-espanhol.md)): mesmos cards, FSRS e chefões, com conteúdo próprio. Hoje existem a **base do
código, as 80 cidades completas (4.000 palavras, com as quatro Aduanas e o Chefão Final), os 73 pacotes da
lojinha, a Autoescola, o Painel do motorhome, o jogo Qui suis-je ? e o dicionário offline**, só no modo desenvolvedor. Cidades, pacotes e etapas novas só com ordem do dono do projeto.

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
- **Dicionário:** Wikcionário em francês (CC BY-SA, com crédito na tela). Ver "Dicionário offline", abaixo.
- **Veículo:** micro-ônibus off-road amarelo. Ainda não feito.
- **Jogo:** o Who am I? se chama **Qui suis-je ?**.

## No código

- Escolha do idioma, banco próprio (`wordtrip-fr`) e recarga: iguais aos do espanhol ([11-espanhol.md](11-espanhol.md)).
- **Três idiomas:** o que muda por curso usa `byLanguage({ en, es, fr })` (`src/language.ts`), que obriga a dizer o que cada
  idioma faz. `isSpanish` e `isFrench` ficam só para o que é mesmo de um curso.
- **Formas:** `src/study/courseForms.ts` junta conjugação, plural e gênero do espanhol e do francês com a mesma interface.
- **Telas:** todas abertas em francês, menos a prova de nivelamento (só do inglês, `OnlyIn` em `App.tsx`) e o mapa ilustrado
  (`HAS_MAP`).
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
| `anchorsA1.ts`, `commonWords.ts` | âncoras da Oficina; palavras que Passeio e Rádio não sugerem |
| `whoami/` | os 13 baralhos do Qui suis-je ? |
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
  próprio que nunca muda) e 3 conversas de chefão (`bossTalks`, com pelo menos 8 falas suas). Em cada cidade
  do B2, 1 diálogo longo e 2 conversas de argumentação (3 na Torre Eiffel), com pelo menos 10 falas suas. Cerca de metade
  das suas falas repete, com lacuna, uma frase de exemplo da cidade, e assim vale a revisão daquela palavra; as outras são frases
  inteiras, com 3 opções erradas escritas à mão.
- **Chefão do B1 e do B2:** 2 rounds, metade da nota cada, como nos outros cursos ([03-jogo-e-progresso.md](03-jogo-e-progresso.md),
  "Chefão do B1 em diante"): 14 palavras escritas e depois uma das conversas de chefão da cidade. Por isso, cidade nova ou
  reescrita mantém 50 palavras, 3 conversas no B1 e 2 no B2, **sem repetir palavras da cidade entre as conversas do chefão**.
  Em 13 das 56 cidades prontas (11 do B1, Valensole e Chambord), de 1 a 3 palavras ou frases aparecem em mais de uma conversa.
- **💬 Explicação** (`explanation`, obrigatória, no lugar da `note`): retrátil próprio logo abaixo do Significado
  (`ExplanationFold.tsx`), fora de "Mais sobre a palavra". Começa fechado e lembra a escolha no aparelho (o próximo card vem como o último ficou). Formato:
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
- O link do Wiktionary abre a página online. O dicionário do app está abaixo.

### Dicionário offline

- **Conteúdo:** 43 mil palavras em uso (das 120 mil mais comuns da lista `wordfreq`, sem nomes próprios), 110 mil
  sentidos (até 6 por palavra) e 48 mil formas. Download de 5 MB, uma vez só.
- **Antes de baixar:** a busca já conhece as palavras do curso (`FrenchDictionary`, em `src/dictionary/french.ts`).
- **Busca:** acha pela forma (`habitent` → habiter), com a palavra curta grudada (`j'habite`), com o pronome depois
  (`donne-moi` → donner) e sem acento (`ecureuil`).
- **Cada sentido:** definição em francês, com uso e lugar na frente: "(familier; Québec)", "(⚠️ vulgaire)". Sentidos
  antigos vão para o fim; 44% têm exemplo. Umas 13 mil palavras têm tradução em português, muitas no português de Portugal
  (duche); ela aparece só em palavra de fora do curso.
- **Gênero:** os dados trazem a lista dos substantivos femininos, usada no Diário.
- **Dados:** `scripts/data/french-dictionary.json.gz`, aberto em `public/data/fr/` no `predev`/`prebuild`. Para
  atualizar, rode `scripts/build-french-dictionary.mjs` (fontes e comando no topo).

## Painel do motorhome

As telas são as mesmas dos outros cursos; o que muda no francês:

- **Texto e formas:** a palavra curta sai da seguinte (`j'`, `l'`, `qu'`), e *aujourd'hui* fica inteira (`wordPattern`).
  Achar a palavra numa frase usa a conjugação, o plural e o feminino do app (`frenchFormScore`): "fait peur" é a lacuna
  de *faire peur*.
- **📓 Diário e 🧤 Porta-luvas:** a IPA é calculada pelo app nos dois sotaques. O substantivo pede o gênero, **un** ou
  **une** (*l'* esconderia): o app sugere pelo curso, pelo dicionário ou pela terminação (`frenchGender`). O verbo mostra a
  conjugação do app. Baralho compartilhado leva o idioma; de outro idioma, é recusado.
- **🛣️ Passeio:** tira as palavras básicas (`src/content/fr/commonWords.ts`) e escolhe a base (`pickFrenchLemma`): palavra
  do curso fica como está, plural e feminino viram a forma do card (belle → beau) e o verbo vai para o infinitivo.
  Passeio e Rádio pedem o dicionário offline baixado.
- **📻 Rádio:** 14 estações próprias: Pop, Rock, Chanson française, Rap e R&B, Eletrônica, Zouk, kompa e biguine, Raï e
  música do Magrebe, Música da África e do Índico, Folk do Quebec e da Acádia, Reggae, Jazz manouche e Blues, Gospel,
  Trilhas sonoras e Outros.
- **🔧 Oficina:** 600 âncoras sugeridas, uma por palavra do A1 (`src/content/fr/anchorsA1.ts`). A maioria prende o **som**,
  escrito como um brasileiro ouviria (ö e y pedem o bico do U); as outras, o falso cognato (*entendre* é ouvir) e o ^ que
  guarda o lugar do S (*fête*, festa). A frase própria aceita qualquer forma da palavra.
- **🩺 Reforço sob medida:** a forma pedida diz o assunto da Gramática (`topicOfMistake`): "mangé" → passado com avoir,
  "petite" → adjetivos, "petits" → plural. "Suas frases" traz as do card, sem variações.
- **🚌 Caravana e duelo:** convites falam de francês e Paris. No duelo, as opções erradas vêm na mesma forma e gênero da
  certa. Link de duelo de outro idioma diz qual é o idioma e avisa para trocar.
- **🏪 Lojinha:** 3 ditados temáticos com 20 frases próprias (aeroporto, restaurante, hotel), em `src/dictation/fr/`, e a
  🎫 VIP completa.

## 🕵️ Qui suis-je ? (`src/content/fr/whoami/`)

Regras, medalhas, placar e telas são as do Who am I? ([04-trilhas-e-praticas.md](04-trilhas-e-praticas.md)); o conteúdo é
próprio: 13 baralhos de 30 cartas com 10 pistas, da mais difícil à mais fácil.

- **No mapa:** Comida (metade é da mesa francófona, da fondue à poutine), Objetos de casa, Profissões, Filmes e séries (com o
  título em francês: *Les Dents de la mer* é Tubarão), Negócios e finanças e **Lugares do mundo francófono**, no lugar dos EUA.
- **Na lojinha:** Países 1 a 4, Capitais 1 e 2 e Literatura 2 (metade nasceu em francês, metade muda de título), com a
  tradução de cada pista e a bandeira nos países e capitais. Ids e prateleiras são os do inglês.
- **Resposta:** vale com ou sem artigo e acento, `oe` por `œ`, o feminino das profissões e o outro nome da mesma coisa
  (frigo, réfrigérateur), incluindo o do Quebec.
- **IPA:** pela grafia; os nomes estrangeiros que fogem da regra estão em `ipa.ts`, conferidos à mão.
- **Teste** (`qui-suis-je.test.ts`): 30 cartas, 10 pistas diferentes, nenhuma pista entrega a resposta e nenhuma resposta
  serve para outra carta do baralho.

## Fontes

- **Lexique 3.83** (lexique.org, CC BY-SA 4.0): confere a pronúncia e dá a frequência. Nunca copie frases de lá.
- **Wiktionnaire** (CC BY-SA 4.0, via kaikki.org): dicionário offline. **wordfreq:** quais palavras estão em uso.
- **CMU Pronouncing Dictionary:** IPA da palavra em inglês.

## O que falta

imagens das cidades, dos chefões e do álbum, cenário de dia e de noite, mapa · revisão por um falante nativo.
