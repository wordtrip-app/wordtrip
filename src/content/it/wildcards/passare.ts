import type { WildcardChallenge } from '../../types.ts'
import { why } from '../helpers.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · passare.

export const passareChallenge: WildcardChallenge = {
  id: 'it:wild:passare',
  verb: 'passare',
  about: 'Passar o sal, passar em casa, passar de moda: quase igual ao português, até a hora em que não é.',
  fromRoute: [
    fromRoute('it:passare:v:1', [
      ['Il fiume ____ sotto il ponte vecchio.', 'passa', 'O rio passa embaixo da ponte velha.'],
      ['Dove avete ____ le vacanze?', 'passato', 'Onde vocês passaram as férias?', 'pp'],
      ['Con te il tempo ____ in fretta.', 'passa', 'Com você o tempo passa depressa.'],
    ]),
  ],
  senses: [
    wild('passare', 'A2', 'passar, entregar', 'to pass, to hand', 'dare una cosa a chi è vicino', 'dar uma coisa a quem está perto', [
      ["Mi ____ l'olio, per favore?", 'passi', 'Você me passa o azeite, por favor?'],
      ['Le ____ subito il direttore, signora.', 'passo', 'Já lhe passo o diretor, senhora.'],
      ['Ha ____ la palla al portiere.', 'passato', 'Ele passou a bola para o goleiro.', 'pp'],
    ], why('Vale na mesa e no telefone: **mi passi Anna?**, "você me passa a Anna?".'), { n: 2 }),
    wild('passare', 'A2', 'dar uma passada (na casa de)', 'to drop by', 'fermarsi poco tempo in un posto o da una persona', 'parar pouco tempo num lugar ou na casa de alguém', [
      ['Stasera ____ da te a portarti il libro.', 'passo', 'Hoje à noite dou uma passada na sua casa para levar o livro.'],
      ['Il postino ____ verso le dieci.', 'passa', 'O carteiro passa por volta das dez.'],
      ['Puoi ____ in panetteria?', 'passare', 'Você pode dar uma passada na padaria?', 'inf'],
    ], why('Com pessoa, **da**: **passo da Marco**. Com lugar, **in** ou **a**: **passo in banca**.'), { n: 3 }),
    wild('passare', 'B1', 'sarar, passar (dor)', 'to go away (pain)', 'finire, detto di un dolore o di un sentimento', 'acabar, dito de uma dor ou de um sentimento', [
      ['Ti è ____ il mal di testa?', 'passato', 'Passou a sua dor de cabeça?', 'pp'],
      ["Bevi un po' d'acqua e il singhiozzo ____.", 'passa', 'Beba um pouco de água e o soluço passa.'],
      ["Tra un'ora la rabbia mi ____.", 'passerà', 'Daqui a uma hora a raiva vai passar.', 'f'],
    ], why("Aqui o passado é com **essere**: **mi è passata la febbre**. Com tempo gasto, **avere**: **ho passato un'ora**."), { n: 4 }),
    wild('passare un esame', 'A2', 'passar numa prova', 'to pass an exam', "avere un buon risultato a scuola o all'università", 'ter um bom resultado na escola ou na faculdade', [
      ['Se ____, offro io!', 'passo un esame', 'Se eu passar numa prova, eu pago!'],
      ['Per ____ bisogna studiare.', 'passare un esame', 'Para passar numa prova é preciso estudar.', 'inf'],
      ['Ho ____ difficilissimo!', 'passato un esame', 'Passei numa prova dificílima!', 'pp'],
    ], why('Sem preposição: **ho passato l\'esame**, e não "nell\'esame". O contrário é **essere bocciato**.')),
    wild('passare la notte in bianco', 'B1', 'passar a noite em claro', 'to have a sleepless night', 'non dormire fino al mattino', 'não dormir até de manhã', [
      ['Prima degli esami io ____.', 'passo la notte in bianco', 'Antes das provas eu passo a noite em claro.'],
      ['Abbiamo ____ per colpa di una zanzara.', 'passato la notte in bianco', 'Passamos a noite em claro por culpa de um pernilongo.', 'pp'],
      ['Con un neonato capita di ____.', 'passare la notte in bianco', 'Com um recém-nascido acontece de passar a noite em claro.', 'inf'],
    ], why('A noite do português é **clara**; a do italiano é **bianca**, branca. O cheque também: **assegno in bianco**.')),
    wild("passare l'aspirapolvere", 'A2', 'passar o aspirador', 'to vacuum', 'pulire il pavimento con una macchina che prende la polvere', 'limpar o chão com uma máquina que pega a poeira', [
      ['Quando mio marito ____, il gatto scappa.', "passa l'aspirapolvere", 'Quando o meu marido passa o aspirador, o gato foge.'],
      ['Chi vuole ____ oggi?', "passare l'aspirapolvere", 'Quem quer passar o aspirador hoje?', 'inf'],
      ['Ho ____ anche sotto il letto.', "passato l'aspirapolvere", 'Passei o aspirador até debaixo da cama.', 'pp'],
    ], why("**L'aspirapolvere** é o que aspira **la polvere**, o pó. Não muda no plural: **gli aspirapolvere**.")),
    wild('passare di moda', 'B1', 'sair de moda', 'to go out of fashion', 'non piacere più alla gente', 'não agradar mais às pessoas', [
      ['Il nero non ____ mai.', 'passa di moda', 'O preto nunca sai de moda.'],
      ['I baffi sono ____ e poi tornati.', 'passati di moda', 'O bigode saiu de moda e depois voltou.', 'pp'],
      ['Queste scarpe possono ____ in un mese.', 'passare di moda', 'Estes sapatos podem sair de moda em um mês.', 'inf'],
    ], why('Estar na moda é **essere di moda** ou **andare di moda**.')),
    wild('passare per la testa', 'B1', 'passar pela cabeça', "to cross one's mind", "venire in mente all'improvviso", 'vir à mente de repente', [
      ['Che cosa ti ____?', 'passa per la testa', 'O que se passa na sua cabeça?'],
      ['Non mi è mai ____ di venderla.', 'passato per la testa', 'Nunca me passou pela cabeça vendê-la.', 'pp'],
      ['Dico tutto quello che mi può ____.', 'passare per la testa', 'Digo tudo o que pode me passar pela cabeça.', 'inf'],
    ], why('Bravo, **Che cosa ti passa per la testa?** é "o que deu em você?".')),
    wild('passare la parola', 'B1', 'dar a palavra (a outro)', 'to hand over (the floor)', 'lasciare parlare un altro', 'deixar outro falar', [
      ['Adesso io ____ alla mia collega.', 'passo la parola', 'Agora passo a palavra à minha colega.'],
      ['Prima di ____, un ultimo dato.', 'passare la parola', 'Antes de passar a palavra, um último dado.', 'inf'],
      ['Ha ____ al sindaco troppo presto.', 'passato la parola', 'Ele passou a palavra ao prefeito cedo demais.', 'pp'],
    ], why('Tom de reunião e de casamento. Espalhar uma notícia é **spargere la voce**.')),
    wild('passare col rosso', 'B1', 'furar o sinal vermelho', 'to run a red light', 'non fermarsi al semaforo', 'não parar no semáforo', [
      ['In bici lui ____ sempre.', 'passa col rosso', 'De bicicleta ele sempre fura o sinal.'],
      ['Ho ____ e ho preso una multa.', 'passato col rosso', 'Furei o sinal vermelho e levei uma multa.', 'pp'],
      ['È pericoloso ____.', 'passare col rosso', 'É perigoso furar o sinal vermelho.', 'inf'],
    ], why('**Col** é **con il** na fala. As cores do semáforo: **rosso**, **giallo** e **verde**.')),
    wild('passare sopra', 'B2', 'relevar, deixar para lá', 'to let slide', 'decidere di non dare importanza a un errore', 'decidir não dar importância a um erro', [
      ['Per questa volta ci ____.', 'passo sopra', 'Desta vez eu relevo.'],
      ['Mia madre non ____ a niente.', 'passa sopra', 'Minha mãe não releva nada.'],
      ['Ho deciso di ____ alla sua battuta.', 'passare sopra', 'Decidi relevar a piada dele.', 'inf'],
    ], why('Muito usado com **ci**: **ci passo sopra**, "deixo para lá".')),
    wild('passare al setaccio', 'B2', 'passar o pente-fino', 'to comb through', 'controllare tutto con molta attenzione', 'verificar tudo com muita atenção', [
      ['La polizia ____ il quartiere.', 'passa al setaccio', 'A polícia passa o pente-fino no bairro.'],
      ['Ho ____ la casa per trovare un orecchino.', 'passato al setaccio', 'Passei o pente-fino na casa para achar um brinco.', 'pp'],
      ['Dobbiamo ____ i conti.', 'passare al setaccio', 'Precisamos passar o pente-fino nas contas.', 'inf'],
    ], why('**Il setaccio** é a peneira: o italiano peneira, o brasileiro penteia.')),
  ],
}
