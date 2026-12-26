import type { Guide, GuideId } from '../guides.ts'

/** The tables of "Medidas 2" in the French course. */
export const FRENCH_GUIDES: Partial<Record<GuideId, Guide>> = {
  weight: {
    title: 'Pesos e quantidades da feira',
    formula: ['une livre = 500 g (no Quebec, uns 450 g)', 'demi = metade · -aine = "uns, umas"'],
    head: ['Em francês', 'Quanto é'],
    rows: [['cent grammes', '100 g'], ['une demi-livre', '250 g'], ['une livre', '500 g'], ['un kilo et demi', '1.500 g'], ['une douzaine', '12'], ['une dizaine', 'uns 10']],
    trick: 'Depois de quantidade, sempre de (ou d\'), sem artigo: un kilo de pommes, une douzaine d\'œufs.',
  },
  volume: {
    title: 'Copos, garrafas e jarras',
    formula: ['1 centilitre (cl) = 10 ml'],
    head: ['No bar', 'Quanto é'],
    rows: [['un verre de vin', '12 a 15 cl'], ['un demi (chope)', '25 cl'], ['une pinte', '50 cl'], ['une bouteille de vin', '75 cl'], ['un pichet', '25, 50 ou 100 cl']],
    trick: 'Para água de graça, peça une carafe d\'eau: é a da torneira, e o restaurante não pode cobrar.',
  },
  distance: {
    title: 'Distâncias e áreas',
    formula: ['5 minutos a pé ≈ 400 m'],
    head: ['Em francês', 'Quanto é'],
    rows: [['à cinq minutes à pied', '400 m'], ['un kilomètre et demi', '1,5 km'], ['un semi-marathon', '21 km'], ['un hectare', '10.000 m²']],
    trick: 'Limites na França: 50 na cidade, 80 na estrada, 130 na autoroute (110 com chuva).',
  },
  length: {
    title: 'Pés e polegadas (no Quebec)',
    formula: ['1 pouce ≈ 2,5 cm', '1 pied = 12 pouces ≈ 30 cm'],
    head: ['Medida', 'Em cm/m'],
    rows: [['1 pouce', '2,5 cm'], ['1 pied', '30 cm'], ['5 pieds 7 pouces', '1,70 m'], ['6 pieds', '1,83 m'], ['un écran de 55 pouces', '140 cm']],
    trick: 'Na França só a tela da TV e do celular vem em pouces; o resto é em centímetros.',
  },
  shoes: {
    title: 'Sapatos (pointure) e roupas (taille)',
    formula: ['França = Brasil + 2 (sapatos)'],
    head: ['Brasil', 'França'],
    rows: [['35', '37'], ['37', '39'], ['39', '41'], ['41', '43'], ['43', '45']],
    trick: 'Pergunta do vendedor: Vous faites du combien ? Resposta: Je fais du quarante.',
  },
  time: {
    title: 'Medidas de tempo',
    formula: ['un quart d\'heure = 15 min · une demi-heure = 30 min · trois quarts d\'heure = 45 min'],
    head: ['Em francês', 'Quanto é'],
    rows: [['huit jours', '1 semana'], ['quinze jours, une quinzaine', '2 semanas'], ['un trimestre', '3 meses'], ['une décennie', '10 anos'], ['un siècle', '100 anos']],
    trick: 'une décade em francês são 10 dias; dez anos são une décennie.',
  },
  temperature: {
    title: 'Temperatura',
    formula: ['il fait + número + degrés: il fait vingt degrés'],
    head: ['Em francês', 'Como é'],
    rows: [['il fait trente degrés', 'calor'], ['il fait vingt degrés', 'agradável'], ['il fait dix degrés', 'frio'], ['il fait moins cinq', 'neve']],
    trick: 'O tempo usa il fait: il fait chaud, il fait froid. A pessoa usa avoir: j\'ai chaud, j\'ai froid.',
  },
}
