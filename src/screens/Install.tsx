import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { appInstalled, isIphone } from '../components/deviceChecks.ts'

// 📲 Instalar o app: step by step for each phone and browser. Installed, the phone keeps the
// progress safer (on iPhone, Safari may erase a website's data after 7 days without a visit, but
// not an installed app's). Opened from the 📢 Quadro de avisos and from Ajustes.

type System = 'iphone-safari' | 'iphone-chrome' | 'android' | 'computer'

function currentSystem(): System {
  const ua = navigator.userAgent
  if (isIphone()) return /CriOS/.test(ua) ? 'iphone-chrome' : 'iphone-safari'
  if (/Android/.test(ua)) return 'android'
  return 'computer'
}

const SYSTEMS: { id: System; title: string; steps: ReactNode[]; note?: ReactNode }[] = [
  {
    id: 'iphone-safari', title: '🍎 iPhone ou iPad, no Safari',
    steps: [
      <>Abra o WordTrip no <strong>Safari</strong>.</>,
      <>Toque em <strong>Compartilhar</strong> <span className="install-key">⬆︎</span> (o quadrado com a seta), na barra de baixo.</>,
      <>Role a lista e toque em <strong>Adicionar à Tela de Início</strong>.</>,
      <>Toque em <strong>Adicionar</strong>, no canto de cima.</>,
    ],
    note: <>Não achou? Em alguns iPhones, toque antes nos três pontinhos <span className="install-key">•••</span> ao lado do endereço.</>,
  },
  {
    id: 'iphone-chrome', title: '🍎 iPhone, no Chrome',
    steps: [
      <>Toque em <strong>Compartilhar</strong> <span className="install-key">⬆︎</span>, ao lado do endereço, no alto da tela.</>,
      <>Toque em <strong>Adicionar à Tela de Início</strong>.</>,
      <>Toque em <strong>Adicionar</strong>.</>,
    ],
    note: <>Se a opção não aparecer, abra o WordTrip no Safari e siga os passos dele.</>,
  },
  {
    id: 'android', title: '🤖 Android, no Chrome',
    steps: [
      <>Abra o WordTrip no <strong>Chrome</strong>.</>,
      <>Toque no menu <span className="install-key">⋮</span>, no canto de cima.</>,
      <>Toque em <strong>Instalar app</strong> ou <strong>Adicionar à tela inicial</strong>.</>,
      <>Confirme em <strong>Instalar</strong>.</>,
    ],
  },
  {
    id: 'computer', title: '💻 Computador',
    steps: [
      <>No <strong>Chrome</strong> ou no <strong>Edge</strong>, procure o ícone de instalar <span className="install-key">⊕</span> no fim da barra de endereço.</>,
      <>Clique em <strong>Instalar</strong>.</>,
    ],
    note: <>Para usar o mesmo progresso no celular e no computador, ligue o Google Drive em Ajustes → 🛡️ Seguro da viagem.</>,
  },
]

export default function Install() {
  const mine = currentSystem()
  const installed = appInstalled()
  return (
    <section className="screen">
      <Link to="/">‹ Início</Link>
      <header className="hero">
        <h1>📲 Instalar o app</h1>
        <p>Instalado, o WordTrip abre direto da tela inicial, funciona sem internet e o celular protege melhor o seu progresso. No iPhone isso é ainda mais importante: o Safari pode apagar os dados de um site que fica 7 dias sem visita, mas não os de um app instalado.</p>
      </header>
      {installed && <p className="tip">✅ Você já está usando o app instalado.</p>}
      {SYSTEMS.map((s) => (
        <details key={s.id} className="card install-system" open={s.id === mine}>
          <summary>{s.title}{s.id === mine && <span className="install-mine">seu aparelho</span>}</summary>
          <ol>{s.steps.map((step, i) => <li key={i}>{step}</li>)}</ol>
          {s.note && <p className="muted">{s.note}</p>}
        </details>
      ))}
      {mine.startsWith('iphone') && !installed && (
        <div className="card">
          <h2>🍎 Já começou a viagem aqui no navegador?</h2>
          <p>No iPhone, o ícone e o navegador guardam viagens <strong>separadas</strong>: o ícone começa vazio. Leve a sua com você:</p>
          <ol>
            <li>Aqui no navegador, abra <Link to="/ajustes">Ajustes</Link> → 🛡️ Seguro da viagem e toque em <strong>Guardar num arquivo</strong>.</li>
            <li>Instale o WordTrip na tela inicial, com os passos acima.</li>
            <li>Abra pelo ícone, toque em <strong>Já tenho uma viagem</strong> e escolha o arquivo.</li>
            <li>Daí em diante, estude só pelo ícone.</li>
          </ol>
        </div>
      )}
      <div className="card">
        <h2>✅ Deu certo?</h2>
        <p>Abra pelo ícone <img className="motorhome-icon" src={`${import.meta.env.BASE_URL}icons/icon-192.png`} alt="" /> do WordTrip na tela inicial.{!mine.startsWith('iphone') && ' No mesmo navegador, o seu progresso continua o mesmo.'}</p>
      </div>
      <div className="card">
        <h2>🗑️ Vai apagar o ícone ou limpar o navegador?</h2>
        <p>Para atualizar o app <strong>não precisa</strong> apagar nada. {mine === 'android' || mine === 'computer' ? 'Limpar os dados do navegador apaga a viagem.' : 'No iPhone, apagar o ícone apaga a viagem que está nele.'} Se precisar mesmo:</p>
        <ol>
          <li>Abra o WordTrip <strong>por onde você estuda</strong> (o ícone, se for ele).</li>
          <li>Em <Link to="/ajustes">Ajustes</Link> → 🛡️ Seguro da viagem, guarde a viagem.</li>
          <li>Confira ali a cidade e o último estudo.</li>
          <li>Só então apague.</li>
        </ol>
      </div>
    </section>
  )
}
