import { dialogue, phrase } from '../../helpers.ts'
import type { Dialogue, Sense } from '../../types.ts'

// Banff (B2): idioms and expressions, one long dialogue (hot springs and elk in town) and the boss
// conversations (contesting a park fine and a town debate about a new hotel). Original content written for WordTrip.

const p = (text: string, ipaUS: string, ipaUK: string, f: Omit<Parameters<typeof phrase>[3], 'cefr'>) =>
  phrase(text, ipaUS, ipaUK, { cefr: 'B2', ...f })

export const banffPhrases: Sense[] = [
  p("A fed bear is a dead bear", "ə fed ber ɪz ə ded ber", "ə fed beər ɪz ə ded beə", {
    definition: "when people give food to a wild animal, it loses its fear and usually has to be killed",
    definitionPt: "Quando as pessoas dão comida a um animal selvagem, ele perde o medo e geralmente tem que ser sacrificado.",
    translationPt: "Urso alimentado é urso morto",
    example: { text: "Never feed them: a ____ bear is a dead bear.", answer: "fed", wrong: ["feed", "fat", "bed"], pt: "Nunca dê comida a eles: urso alimentado é urso morto." },
    topics: ['animals', 'nature'],
  }),
  p("Let me off the hook", "let mi ɔːf ðə hʊk", "let mi ɒf ðə hʊk", {
    definition: "free me from a punishment or a duty",
    definitionPt: "Me livrar de uma punição ou de uma obrigação.",
    translationPt: "Me livrar dessa, deixar passar",
    example: { text: "It was my first time; can you let me off the ____?", answer: "hook", wrong: ["hood", "book", "hooks"], pt: "Foi a minha primeira vez; dá para deixar passar?" },
    topics: ['communication'],
  }),
  p("Ignorance is no excuse", "ˈɪɡnərəns ɪz noʊ ɪkˈskjuːs", "ˈɪɡnərəns ɪz nəʊ ɪkˈskjuːs", {
    definition: "not knowing a rule doesn’t mean you can break it",
    definitionPt: "Não conhecer uma regra não dá o direito de quebrá-la.",
    translationPt: "Não saber não é desculpa",
    example: { text: "Sorry, but ignorance is no ____.", answer: "excuse", wrong: ["excuses", "accuse", "exception"], pt: "Desculpe, mas não saber não é desculpa." },
    topics: ['communication'],
  }),
  p("Rules are rules", "ruːlz ɑːr ruːlz", "ruːlz ɑː ruːlz", {
    definition: "everyone must follow the regulations, with no exceptions",
    definitionPt: "Todo mundo tem que seguir as normas, sem exceções.",
    translationPt: "Regra é regra",
    example: { text: "I understand, but rules are ____.", answer: "rules", wrong: ["rulers", "roles", "rule"], pt: "Eu entendo, mas regra é regra." },
    topics: ['communication'],
  }),
  p("Give me the benefit of the doubt", "ɡɪv mi ðə ˈbenəfɪt əv ðə daʊt", "ɡɪv mi ðə ˈbenɪfɪt əv ðə daʊt", {
    definition: "believe me, even though you can’t be sure I’m telling the truth",
    definitionPt: "Acreditar em mim, mesmo sem ter certeza de que estou dizendo a verdade.",
    translationPt: "Me dê um voto de confiança",
    example: { text: "Please give me the benefit of the ____.", answer: "doubt", wrong: ["debt", "doubts", "door"], pt: "Por favor, me dê um voto de confiança." },
    topics: ['communication'],
  }),
  p("I’ve learned my lesson", "aɪv lɝːnd maɪ ˈlesən", "aɪv lɜːnd maɪ ˈlesən", {
    definition: "a bad experience taught me not to do something again",
    definitionPt: "Uma experiência ruim me ensinou a não fazer algo de novo.",
    translationPt: "Aprendi a lição",
    example: { text: "Trust me, I’ve learned my ____.", answer: "lesson", wrong: ["lessons", "listen", "lemon"], pt: "Pode acreditar, aprendi a lição." },
    topics: ['communication', 'feelings'],
  }),
  p("You can’t have it both ways", "ju kænt hæv ɪt boʊθ weɪz", "ju kɑːnt hæv ɪt bəʊθ weɪz", {
    definition: "you can’t have two things that don’t go together",
    definitionPt: "Não dá para ter duas coisas que não combinam.",
    translationPt: "Não dá para ter tudo",
    example: { text: "You can’t have it both ____: more hotels and more wildlife.", answer: "ways", wrong: ["way", "waves", "weighs"], pt: "Não dá para ter tudo: mais hotéis e mais animais selvagens." },
    topics: ['communication'],
  }),
  p("A slippery slope", "ə ˈslɪpəri sloʊp", "ə ˈslɪpəri sləʊp", {
    definition: "a small first step that will lead to bigger and worse things",
    definitionPt: "Um primeiro passo pequeno que vai levar a coisas maiores e piores.",
    translationPt: "Um caminho perigoso, uma porta aberta",
    example: { text: "One new hotel is a ____ slope.", answer: "slippery", wrong: ["sleepy", "slipper", "slippers"], pt: "Um hotel novo é uma porta aberta para mais." },
    topics: ['communication'],
  }),
  p("Up close and personal", "ʌp kloʊs ənd ˈpɝːsənəl", "ʌp kləʊs ənd ˈpɜːsənəl", {
    definition: "very near, so you can see everything",
    definitionPt: "Bem de perto, dando para ver tudo.",
    translationPt: "Bem de pertinho",
    example: { text: "We saw a grizzly up close and ____.", answer: "personal", wrong: ["personnel", "personally", "professional"], pt: "Vimos um urso-pardo bem de pertinho." },
    topics: ['animals', 'descriptions'],
  }),
  p("Just this once", "dʒʌst ðɪs wʌns", "dʒʌst ðɪs wʌns", {
    definition: "only on this occasion, as an exception",
    definitionPt: "Só nesta ocasião, como exceção.",
    translationPt: "Só desta vez",
    example: { text: "Can you let it go just this ____?", answer: "once", wrong: ["one", "ounce", "own"], pt: "Dá para deixar passar só desta vez?" },
    topics: ['time', 'communication'],
  }),
  p("Bend the rules", "bend ðə ruːlz", "bend ðə ruːlz", {
    definition: "allow something that is not usually permitted",
    definitionPt: "Permitir algo que normalmente não é permitido.",
    translationPt: "Abrir uma exceção, dar um jeitinho",
    example: { text: "I can’t ____ the rules for you.", answer: "bend", wrong: ["band", "bent", "bond"], pt: "Não posso abrir uma exceção para você." },
    topics: ['communication'],
  }),
  p("It’s for your own good", "ɪts fɔːr jʊr oʊn ɡʊd", "ɪts fɔː jɔːr əʊn ɡʊd", {
    definition: "this is unpleasant, but it will help or protect you",
    definitionPt: "Isso é chato, mas vai te ajudar ou proteger.",
    translationPt: "É para o seu próprio bem",
    example: { text: "The closure is for your own ____.", answer: "good", wrong: ["goods", "food", "wood"], pt: "O fechamento é para o seu próprio bem." },
    topics: ['communication'],
  }),
  p("Ruffle some feathers", "ˈrʌfəl sʌm ˈfeðɚz", "ˈrʌfəl sʌm ˈfeðəz", {
    definition: "upset or annoy some people",
    definitionPt: "Incomodar ou irritar algumas pessoas.",
    translationPt: "Mexer num vespeiro, desagradar alguns",
    example: { text: "Limiting hotels will ruffle some ____.", answer: "feathers", wrong: ["fathers", "leathers", "feather"], pt: "Limitar os hotéis vai desagradar alguns." },
    topics: ['communication', 'feelings'],
  }),
  p("Live and let live", "lɪv ənd let lɪv", "lɪv ənd let lɪv", {
    definition: "accept that others live in their own way, and don’t bother them",
    definitionPt: "Aceitar que os outros vivam do seu jeito, sem incomodá-los.",
    translationPt: "Viva e deixe viver",
    example: { text: "Live and ____ live: the animals were here first.", answer: "let", wrong: ["lets", "lead", "left"], pt: "Viva e deixe viver: os animais estavam aqui primeiro." },
    topics: ['communication'],
  }),
  p("Strike a balance", "straɪk ə ˈbæləns", "straɪk ə ˈbæləns", {
    definition: "find a fair middle point between two different needs",
    definitionPt: "Encontrar um meio-termo justo entre duas necessidades diferentes.",
    translationPt: "Encontrar um equilíbrio",
    example: { text: "We need to strike a ____ between tourism and nature.", answer: "balance", wrong: ["balcony", "ballot", "balances"], pt: "Precisamos encontrar um equilíbrio entre turismo e natureza." },
    topics: ['communication', 'nature'],
  }),
]

