import { block, why, type Explanations } from './helpers.ts'

// The wildcard verb come.
export const wild_come: Explanations = {
  'en:come:v:2': why('Quem fala vai junto: **Come with me.** Por isso **I\'m coming!** é "já vou!".',
    block('Come ou go?', '"Já vou" é com come', [["**I'm coming**!", 'Já vou!'], ['I have to **go**.', 'Tenho que ir.']])),
  'en:come:v:3': why('**Where do you come from?** é a origem. No momento: **Where are you coming from?**'),
  'en:come:v:4': why('Vai com in: **It comes in** blue. É frase de loja.'),
  'en:come:v:5': why('Sem the no lugar: **come first**, **come last**.'),
  'en:come:v:6': why('Serve para data e estação: **Summer is coming.**'),
  'en:come-in:v:1': why('Quem está dentro diz **Come in**. Quem está fora diz **go in**.'),
  'en:come-on:v:1': why('O tom muda tudo: anima, apressa ou reclama.'),
  'en:come-back:v:1': why('É voltar para onde está quem fala. O nome é **comeback**, a volta por cima.'),
  'en:come-up-with:v:1': why('São três partes sempre juntas: **come up with** an idea.'),
  'en:come-across:v:1': why('É sem procurar. Também é a impressão que se passa: **He comes across as** shy.'),
  'en:come-over:v:1': why('É a frase para convidar para casa: **Come over tonight!**'),
  'en:come-out:v:1': why('Também é assumir-se gay: **She came out.** O sol também **comes out**.'),
  'en:come-true:v:1': why('Quem se realiza é o sonho: **My dream came true.** Também é adjetivo: **a dream come true**.'),
}
