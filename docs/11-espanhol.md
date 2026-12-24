# 11 · Curso de espanhol (em construção)

Segundo idioma do WordTrip, ensinado **a partir do português**. Mesmo prédio, outra decoração: mesmos
cards, FSRS, chefões, Autoescola e Painel, com conteúdo próprio. Hoje existe a **base do código e a
cidade 1**, só no modo desenvolvedor. Cidade nova só com ordem do dono do projeto.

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
- **Personagens:** os 21 viajantes atuais mais 3 novos, divididos em 12 por curso, e 3 cachorros e
  3 gatos para cada um, com as descrições ajustadas à viagem. Começar o segundo idioma libera as duas
  turmas nos dois cursos. Ainda não feito.
- **Veículo:** cada idioma tem o seu. O do inglês é o motorhome original; o do espanhol, um jipe
  camper no estilo de um Defender 110, sem marca nem logotipo. Ainda não feito.
- **Ponte entre idiomas:** a base é sempre o português; cada card guarda a palavra em inglês
  (`english`), mostrada em "Mais sobre a palavra". Francês e alemão seguirão o mesmo modelo.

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
- Página que ainda não tem conteúdo em espanhol fica dentro de `EnglishOnly` (`App.tsx`), que mostra
  "🚧 Em preparo". Ao criar o conteúdo, tire a página de lá. Enquanto não há Autoescola em espanhol,
  a CNH conta como tirada e a prova de nivelamento não é oferecida.

## Conteúdo (`src/content/es/`)

| Arquivo | O que tem |
|---|---|
| `journey.ts` | as 80 cidades; `SHIPPED` diz quantas de cada trecho já têm palavras |
| `stories.ts` | chefão e curiosidade (pt/es) de cada cidade, fiscais das Aduanas, Chefão Final |
| `phases/NN-*.ts` | as 50 palavras de cada cidade, com `spanishSense('A1')` e `x(...)` de `helpers.ts` |
| `verbs.ts` | conjugador: regras dos regulares e, por verbo, só o que foge delas |
| `forms.ts` | plural, feminino, forma curta (buen) e a forma pedida pela frase |
| `ipa.ts` | IPA gerado da grafia: latino (z = s) e da Espanha (z = θ) |

- **Ids:** `es:<palavra>:<classe>:<n>`, sem acentos e com ñ → nh (`es:anho:n:1`). Nunca mudam.
- **Card:** definição simples em espanhol (sem a resposta nem um sinônimo dela), tradução, 3 frases em
  pessoas ou formas diferentes, sinônimos e antônimo com a tradução, `gender` nos substantivos,
  `english`, e uma nota curta quando há falso amigo, som ou regra que engana o brasileiro.
- **Opções erradas** saem sozinhas, na mesma forma e no mesmo gênero. Escreva `wrong` à mão em
  pronomes, conjunções e preposições, e no feminino de um substantivo (amiga).
- **Verbo novo** (mesmo só como sinônimo) entra em `VERBS`, em `verbs.ts`; `{}` se for regular.

### Como adicionar uma cidade

1. `phases/NN-<cidade>.ts` com 50 sentidos; importe em `content/index.ts` (`spanishPhases`).
2. Some 1 ao trecho em `SHIPPED` (`journey.ts`) e escreva a história em `stories.ts`.
3. Rode os testes (`es/spanish.test.ts` confere quantidade, formas, opções e respostas escondidas).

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

## O que falta

Cidades 2 a 80 · Autoescola (IPA, gramática, números, direções, coringas, ditado) · Diário, Porta-luvas,
Oficina, Caravana e Rádio em espanhol · lojinha · mapa ilustrado, postais e retratos · turma nova ·
escolha do idioma no cadastro para todos · dicionário espanhol offline (hoje só conhece as palavras do
curso; as outras abrem o Google Tradutor ou o Wiktionary) · manual e dicas próprios · carregar só o
conteúdo do idioma em uso, quando o arquivo do espanhol crescer.