const dlg1: Sense = dialogue("banff-hot-springs-elk", "Hot springs and elk in town", {
  cefr: 'B2',
  summaryPt: "Depois do esqui: fontes termais com cheiro de enxofre, sauna, e alces no cio pela cidade",
  topics: ['nature', 'animals'],
  dialogue: {
    scene: "After a day of skiing, a local friend takes you to the hot springs pool. Then you walk back through town, where the elk live.",
    scenePt: "Depois de um dia de esqui, uma amiga local te leva à piscina das fontes termais. Depois vocês voltam a pé pela cidade, onde vivem os alces.",
    partner: { name: "Mia, a local friend", icon: "♨️" },
    turns: [
      { speaker: 'them', text: "So, how was your first day on the mountain?", pt: "E aí, como foi o seu primeiro dia na montanha?" },
      { speaker: 'you', text: "Great, but my legs hurt! We took the ____ to the top of the slope five times.", answer: "chairlift", wrong: ["chairlifts", "chair", "airlift"], pt: "Ótimo, mas minhas pernas doem! Pegamos o teleférico até o topo da pista cinco vezes." },
      { speaker: 'them', text: "Then get in the pool. It’s about 39 degrees.", pt: "Então entre na piscina. Está uns 39 graus." },
      { speaker: 'you', text: "Ahh... The hot water ____ my tired legs already!", answer: "soothes", wrong: ["smooths", "soothe", "soaks"], pt: "Ahh... A água quente já alivia as minhas pernas cansadas!" },
      { speaker: 'them', text: "Do you smell that? Some people hate it.", pt: "Está sentindo esse cheiro? Tem gente que odeia." },
      { speaker: 'you', text: "Yes! The hot springs smell like ____.", answer: "sulfur", accepted: ["sulphur"], wrong: ["sugar", "silver", "sulfate"], pt: "Sim! As fontes termais cheiram a enxofre." },
      { speaker: 'them', text: "It’s natural. People came here for their health more than a hundred years ago.", pt: "É natural. As pessoas vinham aqui pela saúde há mais de cem anos." },
      { speaker: 'you', text: "Hot springs ____ stress, people say. Is it true?", answer: "relieve", wrong: ["relive", "believe", "relieves"], pt: "Fontes termais aliviam o estresse, dizem. É verdade?" },
      { speaker: 'them', text: "For me, yes! Tomorrow you should try the spa at my hotel.", pt: "Para mim, sim! Amanhã você devia experimentar o spa do meu hotel." },
      { speaker: 'you', text: "Maybe, but a day at the ____ costs two hundred dollars!", answer: "spa", wrong: ["spy", "spar", "span"], pt: "Talvez, mas um dia no spa custa duzentos dólares!" },
      { speaker: 'them', text: "Ha! The cheap option is the sauna at the sports center.", pt: "Ha! A opção barata é a sauna do centro esportivo." },
      { speaker: 'you', text: "Last time I sat in the ____ for ten minutes and almost fainted.", answer: "sauna", wrong: ["salon", "saunas", "sonar"], pt: "Da última vez, fiquei sentado na sauna por dez minutos e quase desmaiei." },
      { speaker: 'them', text: "Let’s walk back now. Look, on the grass by the school!", pt: "Vamos voltar a pé agora. Olha, na grama perto da escola!" },
      { speaker: 'you', text: "Wow, male elk grow new ____ every year, right? That one is huge!", answer: "antlers", wrong: ["anklets", "antler", "anthems"], pt: "Uau, os alces machos ganham chifres novos todo ano, né? Aquele é enorme!" },
      { speaker: 'them', text: "Yes, and it’s September, so stay far away from him.", pt: "Sim, e estamos em setembro, então fique bem longe dele." },
      { speaker: 'you', text: "I know. During the ____, male elk become aggressive.", answer: "rut", wrong: ["rat", "rust", "root"], pt: "Eu sei. Durante o cio, os alces machos ficam agressivos." },
      { speaker: 'them', text: "Do you hear that strange sound? Like a whistle?", pt: "Está ouvindo esse som estranho? Parece um apito." },
      { speaker: 'you', text: "Listen! An elk is ____ near the river.", answer: "bugling", wrong: ["bubbling", "bugle", "burgling"], pt: "Escute! Um alce está bramindo perto do rio." },
      { speaker: 'them', text: "He’s calling the females. Don’t run and don’t shout, OK?", pt: "Ele está chamando as fêmeas. Não corra e não grite, tá?" },
      { speaker: 'you', text: "Right. Don’t ____ the elk; move slowly.", answer: "startle", accepted: ["scare"], wrong: ["startled", "start", "settle"], pt: "Certo. Não assuste o alce; mexa-se devagar." },
      { speaker: 'them', text: "Let’s sit on this bench and eat our sandwiches... Hey!", pt: "Vamos sentar neste banco e comer os sanduíches... Ei!" },
      { speaker: 'you', text: "Oh no, a ____ stole a piece of my sandwich!", answer: "magpie", wrong: ["magpies", "magnet", "pie"], pt: "Ah, não, uma pega roubou um pedaço do meu sanduíche!" },
      { speaker: 'them', text: "They’re very smart. And bears are even smarter with food.", pt: "Elas são muito espertas. E os ursos são mais espertos ainda com comida." },
      { speaker: 'you', text: "I know. Don’t leave food ____ at the picnic table.", answer: "scraps", wrong: ["scrapes", "straps", "scrap"], pt: "Eu sei. Não deixe restos de comida na mesa de piquenique." },
      { speaker: 'them', text: "Tomorrow, let’s hike to the valley. It’s the best time of the year.", pt: "Amanhã, vamos fazer a trilha até o vale. É a melhor época do ano." },
      { speaker: 'you', text: "Yes! In autumn, the ____ trees turn gold.", answer: "larch", wrong: ["larches", "lurch", "lark"], pt: "Sim! No outono, os lariços ficam dourados." },
      { speaker: 'them', text: "So, what was the best part of today?", pt: "E então, qual foi a melhor parte de hoje?" },
      { speaker: 'you', text: "The elk! We saw a male up close and ____.", answer: "personal", wrong: ["personnel", "personally", "professional"], pt: "O alce! Vimos um macho bem de pertinho." },
    ],
  },
})

