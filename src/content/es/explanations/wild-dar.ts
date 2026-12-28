import { block, why, type Explanations } from './helpers.ts'

// The wildcard verb dar.
export const wild_dar: Explanations = {
  'es:dar:v:2': why('Vai no plural, sem dizer quem: **¿qué dan hoy en la tele?** Na Espanha também **echar** ou **poner**.'),
  'es:dar:v:3': why('O verbo combina com a hora: **dio la una**, **dieron las tres**. **Al dar las doce** é "ao bater a meia-noite".'),
  'es:dar:v:4': why('Vai com **a**: **la ventana da al mar**, **el cuarto da a la calle**. É para onde a janela ou a porta se abre.'),
  'es:dar-un-paseo:expr:1': why('Também **dar una vuelta**. **Pasear al perro** é passear com o cachorro. **Paseo** leva **s**, não "ss".'),
  'es:dar-las-gracias:expr:1': why('Vai com artigo e com **por**: **le di las gracias por todo**. ⚠️ Dizer só **dar gracias** é mais de igreja.'),
  'es:dar-miedo:expr:1': why('O verbo combina com o que assusta: **me dan miedo las arañas**. Ter medo é **tener miedo**.'),
  'es:dar-de-comer:expr:1': why('Vai com **a**: **dar de comer al gato**. Também **dar de beber**. Não leva nenhum objeto depois de **comer**.'),
  'es:dar-clase:expr:1': why('É do professor. ⚠️ Na Espanha, o aluno também **da clase**. Na América, **dar clases**, no plural.'),
  'es:dar-igual:expr:1': why('Vai com **me, te, le**: **me da igual**, "tanto faz". Também **me da lo mismo**. Mais seco: **¿y a mí qué?**'),
  'es:dar-pena:expr:1': why('É dar dó.',
    block('Pena ou vergonha?', '⚠️ No México, na Colômbia e na América Central, é vergonha.', [['Me **da pena** el perro.', 'Tenho dó do cachorro.'], ['Me **da pena** cantar.', 'Tenho vergonha de cantar. (México)']])),
  'es:dar-verguenza:expr:1': why('O verbo combina com a coisa: **me dan vergüenza mis fotos**. **Vergüenza ajena** é a vergonha alheia.'),
  'es:darse-prisa:expr:1': why('É **darse**, com o reflexivo: **¡date prisa!** Na América se diz mais **apurarse**: **¡apúrate!**'),
  'es:darse-una-ducha:expr:1': why('Num verbo só, **ducharse** na Espanha e **bañarse** em boa parte da América. ⚠️ **Ducha** é o chuveiro.'),
  'es:dar-con:expr:1': why('É achar depois de procurar: **por fin di con la llave**. Nada a ver com "dar com a porta na cara".'),
  'es:dar-a-conocer:expr:1': why('É formal, de notícia. O que se anuncia vai depois: **dieron a conocer los resultados**.'),
  'es:darse-por-vencido:expr:1': why('Muda com a pessoa: **me doy por vencida**, para mulher. Também **rendirse**. **¿Te rindes?** é "desiste?".'),
}
