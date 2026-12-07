import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Mount Rushmore (B2): idioms and expressions, one long dialogue (a guided visit to the monument) and the boss
// conversations (a debate about the monument and the Black Hills, and a rental-motorcycle deposit dispute).
// Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const mountRushmorePhrases: Sense[] = [
  p("Set in stone", "set ɪn stoʊn", "set ɪn stəʊn", {
    definition: "fixed and impossible to change",
    definitionPt: "Fixo e impossível de mudar.",
    translationPt: "Escrito em pedra, definitivo",
    example: { text: "The plan isn’t set in ____; we can change it.", answer: "stone", wrong: ["stones", "store", "tone"], pt: "O plano não é definitivo; podemos mudar." },
    topics: ['communication'],
  }),
  p("You can’t rewrite history", "ju kænt ˌriːˈraɪt ˈhɪstəri", "ju kɑːnt ˌriːˈraɪt ˈhɪstəri", {
    definition: "the past happened, and you can’t change it",
    definitionPt: "O passado aconteceu, e não dá para mudá-lo.",
    translationPt: "Não dá para reescrever a história",
    example: { text: "You can’t rewrite ____, but you can tell all of it.", answer: "history", wrong: ["story", "histories", "mystery"], pt: "Não dá para reescrever a história, mas dá para contá-la inteira." },
    topics: ['communication'],
  }),
  p("There are two sides to every story", "ðer ɑːr tuː saɪdz tə ˈevri ˈstɔːri", "ðeər ɑː tuː saɪdz tə ˈevri ˈstɔːri", {
    definition: "different people see the same event in different ways",
    definitionPt: "Pessoas diferentes veem o mesmo fato de jeitos diferentes.",
    translationPt: "Toda história tem dois lados",
    example: { text: "It’s complicated. There are two sides to every ____.", answer: "story", wrong: ["store", "history", "stories"], pt: "É complicado. Toda história tem dois lados." },
    topics: ['communication'],
  }),
  p("A broken promise", "ə ˈbroʊkən ˈprɑːmɪs", "ə ˈbrəʊkən ˈprɒmɪs", {
    definition: "something someone said they would do, but didn’t",
    definitionPt: "Algo que alguém disse que faria, mas não fez.",
    translationPt: "Uma promessa quebrada",
    example: { text: "The treaty was a broken ____.", answer: "promise", wrong: ["premise", "promises", "process"], pt: "O tratado foi uma promessa quebrada." },
    topics: ['communication'],
  }),
  p("Right a wrong", "raɪt ə rɔːŋ", "raɪt ə rɒŋ", {
    definition: "correct an unfair situation",
    definitionPt: "Corrigir uma situação injusta.",
    translationPt: "Reparar uma injustiça",
    example: { text: "Maybe it’s time to right a ____.", answer: "wrong", wrong: ["write", "wing", "wrongs"], pt: "Talvez seja hora de reparar uma injustiça." },
    topics: ['communication'],
  }),
  p("The elephant in the room", "ði ˈeləfənt ɪn ðə ruːm", "ði ˈelɪfənt ɪn ðə ruːm", {
    definition: "a big problem that everyone knows about but nobody talks about",
    definitionPt: "Um problemão que todo mundo conhece, mas ninguém comenta.",
    translationPt: "O assunto que ninguém quer tocar",
    example: { text: "The land is the elephant in the ____.", answer: "room", wrong: ["roof", "rooms", "broom"], pt: "A terra é o assunto que ninguém quer tocar." },
    topics: ['communication'],
  }),
  p("See eye to eye", "siː aɪ tə aɪ", "siː aɪ tə aɪ", {
    definition: "agree with someone",
    definitionPt: "Concordar com alguém.",
    translationPt: "Concordar, pensar igual",
    example: { text: "We don’t see eye to ____, but you have a point.", answer: "eye", wrong: ["eyes", "aye", "ear"], pt: "Não pensamos igual, mas você tem razão num ponto." },
    topics: ['communication'],
  }),
  p("Larger than life", "ˈlɑːrdʒɚ ðən laɪf", "ˈlɑːdʒə ðən laɪf", {
    definition: "bigger, more impressive or more exciting than normal",
    definitionPt: "Maior, mais impressionante ou mais empolgante que o normal.",
    translationPt: "Maior que a vida, grandioso",
    example: { text: "The faces are ____ than life.", answer: "larger", wrong: ["large", "lager", "longer"], pt: "Os rostos são grandiosos." },
    topics: ['descriptions'],
  }),
  p("Ride off into the sunset", "raɪd ɔːf ˈɪntu ðə ˈsʌnset", "raɪd ɒf ˈɪntuː ðə ˈsʌnset", {
    definition: "leave happily at the end of a story",
    definitionPt: "Ir embora feliz no final de uma história.",
    translationPt: "Sair cavalgando rumo ao pôr do sol",
    example: { text: "With the money back, we rode off into the ____.", answer: "sunset", wrong: ["sunrise", "sunlight", "subset"], pt: "Com o dinheiro de volta, saímos rumo ao pôr do sol." },
    topics: ['transport', 'feelings'],
  }),
  p("Burn rubber", "bɝːn ˈrʌbɚ", "bɜːn ˈrʌbə", {
    definition: "drive away very fast, so the tires make smoke",
    definitionPt: "Sair dirigindo muito rápido, a ponto de os pneus soltarem fumaça.",
    translationPt: "Cantar pneu",
    example: { text: "The bikers burned ____ on Main Street.", answer: "rubber", wrong: ["robber", "rubbers", "rubble"], pt: "Os motoqueiros cantaram pneu na rua principal." },
    topics: ['transport'],
  }),
  p("The wind in your hair", "ðə wɪnd ɪn jʊr her", "ðə wɪnd ɪn jɔː heə", {
    definition: "the feeling of freedom when you ride or drive in the open air",
    definitionPt: "A sensação de liberdade de andar ao ar livre.",
    translationPt: "O vento no rosto",
    example: { text: "There’s nothing like the wind in your ____.", answer: "hair", wrong: ["hare", "hairs", "air"], pt: "Não há nada como o vento no rosto." },
    topics: ['feelings', 'transport'],
  }),
  p("Wear and tear", "wer ənd ter", "weər ənd teə", {
    definition: "the normal damage that comes from using something",
    definitionPt: "O desgaste normal que vem do uso.",
    translationPt: "Desgaste natural",
    example: { text: "That’s normal wear and ____.", answer: "tear", wrong: ["tier", "tears", "tare"], pt: "Isso é desgaste natural." },
    topics: ['money'],
  }),
  p("Pass the buck", "pæs ðə bʌk", "pɑːs ðə bʌk", {
    definition: "make someone else responsible for a problem that is yours",
    definitionPt: "Jogar para outra pessoa a responsabilidade de um problema que é seu.",
    translationPt: "Empurrar a responsabilidade",
    example: { text: "Don’t pass the ____ to me; it’s your bike.", answer: "buck", wrong: ["book", "back", "bucks"], pt: "Não empurre a responsabilidade para mim; a moto é sua." },
    topics: ['communication', 'work'],
  }),
  p("Caught red-handed", "kɔːt ˌredˈhændɪd", "kɔːt ˌredˈhændɪd", {
    definition: "found while doing something wrong",
    definitionPt: "Pego no momento em que fazia algo errado.",
    translationPt: "Pego em flagrante",
    example: { text: "He was caught red-____ painting the rock.", answer: "handed", wrong: ["headed", "hands", "handled"], pt: "Ele foi pego em flagrante pintando a pedra." },
    topics: ['communication'],
  }),
  p("A picture is worth a thousand words", "ə ˈpɪktʃɚ ɪz wɝːθ ə ˈθaʊzənd wɝːdz", "ə ˈpɪktʃər ɪz wɜːθ ə ˈθaʊzənd wɜːdz", {
    definition: "an image can show more than a long explanation",
    definitionPt: "Uma imagem mostra mais que uma longa explicação.",
    translationPt: "Uma imagem vale mais que mil palavras",
    example: { text: "Look at this photo. A picture is worth a thousand ____.", answer: "words", wrong: ["worlds", "word", "wards"], pt: "Olha esta foto. Uma imagem vale mais que mil palavras." },
    topics: ['communication'],
  }),
]

