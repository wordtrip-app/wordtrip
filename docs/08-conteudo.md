# 08 · Conteúdo

Todo o conteúdo é **original**, escrito para o WordTrip (definições, frases, traduções, diálogos,
histórias), e fica em `src/content/` sob CC BY-NC 4.0. Nada é copiado de dicionários ou corpora.

O conteúdo do espanhol (`src/content/es/`) está em [11-espanhol.md](11-espanhol.md), o do francês (`src/content/fr/`), em [12-frances.md](12-frances.md), e o do italiano (`src/content/it/`), em [13-italiano.md](13-italiano.md).

## Onde fica cada coisa (`src/content/en/`)

| Arquivo | Conteúdo |
|---|---|
| `journey.ts` | as 80 cidades (nome, região, ponto turístico, ícone, trecho) e `SHIPPED`: quantas cidades de cada trecho já têm conteúdo (`available`) |
| `phases/NN-cidade.ts` | uma fase por cidade: id, número, nível, texto de chegada, as **50 palavras** (`senses`) e, quando houver, `phrases`, `dialogues`, `bossTalks` |
| `phrases/a2.ts` | frases do dia a dia das 3 últimas cidades do A2 (Medellín, Cartagena, Panamá) |
| `phrases/b1.ts`, `phrases/b1-<cidade>.ts` | por cidade do B1: frases do dia a dia, mini-diálogos e conversas do chefão |
| `phrases/b2-<cidade>.ts` | por cidade do B2: ~15 expressões idiomáticas, um diálogo longo e as conversas de argumentação do chefão |
| `examples/a1-NN.ts`, `a2-NN.ts`, `b1-NN.ts`, `b1-NN.ts` | frases extras (2 por card) das cidades que nasceram com uma frase só; somadas aos exemplos do card em `content/index.ts` |
| `explanations/a1-NN.ts`, `a2-NN.ts`, `b1-NN.ts`, `b2-NN.ts` | 💬 Explicação dos cards, por id do sentido; um arquivo por cidade, ligado em `explanations/index.ts` |
| `explanations/pack-<nome>.ts` | o mesmo, para os cards da lojinha: um arquivo por pacote |
| `explanations/wild-<verbo>.ts` | o mesmo, para os sentidos novos das Palavras-coringa: um arquivo por verbo |
| `explanations/ipa.ts` | IPA dos exemplos da Explicação, nos dois sotaques (gerado por `scripts/build-explanation-ipa.mjs`, não editar à mão) |
| `stories.ts` | chefão (nome, ícone, descrição em PT) e curiosidade (PT e EN) de cada cidade, por phaseId |
| `packs/<tema>.ts`, `packs/index.ts` | pacotes da lojinha (30 palavras cada). Pacote novo entra com `devOnly: true` (só no modo desenvolvedor) até sair junto com o mapa ilustrado e as imagens |
| `packs/bibleMeanings.ts` | significado (inglês e português) da 2ª lacuna de cada passagem da Bíblia, pela referência; o teste exige um para cada e sem a própria palavra |
| `wildcards/<verbo>.ts`, `wildcards/index.ts` | 🃏 Palavras-coringa: um desafio por verbo (`id` `en:wild:<verbo>`), com os sentidos que o mapa não tem (`wild(lema, n, …)`, `n` a partir de 2, porque o mapa tem o 1º) e os phrasal verbs e expressões do verbo (lema próprio, `n` 1), 3 frases cada (como os cards do A1 e A2). Sentido do verbo que já está na rota ou num pacote entra em `fromRoute` (mesmo id, mais 3 frases novas, sem repetir as do mapa); os cards próprios não podem repetir lema da rota nem de pacote (teste em `wildcards/trail.test.ts`). Phrasal verb novo precisa de linha em `verbForms.ts` e das formas em `wordIpa.ts` |
| `whoami/index.ts`, `whoami/<baralho>.ts`, `whoami/shop.ts` | 🕵️ Who am I?: os 6 baralhos do mapa (`DECKS`), os baralhos vendidos na lojinha (`SHOP_DECKS`: `countries1.ts` a `countries4.ts`, Países 1 a 4, `capitals1.ts` e `capitals2.ts`, Capitais 1 e 2, e `literature2.ts`, Literatura 2 Clássicos, com prateleira, texto `about` e `devOnly`; a tradução de cada carta (nome do país e as 10 pistas na mesma ordem das inglesas) fica em `countries1.pt.ts` a `countries4.pt.ts` e `capitals1.pt.ts`/`capitals2.pt.ts` (no Literatura 2, `literature2.pt.ts` traz o título no Brasil), e um teste exige as 10; nas Capitais o slug da carta é o do país (`capitals-1:france`), para a bandeira; a bandeira de cada país sai do código ISO em `whoami/flags.ts`, que um teste confere) e as cartas (`id` `<baralho>:<slug>`, `answer`, `accepted`, 10 `clues` da mais difícil para a mais fácil). Nenhuma pista pode conter a resposta inteira (teste em `whoami/game.test.ts`); só as mais fáceis podem citar uma palavra dela |
| `verbForms.ts` | formas de cada verbo (3ª pessoa, passado, particípio, -ing, irregular); o helper preenche `forms` sozinho |
| `wordForms.ts` | plurais que fogem da regra (irregular, -ves, igual, -oes, incontável, só no plural) com IPA, e a comparação dos adjetivos (regras de -er/-est, dobra, -ier, more/most, irregulares e a lista dos que não se comparam) |
| `packs/bibleVerses.ts` | como começa cada versículo depois do primeiro, no texto e na tradução, pela referência; passagem de vários versículos precisa da sua linha, e o teste confere |
| `packs/biblePtBlanks.ts` | palavras da tradução de cada passagem que respondem às lacunas, pela referência (Traduzir as esconde); passagem nova precisa da sua linha, e o teste confere |
| `whoami/ipa.ts` | IPA da resposta de cada carta (gerado por `scripts/build-whoami-ipa.mjs`, não editar à mão) |
| `wordIpa.ts` | IPA das formas verbais e de sinônimos/antônimos (gerado por `scripts/build-word-ipa.mjs`, não editar à mão) |
| `synonymPt.ts` | tradução dos sinônimos/antônimos que não são lemas do conteúdo |
| `anchorsA1.ts` | âncora sugerida (Oficina) das 600 palavras do A1, sempre "`<word>` soa como "…": …" |

