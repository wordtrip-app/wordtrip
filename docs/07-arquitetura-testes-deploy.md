# 07 · Arquitetura, testes e deploy

## Mapa das pastas (`src/`)

| Pasta | O que tem |
|---|---|
| `main.tsx`, `start.tsx`, `App.tsx` | entrada em dois passos (carrega o conteúdo do idioma, depois as telas), `HashRouter`, rotas, barra de baixo, migrações ao abrir |
| `testSetup.ts` | nos testes, carrega o conteúdo do idioma na primeira vez que alguém pede |
| `content/` | modelo (`types.ts`), helpers de construção (`helpers.ts`), índice (`index.ts`), trechos (`legs.ts`), países (`countries.ts`), IPA de palavras (`pronounce.ts`), tradução de sinônimos (`wordPt.ts`); `course.ts` (carrega o curso em uso); `en/`, `es/`, `fr/` e `it/` com o conteúdo de cada idioma (docs/08, 11 e 12) |
| `db/` | Dexie (`db.ts`), backup (`backup.ts`), cópias da viagem (`copies.ts`), troca de viagem (`loadBackup.ts`), ficha (`tripSummary.ts`), exportação CSV/SQL (`dataExport.ts`) |
| `study/` | FSRS e semáforo, nota, checagem de respostas, montagem das sessões, frases que mudam, dica gramatical, tipos de erro, diálogos, voz, pomodoro, tempo ativo, registro de prática |
| `game/` | km, progresso das cidades, chefões, bônus, tentativas, guarda de prova, painel (`features.ts`), nivelamento, lojinha, hotel, estatísticas, relatórios, provas, recados, 📢 quadro de avisos (`notices.ts`, `news.ts`), mini chefões das trilhas |
| `school/` | Autoescola: aulas, IPA das aulas, quiz e CNH, níveis do cadastro |
| `numbers/`, `ipa/`, `directions/`, `grammar/`, `dictation/` | as trilhas: dados, geradores de perguntas, regras de abertura; o conteúdo do espanhol fica na subpasta `es/` de cada uma |
| `workshop/` | Oficina e rival |
| `favorites/`, `explorer/`, `detour/`, `deck/`, `trip/`, `dictionary/` | favoritos, Diário (esqueleto do card), análise de texto, baralhos do Porta-luvas, Passeios, WordNet |
| `duel/`, `share/`, `recordings/`, `pictures/`, `voice/`, `audio/` | duelo e caravana, imagens para compartilhar, export de gravações (.zip), imagens do aluno nos cards, microfone, efeitos sonoros |
| `shop/store.ts` | escritas da lojinha no banco (comprar, estepes, hotel) |
| `sync/` | Google Drive: API (`drive.ts`), decisão (`plan.ts`), juntar dois aparelhos (`merge.ts`, `renumber.ts`), fluxo (`sync.ts`) |
| `screens/` | uma tela por rota |
| `components/` | peças reutilizáveis (Fold, Info, FeatureGate, Recommend, LightBadge, TrafficLight, DialoguePlayer, DictationCard, StreakCalendar…) |
| `index.css`, `theme.ts`, `longText.ts`, `dev.ts`, `release.ts`, `version.ts` | estilos, tema, justificação de texto longo, modo desenvolvedor, visual novo, versão |
| `language.ts` | idioma da viagem: lido na abertura, troca recarrega o app ([11-espanhol.md](11-espanhol.md)); `byLanguage` escolhe o que muda por curso |

`scripts/`: `build-dictionary.mjs` (gera o WordNet e abre os dicionários do espanhol, do francês e do italiano, roda no `predev`/`prebuild`),
`build-spanish-dictionary.mjs`, `build-french-dictionary.mjs` e `build-italian-dictionary.mjs` (refazem os dados desses dicionários, à mão, docs/11, docs/12 e docs/13),
`simulate-grading.ts` (compara os botões de nota com a 🧪 avaliação automática num aluno simulado;
`node scripts/simulate-grading.ts`), `build-english-ipa.mjs` (IPA da palavra em inglês dos cards de espanhol, francês e italiano), `build-french-ipa.mjs` e `build-italian-ipa.mjs` (palavras do francês e do italiano que fogem das regras de IPA, docs/12 e docs/13) e `build-word-ipa.mjs` (regenera `src/content/en/wordIpa.ts` a partir do CMU Pronouncing Dictionary;
rodar à mão quando entrarem verbos ou sinônimos novos) e `build-whoami-ipa.mjs` (o mesmo para as respostas do Who am I?).

## Padrões de código

