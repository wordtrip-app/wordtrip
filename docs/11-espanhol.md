# 11 · Curso de espanhol (em construção)

Segundo idioma do WordTrip, ensinado **a partir do português**. Mesmo prédio, outra decoração: mesmos
cards, FSRS, chefões, Autoescola e Painel, com conteúdo próprio. Hoje existem a **base do código, as
80 cidades (os trechos A1, A2, B1 e B2 inteiros, 4.000 palavras, com as frases e os diálogos do B1 e
do B2), as quatro Aduanas, o Chefão Final, a lojinha (73 pacotes e 3 ditados), a Autoescola, o Painel do
motorhome, o jogo ¿Quién soy? e o mapa ilustrado inteiros**, só no modo desenvolvedor. O resto (as imagens das cidades e dos chefões) só com ordem do dono do projeto.

**Fim da viagem:** depois de Toledo (80) vem a Aduana do B2, com a Dona Leocádia, e ela abre o 🏆 Chefão
Final, com Dom Quixote e Sancho Pança. Os textos dos upgrades do motorhome são próprios de cada curso
(`MOTORHOME_UPGRADES`, em `src/game/boss.ts`). A imagem de compartilhar o trecho usa o mapa em que o trecho
termina (`SHARE_MAPS`). O 📸 álbum da viagem fica escondido (Roteiro, vitória do chefão e Chefão
Final): as fotos são dos lugares da viagem do inglês; o do espanhol chega com as imagens dele.

## Regras aprovadas

- **Tamanho igual ao do inglês:** 80 cidades de 50 palavras; A1 12, A2 12, B1 26, B2 30.
- **Palavras: a regra de ouro é a frequência no espanhol** (rota e pacotes), seja qual for a
  coincidência com o curso de inglês.
- **Frases 50/50:** para a mesma palavra, no máximo metade das frases repete a ideia da frase do
  curso de inglês. O resto muda pessoa, cena e assunto. Todas são originais.
- **Progresso separado:** um banco por idioma, como dois perfis. O idioma é escolhido no começo; o
  outro fica em Ajustes e abre o próprio cadastro.
- **Cidades e chefões todos novos.** Capas, lojinha, Who am I?, Bíblia, Países e Capitais mantêm
  imagens e chefões, com texto próprio (nunca tradução literal do inglês).
- **Roteiro:** país por país, sem voltar a um já visitado (única exceção: o desvio a Andorra, que só
  tem saída por terra para a Espanha e a França); Aduana sempre na fronteira entre dois
  países. A lista das 80 cidades está em `src/content/es/journey.ts` (o teste confere a regra).
  Final: Madri (79), **Toledo (80)** e o Chefão Final **Dom Quixote e Sancho Pança**.
- **Variante:** espanhol latino-americano neutro como base. No último trecho (Espanha) entra o
  `vosotros`, só para reconhecer; o `vos` é explicado na Argentina e no Uruguai. Palavra comum num
  país e ofensiva em outro (coger, concha) leva aviso (⚠️) na 💬 Explicação do card.
- **Personagens:** 6 viajantes, 1 cachorro e 1 gato por viagem, com as histórias ajustadas a ela (campo `trip` em
  `game/traveler.ts`; lista das cinco turmas em docs/05). Começar um idioma libera a turma dele em todos os cursos.
- **Mapas:** 1 panorama e 12 recortes mais próximos. A1: Brasil; Paraguai e Uruguai. A2: Argentina e
  Chile; Bolívia e Peru. B1: norte da América do Sul; Caribe; América Central; México. B2: Canárias e
  Andaluzia; Mediterrâneo e Andorra; norte da Espanha; centro. Ainda não feito.
- **Dicionário:** offline, a partir do Wikcionário em espanhol (CC BY-SA, com crédito na tela). Ver
  "Dicionário offline", abaixo.
- **Bíblia:** Bíblia en Español Sencillo (domínio público, eBible.org,
  `spabes`). Feitas as Bíblias 1 a 5 (ver "Lojinha").