Conteúdo das trilhas fica nas pastas delas: `school/lessons.ts`, `numbers/deck.ts`,
`ipa/sounds.ts`, `directions/trail.ts`, `grammar/rules.ts`, `dictation/packs.ts`. Os níveis
(`LEGS`) com as cidades por extenso ficam em `content/legs.ts` (usado no manual).

O 🗺️ Mapa ilustrado (docs/05) tem as posições em `content/<idioma>/illustratedMap.ts`, em % de cada
imagem: monumento de cada cidade (`LANDMARKS`), ponto na rota (`ROUTE`) e ao lado (`SIDE`) quando
o rascunho do Ronaldo muda o padrão, trechos de rota desenhados à mão (`HAND_ROUTE`), aduanas,
círculo tracejado (`spot`), por onde a rota sai da imagem para a parte seguinte (`exit`) e pedaço da imagem que aparece (`shown`), em `MAPS`.
Os botões ‹ anterior e próximo › seguem a ordem dos mapas em `LANDMARKS`; deixe uns 45 px livres no alto, nos cantos, para eles não cobrirem alfinetes. `customsVan` diz onde o motorhome espera a aduana, quando não é logo à direita dela. Imagem nova de cidade ou chefão: salvar em `public/mapa/v2/cidades/NN.webp`
ou `chefoes/NN.webp` (quadrado, 480 px; no roteiro britânico, em `public/mapa/v2/uk/`; no espanhol, em `public/mapa/es/`) e pôr o número em `CITY_PICTURES` ou `BOSS_PICTURES`
do idioma (no inglês, as 80; no espanhol, por enquanto as cidades 5, 18 e 21 e o chefão 5). Sem imagem, aparece o emoji. Fiscal da aduana: `CUSTOMS_PICTURES`; Chefão Final: `FINAL_BOSS_PICTURE`. Pacote da lojinha: `v2/pacotes/<id>.webp` e `<id>-chefao.webp` e o id em `PACK_PICTURES` (em `content/illustratedMap.ts`, igual para todos os idiomas; os de `COURSE_PACKS` em `v2/pacotes/<idioma>/`). Imagem trocada precisa de nome
novo (docs/07). A descrição do chefão (`about` em `content/en/stories.ts`) acompanha o retrato.

**Os lugares dos alfinetes (vale para todos os idiomas).** Cada cidade tem só dois lugares no mapa:

