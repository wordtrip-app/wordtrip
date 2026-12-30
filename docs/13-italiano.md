# 13 · Curso de italiano (em construção)

Quarto idioma do WordTrip, ensinado **a partir do português**, no modelo do francês ([12-frances.md](12-frances.md)) e do
espanhol ([11-espanhol.md](11-espanhol.md)): mesmos cards, FSRS e chefões, com conteúdo próprio. Hoje existem a **base do
código, as 80 cidades completas (4.000 palavras, com as Aduanas da ponte de São Borja, do porto de Fremantle, de Chiasso e do
Coliseu, e o Chefão Final Dante e Virgílio), os 73 pacotes da lojinha, a Autoescola, o Painel do motorhome e o jogo Chi sono?**, só no modo desenvolvedor. Etapas novas só com ordem do dono do projeto.

## Regras aprovadas

- **Tamanho igual ao dos outros:** 80 cidades de 50 palavras; A1 12, A2 12, B1 26, B2 30.
- **Palavras pela frequência no italiano**, seja qual for a coincidência com os outros cursos.
- **Frases:** para a mesma palavra, no máximo metade repete a ideia da frase dos outros cursos. Todas são originais, nunca
  tradução literal.
- **Base sempre o português;** cada card guarda a palavra em inglês (`english`).
- **Roteiro:** nenhuma cidade repete os outros três. Brasil dos imigrantes (A1); Argentina, Chile e Austrália (A2); do Mar
  Vermelho à Suíça italiana (B1); Itália (B2), com cinco paradas em Roma no fim: Vaticano, Panteão, Piazza Navona,
  Fontana di Trevi e Coliseu. A viagem não volta a um país, com uma exceção: sai da Itália para San Marino e para o
  Vaticano, que contam como países, e retorna. A lista está em `src/content/it/journey.ts` (o teste confere a regra).
- **Aduanas e fim:** A1 na ponte de São Borja, depois de São Miguel das Missões; A2 no porto de Fremantle; B1 em Chiasso,
  depois de Lugano; B2 no Coliseu. 🏆 Chefão Final: **Dante e Virgílio**, que entregam a 🗝️ Chave de Roma.
- **Um sotaque só:** italiano padrão, com voz feminina ou masculina. A escolha de sotaque some só neste curso. Palavra da
  Suíça italiana entra no máximo como nota para reconhecer. O s simples entre vogais soa /z/ (casa).
- **💬 Explicação em todos os cards, curta:** uma ideia (`lead`) e no máximo **um** quadro de exemplos, só com o que engana
  quem fala português.
- **Gênero:** a tabela do card começa por **un, uno, una, un'** (o l' esconde o gênero) e traz o artigo definido e o plural.
  O artigo fica fora da lacuna. **del, al, dal, nel, sul** são cards próprios.
- **tu e Lei desde o A1.** Tempos: A1 presente e passato prossimo; A2 mais imperfetto, futuro e imperativo; B1 mais
  condizionale e congiuntivo; B2 todos, com o passato remoto só para reconhecer: ele nunca é a resposta e só aparece
  explicado na nota de uma palavra ou em provérbio.
- **Bíblia:** Riveduta de 1927 (domínio público), que chama Deus de **l'Eterno**. A tradução em português é nossa.
- **Dicionário:** Wikcionário em italiano (CC BY-SA, com crédito na tela).
- **Veículo:** triciclo-camper italiano. Ainda não feito.
- **Jogo:** o Who am I? se chama **Chi sono?**.

## No código

- Escolha do idioma, banco próprio (`wordtrip-it`) e recarga: iguais aos do espanhol ([11-espanhol.md](11-espanhol.md)).
- **Um sotaque:** `ONE_ACCENT` (`src/language.ts`) esconde a escolha no cadastro e em Ajustes, a segunda voz e a segunda
  pronúncia do card. Os dois espaços de voz (`US` e `UK`) guardam o mesmo italiano, para o resto do app não mudar.
- **Todas as telas estão abertas** (`App.tsx`). Só a prova de nivelamento é exclusiva do inglês (`OnlyIn`).

## Conteúdo (`src/content/it/`)

