import { block, why, type Explanations } from './helpers.ts'

// The wildcard verb poner.
export const wild_poner: Explanations = {
  'es:poner:v:2': why('É ligar para ouvir ou ver.',
    block('Ligar tem vários verbos', 'Som, luz e telefone.', [['**Pon** la radio.', 'Ligue o rádio.'], ['**Enciende** la luz.', 'Acenda a luz.']])),
  'es:poner:v:3': why('É da Espanha: **aquí pone "cerrado"**, "aqui está escrito". Na América, **dice**: **¿qué dice el cartel?**'),
  'es:poner:v:4': why('É dos bares da Espanha: **¿me pones un café?** Na América, **¿me da un café?** ou **¿me regala…?**, na Colômbia.'),
  'es:ponerse:v:1': why('É reflexivo: **me pongo el abrigo**, com **el**, não "meu". O contrário é **quitarse**: **me quito los zapatos**.'),
  'es:ponerse:v:2': why('É mudança que passa logo.',
    block('Ficar tem vários verbos', 'Depende de como e de quanto dura.', [['**Se puso** nervioso.', 'Ficou nervoso.'], ['**Se quedó** solo.', 'Ficou sozinho.'], ['**Se hizo** rico.', 'Ficou rico.']])),
  'es:poner-la-mesa:expr:1': why('O contrário é **quitar la mesa** ou **recoger la mesa**. ⚠️ **La mesa**, sempre com artigo.'),
  'es:ponerse-de-pie:expr:1': why('Na América se diz mais **pararse**. ⚠️ Na Espanha, **pararse** é só "parar". Já de pé, **estar de pie**.'),
  'es:ponerse-a:expr:1': why('É começar de repente, com quase qualquer verbo: **se puso a llover**. Também **echarse a**, com poucos.'),
  'es:poner-atencion:expr:1': why('É mais da América; na Espanha, **prestar atención**. Vai com **a**: **pon atención a la maestra**.'),
  'es:poner-una-multa:expr:1': why('Quem leva diz **me pusieron una multa**. Também **multar**. ⚠️ Não se diz "tomar" uma multa.'),
  'es:ponerse-de-acuerdo:expr:1': why('É reflexivo: **nos pusimos de acuerdo**. Vai com **con** e com **en**. Já combinado, **estar de acuerdo**.'),
  'es:poner-excusas:expr:1': why('É criticar quem se justifica: **siempre pone excusas**. ⚠️ Pedir desculpas é **pedir perdón**.'),
  'es:poner-en-marcha:expr:1': why('É da máquina e do projeto. **Marcha** também é a do carro. **Ya está en marcha** é "já está funcionando".'),
  'es:poner-a-prueba:expr:1': why('É igual ao português. Vai com **a** de pessoa: **puso a prueba a su novio**. **Prueba** é a prova. O inglês diz igual.'),
  'es:poner-los-pelos-de-punta:expr:1': why('É de medo ou emoção: **se me ponen los pelos de punta**. O arrepio da pele é **la piel de gallina**.'),
  'es:ponerse-las-pilas:expr:1': why('Ao pé da letra, "colocar as pilhas". É informal, em todos os países: **¡ponte las pilas!**'),
}