| | Na rota (`ROUTE`) | Ao lado do monumento (`SIDE`) |
|---|---|---|
| Cidade à frente | alfinete da cidade | vazio |
| Cidade atual, chefão por vencer | alfinete da cidade | **motorhome** |
| Chefão vencido | 📌 | **alfinete da cidade**, exatamente onde estava o motorhome |

**Peça o rascunho sobre o mapa com os chefões ainda por vencer**, com o alfinete da cidade no lugar: só assim dá para ver se
o motorhome cabe ao lado dele. Nesse rascunho, o alfinete claro marca `ROUTE`, o alfinete verde do motorhome marca `SIDE` e o
traço marrom é a rota (`HAND_ROUTE`). Se ele vier sobre um mapa com os chefões vencidos, o 📌 marca `ROUTE` e o alfinete com o
número marca `SIDE`. Nunca crie uma terceira posição para o motorhome, mesmo que ele encoste em outro alfinete: o zoom afasta
os dois. Se incomodar, a posição de `SIDE` é que muda, com um rascunho novo.

Os totais do app (palavras = lemas distintos, cards = sentidos, frases = exemplos) são contados em
`content/stats.ts` (`contentStats`) e aparecem na página ℹ️ Sobre e no 📚 Tamanho do vocabulário
do Dashboard. Cidade ou pacote novo entra nas contas sozinho; trilha nova da Autoescola só muda o
número de trilhas (lido de `BLOCKS.school`).

Na IPA, cada explicação (`pt` e `tip`) precisa se sustentar sozinha, porque os cards vêm em
ordem aleatória: nada de "o anterior" ou "o de cima". Ao comparar com outro som, cite o símbolo
e uma palavra de exemplo (ex.: "a versão com voz do /θ/ de *think*"). Um teste confere.

## Formato de um sentido (`types.ts` → `Sense`)

Criado com `sense(lemma, pos, ipaUS, ipaUK, {...})` ou, numa fase, `senseAt('A2')` / `senseAt('B1')`:

- **id** gerado: `en:<lema-slug>:<pos>:<n>` (ex.: `en:charge:v:1`; `n` para o 2º sentido da mesma
  palavra e classe). **Nunca mude nem reutilize um id publicado.** `family` quando a família difere
  do lema.
- `ipaUS` e `ipaUK` sem barras; `definition` (inglês de dicionário para aprendiz, **sem a própria
  palavra**), `definitionPt`, `translationPt` (curta), `synonyms` (1–2), `antonym` opcional,
  `topics` (da lista `TOPICS`), `area` (padrão `general`), `note` opcional (dica de uso em PT).
- `examples`: **3 frases** em contextos diferentes, cada uma com exatamente uma lacuna `____`,
  `answer` = a palavra inteira (lema ou uma forma dele: *wants*, *went*, *children*; nunca
  `____s`), `pt` (tradução da frase completa), `tense` (tag do tempo verbal; omitir se não há
  verbo) e `accepted` (outras respostas que cabem: grafia britânica, sinônimo exato).
- **Resposta no plural só com frase que obriga o plural** (*my two ____*, *these ____ are*,
  *____ live here*). Frase ambígua aceita o singular sozinha (docs/02), mas o plural deixa de ser
  treinado: prefira reescrever. No 🎓 Treino de gramática, nenhuma opção "errada" pode caber na
  frase (sem *worked* em *I ____ every day*).
- **Todas as frases usam só o sentido do card.** Outro sentido da mesma palavra vira outro card
  (palavras-coringa voltam em cidades seguintes com sentidos novos).
- Formas gramaticais crescem com a viagem: presente, 3ª pessoa e plurais desde o início; contínuo
  a partir da cidade 6; passado a partir da 8; perfeitos e outros tempos no A2 em diante.

**💬 Explicação do inglês** (`explanations/`, `why(ideia, block?)`): está em todos os cards do mapa, da lojinha e das
Palavras-coringa (menos os diálogos). Card novo já nasce com a dele. Regras:

- **Uma ideia** de uma ou duas frases em todo card. **No máximo um quadro**, com 2 ou 3 exemplos, só onde a palavra engana quem
  fala português (no mapa ficou em cerca de 35% dos cards no A1, 20% no A2, 9% no B1 e 4% no B2; 4% na lojinha e 12% nas palavras-coringa).
- **A armadilha mais importante**, nesta ordem: falso cognato ou tradução ao pé da letra; preposição ou combinação fixa; palavras
  que se confundem; som que a escrita esconde; EUA × Reino Unido e tom. Sem armadilha, a combinação mais usada.
