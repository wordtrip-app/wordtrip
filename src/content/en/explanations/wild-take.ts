import { block, why, type Explanations } from './helpers.ts'

// The wildcard verb take.
export const wild_take: Explanations = {
  'en:take:v:2': why('Transporte vai com take: **take the bus**. Pegar alguém é **pick up**.'),
  'en:take:v:3': why('O it começa: **It takes** an hour.',
    block('Como se monta', 'It + take + pessoa + tempo', [['**It takes** ten minutes.', 'Leva dez minutos.'], ['**It took me** two days.', 'Levei dois dias.']])),
  'en:take:v:4': why('Remédio é com take, mesmo líquido. **Drink** é para bebidas.'),
  'en:take:v:5': why('É a pergunta do caixa: **Do you take cards?**'),
  'en:take:v:6': why("Vai com can't: **I can't take it anymore!**"),
  'en:take:v:7': why('**Take** é levar para lá; **bring**, trazer para cá.',
    block('Take ou bring?', 'Levar ou trazer?', [['**Take** me home.', 'Leve-me para casa.'], ['**Bring** me some water.', 'Traga-me um pouco de água.']])),
  'en:take:v:8': why('**Take a test** é fazer a prova. Passar é **pass**.',
    block('Take ou pass?', 'Fazer ou ser aprovado?', [['I **took** the test.', 'Fiz a prova.'], ['I **passed** the test.', 'Passei na prova.']])),
  'en:take-after:v:1': why('Só para parente mais velho. Parecer-se com qualquer um é **look like**.'),
  'en:take-back:v:1': why('**I take it back!** é "retiro o que disse!".'),
  'en:take-out:v:1': why('Também é levar para sair. EUA: **takeout** é a comida para viagem.'),
  'en:take-apart:v:1': why('O contrário é **put together**. O it vai no meio.'),
  'en:take-down:v:1': why('Também é tirar da parede ou do ar. Anotar é ainda **write down**.'),
  'en:take-on:v:1': why('Também é enfrentar: **take on** the champion.'),
  'en:take-over:v:1': why('Vai com from: **take over from** alguém. O nome é **takeover**.'),
  'en:take-away:v:1': why('Reino Unido: **takeaway** é a comida para viagem. Na conta, é menos.'),
}