const dlg1: Sense = dialogue("mount-rushmore-guided-visit", "A guided visit to the monument", {
  cefr: 'B2',
  summaryPt: "Com uma guia: dinamite, andaimes e cinzéis, os rostos gigantes e a história das Black Hills",
  topics: ['places', 'communication'],
  dialogue: {
    scene: "You join a guide on the terrace in front of the four carved faces. She tells you how they were made, and you talk about the history of the land.",
    scenePt: "Você acompanha uma guia no terraço em frente aos quatro rostos esculpidos. Ela conta como foram feitos, e vocês conversam sobre a história da terra.",
    partner: { name: "Ruth, the park guide", icon: "🗿" },
    turns: [
      { speaker: 'them', text: "Welcome to the monument! So, what’s your first impression?", pt: "Bem-vindos ao monumento! E então, qual é a primeira impressão?" },
      { speaker: 'you', text: "Wow. The faces are ____ than life!", answer: "larger", wrong: ["large", "lager", "longer"], pt: "Uau. Os rostos são grandiosos!" },
      { speaker: 'them', text: "Each face is about eighteen meters tall.", pt: "Cada rosto tem uns dezoito metros de altura." },
      { speaker: 'you', text: "Carving the mountain was a ____ task.", answer: "monumental", wrong: ["momentary", "monument", "mental"], pt: "Esculpir a montanha foi uma tarefa monumental." },
      { speaker: 'them', text: "It took fourteen years, from 1927 to 1941.", pt: "Levou catorze anos, de 1927 a 1941." },
      { speaker: 'you', text: "And the ____ died before the monument was finished, right?", answer: "sculptor", wrong: ["sculpture", "sculpted", "scalper"], pt: "E o escultor morreu antes de o monumento ficar pronto, não foi?" },
      { speaker: 'them', text: "Yes, a few months before. How do you think they removed so much rock?", pt: "Sim, poucos meses antes. Como vocês acham que tiraram tanta rocha?" },
      { speaker: 'you', text: "I read that workers ____ away 450,000 tons of rock.", answer: "blasted", wrong: ["blast", "boasted", "lasted"], pt: "Li que os trabalhadores explodiram 450 mil toneladas de rocha." },
      { speaker: 'them', text: "Right, with dynamite. And how did they place the dynamite?", pt: "Isso, com dinamite. E como colocavam a dinamite?" },
      { speaker: 'you', text: "Workers ____ holes in the rock for the dynamite.", answer: "drilled", wrong: ["drill", "thrilled", "grilled"], pt: "Os trabalhadores faziam furos na rocha para a dinamite." },
      { speaker: 'them', text: "Many of them were hanging from ropes. And to reach the top?", pt: "Muitos ficavam pendurados em cordas. E para chegar lá em cima?" },
      { speaker: 'you', text: "The workers climbed a wooden ____ every morning.", answer: "scaffold", wrong: ["scaffolds", "scuffle", "seafood"], pt: "Os trabalhadores subiam um andaime de madeira toda manhã." },
      { speaker: 'them', text: "And at the end, the fine details, like the eyes.", pt: "E no final, os detalhes finos, como os olhos." },
      { speaker: 'you', text: "Sculptors ____ the small details at the end.", answer: "chisel", wrong: ["chiseled", "chill", "chase"], pt: "Os escultores cinzelam os pequenos detalhes no final." },
      { speaker: 'them', text: "Look at Lincoln. Can you believe a person fits on his face?", pt: "Olhem o Lincoln. Dá para acreditar que uma pessoa cabe no rosto dele?" },
      { speaker: 'you', text: "Yes! I read that a worker stood on Lincoln’s ____.", answer: "chin", wrong: ["chain", "shin", "chins"], pt: "Sim! Li que um trabalhador ficou em pé no queixo do Lincoln." },
      { speaker: 'them', text: "Later, drive along the road to the east. There’s a surprise.", pt: "Mais tarde, peguem a estrada para o leste. Tem uma surpresa." },
      { speaker: 'you', text: "I know! From this road, you can see Washington’s ____.", answer: "profile", wrong: ["profit", "profiles", "portfolio"], pt: "Eu sei! Desta estrada, dá para ver o perfil de Washington." },
      { speaker: 'them', text: "And on a clear day, you can see the faces from very far away.", pt: "E num dia claro, dá para ver os rostos de muito longe." },
      { speaker: 'you', text: "Yes, the faces are ____ from twenty kilometers away.", answer: "visible", wrong: ["visual", "visibly", "vincible"], pt: "Sim, os rostos são visíveis a vinte quilômetros de distância." },
      { speaker: 'them', text: "But not everyone loves this place.", pt: "Mas nem todo mundo adora este lugar." },
      { speaker: 'you', text: "I know. The monument is ____ for many Native Americans.", answer: "controversial", wrong: ["conversational", "contraversial", "controlled"], pt: "Eu sei. O monumento é polêmico para muitos indígenas americanos." },
      { speaker: 'them', text: "Do you know why?", pt: "Sabem por quê?" },
      { speaker: 'you', text: "Because an 1868 ____ gave the Black Hills to the Lakota.", answer: "treaty", wrong: ["treatment", "treat", "treaties"], pt: "Porque um tratado de 1868 deu as Black Hills aos lakotas." },
      { speaker: 'them', text: "And what happened next?", pt: "E o que aconteceu depois?" },
      { speaker: 'you', text: "The government ____ the land after gold was found.", answer: "seized", accepted: ["took"], wrong: ["seize", "sized", "ceased"], pt: "O governo tomou as terras depois que encontraram ouro." },
      { speaker: 'them', text: "Exactly. And today, many Lakota still want the land back.", pt: "Exatamente. E hoje muitos lakotas ainda querem a terra de volta." },
      { speaker: 'you', text: "Yes, the Lakota want to ____ the Black Hills.", answer: "reclaim", wrong: ["reclaimed", "proclaim", "recline"], pt: "Sim, os lakotas querem recuperar as Black Hills." },
      { speaker: 'them', text: "So, what’s your opinion?", pt: "E então, qual é a sua opinião?" },
      { speaker: 'you', text: "It’s complicated. There are two sides to every ____.", answer: "story", wrong: ["store", "history", "stories"], pt: "É complicado. Toda história tem dois lados." },
    ],
  },
})

