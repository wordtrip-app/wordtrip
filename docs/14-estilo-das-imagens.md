# 14. Estilo e nomes das imagens

Vale para **todos os idiomas**. Aprovado pelo dono do projeto em 27/12/2026, depois de testes no Gemini. Substitui o
estilo antigo (vetor plano, formas simples, tons pastel). O dono gera as imagens; o Claude escreve os prompts.
Os mapas ilustrados têm estilo próprio e ficam fora desta regra.

**Quando refazer:** só quando o dono pedir, idioma por idioma. Cada um tem detalhes que ele passa na hora. As imagens
que já estão no app continuam lá até a nova chegar.

## O estilo

Ilustração feita à mão, rica em detalhe, como carta colecionável ou capa de livro de aventura: contorno de tinta escura
com espessura variada (grossa na silhueta, fina por dentro), pintura em camadas com luz e sombra fortes, risquinhos de
caneta nas sombras, cor viva e contrastada, materiais que parecem diferentes entre si (couro, madeira, pedra, tecido) e
cenário completo. Rosto com proporção natural para a idade, traços marcantes e expressão com intenção. Não é foto, 3D,
anime nem desenho simples de criança.

Regras de uso:
- Todo prompt repete o bloco de estilo inteiro. Uma conversa nova do Gemini para cada imagem: na mesma conversa ele
  copia o traço das anteriores.
- Nada de "simplified", "flat vector", "rounded shapes" ou "cartoon style" no texto: foi o que deixou as imagens
  simples demais.
- Sem texto, letras, números, marcas ou moldura na imagem. Nada importante fora do círculo central (80% da largura),
  porque a imagem também é cortada em círculo.
- Chefões: idades, corpos, tons de pele e humores variados, alguns com deficiência, a maioria com ar de anti-herói
  sarcástico. Sem semelhança com pessoa real ou personagem existente.
- Cidades: variar hora, clima, estação e ângulo. O veículo do idioma aparece sempre, pequeno.

### Bloco das cidades, capas e cenários

```text
ART STYLE (the most important instruction): richly detailed hand-drawn storybook illustration, like a premium collectible card or a classic adventure book cover. Confident dark-brown ink outlines of varied thickness: bold around the main shapes, fine and delicate for the inner details. Painted color in several layers, with visible brushwork, deep shadows, bright highlights and fine pen hatching in the shaded areas. Every material looks different and tactile: rock, sand, water, wood, leaves, fabric, metal. Subtle aged-paper grain.
COLOR AND LIGHT: vivid, rich, saturated colors with strong contrast between light and shadow, and one clear dramatic light source. Warm and inviting even at night, in rain, fog, storm or snow; never washed-out, pastel, muddy or gray.
It is clearly an illustration made by hand: NOT a photo, NOT 3D, NOT anime. It is also NOT flat vector art, NOT a minimalist drawing and NOT a picture for toddlers.

COMPOSITION: square illustrated travel scene, aspect ratio 1:1, filling the whole picture. The landmark is centered and clearly recognizable, with all important elements inside the central circle (about 80% of the width), because the image is also cropped into a circle. Real depth: a detailed foreground, a rich middle ground and a softer, lighter background. An expressive sky with volume.

SCENE: ...

THE VEHICLE: ... (the full description of the course's vehicle, "drawn with the same ink outlines, painted shading and level of detail as the rest of the picture")

AVOID: any text, letters, numbers, signs with writing, logos, watermark, border or frame; a second camper vehicle; people in close-up (they may appear only small, in the distance).
FINAL CHECK: ink outlines, layered painted shading, rich textures and strong contrast everywhere, including the vehicle. If any area looks flat or empty, add detail to it.
```

### Bloco dos chefões

```text
ART STYLE (the most important instruction): richly detailed hand-drawn character illustration, like a premium collectible card or a classic adventure book cover. Confident dark-brown ink outlines of varied thickness: bold around the silhouette, fine and delicate inside the face, hair, hands and clothes. Painted color in several layers, with visible brushwork, deep shadows, bright highlights and fine pen hatching in the shaded areas. Hair drawn strand by strand in flowing locks. Every material looks different and tactile: worn fabric with folds and seams, leather, metal, glass, wood. Subtle aged-paper grain.
COLOR AND LIGHT: vivid, rich, saturated colors with strong contrast between light and shadow, and one clear warm light source. Never washed-out, pastel, muddy or gray.
It is clearly an illustration made by hand: NOT a photo, NOT 3D, NOT anime. It is also NOT flat vector art, NOT a minimalist drawing and NOT a picture for toddlers.

COMPOSITION: square character portrait, aspect ratio 1:1, filling the whole picture. One single character, seen from the waist up, large, centered, facing the viewer, head fully inside the picture with some space above it, because the image is also cropped into a circle. Visible hands are well drawn.

FACE: natural proportions for the character's age, not a big cartoon head. A memorable face with strong personality: defined features, expression lines, detailed eyebrows and lips, natural blush and shadows on the skin; wrinkles that tell a story only where the age asks for them. The expression is subtle and full of intention, not a generic smile. If the character is an animal or a creature, give it the same detail and the same expressive look.

CHARACTER: ...

ATTITUDE: ...

BACKGROUND: a complete, detailed scene with real depth, drawn with thinner lines and softer colors than the character so that the character stands out: ...

AVOID: any text, letters, numbers, logos, watermark, border or frame; other people in the foreground; resemblance to any real person or to any existing movie, comic or game character.
FINAL CHECK: ink outlines, layered painted shading, rich textures and strong contrast everywhere, and a face with real expression. If any area looks flat or empty, add detail to it.
```