- **Não repita** conjugação, plural, comparação, sinônimos nem o outro sotaque: já estão em "Mais sobre a palavra".
- **Serve a qualquer roteiro:** não cite a cidade nem a cultura local. Diferença entre os sotaques leva os dois rótulos, "EUA:" e
  "Reino Unido:", e os exemplos evitam grafia que muda (*favor*).
- A Explicação ocupa o lugar da `note`: nenhum card de inglês usa as duas. O teste confere isso e que não falta nenhuma.
- Depois de escrever, rode `build-explanation-ipa.mjs` e leia as linhas novas: grafia com dois sons (*read*, *live*) vai em
  `OVERRIDES`.

**Frase do dia a dia:** `phrase(texto, ipaUS, ipaUK, {definition, definitionPt (a situação em
PT), translationPt, example: {text, answer (uma palavra da frase), wrong: [3], accepted?, pt},
note?, topics, cefr})` → id `en:phr:<slug>`.

**Mini-diálogo:** `dialogue(chave, título, {cefr, summaryPt, topics, dialogue})` → id
`en:dlg:<slug>`. `Dialogue` = `scene`/`scenePt`, `partner` {name, icon}, `turns`. Fala do outro
(`them`): só texto e `pt`. Fala do viajante (`you`): com lacuna (`answer`, `accepted`, 3 `wrong`,
`choiceOnly` se a lacuna for aberta demais para digitar) ou sem lacuna (a fala certa entre 3
`wrong` que são traduções literais ou erros típicos). `pt` sempre com a lacuna preenchida.

**Regra dos diálogos:** cada lacuna de diálogo e de conversa de chefão **repete a frase da lição**
daquela palavra (pelo menos 4 palavras seguidas iguais; frase do dia a dia, 3), variando um pouco
se quiser. Isso amarra palavra + frase + contexto. Lacunas de chefão só para palavras sem
ambiguidade.

**Nada entrega a resposta antes de responder.** O que aparece antes (`definition`,
`definitionPt`, a frase em volta da lacuna e a fala do diálogo) não pode ter a palavra, outra forma
dela (*beans*, *directions*), a grafia britânica (*theatre*, *tyre*) nem o nome completo de uma
abreviação (*dormitory*, *hippopotamus*). Isso vai na `note` (💬, aparece depois) ou em `synonyms`.
Cuidado também com o nome próprio que contém a palavra (*Half Dome* para *dome*, *Pisco sour* para
*sour*) e com a fala que diz a palavra antes da lacuna (*Seals! Hundreds of ____*). Teste em
`src/content/giveaway.test.ts`.

## Como adicionar uma cidade

1. Escreva `phases/NN-cidade.ts` (NN = número na viagem inteira) exportando `phaseNN: Phase` com
   `id` igual ao `phaseId` da cidade em `journey.ts` (ex.: a 19ª do B1 é `en:b1:19`, número 43),
   `cefr`, `city`, `region`, `arrival` (texto curto em PT) e **50 sentidos** pelo nível CEFR e
   frequência, puxando o tema da cidade quando calhar (referência de mistura: ~13 verbos, ~24
   substantivos, ~9 adjetivos, ~4 advérbios). Já com **3 frases por card**.
2. Do B1 em diante, `phrases/b1-<cidade>.ts` com ~10 frases do dia a dia (mínimo 8), 3
   mini-diálogos e 3 conversas de chefão (8+ falas do viajante cada; cada tentativa sorteia uma),
   ligados na fase por `phrases`, `dialogues` e `bossTalks`.
   No B2, `phrases/b2-<cidade>.ts` com ~15 expressões idiomáticas (mínimo 12), **um** diálogo
   longo (10+ falas do viajante) e 2 conversas de chefão com opinião e argumento (reclamar,
   negociar, debater; 10+ falas do viajante cada).
3. Importe a fase em `content/index.ts` e acrescente-a ao array `phases` na ordem.
4. Aumente `SHIPPED` do trecho em `journey.ts`.
5. Acrescente o chefão e a curiosidade em `stories.ts`.
6. Verbos novos: forma em `verbForms.ts`. Substantivo com plural especial: entrada em `NOUN_PLURALS`; adjetivo que não se compara (extinct, vegan): `NOT_COMPARED` (`wordForms.ts`). Sinônimos/antônimos que não são lemas: tradução em
   `synonymPt.ts`. Depois rode `build-word-ipa.mjs` para o IPA deles (precisa do arquivo do CMU;
   instruções no topo do script).
