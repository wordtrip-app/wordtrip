import { block, why, type Explanations } from './helpers.ts'

// The wildcard verb hacer.
export const wild_hacer: Explanations = {
  'es:hacer:v:2': why('É o tempo que faz.',
    block('Hacer, nunca ser nem estar', 'Chuva e neve têm verbo próprio.', [['**Hace** mucho sol.', 'Está muito sol.'], ['**Llueve** y **nieva**.', 'Chove e neva.']])),
  'es:hacer:v:3': why('Sempre no singular: **hace tres años**, nunca "hacen".',
    block('Há quanto tempo', 'O tempo vem depois.', [['**Hace** un mes que fumo.', 'Faz um mês que fumo.'], ['Llegó **hace** dos horas.', 'Chegou há duas horas.']])),
  'es:hacer-falta:expr:1': why('O verbo combina com o que falta: **hace falta una silla**, **hacen falta dos sillas**. Com pessoa: **me haces falta**.'),
  'es:hacer-caso:expr:1': why('Vai com **a**: **hazle caso a tu madre**. ⚠️ **Caso** aqui é atenção. **Ni caso** é "não dê bola".'),
  'es:hacer-una-pregunta:expr:1': why('Pergunta se faz com **hacer**.',
    block('Pedir ou preguntar?', 'Informação ou coisa?', [['**Pregunto** la hora.', 'Pergunto as horas.'], ['**Pido** la cuenta.', 'Peço a conta.']])),
  'es:hacer-la-maleta:expr:1': why('O contrário é **deshacer la maleta**. No México também se diz **empacar**; na Argentina, **hacer la valija**.'),
  'es:hacer-ejercicio:expr:1': why('Vai sem artigo. **Ejercicio** também é o da escola: **hacer los ejercicios**. O **j** raspa.'),
  'es:hacer-danho:expr:1': why('É dor ou mal: **me hace daño el queso**, "queijo me faz mal". Machucar-se é **hacerse daño**.'),
  'es:hacer-trampa:expr:1': why('Vai no singular, sem artigo; na Espanha, também **hacer trampas**. Quem faz é **tramposo**. **Trampa** também é armadilha.'),
  'es:hacer-ilusion:expr:1': why('É da Espanha.',
    block('Falso amigo', 'Nada de ilusão.', [['Me **hace ilusión** verte.', 'Estou animado para ver você.'], ['Me **emociona** verte.', 'O mesmo, na América.']])),
  'es:hacer-como-si:expr:1': why('Vai com **que** também: **hacer como que**. Depois de **como si** o verbo muda: **como si no me viera**.'),
  'es:hacerse:v:1': why('É virar por decisão ou aos poucos: **se hizo médica**, **se hizo rico**. Para humor que passa, **ponerse**.'),
  'es:hacerse-tarde:expr:1': why('O sujeito é a hora: **se hace tarde**. Com pessoa: **se me hizo tarde**, "perdi a hora".'),
  'es:hacerse-cargo:expr:1': why('Vai com **de**: **yo me hago cargo de la cena**. ⚠️ **Cargo** também é o posto no trabalho.'),
  'es:hacer-el-ridiculo:expr:1': why('Leva acento no **DÍ**. **¡Qué ridículo!** é "que mico!". Com **me**: **no me hagas hacer el ridículo**.'),
  'es:hacerse-el-tonto:expr:1': why('Muda com a pessoa: **hacerse la tonta**, para mulher. Também **hacerse el loco** e **hacerse el sueco**.'),
}