- **Regras puras e testáveis:** módulos de `game/`, `study/` e das trilhas recebem dados e devolvem
  resultados, sem React e sem Dexie (o comentário do topo diz "Kept free of the database so it is
  easy to test"). Escritas no banco ficam em funções pequenas (`store.ts`, `saveAnswer`,
  `recordPractice`, `attempts.ts`).
- **Telas leem com `useLiveQuery`** (dexie-react-hooks), então tudo se atualiza sozinho. Dentro
  de um `useLiveQuery` o Dexie recusa gravações (`ReadOnlyError`, a tela quebra): uma função de
  leitura que às vezes grava (como o modo recuperação no `dayPlan`) usa `saveOutsideLiveQuery`
  (`study/session.ts`).
- **Constantes de regra com nome** no topo de cada módulo (`BOSS_PASS_SHARE`, `KM_SCALE`, `HOTEL`,
  `SHELVES`…). O manual do app (`src/manual/topics.ts`) importa essas constantes para não divergir.
- Transações Dexie para gravações que mexem em mais de uma tabela. Cuidado: `markExerciseDone`
  roda fora da transação da prova (`Dexie.ignoreTransaction`), senão a gravação falha.
- Nada de bibliotecas novas sem necessidade; nada que exija servidor.
- Comentários em inglês explicam o **porquê**; textos de tela em português.

## Testes

- Vitest (`npm test`), arquivos `*.test.ts` ao lado do código. Testes que usam o banco importam
  `fake-indexeddb`.
- `src/content/content.test.ts` valida todo o conteúdo: ids únicos, 50 sentidos por cidade
  publicada, 80 cidades em 4 trechos, cada exemplo com exatamente uma lacuna e resposta que é o
  lema ou uma forma dele, definição que não entrega a resposta, frases do dia a dia com 3 opções
  erradas, diálogos bem formados (falas do viajante com 3 erradas distintas, chefões com 8+ falas),
  B1 com 2+ diálogos, 2+ conversas de chefão e 8+ frases, diálogos que **repetem a frase da lição**
  (4 palavras seguidas; frase do dia a dia, 3), pacotes com 30 sentidos, verbos com formas,
  histórias de chefão em todas as cidades, 3+ frases diferentes por card (A1, A2 e B1 até a
  cidade 14). `anchors.test.ts` exige âncora sugerida para as 600 palavras do A1.
- Ao adicionar conteúdo, rode os testes: eles pegam a maioria dos erros de formato.

## Build e PWA

- `npm run build` = `tsc -b` + `vite build` (dicionário gerado antes).
- `vite-plugin-pwa` com `registerType: 'prompt'` (`src/pwa/update.ts`): com internet, a versão
  nova baixa em segundo plano e entra na próxima abertura do app (fechado de verdade) ou na hora,
  pelo aviso 🆙 "Versão nova pronta" do 📢 Quadro de avisos ("Atualizar agora" recarrega). Com o
  app aberto, confere versão nova a cada hora e sempre que ele volta à tela.
  O conteúdo é separado do código do app (`contentChunk`, em `vite.config.ts`) e **o app só lê o do idioma em uso**
  (`src/content/course.ts`): `content-*` tem o que o curso ensina (cidades, frases, pacotes, coringas) e `words-<idioma>`,
  o que várias telas usam (formas, IPA, histórias). O inglês sai em um arquivo por nível (`content-a1` a `content-b2`)
  mais `content-packs` e `content-uk` (cidades e pacotes do roteiro britânico); o espanhol, em `content-es`; o francês, em `content-fr`; o italiano, em `content-it`. O nível vem do nome do arquivo: número da
  cidade em `phases/NN-*.ts` (até 12 A1, até 24 A2, até 50 B1, depois B2) e prefixo em `examples/` e `phrases/`
  (`b2-*.ts`). Cidade nova cai no arquivo certo sozinha. Todos os idiomas são baixados na instalação, então tudo (até
  trocar de idioma) funciona offline. Limite de precache: **5 MB por arquivo** (o maior hoje, `content-es`, tem ~3,7 MB:
  se crescer, separe por nível). `strictExecutionOrder` fica ligado: sem ele o app não abre, porque os arquivos se
  importam em círculo.
  O dicionário (`data/**`) e o pdf.js ficam fora do precache. Imagens ficam em `src/assets/`
  (WebP leve; a capa `cover.webp` tem ~80 KB) e entram no precache (`webp` em `globPatterns`).
