import type { ReactNode } from 'react'
import cover from '../assets/cover.webp'
import { contentStats, fmtCount, roughly } from '../content/stats.ts'
import { useDevMode } from '../dev.ts'
import { COURSE, GUESS_GAME, isBritish, isEnglish } from '../language.ts'
import MotorhomeIcon from '../components/MotorhomeIcon.tsx'
import { homeCover } from '../components/pictures.ts'

// ℹ️ Sobre: what the app has to offer, told like an ad. Every number comes from the content
// (contentStats), so the text grows with each new city or pack. It is the first screen of the
// setup (with "Começar a viagem") and stays open from the Início and from Ajustes → Ajuda.

const N = ({ children }: { children: number }) => <strong className="about-number">{fmtCount(children)}</strong>

/** "Da Argentina ao Peru" follows "cidades" as it is; a plain list of countries needs a preposition. */
const placeOf = (leg: string) => (/^D([ao]s?|e) /.test(leg) ? leg.charAt(0).toLowerCase() + leg.slice(1) : `em ${leg}`)

export default function About({ onStart }: { onStart?: () => void }) {
  const dev = useDevMode()
  const s = contentStats(dev)
  const [first, ...others] = s.route.legs
  const last = others[others.length - 1]
  const middle = others.slice(0, -1)
  const places = (leg: { cefr: string; name: string }) => (isEnglish && !isBritish ? `${leg.cefr === 'A2' ? 'da' : 'pela'} ${leg.name}` : placeOf(leg.name))
  const legList: ReactNode[] = middle.map((leg, i) => <span key={leg.cefr}>{i === 0 ? 'para ' : ', depois '}<N>{leg.cities}</N> {leg.cities === 1 ? 'cidade' : 'cidades'} {places(leg)}</span>)
  return (
    <section className="screen about">
      <img className="about-cover" src={dev ? homeCover : cover} alt={isBritish ? 'O Big Ben e o Parlamento ao entardecer, com o motorhome na ponte de Westminster' : 'Um motorhome numa estrada que sai das praias do Brasil, passa por desertos e montanhas nevadas e chega a uma cidade grande ao nascer do sol'} width={1200} height={dev ? 675 : 655} />
      <div>
        <p className="eyebrow">Bem-vindo ao WordTrip</p>
        <h1>Do Brasil a {COURSE.destination}, palavra por palavra <MotorhomeIcon /></h1>
      </div>
      <p>No WordTrip você aprende <N>{s.total.words}</N> palavras do {COURSE.name} em <N>{s.total.cards}</N> cards, um para cada significado, com mais de <N>{roughly(s.total.sentences)}</N> frases para treinar. Tudo nos famosos baralhos de memorização, que trazem cada palavra de volta na hora certa, antes de você esquecer.</p>

      <h2>🗺️ A viagem</h2>
      {first && (
        <p>A jornada começa na sua cidade e atravessa <N>{first.cities}</N> cidades {isBritish ? placeOf(first.name) : `do ${first.name}`}, com <N>{first.cards}</N> cards.
          {last && <> Vencendo os chefões e passando pela 🛂 Aduana, você segue {legList}{middle.length > 0 ? ', e mais ' : 'para '}<N>{last.cities}</N> {isBritish ? placeOf(last.name) : `${isEnglish ? 'pelo' : 'na'} ${last.name}`}.</>}
          {' '}São <N>{s.route.cities}</N> cidades, <N>{s.route.bosses}</N> chefões e <N>{s.route.customs}</N> aduanas até o 🏆 Chefão Final.</p>
      )}

      <h2>🚗 Autoescola</h2>
      <p><N>{s.school.trails}</N> trilhas para ir além das palavras: gramática, números, direções, pronúncia, ditado, palavras-coringa e o jogo {GUESS_GAME}, com medalhas 🥇🥈🥉 em cada desafio.</p>

      <h2>🎛️ Painel do motorhome</h2>
      <p>Na lojinha do posto, <N>{s.shop.packs}</N> pacotes temáticos em <N>{s.shop.shelves.length}</N> prateleiras somam mais <N>{s.shop.cards}</N> cards{s.shop.decks > 0 && <>, além de <N>{s.shop.decks}</N> baralhos do {GUESS_GAME} para jogar</>}. E ainda Revisões, Oficina para as palavras que travam, Hotel e Caravana para estudar com os amigos.</p>

      <h2>🍒 A cereja do bolo</h2>
      <p>No 🧤 Porta-luvas você monta baralhos com as palavras que encontra pela vida, e no 📻 Rádio estuda as letras das suas músicas favoritas. Aqui o vocabulário não tem fim: quem decide é você.</p>
      <p className="muted">Funciona sem internet, de graça e sem anúncios.</p>
      <p className="muted"><a href="./privacidade.html" target="_blank" rel="noreferrer">Privacidade</a> · <a href="./termos.html" target="_blank" rel="noreferrer">Termos</a></p>
      {onStart && <button className="button primary" onClick={onStart}><MotorhomeIcon /> Começar a viagem</button>}
    </section>
  )
}
