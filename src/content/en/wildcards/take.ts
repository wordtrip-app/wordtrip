import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · take. The route already has take (carry with you), take off, take care,
// take a photo and take it easy, and the Hobbies pack has take up; this challenge brings the rest.

const T = ['teɪk', 'teɪk'] as const

export const takeChallenge: WildcardChallenge = {
  id: 'en:wild:take',
  verb: 'take',
  about: 'Pegar o ônibus, demorar, tomar remédio, aguentar… e take after, take back, take over.',
  fromRoute: [
    fromRoute('en:take:v:1', [
      ['Can I ____ this magazine? It’s free.', 'take', 'Posso levar esta revista? É de graça.', 'modal verb'],
      ['I always ____ water when I go hiking.', 'take', 'Sempre levo água quando faço trilha.', 'present simple', ['bring']],
      ['She ____ her camera on the trip.', 'took', 'Ela levou a câmera na viagem.', 'past simple', ['brought']],
    ]),
    fromRoute('en:take-off:v:1', [
      ['Please turn off your phone before we ____.', 'take off', 'Por favor, desligue o celular antes da decolagem.', 'present simple'],
      ['The helicopter ____ from the roof.', 'took off', 'O helicóptero decolou do telhado.', 'past simple'],
      ['What time does the flight to Miami ____?', 'take off', 'Que horas decola o voo para Miami?', 'present simple', ['leave']],
    ]),
    fromRoute('en:take-up:v:1', [
      ['My dad ____ golf when he retired.', 'took up', 'Meu pai começou a jogar golfe quando se aposentou.', 'past simple', ['started']],
      ['You should ____ yoga. It’s great for stress.', 'take up', 'Você devia começar a fazer ioga. É ótimo para o estresse.', 'modal verb'],
      ['She ____ the guitar at the age of fifty.', 'took up', 'Ela começou a tocar violão aos cinquenta anos.', 'past simple'],
    ]),
  ],
  senses: [
    wild('take', 2, 'A2', ...T, 'pegar (ônibus, táxi, trem)', 'to use a bus, a taxi or a train to go somewhere', 'usar ônibus, táxi ou trem para ir a algum lugar', [
      ['Let’s ____ a taxi to the airport.', 'take', 'Vamos pegar um táxi para o aeroporto.', 'imperative', ['get']],
      ['I ____ the subway to work every day.', 'take', 'Pego o metrô para o trabalho todo dia.', 'present simple'],
      ['We ____ the train to New York.', 'took', 'Pegamos o trem para Nova York.', 'past simple'],
    ], ['transport']),
    wild('take', 3, 'A2', ...T, 'demorar, levar (tempo)', 'to need a particular amount of time', 'precisar de uma certa quantidade de tempo', [
      ['The bus ride ____ about two hours.', 'takes', 'A viagem de ônibus leva umas duas horas.', 'present simple'],
      ['It ____ me ten years to learn to drive well.', 'took', 'Levei dez anos para aprender a dirigir bem.', 'past simple'],
      ['How long does it ____ to get there?', 'take', 'Quanto tempo leva para chegar lá?', 'present simple'],
    ], ['time']),
    wild('take', 4, 'A2', ...T, 'tomar (remédio)', 'to swallow medicine', 'engolir um remédio', [
      ['____ this pill after breakfast.', 'Take', 'Tome este comprimido depois do café da manhã.', 'imperative'],
      ['Did you ____ your medicine today?', 'take', 'Você tomou o seu remédio hoje?', 'past simple'],
      ['I forgot to ____ my vitamins this morning.', 'take', 'Esqueci de tomar minhas vitaminas hoje de manhã.', 'past simple'],
    ], ['health']),
    wild('take', 5, 'A2', ...T, 'aceitar (cartão, dinheiro)', 'to accept a kind of payment', 'aceitar uma forma de pagamento', [
      ['Do you ____ credit cards?', 'take', 'Vocês aceitam cartão de crédito?', 'present simple', ['accept']],
      ['Sorry, we only ____ cash.', 'take', 'Desculpe, só aceitamos dinheiro.', 'present simple', ['accept']],
      ['Does this store ____ dollars?', 'take', 'Esta loja aceita dólares?', 'present simple', ['accept']],
    ], ['money']),
    wild('take', 6, 'B1', ...T, 'aguentar, suportar', 'to accept something difficult or unpleasant without complaining', 'aceitar algo difícil ou desagradável sem reclamar', [
      ['I can’t ____ this noise anymore!', 'take', 'Não aguento mais esse barulho!', 'modal verb', ['stand']],
      ['He can’t ____ a joke. He always gets angry.', 'take', 'Ele não aguenta uma brincadeira. Sempre fica bravo.', 'modal verb'],
      ['This heat is too much. I can’t ____ it!', 'take', 'Esse calor é demais. Não aguento!', 'modal verb', ['stand']],
    ], ['feelings']),
    wild('take', 7, 'A2', ...T, 'levar (alguém a um lugar)', 'to go with someone to a place', 'ir com alguém até um lugar', [
      ['Can you ____ me to the station?', 'take', 'Você pode me levar até a estação?', 'modal verb', ['drive']],
      ['My dad ____ us to the beach every summer.', 'took', 'Meu pai nos levava à praia todo verão.', 'past simple'],
      ['I’ll ____ you to the best restaurant in town.', 'take', 'Vou te levar ao melhor restaurante da cidade.', 'future (will)'],
    ], ['places']),
    wild('take', 8, 'A2', ...T, 'fazer (prova, curso, aula)', 'to do an exam, a course or a class', 'fazer uma prova, um curso ou uma aula', [
      ['I’m ____ my driving test tomorrow.', 'taking', 'Vou fazer a prova de direção amanhã.', 'present continuous', ['doing']],
      ['She ____ a cooking class last year.', 'took', 'Ela fez um curso de culinária no ano passado.', 'past simple'],
      ['He wants to ____ a Spanish course next year.', 'take', 'Ele quer fazer um curso de espanhol no ano que vem.', 'present simple', ['do']],
    ], ['work']),
    wild('take after', 1, 'B1', 'ˌteɪk ˈæftər', 'ˌteɪk ˈɑːftə', 'puxar a (parente)', 'to look or behave like an older person in your family', 'parecer ou agir como um parente mais velho', [
      ['She ____ her mother: same eyes, same smile.', 'takes after', 'Ela puxou a mãe: mesmos olhos, mesmo sorriso.', 'present simple'],
      ['My son ____ his grandfather. He loves fishing too.', 'takes after', 'Meu filho puxou o avô. Ele também adora pescar.', 'present simple'],
      ['Everyone says I ____ my father.', 'take after', 'Todo mundo diz que eu puxei o meu pai.', 'present simple'],
    ], ['family']),
    wild('take back', 1, 'B1', 'ˌteɪk ˈbæk', 'ˌteɪk ˈbæk', 'retirar (o que disse); devolver', 'to say that you are sorry for something you said; to return something to a store', 'dizer que se arrepende do que disse; devolver algo a uma loja', [
      ['I’m sorry, I ____ what I said.', 'take back', 'Desculpa, retiro o que eu disse.', 'present simple'],
      ['You can ____ the shirt if it doesn’t fit.', 'take back', 'Você pode devolver a camisa se não servir.', 'modal verb', ['return']],
      ['He was rude, but later he ____ everything he said.', 'took back', 'Ele foi grosso, mas depois retirou tudo o que disse.', 'past simple'],
    ], ['communication']),
    wild('take out', 1, 'A2', 'ˌteɪk ˈaʊt', 'ˌteɪk ˈaʊt', 'tirar, levar para fora', 'to remove something from a place, or to carry it outside', 'remover algo de um lugar, ou levar para fora', [
      ['Don’t forget to ____ the trash tonight.', 'take out', 'Não esquece de levar o lixo para fora hoje à noite.', 'imperative'],
      ['He ____ his phone and called a taxi.', 'took out', 'Ele tirou o celular e chamou um táxi.', 'past simple'],
      ['She ____ a pen from her bag.', 'took out', 'Ela tirou uma caneta da bolsa.', 'past simple'],
    ], ['home']),
    wild('take apart', 1, 'B1', 'ˌteɪk əˈpɑːrt', 'ˌteɪk əˈpɑːt', 'desmontar', 'to separate something into its pieces', 'separar algo em suas peças', [
      ['My son loves to ____ old radios.', 'take apart', 'Meu filho adora desmontar rádios velhos.', 'present simple'],
      ['We had to ____ the bed to move it.', 'take apart', 'Tivemos que desmontar a cama para mudá-la de lugar.', 'modal verb'],
      ['The mechanic had to ____ the engine.', 'take apart', 'O mecânico teve que desmontar o motor.', 'modal verb'],
    ], ['home']),
    wild('take down', 1, 'B1', 'ˌteɪk ˈdaʊn', 'ˌteɪk ˈdaʊn', 'anotar', 'to write down information that someone gives you', 'escrever uma informação que alguém dá', [
      ['Let me ____ your phone number.', 'take down', 'Deixa eu anotar o seu número de telefone.', 'imperative', ['write down']],
      ['The police officer ____ our names.', 'took down', 'O policial anotou os nossos nomes.', 'past simple', ['wrote down']],
      ['I didn’t have time to ____ the address.', 'take down', 'Não tive tempo de anotar o endereço.', 'past simple', ['write down']],
    ], ['communication']),
    wild('take on', 1, 'B1', 'ˌteɪk ˈɑːn', 'ˌteɪk ˈɒn', 'assumir (trabalho, responsabilidade)', 'to accept a job or a responsibility', 'aceitar um trabalho ou uma responsabilidade', [
      ['I can’t ____ more work this week.', 'take on', 'Não consigo assumir mais trabalho esta semana.', 'modal verb'],
      ['She ____ a new project at the office.', 'took on', 'Ela assumiu um projeto novo no escritório.', 'past simple'],
      ['Don’t ____ too much. You need to rest.', 'take on', 'Não assuma coisas demais. Você precisa descansar.', 'imperative'],
    ], ['work']),
    wild('take over', 1, 'B1', 'ˌteɪk ˈoʊvər', 'ˌteɪk ˈəʊvə', 'assumir (o comando), tomar conta', 'to get control of something, or to start doing a job that someone else was doing', 'passar a controlar algo, ou começar a fazer o trabalho que outra pessoa fazia', [
      ['My son will ____ the family business next year.', 'take over', 'Meu filho vai assumir o negócio da família no ano que vem.', 'future (will)'],
      ['You look tired. Let me ____ the driving.', 'take over', 'Você parece cansado. Deixa que eu assumo a direção.', 'imperative'],
      ['A big company ____ the small shop.', 'took over', 'Uma grande empresa assumiu a lojinha.', 'past simple', ['bought']],
    ], ['work']),
    wild('take away', 1, 'A2', 'ˌteɪk əˈweɪ', 'ˌteɪk əˈweɪ', 'levar embora, tirar', 'to remove something or carry it to another place', 'remover algo ou levá-lo para outro lugar', [
      ['The waiter ____ our plates.', 'took away', 'O garçom levou os nossos pratos.', 'past simple'],
      ['The police ____ his driver’s license.', 'took away', 'A polícia tomou a carteira de motorista dele.', 'past simple'],
      ['Please ____ these boxes. I don’t need them.', 'take away', 'Por favor, leva estas caixas embora. Não preciso delas.', 'imperative'],
    ], ['actions']),
  ],
}
