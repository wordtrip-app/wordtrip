import { byLanguage, COURSE } from '../language.ts'
import { Link } from 'react-router-dom'
import MotorhomeIcon from '../components/MotorhomeIcon.tsx'

// "Como estudar melhor": best practices, shown once right after the first-launch setup and
// always available from Ajustes and the manual.

const TIPS = [
  {
    icon: '⏰',
    title: 'Tenha um horário fixo',
    text: 'Estude sempre no mesmo momento: depois do café, no ônibus, antes de dormir. Vira hábito e não depende de lembrar.',
  },
  {
    icon: '🐢',
    title: 'Constância vale mais que velocidade',
    text: '15 minutos por dia rendem mais que 2 horas uma vez por semana: é a revisão no dia certo que fixa a palavra.',
  },
  {
    icon: '🌱',
    title: 'Comece com poucas palavras novas',
    text: 'Novidade demais trava o cérebro e acumula revisões. Comece com 15 cards por dia (ou 10, se pesar) e só aumente quando estiver tranquilo.',
  },
  {
    icon: '🗣️',
    title: 'Fale em voz alta',
    text: 'Repita palavras e frases imitando o ritmo do áudio. Fixa melhor e treina sons que não existem no português.',
  },
  {
    icon: '👂',
    title: `Aprenda a ouvir os sons do ${COURSE.name}`,
    text: byLanguage({
      en: 'Quem não ouve um som não consegue falá-lo. Com a Trilha de IPA, na Autoescola, você entende o /ʃɪp/ dos cards e separa "ship" de "sheep".',
      es: 'O espanhol lembra o português, e é aí que mora o sotaque: o rr que treme, o j raspado. Com a Trilha de IPA, na Autoescola, você entende o /ˈpero/ dos cards e separa "pero" de "perro".',
      fr: 'O francês escreve letras que não fala e tem sons que não temos, como o u de "tu". Ouça o 🔊 antes de ler e repita. O IPA mostra o que se fala: petit termina em /i/, sem o t.',
      it: 'O italiano se lê quase como se escreve, mas segure a letra dupla (nono × nonno) e fale o final inteiro (latte termina em "te", não em "tchi"). Ouça o 🔊 antes de ler e repita.',
    }),
  },
  {
    icon: '🤝',
    title: 'Não chute: use as ajudas',
    text: 'Traduzir, Dica e alternativas estão aí para isso, sem culpa. A nota não é prova: ela só diz ao app quando trazer a palavra de volta.',
  },
  {
    icon: '✍️',
    title: 'Tenha um caderno de papel',
    text: 'Anote à mão, com um exemplo, as palavras que mais custam a entrar. Escrever à mão fixa melhor que digitar.',
  },
  {
    icon: '🎧',
    title: 'Mergulhe no idioma fora do app',
    text: `Só o app não basta. Ouça podcasts, veja séries com legenda em ${COURSE.name}, invente frases e anote no Diário as palavras que encontrar por aí.`,
  },
  {
    icon: '🎁',
    title: 'Defina uma recompensa em cada cidade',
    text: 'Escolha no mapa um prêmio de verdade para quando vencer o chefão: um açaí, um filme, um passeio. A conquista fica no Mural.',
  },
  {
    icon: '🛡️',
    title: 'Guarde a sua viagem',
    text: `Ao terminar algo importante, guarde a viagem em Ajustes → 🛡️ Seguro da viagem: se o celular quebrar, nada se perde. Depois do chefão ${byLanguage({ en: 'do Rio de Janeiro', es: 'do Rio de Janeiro', fr: 'de Curitiba', it: 'de Venda Nova do Imigrante' })}, dá para ligar o Google Drive.`,
  },
]

export default function Tips() {
  return (
    <section className="screen">
      <p className="eyebrow">Antes de pegar a estrada</p>
      <h1>🧭 Como estudar melhor</h1>
      <p className="muted">Algumas dicas para aproveitar o WordTrip ao máximo e chegar a {COURSE.destination}.</p>
      <div className="card">
        <ul className="intro-list tips">
          {TIPS.map((t) => (
            <li key={t.title}>
              <span aria-hidden="true">{t.icon}</span>
              <span><strong>{t.title}.</strong> {t.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <Link className="button primary" to="/">Pegar a estrada! <MotorhomeIcon /></Link>
    </section>
  )
}
