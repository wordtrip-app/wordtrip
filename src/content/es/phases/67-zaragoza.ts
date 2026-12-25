import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { zaragozaTalk } from '../phrases/b2-zaragoza.ts'

// City 67: Zaragoza. The besieged city: war, courage and rebuilding.

const s = spanishSense('B2')

export const phase67: Phase = {
  id: 'es:b2:17',
  number: 67,
  cefr: 'B2',
  city: 'Zaragoza',
  region: 'Espanha',
  arrival: 'Uma basílica enorme à beira do rio Ebro, com duas bombas penduradas na parede: caíram em 1936 e não explodiram. Um século antes, a cidade resistiu a Napoleão rua por rua. Hoje o vento é o único invasor.',
  senses: [
    s('bombardeo', 'noun', {
      definition: 'ataque con bombas, casi siempre desde el aire',
      definitionPt: 'ataque com bombas, quase sempre pelo ar',
      translationPt: 'bombardeio', english: 'bombing', gender: 'm', topics: ['actions'],
      examples: [
        x('El ____ duró toda la noche.', 'bombardeo', 'O bombardeio durou a noite toda.', 'pp'),
        x('Mi abuela recordaba los ____.', 'bombardeos', 'Minha avó lembrava dos bombardeios.', 'im'),
        x('Tras el ____, buscaron a los vecinos.', 'bombardeo', 'Depois do bombardeio, procuraram os vizinhos.', 'pp'),
      ],
    }),
    s('bombardear', 'verb', {
      definition: 'atacar con bombas; también, hacer muchas preguntas seguidas',
      definitionPt: 'atacar com bombas; também, fazer muitas perguntas seguidas',
      translationPt: 'bombardear', english: 'to bomb, to bombard', topics: ['actions'],
      examples: [
        x('____ el puente en marzo.', 'Bombardearon', 'Bombardearam a ponte em março.', 'pp'),
        x('Los niños me ____ a preguntas.', 'bombardean', 'As crianças me bombardeiam de perguntas.'),
        x('Amenazaron con ____ el puerto.', 'bombardear', 'Ameaçaram bombardear o porto.', 'inf'),
      ],
    }),
    s('bomba', 'noun', {
      definition: 'objeto que explota; también, máquina que mueve agua o aire',
      definitionPt: 'objeto que explode; também, máquina que move água ou ar',
      translationPt: 'bomba', english: 'bomb; pump', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ cayó y no explotó.', 'bomba', 'A bomba caiu e não explodiu.', 'pp'),
        x('La noticia fue una ____.', 'bomba', 'A notícia foi uma bomba.', 'pp'),
        x('Necesito una ____ para la rueda de la bici.', 'bomba', 'Preciso de uma bomba para o pneu da bicicleta.'),
      ],
    }),
    s('invasión', 'noun', {
      definition: 'entrada de un ejército en otro país',
      definitionPt: 'entrada de um exército em outro país',
      translationPt: 'invasão', english: 'invasion', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ empezó en primavera.', 'invasión', 'A invasão começou na primavera.', 'pp'),
        x('Sufrimos una ____ de hormigas.', 'invasión', 'Sofremos uma invasão de formigas.'),
        x('Resistieron dos ____.', 'invasiones', 'Resistiram a duas invasões.', 'pp'),
      ],
    }),
    s('invasor', 'noun', {
      definition: 'persona o ejército que entra por la fuerza en un país',
      definitionPt: 'pessoa ou exército que entra à força num país',
      translationPt: 'invasor', english: 'invader', gender: 'm', topics: ['people', 'actions'],
      examples: [
        x('El ____ esperaba una victoria fácil.', 'invasor', 'O invasor esperava uma vitória fácil.', 'im'),
        x('Los ____ entraron por el sur.', 'invasores', 'Os invasores entraram pelo sul.', 'pp'),
        x('Echaron al ____ a cucharazos.', 'invasor', 'Expulsaram o invasor a colheradas.', 'pp'),
      ],
    }),
    s('bando', 'noun', {
      definition: 'cada grupo en una guerra o discusión',
      definitionPt: 'cada grupo numa guerra ou discussão',
      translationPt: 'lado, facção', english: 'side, faction', gender: 'm', topics: ['people'],
      examples: [
        x('Los dos ____ tenían hambre.', 'bandos', 'Os dois lados tinham fome.', 'im'),
        x('¿De qué ____ eres?', 'bando', 'De que lado você é?'),
        x('Hubo hermanos en ____ distintos.', 'bandos', 'Houve irmãos em lados diferentes.', 'pp'),
      ],
    }),
    s('refugiado', 'noun', {
      definition: 'persona que huye de su país por la guerra',
      definitionPt: 'pessoa que foge do seu país por causa da guerra',
      translationPt: 'refugiado', english: 'refugee', gender: 'm', topics: ['people'],
      examples: [
        x('El tren iba lleno de ____.', 'refugiados', 'O trem ia cheio de refugiados.', 'im'),
        x('Una ____ abrió esta panadería.', 'refugiada', 'Uma refugiada abriu esta padaria.', 'pp', { wrong: ['escritora', 'vecina', 'profesora'] }),
        x('Mi abuelo fue ____ en Francia.', 'refugiado', 'Meu avô foi refugiado na França.', 'pp'),
      ],
    }),
    s('refugio', 'noun', {
      definition: 'lugar donde uno está seguro',
      definitionPt: 'lugar onde se está seguro',
      translationPt: 'refúgio, abrigo', english: 'shelter, refuge', gender: 'm', topics: ['places'],
      examples: [
        x('Bajaron al ____ al oír la sirena.', 'refugio', 'Desceram ao abrigo ao ouvir a sirene.', 'pp'),
        x('La biblioteca es mi ____.', 'refugio', 'A biblioteca é o meu refúgio.'),
        x('Hay ____ bajo la plaza.', 'refugios', 'Há abrigos embaixo da praça.'),
      ],
    }),
    s('refugiarse', 'verb', {
      definition: 'buscar protección en un lugar',
      definitionPt: 'procurar proteção em um lugar',
      translationPt: 'refugiar-se', english: 'to take shelter', topics: ['actions'],
      synonyms: { esconderse: 'esconder-se' },
      examples: [
        x('Se ____ en la iglesia.', 'refugiaron', 'Refugiaram-se na igreja.', 'pp'),
        x('Me ____ en la música.', 'refugio', 'Eu me refugio na música.'),
        x('Quiso ____ en otro país.', 'refugiarse', 'Quis se refugiar em outro país.', 'inf'),
      ],
    }),
    s('teniente', 'noun', {
      definition: 'oficial militar por debajo del capitán',
      definitionPt: 'oficial militar abaixo do capitão',
      translationPt: 'tenente', english: 'lieutenant', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ tenía veinte años.', 'teniente', 'O tenente tinha vinte anos.', 'im'),
        x('Obedecieron a la ____.', 'teniente', 'Obedeceram à tenente.', 'pp'),
        x('Los ____ discutían el mapa.', 'tenientes', 'Os tenentes discutiam o mapa.', 'im'),
      ],
    }),
    s('sargento', 'noun', {
      definition: 'militar que manda un grupo pequeño; también, persona mandona',
      definitionPt: 'militar que comanda um grupo pequeno; também, pessoa mandona',
      translationPt: 'sargento', english: 'sergeant', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ gritaba más que los cañones.', 'sargento', 'O sargento gritava mais que os canhões.', 'im'),
        x('Mi suegra es un ____.', 'sargento', 'Minha sogra é um sargento.'),
        x('Los ____ comían aparte.', 'sargentos', 'Os sargentos comiam separados.', 'im'),
      ],
    }),
    s('guerrilla', 'noun', {
      definition: 'grupo pequeño que lucha por sorpresa',
      definitionPt: 'grupo pequeno que luta de surpresa',
      translationPt: 'guerrilha', english: 'guerrilla', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ cortaba los caminos.', 'guerrilla', 'A guerrilha bloqueava os caminhos.', 'im'),
        x('Nació aquí la palabra ____.', 'guerrilla', 'Aqui nasceu a palavra guerrilha.', 'pp'),
        x('Se unió a la ____ de la sierra.', 'guerrilla', 'Juntou-se à guerrilha da serra.', 'pp'),
      ],
    }),
    s('tregua', 'noun', {
      definition: 'pausa en una guerra o pelea',
      definitionPt: 'pausa numa guerra ou briga',
      translationPt: 'trégua', english: 'truce', gender: 'f', topics: ['actions', 'time'],
      examples: [
        x('Firmaron una ____ de tres días.', 'tregua', 'Assinaram uma trégua de três dias.', 'pp'),
        x('El viento no da ____.', 'tregua', 'O vento não dá trégua.'),
        x('En la ____ jugaron al fútbol.', 'tregua', 'Na trégua jogaram futebol.', 'pp'),
      ],
    }),
    s('negociación', 'noun', {
      definition: 'conversación para llegar a un acuerdo',
      definitionPt: 'conversa para chegar a um acordo',
      translationPt: 'negociação', english: 'negotiation', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('La ____ fracasó dos veces.', 'negociación', 'A negociação fracassou duas vezes.', 'pp'),
        x('Las ____ siguen en secreto.', 'negociaciones', 'As negociações seguem em segredo.'),
        x('Llevó la ____ con calma.', 'negociación', 'Conduziu a negociação com calma.', 'pp'),
      ],
    }),
    s('tratado', 'noun', {
      definition: 'acuerdo escrito entre países',
      definitionPt: 'acordo escrito entre países',
      translationPt: 'tratado', english: 'treaty', gender: 'm', topics: ['communication'],
      examples: [
        x('El ____ puso fin a la guerra.', 'tratado', 'O tratado pôs fim à guerra.', 'pp'),
        x('Nadie respetó los ____.', 'tratados', 'Ninguém respeitou os tratados.', 'pp'),
        x('Firmaron el ____ en un barco.', 'tratado', 'Assinaram o tratado num navio.', 'pp'),
      ],
    }),
    s('trinchera', 'noun', {
      definition: 'zanja larga donde se protegen los soldados',
      definitionPt: 'vala comprida onde os soldados se protegem',
      translationPt: 'trincheira', english: 'trench', gender: 'f', topics: ['places'],
      examples: [
        x('Escribía cartas desde la ____.', 'trinchera', 'Escrevia cartas da trincheira.', 'im'),
        x('Todavía se ven las ____.', 'trincheras', 'Ainda se veem as trincheiras.'),
        x('En la ____ compartían el pan.', 'trinchera', 'Na trincheira dividiam o pão.', 'im'),
      ],
    }),
    s('munición', 'noun', {
      definition: 'balas y explosivos para las armas',
      definitionPt: 'balas e explosivos para as armas',
      translationPt: 'munição', english: 'ammunition', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Se quedaron sin ____.', 'munición', 'Ficaram sem munição.', 'pp'),
        x('Escondían la ____ en barriles.', 'munición', 'Escondiam a munição em barris.', 'im'),
        x('Con esa frase le di ____.', 'munición', 'Com essa frase dei munição a ele.', 'pp'),
      ],
    }),
    s('disparo', 'noun', {
      definition: 'acción de tirar con un arma, o su ruido',
      definitionPt: 'ação de atirar com uma arma, ou o seu barulho',
      translationPt: 'tiro, disparo', english: 'shot', gender: 'm', topics: ['actions'],
      synonyms: { tiro: 'tiro' },
      examples: [
        x('Se oyó un ____ en la noche.', 'disparo', 'Ouviu-se um tiro na noite.', 'pp'),
        x('La pared tiene marcas de ____.', 'disparos', 'A parede tem marcas de tiros.'),
        x('El ____ pegó en el poste.', 'disparo', 'O chute pegou na trave.', 'pp'),
      ],
    }),
    s('herida', 'noun', {
      definition: 'daño en el cuerpo o en los sentimientos',
      definitionPt: 'dano no corpo ou nos sentimentos',
      translationPt: 'ferida, ferimento', english: 'wound', gender: 'f', topics: ['health', 'feelings'],
      examples: [
        x('Le limpió la ____ con vino.', 'herida', 'Limpou a ferida dele com vinho.', 'pp'),
        x('La ciudad curó sus ____.', 'heridas', 'A cidade curou as suas feridas.', 'pp'),
        x('Es una ____ superficial.', 'herida', 'É um ferimento superficial.'),
      ],
    }),
    s('fusilar', 'verb', {
      definition: 'matar a alguien con armas de fuego como castigo',
      definitionPt: 'matar alguém com armas de fogo como castigo',
      translationPt: 'fuzilar', english: 'to execute by firing squad', topics: ['actions'],
      examples: [
        x('____ al poeta de madrugada.', 'Fusilaron', 'Fuzilaram o poeta de madrugada.', 'pp'),
        x('Iban a ____ a diez hombres.', 'fusilar', 'Iam fuzilar dez homens.', 'inf'),
        x('Goya pintó cómo ____ al pueblo.', 'fusilaban', 'Goya pintou como fuzilavam o povo.', 'im'),
      ],
    }),
    s('ejecución', 'noun', {
      definition: 'muerte por orden de la autoridad; también, realización de algo',
      definitionPt: 'morte por ordem da autoridade; também, realização de algo',
      translationPt: 'execução', english: 'execution', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ fue en esta plaza.', 'ejecución', 'A execução foi nesta praça.', 'pp'),
        x('La ____ de la pieza fue perfecta.', 'ejecución', 'A execução da peça foi perfeita.', 'pp'),
        x('Pararon la ____ de las obras.', 'ejecución', 'Pararam a execução das obras.', 'pp'),
      ],
    }),
    s('ejecutar', 'verb', {
      definition: 'hacer algo planeado; también, matar por orden de la autoridad',
      definitionPt: 'fazer algo planejado; também, matar por ordem da autoridade',
      translationPt: 'executar', english: 'to execute, to carry out', topics: ['actions', 'work'],
      examples: [
        x('____ el plan sin errores.', 'Ejecutaron', 'Executaram o plano sem erros.', 'pp'),
        x('El rey mandó ____ al conde.', 'ejecutar', 'O rei mandou executar o conde.', 'inf'),
        x('El programa ____ la orden.', 'ejecuta', 'O programa executa o comando.'),
      ],
    }),
    s('crueldad', 'noun', {
      definition: 'gusto por hacer sufrir',
      definitionPt: 'gosto por fazer sofrer',
      translationPt: 'crueldade', english: 'cruelty', gender: 'f', topics: ['people', 'feelings'],
      antonym: ['compasión', 'compaixão'],
      examples: [
        x('La ____ no tiene bandera.', 'crueldad', 'A crueldade não tem bandeira.'),
        x('Trataron a los presos con ____.', 'crueldad', 'Trataram os presos com crueldade.', 'pp'),
        x('Es una ____ dejarlo solo.', 'crueldad', 'É uma crueldade deixá-lo sozinho.'),
      ],
    }),
    s('horror', 'noun', {
      definition: 'miedo y rechazo muy fuertes',
      definitionPt: 'medo e repulsa muito fortes',
      translationPt: 'horror', english: 'horror', gender: 'm', topics: ['feelings'],
      examples: [
        x('El cuadro muestra el ____ de la guerra.', 'horror', 'O quadro mostra o horror da guerra.'),
        x('¡Qué ____ de corbata!', 'horror', 'Que horror de gravata!'),
        x('Vieron ____ y callaron.', 'horrores', 'Viram horrores e se calaram.', 'pp'),
      ],
    }),
    s('horroroso', 'adjective', {
      definition: 'muy feo o que causa mucho miedo',
      definitionPt: 'muito feio ou que causa muito medo',
      translationPt: 'horroroso, horrível', english: 'awful, horrifying', topics: ['descriptions'],
      synonyms: { espantoso: 'pavoroso' }, antonym: ['precioso', 'lindo'],
      examples: [
        x('Fue una noche ____.', 'horrorosa', 'Foi uma noite horrível.', 'pp'),
        x('Me regaló un jarrón ____.', 'horroroso', 'Ele me deu um vaso horroroso.', 'pp'),
        x('Los años de hambre fueron ____.', 'horrorosos', 'Os anos de fome foram horríveis.', 'pp'),
      ],
    }),
    s('masacre', 'noun', {
      definition: 'muerte violenta de muchas personas',
      definitionPt: 'morte violenta de muitas pessoas',
      translationPt: 'massacre', english: 'massacre', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ ocurrió en un día.', 'masacre', 'O massacre aconteceu em um dia.', 'pp'),
        x('Un monumento recuerda la ____.', 'masacre', 'Um monumento lembra o massacre.'),
        x('Nadie fue juzgado por las ____.', 'masacres', 'Ninguém foi julgado pelos massacres.', 'pp'),
      ],
    }),
    s('superviviente', 'noun', {
      definition: 'persona que sigue viva después de un desastre',
      definitionPt: 'pessoa que continua viva depois de um desastre',
      translationPt: 'sobrevivente', english: 'survivor', gender: 'm', topics: ['people'],
      examples: [
        x('Rescataron a tres ____.', 'supervivientes', 'Resgataram três sobreviventes.', 'pp'),
        x('La última ____ tiene cien años.', 'superviviente', 'A última sobrevivente tem cem anos.'),
        x('Un ____ contó la historia.', 'superviviente', 'Um sobrevivente contou a história.', 'pp'),
      ],
    }),
    s('huérfano', 'noun', {
      definition: 'niño que ha perdido a sus padres',
      definitionPt: 'criança que perdeu os pais',
      translationPt: 'órfão', english: 'orphan', gender: 'm', topics: ['people'],
      examples: [
        x('Acogieron a un ____ de guerra.', 'huérfano', 'Acolheram um órfão de guerra.', 'pp'),
        x('Los ____ viajaron en barco.', 'huérfanos', 'Os órfãos viajaram de navio.', 'pp'),
        x('La ____ se hizo médica.', 'huérfana', 'A órfã virou médica.', 'pp', { wrong: ['viajera', 'vendedora', 'sobrina'] }),
      ],
    }),
    s('destrucción', 'noun', {
      definition: 'daño total de algo',
      definitionPt: 'dano total de algo',
      translationPt: 'destruição', english: 'destruction', gender: 'f', topics: ['actions'],
      antonym: ['construcción', 'construção'],
      examples: [
        x('La ____ del barrio fue total.', 'destrucción', 'A destruição do bairro foi total.', 'pp'),
        x('Fotografió la ____.', 'destrucción', 'Fotografou a destruição.', 'pp'),
        x('Evitaron la ____ de los libros.', 'destrucción', 'Evitaram a destruição dos livros.', 'pp'),
      ],
    }),
    s('reconstruir', 'verb', {
      definition: 'volver a levantar algo que se cayó',
      definitionPt: 'voltar a erguer algo que caiu',
      translationPt: 'reconstruir', english: 'to rebuild', topics: ['actions'],
      antonym: ['destruir', 'destruir'],
      examples: [
        x('____ la torre piedra a piedra.', 'Reconstruyeron', 'Reconstruíram a torre pedra por pedra.', 'pp'),
        x('Quiere ____ su vida.', 'reconstruir', 'Quer reconstruir a sua vida.', 'inf'),
        x('Un historiador ____ aquel día.', 'reconstruye', 'Um historiador reconstrói aquele dia.'),
      ],
    }),
    s('reconstrucción', 'noun', {
      definition: 'acción de levantar otra vez algo destruido',
      definitionPt: 'ação de erguer de novo algo destruído',
      translationPt: 'reconstrução', english: 'reconstruction', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ llevó diez años.', 'reconstrucción', 'A reconstrução levou dez anos.', 'pp'),
        x('Pagaron la ____ entre todos.', 'reconstrucción', 'Pagaram a reconstrução juntos.', 'pp'),
        x('Hicieron una ____ del castillo en 3D.', 'reconstrucción', 'Fizeram uma reconstrução do castelo em 3D.', 'pp'),
      ],
    }),
    s('heroico', 'adjective', {
      definition: 'muy valiente, digno de un héroe',
      definitionPt: 'muito corajoso, digno de um herói',
      translationPt: 'heroico', english: 'heroic', topics: ['people', 'descriptions'],
      antonym: ['cobarde', 'covarde'],
      examples: [
        x('Fue una defensa ____.', 'heroica', 'Foi uma defesa heroica.', 'pp'),
        x('Levantarse hoy ha sido ____.', 'heroico', 'Levantar hoje foi heroico.'),
        x('Contaban hechos ____.', 'heroicos', 'Contavam feitos heroicos.', 'im'),
      ],
    }),
    s('pacífico', 'adjective', {
      definition: 'que busca la paz o no usa la fuerza',
      definitionPt: 'que busca a paz ou não usa a força',
      translationPt: 'pacífico', english: 'peaceful', topics: ['people', 'descriptions'],
      antonym: ['violento', 'violento'],
      examples: [
        x('Fue una marcha ____.', 'pacífica', 'Foi uma marcha pacífica.', 'pp'),
        x('Buscan una solución ____.', 'pacífica', 'Buscam uma solução pacífica.'),
        x('Son vecinos ____.', 'pacíficos', 'São vizinhos pacíficos.'),
      ],
    }),
    s('violencia', 'noun', {
      definition: 'uso de la fuerza para hacer daño',
      definitionPt: 'uso da força para machucar',
      translationPt: 'violência', english: 'violence', gender: 'f', topics: ['actions'],
      antonym: ['paz', 'paz'],
      examples: [
        x('El barrio vivió años de ____.', 'violencia', 'O bairro viveu anos de violência.', 'pp'),
        x('La ____ no arregla nada.', 'violencia', 'A violência não resolve nada.'),
        x('Huyeron de la ____.', 'violencia', 'Fugiram da violência.', 'pp'),
      ],
    }),
    s('brutal', 'adjective', {
      definition: 'muy cruel o violento; en lenguaje informal, increíble',
      definitionPt: 'muito cruel ou violento; em linguagem informal, incrível',
      translationPt: 'brutal', english: 'brutal', topics: ['descriptions'],
      examples: [
        x('Fue un ataque ____.', 'brutal', 'Foi um ataque brutal.', 'pp'),
        x('¡El concierto estuvo ____!', 'brutal', 'O show foi incrível!', 'pp'),
        x('Los inviernos eran ____.', 'brutales', 'Os invernos eram brutais.', 'im'),
      ],
    }),
    s('despiadado', 'adjective', {
      definition: 'que no siente compasión',
      definitionPt: 'que não sente compaixão',
      translationPt: 'impiedoso, cruel', english: 'ruthless', topics: ['people'],
      synonyms: { cruel: 'cruel' }, antonym: ['compasivo', 'compassivo'],
      examples: [
        x('Era un general ____.', 'despiadado', 'Era um general impiedoso.', 'im'),
        x('Hizo una crítica ____.', 'despiadada', 'Fez uma crítica impiedosa.', 'pp'),
        x('Fueron tiempos ____.', 'despiadados', 'Foram tempos cruéis.', 'pp'),
      ],
    }),
    s('combate', 'noun', {
      definition: 'lucha entre soldados o boxeadores',
      definitionPt: 'luta entre soldados ou boxeadores',
      translationPt: 'combate', english: 'combat, fight', gender: 'm', topics: ['actions', 'sports'],
      examples: [
        x('Murió en ____.', 'combate', 'Morreu em combate.', 'pp'),
        x('El ____ duró ocho asaltos.', 'combate', 'O combate durou oito assaltos.', 'pp'),
        x('Hubo ____ casa por casa.', 'combates', 'Houve combates casa por casa.', 'pp'),
      ],
    }),
    s('aliado', 'noun', {
      definition: 'persona o país que te ayuda contra otro',
      definitionPt: 'pessoa ou país que te ajuda contra outro',
      translationPt: 'aliado', english: 'ally', gender: 'm', topics: ['people'],
      antonym: ['enemigo', 'inimigo'],
      examples: [
        x('Los ____ llegaron tarde.', 'aliados', 'Os aliados chegaram tarde.', 'pp'),
        x('Tengo un ____ en la cocina.', 'aliado', 'Tenho um aliado na cozinha.'),
        x('Buscaba ____ en otros países.', 'aliados', 'Procurava aliados em outros países.', 'im'),
      ],
    }),
    s('rango', 'noun', {
      definition: 'posición en el ejército o en una organización; también, extensión entre dos límites',
      definitionPt: 'posição no exército ou numa organização; também, extensão entre dois limites',
      translationPt: 'patente, posição; faixa', english: 'rank; range', gender: 'm', topics: ['work', 'descriptions'],
      examples: [
        x('Perdió su ____ por desobedecer.', 'rango', 'Perdeu a patente por desobedecer.', 'pp'),
        x('Es un oficial de alto ____.', 'rango', 'É um oficial de alta patente.'),
        x('Hay un amplio ____ de precios.', 'rango', 'Há uma ampla faixa de preços.'),
      ],
    }),
    s('alianza', 'noun', {
      definition: 'unión de países o personas con un fin; también, anillo de boda',
      definitionPt: 'união de países ou pessoas com um objetivo; também, anel de casamento',
      translationPt: 'aliança', english: 'alliance; wedding ring', gender: 'f', topics: ['people', 'actions'],
      examples: [
        x('Formaron una ____ contra Napoleón.', 'alianza', 'Formaram uma aliança contra Napoleão.', 'pp'),
        x('Perdió la ____ en la playa.', 'alianza', 'Perdeu a aliança na praia.', 'pp'),
        x('Rompieron la ____.', 'alianza', 'Romperam a aliança.', 'pp'),
      ],
    }),
    s('armar', 'verb', {
      definition: 'dar armas; también, montar las piezas de algo',
      definitionPt: 'dar armas; também, montar as peças de algo',
      translationPt: 'armar, montar', english: 'to arm; to assemble', topics: ['actions'],
      synonyms: { montar: 'montar' }, antonym: ['desarmar', 'desmontar'],
      examples: [
        x('____ a los vecinos con cuchillos.', 'Armaron', 'Armaram os vizinhos com facas.', 'pp'),
        x('Tardé tres horas en ____ la cama.', 'armar', 'Demorei três horas para montar a cama.', 'inf'),
        x('Se ____ un lío tremendo.', 'armó', 'Armou-se uma confusão tremenda.', 'pp'),
      ],
    }),
    s('defensor', 'noun', {
      definition: 'persona que protege a alguien o una idea',
      definitionPt: 'pessoa que protege alguém ou uma ideia',
      translationPt: 'defensor', english: 'defender', gender: 'm', topics: ['people'],
      antonym: ['atacante', 'atacante'],
      examples: [
        x('Los ____ no tenían pan.', 'defensores', 'Os defensores não tinham pão.', 'im'),
        x('Es una ____ de los animales.', 'defensora', 'É uma defensora dos animais.', 'p', { wrong: ['profesora', 'periodista', 'dentista'] }),
        x('Murió el último ____ de la puerta.', 'defensor', 'Morreu o último defensor do portão.', 'pp'),
      ],
    }),
    s('mando', 'noun', {
      definition: 'poder de dar órdenes; también, aparato para la tele (España)',
      definitionPt: 'poder de dar ordens; também, controle da TV (Espanha)',
      translationPt: 'comando; controle remoto', english: 'command; remote control', gender: 'm', topics: ['work', 'home'],
      examples: [
        x('Tomó el ____ una mujer.', 'mando', 'Uma mulher tomou o comando.', 'pp'),
        x('¿Dónde está el ____ de la tele?', 'mando', 'Onde está o controle da TV?'),
        x('Los altos ____ huyeron primero.', 'mandos', 'Os altos comandos fugiram primeiro.', 'pp'),
      ],
    }),
    s('explosivo', 'adjective', {
      definition: 'que puede estallar; también, muy sorprendente',
      definitionPt: 'que pode explodir; também, muito surpreendente',
      translationPt: 'explosivo', english: 'explosive', topics: ['descriptions'],
      examples: [
        x('Es un material ____.', 'explosivo', 'É um material explosivo.'),
        x('Tiene un carácter ____.', 'explosivo', 'Tem um gênio explosivo.'),
        x('Hizo declaraciones ____.', 'explosivas', 'Fez declarações explosivas.', 'pp'),
      ],
    }),
    s('capitular', 'verb', {
      definition: 'dejar de luchar y aceptar la derrota',
      definitionPt: 'parar de lutar e aceitar a derrota',
      translationPt: 'capitular, render-se', english: 'to surrender, to capitulate', topics: ['actions'],
      synonyms: { rendirse: 'render-se' }, antonym: ['resistir', 'resistir'],
      examples: [
        x('La ciudad ____ en febrero.', 'capituló', 'A cidade se rendeu em fevereiro.', 'pp'),
        x('Se negaron a ____.', 'capitular', 'Recusaram-se a se render.', 'inf'),
        x('Si ____, habrá pan.', 'capitulan', 'Se se renderem, haverá pão.'),
      ],
    }),
    s('atrocidad', 'noun', {
      definition: 'acto muy cruel; también, error enorme',
      definitionPt: 'ato muito cruel; também, erro enorme',
      translationPt: 'atrocidade', english: 'atrocity', gender: 'f', topics: ['actions'],
      examples: [
        x('Cometieron ____ en los pueblos.', 'atrocidades', 'Cometeram atrocidades nos vilarejos.', 'pp'),
        x('Fue una ____ sin castigo.', 'atrocidad', 'Foi uma atrocidade sem castigo.', 'pp'),
        x('Poner piña en ese plato es una ____.', 'atrocidad', 'Pôr abacaxi nesse prato é uma atrocidade.'),
      ],
    }),
    s('fusilamiento', 'noun', {
      definition: 'muerte de alguien con armas de fuego por orden militar',
      definitionPt: 'morte de alguém com armas de fogo por ordem militar',
      translationPt: 'fuzilamento', english: 'execution by firing squad', gender: 'm', topics: ['actions'],
      examples: [
        x('El cuadro muestra un ____.', 'fusilamiento', 'O quadro mostra um fuzilamento.'),
        x('Hubo ____ junto al muro.', 'fusilamientos', 'Houve fuzilamentos ao lado do muro.', 'pp'),
        x('Se salvó del ____ por un indulto.', 'fusilamiento', 'Escapou do fuzilamento por um indulto.', 'pp'),
      ],
    }),
    s('pacifista', 'noun', {
      definition: 'persona que está en contra de toda guerra',
      definitionPt: 'pessoa que é contra toda guerra',
      translationPt: 'pacifista', english: 'pacifist', gender: 'm', topics: ['people'],
      examples: [
        x('Soy ____ hasta con los mosquitos.', 'pacifista', 'Sou pacifista até com os mosquitos.'),
        x('Los ____ llenaron la plaza.', 'pacifistas', 'Os pacifistas encheram a praça.', 'pp'),
        x('Encarcelaron a una ____.', 'pacifista', 'Prenderam uma pacifista.', 'pp'),
      ],
    }),
    s('asedio', 'noun', {
      definition: 'acción de rodear una ciudad para que se rinda',
      definitionPt: 'ação de cercar uma cidade para que se renda',
      translationPt: 'cerco', english: 'siege', gender: 'm', topics: ['actions'],
      examples: [
        x('El ____ duró dos meses.', 'asedio', 'O cerco durou dois meses.', 'pp'),
        x('Durante el ____ comían ratas.', 'asedio', 'Durante o cerco comiam ratos.', 'im'),
        x('Sobrevivió a dos ____.', 'asedios', 'Sobreviveu a dois cercos.', 'pp'),
      ],
    }),
    s('mutilar', 'verb', {
      definition: 'cortar una parte del cuerpo o de una obra',
      definitionPt: 'cortar uma parte do corpo ou de uma obra',
      translationPt: 'mutilar', english: 'to mutilate', topics: ['actions'],
      examples: [
        x('Una mina ____ su pierna.', 'mutiló', 'Uma mina mutilou a perna dele.', 'pp'),
        x('____ las estatuas del palacio.', 'Mutilaron', 'Mutilaram as estátuas do palácio.', 'pp'),
        x('La censura solía ____ las películas.', 'mutilar', 'A censura costumava mutilar os filmes.', 'inf'),
      ],
    }),
  ],
  ...zaragozaTalk,
}
