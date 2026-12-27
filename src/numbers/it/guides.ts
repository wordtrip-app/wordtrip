import type { Guide, GuideId } from '../guides.ts'

/** The tables of "Medidas 2" in the Italian course. */
export const ITALIAN_GUIDES: Partial<Record<GuideId, Guide>> = {
  weight: {
    title: 'Pesos e quantidades da feira',
    formula: ['un etto = 100 g · dieci etti = 1 kg', 'mezzo = meio · -ina = "uns, umas"'],
    head: ['Em italiano', 'Quanto é'],
    rows: [['un etto', '100 g'], ['due etti e mezzo', '250 g'], ['mezzo chilo', '500 g'], ['un chilo e mezzo', '1.500 g'], ['una dozzina', '12'], ['una decina', 'uns 10'], ['un quintale', '100 kg']],
    trick: "Depois da quantidade, di sem artigo: un chilo di mele, un etto di prosciutto, un po' di pane.",
  },
  volume: {
    title: 'Copos, garrafas e jarras',
    formula: ['1 centilitro (cl) = 10 ml'],
    head: ['No bar', 'Quanto é'],
    rows: [['un caffè', '30 ml'], ['una birra piccola', '20 cl'], ['una birra media', '40 cl'], ['un quartino di vino', '25 cl'], ['mezzo litro', '50 cl'], ['una bottiglia di vino', '75 cl']],
    trick: 'Água: acqua naturale (sem gás) ou frizzante (com gás). Fora do restaurante, muita praça tem fonte de água potável.',
  },
  distance: {
    title: 'Distâncias e áreas',
    formula: ['5 minutos a pé ≈ 400 m'],
    head: ['Em italiano', 'Quanto é'],
    rows: [['a cinque minuti a piedi', '400 m'], ['un chilometro e mezzo', '1,5 km'], ['una mezza maratona', '21 km'], ['un ettaro', '10.000 m²']],
    trick: 'Limites na Itália: 50 na cidade, 90 na estrada, 130 na autostrada (110 com chuva).',
  },
  length: {
    title: 'Altura e polegadas',
    formula: ['1 pollice ≈ 2,5 cm'],
    head: ['Em italiano', 'Em cm/m'],
    rows: [['un pollice', '2,5 cm'], ['uno schermo da 55 pollici', '140 cm'], ['un metro e settanta', '1,70 m'], ['uno e ottanta', '1,80 m']],
    trick: 'Altura se diz com essere: sono alto un metro e settanta (mulher: sono alta).',
  },
  shoes: {
    title: 'Sapatos (numero) e roupas (taglia)',
    formula: ['Itália = Brasil + 2 (sapatos)'],
    head: ['Brasil', 'Itália'],
    rows: [['35', '37'], ['37', '39'], ['39', '41'], ['41', '43'], ['43', '45']],
    trick: 'Pergunta do vendedor: Che numero porta? Resposta: Porto il quaranta. Nas roupas, a numeração italiana também é maior: na dúvida, prove.',
  },
  time: {
    title: 'Medidas de tempo',
    formula: ["un quarto d'ora = 15 min · mezz'ora = 30 min · tre quarti d'ora = 45 min"],
    head: ['Em italiano', 'Quanto é'],
    rows: [['otto giorni', '1 semana'], ['quindici giorni', '2 semanas'], ['un trimestre', '3 meses'], ['un lustro', '5 anos'], ['un decennio', '10 anos'], ['un secolo', '100 anos'], ['il Cinquecento', 'de 1500 a 1599']],
    trick: "Os séculos pelas centenas só vão do Duecento ao Novecento. O nosso é il ventunesimo secolo.",
  },
  temperature: {
    title: 'Temperatura',
    formula: ['ci sono + número + gradi: ci sono venti gradi'],
    head: ['Em italiano', 'Como é'],
    rows: [['ci sono trenta gradi', 'calor'], ['ci sono venti gradi', 'agradável'], ['ci sono dieci gradi', 'frio'], ['cinque gradi sotto zero', 'neve']],
    trick: 'O tempo usa fare: fa caldo, fa freddo. A pessoa usa avere: ho caldo, ho freddo.',
  },
}