export const banffDialogues: Sense[] = [dlg1]

const doug = { name: "Doug, o guarda-parque rigoroso", icon: "🐻" }

const boss1: Dialogue = {
  scene: "You stopped on the highway and got out of the car to photograph a black bear. A ranger’s truck stops behind you.",
  scenePt: "Você parou na rodovia e saiu do carro para fotografar um urso-negro. A caminhonete de um guarda-parque para atrás de você.",
  partner: doug,
  turns: [
    { speaker: 'them', text: "Good afternoon. Do you know why I stopped behind you?", pt: "Boa tarde. Sabe por que eu parei atrás de você?" },
    { speaker: 'you', text: "Yes... I stopped only ____ to take a photo of the bear.", answer: "momentarily", wrong: ["momentary", "monetarily", "moments"], pt: "Sei... Parei só por um instante para tirar uma foto do urso." },
    { speaker: 'them', text: "You stopped on the highway and got out of your car. That’s not allowed.", pt: "Você parou na rodovia e saiu do carro. Isso não é permitido." },
    { speaker: 'you', text: "I’m sorry, I was ____ of the rule.", answer: "unaware", wrong: ["aware", "unwary", "unwise"], pt: "Desculpe, eu não sabia da regra." },
    { speaker: 'them', text: "Sorry, but ignorance is no excuse. There are signs everywhere.", pt: "Desculpe, mas não saber não é desculpa. Tem placa por todo lado." },
    { speaker: 'you', text: "Not today. The ____ on the road was covered with snow.", answer: "signage", wrong: ["signature", "signal", "signpost"], pt: "Hoje não. A sinalização da estrada estava coberta de neve." },
    { speaker: 'them', text: "Maybe one sign. But stopping on the highway is an offense in the park.", pt: "Talvez uma placa. Mas parar na rodovia é uma infração no parque." },
    { speaker: 'you', text: "I understand, but it’s my first ____.", answer: "offense", accepted: ["offence"], wrong: ["office", "defense", "offer"], pt: "Entendo, mas é a minha primeira infração." },
    { speaker: 'them', text: "Here’s your citation. Five hundred dollars.", pt: "Aqui está a sua autuação. Quinhentos dólares." },
    { speaker: 'you', text: "Five hundred? A five-hundred-dollar fine seems ____ to me.", answer: "excessive", wrong: ["expensive", "exclusive", "excess"], pt: "Quinhentos? Uma multa de quinhentos dólares me parece excessiva." },
    { speaker: 'them', text: "It’s not about you. When cars stop, the bear stays near the road, and soon it learns that people mean food.", pt: "Não é sobre você. Quando os carros param, o urso fica perto da estrada, e logo aprende que gente significa comida." },
    { speaker: 'you', text: "I see. And a ____ bear is a dead bear.", answer: "fed", wrong: ["feed", "fat", "bed"], pt: "Entendo. E urso alimentado é urso morto." },
    { speaker: 'them', text: "Exactly. And bears near the road also cause accidents.", pt: "Exatamente. E ursos perto da estrada também causam acidentes." },
    { speaker: 'you', text: "That’s true. A ____ with an elk can destroy your car, and a bear is the same.", answer: "collision", wrong: ["collusion", "collection", "collisions"], pt: "É verdade. Uma batida com um alce pode destruir o seu carro, e com um urso é igual." },
    { speaker: 'them', text: "So you agree with me?", pt: "Então você concorda comigo?" },
    { speaker: 'you', text: "OK, the fine is ____: I put the bear in danger. But...", answer: "justified", wrong: ["justice", "justify", "satisfied"], pt: "Tá, a multa é justa: eu pus o urso em perigo. Mas..." },
    { speaker: 'them', text: "But what?", pt: "Mas o quê?" },
    { speaker: 'you', text: "I’m asking for ____; it was my first time.", answer: "leniency", wrong: ["lenient", "legacy", "lending"], pt: "Estou pedindo clemência; foi a minha primeira vez." },
    { speaker: 'them', text: "Rules are rules.", pt: "Regra é regra." },
    { speaker: 'you', text: "Please give me the benefit of the ____. I’ve never been here before.", answer: "doubt", wrong: ["debt", "doubts", "door"], pt: "Por favor, me dê um voto de confiança. Eu nunca estive aqui antes." },
    { speaker: 'them', text: "Well, you can contest it in court if you want.", pt: "Bom, você pode contestar na justiça, se quiser." },
    { speaker: 'you', text: "No, I don’t want to ____ the citation in court. I just want to fix my mistake.", answer: "contest", wrong: ["contact", "contests", "context"], pt: "Não, não quero contestar a autuação na justiça. Só quero corrigir o meu erro." },
    { speaker: 'them', text: "Hmm. You didn’t feed it, and you’re honest...", pt: "Hmm. Você não deu comida a ele, e é honesto..." },
    { speaker: 'you', text: "Never! Trust me, I’ve learned my ____.", answer: "lesson", wrong: ["lessons", "listen", "lemon"], pt: "Nunca! Pode acreditar, aprendi a lição." },
    { speaker: 'them', text: "OK. Just this once, it’s a warning, not a fine. Stay in your car next time. It’s for your own good, and the bear’s.", pt: "Tá. Só desta vez, é uma advertência, não uma multa. Da próxima vez, fique no carro. É para o seu próprio bem, e do urso." },
  ],
}

