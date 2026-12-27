import { block, why, type Explanations } from './helpers.ts'

// The wildcard verb have.
export const wild_have: Explanations = {
  'en:have:v:2': why('Refeição vai com have: **have lunch**. **Eat** é o ato de comer.'),
  'en:have:v:3': why('Dor e doença são com have, e não be.',
    block('Ter, e não estar', 'Em inglês, você tem a dor', [['I **have** a headache.', 'Estou com dor de cabeça.'], ['I **have** a cold.', 'Estou resfriado.']])),
  'en:have:v:4': why('Também **throw a party**. Reunião: **have a meeting**. Nunca **make a party**.'),
  'en:have:v:5': why('EUA: também **take a shower**. Reino Unido: mais **have a shower**.'),
  'en:have:v:6': why("**She had a baby** é que o bebê nasceu. **She's having a baby** é que está grávida."),
  'en:have-to:v:1': why('O v soa f: "**HÉF**-tu". **Don\'t have to** é não precisar.',
    block("Don't have to ou must not?", 'Não precisa ou não pode?', [["You **don't have to** go.", 'Você não precisa ir.'], ['You **must not** go.', 'Você não pode ir.']])),
  'en:have-got:v:1': why("Quase sempre curto: **I've got** a car. A pergunta é **Have you got…?**"),
  'en:have-got-to:v:1': why('Na fala, vira **gotta**. **You\'ve got to see this!** é "você tem que ver!".'),
  'en:have-a-look:v:1': why('Vai com at. EUA: mais **take a look**.'),
  'en:have-a-go:v:1': why('É do Reino Unido. EUA: **give it a try**. Vai com at.'),
  'en:have-a-seat:v:1': why('É mais gentil que **Sit down**, que soa como ordem.'),
  'en:have-a-word:v:1': why('Vai com with. No plural, muda: **have words** é discutir.'),
}
