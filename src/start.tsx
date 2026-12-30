import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.tsx'
import ErrorBoundary from './components/ErrorBoundary.tsx'
import { startUpdates } from './pwa/update.ts'
import { startCustomizations } from './bodyshop/store.ts'
import { followSavedTrip } from './game/tripStore.ts'
import { savePendingAnswer } from './study/pendingAnswer.ts'

startUpdates()
void followSavedTrip().catch(() => undefined)
startCustomizations()
// A card answered when the phone closed the app: its grade is saved now.
void savePendingAnswer().catch(() => undefined)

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
