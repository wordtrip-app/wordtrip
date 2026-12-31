# 15 · Roteiro britânico do inglês (em construção)

O curso de inglês tem **dois roteiros com o mesmo progresso**: 🗽 **Américas** (até Nova York) e 🎡 **Mundo britânico** (até
Londres). Não é um idioma novo: o banco, os cards e as revisões são os mesmos. Hoje existem a **troca de roteiro, o visto e as
cidades completas (1 a 80), com as quatro Aduanas e o Chefão Final, a lojinha, o Who am I? e as Direções**, só no modo desenvolvedor.

## Regras aprovadas

- **Tamanho igual ao das Américas:** 80 cidades de 50 palavras; A1 12, A2 12, B1 26, B2 30. A lista está em
  `src/content/en/uk/journey.ts`: do Brasil às Bahamas (A1), de Belize à Austrália (A2), da Ásia a Gibraltar (B1) e da
  Irlanda a Londres (B2). 🏆 Chefão Final: **Sherlock Holmes e Dr. Watson**, que entregam a 🗝️ Chave de Londres.
- **Compartilhado:** semáforo, revisões, acertos, tempo, km, ⛽, sequência, Diário, favoritos, Autoescola, lojinha e Painel. O
  que abriu em um roteiro fica aberto no outro.
- **De cada roteiro:** cidade atual, chefões, Aduanas, cartões-postais, recompensas e Chefão Final. 📝 Provas separa os dois
  por um botão. A 💎 Platina e o 💯 contam **uma** viagem completa, a mais adiantada.
- **Sessão do dia:** revisões dos dois roteiros; palavras novas só do roteiro aberto. Palavra que só existe no outro fica sem
  cor até ser estudada.
- **Km e prateleiras da lojinha** seguem o trecho mais avançado dos dois roteiros.
- **Inglês britânico no roteiro britânico:** colour, centre, theatre. Digitando, valem as duas grafias nos dois roteiros. A
  voz começa britânica, e cada roteiro guarda o seu sotaque.
- **Palavra que muda** (*lift* no lugar de *elevator*) é um card novo, com id próprio, a palavra americana como sinônimo e a
  comparação na 💬 Explicação. As outras são o mesmo card das Américas, com frases do lugar.

### 🏪 Lojinha e 🚗 Autoescola

- **São os mesmos pacotes**, com o mesmo id: comprado (e vencido) em um roteiro, está aberto (e vencido) no outro.
- **Escola 2, Feriados 2 e Política 1** têm outras 30 palavras: escola britânica (*GCSE*, *sixth form*), feriados de lá
  (*Bonfire Night*, *Boxing Day*) e o Parlamento. Palavra já vista na versão americana continua nas revisões.
- **Nos outros 70**, preço em libras e a palavra britânica no lugar da americana (*trousers*, *trolley*, *nappy*): card novo,
  com a americana como sinônimo quando ela quer dizer o mesmo.
- **🕵️ Who am I?:** 🏰 **Lugares do mundo britânico** no lugar de Lugares dos EUA, com 30 cartas próprias e a mesma vez na fila de
  abertura; a medalha é de cada baralho. Os outros são os mesmos, com pistas em inglês britânico.
- **🧭 Direções:** mesmos mapas e desafios, com *lift*, *car park*, *petrol station*, *first floor* (acima do térreo) e, no GPS,
  *motorway*, *junction 1* e *yards*. A medalha vale para os dois. **🔢 Números** já tinha libra e metro com o sotaque britânico.
- Gramática, IPA, ditados, Coringas e Habilitação são os mesmos.

### 🛂 Visto

- Passou pela Aduana de um trecho em um roteiro (ou pulou o trecho no nivelamento)? O outro oferece o **visto do trecho**: no
  resultado da Aduana, no 📢 Quadro de avisos e em Ajustes. "Agora não" tira a oferta dos dois primeiros; em Ajustes ela fica.
