import type { Guide, GuideId } from '../guides.ts'

/** The tables of "Medidas 2" in the Spanish course. */
export const SPANISH_GUIDES: Partial<Record<GuideId, Guide>> = {
  weight: {
    title: 'Pesos do mercado',
    formula: ['medio = ½ · un cuarto = ¼ · tres cuartos = ¾', '1 libra ≈ 450 g (na Colômbia, 500 g)'],
    head: ['Em espanhol', 'Em gramas'],
    rows: [['cien gramos', '100 g'], ['un cuarto de kilo', '250 g'], ['medio kilo', '500 g'], ['tres cuartos de kilo', '750 g'], ['un kilo y medio', '1.500 g']],
    trick: 'medio e media nunca levam "un" antes: medio kilo, media docena, media hora.',
  },
  volume: {
    title: 'Litros e galões',
    formula: ['1 galón ≈ 3,8 litros'],
    head: ['Medida', 'Em litros'],
    rows: [['medio litro', '0,5 L'], ['un litro y medio', '1,5 L'], ['1 galón', '3,8 L'], ['5 galones', '19 L'], ['10 galones', '38 L']],
    trick: 'Um galão é quase 4 garrafas de 1 litro. Peru, Equador e Colômbia vendem gasolina por galão.',
  },
  distance: {
    title: 'Distâncias',
    formula: ['1 cuadra ≈ 100 metros', '1 milla ≈ 1,6 km'],
    head: ['Em espanhol', 'Quanto é'],
    rows: [['una cuadra (na Espanha, una manzana)', '100 m'], ['media cuadra', '50 m'], ['diez cuadras', '1 km'], ['una hectárea', '10.000 m²'], ['60 millas por hora', '97 km/h']],
    trick: 'Uma quadra é um minuto e pouco a pé: "a cinco cuadras" são uns 6 minutos.',
  },
  length: {
    title: 'Polegadas e pés',
    formula: ['1 pulgada ≈ 2,5 cm', '1 pie = 12 pulgadas ≈ 30 cm'],
    head: ['Medida', 'Em cm/m'],
    rows: [['1 pulgada', '2,5 cm'], ['1 pie', '30 cm'], ['una pantalla de 55 pulgadas', '140 cm'], ['10.000 pies', '3 km']],
    trick: 'Pés para metros: divida por 3 (10.000 pies ≈ 3.300, um pouco menos).',
  },
  shoes: {
    title: 'Números de calçado e tallas',
    formula: ['Europa = Brasil + 2'],
    head: ['Brasil', 'Espanha'],
    rows: [['35', '37'], ['37', '39'], ['39', '41'], ['41', '43'], ['43', '45']],
    trick: 'Roupa tem talla (S, M, L ou pequeña, mediana, grande); sapato tem número. No México a numeração é em centímetros: experimente.',
  },
  time: {
    title: 'Medidas de tempo',
    formula: ['un cuarto de hora = 15 min · media hora = 30 min'],
    head: ['Em espanhol', 'Quanto é'],
    rows: [['ocho días', '1 semana'], ['quince días / una quincena', '2 semanas'], ['un trimestre', '3 meses'], ['una década', '10 anos'], ['un siglo', '100 anos']],
    trick: 'Em espanhol a semana conta 8 dias e duas semanas contam 15, porque o dia de hoje entra na conta.',
  },
  temperature: {
    title: 'Temperatura',
    formula: ['hace + número + grados: hace veinte grados'],
    head: ['Em espanhol', 'Como é'],
    rows: [['hace treinta grados', 'calor'], ['hace veinte grados', 'agradável'], ['hace diez grados', 'frio'], ['cinco grados bajo cero', 'neve']],
    trick: 'O tempo usa hacer: hace calor, hace frío. A pessoa usa tener: tengo calor, tengo frío.',
  },
}