- **Veículo:** cada idioma tem o seu. O do inglês é o motorhome original; o do espanhol, um jipe
  camper no estilo de um Defender 110, sem marca nem logotipo. Estilo e nomes de todas as imagens: [14-estilo-das-imagens.md](14-estilo-das-imagens.md).
- **Ponte entre idiomas:** a base é sempre o português; cada card guarda a palavra em inglês
  (`english`), mostrada em "Mais sobre a palavra". O francês segue o mesmo modelo ([12-frances.md](12-frances.md)).

## Um app, dois cursos

- O app é um só, com um código só. **Tela ou regra comum** muda nos dois cursos no mesmo PR: abra a
  tela nos dois idiomas antes do PR. **Conteúdo do espanhol** (palavras, imagens) é um trabalho à
  parte. Ajuste em um idioma só precisa ser pedido assim ("só no inglês") e vira condição `isSpanish`.
- Quem trabalha em um curso confere antes os PRs abertos do outro; o merge segue a ordem em que foram
  abertos.

## Como o app troca de idioma (`src/language.ts`)

- `LANGUAGE` é lido uma vez, quando o app abre (`localStorage` `wordtrip.language`; só vale com o
  modo desenvolvedor ligado, senão é inglês). Trocar grava e **recarrega** o app, então o resto do
  código trata o idioma como constante. A chave fica em Ajustes, no cartão do modo desenvolvedor.
- `COURSE` traz o que muda de texto: nome do idioma, destino final, sotaques, frase de teste da voz.
- `content/index.ts` serve só o conteúdo do idioma (`phases`, `cities`, `packs`, `wildcards`);
  `content/stories.ts`, os chefões, curiosidades e fiscais; `content/legs.ts`, os trechos.
- Banco: `wordtrip-es` (`wordtrip-es-dev` no modo desenvolvedor). Um seguro de outro idioma é recusado.
- Marcos no código seguem escritos com `en:a1:05`; `routeId()` troca o prefixo. "É cidade da rota?"
  se pergunta a `isCityId()`.
- Página que ainda não tem conteúdo em espanhol fica dentro de `OnlyIn` (`App.tsx`), que mostra
  "🚧 Em preparo". Ao criar o conteúdo, tire a página de lá. A **CNH é opcional** (conta como tirada: um
  brasileiro já lê as frases da primeira cidade) e a prova de nivelamento não é oferecida.

## Conteúdo (`src/content/es/`)

| Arquivo | O que tem |
|---|---|
| `journey.ts` | as 80 cidades; `SHIPPED` diz quantas de cada trecho já têm palavras |
| `stories.ts` | chefão e curiosidade (pt/es) de cada cidade, fiscais das Aduanas, Chefão Final |
| `phases/NN-*.ts` | as 50 palavras de cada cidade, com `spanishSense('B1')` (o nível) e `x(...)` de `helpers.ts` |
| `explanations/a1-NN.ts`, `a2-NN.ts`, `b1-NN.ts`, `b2-NN.ts`, `pack-<pacote>.ts`, `wild-<verbo>.ts` | 💬 Explicação dos cards, por id do sentido; um arquivo por cidade, pacote ou verbo, ligado em `explanations/index.ts` |
| `phrases/<nível>-<cidade>.ts` | frases do dia a dia, mini-diálogos e conversas do chefão (a partir da cidade 22) |
| `packs/<pacote>.ts` | os pacotes da lojinha, com `packWords(...)` e `passage(...)` de `packs/helpers.ts` |
| `wildcards/<verbo>.ts` | os 8 desafios das Palavras-coringa, com `wild(...)` e `fromRoute(...)` de `wildcards/helpers.ts` |
| `whoami/<baralho>.ts` | os 13 baralhos do ¿Quién soy?, com `card(...)` e `cards(...)` de `whoami/helpers.ts` (nos da lojinha, cada pista é "espanhol \| português") |
| `verbs.ts` | conjugador: regras dos regulares e, por verbo, só o que foge delas |
| `forms.ts` | plural, feminino, forma curta (buen) e a forma pedida pela frase |
| `english.ts`, `englishIpa.ts` | a palavra em inglês do card: o que falar e o IPA americano (tabela gerada por `scripts/build-english-ipa.mjs`) |
| `ipa.ts` | IPA gerado da grafia: latino (z = s) e da Espanha (z = θ) |

