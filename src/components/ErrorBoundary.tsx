import { Component, type ErrorInfo, type ReactNode } from 'react'
import { errorText, refreshApp } from '../recovery/refreshApp.ts'

// Catches an error while a screen is drawn, so the app never turns into a blank page: it shows
// what broke and three ways back. A new `resetKey` (the route) clears the error, so the other
// screens keep working after one of them breaks.

type Props = { children: ReactNode; resetKey?: string }
type State = { error: unknown; key?: string }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null, key: this.props.resetKey }

  static getDerivedStateFromError(error: unknown): Partial<State> {
    return { error }
  }

  static getDerivedStateFromProps(props: Props, state: State): Partial<State> | null {
    return props.resetKey !== state.key ? { error: null, key: props.resetKey } : null
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    console.error('WordTrip screen error', error, info.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <section className="screen">
        <h1>🛠️ Esta tela travou</h1>
        <div className="card">
          <p>Seu progresso continua salvo neste aparelho. Tente um destes caminhos:</p>
          <button className="button primary" onClick={() => { window.location.hash = '#/'; window.location.reload() }}>🏠 Voltar ao início</button>
          <button className="button" onClick={() => window.location.reload()}>🔄 Recarregar</button>
          <button className="button" onClick={() => void refreshApp()}>🧹 Atualizar o app</button>
          <p className="muted">“Atualizar o app” baixa de novo a versão mais nova. Não apaga cards, km nem o seguro.</p>
          <p className="muted">Se continuar, mande um print desta mensagem em Ajustes → 💡 Sugestões:</p>
          <p><code>{errorText(this.state.error)}</code></p>
        </div>
      </section>
    )
  }
}