- **Quando algo quebra:** um `ErrorBoundary` (`components/ErrorBoundary.tsx`) envolve as telas
  (em `App.tsx`, zerado a cada troca de rota, com a barra de baixo funcionando) e o app inteiro
  (em `start.tsx`). Em vez de tela em branco, mostra "🛠️ Esta tela travou", o erro em uma linha e
  três botões: voltar ao início, recarregar e 🧹 Atualizar o app (`recovery/refreshApp.ts`: tira
  o service worker e os caches do app e recarrega; não mexe no IndexedDB nem no cache do
  dicionário). Se nada aparecer em 15 s (código do app que nem carregou, banco que não abre), o
  `index.html` mostra sozinho "🛠️ O WordTrip não abriu" com o mesmo botão, em JavaScript puro.
- Manifesto em português, `start_url` e `scope` iguais ao `base` (`/wordtrip/`, ou a variável
  `BASE_PATH`). Ícones em `public/icons/` (alfinete de mapa com o motorhome, gerados de uma imagem 2048 px) e `public/favicon.png`.
- **Visual novo × ferramentas de teste:** três perguntas separadas. `useNewLook` (`src/release.ts`): mostra o mapa ilustrado, as
  imagens, os viajantes desenhados e o roteiro britânico; liberado para todos (`RELEASED`; voltar para `false` esconde tudo de novo,
  menos os pacotes). `useDevTools` (`src/dev.ts`): travas abertas, compra grátis e respostas à vista; some com "Ver
  como todos vão ver". `useDevMode`: perfil de teste, simulador, pacotes em preparo (`devOnly`) e os idiomas em construção, que continuam presos a ele.
- Imagens do 🗺️ Mapa ilustrado em `public/mapa/` (webp: os mapas; em `public/mapa/uk/`, os do roteiro britânico; em `public/mapa/es/`, os mapas, as cidades e os chefões do espanhol). O estilo novo (docs/14) fica em
  `public/mapa/v2/`: a rota US (`cidades/NN.webp`, `chefoes/NN.webp`, `chefoes/aduana-a1.webp`…, `chefoes/tio-sam.webp`, 480×480),
  pacotes da lojinha (com pastas por idioma para `COURSE_PACKS`), personagens, capas, baralhos,
  porta-luvas, álbum e cenários, mais uma pasta por idioma (`en/`, `es/`, `fr/`, `it/`) com capa do Início, faixa do mapa, foto
  de família e veículo no alfinete. O teste ao lado de
  `components/pictures.ts` confere se cada arquivo existe. O ícone 3D do veículo de cada idioma é
  `src/assets/vehicle-<idioma>.webp` (`vehicle-uk.webp` no roteiro britânico). As imagens ilustradas ficam fora do precache (`globIgnores`) e são guardadas no cache `wordtrip-mapa` (até 1.500; uma viagem do inglês tem uns 700) na
  primeira vez que aparecem (`runtimeCaching`, CacheFirst). Por isso **imagem alterada ganha nome
  novo** (ex.: `b1b-v2.webp`): com o mesmo nome, o celular continua mostrando a antiga do cache.
- Links compartilhados usam a própria origem do app (`APP_URL` em `share/cards.ts`), então seguem o
  site se ele mudar de endereço.

## Deploy (GitHub Pages)

- `.github/workflows/deploy.yml`: em todo push e PR roda `npm ci`, lint, testes e build (Node 22).
  Só na `main` publica o `dist/` no GitHub Pages (Pages configurado com *Source: GitHub Actions*).
- Endereço: `https://wordtrip-app.github.io/wordtrip/` (organização `wordtrip-app`; até a
  1.37 era `ronaldogmascher.github.io`, que deixou de funcionar). Mudar conta ou repositório muda o
  domínio, e o IndexedDB não vai junto (o aluno precisa do seguro ou do Drive), além de exigir a
  nova origem no cliente OAuth (docs/06).

## Versão e fluxo de trabalho

- `src/version.ts`: `APP_VERSION` (mostrada no fim de Ajustes). Subir o minor a cada rodada que
  chega ao celular e acrescentar uma linha no topo do `CHANGELOG.md` (raiz do repositório), com
  o tipo da versão: Novidade, Melhoria, Correção ou Conteúdo.
- `docs/10-proximos-passos.md`: o que falta fazer; item feito sai de lá no mesmo PR.
- O dono faz o merge dos PRs e testa no celular. Um PR por assunto; conteúdo de cidades em lotes
  (até 4 cidades por PR). Não começar a próxima etapa sem pedido explícito.
- PRs empilhados: depois que o anterior entra, troque a base para `main` antes do merge.
- Todo PR que muda regra atualiza `docs/` e, se for visível, o manual do app (`src/manual/topics.ts`) (ver `CLAUDE.md`).