- **Ids:** `es:<palavra>:<classe>:<n>`, sem acentos e com ñ → nh (`es:anho:n:1`). Nunca mudam.
  Duas palavras que só diferem no acento (dónde e donde, quién e quien) dividem o id: a segunda leva `n: 2`.
- **Card:** definição simples em espanhol (sem a resposta nem um sinônimo dela), tradução, 3 frases em
  pessoas ou formas diferentes, sinônimos e antônimo com a tradução, `gender` nos substantivos,
  `english`, e a 💬 Explicação (abaixo).
- **Tempos das frases** (último valor do `x`): presente, `pp` pretérito, `im` imperfecto, `pf` pretérito
  perfecto, `f` futuro, `i` imperativo, `inf` infinitivo,
  `s` subjuntivo, `c` condicional. O A1 usa presente e pretérito; o A2 mistura os seis primeiros; o B1 começa o
  subjuntivo em ordens com "no" (no exageres) e desejos. O condicional já está no conjugador e na tabela de
  formas do card, mas ainda sem frases.
- **Opções erradas** saem sozinhas, na mesma forma e no mesmo gênero. Escreva `wrong` à mão em
  pronomes, interjeições, conjunções, preposições, determinantes e perguntas (cómo, dónde), e no feminino de um
  substantivo (amiga). `FUNCTION_WORDS` (`forms.ts`) não aparecem como opção de outras palavras, e um
  sinônimo da resposta nunca aparece como opção errada.
- **Frequência:** confira cada lista em `frequency.csv` do repositório `doozan/spanish_data` (CC BY-SA,
  legendas de filmes). O grosso fica entre as mais usadas; poucas entram pelo tema da cidade (playa,
  puerto). Nunca copie frases de lá.
- **Verbo novo** (mesmo só como sinônimo) entra em `VERBS`, em `verbs.ts`; `{}` se for regular. O subjuntivo sai
  do presente; só escreva `subjuntivo` à mão quando ele fugir disso (sea, vaya, reúna).
- **Substantivo sem plural usado** (gasolina, soledad) entra em `COLLECTIVE`, em `forms.ts`.

### 💬 Explicação

Está em **todos os cards** do mapa (palavras e frases do dia a dia), da lojinha e das Palavras-coringa. Segue o formato
do inglês ([08-conteudo.md](08-conteudo.md)): `why(ideia, block?)`, num arquivo por cidade, pacote ou verbo.

- **Uma ideia** de uma ou duas frases (até 170 letras) em todo card. **No máximo um quadro**, com 2 ou 3 exemplos, só onde a
  palavra engana ou precisa ser ouvida (cerca de metade dos cards no A1, 20% no A2, 6% no B1, 4% no B2, 2% na lojinha
  e 12% nas Palavras-coringa).
- **Ordem do que explicar:** falso amigo; palavra ofensiva em algum país (com ⚠️); gênero trocado; verbo que muda; som; grafia.
- **Palavra igual ao português** nunca recebe "é igual" e só: ela ganha uma combinação comum, a família da palavra, o som
  ou o nome em outro país.
- **Exemplos do quadro** são diferentes das 3 frases do card. O IPA deles sai da grafia (`ipa.ts`), no sotaque escolhido:
  não há tabela para gerar.
- **A Explicação ocupa o lugar da `note`:** nenhum card usa as duas (`explanations/explanations.test.ts` confere).

### Frases, mini-diálogos e conversas do chefão

