import { phase77 } from '../../phases/77-broadway.ts'
import { senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// St Paul’s Cathedral (B2): the words of Broadway, told around a charity musical under the dome.

const card = senseAt('B2')

export const stPaul: Stop = {
  from: phase77,
  arrival: 'Uma cúpula enorme, um eco que repete tudo e um musical beneficente ensaiando bem no meio. Na Catedral de St Paul, em Londres, o vocabulário de hoje é de musicais, bastidores e muito drama.',
  words: {
    'en:intermission:n:1': explained(card('interval', 'noun', 'ˈɪntɚvəl', 'ˈɪntəvl', {
      definition: 'a short break in the middle of a play or a concert',
      definitionPt: 'pausa curta no meio de uma peça ou de um show',
      translationPt: 'intervalo',
      examples: [
        x('We bought ice cream during the ____.', 'interval', 'Compramos sorvete durante o intervalo.', 's'),
        x('The ____ is fifteen minutes long.', 'interval', 'O intervalo dura quinze minutos.', 'p'),
        x('The queue for the toilets at the ____ is always huge.', 'interval', 'A fila do banheiro no intervalo é sempre enorme.', 'p'),
      ],
      synonyms: ['intermission'], topics: ['time', 'hobbies'],
    }), 'Reino Unido: **interval**. EUA: **intermission**. Nos teatros britânicos, o sorvete no intervalo é tradição.'),
    'en:mezzanine:n:1': explained(card('dress circle', 'noun', 'ˌdrɛs ˈsɝkəl', 'ˌdres ˈsɜːkl', {
      definition: 'the first level of seats above the ground floor in a theatre',
      definitionPt: 'primeiro andar de poltronas de um teatro',
      translationPt: 'balcão nobre',
      examples: [
        x('Seats in the ____ have the best view of the dancing.', 'dress circle', 'Os lugares no balcão nobre têm a melhor vista das danças.', 'p'),
        x('We sat in the last row of the ____.', 'dress circle', 'Sentamos na última fila do balcão nobre.', 's'),
        x('The ____ is one floor up, madam.', 'dress circle', 'O balcão nobre fica um andar acima, senhora.', 'p'),
      ],
      synonyms: ['mezzanine'], topics: ['places', 'hobbies'],
    }), 'Reino Unido: **dress circle**, porque ali se ia em traje de gala. Embaixo ficam os **stalls** (a plateia). EUA: **mezzanine** e **orchestra**.'),
    'en:playbill:n:1': explained(card('programme', 'noun', 'ˈproʊˌɡræm', 'ˈprəʊɡræm', {
      definition: 'a small book with the names of the actors in a show',
      definitionPt: 'livrinho com os nomes dos atores de um espetáculo',
      translationPt: 'programa (de teatro)',
      examples: [
        x('The usher sold us a ____ at the door.', 'programme', 'A moça da entrada nos vendeu um programa.', 's'),
        x('My aunt keeps every ____ from every show she sees.', 'programme', 'A minha tia guarda o programa de cada espetáculo que vê.', 'p'),
        x('I read the actors’ names in the ____.', 'programme', 'Li os nomes dos atores no programa.', 's'),
      ],
      synonyms: ['playbill'], topics: ['hobbies', 'places'],
    }), 'Reino Unido: **programme**, e quase sempre se paga por ele. EUA: **playbill**, de graça.'),
  },
  sentences: {
    'debut:v:1': { 0: ['The show ____ in the West End in 1985.', 'debuted', 'O espetáculo estreou no West End em 1985.'] },
    'reprise:v:1': { 2: ['He will ____ the role in the New York show.', 'reprise', 'Ele vai reviver o papel no espetáculo de Nova York.'] },
    'lip-sync:v:1': { 0: ['In the West End, the singers never ____.', 'lip-sync', 'No West End, os cantores nunca dublam.'] },
    'standing-ovation:n:1': { 1: ['British people don’t always give a ____.', 'standing ovation', 'Os britânicos nem sempre aplaudem de pé.'] },
    'stage-door:n:1': { 2: ['The star came out of the ____ and signed my programme.', 'stage door', 'A estrela saiu pela porta dos artistas e autografou o meu programa.'] },
    'mesmerizing:adj:1': { 1: ['The lights in Piccadilly Circus are ____ at night.', 'mesmerizing', 'As luzes de Piccadilly Circus são hipnotizantes à noite.'] },
    'long-running:adj:1': { 0: ['It’s the most ____ play in the world.', 'long-running', 'É a peça há mais tempo em cartaz no mundo.'] },
    'understated:adj:1': { 1: ['I prefer ____ clothes, nothing too colourful.', 'understated', 'Prefiro roupas discretas, nada muito colorido.'] },
  },
  phrases: {},
  talks: {
    'broadway-backstage-tour': {
      with: 'Leo, um contrarregra do musical',
      scene: ['The morning after you saw a charity musical in St Paul’s Cathedral, a stagehand gives you a tour behind the stage they built under the dome.', 'Na manhã seguinte ao musical beneficente que você viu na Catedral de St Paul, um contrarregra mostra os bastidores do palco montado embaixo da cúpula.'],
      title: ['A backstage tour in St Paul’s Cathedral', 'Com um contrarregra nos bastidores de um musical na catedral: a porta dos artistas, os objetos de cena, o camarim da estrela, o fosso da orquestra, a abertura, a substituta, o elenco de apoio, a coreógrafa, um caco improvisado e os aplausos de pé'],
      0: ['Good morning! Come in through here. For this show, the side door of the cathedral is the actors’ entrance.', 'Bom dia! Entre por aqui. Neste espetáculo, a porta lateral da catedral é a entrada dos atores.'],
      12: ['Yes, but she wasn’t here last night. She said she was ill.', 'Sim, mas ela não estava aqui ontem à noite. Disse que estava doente.'],
      20: ['Ha! Sometimes a hundred. Now look down here, in front of the stage. We built this for the show.', 'Ha! Às vezes cem. Agora olhe aqui embaixo, na frente do palco. Montamos isto para o espetáculo.'],
      22: ['Twenty-two musicians in that little space. And the echo of the dome plays with them.', 'Vinte e dois músicos naquele espacinho. E o eco da cúpula toca com eles.'],
      30: ['They don’t do that every night here. British people are shy, and this is a cathedral.', 'Aqui não fazem isso toda noite. Os britânicos são tímidos, e isto é uma catedral.'],
    },
    boss0: {
      scene: ['Valentina Voss has been a star of musicals for thirty years. She’s rehearsing a charity show in St Paul’s Cathedral, because she loves the echo. You arrived four seconds late to meet her, and she thinks the tickets are worth every penny. You think theatre is getting too expensive for normal people. She loves a good scene.', 'A Valentina Voss é estrela de musicais há trinta anos. Ela está ensaiando um espetáculo beneficente na Catedral de St Paul, porque adora o eco. Você chegou quatro segundos atrasado para conhecê-la, e ela acha que os ingressos valem cada centavo. Você acha que o teatro está ficando caro demais para as pessoas comuns. Ela adora uma boa cena.'],
      0: ['Four seconds! You are four seconds late! Late... late... Do you hear that echo? It agrees with me. Two hundred and fifty pounds a ticket, darling. That’s the price of magic.', 'Quatro segundos! Você está quatro segundos atrasado! Atrasado... atrasado... Está ouvindo o eco? Ele concorda comigo. Duzentas e cinquenta libras o ingresso, querido. É o preço da magia.'],
      2: ['Musicals are expensive! Costumes, sets, forty actors... and my flowers! What is left goes to charity.', 'Musicais são caros! Figurinos, cenários, quarenta atores... e as minhas flores! O que sobra vai para a caridade.'],
      4: ['Props are cheap. I am not. People pay to see THIS face.', 'Objetos de cena são baratos. Eu não sou. As pessoas pagam para ver ESTE rosto.'],
      6: ['Students can try the ticket lottery! I cried when I heard about it. Beautifully.', 'Os estudantes podem tentar o sorteio de ingressos! Eu chorei quando soube. Lindamente.'],
      8: ['Then come to an afternoon show. They’re cheaper. I give the same tears.', 'Então venha a uma sessão da tarde. São mais baratas. Eu dou as mesmas lágrimas.'],
      12: ['When I was young, I performed in a garage, for anyone with a pound.', 'Quando eu era jovem, eu me apresentava numa garagem, para qualquer um que tivesse uma libra.'],
      14: ['So what is your solution? Speak! But softly. Under this dome, even the walls can hear you.', 'Então, qual é a sua solução? Fale! Mas baixinho. Embaixo desta cúpula, até as paredes ouvem você.'],
      15: ['Keep some cheap seats every night. At your last musical, we sat in the last row of the ____, and the view was fine.', 'Guardem alguns lugares baratos toda noite. No seu último musical, sentamos na última fila do balcão nobre, e a vista era boa.', 'dress circle', ['orchestra pit', 'curtain call', 'box office']],
      16: ['The last row! You could barely see my eyebrows!', 'A última fila! Mal dava para ver as minhas sobrancelhas!'],
      18: ['Hmm. My song. Yes. And how do we pay the actors?', 'Hum. A minha música. Sim. E como pagamos os atores?'],
      19: ['If more young people come, the show runs for years. Look at that mystery in the West End: it’s the most ____ play in the world.', 'Se mais jovens vierem, o espetáculo fica anos em cartaz. Veja aquele mistério do West End: é a peça há mais tempo em cartaz no mundo.'],
      20: ['The one with the mouse? Never mention it under my dome! Fine. I’ll talk to the producers about cheaper seats. I’ll faint, if necessary.', 'Aquela do rato? Nunca fale dela embaixo da minha cúpula! Está bem. Vou falar com os produtores sobre lugares mais baratos. Se for preciso, eu desmaio.'],
      21: ['Bravo, Valentina! You hit the right ____.', 'Bravo, Valentina! Você acertou o tom.'],
    },
    boss1: {
      scene: ['You finally bought tickets for the charity musical in St Paul’s Cathedral, but your seat is behind a huge column, and the star was replaced without any warning. At the interval, you go to complain, open the wrong door, and there is the star herself, eating grapes: Valentina Voss.', 'Você finalmente comprou ingressos para o musical beneficente na Catedral de St Paul, mas o seu lugar fica atrás de uma coluna enorme, e a estrela foi substituída sem aviso. No intervalo, você vai reclamar, abre a porta errada e dá de cara com a própria estrela, comendo uvas: Valentina Voss.'],
      0: ['Who are you? The second act starts in ten minutes, and I am dying! What’s the problem?', 'Quem é você? O segundo ato começa em dez minutos, e eu estou morrendo! Qual é o problema?'],
      1: ['There’s a huge column in front of my seat. I can only see half of the stage.', 'Tem uma coluna enorme na frente do meu lugar. Só consigo ver metade do palco.', '', ['There’s a huge column in front of my seat. I only can to see half of the stage.', 'There’s a huge column in front my seat. I can only to see half of the stage.', 'There are a huge column in front of my seat. I can only see the half of stage.']],
      2: ['Seat K12. The saddest seat in London. It’s written on your ticket. In very small letters.', 'Lugar K12. O lugar mais triste de Londres. Está escrito no seu ingresso. Com letras bem pequenas.'],
      3: ['Very small indeed! And that’s not all. The star was ill, so her ____ played the role.', 'Bem pequenas mesmo! E não é só isso. A estrela estava doente, então a substituta fez o papel.'],
      4: ['I have a cold, darling. Listen: cough. Tragic.', 'Estou resfriada, querido. Escute: cof. Trágico.'],
      5: ['Poor you. But the other singer is excellent. The understudy sang ____ in the first act.', 'Coitada. Mas a outra cantora é excelente. A substituta cantou perfeitamente no primeiro ato.'],
      6: ['Flawlessly?! Who said that? Give me names!', 'Perfeitamente?! Quem disse isso? Quero nomes!'],
      7: ['Me! But nobody told us. I read the actors’ names in the ____ and saw a different name: yours!', 'Eu! Mas ninguém nos avisou. Li os nomes dos atores no programa e vi um nome diferente: o seu!', 'programme', ['soliloquy', 'overture', 'monologue']],
      8: ['My name is always there. In gold.', 'O meu nome está sempre lá. Em dourado.'],
      9: ['Gold or not, I paid two hundred pounds to look at a column. I’d like different seats, please.', 'Dourado ou não, eu paguei duzentas libras para olhar para uma coluna. Eu gostaria de outros lugares, por favor.', '', ['Gold or not, I paid two hundred pounds for look at a column. I’d like different seats, please.', 'Gold or not, I payed two hundreds pounds to look at a column. I’d like different seats, please.', 'Gold or not, I paid two hundred pounds to look at a column. I’d like to different seats, please.']],
      10: ['Blame the architect, darling. The column was here first. And every seat is taken.', 'Culpe o arquiteto, querido. A coluna chegou primeiro. E todos os lugares estão ocupados.'],
      11: ['Really? Every night of the first month was a ____, but this show is two years old.', 'Sério? Todas as noites do primeiro mês tiveram ingressos esgotados, mas este espetáculo tem dois anos.'],
      12: ['Two years? It feels like two hundred. Perhaps there are a few seats for tomorrow afternoon.', 'Dois anos? Parecem duzentos. Talvez haja alguns lugares para amanhã à tarde.'],
      13: ['Tomorrow we leave. But we bought ice cream during the ____, and I saw empty seats upstairs.', 'Amanhã nós vamos embora. Mas compramos sorvete durante o intervalo, e eu vi lugares vazios lá em cima.', 'interval', ['overture', 'ensemble', 'matinee']],
      14: ['Empty seats upstairs... in the front row? In MY cathedral?', 'Lugares vazios lá em cima... na primeira fila? Na MINHA catedral?'],
      15: ['Yes! Seats in the ____ have the best view of the dancing.', 'É! Os lugares no balcão nobre têm a melhor vista das danças.', 'dress circle', ['dressing room', 'box office', 'stage door']],
      16: ['Those are for my friends! Are you going to make a scene? I make the scenes here.', 'Esses são para os meus amigos! Você vai fazer uma cena? Quem faz cena aqui sou eu.'],
      18: ['Calm AND dramatic. I hate how much I like you. Two seats in the dress circle. Tell them Valentina is suffering.', 'Calmo E dramático. Odeio o quanto gosto de você. Dois lugares no balcão nobre. Diga a eles que a Valentina está sofrendo.'],
      20: ['HER? Fine. I taught her everything. Remember her name, and mine first.', 'ELA? Está bem. Eu ensinei tudo a ela. Lembre o nome dela, e o meu primeiro.'],
      22: ['Go, go! The lights are going down. And next time, be early!', 'Vá, vá! As luzes estão se apagando. E, da próxima vez, chegue cedo!'],
    },
  },
}
