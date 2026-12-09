import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Cape Cod (B2): idioms and expressions, one long dialogue (a whale watching trip) and the boss conversations (a
// debate about seals, sharks and fishing and a complaint about a boat trip with no whales). Original content written
// for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const capeCodPhrases: Sense[] = [
  p("Smooth sailing", "smuːð ˈseɪlɪŋ", "smuːð ˈseɪlɪŋ", {
    definition: "easy progress with no problems",
    definitionPt: "Avanço fácil, sem problemas.",
    translationPt: "Mar de almirante, tudo tranquilo",
    example: { text: "After the first week, it was smooth ____.", answer: "sailing", wrong: ["sealing", "sailor", "selling"], pt: "Depois da primeira semana, foi tudo tranquilo." },
    topics: ['work'],
  }),
  p("Rock the boat", "rɑːk ðə boʊt", "rɒk ðə bəʊt", {
    definition: "cause problems by trying to change a situation that others are happy with",
    definitionPt: "Criar problemas tentando mudar uma situação com que os outros estão satisfeitos.",
    translationPt: "Criar caso, mexer no que está quieto",
    example: { text: "Everyone was happy, so I didn’t want to rock the ____.", answer: "boat", wrong: ["boot", "boats", "goat"], pt: "Todo mundo estava contente, então eu não quis criar caso." },
    topics: ['communication'],
  }),
  p("Make waves", "meɪk weɪvz", "meɪk weɪvz", {
    definition: "cause trouble or get a lot of attention by doing something new",
    definitionPt: "Causar confusão ou chamar muita atenção fazendo algo novo.",
    translationPt: "Agitar as coisas, causar alvoroço",
    example: { text: "The new law is making ____ in the fishing towns.", answer: "waves", wrong: ["wave", "caves", "ways"], pt: "A lei nova está causando alvoroço nas vilas de pescadores." },
    topics: ['communication'],
  }),
  p("Test the waters", "test ðə ˈwɔːtɚz", "test ðə ˈwɔːtəz", {
    definition: "try something carefully to see how people react before you decide",
    definitionPt: "Experimentar algo com cuidado para ver a reação das pessoas antes de decidir.",
    translationPt: "Sondar o terreno",
    example: { text: "Let’s test the ____ with a small menu first.", answer: "waters", wrong: ["water", "waiters", "wafers"], pt: "Vamos sondar o terreno com um cardápio pequeno primeiro." },
    topics: ['work'],
  }),
  p("Out of your depth", "aʊt əv jɔːr depθ", "aʊt əv jɔː depθ", {
    definition: "in a situation that is too difficult for your knowledge or skills",
    definitionPt: "Numa situação difícil demais para o seu conhecimento ou capacidade.",
    translationPt: "Fora da sua alçada, perdido",
    example: { text: "On a real fishing boat, I was completely out of my ____.", answer: "depth", wrong: ["death", "depths", "debt"], pt: "Num barco de pesca de verdade, eu estava completamente perdido." },
    topics: ['feelings', 'work'],
  }),
  p("Like a fish out of water", "laɪk ə fɪʃ aʊt əv ˈwɔːtɚ", "laɪk ə fɪʃ aʊt əv ˈwɔːtə", {
    definition: "uncomfortable because you are in a place or situation that is new to you",
    definitionPt: "Desconfortável por estar num lugar ou situação que é novidade para você.",
    translationPt: "Como um peixe fora d’água",
    example: { text: "At the fancy party, I felt like a ____ out of water.", answer: "fish", wrong: ["fist", "dish", "fishes"], pt: "Na festa chique, eu me senti como um peixe fora d’água." },
    topics: ['feelings'],
  }),
  p("Weather the storm", "ˈweðɚ ðə stɔːrm", "ˈweðə ðə stɔːm", {
    definition: "get through a difficult time without serious damage",
    definitionPt: "Passar por um momento difícil sem grandes estragos.",
    translationPt: "Aguentar o tranco",
    example: { text: "The small fishing town weathered the ____.", answer: "storm", wrong: ["store", "storms", "stone"], pt: "A pequena vila de pescadores aguentou o tranco." },
    topics: ['feelings'],
  }),
  p("Batten down the hatches", "ˈbætən daʊn ðə ˈhætʃɪz", "ˈbætən daʊn ðə ˈhætʃɪz", {
    definition: "get ready for a difficult time",
    definitionPt: "Preparar-se para um momento difícil.",
    translationPt: "Preparar-se para o pior",
    example: { text: "Winter is coming, so batten down the ____.", answer: "hatches", wrong: ["hatchets", "hatch", "matches"], pt: "O inverno está chegando, então prepare-se para o pior." },
    topics: ['actions'],
  }),
  p("Sink or swim", "sɪŋk ɔːr swɪm", "sɪŋk ɔː swɪm", {
    definition: "fail or succeed with no help from anyone",
    definitionPt: "Fracassar ou vencer sem a ajuda de ninguém.",
    translationPt: "Ou vai ou racha",
    example: { text: "On my first day on the boat, it was sink or ____.", answer: "swim", wrong: ["swam", "swing", "skim"], pt: "No meu primeiro dia no barco, era ou vai ou racha." },
    topics: ['work'],
  }),
  p("Hook, line and sinker", "hʊk laɪn ənd ˈsɪŋkɚ", "hʊk laɪn ənd ˈsɪŋkə", {
    definition: "completely, especially when you believe a lie",
    definitionPt: "Completamente, principalmente quando se acredita numa mentira.",
    translationPt: "Direitinho, sem desconfiar de nada",
    example: { text: "I told him it was a shark, and he believed it hook, line and ____.", answer: "sinker", wrong: ["sinner", "sinkers", "thinker"], pt: "Eu disse que era um tubarão, e ele acreditou direitinho." },
    topics: ['communication'],
  }),
  p("Happy as a clam", "ˈhæpi æz ə klæm", "ˈhæpi æz ə klæm", {
    definition: "very happy and satisfied",
    definitionPt: "Muito feliz e satisfeito.",
    translationPt: "Feliz da vida",
    example: { text: "With a plate of fried fish, my dad is happy as a ____.", answer: "clam", wrong: ["calm", "clams", "clan"], pt: "Com um prato de peixe frito, o meu pai fica feliz da vida." },
    topics: ['feelings'],
  }),
  p("All hands on deck", "ɔːl hændz ɑːn dek", "ɔːl hændz ɒn dek", {
    definition: "everyone needs to help now",
    definitionPt: "Todo mundo precisa ajudar agora.",
    translationPt: "Todo mundo ajudando",
    example: { text: "The restaurant is full tonight. All hands on ____!", answer: "deck", wrong: ["desk", "dock", "decks"], pt: "O restaurante está lotado hoje. Todo mundo ajudando!" },
    topics: ['work'],
  }),
  p("Take the wind out of someone’s sails", "teɪk ðə wɪnd aʊt əv ˈsʌmwʌnz seɪlz", "teɪk ðə wɪnd aʊt əv ˈsʌmwʌnz seɪlz", {
    definition: "make someone feel less sure or excited, often by saying something unexpected",
    definitionPt: "Fazer alguém perder a confiança ou o entusiasmo, muitas vezes dizendo algo inesperado.",
    translationPt: "Cortar o barato, desarmar alguém",
    example: { text: "My question took the wind out of his ____.", answer: "sails", wrong: ["sales", "nails", "sail"], pt: "A minha pergunta desarmou ele." },
    topics: ['communication', 'feelings'],
  }),
  p("Shape up or ship out", "ʃeɪp ʌp ɔːr ʃɪp aʊt", "ʃeɪp ʌp ɔː ʃɪp aʊt", {
    definition: "start behaving or working better, or leave",
    definitionPt: "Comece a se comportar ou trabalhar melhor, ou vá embora.",
    translationPt: "Ou melhora ou cai fora",
    example: { text: "The skipper told the lazy sailor: shape up or ____ out!", answer: "ship", wrong: ["sheep", "shop", "ships"], pt: "O capitão disse ao marinheiro preguiçoso: ou melhora ou cai fora!" },
    topics: ['work'],
  }),
  p("Get your feet wet", "ɡet jɔːr fiːt wet", "ɡet jɔː fiːt wet", {
    definition: "try something new for the first time, in a small way",
    definitionPt: "Experimentar algo novo pela primeira vez, aos poucos.",
    translationPt: "Dar os primeiros passos",
    example: { text: "Start with a short kayak trip to get your feet ____.", answer: "wet", wrong: ["wit", "west", "wed"], pt: "Comece com um passeio curto de caiaque para dar os primeiros passos." },
    topics: ['hobbies'],
  }),
]

