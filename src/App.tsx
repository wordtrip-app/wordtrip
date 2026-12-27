import { useLiveQuery } from 'dexie-react-hooks'
import { migrateKm } from './game/kmMigration.ts'
import { useEffect } from 'react'
import { useLongText } from './longText.ts'
import { setSecondRate, setVoiceGenders } from './study/speech.ts'
import { Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { db, getSettings } from './db/db.ts'
import ScrollToTop from './components/ScrollToTop.tsx'
import ErrorBoundary from './components/ErrorBoundary.tsx'
import Boss from './screens/Boss.tsx'
import Customs from './screens/Customs.tsx'
import FinalBoss from './screens/FinalBoss.tsx'
import JourneyMap from './screens/Map.tsx'
import IllustratedMap from './screens/IllustratedMap.tsx'
import Characters, { CharactersPick } from './screens/Characters.tsx'
import DevOnly from './components/DevOnly.tsx'
import Manual from './screens/Manual.tsx'
import Tips from './screens/Tips.tsx'
import Install from './screens/Install.tsx'
import About from './screens/About.tsx'
import School from './screens/School.tsx'
import Placement from './screens/Placement.tsx'
import Revisit from './screens/Revisit.tsx'
import Onboarding from './screens/Onboarding.tsx'
import CardView from './screens/CardView.tsx'
import Bodyshop from './screens/Bodyshop.tsx'
import BodyshopEdit from './screens/BodyshopEdit.tsx'
import Favorites from './screens/Favorites.tsx'
import Reviews from './screens/Reviews.tsx'
import Dictionary from './screens/Dictionary.tsx'
import DetourView from './screens/DetourView.tsx'
import TripNew from './screens/TripNew.tsx'
import ExplorerForm from './screens/ExplorerForm.tsx'
import Home from './screens/Home.tsx'
import Ipa from './screens/Ipa.tsx'
import GrammarFree from './screens/GrammarFree.tsx'
import Grammar from './screens/Grammar.tsx'
import Directions from './screens/Directions.tsx'
import Wildcards from './screens/Wildcards.tsx'
import Workshop from './screens/Workshop.tsx'
import Rival from './screens/Rival.tsx'
import Anchors from './screens/Anchors.tsx'
import Hotel from './screens/Hotel.tsx'
import { mayLeave } from './game/examGuard.ts'
import { forgiveHungTests } from './game/attempts.ts'
import Radio from './screens/Radio.tsx'
import RadioNew from './screens/RadioNew.tsx'
import RadioSong from './screens/RadioSong.tsx'
import RadioLyrics from './screens/RadioLyrics.tsx'
import RadioDictation from './screens/RadioDictation.tsx'
import WhoAmI, { ShopDeckRound } from './screens/WhoAmI.tsx'
import Dictation from './screens/Dictation.tsx'
import DictationFree from './screens/DictationFree.tsx'
import Journal from './screens/Journal.tsx'
import Numbers from './screens/Numbers.tsx'
import Dashboard from './screens/Dashboard.tsx'
import Garage from './screens/Garage.tsx'
import AppInvite from './components/AppInvite.tsx'
import FeatureGate from './components/FeatureGate.tsx'
import DeckBuilder from './screens/DeckBuilder.tsx'
import DeckReceived from './screens/DeckReceived.tsx'
import DeckScreen from './screens/DeckScreen.tsx'
import Glovebox from './screens/Glovebox.tsx'
import Settings from './screens/Settings.tsx'
import Study from './screens/Study.tsx'
import Shop from './screens/Shop.tsx'
import Luggage from './screens/Luggage.tsx'
import Caravan from './screens/Caravan.tsx'
import DuelScreen from './screens/Duel.tsx'
import { rememberPendingDuel } from './duel/pending.ts'
import PackScreen from './screens/PackScreen.tsx'
import { applySpareTires } from './shop/store.ts'
import { autoSync } from './sync/sync.ts'
import { resetOldNumbersTrail } from './numbers/store.ts'
import OnlyIn from './components/OnlyIn.tsx'
import { HAS_MAP } from './content/illustratedMap.ts'
import type { LanguageCode } from './content/types.ts'
import { GUESS_GAME } from './language.ts'
import PageCover from './components/PageCover.tsx'
import SimulationBar from './components/SimulationBar.tsx'
import { useDevMode } from './dev.ts'

const tabs = [
  { to: '/', label: 'Início', icon: '🏠' },
  { to: '/mapa', label: 'Mapa', icon: '🗺️' },
  { to: '/diario', label: 'Diário', icon: '📓' },
  { to: '/dicionario', label: 'Dicionário', icon: '📖' },
  { to: '/painel', label: 'Dashboard', icon: '📊' },
  { to: '/ajustes', label: 'Ajustes', icon: '⚙️' },
]

/** The courses that already have the deck builder of the Diário. */
const WITH_DECKS: LanguageCode[] = ['en', 'fr']
/** The courses that already have the Diário and the Painel; Italian is still being built. */
const WITH_PANEL: LanguageCode[] = ['en', 'es', 'fr']
const WITH_SHOP: LanguageCode[] = [...WITH_PANEL, 'it']
/** The courses that already have the trails of the Autoescola. */
const WITH_SCHOOL: LanguageCode[] = [...WITH_PANEL, 'it']
const ONLY_ENGLISH: LanguageCode[] = ['en']

export default function App() {
  const { pathname } = useLocation()
  // Developer mode: the 🗺️ Mapa tab opens the illustrated map, the roteiro is a tab inside it.
  // A trip without its illustrated map yet (French, Italian) shows only the roteiro.
  const illustrated = useDevMode() && HAS_MAP
  useLongText()
  useEffect(() => { void getSettings().then((s) => { setVoiceGenders(s.voices); setSecondRate(s.secondRate) }) }, [])
  // Wrapped in an object so "still loading" (undefined) differs from "no profile yet".
  const loaded = useLiveQuery(async () => ({ profile: await db.profile.get('me') }))
  // A day missed since the last study? A spare tire ("estepe"), if there is one, covers it.
  useEffect(() => { void migrateKm().then(() => resetOldNumbersTrail()).then(() => forgiveHungTests()).then(() => applySpareTires()).then(autoSync) }, [])
  // Google Drive sync, when connected: also when the app goes to the background.
  useEffect(() => {
    const onHide = () => { if (document.visibilityState === 'hidden') void autoSync() }
    document.addEventListener('visibilitychange', onHide)
    return () => document.removeEventListener('visibilitychange', onHide)
  }, [])
  // Ask the browser to keep the progress even when the phone runs low on space.
  useEffect(() => { void navigator.storage?.persist?.().catch(() => false) }, [])
  if (!loaded) return null
  if (!loaded.profile) {
    // A friend's duel link opened before the first trip: keep it for after the onboarding.
    rememberPendingDuel(window.location.hash)
    return (
      <div className="app">
        <main className="content"><Onboarding /></main>
      </div>
    )
  }

  return (
    <div className="app">
      <ScrollToTop />
      <main className="content">
        <SimulationBar />
        {/* A screen that breaks shows a way back; the tab bar below keeps working. */}
        <PageCover />
        <ErrorBoundary resetKey={pathname}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/estudar" element={<Study />} />
            <Route path="/mapa" element={<JourneyMap />} />
            <Route path="/mapa-ilustrado" element={HAS_MAP ? <DevOnly><IllustratedMap /></DevOnly> : <Navigate to="/mapa" replace />} />
            <Route path="/personagens" element={<DevOnly><Characters /></DevOnly>} />
            <Route path="/personagens/escolher" element={<DevOnly><CharactersPick /></DevOnly>} />
            <Route path="/chefao/:phaseId" element={<Boss />} />
            <Route path="/aduana/:cefr" element={<Customs />} />
            <Route path="/chefao-final" element={<FinalBoss />} />
            <Route path="/revisitar/:phaseId" element={<Revisit />} />
            <Route path="/diario" element={<OnlyIn courses={WITH_PANEL} title="📓 Diário"><Journal /></OnlyIn>} />
            <Route path="/diario/completar/:id" element={<OnlyIn courses={WITH_PANEL} title="📓 Diário"><ExplorerForm /></OnlyIn>} />
            <Route path="/diario/baralho/novo" element={<OnlyIn courses={WITH_DECKS} title="📓 Diário"><DeckBuilder /></OnlyIn>} />
            <Route path="/diario/baralho/recebido" element={<OnlyIn courses={WITH_DECKS} title="📓 Diário"><DeckReceived /></OnlyIn>} />
            <Route path="/diario/baralho/:id" element={<OnlyIn courses={WITH_DECKS} title="📓 Diário"><DeckBuilder /></OnlyIn>} />
            <Route path="/porta-luvas" element={<OnlyIn courses={WITH_PANEL} title="🧤 Porta-luvas"><FeatureGate id="glovebox"><Glovebox /></FeatureGate></OnlyIn>} />
            <Route path="/porta-luvas/:id" element={<OnlyIn courses={WITH_PANEL} title="🧤 Porta-luvas"><FeatureGate id="glovebox"><DeckScreen /></FeatureGate></OnlyIn>} />
            <Route path="/diario/passeio/novo" element={<OnlyIn courses={WITH_PANEL} title="📓 Diário"><TripNew /></OnlyIn>} />
            <Route path="/diario/passeio/:id" element={<OnlyIn courses={WITH_PANEL} title="📓 Diário"><TripNew /></OnlyIn>} />
            <Route path="/diario/desvio/novo" element={<Navigate to="/diario/passeio/novo" replace />} />
            <Route path="/diario/desvio/:id" element={<OnlyIn courses={WITH_PANEL} title="📓 Diário"><DetourView /></OnlyIn>} />
            <Route path="/painel" element={<Dashboard />} />
            <Route path="/garagem" element={<Garage />} />
            <Route path="/loja" element={<OnlyIn courses={WITH_SHOP} title="🏪 Lojinha"><FeatureGate id="shop"><Shop /></FeatureGate></OnlyIn>} />
            <Route path="/bagageiro" element={<OnlyIn courses={WITH_SHOP} title="🏪 Lojinha"><FeatureGate id="shop"><Luggage /></FeatureGate></OnlyIn>} />
            <Route path="/caravana" element={<OnlyIn courses={WITH_PANEL} title="🚌 Caravana"><FeatureGate id="caravan" openPart={<AppInvite />}><Caravan /></FeatureGate></OnlyIn>} />
            <Route path="/duelo" element={<OnlyIn courses={WITH_PANEL} title="🚌 Caravana"><DuelScreen /></OnlyIn>} />
            <Route path="/duelo/novo" element={<OnlyIn courses={WITH_PANEL} title="🚌 Caravana"><DuelScreen /></OnlyIn>} />
            <Route path="/loja/:slug" element={<OnlyIn courses={WITH_SHOP} title="🏪 Lojinha"><FeatureGate id="shop"><PackScreen /></FeatureGate></OnlyIn>} />
            <Route path="/dicionario" element={<Dictionary />} />
            <Route path="/dicionario/:word" element={<Dictionary />} />
            <Route path="/numeros" element={<OnlyIn courses={WITH_SCHOOL} title="🔢 Números"><Numbers /></OnlyIn>} />
            <Route path="/ipa" element={<OnlyIn courses={WITH_SCHOOL} title="🏕️ Trilha de IPA"><Ipa /></OnlyIn>} />
            <Route path="/gramatica" element={<OnlyIn courses={WITH_SCHOOL} title="📝 Gramática"><FeatureGate id="grammar"><Grammar /></FeatureGate></OnlyIn>} />
            <Route path="/gramatica/livre" element={<OnlyIn courses={WITH_SCHOOL} title="📝 Gramática"><FeatureGate id="grammar"><GrammarFree /></FeatureGate></OnlyIn>} />
            <Route path="/direcoes" element={<OnlyIn courses={WITH_SCHOOL} title="🧭 Direções"><FeatureGate id="directions"><Directions /></FeatureGate></OnlyIn>} />
            <Route path="/coringas" element={<OnlyIn courses={WITH_SCHOOL} title="🃏 Palavras-coringa"><FeatureGate id="wildcards"><Wildcards /></FeatureGate></OnlyIn>} />
            <Route path="/oficina" element={<OnlyIn courses={WITH_PANEL} title="🔧 Oficina"><FeatureGate id="workshop"><Workshop /></FeatureGate></OnlyIn>} />
            <Route path="/oficina/rival" element={<OnlyIn courses={WITH_PANEL} title="🔧 Oficina"><FeatureGate id="workshop"><Rival /></FeatureGate></OnlyIn>} />
            <Route path="/oficina/ancoras" element={<OnlyIn courses={WITH_PANEL} title="🔧 Oficina"><FeatureGate id="workshop"><Anchors /></FeatureGate></OnlyIn>} />
            <Route path="/ditado" element={<OnlyIn courses={WITH_SCHOOL} title="🎧 Ditado"><Dictation /></OnlyIn>} />
            <Route path="/ditado/livre" element={<OnlyIn courses={WITH_SCHOOL} title="🎧 Ditado"><DictationFree /></OnlyIn>} />
            <Route path="/favoritos" element={<Favorites />} />
            <Route path="/revisoes" element={<FeatureGate id="reviews"><Reviews /></FeatureGate>} />
            <Route path="/card/:id" element={<CardView />} />
            <Route path="/funilaria" element={<Bodyshop />} />
            <Route path="/funilaria/:id" element={<BodyshopEdit />} />
            <Route path="/hotel" element={<FeatureGate id="hotel"><Hotel /></FeatureGate>} />
            <Route path="/who-am-i" element={<OnlyIn courses={WITH_PANEL} title={`🕵️ ${GUESS_GAME}`}><FeatureGate id="whoami"><WhoAmI /></FeatureGate></OnlyIn>} />
            <Route path="/baralho/:id" element={<OnlyIn courses={WITH_PANEL} title={`🕵️ ${GUESS_GAME}`}><ShopDeckRound /></OnlyIn>} />
            <Route path="/radio" element={<OnlyIn courses={WITH_PANEL} title="📻 Rádio"><FeatureGate id="radio"><Radio /></FeatureGate></OnlyIn>} />
            <Route path="/radio/nova" element={<OnlyIn courses={WITH_PANEL} title="📻 Rádio"><FeatureGate id="radio"><RadioNew /></FeatureGate></OnlyIn>} />
            <Route path="/radio/:id" element={<OnlyIn courses={WITH_PANEL} title="📻 Rádio"><FeatureGate id="radio"><RadioSong /></FeatureGate></OnlyIn>} />
          <Route path="/radio/:id/letra" element={<OnlyIn courses={WITH_PANEL} title="📻 Rádio"><FeatureGate id="radio"><RadioLyrics /></FeatureGate></OnlyIn>} />
          <Route path="/radio/:id/ditado" element={<OnlyIn courses={WITH_PANEL} title="📻 Rádio"><FeatureGate id="radio"><RadioDictation /></FeatureGate></OnlyIn>} />
            <Route path="/ajustes" element={<Settings />} />
            <Route path="/manual" element={<Manual />} />
            <Route path="/dicas" element={<Tips />} />
            <Route path="/instalar" element={<Install />} />
            <Route path="/sobre" element={<OnlyIn courses={WITH_PANEL} title="ℹ️ Sobre"><About /></OnlyIn>} />
            <Route path="/autoescola" element={<OnlyIn courses={WITH_SCHOOL} title="🪪 Habilitação"><School /></OnlyIn>} />
            <Route path="/nivelamento" element={<OnlyIn courses={ONLY_ENGLISH} title="📝 Prova de nivelamento"><Placement /></OnlyIn>} />
          </Routes>
        </ErrorBoundary>
      </main>
      <nav className="tabbar" aria-label="Navegação principal">
        {tabs.map((t) => (
          <NavLink key={t.to} to={illustrated && t.to === '/mapa' ? '/mapa-ilustrado' : t.to} end={t.to === '/'}
            className={({ isActive }) => `tab${isActive || (illustrated && t.to === '/mapa' && pathname.startsWith('/mapa')) ? ' active' : ''}`} onClick={(e) => { if (!mayLeave()) e.preventDefault() }}>
            <span aria-hidden="true">{t.icon}</span>
            <span>{t.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
