import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import ErrorBoundary from './components/ErrorBoundary.tsx'
import { applyTheme, getTheme } from './theme.ts'
import { startUpdates } from './pwa/update.ts'
import { startCustomizations } from './bodyshop/store.ts'

applyTheme(getTheme())
startUpdates()
startCustomizations()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* HashRouter keeps deep links working on GitHub Pages and offline. */}
    <HashRouter>
      {/* Last line of defense: an error outside the screens (e.g. the database not opening). */}
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </HashRouter>
  </StrictMode>,
)