7. Rode `npm test` (o `content.test.ts` confere quase tudo) e confira as cidades por extenso de
   `content/legs.ts` (o manual do app mostra essa lista no tópico "A rota") e `docs/` se algo mudar.
8. Lotes de até 4 cidades por PR.

**Estado atual:** A1 (12) e A2 (12) completos; B1 completo (26, de Costa Rica a
Vancouver, a última cidade do B1; o chefão de Vancouver tem conversas mais longas, e a 3ª, com 25 falas,
relembra o trecho inteiro). B2 completo, com as 30 cidades (Anchorage ao
Empire State Building, a última cidade; o chefão do Empire State também tem uma 3ª conversa,
com 25 falas, que relembra o B2 inteiro). As cidades do A1, do A2 e as 14 primeiras do B1 têm as frases extras
em `examples/`; Santa Fe em diante já nascem com 3 frases no próprio card.

## Como adicionar um pacote da lojinha

1. `packs/<tema>.ts` exportando um `Pack`: `id` `en:pack:<slug>` (o slug vira a URL
   `/loja/<slug>`), `shelf` (`basic`, `daily`, `special`, `premium`), `icon`, `name`, `about` (uma
   linha em PT), `souvenir` (ímã: ícone e nome), `boss` (mini chefão: ícone, nome, descrição) e
   **30 sentidos** feitos com `word(...)` de `packs/helpers.ts` (nível A2, uma frase por palavra).
   Nos pacotes da Bíblia, `passage(...)`: palavra nova, referência (inglês e português), texto
   WEB, tradução e as palavras das lacunas (a nova primeiro, como está escrita no texto).
2. Acrescente em `packs/index.ts`. A tela ordena por nome dentro da prateleira.
3. Tire o tema de `COMING_SOON` em `game/shop.ts`, se estava lá; se for o primeiro pacote de uma
   prateleira, atualize o tópico "Lojinha do posto" em `src/manual/topics.ts`.
4. Nenhuma palavra (lema) do pacote pode existir na rota ou em outro pacote; ids de sentido também
   não repetem (o teste em `content.test.ts` confere). Verbo novo precisa de `VERB_FORMS` e da IPA
   das formas (`FORM_IPA` em `wordIpa.ts`).
5. Tema em níveis: um arquivo por nível (`health1.ts`, id `en:pack:health-1`, nome "Saúde 1: …"),
   cada nível uma prateleira acima do anterior.
   Nível "Expressões" (ex.: `sports4.ts`): expressões idiomáticas do tema com `pos` `expression`
   (ou `noun`), resposta igual à expressão inteira (frase no imperativo, futuro, modal ou presente
   sem flexão) e nenhuma repetida dos `phrases/b2-*.ts` (conferir com grep; o teste não pega).

Ditado temático: entrada nova em `dictationPacks` (`dictation/packs.ts`), id `en:dict:<slug>`, 20
frases sem algarismos e sem aspas, com tradução.

## Tópicos (`TOPICS`)

actions, communication, descriptions, family, feelings, food, greetings, health, home, money,
nature, people, places, time, transport, work, sports, hobbies, music, animals, clothes. Nome em PT
de cada um em `game/preview.ts` (`TOPIC_PT`). Tópico novo: acrescente nos dois lugares.

## Imagens das conquistas e dos ditados temáticos

- Conquistas em `public/mapa/v2/conquistas/<nome>.webp` (800×800), iguais em todos os cursos: `cnh`, `gramatica`, `coringas`,
  `selo-dos-numeros`, `direcoes`, `ditado`, `ouvido-afiado`, `baralhos`, `recompensa`, `platina`, `lenda-da-estrada` e a chave do
  Chefão Final, uma por roteiro (`chave-us`, `chave-uk`, `chave-es`, `chave-fr`, `chave-it`). A vitória sobre o Zé Ferrugem usa o retrato dele.
- Ditados da lojinha em `public/mapa/v2/ditados/`: `airport`, `restaurant`, `hotel`.
- Para ligar uma imagem, ponha o arquivo e acrescente o nome em `ACHIEVEMENT_PICTURES` ou `DICTATION_PICTURES`
  (`content/illustratedMap.ts`). Enquanto não está na lista, o app mostra o emoji. A placa do presente (`recompensa`) fica em
  `SIGN`, em `components/pictures.ts`: ajuste ali (e em `.gift-sign`, no `index.css`) se o desenho mudar de lugar.