### Bloco dos viajantes e pets

Corpo inteiro em **fundo verde liso (#00FF00)**, nunca branco, para o recorte. Nada verde no personagem: trocar a cor do
que for verde (a bolinha do Rex ficou laranja). Para refazer um personagem que já existe, anexar a imagem atual e
começar com "Use the attached image only for who the character is. Do NOT copy its simple drawing style".

```text
ART STYLE (the most important instruction): richly detailed hand-drawn character illustration, like a premium collectible card or a classic adventure book cover. Confident dark-brown ink outlines of varied thickness: bold and closed around the silhouette, fine and delicate inside the face, hair, hands and clothes. Painted color in several layers, with visible brushwork, deep shadows, bright highlights and fine pen hatching in the shaded areas. Hair drawn strand by strand. Every material looks different and tactile: ... Vivid, rich, saturated colors with strong contrast between light and shadow.
It is clearly an illustration made by hand: NOT a photo, NOT 3D, NOT anime. It is also NOT flat vector art, NOT a minimalist drawing and NOT a picture for toddlers.

COMPOSITION: vertical image, aspect ratio 3:4. One single character, full body from the top of the head to the soles of the shoes, standing, facing the viewer in a slight three-quarter pose, centered, with generous empty margin all around. Nothing is cut off.

BACKGROUND: one flat, uniform, solid pure green (#00FF00), with no scenery, floor, shadow, texture, paper grain or gradient. Nothing green on the character, clothes or objects, and no green light on the edges.

CHARACTER: ...

POSE AND MOOD: ...

FINAL CHECK: rich ink lines, layered shading and texture on the character; a perfectly flat green background.
```

## Nomes dos arquivos

Minúsculas, sem acento, palavras separadas por hífen. A sigla é a do país do curso: `es` no espanhol, `fr` no francês,
`it` no italiano. No inglês, o dono confirma a dele.

| Imagem | Padrão | Exemplo |
|---|---|---|
| Cidade | `sigla-nº-cidade-nome` | `es-2-cidade-jericoacoara` |
| Chefão | `sigla-nº-cidade-chefao-nome` | `es-2-cidade-chefao-mestre-getulio` |
| Viajante | `sigla-nº-viajante-nome` | `es-12-viajante-maite` |
| Pet | `sigla-nº-gato ou cachorro-raça-nome` | `es-1-cachorro-yorkshire-margot` |
| Aduana | `sigla-trecho-aduana-chefao-nome` | `es-a1-aduana-chefao-graciela` |
| Chefão Final | `sigla-final-chefao-nome` | `es-final-chefao-dom-quixote` |
| Capa de pacote | `sigla-lojinha-capa-pacote` | `es-lojinha-capa-escola-2` |
| Chefão de pacote | `sigla-lojinha-chefao-nome` | `es-lojinha-chefao-martina` |
| Chefão da Autoescola e da Oficina | `app-autoescola-chefao-nome` (um só para todos os cursos) | `app-autoescola-chefao-dona-virgula` |
| Capa de baralho | `sigla-baralho-capa-baralho` | `es-baralho-capa-lugares-mundo-hispanico` |

A numeração de viajantes e pets começa em 1 em cada idioma. Estes são os nomes dos arquivos gerados; dentro do app valem
os caminhos e ids atuais (docs/08), que não mudam. As imagens no estilo novo ficam em `public/mapa/v2/` (docs/07).

## Veículo do espanhol

Jipe camper cinza-claro no estilo Defender 110. O Gemini costuma errar o snorkel, então a posição vai escrita em todo prompt:

```text
- Snorkel: one black snorkel, only on the vehicle's own RIGHT side (the passenger side; the steering wheel is on the left). It comes out of the right front fender, just behind the right front wheel arch, and goes straight up along the windshield pillar to the roof line. Seen from the front, it is on the left side of the picture; seen from behind, on the right side of the picture. In a side view with the hood pointing to the right of the picture, it is fully visible. In a side view with the hood pointing to the left, it is hidden behind the vehicle: do not draw it on the near side. Never on the driver's side, never two snorkels, never on the hood or on the rear.
```