export const mountRushmoreDialogues: Sense[] = [dlg1]

const gus = { name: "Gus, o dono da locadora de motos", icon: "🏍️" }

const boss1: Dialogue = {
  scene: "You rent a motorcycle from Gus for the week of the big bike rally. While he fills in the papers, he asks what you thought of the monument.",
  scenePt: "Você aluga uma moto com o Gus para a semana do grande encontro de motos. Enquanto ele preenche os papéis, pergunta o que você achou do monumento.",
  partner: gus,
  turns: [
    { speaker: 'them', text: "So, did you see the presidents? Best place in America!", pt: "E aí, viu os presidentes? O melhor lugar da América!" },
    { speaker: 'you', text: "It’s impressive. But for some people, the faces on a sacred mountain are ____.", answer: "offensive", wrong: ["offended", "expensive", "defensive"], pt: "É impressionante. Mas para algumas pessoas, os rostos numa montanha sagrada são ofensivos." },
    { speaker: 'them', text: "Offensive? It’s our history!", pt: "Ofensivos? É a nossa história!" },
    { speaker: 'you', text: "Yes, but think about the land. The treaty was a broken ____.", answer: "promise", wrong: ["premise", "promises", "process"], pt: "Sim, mas pense na terra. O tratado foi uma promessa quebrada." },
    { speaker: 'them', text: "That was a hundred and fifty years ago.", pt: "Isso foi há cento e cinquenta anos." },
    { speaker: 'you', text: "Maybe, but the land question is still ____.", answer: "unresolved", wrong: ["resolved", "unrelated", "unsolvable"], pt: "Talvez, mas a questão das terras ainda não foi resolvida." },
    { speaker: 'them', text: "The courts decided. The government offered money.", pt: "A justiça decidiu. O governo ofereceu dinheiro." },
    { speaker: 'you', text: "And the Lakota refused it. The Black Hills are still ____ land.", answer: "disputed", wrong: ["deputed", "dispute", "distributed"], pt: "E os lakotas recusaram. As Black Hills ainda são terras disputadas." },
    { speaker: 'them', text: "Who refuses a billion dollars?", pt: "Quem recusa um bilhão de dólares?" },
    { speaker: 'you', text: "People who want the land, not the money. So I ask: who ____ owns the Black Hills?", answer: "rightfully", wrong: ["brightly", "frightfully", "righteously"], pt: "Gente que quer a terra, não o dinheiro. Então eu pergunto: quem é o dono legítimo das Black Hills?" },
    { speaker: 'them', text: "So what do you want? To blow up the faces?", pt: "Então o que você quer? Explodir os rostos?" },
    { speaker: 'you', text: "Of course not. The dynamite changed the mountain ____. That can’t be undone.", answer: "permanently", wrong: ["permanent", "prominently", "pertinently"], pt: "Claro que não. A dinamite mudou a montanha para sempre. Isso não tem volta." },
    { speaker: 'them', text: "Then what’s your point?", pt: "Então qual é o seu argumento?" },
    { speaker: 'you', text: "You can’t rewrite ____, but you can tell all of it.", answer: "history", wrong: ["story", "histories", "mystery"], pt: "Não dá para reescrever a história, mas dá para contá-la inteira." },
    { speaker: 'them', text: "Visitors come for the four faces, not for history lessons.", pt: "Os visitantes vêm pelos quatro rostos, não por aula de história." },
    { speaker: 'you', text: "I agree that the four faces are ____ of the country’s history.", answer: "symbolic", wrong: ["symbiotic", "symbols", "cymbalic"], pt: "Concordo que os quatro rostos são simbólicos da história do país." },
    { speaker: 'them', text: "Exactly! People feel proud here.", pt: "Exatamente! As pessoas sentem orgulho aqui." },
    { speaker: 'you', text: "Many visitors feel very ____ here, and that’s fine.", answer: "patriotic", wrong: ["patriot", "pathetic", "poetic"], pt: "Muitos visitantes se sentem muito patrióticos aqui, e tudo bem." },
    { speaker: 'them', text: "So what’s the problem?", pt: "Então qual é o problema?" },
    { speaker: 'you', text: "The land is the elephant in the ____. Nobody talks about it.", answer: "room", wrong: ["roof", "rooms", "broom"], pt: "A terra é o assunto que ninguém quer tocar. Ninguém fala disso." },
    { speaker: 'them', text: "Hmm. And what would you do?", pt: "Hmm. E o que você faria?" },
    { speaker: 'you', text: "We should ____ more space to the Lakota story, at the monument itself.", answer: "dedicate", wrong: ["delegate", "dedicated", "educate"], pt: "Deveríamos dedicar mais espaço à história lakota, no próprio monumento." },
    { speaker: 'them', text: "And give the land back too?", pt: "E devolver a terra também?" },
    { speaker: 'you', text: "At least start a real conversation. Maybe it’s time to right a ____.", answer: "wrong", wrong: ["write", "wing", "wrongs"], pt: "Pelo menos começar uma conversa de verdade. Talvez seja hora de reparar uma injustiça." },
    { speaker: 'them', text: "We don’t see eye to eye, but you have a point. Here are your keys.", pt: "A gente não pensa igual, mas você tem razão num ponto. Aqui estão as suas chaves." },
  ],
}

