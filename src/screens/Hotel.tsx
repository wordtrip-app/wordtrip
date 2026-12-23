import { Link } from 'react-router-dom'
import { InfoIcon } from '../components/Info.tsx'
import HotelStay from '../components/HotelStay.tsx'
import { HOTEL } from '../game/vacation.ts'

/** "Reserva no hotel": book the rest days earned with the streak. Opened from Autoescola's free practice. */
export default function Hotel() {
  return (
    <section className="screen">
      <p className="eyebrow page-title">🏨 Hotel</p>
      <h1 className="page-title">Reserva no hotel <InfoIcon>A cada {HOTEL.earnEveryDays / 7} semanas seguidas de estudo você ganha 1 dia de hotel (até {HOTEL.maxDays} guardados): no dia reservado você não precisa estudar e a sequência continua. Reserve com pelo menos 1 dia de antecedência; dá para cancelar. Sem estepe, o app usa um dia de hotel sozinho para salvar a sequência.</InfoIcon></h1>
      <HotelStay />
      <Link className="button" to="/">Voltar ao início</Link>
    </section>
  )
}
