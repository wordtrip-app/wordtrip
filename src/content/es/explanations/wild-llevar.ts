import { block, why, type Explanations } from './helpers.ts'

// The wildcard verb llevar.
export const wild_llevar: Explanations = {
  'es:llevar:v:2': why('Conta o tempo até agora.',
    block('Estar há tanto tempo', 'Sem igual em português.', [['**Llevo** un año aquí.', 'Estou aqui há um ano.'], ['**Lleva** dos horas durmiendo.', 'Está dormindo há duas horas.']])),
  'es:llevar:v:3': why('É o que há dentro da comida: **¿lleva cebolla?** é a pergunta de quem tem alergia. **Sin** é "sem".'),
  'es:llevar:v:4': why('É o tempo que uma coisa toma: **me llevó tres días**. Também **tardar**: **tardo una hora en llegar**.'),
  'es:llevar:v:5': why('É cuidar de negócio, casa ou contas: **lleva la tienda con su hermana**. **¿Cómo lo llevas?** é "como vai indo?".'),
  'es:llevarse:v:1': why('É tirar dali.',
    block('Llevar ou llevarse?', 'O **se** mostra que a coisa sai do lugar.', [['**Lleva** gafas.', 'Ele usa óculos.'], ['**Se llevó** mis gafas.', 'Ele levou meus óculos embora.']])),
  'es:llevarse-bien:expr:1': why('O contrário é **llevarse mal**. Vai com **con**: **me llevo bien con mi suegra**. Simpatia à primeira vista é **caer bien**.'),
  'es:llevar-puesto:expr:1': why('Combina com a roupa: **llevo puesta la camisa**, **llevo puestos los guantes**. Só **llevar** também serve.'),
  'es:llevarse-un-susto:expr:1': why('**Me llevé un susto** é "levei um susto". Dar um susto em alguém é **darle un susto**.'),
  'es:llevarse-una-sorpresa:expr:1': why('É a surpresa que se recebe, boa ou ruim: **me llevé una sorpresa**. **Sorpresa** leva **o** no começo.'),
  'es:llevar-la-contraria:expr:1': why('É discordar por gosto: **me lleva siempre la contraria**. Quem faz isso é **llevacontraria**, na Colômbia.'),
  'es:llevar-a-cabo:expr:1': why('É formal, igual a **realizar**: **llevaron a cabo el proyecto**. **Cabo** aqui é o fim.'),
  'es:llevar-en-la-sangre:expr:1': why('É talento de família: **lleva la música en la sangre**. **Sangre** é feminina: **la sangre**. O inglês usa a mesma imagem.'),
  'es:llevarse-la-palma:expr:1': why('A **palma** era o prêmio dos vencedores em Roma. Quase sempre é irônico: **su excusa se lleva la palma**.'),
  'es:llevar-las-de-perder:expr:1': why('Vai no feminino plural, sem dizer o nome. **Llevas las de perder** é "você vai perder". O contrário é **las de ganar**.'),
}