const boss2: Dialogue = {
  scene: "At the end of the week, you return the motorcycle. Gus walks around it slowly and says he’ll keep part of your deposit.",
  scenePt: "No fim da semana, você devolve a moto. O Gus dá a volta nela devagar e diz que vai ficar com parte do seu depósito.",
  partner: gus,
  turns: [
    { speaker: 'them', text: "Back already? Let me check the bike... Hmm. There’s a scratch on the handlebar.", pt: "Já voltou? Deixa eu olhar a moto... Hmm. Tem um arranhão no guidão." },
    { speaker: 'you', text: "The scratch on the ____ was there before.", answer: "handlebar", wrong: ["handrail", "handlebars", "handle"], pt: "O arranhão no guidão já estava lá antes." },
    { speaker: 'them', text: "I don’t remember any scratch.", pt: "Não me lembro de arranhão nenhum." },
    { speaker: 'you', text: "We did an ____ of the bike before I left. Remember?", answer: "inspection", wrong: ["inspiration", "inspector", "inception"], pt: "Fizemos uma vistoria da moto antes de eu sair. Lembra?" },
    { speaker: 'them', text: "Let me find the form... Hmm.", pt: "Deixa eu achar o formulário... Hmm." },
    { speaker: 'you', text: "There. That’s a ____ scratch; it’s on the inspection form.", answer: "pre-existing", accepted: ["old"], wrong: ["preexist", "pre-exiting", "persisting"], pt: "Aí. Esse é um arranhão preexistente; está no formulário de vistoria." },
    { speaker: 'them', text: "The form says “small scratch”. This one is big.", pt: "O formulário diz “arranhão pequeno”. Este é grande." },
    { speaker: 'you', text: "The scratch was ____ in the photo I took. Look, it’s the same size.", answer: "visible", wrong: ["visual", "visibly", "vincible"], pt: "O arranhão estava visível na foto que eu tirei. Olha, é do mesmo tamanho." },
    { speaker: 'them', text: "Photos can lie. I’m keeping two hundred dollars.", pt: "Foto engana. Vou ficar com duzentos dólares." },
    { speaker: 'you', text: "You can’t ____ money for damage I didn’t cause.", answer: "deduct", wrong: ["deduce", "deducted", "detect"], pt: "Você não pode descontar dinheiro por um dano que eu não causei." },
    { speaker: 'them', text: "You signed the waiver, partner.", pt: "Você assinou o termo, parceiro." },
    { speaker: 'you', text: "Yes, but the ____ says nothing about old scratches.", answer: "waiver", wrong: ["waver", "waiter", "wafer"], pt: "Sim, mas o termo não diz nada sobre arranhões antigos." },
    { speaker: 'them', text: "And the contract says you’re responsible for damage.", pt: "E o contrato diz que você é responsável pelos danos." },
    { speaker: 'you', text: "The contract limits my ____ to five hundred dollars, but this isn’t my damage at all.", answer: "liability", wrong: ["reliability", "ability", "liabilities"], pt: "O contrato limita a minha responsabilidade a quinhentos dólares, mas este dano nem é meu." },
    { speaker: 'them', text: "Maybe you dropped the bike at the rally.", pt: "Talvez você tenha derrubado a moto no encontro." },
    { speaker: 'you', text: "Never. Actually, the ____ got stuck, and the bike jumped forward. That’s dangerous!", answer: "throttle", wrong: ["bottle", "throttles", "thrust"], pt: "Nunca. Aliás, o acelerador travou, e a moto deu um pulo para a frente. Isso é perigoso!" },
    { speaker: 'them', text: "Stuck? Nobody told me that.", pt: "Travou? Ninguém me falou isso." },
    { speaker: 'you', text: "I’m telling you now. So please don’t pass the ____ to me; it’s your bike.", answer: "buck", wrong: ["book", "back", "bucks"], pt: "Estou falando agora. Então, por favor, não empurre a responsabilidade para mim; a moto é sua." },
    { speaker: 'them', text: "Hmm. Let me see your photo again... OK, a picture is worth a thousand words.", pt: "Hmm. Deixa eu ver a sua foto de novo... Tá, uma imagem vale mais que mil palavras." },
    { speaker: 'you', text: "Exactly. The deposit ____ belongs to me.", answer: "rightfully", wrong: ["brightly", "frightfully", "righteously"], pt: "Exatamente. O depósito é meu por direito." },
    { speaker: 'them', text: "And the other little marks?", pt: "E as outras marquinhas?" },
    { speaker: 'you', text: "After a week on the road? That’s normal wear and ____.", answer: "tear", wrong: ["tier", "tears", "tare"], pt: "Depois de uma semana na estrada? Isso é desgaste natural." },
    { speaker: 'them', text: "Fine, fine. Full deposit back. And I’ll fix that throttle today. Did you enjoy the ride, at least?", pt: "Tá bom, tá bom. Depósito inteiro de volta. E vou consertar esse acelerador hoje. Pelo menos você gostou do passeio?" },
    { speaker: 'you', text: "I loved it. Riding across the prairie... there’s nothing like the wind in your ____.", answer: "hair", wrong: ["hare", "hairs", "air"], pt: "Adorei. Atravessar a pradaria... não há nada como o vento no rosto." },
  ],
}

export const mountRushmoreBosses: Dialogue[] = [boss1, boss2]
