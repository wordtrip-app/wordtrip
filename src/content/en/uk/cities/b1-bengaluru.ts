import { phase31 } from '../../phases/31-houston.ts'
import { senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Bengaluru (B1): the words of Houston, told here.

const card = senseAt('B1')

export const bengaluru: Stop = {
  from: phase31,
  arrival: 'Bengaluru é a cidade da tecnologia da Índia, e daqui se controlam foguetes e naves que já pousaram na Lua. O inglês é uma das línguas oficiais do país e resolve quase tudo. O vocabulário de hoje é de espaço, ciência, saúde e comida boa.',
  words: {
    'en:brisket:n:1': explained(card('samosa', 'noun', 'səˈmoʊsə', 'səˈməʊsə', {
      definition: 'a small fried pastry in the shape of a triangle, filled with vegetables or meat',
      definitionPt: 'pastelzinho frito em forma de triângulo, recheado com legumes ou carne',
      translationPt: 'samosa',
      examples: [
        x('In India, they fill each ____ with potatoes and spices.', 'samosa', 'Na Índia, recheiam cada samosa com batata e temperos.', 'p'),
        x('We ate hot ____ at the train station.', 'samosas', 'Comemos samosas quentinhas na estação de trem.', 's'),
        x('Would you like another ____?', 'samosa', 'Quer mais uma samosa?', 'm'),
      ],
      synonyms: [], topics: ['food'],
    }), 'A força fica no meio: "se-**MÔU**-se". No Reino Unido, é lanche comum em qualquer mercado.'),
  },
  sentences: {
    'launch:v:1': { 0: ['India ____ a mission to the Moon in 2023.', 'launched', 'A Índia lançou uma missão à Lua em 2023.'] },
    'research:v:1': { 0: ['Doctors in Bengaluru ____ new ways to treat cancer.', 'research', 'Os médicos de Bengaluru pesquisam novas formas de tratar o câncer.'] },
    'mission:n:1': { 2: ['Our ____ today is to find a good dosa place.', 'mission', 'Nossa missão hoje é achar um bom lugar de dosa.'] },
    'laboratory:n:1': { 0: ['The rocks from the Moon are kept in a special ____.', 'laboratory', 'As rochas da Lua ficam guardadas num laboratório especial.'] },
    'refinery:n:1': { 0: ['There is a huge oil ____ near the port.', 'refinery', 'Tem uma refinaria de petróleo enorme perto do porto.'] },
    'treatment:n:1': { 0: ['He came to Bengaluru for cancer ____.', 'treatment', 'Ele veio a Bengaluru para tratar um câncer.'] },
    'transplant:n:1': { 0: ['The first heart ____ in the world was done in Cape Town in 1967.', 'transplant', 'O primeiro transplante de coração do mundo foi feito na Cidade do Cabo, em 1967.'] },
    'barbecue:n:1': { 0: ['We ate ____ with lentils and hot bread.', 'barbecue', 'Comemos churrasco com lentilha e pão quente.'] },
    'oil:n:1': { 0: ['Some countries became rich because of ____.', 'oil', 'Alguns países ficaram ricos por causa do petróleo.'], 2: ['This part of the country produces a lot of ____.', 'oil', 'Esta parte do país produz muito petróleo.'] },
    'ambitious:adj:1': { 2: ['Our trip to London was an ____ dream.', 'ambitious', 'Nossa viagem a Londres era um sonho ambicioso.'] },
    'brilliant:adj:1': { 0: ['She is a ____ engineer who works at the space agency.', 'brilliant', 'Ela é uma engenheira brilhante que trabalha na agência espacial.'] },
    'muggy:adj:1': { 0: ['Summer near the coast is very ____, so you sweat a lot.', 'muggy', 'O verão perto do litoral é muito abafado, então a gente sua muito.'] },
  },
  phrases: {
    'is-it-far-from-here': ['Você quer saber se o lugar fica longe de onde você está.', 'I want to visit the space museum. Is it ____ from here?', 'Quero visitar o museu do espaço. É longe daqui?'],
    'houston-we-have-a-problem': ['O carro não liga e você brinca com a frase famosa da Apollo 13.', 'My car won’t start. Bengaluru, we have a ____!', 'Meu carro não pega. Houston, temos um problema!'],
    'make-yourself-at-home': ['Um amigo indiano recebe você na casa dele.', 'Come in! Make yourself at ____.', 'Entre! Fique à vontade.'],
  },
  talks: {
    'houston-barbecue': {
      with: 'Ravi, o cozinheiro',
      scene: ['You go to a famous restaurant in Bengaluru. There is a long line, and it smells great.', 'Você vai a um restaurante famoso em Bengaluru. A fila é longa, e o cheiro é ótimo.'],
      title: ['At a popular restaurant', 'Num restaurante famoso: as samosas, o churrasco com lentilha e o refil do chá gelado'],
      0: ['Hello! Welcome to the best kitchen in Bengaluru. What can I get you?', 'Olá! Bem-vindo à melhor cozinha de Bengaluru. O que vai querer?'],
      1: ['Hi! I heard that in India, they fill each ____ with potatoes and spices. Can I try one?', 'Oi! Ouvi dizer que na Índia recheiam cada samosa com batata e temperos. Posso experimentar uma?', 'samosa', ['oyster', 'sausage', 'pudding']],
      2: ['One? Nobody eats only one. And after that? The grilled chicken, with lentils and hot bread?', 'Uma? Ninguém come só uma. E depois? O frango na brasa, com lentilha e pão quente?'],
      3: ['Yes, please. We ate ____ with lentils and hot bread last night, and I loved it!', 'Sim, por favor. Comemos churrasco com lentilha e pão quente ontem à noite, e adorei!'],
      4: ['And to drink? We have iced tea with lemon.', 'E para beber? Temos chá gelado com limão.'],
      6: ['Sure, the first refill is free. Here you go! How is it?', 'Claro, o primeiro refil é grátis. Aqui está! O que achou?'],
      8: ['Ha! In Bengaluru, everything is about space.', 'Rá! Em Bengaluru, tudo tem a ver com o espaço.'],
    },
    'houston-hospital': {
      with: 'Dra. Nair, a cirurgiã',
      scene: ['A friend from Brazil is being treated in a big hospital in Bengaluru. You go to visit him.', 'Um amigo do Brasil está em tratamento num grande hospital de Bengaluru. Você vai visitá-lo.'],
      1: ['Yes, he’s my friend. He came to Bengaluru for cancer ____.', 'Sim, ele é meu amigo. Ele veio a Bengaluru para tratar um câncer.'],
      5: ['Is it true that doctors in Bengaluru ____ new ways to treat cancer?', 'É verdade que os médicos de Bengaluru pesquisam novas formas de tratar o câncer?'],
    },
    'houston-space-center': {
      with: 'Anil, da bilheteria',
      scene: ['You arrive at a big science museum in Bengaluru and go to the ticket office.', 'Você chega a um grande museu de ciências em Bengaluru e vai até a bilheteria.'],
      title: ['Buying tickets at the space museum', 'Na bilheteria do museu do espaço: quanto tempo leva a visita, a pedra da Lua e o foguete gigante'],
      0: ['Hi! Welcome to the space museum. How can I help?', 'Oi! Bem-vindo ao museu do espaço. Como posso ajudar?'],
      2: ['About five hours. And this week, you can see a real Moon rock.', 'Umas cinco horas. E, esta semana, dá para ver uma pedra da Lua de verdade.'],
      4: ['Yes! And there is a model of a giant rocket, as tall as this building.', 'Sim! E tem a maquete de um foguete gigante, da altura deste prédio.'],
      6: ['A little. You can take the small train. It’s the last stop.', 'Um pouco. Você pode pegar o trenzinho. É a última parada.'],
      7: ['Great. The ____ that took people to the Moon was as tall as a building of thirty floors, right?', 'Ótimo. O foguete que levou pessoas à Lua era da altura de um prédio de trinta andares, né?'],
    },
    boss0: {
      scene: ['Dr Lakshmi, who controls missions to the Moon, tests how much you know about the history of space.', 'A Doutora Lakshmi, que controla missões à Lua, testa o que você sabe da história do espaço.'],
      0: ['You are in my control room. Don’t touch anything. I’m Dr Lakshmi. We start with history. What happened in 1969?', 'Você está na minha sala de controle. Não toque em nada. Eu sou a Doutora Lakshmi. Vamos começar pela história. O que aconteceu em 1969?'],
      2: ['Too easy. My father heard it on the radio, with the whole village around him.', 'Fácil demais. O meu pai ouviu pelo rádio, com a aldeia inteira em volta.'],
      4: ['Correct. How long do you think the trip took? Don’t guess.', 'Correto. Quanto tempo você acha que a viagem levou? Não chute.'],
      6: ['Good. And the next year, a crew was in danger. Do you remember what they said?', 'Bom. E, no ano seguinte, uma tripulação correu perigo. Você se lembra do que eles disseram?'],
      7: ['Yes! Bengaluru, we have a ____!', 'Lembro! Houston, temos um problema!'],
      8: ['They said it a little differently, but fine. Why did the oxygen tank blow up?', 'Não foi bem assim que disseram, mas tudo bem. Por que o tanque de oxigênio estourou?'],
      10: ['That was oxygen, not fuel, but the danger is the same. And did they come home?', 'Aquilo era oxigênio, não combustível, mas o perigo é o mesmo. E eles voltaram para casa?'],
      11: ['Yes! Apollo 13 came back ____ after a big problem.', 'Voltaram! A Apollo 13 voltou com sucesso depois de um grande problema.'],
      12: ['Because the team stayed calm. Remember that before you answer me.', 'Porque a equipe manteve a calma. Lembre-se disso antes de me responder.'],
      14: ['It is. In 2023, this room was silent for fifteen minutes. Then we landed on the Moon.', 'É, sim. Em 2023, esta sala ficou quinze minutos em silêncio. E aí nós pousamos na Lua.'],
      15: ['Amazing! People say that walking on the Moon was the biggest ____ of the twentieth century.', 'Incrível! Dizem que andar na Lua foi a maior conquista do século XX.'],
      16: ['And of this one, maybe ours. You may go. Quickly. I have a satellite to save.', 'E a deste século, talvez, a nossa. Pode ir. Rápido. Tenho um satélite para salvar.'],
    },
    boss1: {
      scene: ['Dr Lakshmi shows you how the future Indian astronauts train in Bengaluru.', 'A Doutora Lakshmi mostra como os futuros astronautas da Índia treinam em Bengaluru.'],
      0: ['Today you will see how we train. You are four minutes early. I like that. Ready?', 'Hoje você vai ver como é o nosso treino. Chegou quatro minutos antes. Gostei. Vamos?'],
      6: ['Exactly. We have a huge pool. And this machine is special. Don’t press the red button.', 'Exatamente. Temos uma piscina enorme. E esta máquina é especial. Não aperte o botão vermelho.'],
      10: ['Correct. The four people in that photo flew planes in the air force first.', 'Correto. As quatro pessoas daquela foto pilotavam aviões da força aérea antes.'],
      12: ['Yes. And look at the woman next to them. She started very late.', 'Eram. E olhe a mulher ao lado deles. Ela começou bem tarde.'],
      13: ['And she ____ her dream of becoming an astronaut at the age of forty?', 'E ela realizou o sonho de se tornar astronauta aos quarenta anos?'],
      14: ['Yes. It took her fifteen years. Nobody helped her. Well, I helped her.', 'Sim. Levou quinze anos. Ninguém a ajudou. Bom, eu ajudei.'],
      15: ['Your friend told me you are a ____ engineer who works at the space agency, too.', 'A sua amiga me disse que a senhora também é uma engenheira brilhante que trabalha na agência espacial.'],
      16: ['My friend talks too much. But she is right. Now, do you want to try the machine?', 'A minha amiga fala demais. Mas tem razão. Agora, quer experimentar a máquina?'],
    },
    boss2: {
      scene: ['Dr Lakshmi drinks her tea in front of the big screens and talks about the future of space travel.', 'A Doutora Lakshmi toma o chá dela diante dos telões e fala do futuro das viagens espaciais.'],
      0: ['Sit. My tea is hot, so you have ten minutes. Look at this model of the International Space Station.', 'Sente. O meu chá está quente, então você tem dez minutos. Olhe esta maquete da Estação Espacial Internacional.'],
      4: ['Exactly ninety? Good enough. Up there, they never stop working.', 'Noventa exatos? Está bom assim. Lá em cima, ninguém para de trabalhar.'],
      8: ['Right. And many things from space are now in our homes. Give me an example.', 'Certo. E muitas coisas do espaço hoje estão nas nossas casas. Dê um exemplo.'],
      10: ['Exactly. Now many countries, and mine too, want to send people to the Moon.', 'Exatamente. Agora muitos países, e o meu também, querem mandar gente à Lua.'],
      12: ['Good plans are always ambitious. And on Mars, there is already a little car.', 'Todo plano bom é ambicioso. E em Marte já tem um carrinho.'],
      16: ['Would you go? Think before you answer.', 'Você iria? Pense antes de responder.'],
      18: ['Finally, a good answer. My tea is cold. You passed.', 'Até que enfim, uma boa resposta. O meu chá esfriou. Você passou.'],
    },
  },
}