- O visto abre as cidades do trecho e a Aduana, e o motorhome segue para o trecho seguinte. **Não dá 🏆, km nem ⛽**: cada
  chefão espera e, vencido, vale o 🏆, o cartão-postal e o ⛽ normal.
- Um por vez, na ordem dos trechos, e só para trecho com as cidades prontas (`READY_LEGS`). Meio trecho não dá visto.
- O trecho precisa estar vencido de verdade no outro roteiro: Aduana e todas as cidades. Se o 🧪 simulador do mapa volta para
  antes da Aduana, o visto que ela deu é recolhido (`unearnedVisas`); ao desligar o simulador, volta o que já existia.

## Onde se escolhe

No cadastro (**Para onde você vai?**) e em Ajustes, no cartão do modo desenvolvedor (**🧭 Roteiro**). A troca recarrega o app e
cada roteiro continua de onde parou. O seguro guarda o roteiro aberto; o do modo desenvolvedor simula cada roteiro à parte.

## No código

| Onde | O quê |
|---|---|
| `src/language.ts` | `TRIP`, `isBritish`, `byTrip(us, uk)`, lidos uma vez de `wordtrip.trip`; `routeId` põe o id no roteiro aberto |
| `src/game/trips.ts` | regras puras: gêmeos (`en:a1:05` ↔ `uk:a1:05`, `customs:A1` ↔ `customs:uk:A1`, `final:1` ↔ `final:uk:1`), o que abriu em qualquer um, trecho mais avançado, visto |
| `src/game/tripStore.ts` | trocar de roteiro, dar e adiar o visto |
| `src/components/TripSwitch.tsx` | botão de troca e cartão do visto |
| `src/content/en/britishSpelling.ts` | tabela das duas grafias (textos e respostas digitadas) |
| `src/content/en/uk/` | conteúdo do roteiro (abaixo) |

As imagens das 80 cidades (`cidades/01` a `80`), dos 80 chefões, das 4 Aduanas (`chefoes/aduana-a1` …) e do Chefão Final
(`chefoes/sherlock-e-watson`) ficam em `public/mapa/v2/uk/`, em `.webp` de 480×480, só no modo desenvolvedor.
Nas paradas de Londres que mudaram de lugar, o nome do arquivo está em `MOVED` (`src/components/pictures.ts`), com número e
apelido (`cidades/79-city`, `chefoes/77-zed`), porque o celular guarda a imagem antiga pelo nome. Imagem trocada
ali ganha nome novo, nunca só o número.

Também são próprios deste roteiro: os três pacotes de assunto britânico (`v2/pacotes/uk/`), o baralho de lugares
(`v2/baralhos/uk/places`), o cenário de dia e de noite (`v2/cenarios/uk-dia` e `uk-noite`) e o **📸 Álbum da viagem**
(`v2/uk/album/`; lista em `src/game/album.ts`): St. George's em Granada (4), Ocho Rios (10), Lago Tekapo (18), Sydney (21), Hong Kong
(27), Sossusvlei (37), Calçada dos Gigantes (55), Westminster (74) e, depois do Chefão Final, Tower Bridge. As regras são as do
álbum das Américas (docs/05), e cada roteiro tem o seu.

**🗺️ Mapa ilustrado:** um panorama e 11 mapas em pé (9:16), em `public/mapa/uk/`, com as posições em
`src/content/en/uk/illustratedMap.ts`. As regras são as de docs/05 e docs/08.

| Trecho | Mapas (cidades) | 🛂 Aduana |
|---|---|---|
| A1 | Brasil e sul do Caribe (1–7) · Ilhas do Caribe (8–12) | Nassau |
| A2 | Belize e Bermudas (13–15) · Fiji, Nova Zelândia e Austrália (16–24) | Darwin |
| B1 | Filipinas, Hong Kong e Singapura (25–28) · Índia (29–33) · Quênia, Namíbia e África do Sul (34–45) · Nigéria, Gana, Malta e Gibraltar (46–50) | Gibraltar |
| B2 | Irlanda e Escócia (51–61) · Inglaterra e País de Gales (62–73) · Londres (74–80) | Tower Bridge |