const dlg1: Sense = dialogue("cape-cod-whale-watching-trip", "A whale watching trip", {
  cefr: 'B2',
  summaryPt: "Com uma bióloga num barco de passeio: gaivotas, boias, plâncton, o jato de uma jubarte, uma baleia presa em cordas e um chapéu que voou para o mar",
  topics: ['animals', 'nature'],
  dialogue: {
    scene: "You join a whale watching boat at the tip of the cape. A naturalist explains everything on the way.",
    scenePt: "Você entra num barco de observação de baleias na ponta do cabo. Uma bióloga explica tudo pelo caminho.",
    partner: { name: "Jen, a naturalist on the whale boat", icon: "🐋" },
    turns: [
      { speaker: 'them', text: "Welcome aboard! Hold your food tight. The birds here are thieves.", pt: "Bem-vindo a bordo! Segure bem a comida. Os pássaros daqui são ladrões." },
      { speaker: 'you', text: "Too late! A gull ____ down and stole my sandwich!", answer: "swooped", wrong: ["swoop", "swapped", "snooped"], pt: "Tarde demais! Uma gaivota deu um rasante e roubou o meu sanduíche!" },
      { speaker: 'them', text: "Ha! Welcome to Cape Cod. Look at the harbor as we leave.", pt: "Ha! Bem-vindo a Cape Cod. Olha o porto enquanto saímos." },
      { speaker: 'you', text: "So pretty. Colorful buoys are ____ in the harbor.", answer: "bobbing", wrong: ["bobbed", "robbing", "bombing"], pt: "Que bonito. Boias coloridas estão balançando no porto." },
      { speaker: 'them', text: "Each buoy marks a lobster trap on the bottom.", pt: "Cada boia marca uma armadilha de lagosta no fundo." },
      { speaker: 'you', text: "I see. Fishermen ____ lobsters in wooden or metal cages.", answer: "trap", wrong: ["traps", "trip", "tap"], pt: "Entendo. Os pescadores pegam lagostas em gaiolas de madeira ou metal." },
      { speaker: 'them', text: "Why do whales come here every summer? Any idea?", pt: "Por que as baleias vêm para cá todo verão? Alguma ideia?" },
      { speaker: 'you', text: "Food! Whales come here in summer because of the ____.", answer: "plankton", wrong: ["planktons", "plank", "plantain"], pt: "Comida! As baleias vêm para cá no verão por causa do plâncton." },
      { speaker: 'them', text: "Exactly. And they come all the way from the Caribbean.", pt: "Exatamente. E elas vêm lá do Caribe." },
      { speaker: 'you', text: "Wow. So humpback whales are ____ animals.", answer: "migratory", wrong: ["migrant", "migrating", "mandatory"], pt: "Uau. Então as baleias-jubarte são animais migratórios." },
      { speaker: 'them', text: "Look! At two o’clock! Did you see that?", pt: "Olha! Às duas horas! Você viu aquilo?" },
      { speaker: 'you', text: "Yes! Water shot out of the whale’s ____!", answer: "blowhole", wrong: ["blowholes", "pothole", "blowtorch"], pt: "Sim! A água saiu em jato do espiráculo da baleia!" },
      { speaker: 'them', text: "That’s a humpback. Wait, where did she go?", pt: "É uma jubarte. Espera, para onde ela foi?" },
      { speaker: 'you', text: "The whale ____ and came up a minute later. There!", answer: "submerged", wrong: ["submerge", "submitted", "emerged"], pt: "A baleia submergiu e voltou um minuto depois. Lá!" },
      { speaker: 'them', text: "Look at the white spots on her head and fins.", pt: "Olha as manchas brancas na cabeça e nas nadadeiras dela." },
      { speaker: 'you', text: "Those are barnacles, right? Humpback whales carry hundreds of kilos of ____.", answer: "barnacles", wrong: ["barnacle", "binoculars", "barracks"], pt: "São cracas, né? As baleias-jubarte carregam centenas de quilos de cracas." },
      { speaker: 'them', text: "Right. Oh no, look at her tail. There’s a rope on it.", pt: "Isso. Ah, não, olha a cauda dela. Tem uma corda nela." },
      { speaker: 'you', text: "Poor thing! A young whale got ____ in fishing ropes?", answer: "entangled", wrong: ["entangle", "untangled", "rectangled"], pt: "Coitada! Uma baleia jovem ficou enroscada em cordas de pesca?" },
      { speaker: 'them', text: "Yes. I’m calling the rescue team now. They’re experts.", pt: "Sim. Estou chamando a equipe de resgate agora. Eles são especialistas." },
      { speaker: 'you', text: "I hope they help her. Every ____ goes on the board at the harbor, right?", answer: "sighting", wrong: ["sightings", "sitting", "lighting"], pt: "Espero que ajudem. Todo avistamento vai para o quadro do porto, né?" },
      { speaker: 'them', text: "Yes, with photos. Careful, the wind is getting strong!", pt: "Sim, com fotos. Cuidado, o vento está ficando forte!" },
      { speaker: 'you', text: "Oh no! My hat flew ____ in the wind!", answer: "overboard", wrong: ["onboard", "overbored", "aboard"], pt: "Ah, não! O meu chapéu voou para o mar com o vento!" },
      { speaker: 'them', text: "Ha! A gift for the whales. Time to go back.", pt: "Ha! Um presente para as baleias. Hora de voltar." },
      { speaker: 'you', text: "What a day! I was happy as a ____ out there, even without my sandwich.", answer: "clam", wrong: ["calm", "clams", "clan"], pt: "Que dia! Eu fiquei feliz da vida lá fora, mesmo sem o meu sanduíche." },
    ],
  },
})

