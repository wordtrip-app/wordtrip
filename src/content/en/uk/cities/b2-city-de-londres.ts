import { phase78 } from '../../phases/78-wall-street.ts'
import { senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// City de Londres (B2): the words of Wall Street, told here.

const card = senseAt('B2')

export const cityDeLondres: Stop = {
  from: phase78,
  arrival: 'Prédios de vidro com apelido de comida, igrejas espremidas no meio e gente andando muito rápido. Na City, o centro financeiro de Londres, o vocabulário de hoje é de ações, bancos e risco.',
  words: {
    'en:stock:n:1': explained(card('share', 'noun', 'ʃɛr', 'ʃeə', {
      n: 1,
      definition: 'one of the equal parts of a company that people can buy',
      definitionPt: 'cada uma das partes iguais de uma empresa que se pode comprar',
      translationPt: 'ação (de empresa)',
      examples: [
        x('My grandpa bought ____ in a phone company in 1984.', 'shares', 'O meu avô comprou ações de uma empresa telefônica em 1984.', 's'),
        x('Tech ____ go up and down very fast.', 'shares', 'As ações de tecnologia sobem e descem muito rápido.', 'p'),
        x('This ____ cost two pounds last year.', 'share', 'Esta ação custava duas libras no ano passado.', 's'),
      ],
      synonyms: ['stock'], topics: ['money'],
    }), 'Reino Unido: **shares**. EUA: **stocks** ou **stock**. A bolsa, porém, é **stock exchange** nos dois países.'),
  },
  sentences: {
    'fluctuate:v:1': { 0: ['Share prices ____ every second.', 'fluctuate', 'Os preços das ações variam a cada segundo.'], 1: ['The pound ____ a lot last year.', 'fluctuated', 'A libra variou muito no ano passado.'] },
    'diversify:v:1': { 0: ['____ your investments: shares, bonds and a little gold.', 'Diversify', 'Diversifique os seus investimentos: ações, títulos e um pouco de ouro.'] },
    'liquidate:v:1': { 1: ['They’re ____ their shares to buy a house.', 'liquidating', 'Eles estão vendendo as ações para comprar uma casa.'] },
    'underwrite:v:1': { 0: ['A big bank ____ the company’s first share sale.', 'underwrote', 'Um grande banco garantiu a primeira venda de ações da empresa.'] },
    'outperform:v:1': { 0: ['Gold ____ shares last year.', 'outperformed', 'O ouro rendeu mais que as ações no ano passado.'] },
    'offload:v:1': { 1: ['Investors are ____ risky shares.', 'offloading', 'Os investidores estão se livrando de ações arriscadas.'], 2: ['Some brokers ____ bad shares on new clients.', 'offload', 'Alguns corretores empurram ações ruins para clientes novos.'] },
    'dividend:n:1': { 1: ['My grandma lives on the ____ from her old shares.', 'dividends', 'A minha avó vive dos dividendos das ações antigas dela.'] },
    'portfolio:n:1': { 0: ['A good ____ has shares, bonds and some cash.', 'portfolio', 'Uma boa carteira tem ações, títulos e algum dinheiro.'] },
    'broker:n:1': { 2: ['We found our insurance with a ____.', 'broker', 'Achamos o nosso seguro com um corretor.'] },
    'trader:n:1': { 2: ['Roman ____ built a town here two thousand years ago.', 'traders', 'Comerciantes romanos construíram uma cidade aqui há dois mil anos.'] },
    'bond:n:1': { 0: ['Government ____ are safer than shares.', 'bonds', 'Os títulos do governo são mais seguros que as ações.'] },
    'acquisition:n:1': { 0: ['The ____ cost ten billion pounds.', 'acquisition', 'A aquisição custou dez bilhões de libras.'] },
    'asset:n:1': { 0: ['Their biggest ____ is the old building in the city centre.', 'asset', 'O maior patrimônio deles é o prédio antigo no centro.'] },
    'equity:n:1': { 0: ['After ten years of payments, we have a lot of ____ in our flat.', 'equity', 'Depois de dez anos de prestações, boa parte do nosso apartamento já é nossa.'] },
    'ticker:n:1': { 0: ['The ____ on the wall shows share prices all day.', 'ticker', 'O letreiro na parede mostra os preços das ações o dia todo.'], 2: ['The ____ stopped when the computers crashed.', 'ticker', 'O letreiro parou quando os computadores travaram.'] },
    'financier:n:1': { 0: ['A famous ____ lent gold to the Bank of England in 1825.', 'financier', 'Um financista famoso emprestou ouro ao Banco da Inglaterra em 1825.'] },
    'volatile:adj:1': { 0: ['Bitcoin is very ____; it can lose half its value in a month.', 'volatile', 'O bitcoin é muito volátil; pode perder metade do valor em um mês.'] },
    'bullish:adj:1': { 0: ['Investors are ____ about tech shares this year.', 'bullish', 'Os investidores estão otimistas com as ações de tecnologia este ano.'] },
    'profitable:adj:1': { 0: ['The company isn’t ____ yet, but its shares are expensive.', 'profitable', 'A empresa ainda não dá lucro, mas as ações são caras.'] },
    'overvalued:adj:1': { 0: ['Some experts think tech shares are ____.', 'overvalued', 'Alguns especialistas acham que as ações de tecnologia estão supervalorizadas.'] },
    'conservatively:adv:1': { 1: ['____, the trip will cost five thousand pounds.', 'Conservatively', 'Calculando por baixo, a viagem vai custar cinco mil libras.'] },
    'aggressively:adv:1': { 2: ['The dog barked ____ at the postman.', 'aggressively', 'O cachorro latiu agressivamente para o carteiro.'] },
  },
  phrases: {
    'bet-the-farm': ['Arriscar tudo o que você tem numa coisa só.', 'Don’t bet the ____ on one company.', 'Não aposte tudo numa empresa só.'],
  },
  talks: {
    'wall-street-walk-with-a-retired-trader': {
      with: 'Barnaby, um operador aposentado da City',
      scene: ['A retired trader who worked in the City of London for forty years walks with you around the old Stock Exchange and the Bank of England and tells you his stories.', 'Um operador aposentado que trabalhou quarenta anos na City de Londres anda com você em volta da antiga Bolsa e do Banco da Inglaterra e conta as histórias dele.'],
      title: ['A walk in the City with a retired trader', 'Com um operador aposentado: o pregão de antigamente, o letreiro de cotações, as ações que sobem e descem, o touro e o urso, a recessão de 2008, o nervosismo, o pé-de-meia, diversificar, um financista famoso e a inflação do café'],
      0: ['So you want to see the real City? I worked here for forty years, in a very uncomfortable hat.', 'Então você quer ver a verdadeira City? Trabalhei aqui por quarenta anos, com um chapéu muito desconfortável.'],
      1: ['Yes, please! Is that the old Stock Exchange, the building with the big columns?', 'Quero, por favor! Aquela é a antiga Bolsa, o prédio com as colunas grandes?', '', ['Yes, please! Is that the old Stock Exchange, the building with the columns bigs?', 'Yes, please! That is the old Stock Exchange, the building with the big columns?', 'Yes, please! Is that the old Stock Exchange, the building of the big columns?']],
      2: ['No, that’s the Bank of England, full of gold. The Exchange was behind it. It was crazy inside.', 'Não, aquele é o Banco da Inglaterra, cheio de ouro. A Bolsa ficava atrás. Lá dentro era uma loucura.'],
      6: ['In 1986, the computers came. Now it’s quiet like a library.', 'Em 1986 chegaram os computadores. Agora é quieto como uma biblioteca.'],
      7: ['But the ____ on the wall shows share prices all day.', 'Mas o letreiro na parede mostra os preços das ações o dia todo.'],
      9: ['Wow, share prices ____ every second!', 'Nossa, os preços das ações variam a cada segundo!'],
      11: ['I know. Tech ____ go up and down very fast.', 'Eu sei. As ações de tecnologia sobem e descem muito rápido.', 'shares', ['assets', 'bonds', 'mergers']],
      12: ['Now, do you know the two animals of the market? One pushes prices up with its horns.', 'Agora, você conhece os dois animais do mercado? Um empurra os preços para cima com os chifres.'],
      13: ['The bull! Investors are ____ about tech shares this year, like the bull.', 'O touro! Os investidores estão otimistas com as ações de tecnologia este ano, como o touro.'],
      14: ['Ha, exactly. And the opposite animal is a bear.', 'Ha, exatamente. E o animal oposto é o urso.'],
      18: ['Terrible days. People left the banks with their lives in cardboard boxes.', 'Dias terríveis. As pessoas saíam dos bancos com a vida em caixas de papelão.'],
      26: ['Ha! You don’t need me. One more stop: a banker who worked in this little street once saved the Bank of England.', 'Ha! Você não precisa de mim. Mais uma parada: um banqueiro que trabalhava nesta ruazinha uma vez salvou o Banco da Inglaterra.'],
      27: ['I read about him. A famous ____ lent gold to the Bank of England in 1825.', 'Li sobre ele. Um financista famoso emprestou ouro ao Banco da Inglaterra em 1825.'],
    },
    boss0: {
      scene: ['Sir Alistair Finch, who buys companies before breakfast, looks at you like a number on a screen. He wants you to put all your savings into one company. You think that’s a terrible idea, and he loves to argue.', 'Sir Alistair Finch, que compra empresas antes do café da manhã, olha para você como se fosse um número numa tela. Ele quer que você ponha todas as suas economias numa empresa só. Você acha a ideia péssima, e ele adora discutir.'],
      0: ['Your vocabulary fell three points this morning. I may buy it. But first: robots in space! Put everything in it. Everything!', 'O seu vocabulário caiu três pontos hoje de manhã. Talvez eu o compre. Mas primeiro: robôs no espaço! Ponha tudo nisso. Tudo!'],
      4: ['Big risk, big reward. That’s the City. The rest is a small coffee.', 'Grande risco, grande recompensa. Isso é a City. O resto é um cafezinho.'],
      5: ['Maybe for you. I’d rather ____ my investments: shares, bonds and a little gold.', 'Talvez para você. Eu prefiro diversificar os meus investimentos: ações, títulos e um pouco de ouro.'],
      6: ['Bonds! Bonds are for grandmothers. I once bought a grandmother. A company called Grandmother.', 'Títulos! Título é coisa de avó. Uma vez eu comprei uma avó. Uma empresa chamada Avó.'],
      7: ['My grandma is doing fine. She lives on the ____ from her old shares.', 'A minha avó vai muito bem. Ela vive dos dividendos das ações antigas dela.'],
      9: ['Is it making money? I read that the company isn’t ____ yet, but its shares are expensive.', 'Ela está dando dinheiro? Li que a empresa ainda não dá lucro, mas as ações são caras.'],
      11: ['That’s what worries me. Some experts think tech shares are ____, and I agree.', 'É isso que me preocupa. Alguns especialistas acham que as ações de tecnologia estão supervalorizadas, e eu concordo.'],
      14: ['Your uncle didn’t have me. Nobody has me. I have them.', 'O seu tio não tinha a mim. Ninguém me tem. Eu é que os tenho.'],
      16: ['Fair. So what would you do with ten thousand pounds?', 'Justo. Então o que você faria com dez mil libras?'],
      18: ['Boring! I nearly fell asleep, and I never sleep.', 'Que tédio! Quase dormi, e eu nunca durmo.'],
      20: ['You sound like my mother. She is the only person I’m afraid of.', 'Você fala como a minha mãe. É a única pessoa de quem eu tenho medo.'],
      22: ['Your vocabulary is up five points. You win this round. But when my robots go to the moon, don’t cry!', 'O seu vocabulário subiu cinco pontos. Você ganhou esta rodada. Mas, quando os meus robôs forem à Lua, não chore!'],
    },
    boss1: {
      scene: ['You bought a few of Sir Alistair’s “can’t lose” shares after all. Yesterday, they crashed. You go to his office to get your money back.', 'No fim, você comprou algumas das ações “sem risco” do Sir Alistair. Ontem elas despencaram. Você vai ao escritório dele para recuperar o seu dinheiro.'],
      0: ['Ah. You. Your smile has fallen forty percent since Monday.', 'Ah. Você. O seu sorriso caiu quarenta por cento desde segunda-feira.'],
      1: ['It has. You said the company couldn’t lose. Yesterday it lost seventy percent.', 'Caiu mesmo. Você disse que a empresa não podia perder. Ontem ela perdeu setenta por cento.', '', ['It has. You said the company can’t lost. Yesterday it lost seventy percent.', 'It has. You said the company couldn’t lose. Yesterday it losed seventy percent.', 'It has. You told the company couldn’t lose. Yesterday it lost seventy percents.']],
      3: ['I know, share prices ____ every second. But seventy percent?', 'Eu sei, os preços das ações variam a cada segundo. Mas setenta por cento?'],
      8: ['Very well. But I didn’t know. I give you my word. It’s worth quite a lot.', 'Está bem. Mas eu não sabia. Dou a minha palavra. Ela vale bastante.'],
      12: ['No need for that. Let’s talk like gentlemen. Or like sharks. I speak both.', 'Não precisa disso. Vamos conversar como cavalheiros. Ou como tubarões. Falo as duas línguas.'],
      16: ['Ha! Very well. Fifty percent, and we forget all this.', 'Ha! Está bem. Cinquenta por cento, e esquecemos tudo isso.'],
      20: ['You are expensive. I like that. Seventy-five. Deal.', 'Você é caro. Gosto disso. Setenta e cinco. Fechado.'],
      22: ['A pity. You should work in the City. I’d buy shares in you.', 'Que pena. Você deveria trabalhar na City. Eu compraria ações suas.'],
    },
  },
}
