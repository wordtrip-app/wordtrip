import { SUGGESTED_ANCHORS } from '../anchorsA1.ts'

// The suggested anchors on the 🎡 British trip: the words only it teaches, and the ones whose
// spelling changes. Every other word keeps the anchor of the American trip.
export const BRITISH_ANCHORS: Record<string, string> = {
  ...SUGGESTED_ANCHORS,
  'en:hire:v:2': 'Hire soa como "ráia": alugue uma arraia só por hoje e devolva no fim da tarde.',
  'en:flat:n:1': 'Flat soa como "flét": em português também dizemos que mora num flat.',
  'en:lift:n:2': 'Lift soa como "lift": o lifting puxa o rosto para cima, e o lift puxa você.',
  'en:queue:n:1': 'Queue soa como "kiú": a letra Q na frente e quatro letras caladas em fila atrás dela.',
  'en:color:n:1': 'Colour soa como "câler": cor, com o "ou" que o inglês britânico guarda no meio.',
  'en:colorful:adj:1': 'Colourful soa como "câlerfol": cheio (full) de cor (colour).',
  'en:tire:n:1': 'Tyre soa como "táier": sem tirar o pneu furado, a viagem não anda.',
  'en:theater:n:1': 'Theatre soa como "tíeter": teatro, até com o "tre" quase no lugar do nosso "tro".',
}