export const capeCodDialogues: Sense[] = [dlg1]

const ed = { name: "Capitão Ed, o pescador de lagosta", icon: "⚓" }

const boss1: Dialogue = {
  scene: "Captain Ed has fished for lobster for forty years. He says there are too many seals now, that they eat all the fish and bring sharks, and that the government should reduce them. He wants to debate it with you.",
  scenePt: "O Capitão Ed pesca lagosta há quarenta anos. Ele diz que agora tem foca demais, que elas comem todo o peixe e trazem tubarões, e que o governo devia diminuir o número delas. Ele quer debater isso com você.",
  partner: ed,
  turns: [
    { speaker: 'them', text: "See those seals on the beach? Thousands of them! When I was a boy, we never saw one.", pt: "Está vendo aquelas focas na praia? Milhares delas! Quando eu era menino, a gente nunca via uma." },
    { speaker: 'you', text: "That’s good news, isn’t it? Seals are ____ here again.", answer: "abundant", wrong: ["abandoned", "abundance", "absent"], pt: "Isso é boa notícia, não é? As focas estão abundantes aqui de novo." },
    { speaker: 'them', text: "Good news? They eat my fish! And the sharks follow them to the beach.", pt: "Boa notícia? Elas comem o meu peixe! E os tubarões vão atrás delas até a praia." },
    { speaker: 'you', text: "I know. There were three shark ____ this week.", answer: "sightings", wrong: ["sighting", "sittings", "lightings"], pt: "Eu sei. Houve três avistamentos de tubarão nesta semana." },
    { speaker: 'them', text: "Exactly! So the government should reduce the seals. Simple.", pt: "Exatamente! Então o governo devia diminuir as focas. Simples." },
    { speaker: 'you', text: "Wait. Before the seals came back, cod was already disappearing. Big boats ____ the cod until almost none were left.", answer: "overfished", wrong: ["overfish", "overflowed", "outfished"], pt: "Espera. Antes de as focas voltarem, o bacalhau já estava sumindo. Barcos grandes pescaram bacalhau demais até quase não sobrar nenhum." },
    { speaker: 'them', text: "Those were foreign boats, not us!", pt: "Eram barcos estrangeiros, não a gente!" },
    { speaker: 'you', text: "True. One big ____ catches more fish than ten small boats.", answer: "trawler", wrong: ["trawlers", "trailer", "trowel"], pt: "É verdade. Uma traineira grande pega mais peixe que dez barcos pequenos." },
    { speaker: 'them', text: "So blame the trawlers, not me. But the seals are a problem now.", pt: "Então culpe as traineiras, não eu. Mas as focas são um problema agora." },
    { speaker: 'you', text: "Today, cod is ____, and the fish is expensive. I understand your problem.", answer: "scarce", wrong: ["scary", "scarcely", "scars"], pt: "Hoje o bacalhau é escasso, e o peixe é caro. Entendo o seu problema." },
    { speaker: 'them', text: "Thank you! Fishermen worry about the dwindling number of cod every day.", pt: "Obrigado! Os pescadores se preocupam todo dia com a quantidade cada vez menor de bacalhau." },
    { speaker: 'you', text: "But the idea of killing seals is making ____ in the fishing towns already. Tourists come to see them!", answer: "waves", wrong: ["wave", "caves", "ways"], pt: "Mas a ideia de matar focas já está causando alvoroço nas vilas de pescadores. Os turistas vêm para ver as focas!" },
    { speaker: 'them', text: "Tourists! They don’t know anything about the sea.", pt: "Turistas! Eles não sabem nada do mar." },
    { speaker: 'you', text: "Maybe. But the town lives on tourists now. Most restaurants here open seasonally, from May to October.", pt: "Talvez. Mas a cidade vive dos turistas agora. A maioria dos restaurantes daqui abre por temporada, de maio a outubro.", wrong: ["Maybe. But the town lives of tourists now. Most restaurants here opens seasonal, since May to October.", "Maybe. But the town is living from tourists. Most of restaurants here open in season, of May until October.", "Maybe. But town lives for tourists now. The most restaurants here open seasonally, from May at October."] },
    { speaker: 'them', text: "Hmm. They do buy a lot of lobster rolls.", pt: "Hmm. Eles compram muito sanduíche de lagosta mesmo." },
    { speaker: 'you', text: "So let’s test the ____: fewer big boats, more fish, and seal tours for tourists.", answer: "waters", wrong: ["water", "waiters", "wafers"], pt: "Então vamos sondar o terreno: menos barcos grandes, mais peixe e passeios de foca para os turistas." },
    { speaker: 'them', text: "Seal tours? Me? Ha! I don’t know what to say.", pt: "Passeio de foca? Eu? Ha! Nem sei o que dizer." },
    { speaker: 'you', text: "Sorry! I didn’t want to take the wind out of your ____.", answer: "sails", wrong: ["sales", "nails", "sail"], pt: "Desculpe! Eu não queria desarmar você." },
    { speaker: 'them', text: "Fine. I still don’t like seals. But you argue like an old sailor.", pt: "Tá bom. Eu continuo não gostando de foca. Mas você argumenta como um velho marinheiro." },
    { speaker: 'you', text: "Thank you, captain. The small fishing town weathered the ____ before; it will again.", answer: "storm", wrong: ["store", "storms", "stone"], pt: "Obrigado, capitão. A pequena vila de pescadores já aguentou o tranco antes; vai aguentar de novo." },
  ],
}