const boss2: Dialogue = {
  scene: "At a town meeting, Doug, who is also on the town council, supports a new hotel by the river. You stand up to give your opinion.",
  scenePt: "Numa reunião da cidade, o Doug, que também é vereador, apoia um hotel novo perto do rio. Você se levanta para dar a sua opinião.",
  partner: doug,
  turns: [
    { speaker: 'them', text: "The council wants to approve a new hotel by the river. I think it’s good for jobs.", pt: "A câmara quer aprovar um hotel novo perto do rio. Acho que é bom para os empregos." },
    { speaker: 'you', text: "But that land is important. The hotel would be in a wildlife ____.", answer: "corridor", wrong: ["corridors", "collar", "corner"], pt: "Mas aquele terreno é importante. O hotel ficaria num corredor de animais." },
    { speaker: 'them', text: "The animals can go around it.", pt: "Os animais podem dar a volta." },
    { speaker: 'you', text: "Not really. New hotels are ____ on the animals’ habitat.", answer: "encroaching", wrong: ["encouraging", "approaching", "encroach"], pt: "Não é bem assim. Hotéis novos estão avançando sobre o habitat dos animais." },
    { speaker: 'them', text: "The town needs to grow. Young workers can’t find a place to live.", pt: "A cidade precisa crescer. Os jovens trabalhadores não acham onde morar." },
    { speaker: 'you', text: "I agree that housing is a problem, but too much ____ destroys habitat.", answer: "development", wrong: ["developer", "envelopment", "department"], pt: "Concordo que moradia é um problema, mas construção demais destrói o habitat." },
    { speaker: 'them', text: "One hotel is not “too much”.", pt: "Um hotel não é “demais”." },
    { speaker: 'you', text: "One new hotel is a ____ slope. Next year, they’ll want two.", answer: "slippery", wrong: ["sleepy", "slipper", "slippers"], pt: "Um hotel novo é uma porta aberta. No ano que vem, vão querer dois." },
    { speaker: 'them', text: "Tourists bring money. We want more visitors and healthy wildlife.", pt: "Os turistas trazem dinheiro. Queremos mais visitantes e animais saudáveis." },
    { speaker: 'you', text: "You can’t have it both ____: more hotels and more wildlife.", answer: "ways", wrong: ["way", "waves", "weighs"], pt: "Não dá para ter tudo: mais hotéis e mais animais selvagens." },
    { speaker: 'them', text: "Why not? We built the wildlife crossings, and they work.", pt: "Por que não? Construímos as passagens de animais, e elas funcionam." },
    { speaker: 'you', text: "Yes, the overpasses reduced ____ with animals by more than 80%.", answer: "collisions", wrong: ["collision", "collections", "collusions"], pt: "Sim, as passagens reduziram as colisões com animais em mais de 80%." },
    { speaker: 'them', text: "So the problem is solved.", pt: "Então o problema está resolvido." },
    { speaker: 'you', text: "Not completely. Bears and wolves use the ____ to cross the highway, but they still need space near the river.", answer: "overpass", wrong: ["overpasses", "overpays", "bypass"], pt: "Não totalmente. Ursos e lobos usam a passagem superior para atravessar a rodovia, mas ainda precisam de espaço perto do rio." },
    { speaker: 'them', text: "We already have rules about building.", pt: "Já temos regras sobre construção." },
    { speaker: 'you', text: "Right: strict ____ rules keep the town small. That’s why Banff is special.", answer: "zoning", wrong: ["zone", "zooming", "zonings"], pt: "Isso: regras rígidas de zoneamento mantêm a cidade pequena. É por isso que Banff é especial." },
    { speaker: 'them', text: "So you want to stop everything?", pt: "Então você quer impedir tudo?" },
    { speaker: 'you', text: "No. But new hotels are ____ limited, and that’s good.", answer: "strictly", wrong: ["strict", "stricken", "straightly"], pt: "Não. Mas hotéis novos são rigorosamente limitados, e isso é bom." },
    { speaker: 'them', text: "The business owners will be angry with you.", pt: "Os empresários vão ficar bravos com você." },
    { speaker: 'you', text: "I know. Limiting hotels will ruffle some ____, but it’s the right choice.", answer: "feathers", wrong: ["fathers", "leathers", "feather"], pt: "Eu sei. Limitar os hotéis vai desagradar alguns, mas é a escolha certa." },
    { speaker: 'them', text: "And what about the people who live and work here?", pt: "E as pessoas que moram e trabalham aqui?" },
    { speaker: 'you', text: "We need to strike a ____ between tourism and nature.", answer: "balance", wrong: ["balcony", "ballot", "balances"], pt: "Precisamos encontrar um equilíbrio entre turismo e natureza." },
    { speaker: 'them', text: "Hmm. Maybe we can build homes for workers instead of a hotel.", pt: "Hmm. Talvez dê para construir casas para os trabalhadores em vez de um hotel." },
    { speaker: 'you', text: "Great idea. The park is a ____ for bears and wolves, but people can live here too.", answer: "sanctuary", wrong: ["sanctuaries", "salutary", "century"], pt: "Ótima ideia. O parque é um santuário para ursos e lobos, mas as pessoas também podem morar aqui." },
    { speaker: 'them', text: "Homes, not hotels. Live and let live, then.", pt: "Casas, não hotéis. Viva e deixe viver, então." },
  ],
}

export const banffBosses: Dialogue[] = [boss1, boss2]
