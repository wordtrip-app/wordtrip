import { block, why, type Explanations } from './helpers.ts'

// The wildcard verb make.
export const wild_make: Explanations = {
  'en:make:v:2': why('**Make** cria um resultado; **do** é a tarefa em si.',
    block('Make ou do?', 'Os dois são "fazer"', [['**make** a mistake', 'cometer um erro'], ['**make** a phone call', 'fazer uma ligação'], ['**do** the dishes', 'lavar a louça']])),
  'en:make:v:3': why('O verbo seguinte vem sem to: **make me cry**. Na passiva o to volta.'),
  'en:make:v:4': why('Também **earn**. **Make a living** é ganhar a vida.'),
  'en:make:v:5': why('Pessoa + adjetivo: **make me happy**. Não se usa **let** nem **leave** aqui.'),
  'en:make:v:6': why('O it é obrigatório: **We made it!** é "conseguimos!".'),
  'en:make:v:7': why('Sempre no plural: **make friends**, mesmo com uma pessoa só.'),
  'en:make-up:v:1': why('O it vai no meio: **make it up**. Maquiagem é **makeup**, junto.'),
  'en:make-up:v:2': why('Vai com with. **Kiss and make up** é beijar e fazer as pazes.'),
  'en:make-up-for:v:1': why('**I\'ll make it up to you** é "vou te compensar".'),
  'en:make-out:v:1': why("Vai com can: **can't make out**. EUA: na gíria, é beijar muito."),
  'en:make-fun-of:v:1': why('O alvo vem depois do of. **Have fun** é se divertir.'),
  'en:make-sense:v:1': why('Sem a: **It makes sense.** **Have sense** não serve aqui.'),
  'en:make-room:v:1': why('Aqui **room** é espaço, sem a. **A room** é um quarto.'),
}