const boss2: Dialogue = {
  scene: "Captain Ed also runs a cheap whale watching trip on his old boat. You went yesterday, and it didn’t go well. Today you go back to the harbor to talk to him.",
  scenePt: "O Capitão Ed também faz um passeio barato de observação de baleias no barco velho dele. Você foi ontem, e não deu certo. Hoje você volta ao porto para falar com ele.",
  partner: ed,
  turns: [
    { speaker: 'them', text: "Ahoy! Did you enjoy the whales yesterday?", pt: "Ahoy! Gostou das baleias ontem?" },
    { speaker: 'you', text: "What whales? Your company promises a whale ____ on every trip.", answer: "sighting", wrong: ["sightings", "sitting", "lighting"], pt: "Que baleias? A sua empresa promete avistar baleia em todo passeio." },
    { speaker: 'them', text: "The whales were shy yesterday. It happens.", pt: "As baleias estavam tímidas ontem. Acontece." },
    { speaker: 'you', text: "And the boat... Is this old boat really ____?", answer: "seaworthy", wrong: ["seawater", "trustworthy", "seaward"], pt: "E o barco... Este barco velho está mesmo em condições de navegar?" },
    { speaker: 'them', text: "Of course! She’s sixty years old and strong as a whale.", pt: "Claro! Ele tem sessenta anos e é forte como uma baleia." },
    { speaker: 'you', text: "There was water coming in! A rock made a hole in the ____?", answer: "hull", wrong: ["hall", "hill", "hulls"], pt: "Estava entrando água! Uma pedra fez um buraco no casco?" },
    { speaker: 'them', text: "A tiny hole. That’s why we have buckets.", pt: "Um buraquinho. É para isso que temos baldes." },
    { speaker: 'you', text: "And then the wind got stronger. A ____ blew all afternoon.", answer: "gale", wrong: ["gall", "gate", "gales"], pt: "E aí o vento ficou mais forte. Uma ventania soprou a tarde toda." },
    { speaker: 'them', text: "A little wind. Real sailors love it!", pt: "Um ventinho. Marinheiro de verdade adora!" },
    { speaker: 'you', text: "I’m not a real sailor. On a real fishing boat, I was completely out of my ____.", answer: "depth", wrong: ["death", "depths", "debt"], pt: "Eu não sou marinheiro de verdade. Num barco de pesca de verdade, eu estava completamente perdido." },
    { speaker: 'them', text: "You looked a bit green, yes.", pt: "Você estava meio verde, é verdade." },
    { speaker: 'you', text: "Then your helper said, \"Sink or swim!\" and laughed. On my first day on the boat, it was sink or ____.", answer: "swim", wrong: ["swam", "swing", "skim"], pt: "Aí o seu ajudante disse: \"Ou vai ou racha!\" e riu. No meu primeiro dia no barco, era ou vai ou racha." },
    { speaker: 'them', text: "Kevin? He’s new. I’ll talk to him: shape up or ship out!", pt: "O Kevin? Ele é novo. Vou falar com ele: ou melhora ou cai fora!" },
    { speaker: 'you', text: "Thank you. Also, the ____ turned the boat back because of the storm, but nobody explained anything.", answer: "skipper", wrong: ["skippers", "slipper", "shipper"], pt: "Obrigado. E o capitão deu meia-volta com o barco por causa da tempestade, mas ninguém explicou nada." },
    { speaker: 'them', text: "I was the skipper! I was busy keeping us alive!", pt: "O capitão era eu! Eu estava ocupado mantendo a gente vivo!" },
    { speaker: 'you', text: "I understand, and thank you. But I want my money back. No whales, no money.", pt: "Entendo, e obrigado. Mas quero o meu dinheiro de volta. Sem baleias, sem dinheiro.", wrong: ["I understand, and thanks you. But I want back my money. Without whales, without money.", "I am understanding, and thank. But I want my money of back. No whale, no moneys.", "I understood, and thank you. But I want my money return. Not whales, not money."] },
    { speaker: 'them', text: "OK, OK. Full refund. And tomorrow, a free trip on my cousin’s new boat. Big, dry, and the whales love it.", pt: "Tá, tá. Reembolso total. E amanhã, um passeio grátis no barco novo do meu primo. Grande, seco, e as baleias adoram." },
    { speaker: 'you', text: "Deal. And the restaurant buys the fishermen’s ____ every morning, right? Lunch is on you!", answer: "catch", wrong: ["cash", "catches", "match"], pt: "Fechado. E o restaurante compra a pescaria dos pescadores toda manhã, né? O almoço é por sua conta!" },
    { speaker: 'them', text: "Ha! Fine. Fried scallops for my favorite complainer.", pt: "Ha! Tá bom. Vieiras fritas para o meu reclamão favorito." },
    { speaker: 'you', text: "Perfect. I ordered fried ____ with fries last time, and they were amazing.", answer: "scallops", wrong: ["scallop", "scalpels", "gallops"], pt: "Perfeito. Pedi vieiras fritas com batata da última vez, e estavam incríveis." },
  ],
}

export const capeCodBosses: Dialogue[] = [boss1, boss2]