Igual ao inglês (ver [08-conteudo.md](08-conteudo.md)): cidades 22 a 24 (fim do A2) têm 5 frases do dia a dia; **toda cidade
do B1 tem 10 frases, 3 mini-diálogos e 3 conversas do chefão**. A partir da cidade 25 o chefão tem
2 rounds, cada um valendo metade da nota: 14 palavras escritas e uma dessas conversas (regra em
[03-jogo-e-progresso.md](03-jogo-e-progresso.md), "Chefão do B1 em diante"). Até a 24 e nas Aduanas, a prova é só
escrita. A última cidade do trecho (Veracruz) tem conversas mais longas.

- **Ids:** `es:phr:<frase>` (cada frase só em uma cidade) e `es:dlg:<cidade-cena>`.
- **Lacuna:** é sempre uma palavra da lição da cidade, e a fala repete pelo menos 3 palavras seguidas de uma
  frase da lição. A resposta não aparece no resto da fala.
- **Opções erradas** são escritas à mão, 3 por lacuna: nunca uma que também caberia na fala (sinônimo, outro
  tempo que faça sentido).
- **B2 (cidades 51 a 80), desde o começo:** cerca de 15 expressões, 1 diálogo longo e 2 conversas de
  argumentação por cidade (3 na última).
- **Em cidade nova, as conversas do chefão não repetem palavras entre elas:** assim os 2 rounds passam por mais
  palavras da cidade em poucas tentativas. Nas 56 cidades prontas, 26 têm de 1 a 4 palavras em mais de uma conversa.

### Como adicionar uma cidade

1. `phases/NN-<cidade>.ts` com 50 sentidos; importe em `content/es/course.ts`. No B1 e
   no B2, também `phrases/<nível>-<cidade>.ts`.
2. Some 1 ao trecho em `SHIPPED` (`journey.ts`) e escreva a história em `stories.ts`.
3. Rode `build-english-ipa.mjs` (o arquivo do CMU e o comando estão no topo do script).
4. Rode os testes (`es/spanish.test.ts` confere quantidade, formas, opções e respostas escondidas).

### Lojinha

Os 73 temas do inglês ganham versão em espanhol, **todos prontos (v1.224)**: 🧃 Básicos (12), 🥨 Do dia a dia (20),
☕ Especiais (26) e 🎁 Premium (15), 73 pacotes de 30 cards.

- **Ids:** `es:pack:<slug>`, com o **mesmo slug do inglês**: é por ele que a imagem do pacote e a do chefão são achadas.
  Tema, prateleira, ícone, nome e imagem do chefão são os do inglês; os textos são próprios.
- **Palavras:** por frequência, com **1 frase** cada (nível A2). Nenhuma repete a rota nem outro pacote (o teste confere);
  só a Bíblia pode repetir a rota, e por isso o id dos cards dela é `es:bible:…`.
- **Palavra que muda de país** diz isso na Explicação (geladeira: nevera, refrigerador, heladera). As expressões do Namoro 2 são do
  próprio espanhol, e os Feriados 1 são os hispânicos (Reis Magos, doze uvas, Dia dos Inocentes).