| Arquivo | O que tem |
|---|---|
| `journey.ts` | as 80 cidades; `SHIPPED` diz quantas de cada trecho já têm palavras |
| `stories.ts` | chefão e curiosidade (pt/it) de cada cidade, fiscais das Aduanas, Chefão Final |
| `phases/NN-*.ts` | as 50 palavras de cada cidade, com `italianSense('A1')`, `x(...)`, `why(...)` e `block(...)` de `helpers.ts`; as frases do dia a dia (`italianPhrase`) e as conversas do B1 e do B2 (`italianDialogue`) |
| `verbs.ts` | conjugador: regras dos regulares e, por verbo, só o que foge delas |
| `forms.ts`, `formRows.ts` | plural, feminino, artigos, formas antes do substantivo (bel, buon) e a tabela de formas do card |
| `elision.ts` | lo → l', dove → dov'; que começo de palavra cada artigo pede (il, lo, l') |
| `ipa.ts`, `ipaExceptions.ts` | IPA pela grafia e as palavras que fogem das regras: sílaba forte, e/o abertos, s/z (tabela gerada) |
| `englishIpa.ts` | IPA americano da palavra em inglês (tabela gerada) |
| `packs/<pacote>.ts` | os pacotes da lojinha, com `packWords(...)`, `passage(...)` e `why(...)` de `packs/helpers.ts` |
| `wildcards/<verbo>.ts` | as 🃏 Palavras-coringa, com `wild(...)` e `fromRoute(...)` de `wildcards/helpers.ts` |
| `whoami/<baralho>.ts` | os 13 baralhos do 🕵️ Chi sono?, com `cards(...)` e `card(...)` de `whoami/helpers.ts` |
| `anchorsA1.ts` | uma âncora sugerida para cada palavra do A1 |
| `commonWords.ts` | palavras básicas que o Passeio e a Rádio deixam de fora |
| `course.ts` | junta as partes do curso para o app carregar |

- **Ids:** `it:<palavra>:<classe>:<n>`, sem acentos (`it:citta:n:1`). Nunca mudam. Duas palavras que só diferem no acento
  dividem a base do id: se a classe for a mesma, a segunda leva `n: 2`.
- **Card:** definição simples em italiano (sem a resposta), tradução, 3 frases em pessoas ou formas diferentes, sinônimos e
  antônimo com a tradução, `gender` nos substantivos, `english` e a Explicação.
- **Frase do dia a dia** (`phrases` da cidade, id `it:phr:<frase>`): quando se usa, tradução, inglês, uma frase com a lacuna em
  uma palavra e as três opções erradas escritas à mão. São 5 em cada uma das três últimas cidades do A2, 10 em cada cidade do
  B1 e 15 em cada cidade do B2 (expressões e provérbios), como nos outros cursos. A resposta é sempre uma palavra do título.
- **Conversas:** no B1, em cada cidade, 3 mini-diálogos na lição (`dialogues`, id `it:dlg:<cena>`, que nunca muda) e 3 conversas de
  chefão (`bossTalks`, com pelo menos 8 falas suas). No B2, em cada
  cidade, 1 diálogo longo na lição e 2 conversas de argumentação com o chefão (3 no Coliseu), todos com pelo menos 10 falas
  suas. As palavras da cidade entram nas falas com uma das três frases do card, e a parte da fala antes da lacuna não pode conter a resposta.
- **Chefão do B1 e do B2:** 2 rounds, metade da nota cada, como nos outros cursos ([docs/03](03-jogo-e-progresso.md), "Chefão do
  B1 em diante"): 14 palavras escritas e depois uma das conversas da cidade. Por isso, cidade nova ou reescrita mantém 50
  palavras, 3 conversas no B1 e 2 no B2, **sem repetir palavras da cidade entre as conversas**. Em 18 cidades escritas antes
  dessa regra (17 do B1 e a Piazza Navona), de 1 a 3 palavras aparecem em duas conversas.
- **Tabela do verbo:** traz também o imperfeito do subjuntivo (`congiuntivoImperfetto`: che io parlassi), usado nas frases do B2.
- **Tempos das frases** (último valor do `x`): `p` presente, `pp` passato prossimo, `im` imperfetto, `f` futuro,
  `i` imperativo, `inf` infinito, `c` condizionale, `s` congiuntivo.
- **Artigo na frase:** ele não pode entregar a resposta. As opções erradas pedem o mesmo artigo (depois de `lo ____`, só
  palavras com s + consoante, z, gn, ps…). Com poucas palavras no curso, prefira uma frase sem artigo antes da lacuna.

### Como adicionar uma cidade

1. `phases/NN-<cidade>.ts` com 50 sentidos; importe em `course.ts`.
2. Some 1 ao trecho em `SHIPPED` (`journey.ts`) e escreva a história em `stories.ts`.
3. Verbo novo, mesmo só como sinônimo, entra em `verbs.ts`.
4. Rode `build-italian-ipa.mjs` (Wikcionário) e `build-english-ipa.mjs` (CMU). Fontes e comandos estão no topo dos scripts.
   O primeiro lista as palavras que o Wikcionário não tem, para conferir à mão. O que ele errar entra em `OVERRIDES`, no script.
   Uma grafia tem um IPA só: `legge` sai como a lei (ˈleddʒe) também na tabela do verbo leggere.
5. Palavra com quase o mesmo sentido de outra do curso (`edificio`, `palazzo`): declare em `synonyms`, para uma nunca ser sorteada
   como opção errada da outra.
6. Leia as opções erradas sorteadas: se uma também serve, ou se o número entrega a resposta (`due film`), escreva `wrong` no `x`.
   Conjunções, preposições e pronomes levam `wrong` sempre: sorteados, eles servem na frase com frequência.
7. Rode os testes (`it/italian.test.ts`).

### Lojinha

Mesmos 73 temas, ids de prateleira, preços, ícones e imagens dos outros cursos, com palavras, textos, ímãs e mini chefões
próprios (`it:pack:<slug>`, 30 cards). Todos prontos: 🧃 Básicos (12), 🥨 Do dia a dia (20), ☕ Especiais (26) e 🎁 Premium (15).
Os ditados temáticos e a 🎫 VIP estão em "Painel do motorhome"; os baralhos, em "Chi sono?".

- **Palavras:** nenhuma repete a rota, uma frase do dia a dia das cidades nem outro pacote (o teste confere).
- **Card:** uma frase só, nível A2, original, sem algarismos e sem passato remoto; definição simples sem a resposta.
- **💬 Explicação:** o `lead` e no máximo um quadro. Nas passagens da Bíblia, só o `lead`.
- **Verbo e expressão com verbo:** a lacuna leva a forma conjugada ou o particípio, nunca o auxiliar nem o pronome
  (*ha ____*, *si è ____*). Com essere ou avere como verbo principal, a resposta é a expressão inteira (*è in rosso*).
- **Expressão invariável** ou com pronome preso (*svignarsela*): as 3 opções erradas são escritas à mão, em `wrong`.
- **Bíblia:** trechos encurtados da Riveduta, com o crédito no texto do pacote. Duas lacunas por passagem; a primeira é a palavra
  nova. Ids `it:bible:…`: ali a palavra pode já existir na rota. Nenhuma referência se repete entre os 5 pacotes.
- **Substantivo novo** que não tem plural, só existe no plural ou não muda entra em `COLLECTIVE`, `PLURAL_ONLY` ou `INVARIABLE`
  (`forms.ts`); plural composto irregular (*vagoni letto*), em `PLURAL`.
- **Pacote novo:** arquivo em `packs/`, import em `packs/index.ts` e os dois scripts de IPA, como nas cidades.

## Autoescola

As sete trilhas estão prontas (v1.255), com as regras, telas e chefões do inglês ([04-trilhas-e-praticas.md](04-trilhas-e-praticas.md)) e
conteúdo próprio numa subpasta `it/` de cada trilha (`src/numbers/it/`…). O módulo da trilha escolhe pelo idioma com
`byLanguage`. Os ids dos desafios são os do inglês quando o assunto é o mesmo.

- **Habilitação:** 10 aulas (essere e avere no lugar do to be) e a prova da CNH, sem trancar o mapa.
- **Números:** os mesmos 11 baralhos. O foco é o número numa palavra só (*ventuno*, *ventotto*, *ventitré*), *mille* × *mila*, *un miliardo*
  × *un bilione* e *è l'una* × *sono le due*. Horas e preços aceitam qualquer forma certa (`numbers/ways.ts`). "Conversões" virou
  **Medidas 2: na feira e no bar** (*un etto*). O IPA do número composto é montado por pedaços, em `numbers/it/ipa.ts`.
- **Direções:** os mesmos 5 mapas e desenhos, com palavras, rotas e nomes de lugares em italiano. As instruções usam **Lei**.
- **Gramática:** 38 desafios próprios: 11 tempos (até *se facessi*, com os dois passados, com avere e com essere), 18 regrinhas, 5
  conectivos e 4 armadilhas, com palavras que mudam de região. io, tu, noi e voi ficam fora da frase e aparecem na dica ("com
  io"), menos no congiuntivo. O erro de forma num card aponta para o desafio do assunto (`italianTopicOfMistake`, em `study/errorKind.ts`).
- **IPA:** 39 sons e 35 pares mínimos (casa × cassa), nos mesmos 5 desafios. A consoante dupla é um som à parte, porque muda a palavra.
- **Ditado:** **🔗 Contrações** virou **Apóstrofos** (*l'amico*, *c'è*, *dov'è*). Médias têm 7 ou 8 palavras e longas, 9 ou mais.
- **Palavras-coringa:** fare, prendere, mettere, dare, stare, tenere, andare e passare: outros sentidos do verbo (`n: 2` em diante) e
  expressões (`it:fare-finta:expr:1`). O sentido 1 e as expressões dos pacotes entram por `fromRoute`, com 3 frases a mais. Nenhuma
  expressão nova repete uma frase do dia a dia das cidades. Só o verbo é conjugado, e o pronome de *mettersi a* fica fora da lacuna.
- **Palavra nova numa trilha:** rode `build-italian-ipa.mjs`, que lê também as aulas, direções, sons, cores e pares.
- **Manual do app:** os tópicos dessas trilhas têm texto próprio (`ITALIAN_TOPICS`, em `src/manual/italian.ts`).

## Resposta digitada (`src/study/italianAnswer.ts`)

| Digitou | Resposta | Vale |
|---|---|---|
| `citta`, `citta'` | città | Quase (só o acento) |
| `perchè` | perché | Quase |
| `e` · `la` | è · là | Erro (outra palavra) |
| `parlo` | parlò | Erro (outra forma do verbo) |
| `matina` | mattina | Quase (letra dupla esquecida) |
| `nono` · `casa` | nonno · cassa | Erro (outra palavra) |
| `la casa` | casa | Certo |
| `il casa` | casa | Erro de gênero, com a correção |
| `il studente`, `un amica` | studente, amica | Quase (gênero certo, forma errada) |

- **Letra dupla:** só a esquecida vale Quase; dobrar uma letra simples (`mattinna`) é erro. As palavras que mudam de sentido
  sem a dupla estão em `ONE_LETTER_WORDS`: ao criar uma cidade, acrescente os pares novos.
- `lo` no lugar de `l'` (ou o contrário) vale Quase; `l` vale por `l'`; apóstrofo reto ou curvo é a mesma coisa.

## Voz e dicionário

- Voz `it-IT` nos dois espaços. Ajustes mostra só uma escolha: feminina ou masculina.
- O link do Wiktionary abre a página online. O dicionário do app está abaixo.

### Dicionário offline

- **Conteúdo:** 28 mil palavras em uso (das 120 mil mais comuns da lista `wordfreq`, sem nomes próprios), 53 mil
  sentidos (até 6 por palavra) e 39 mil formas. Download de 2,3 MB, uma vez só.
- **Antes de baixar:** a busca já conhece as palavras do curso (`ItalianDictionary`, em `src/dictionary/italian.ts`).
- **Busca:** acha pela forma (`parliamo` → parlare), com a palavra curta grudada (`l'amico`), com o pronome no fim
  (`vederti` → vedere, `guardandolo` → guardare) e sem acento (`citta`).
- **Cada sentido:** definição em italiano, com uso e lugar na frente: "(familiare)", "(⚠️ volgare)". Sentidos antigos vão
  para o fim. Umas 9 mil palavras têm tradução em português, a maior parte do Wikcionário em português; ela aparece só em
  palavra de fora do curso.
- **Gênero:** os dados trazem a lista dos substantivos femininos, usada no Diário. Com dois gêneros, vale o do sentido
  mais comum (*la radio*).
- **Limite:** o Wikcionário italiano é menor que o francês. Faltam algumas formas e palavras; no Passeio, elas não aparecem.
- **Dados:** `scripts/data/italian-dictionary.json.gz`, aberto em `public/data/it/` no `predev`/`prebuild`. Para
  atualizar, rode `scripts/build-italian-dictionary.mjs` (fontes e comando no topo).

## Painel do motorhome

As telas são as mesmas dos outros cursos; o que muda no italiano:

- **Texto e formas:** a palavra curta sai da seguinte (`l'`, `dell'`, `c'`). Achar a palavra numa frase usa a conjugação, o
  plural e o feminino do app (`italianFormScore`).
- **📓 Diário e 🧤 Porta-luvas:** a IPA é calculada pelo app. O substantivo pede o gênero, **un** ou **una**: o app sugere pelo
  curso, pelo dicionário ou pela terminação (`italianGender`). O verbo mostra a conjugação do app.
- **🛣️ Passeio:** tira as palavras básicas (`src/content/it/commonWords.ts`) e escolhe a base (`pickItalianLemma`): palavra do
  curso fica como está, plural e feminino viram a forma do card (nuova → nuovo) e o verbo vai para o infinitivo.
  Passeio e Rádio pedem o dicionário offline baixado.
- **📻 Rádio:** 14 estações próprias: Pop e Sanremo, Rock, Cantautori, Clássicos dos anos 50 e 60, Ópera, Canção napolitana, Rap e
  trap, Indie, Eletrônica e Italo disco, Pizzica e tarantella, Jazz e Blues, Gospel, Trilhas sonoras e Outros.
- **🔧 Oficina:** 600 âncoras sugeridas, uma por palavra do A1 (`src/content/it/anchorsA1.ts`). Onde a palavra é quase igual à
  nossa, a âncora prende o que **muda**: a letra dupla, o gênero ou o sentido (*burro* é manteiga).
- **🩺 Reforço sob medida:** a forma pedida diz o assunto da Gramática (`topicOfMistake`): "mangiato" → passado com avere,
  "nuova" → adjetivos, "case" → plural. "Suas frases" traz as do card, sem variações.
- **🚌 Caravana e duelo:** convites falam de italiano e Roma. Link de duelo de outro idioma diz qual é o idioma e avisa para trocar.
- **🏪 Lojinha:** 3 ditados temáticos com 20 frases próprias (aeroporto, restaurante, hotel), em `src/dictation/it/`, e a
  🎫 VIP completa.

## 🕵️ Chi sono? (`src/content/it/whoami/`)

Regras, medalhas, placar e telas são as do Who am I? ([04-trilhas-e-praticas.md](04-trilhas-e-praticas.md)); o conteúdo é
próprio: 13 baralhos de 30 cartas com 10 pistas, da mais difícil à mais fácil.

- **No mapa:** Comida (metade é da mesa italiana, da lasanha ao arancino), Objetos de casa, Profissões, Filmes e séries (metade é do
  cinema e da TV da Itália; os outros, com o título em italiano: *Lo squalo* é Tubarão), Negócios e finanças e
  **Lugares da Itália** (com San Marino e Bellinzona), no lugar dos EUA.
- **Na lojinha:** Países 1 a 4, Capitais 1 e 2 e Literatura 2 (metade nasceu em italiano, metade muda de título), com a
  tradução de cada pista e a bandeira nos países e capitais. Ids e prateleiras são os do inglês.
- **Resposta:** vale com ou sem artigo e acento, o feminino das profissões e o outro nome da mesma coisa (frigo, frigorifero).
- **IPA:** pela grafia; as respostas em que ela não mostra a sílaba forte, o e/o aberto ou o som estrangeiro estão em `ipa.ts`,
  escritas à mão.
- **Teste** (`chi-sono.test.ts`): 30 cartas, 10 pistas diferentes, nenhuma pista entrega a resposta e nenhuma resposta
  serve para outra carta do baralho.

## Fontes

- **FrequencyWords** e **wordfreq** (CC BY-SA 4.0), para a ordem de frequência, e **Morph-it!**, para conferir formas: só consulta, nada copiado.
- **Wikcionário em italiano e em português** (CC BY-SA 4.0), pelo extrato do kaikki.org: dicionário offline.
- **Wikcionário em inglês**, pelo extrato do kaikki.org (CC BY-SA): confere a pronúncia.
- **CMU Pronouncing Dictionary:** IPA da palavra em inglês.
- **PhonItalia não serve:** só permite pesquisa não comercial.

## O que falta

Imagens das cidades, dos chefões e do álbum, cenário de dia e de noite, mapa · revisão por um falante nativo.