O mundo do panorama é apertado de propósito, com as ilhas britânicas gigantes; ilhas pequenas da rota crescem e os vizinhos ficam
em creme. Sherlock e Watson esperam no mar, ao lado da Inglaterra. Depois da Índia e do Lesoto a rota desenhada para na última cidade, e o botão leva ao mapa
seguinte. A faixa e o alfinete têm o motorhome britânico (`v2/en/faixa-londres.webp` e `van-londres.webp`).

As linhas do visto ficam em `bossAttempts` com `visa: true`; `Settings` ganhou `trip`, `tripAccents` e `visasLater` (docs/06).

## Conteúdo (`src/content/en/uk/`)

- `journey.ts`: as 80 cidades. Em Londres, a ordem é Westminster, Palácio de Buckingham, Piccadilly Circus, London Eye, Catedral
  de St Paul, City e Tower Bridge. As cinco do meio mudaram de lugar, e o id acompanhou o bloco de palavras (Buckingham é
  `uk:b2:26`, London Eye é `uk:b2:25`): quem já venceu aquele chefão continua com o 🏆. Por isso ali o id não segue a ordem.
  `stories.ts`: chefões, curiosidades e fiscais. `arrivals.ts`: textos de chegada.
- `phases.ts`: junta cada cidade com as 50 palavras de uma cidade das Américas do mesmo trecho (o A1 na mesma ordem; os outros
  em outra, pelo tema).
- `sentencesA1.ts` e `sentencesA2.ts`: as frases trocadas, por card e posição.
- `cities/b1-*.ts` (uma cidade por arquivo, do B1 em diante): de qual cidade das Américas vêm as palavras, chegada, cards que só
  existem aqui, frases trocadas e falas recontadas. `stop.ts` monta a cidade; a fala que não está ali é a das Américas, na
  grafia britânica. Quem conversa no chefão é sempre o chefão britânico.
- `vocabulary.ts`: palavras que mudam dentro das outras frases (*truck* → *lorry*). `inBritish.ts`: a grafia do card inteiro.
- `senses.ts`: os cards que só existem aqui. `anchors.ts`: as âncoras sugeridas deles.
- `packs/`: `school2.ts`, `holidays2.ts` e `politics1.ts` (pacotes próprios), `cards.ts` (cards que trocam a palavra americana),
  `sentences.ts` (frases, definições e traduções recontadas) e `index.ts`, que monta a lojinha.
- `whoami/`: `places.ts` (o baralho de lugares) e `clues.ts` (pistas e respostas que mudam nos outros baralhos).
- `course.ts`: o que o app carrega, com lojinha, Coringas e Explicações na grafia britânica.

A conversa usa as palavras da cidade: quem muda a frase da lição muda também a fala que a repete (quatro palavras seguidas
iguais, três nas expressões). `content.test.ts` roda as regras gerais do conteúdo com este roteiro aberto.

O teste `british.test.ts` confere 50 palavras por cidade, três frases por card, resposta que cabe na lacuna, nenhuma grafia
americana no roteiro, IPA e tradução dos sinônimos. `trails.test.ts` confere a lojinha, o Who am I? e as Direções
(`src/directions/uk/trail.ts`). As regras do visto estão em `src/game/trips.test.ts`.

### Como adicionar cidades

1. Crie o arquivo da cidade em `cities/` e ponha-a em `cities/index.ts`, na ordem da rota.
2. Palavra que muda no Reino Unido: card novo em `words` da cidade (id novo, nunca o da americana). Rode
   `scripts/build-word-ipa.mjs` e traduza os sinônimos novos em `synonymPt.ts`.
3. História e chefão em `stories.ts`. Trecho completo entra em `READY_LEGS`.

## O que falta

- Mapa ilustrado: as posições dos alfinetes e da rota são as primeiras; faltam os rascunhos do Ronaldo sobre os mapas.
- Ao liberar para todos: tirar a trava do modo desenvolvedor em `src/language.ts` e contar no manual do app.