- **Inglês das expressões:** a linha do inglês é o que um falante diria na mesma situação, nunca a tradução ao pé da
  letra (`ser uña y carne` → "to be joined at the hip"). Quando o inglês usa a mesma imagem (`perder la cabeza` → "to lose
  your head"), a Explicação avisa. Se a imagem do espanhol for curiosa, ela traz o sentido ao pé da letra.
- **Assunto trocado:** Escola 2 (colégio e universidade), Feriados 2 (festas do mundo hispânico) e Política 1 (eleições e
  imprensa) eram sobre os EUA. As imagens deles também, então ficam com o emoji até haver desenho novo
  (`REDRAW_IN_SPANISH`, em `components/pictures.ts`).
- **Bíblia:** texto da `spabes` (cópia do corpus `BibleNLP/ebible`, no GitHub), só com erros de digitação corrigidos e
  cortes no começo ou no fim do trecho; tradução nossa. A palavra nova sai do próprio texto, sem repetir entre as Bíblias.
- **Também à venda:** 7 baralhos do ¿Quién soy? (abaixo), 3 🎧 ditados temáticos e a 🎫 VIP com os vouchers do Rádio, do
  jogo e dos baralhos.
- **Pacote novo:** arquivo em `packs/`, importe em `packs/index.ts`, verbos em `VERBS`, nomes sem plural em `COLLECTIVE`
  ou só no plural em `PLURAL_ONLY`, rode `build-english-ipa.mjs` e os testes.

## Autoescola

As sete trilhas estão prontas (v1.225). As regras, telas e chefões são os do inglês ([04-trilhas-e-praticas.md](04-trilhas-e-praticas.md));
o conteúdo é próprio e fica numa subpasta `es/` de cada trilha (`src/numbers/es/`…). O módulo da trilha escolhe pelo
idioma e exporta com os mesmos nomes. Nos dados, o campo `en` quer dizer "a palavra no idioma estudado". Os ids dos
desafios são os do inglês quando o assunto é o mesmo: o banco é outro, então o progresso não se mistura.

- **Habilitação:** 10 aulas (alfabeto com ñ, ser e estar no lugar do to be) e a prova da CNH, sem trancar o mapa.
- **Números:** os mesmos 11 baralhos. O preço segue o sotaque (peso ou euro). Horas e preços têm mais de uma forma certa:
  `numbers/ways.ts` guarda todas e aceita qualquer uma. "Conversões" virou **Medidas 2: na feira e na estrada** (libra de meio
  quilo, cuadra, números de sapato), porque os países do espanhol já usam o sistema métrico.
- **Direções:** os mesmos 5 mapas e desenhos, com palavras, rotas e nomes de lugares em espanhol.
- **Gramática:** 35 desafios próprios: 11 tempos (o subjuntivo entra), 15 regrinhas, 5 conectivos e 4 armadilhas, com
  🌎 Palavras perigosas por país. Tú, usted e ustedes nas frases; vosotros e vos só para reconhecer.
- **IPA:** 34 sons e 36 pares mínimos (pero × perro), nos mesmos 5 desafios do camping.
- **Ditado:** "Contrações" virou **🖋️ Acentos e ñ**. As frases do espanhol são mais curtas: médias têm 7 ou 8 palavras e
  longas, 9 ou mais. Acento esquecido vale "quase", como na resposta digitada.
- **Palavras-coringa:** hacer, tener, dar, poner, quedar, dejar, llevar e echar, de 17 a 20 cards cada: outros sentidos do
  verbo (`n: 2` em diante) e expressões (`es:hacer-falta:expr:1`). O sentido 1 e 2 ou 3 expressões dos pacotes entram por
  `fromRoute`, com 3 frases a mais. Em expressão só o verbo é conjugado (hace falta, hacen falta) e, nas de -se, o
  pronome fica fora da lacuna; quem sabe isso é o `verbAndRest`, em `forms.ts`. O inglês segue a regra da lojinha: o que
  um nativo diz.
- **Manual do app:** os tópicos dessas trilhas têm texto próprio em `src/manual/spanish.ts`.

## Resposta digitada

- `¿` e `¡` não contam. Palavra única precisa ser exata, com uma tolerância: **só o acento errado ou
  faltando vale "Quase"** (`tambien`).
- Exceção: quando a grafia sem acento é outra palavra (`tu`/`tú`, `esta`/`está`, `se`/`sé`) ou outra
  forma de verbo (`hablo`/`habló`), é erro. O ñ é uma letra: `ano` nunca vale por `año`.
- Pessoa ou tempo trocado é erro de forma ("Conjugação"); gênero ou número, "Gênero e número". Os
  dois contam como Difícil, como os erros de forma do inglês.

## Voz

Slot `US` = Latino (`es-MX`, `es-US`, `es-419`…, o primeiro que o aparelho tiver) e slot `UK` =
Espanha (`es-ES`). Os nomes dos slots são os do inglês para não criar outra versão do banco.

## Dicionário offline

- **Conteúdo:** 50 mil palavras em uso (as da lista de frequência `wordfreq`, sem nomes próprios), 107
  mil sentidos e 81 mil formas (conjugações, femininos e plurais). Download de 4,4 MB, uma vez só.
- **Antes de baixar:** a busca já conhece as palavras do curso; a página Dicionário e o popup de uma
  palavra de fora oferecem o download (`SpanishDictionary`, em `src/dictionary/spanish.ts`).
- **Busca:** acha pela forma (`cucharones` → cucharón), com pronome grudado (`dámelo` → dar) e sem
  acento (`arbol` → árbol).
- **Cada sentido:** definição em espanhol, com uso e países na frente: "(coloquial; México)",
  "(⚠️ vulgar)". Sentidos antigos vão para o fim. Umas 7 mil palavras têm tradução em português, sem
  os palavrões; ela aparece só em palavra de fora do curso.
- **Limites:** poucos exemplos (8% dos sentidos). Umas 50 palavras do curso não têm definição lá (como
  sonreír); para elas vale a do card. **📓 Guardar no Diário** funciona como no inglês.
- **Dados:** `scripts/data/spanish-dictionary.json.gz`, versionado e aberto em `public/data/es/` no
  `predev`/`prebuild`. Para atualizar, rode `scripts/build-spanish-dictionary.mjs` (fontes e comando no topo).

## Painel do motorhome

As telas são as mesmas do inglês; o que muda no espanhol:

- **Texto e formas:** palavra com acento e ñ é uma palavra só (`wordPattern`, em `src/dictionary/lemmatize.ts`).
  Achar a palavra numa frase usa a conjugação e os plurais do app (`spanishFormScore`): "hablé" vira a lacuna de
  hablar, "echo de menos" a de echar de menos, e a própria palavra ganha da forma de outra ("para" antes de parar).
- **📓 Diário e 🧤 Porta-luvas:** a IPA é calculada pelo app nos dois sotaques, sem campo para escrever. O
  substantivo pede o gênero, **el** ou **la**: o app sugere pela terminação (`guessGender`). O verbo mostra a
  conjugação do app, sem os campos de regular e irregular. Baralho compartilhado leva o idioma; de outro idioma, é recusado.
- **🛣️ Passeio:** tira as palavras básicas (`src/content/es/commonWords.ts`) e escolhe a base
  (`pickSpanishLemma`): palavra do curso fica como está, plural vira singular (casas → casa) e, na dúvida, vale a
  palavra que o curso ensina (enseña → enseñar). Passeio e Rádio pedem o dicionário offline baixado.
- **📻 Rádio:** 14 estações próprias: Pop, Rock, Baladas e boleros, Reguetón e urbano, Salsa, merengue e bachata,
  Cumbia e vallenato, Rancheras e mariachi, Tango e milonga, Flamenco e rumba, Folclore e canção de autor, Hip-hop
  e Rap, Gospel, Trilhas sonoras e Outros.
- **🔧 Oficina:** 600 âncoras sugeridas, uma por palavra do A1 (`src/content/es/anchorsA1.ts`). Como o espanhol
  é parecido com o português, a âncora prende o que muda: o som, uma letra, o gênero ou o sentido. A frase
  própria aceita qualquer forma da palavra.
- **🩺 Reforço sob medida:** os erros de Conjugação e de Gênero e número são largos; a forma pedida diz o assunto
  da Gramática (`topicOfMistake`): "hablé" → Pretérito, "tienes" → Presente que muda, "buen" → apócope. O aviso conta por
  assunto. Erro de acento não tem assunto de Gramática. "Suas frases" traz as do card, sem variações.
- **🚌 Caravana e duelo:** convites falam de espanhol e Toledo. No duelo, as opções erradas vêm na mesma forma e
  no mesmo gênero da certa. Link de duelo do outro idioma mostra um aviso para trocar o idioma da viagem.
- **🏪 Lojinha:** 3 ditados temáticos com 20 frases próprias (aeroporto, restaurante, hotel) e a 🎫 VIP
  completa.
- **💎 Platina e 💯:** contam as provas do espanhol e os baralhos do ¿Quién soy?. **ℹ️ Sobre** e as dicas de estudo têm texto do curso.
- **Manual do app:** o que muda em cada tópico está em `src/manual/spanish.ts` (`SPANISH_TOPICS` troca o tópico
  inteiro; `SPANISH_EDITS`, só um trecho).

## 🕵️ ¿Quién soy?

É o Who am I? do inglês ([04-trilhas-e-praticas.md](04-trilhas-e-praticas.md)): mesmas regras, pontos, medalhas e marcos do
mapa. O nome do jogo em cada curso é `GUESS_GAME` (`src/language.ts`). São 13 baralhos de 30 cartas com 10 pistas, em
`src/content/es/whoami/`, com os mesmos ids do inglês (o banco é outro). A compra na lojinha é `es:whoami:<id>`.

- **Do mapa (6):** Comida, Objetos de casa, Profissões, Filmes e séries, Negócios e finanças e, por último, **Lugares do
  mundo hispânico** no lugar de Lugares dos EUA: pontos famosos da Espanha e dos países de língua espanhola das Américas,
  com México e Caribe. As pistas não têm tradução, como no inglês; a carta virada mostra o nome em português e os outros
  nomes da coisa pelos países (`answerPt`).
- **Da lojinha (7, só no modo desenvolvedor):** Países 1 a 4, Capitais 1 e 2 e Literatura 2 (16 clássicos de língua
  espanhola e 14 do mundo, pelo título em espanhol), com pistas traduzidas e bandeira.
- **Pistas próprias:** nunca tradução literal do inglês, da mais difícil para a mais fácil, e nenhuma traz a resposta (o
  teste confere). Os filmes usam o título da América Latina, e o da Espanha também vale.
- **Resposta:** o artigo (el, la, los, las) e os acentos não contam; o ñ conta. Nome de outro país vale (`accepted`).
- **IPA da resposta:** calculada pelo app nos dois sotaques (`answerIpa`, em `src/whoami/ipa.ts`); os nomes estrangeiros,
  que não se leem como em espanhol, ficam em `ipa.ts` do conteúdo (`FOREIGN_IPA`).

## 🗺️ Mapa ilustrado

Mesma tela e mesmas regras do inglês ([05-telas-e-navegacao.md](05-telas-e-navegacao.md)), com o simulador 🧪, o número da
cidade e o botão da 🛂 Aduana. Posições em `src/content/es/illustratedMap.ts`, lidas nos rascunhos do dono do projeto, e imagens em
`public/mapa/es/`.

- **Panorama e 8 mapas, todos em pé** por causa do celular, com o norte para cima: A1 1–5 (Brasil) e 6–12 (Gramado, Paraguai
  e Uruguai); A2 13–24; B1 25–35 (Andes e Caribe) e 36–50 (Panamá ao México); B2 51–59 (Canárias e Andaluzia), 60–66
  (Mediterrâneo e Andorra) e 67–80 (norte e centro). Pode esticar e cortar, desde que fique reconhecível.
- **Panorama:** Atlântico encurtado e Espanha maior; Canadá, França e África viram mar, para sobrar espaço para a faixa. O
  alfinete do Chefão Final é menor (`small`) e fica ao lado dos moinhos.
- **Jipe** no lugar do motorhome (alfinete, pílula do trecho e janela da cidade). Ele fica
  em `SIDE`, o lugar que o alfinete da cidade ocupa depois do chefão vencido (regra em [08-conteudo.md](08-conteudo.md)).
- **Sem imagem ainda:** a cidade, o chefão, o fiscal e o Chefão Final mostram o emoji e "Imagem ainda não feita". O aviso 📢 de
  imagens novas no mapa só volta quando as 80 cidades tiverem imagem. O 📸 Álbum não aparece.

## O que falta

Imagens novas de Escola 2, Feriados 2, Política 1 e do baralho Lugares do mundo hispânico · postais, retratos
e álbum · escolha do idioma no cadastro para todos · convite e link de duelo que já abrem o app no
idioma certo, quando o espanhol for liberado.
