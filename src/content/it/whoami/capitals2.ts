import { card, cards } from './helpers.ts'

// 🕵️ Chi sono? · Capitais 2 (shop deck): the hard capitals. The id is the country, for the flag. Ids are stable.
// Each line: the clue | its Portuguese translation.

export const CAPITALS_2 = cards('capitals-2', [
  card('paraguay', 'Asunción', 'Assunção', ['Asuncion'], `
    Il mio compleanno è il quindici agosto, come la festa della Madonna. | O meu aniversário é em 15 de agosto, como a festa de Nossa Senhora.
    Da me partirono i fondatori di altre città: mi chiamano madre delle città. | De mim partiram os fundadores de outras cidades: me chamam de mãe das cidades.
    Il mio Panteón ricorda gli Eroi. | O meu Panteão lembra os Heróis.
    Un treno a vapore partiva dalla mia vecchia stazione. | Um trem a vapor partia da minha velha estação.
    D'estate supero spesso i quaranta gradi. | No verão, passo muitas vezes dos quarenta graus.
    La gente gira con il tereré ghiacciato. | As pessoas andam com o tereré gelado.
    Il guaraní si sente in ogni strada. | O guarani se ouve em toda rua.
    Il mio fiume ha lo stesso nome del Paese. | O meu rio tem o mesmo nome do país.
    L'Argentina è sull'altra riva. | A Argentina fica na outra margem.
    Il calcio del continente ha la sede qui vicino, a Luque. | O futebol do continente tem a sede aqui perto, em Luque.`),
  card('ecuador', 'Quito', 'Quito', [], `
    Fui una delle prime due città protette dall'Unesco, con Cracovia. | Fui uma das duas primeiras cidades protegidas pela Unesco, com Cracóvia.
    I gesuiti mi hanno lasciato una chiesa tutta d'oro. | Os jesuítas me deixaram uma igreja toda de ouro.
    La mia Madonna ha le ali. | A minha Nossa Senhora tem asas.
    Il vulcano Pichincha mi guarda. | O vulcão Pichincha me olha.
    Sono lunga e stretta tra le montagne. | Sou comprida e estreita entre as montanhas.
    In un giorno solo ho quattro stagioni. | Num só dia, tenho quatro estações.
    Per la Settimana Santa si mangia la fanesca. | Na Semana Santa se come a fanesca.
    Guayaquil è più grande e più calda di me. | Guayaquil é maior e mais quente que eu.
    Sono a duemilaottocento metri. | Fico a dois mil e oitocentos metros.
    La metà del mondo è a pochi chilometri. | A metade do mundo fica a poucos quilômetros.`),
  card('venezuela', 'Caracas', 'Caracas', [], `
    I pappagalli ara volano tra i miei palazzi. | As araras voam entre os meus prédios.
    Gio Ponti, milanese, costruì qui una villa famosa. | Gio Ponti, de Milão, construiu aqui uma casa famosa.
    La mia università è patrimonio dell'Unesco. | A minha universidade é patrimônio da Unesco.
    Calder appese le sue nuvole nella mia aula magna. | Calder pendurou as suas nuvens no meu auditório.
    L'Ávila è la montagna che mi separa dal mare. | O Ávila é a montanha que me separa do mar.
    Una torre vuota è diventata casa di migliaia di persone. | Uma torre vazia virou casa de milhares de pessoas.
    Simón Bolívar è nato qui nel 1783. | Simón Bolívar nasceu aqui em 1783.
    I rancho coprono le mie colline. | Os casebres cobrem as minhas colinas.
    La salsa riempie le mie notti. | O ritmo da salsa enche as minhas noites.
    L'aeroporto è a Maiquetía, sul mare. | O aeroporto fica em Maiquetía, à beira-mar.`),
  card('sweden', 'Stoccolma', 'Estocolmo', [], `
    Una sindrome di chi si affeziona al rapitore ha il mio nome. | Uma síndrome de quem se apega ao sequestrador tem o meu nome.
    Un mio architetto copiò Venezia e Siena per il municipio. | Um arquiteto meu se inspirou em Veneza e Siena para a prefeitura.
    Sto su quattordici isole. | Fico sobre catorze ilhas.
    La nave Vasa affondò dopo venti minuti. | O navio Vasa afundou depois de vinte minutos.
    La mia metropolitana è una galleria d'arte. | O meu metrô é uma galeria de arte.
    Skansen è un museo all'aperto. | Skansen é um museu ao ar livre.
    Gamla Stan è la mia parte vecchia. | Gamla Stan é a minha parte antiga.
    Spotify è nato qui. | O Spotify nasceu aqui.
    Gli ABBA hanno un museo tutto loro. | O ABBA tem um museu só dele.
    A dicembre consegno i Nobel, quasi tutti. | Em dezembro, entrego quase todos os Nobel.`),
  card('norway', 'Oslo', 'Oslo', [], `
    Per tre secoli ho avuto un altro nome: Christiania. | Durante três séculos tive outro nome: Christiania.
    Sul tetto del mio teatro dell'opera si cammina. | No telhado do meu teatro de ópera se caminha.
    Vigeland ha riempito un parco di corpi nudi. | Vigeland encheu um parque de corpos nus.
    Una tigre di bronzo aspetta davanti alla stazione. | Um tigre de bronze espera na frente da estação.
    Un trampolino olimpico guarda la città. | Um trampolim olímpico olha a cidade.
    Le navi vichinghe riposano in un mio museo. | Os navios vikings descansam num museu meu.
    Ogni anno mando un albero di Natale a Londra. | Todo ano mando uma árvore de Natal para Londres.
    Jo Nesbø ambienta qui i suoi delitti. | Jo Nesbø ambienta aqui os seus crimes.
    Munch ha un museo alto tredici piani. | Munch tem um museu de treze andares.
    Il Nobel per la pace si consegna da me. | O Nobel da Paz se entrega comigo.`),
  card('denmark', 'Copenaghen', 'Copenhague', [], `
    Il mio nome vuol dire porto dei mercanti. | O meu nome quer dizer porto dos mercadores.
    Su un inceneritore si può sciare. | Em cima de um incinerador dá para esquiar.
    Christiania dice di essere una città libera. | Christiania diz que é uma cidade livre.
    Il ristorante Noma serviva formiche. | O restaurante Noma servia formigas.
    Metà degli abitanti va al lavoro in bici. | Metade dos habitantes vai de bicicleta ao trabalho.
    Tivoli, il mio parco, ha un nome italiano. | Tivoli, o meu parque, tem um nome italiano.
    Un ponte lunghissimo mi porta in Svezia. | Uma ponte longuíssima me leva à Suécia.
    Kierkegaard passeggiava e pensava qui. | Kierkegaard passeava e pensava aqui.
    Le case colorate di Nyhavn stanno in ogni foto. | As casas coloridas de Nyhavn estão em toda foto.
    Una sirenetta piccola delude i turisti. | Uma sereiazinha decepciona os turistas.`),
  card('finland', 'Helsinki', 'Helsinque', [], `
    Una chiesa, da me, è scavata nella roccia. | Uma igreja, comigo, é escavada na rocha.
    Nei film americani facevo la parte di Leningrado. | Nos filmes americanos, eu fazia o papel de Leningrado.
    Ho una ruota panoramica con una cabina sauna. | Tenho uma roda-gigante com uma cabine de sauna.
    La mia biblioteca nuova ha stampanti e macchine da cucire. | A minha biblioteca nova tem impressoras e máquinas de costura.
    Nel 1952 ho ospitato le Olimpiadi. | Em 1952, recebi as Olimpíadas.
    Un monumento a Sibelius è fatto di tubi. | Um monumento a Sibelius é feito de tubos.
    Il mare, davanti a me, gela. | O mar, na minha frente, congela.
    La fortezza di Suomenlinna sta su isole. | A fortaleza de Suomenlinna fica em ilhas.
    Tallinn è a due ore di traghetto. | Tallinn fica a duas horas de balsa.
    La cattedrale bianca domina la piazza del Senato. | A catedral branca domina a praça do Senado.`),
  card('iceland', 'Reykjavík', 'Reykjavik', ['Reykjavik'], `
    Il mio nome vuol dire baia del fumo. | O meu nome quer dizer baía da fumaça.
    Un comico punk è stato mio sindaco. | Um comediante punk foi meu prefeito.
    Nel 1972, Fischer sconfisse qui Spassky a scacchi. | Em 1972, Fischer derrotou aqui Spassky no xadrez.
    Nel 1986, Reagan e Gorbaciov parlarono in una mia casa bianca. | Em 1986, Reagan e Gorbachev conversaram numa casa branca minha.
    Un museo mostra gli organi maschili degli animali. | Um museu mostra os órgãos masculinos dos animais.
    L'acqua calda di casa sa di uovo. | A água quente de casa cheira a ovo.
    La mia chiesa sembra una colonna di lava. | A minha igreja parece uma coluna de lava.
    L'hot dog di Clinton è una tappa obbligata. | O cachorro-quente do Clinton é parada obrigatória.
    La Laguna Blu è vicina all'aeroporto. | A Lagoa Azul fica perto do aeroporto.
    Sono la capitale più a nord di uno Stato indipendente. | Sou a capital mais ao norte de um Estado independente.`),
  card('belgium', 'Bruxelles', 'Bruxelas', [], `
    Una statua di mezzo metro ha più di mille vestiti. | Uma estátua de meio metro tem mais de mil roupas.
    Victor Horta curvò il ferro come un fiore. | Victor Horta curvou o ferro como uma flor.
    Un cane e una bambina fanno pipì accanto al loro famoso fratello. | Um cachorro e uma menina fazem xixi, como o irmão famoso.
    Nel 1985, allo stadio Heysel, morirono molti tifosi della Juventus. | Em 1985, no estádio Heysel, morreram muitos torcedores da Juventus.
    I muri sono pieni di fumetti. | Os muros são cheios de quadrinhos.
    Ogni due anni, un tappeto di fiori copre la mia piazza. | A cada dois anos, um tapete de flores cobre a minha praça.
    La NATO ha qui la sede. | A Otan tem aqui a sede.
    L'Atomium ingrandisce un cristallo di ferro. | O Atomium amplia um cristal de ferro.
    I politici europei prendono qui il treno del giovedì. | Os políticos europeus pegam aqui o trem de quinta-feira.
    Un cavolo piccolo ha il mio nome. | Uma couve pequena tem o meu nome.`),
  card('poland', 'Varsavia', 'Varsóvia', [], `
    Mi hanno ricostruita guardando i quadri di Bellotto, nipote di Canaletto. | Me reconstruíram olhando os quadros de Bellotto, sobrinho de Canaletto.
    Una sirena armata è il mio simbolo. | Uma sereia armada é o meu símbolo.
    Il cuore di Chopin è in una mia colonna. | O coração de Chopin está numa coluna minha.
    Le panchine suonano musica. | Os bancos da rua tocam música.
    Un palazzo gigante è stato un regalo di Stalin. | Um palácio gigante foi presente de Stálin.
    Marie Curie è nata in una mia via. | Marie Curie nasceu numa rua minha.
    Il pianista racconta il mio ghetto. | O Pianista conta o meu gueto.
    Willy Brandt si inginocchiò qui. | Willy Brandt se ajoelhou aqui.
    Nel 1944 insorsi, e mi distrussero. | Em 1944 me levantei, e me destruíram.
    La Vistola mi attraversa. | O Vístula me atravessa.`),
  card('czech-republic', 'Praga', 'Praga', [], `
    Un golem d'argilla mi proteggeva, dice la leggenda. | Um golem de barro me protegia, diz a lenda.
    Dalle mie finestre, ogni tanto, buttavano i politici. | Das minhas janelas, de vez em quando, jogavam os políticos.
    Arcimboldo dipinse qui un imperatore fatto di frutta. | Arcimboldo pintou aqui um imperador feito de frutas.
    Mozart presentò da me il Don Giovanni. | Mozart apresentou comigo o Don Giovanni.
    Due uomini di bronzo fanno pipì davanti al museo di Kafka. | Dois homens de bronze fazem xixi na frente do museu de Kafka.
    John Lennon ha un muro tutto suo. | John Lennon tem um muro só dele.
    Una casa sembra ballare. | Uma casa parece dançar.
    Nel 1968 la mia primavera finì con i carri armati. | Em 1968, a minha primavera acabou com os tanques.
    Trenta statue guardano chi passa sul ponte Carlo. | Trinta estátuas olham quem passa na ponte Carlos.
    Un orologio antico fa uscire gli apostoli. | Um relógio antigo faz sair os apóstolos.`),
  card('hungary', 'Budapest', 'Budapeste', [], `
    Sono nata nel 1873 dall'unione di tre città. | Nasci em 1873 da união de três cidades.
    Ho la metropolitana più vecchia dell'Europa continentale. | Tenho o metrô mais antigo da Europa continental.
    Sessanta paia di scarpe di ferro stanno sulla riva. | Sessenta pares de sapatos de ferro ficam na margem.
    Giorgio Perlasca salvò qui migliaia di ebrei. | Giorgio Perlasca salvou aqui milhares de judeus.
    Si gioca a scacchi dentro l'acqua calda. | Aqui se joga xadrez dentro da água quente.
    Una vecchia casa in rovina diventa un bar. | Uma velha casa em ruínas vira bar.
    Il mio parlamento è alto novantasei metri. | O meu parlamento tem noventa e seis metros de altura.
    Liszt ha dato il nome all'aeroporto. | Liszt deu nome ao aeroporto.
    Il ponte delle Catene ha i leoni. | A Ponte das Correntes tem leões.
    Una mia metà è in collina, l'altra in pianura. | Uma metade minha fica na colina, a outra na planície.`),
  card('ukraine', 'Kiev', 'Kiev', ['Kyiv'], `
    Un piatto di pollo pieno di burro ha il mio nome. | Um prato de frango recheado com manteiga tem o meu nome.
    Bulgakov nacque qui. | Bulgákov nasceu aqui.
    Rastrelli, figlio di un fiorentino, costruì una mia chiesa azzurra. | Rastrelli, filho de um florentino, construiu uma igreja azul minha.
    Ho una stazione della metro a più di cento metri sotto terra. | Tenho uma estação de metrô a mais de cem metros debaixo da terra.
    Nelle grotte di un monastero riposano i santi. | Nas grutas de um mosteiro descansam os santos.
    Tre fratelli e una sorella mi fondarono, dice la leggenda. | Três irmãos e uma irmã me fundaram, diz a lenda.
    La Dinamo di Shevchenko gioca qui. | O Dínamo de Shevchenko joga aqui.
    Piazza Maidan si riempì nel 2014. | A praça Maidan se encheu em 2014.
    Nel 2022 le colonne russe non mi presero. | Em 2022, as colunas russas não me tomaram.
    Il Dnepr mi attraversa. | O Dniepre me atravessa.`),
  card('morocco', 'Rabat', 'Rabat', [], `
    Un minareto rosso è rimasto a metà nel 1199. | Um minarete vermelho ficou pela metade em 1199.
    Le cicogne fanno il nido tra le rovine di Chellah. | As cegonhas fazem ninho entre as ruínas de Chellah.
    I miei corsari catturarono Robinson Crusoe, nel romanzo. | Os meus corsários capturaram Robinson Crusoé, no romance.
    Salé mi guarda dall'altra riva. | Salé me olha da outra margem.
    La kasbah degli Oudaia è bianca e blu. | A casbá dos Oudaias é branca e azul.
    Le guardie a cavallo proteggono il mausoleo di Mohammed V. | Os guardas a cavalo protegem o mausoléu de Mohammed V.
    Il re ha qui il palazzo più importante. | O rei tem aqui o palácio mais importante.
    I turisti pensano prima a Marrakech e a Fès. | Os turistas pensam primeiro em Marrakech e em Fez.
    Casablanca è più grande, ma non è la capitale. | Casablanca é maior, mas não é a capital.
    Mi affaccio sull'Atlantico. | Fico de frente para o Atlântico.`),
  card('kenya', 'Nairobi', 'Nairóbi', [], `
    Il mio nome masai parla di acqua fresca. | O meu nome massai fala de água fresca.
    Sono nata nel 1899 come deposito della ferrovia. | Nasci em 1899 como depósito da ferrovia.
    Le giraffe infilano la testa nelle finestre di un hotel. | As girafas enfiam a cabeça nas janelas de um hotel.
    Karen Blixen ha dato il nome a un quartiere. | Karen Blixen deu nome a um bairro.
    Gli elefantini orfani bevono dal biberon. | Os elefantinhos órfãos bebem na mamadeira.
    I matatu suonano musica a tutto volume. | Os matatus tocam música no último volume.
    L'ONU ha qui una grande sede. | A ONU tem aqui uma grande sede.
    Kibera è una baraccopoli enorme. | Kibera é uma favela enorme.
    Le start-up mi chiamano savana del silicio. | As startups me chamam de savana do silício.
    I leoni vivono con i grattacieli sullo sfondo. | Os leões vivem com os arranha-céus ao fundo.`),
  card('nigeria', 'Abuja', 'Abuja', [], `
    Un giapponese, Kenzo Tange, disegnò il mio centro. | Um japonês, Kenzo Tange, desenhou o meu centro.
    Una roccia enorme, Zuma, sembra avere un viso. | Uma rocha enorme, Zuma, parece ter um rosto.
    Sono una capitale costruita da zero, come Brasilia. | Sou uma capital construída do zero, como Brasília.
    Una moschea con la cupola d'oro è il mio simbolo. | Uma mesquita de cúpula dourada é o meu símbolo.
    La chiesa nazionale sta quasi di fronte. | A igreja nacional fica quase em frente.
    Aso Rock guarda il palazzo del presidente. | Aso Rock olha o palácio do presidente.
    Mi scelsero perché ero al centro e di nessuno. | Me escolheram porque eu ficava no centro e não era de ninguém.
    Sono diventata capitale nel 1991. | Virei capital em 1991.
    Le Super Aquile giocano spesso nel mio stadio. | As Super Águias jogam muito no meu estádio.
    Ho preso il posto di Lagos. | Tomei o lugar de Lagos.`),
  card('saudi-arabia', 'Riad', 'Riad', ['Riyad', 'Riyadh'], `
    Il mio nome vuol dire giardini. | O meu nome quer dizer jardins.
    Un grattacielo ha un buco in cima, come un apribottiglie. | Um arranha-céu tem um buraco no alto, como um abridor.
    Il mercato dei cammelli è enorme. | O mercado de camelos é enorme.
    Nel 1902 Ibn Saud conquistò la mia fortezza. | Em 1902, Ibn Saud conquistou a minha fortaleza.
    La mia metropolitana è arrivata nel 2024. | O meu metrô chegou em 2024.
    Dal bordo del mondo, vicino a me, vedi un deserto infinito. | Da Borda do Mundo, perto de mim, você vê um deserto infinito.
    Avrò l'Expo nel 2030, e Roma ci è rimasta male. | Terei a Expo em 2030, e Roma ficou chateada.
    L'Al-Nassr di Cristiano Ronaldo gioca qui. | O Al-Nassr de Cristiano Ronaldo joga aqui.
    Sono in mezzo al deserto, lontana da Gedda. | Fico no meio do deserto, longe de Jidá.
    I pellegrini vanno alla Mecca, non da me. | Os peregrinos vão a Meca, não a mim.`),
  card('united-arab-emirates', 'Abu Dhabi', 'Abu Dhabi', [], `
    Il mio nome vuol dire padre della gazzella. | O meu nome quer dizer pai da gazela.
    Il Louvre ha qui un fratello con la cupola di stelle. | O Louvre tem aqui um irmão com a cúpula de estrelas.
    Esiste un ospedale solo per i falchi. | Existe um hospital só para falcões.
    Una moschea bianca ha ottantadue cupole. | Uma mesquita branca tem oitenta e duas cúpulas.
    Un tappeto enorme è stato annodato da più di mille donne. | Um tapete enorme foi tecido por mais de mil mulheres.
    La torre Capital Gate pende più di quella di Pisa. | A torre Capital Gate é mais inclinada que a de Pisa.
    La pista di Yas Marina passa sotto un hotel. | A pista de Yas Marina passa embaixo de um hotel.
    Garfield spedisce spesso qui un gattino, per posta. | Garfield manda muito para cá um gatinho, pelo correio.
    L'ultima gara di Formula Uno, spesso, è da me. | A última corrida da Fórmula 1, muitas vezes, é comigo.
    Dubai è più famosa, ma comando io. | Dubai é mais famosa, mas quem manda sou eu.`),
  card('vietnam', 'Hanoi', 'Hanói', ['Hanoi'], `
    Una tartaruga gigante viveva nel mio lago. | Uma tartaruga gigante vivia no meu lago.
    Il treno passa a pochi centimetri dalle case. | O trem passa a poucos centímetros das casas.
    Obama ha mangiato qui con Bourdain, su sgabelli di plastica. | Obama comeu aqui com Bourdain, em banquinhos de plástico.
    Il mio tempio della Letteratura fu la prima università. | O meu Templo da Literatura foi a primeira universidade.
    Una strada vende solo scarpe, un'altra solo seta. | Uma rua só vende sapatos, outra só seda.
    Le marionette danzano sull'acqua. | As marionetes dançam na água.
    Il mio nome vuol dire dentro i fiumi. | O meu nome quer dizer dentro dos rios.
    Ho Chi Minh riposa in un mausoleo. | Ho Chi Minh descansa num mausoléu.
    I francesi mi hanno lasciato un teatro dell'opera. | Os franceses me deixaram um teatro de ópera.
    Saigon è la mia rivale del sud. | Saigon é a minha rival do sul.`),
  card('indonesia', 'Giacarta', 'Jacarta', ['Jakarta'], `
    Gli olandesi mi chiamavano Batavia. | Os holandeses me chamavam de Batávia.
    Sto perdendo il lavoro: la nuova capitale sorge nel Borneo. | Estou perdendo o emprego: a nova capital surge em Bornéu.
    Nel mio nome c'è la vittoria. | No meu nome há a vitória.
    Il traffico è un modo di vivere. | O trânsito é um modo de vida.
    Una moschea immensa sta davanti a una cattedrale. | Uma mesquita imensa fica na frente de uma catedral.
    L'architetto di quella moschea era cristiano. | O arquiteto daquela mesquita era cristão.
    Barack Obama è andato a scuola da me. | Barack Obama foi à escola comigo.
    Una torre ha una fiamma d'oro in cima. | Uma torre tem uma chama de ouro no alto.
    Affondo più in fretta di Venezia. | Afundo mais depressa que Veneza.
    Sono sull'isola di Giava. | Fico na ilha de Java.`),
  card('philippines', 'Manila', 'Manila', [], `
    Magellano morì prima di vedermi. | Magalhães morreu antes de me ver.
    Muhammad Ali e Frazier si massacrarono qui nel 1975. | Muhammad Ali e Frazier se massacraram aqui em 1975.
    Il quartiere cinese più vecchio del mondo è Binondo. | O bairro chinês mais antigo do mundo é Binondo.
    Una busta gialla per i documenti ha il mio nome. | Um envelope pardo para documentos tem o meu nome.
    I galeoni partivano da me per Acapulco. | Os galeões partiam de mim para Acapulco.
    Il traffico si ferma, le jeepney cantano. | O trânsito para, os jeepneys cantam.
    José Rizal fu fucilato in un mio parco. | José Rizal foi fuzilado num parque meu.
    Un Cristo nero attira milioni di fedeli a gennaio. | Um Cristo negro atrai milhões de fiéis em janeiro.
    Dentro Intramuros c'è la città spagnola. | Dentro de Intramuros fica a cidade espanhola.
    Il tramonto sulla baia è bellissimo. | O pôr do sol na baía é lindíssimo.`),
  card('new-zealand', 'Wellington', 'Wellington', [], `
    Sono la capitale più a sud di uno Stato. | Sou a capital mais ao sul de um Estado.
    Un duca che vinse a Waterloo mi ha dato il nome. | Um duque que venceu em Waterloo me deu o nome.
    Il vento mi pettina ogni giorno. | O vento me penteia todo dia.
    Il parlamento sembra un alveare. | O parlamento parece uma colmeia.
    Una funivia rossa sale al giardino botanico. | Um bondinho vermelho sobe ao jardim botânico.
    Pescatori di Stromboli e Massa Lubrense vivevano a Island Bay. | Pescadores de Stromboli e Massa Lubrense viviam em Island Bay.
    Katherine Mansfield è nata qui. | Katherine Mansfield nasceu aqui.
    Te Papa è il mio museo gratuito. | Te Papa é o meu museu gratuito.
    Peter Jackson crea qui i suoi mostri. | Peter Jackson cria aqui os seus monstros.
    Auckland è più grande, ma io sono la capitale. | Auckland é maior, mas a capital sou eu.`),
  card('iran', 'Teheran', 'Teerã', [], `
    Il mio museo ha quadri di Picasso chiusi in cantina. | O meu museu tem quadros de Picasso guardados no porão.
    Si scia a un'ora dal traffico. | Aqui se esquia a uma hora do trânsito.
    Una torre bianca, Azadi, vuol dire libertà. | Uma torre branca, Azadi, quer dizer liberdade.
    Kiarostami girava qui, spesso dentro un'auto. | Kiarostami filmava aqui, muitas vezes dentro de um carro.
    Argo racconta una fuga da me. | Argo conta uma fuga de mim.
    Il ponte Tabiat è solo per i pedoni. | A ponte Tabiat é só para pedestres.
    Il Grand Bazar ha chilometri di corridoi. | O Grande Bazar tem quilômetros de corredores.
    Nel 1943 Stalin, Churchill e Roosevelt si videro qui. | Em 1943, Stálin, Churchill e Roosevelt se encontraram aqui.
    Nel 1979 presero l'ambasciata americana. | Em 1979, tomaram a embaixada americana.
    I monti Elburz sono bianchi sopra di me. | Os montes Elburz são brancos acima de mim.`),
  card('nepal', 'Katmandu', 'Katmandu', ['Kathmandu'], `
    Le bandierine di preghiera volano sopra i tetti. | As bandeirinhas de oração voam sobre os telhados.
    Due occhi dipinti guardano da una torre. | Dois olhos pintados olham de uma torre.
    Le scimmie vivono in un mio tempio. | Os macacos vivem num templo meu.
    Una dea bambina si affaccia a una finestra. | Uma deusa menina aparece numa janela.
    Freak Street era piena di hippy. | A Freak Street era cheia de hippies.
    Cat Stevens mi dedicò una canzone. | Cat Stevens me dedicou uma canção.
    A Pashupatinath si cremano i morti sul fiume. | Em Pashupatinath se cremam os mortos à beira do rio.
    Il terremoto del 2015 fece cadere i miei templi. | O terremoto de 2015 derrubou os meus templos.
    Thamel vende giacche a vento e zaini. | Thamel vende casacos e mochilas.
    Chi sale sull'Everest passa prima da me. | Quem sobe o Everest passa antes por mim.`),
  card('ethiopia', 'Addis Abeba', 'Adis Abeba', ['Addis Ababa'], `
    Il mio nome vuol dire nuovo fiore. | O meu nome quer dizer nova flor.
    Nel 1936 gli italiani mi occuparono, e nel 1937 fecero una strage. | Em 1936 os italianos me ocuparam, e em 1937 fizeram um massacre.
    Un quartiere si chiama ancora Piassa. | Um bairro ainda se chama Piassa.
    L'imperatrice Taytu scelse il posto per le acque calde. | A imperatriz Taytu escolheu o lugar pelas águas quentes.
    Il mercato più grande si chiama, in italiano, Mercato. | O maior mercado se chama, em italiano, Mercato.
    Gli eucalipti arrivarono dall'Australia per scaldarmi. | Os eucaliptos vieram da Austrália para me aquecer.
    Sono a duemilatrecento metri. | Fico a dois mil e trezentos metros.
    I resti di Lucy dormono in un mio museo. | Os restos de Lucy dormem num museu meu.
    I macchiati si bevono in piedi, come a Roma. | Os macchiatos se bebem em pé, como em Roma.
    L'Unione africana ha qui la sede. | A União Africana tem aqui a sede.`),
  card('angola', 'Luanda', 'Luanda', [], `
    I portoghesi mi fondarono nel 1576. | Os portugueses me fundaram em 1576.
    Da me partirono più schiavi per il Brasile che da ogni altro porto. | De mim partiram mais escravizados para o Brasil que de qualquer outro porto.
    La mia fortezza si chiama São Miguel. | A minha fortaleza se chama São Miguel.
    Sono stata la città più cara del mondo per gli stranieri. | Fui a cidade mais cara do mundo para os estrangeiros.
    Pepetela mi racconta nei suoi romanzi. | Pepetela me conta nos seus romances.
    Una lunga isola di spiagge è unita a me. | Uma longa ilha de praias está ligada a mim.
    Il mausoleo di Agostinho Neto sembra un razzo. | O mausoléu de Agostinho Neto parece um foguete.
    I candongueiros sono i miei pulmini blu e bianchi. | Os candongueiros são as minhas vans azuis e brancas.
    Il kuduro fa tremare i miei musseques. | O kuduro faz tremer os meus musseques.
    Il petrolio illumina la mia baia. | O petróleo ilumina a minha baía.`),
  card('qatar', 'Doha', 'Doha', [], `
    Un museo ha la forma di una rosa del deserto. | Um museu tem a forma de uma rosa do deserto.
    L'architetto della piramide del Louvre fece qui un museo su un'isola. | O arquiteto da pirâmide do Louvre fez aqui um museu numa ilha.
    Un ragno gigante di Louise Bourgeois vive nel mio centro congressi. | Uma aranha gigante de Louise Bourgeois vive no meu centro de convenções.
    Nel 2019, qui, la maratona partì a mezzanotte per il caldo. | Em 2019, aqui, a maratona largou à meia-noite por causa do calor.
    Un orso giallo di ventitré tonnellate dorme in aeroporto. | Um urso amarelo de vinte e três toneladas dorme no aeroporto.
    Il quartiere Katara ha un anfiteatro greco nuovo di zecca. | O bairro Katara tem um anfiteatro grego novinho.
    Un centro commerciale copia Venezia, con le gondole. | Um shopping copia Veneza, com gôndolas.
    Il Souq Waqif vende spezie e falchi. | O Souq Waqif vende especiarias e falcões.
    Le barche di legno, i dhow, guardano i grattacieli. | Os barcos de madeira, os dhows, olham os arranha-céus.
    Nel 2022, Messi alzò qui vicino la Coppa. | Em 2022, Messi ergueu aqui perto a Taça.`),
  card('jamaica', 'Kingston', 'Kingston', [], `
    Un terremoto distrusse Port Royal, e nacqui io. | Um terremoto destruiu Port Royal, e eu nasci.
    Ho uno dei porti naturali più grandi del mondo. | Tenho um dos maiores portos naturais do mundo.
    Lo Studio One registrava tutti i grandi. | O Studio One gravava todos os grandes.
    Devon House vende un gelato famosissimo. | A Devon House vende um sorvete famosíssimo.
    I bambini corrono ai Champs, e sognano le Olimpiadi. | As crianças correm nos Champs, e sonham com as Olimpíadas.
    Le montagne Blu mi stanno alle spalle. | As montanhas Azuis ficam atrás de mim.
    I sound system nacquero nelle mie strade. | Os sound systems nasceram nas minhas ruas.
    Montego Bay ha le spiagge, io ho la musica. | Montego Bay tem as praias, eu tenho a música.
    Trenchtown è un mio quartiere. | Trenchtown é um bairro meu.
    La casa di Bob Marley è un museo. | A casa de Bob Marley é um museu.`),
  card('costa-rica', 'San José', 'San José', ['San Jose'], `
    Ho molte sorelle con il mio nome, anche in California. | Tenho muitas irmãs com o meu nome, até na Califórnia.
    Il mio nome viene dal marito di Maria. | O meu nome vem do marido de Maria.
    Un teatro pagato dal caffè imita l'Opera di Parigi. | Um teatro pago pelo café imita a Ópera de Paris.
    Pittori e scultori italiani lavorarono al mio Teatro Nazionale. | Pintores e escultores italianos trabalharam no meu Teatro Nacional.
    Sotto una piazza dorme il Museo dell'Oro. | Embaixo de uma praça dorme o Museu do Ouro.
    Le mie strade quasi non avevano numeri: "cento metri a sud della chiesa". | As minhas ruas quase não tinham números: "cem metros ao sul da igreja".
    Una vecchia fortezza è diventata museo, perché l'esercito non c'è più. | Um velho quartel virou museu, porque o exército não existe mais.
    I turisti mi usano per dormire una notte e scappare verso il mare. | Os turistas me usam para dormir uma noite e correr para o mar.
    Sono in una valle, circondata da vulcani. | Fico num vale, cercada de vulcões.
    Da me si va a vedere bradipi e tucani. | De mim se vai ver preguiças e tucanos.`),
  card('romania', 'Bucarest', 'Bucareste', [], `
    Mi confondono sempre con la capitale dell'Ungheria. | Sempre me confundem com a capital da Hungria.
    Una cantante ha salutato la folla con il nome sbagliato. | Uma cantora cumprimentou a multidão com o nome errado.
    Ho un Arco di Trionfo come quello di Parigi. | Tenho um Arco do Triunfo como o de Paris.
    Una chiesa intera è stata spostata su rotaie. | Uma igreja inteira foi deslocada sobre trilhos.
    La lupa di Roma ha qui una copia, regalo italiano. | A loba de Roma tem aqui uma cópia, presente da Itália.
    Il mio nome, forse, viene da un pastore di nome Bucur. | O meu nome, talvez, venha de um pastor chamado Bucur.
    Mi chiamavano la piccola Parigi. | Me chamavam de pequena Paris.
    Il Museo del Villaggio raccoglie case contadine vere. | O Museu da Aldeia reúne casas camponesas de verdade.
    Ceaușescu parlò da un balcone, e la piazza fischiò. | Ceaușescu falou de uma sacada, e a praça vaiou.
    Il mio palazzo del Parlamento pesa più di tutti. | O meu palácio do Parlamento pesa mais que todos.`),
])
