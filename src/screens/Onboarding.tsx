import { useEffect, useState } from 'react'
import { db, DEFAULT_SETTINGS, type Accent, getSettings, POMODORO_GOAL_MINUTES, type EnglishLevel, type Settings, type CharacterChoice, type PetChoice, type Profile } from '../db/db.ts'
import MoreText from '../components/MoreText.tsx'
import HowItWorks from '../components/HowItWorks.tsx'
import About from './About.tsx'
import { loadBackupText } from '../db/loadBackup.ts'
import { syncAvailable } from '../sync/drive.ts'
import { syncNow, syncResultText } from '../sync/sync.ts'
import { GoalSlider, POMODORO_PITCH, PomodoroFields } from '../components/Pomodoro.tsx'
import { CHARACTERS, PETS, PET_NAMES, defaultPetName, copilotOf, defaultTravelerName, mainPetOf, secondPetOf, STARTER_PET, travelerOf, type TeamDraft } from '../game/traveler.ts'
import { byLanguage, COURSE, LANGUAGE, ONE_ACCENT } from '../language.ts'
import Flag from '../components/Flag.tsx'
import { useDevMode } from '../dev.ts'
import { TeamPicker } from './Characters.tsx'
import { LEVELS, STARTS_AS_BEGINNER } from '../school/levels.ts'
import { dailySplit } from '../study/session.ts'
import HomeCityWarning from '../components/HomeCityWarning.tsx'
import { routeDestination } from '../game/homeCity.ts'
import MotorhomeIcon from '../components/MotorhomeIcon.tsx'

// First launch: who is traveling. Everything can be changed later in Ajustes.

const ACCENTS = (['US', 'UK'] as const).map((value) => ({ value, ...COURSE.accents[value] }))

export default function Onboarding() {
  // The ℹ️ Sobre page opens the setup; "Começar a viagem" goes on to the welcome step.
  const [showAbout, setShowAbout] = useState(true)
  const [step, setStep] = useState(0)
  // Every step opens at its top.
  useEffect(() => { window.scrollTo(0, 0) }, [step])
  const [name, setName] = useState('')
  const [homeCity, setHomeCity] = useState('')
  const [level, setLevel] = useState<EnglishLevel>('zero')
  const [character, setCharacter] = useState<CharacterChoice>('male')
  // The illustrated travel team (developer mode), picked like in 🎮 Escolher and saved at the end; the
  // driver's emoji character goes along for the rest of the app. Nobody drives until the learner picks.
  const [team, setTeam] = useState<Omit<TeamDraft, 'name' | 'character' | 'pet' | 'petName'>>({ petBreed: STARTER_PET[LANGUAGE] })
  const dev = useDevMode()
  const [pet, setPet] = useState<PetChoice>('dog')
  const [petName, setPetName] = useState('')
  // Who sits in each seat, for the name fields.
  const copilot = copilotOf({ ...team, character })
  const pet1 = mainPetOf({ ...team, pet })
  const pet2 = secondPetOf({ ...team, pet })
  const [motorhomeName, setMotorhomeName] = useState('')
  const [cardsPerDay, setCardsPerDay] = useState(15)
  // No default: the learner picks the accent they want to hear first.
  const [accent, setAccent] = useState<Accent | null>(ONE_ACCENT ? 'US' : null)
  const [syncMessage, setSyncMessage] = useState<string | null>(null)

  // Already traveling on another device: bring the trip from Google Drive (the app then opens it).
  async function bringFromDrive() {
    setSyncMessage('Buscando a sua viagem no Drive…')
    try {
      const result = await syncNow({ interactive: true })
      setSyncMessage(result === 'up-to-date' ? 'Não achei uma viagem salva no seu Drive. Configure uma nova abaixo.' : syncResultText(result))
    } catch (e) {
      setSyncMessage(e instanceof Error ? e.message : 'Não deu para buscar a viagem.')
    }
  }
  // Already has a backup file ("seguro"): load it and skip the setup (the app then opens the trip).
  async function loadBackup(file: File | undefined) {
    if (!file) return
    setSyncMessage('Carregando o seguro…')
    try {
      await loadBackupText(await file.text())
      if (!(await db.profile.get('me'))) setSyncMessage('Esse arquivo não tem uma viagem. Configure uma nova abaixo.')
    } catch (e) {
      setSyncMessage(e instanceof Error ? e.message : 'Não deu para carregar o arquivo.')
    }
  }
  const [goalMinutes, setGoalMinutes] = useState(DEFAULT_SETTINGS.dailyGoalMinutes)
  // Offered (and on by default) only for goals above half an hour.
  const [pomodoro, setPomodoro] = useState<Settings['pomodoro']>({ ...DEFAULT_SETTINGS.pomodoro, enabled: true })
  const longGoal = goalMinutes > POMODORO_GOAL_MINUTES

  async function finish() {
    const profile: Profile = {
      id: 'me', name: defaultTravelerName(name, travelerOf(dev ? { ...team, character } : { character })), homeCity: homeCity.trim() || undefined, level, character, pet,
      petName: dev && pet !== 'none' ? petName.trim() || mainPetOf({ pet, petBreed: team.petBreed })?.name : defaultPetName(petName, pet),
      ...(dev ? { ...team, copilotName: team.copilotName?.trim() || undefined, pet2Name: team.pet2Name?.trim() || undefined } : {}),
      motorhomeName: motorhomeName.trim() || 'Motorhome', language: LANGUAGE, createdAt: new Date(),
    }
    const settings = await getSettings()
    // Right after the setup, the app opens on the study tips.
    window.location.hash = '#/dicas'
    await db.transaction('rw', db.profile, db.settings, async () => {
      await db.settings.put({ ...settings, accent: accent ?? settings.accent, cardsPerDay, dailyGoalMinutes: goalMinutes, pomodoro: { ...pomodoro, enabled: longGoal && pomodoro.enabled !== false }, beginnerMode: STARTS_AS_BEGINNER.includes(level) })
      await db.profile.put(profile)
    })
  }

  if (showAbout) return <About onStart={() => { setShowAbout(false); window.scrollTo(0, 0) }} />

  return (
    <section className="screen onboarding">
      <p className="eyebrow">WordTrip · Configuração da viagem</p>
      {step === 0 && (
        <div className="card">
          <h1>Bem-vindo a bordo! <MotorhomeIcon /></h1>
          <p>O WordTrip ensina vocabulário de {COURSE.name} com cards e uma viagem de motorhome. Funciona assim:</p>
          <HowItWorks />
          <p className="muted">Dá para rever tudo isso depois em Ajustes → Abrir o manual.</p>
          <button className="button primary" onClick={() => setStep(1)}>Vamos lá!</button>
          {syncAvailable() && (
            <button className="button" onClick={() => void bringFromDrive()}>☁️ Já viajo em outro aparelho: trazer do Google Drive</button>
          )}
          <label className="button">
            🛡️ Tenho um seguro salvo: carregar o arquivo
            <input type="file" accept="application/json,.json" hidden onChange={(e) => void loadBackup(e.target.files?.[0])} />
          </label>
          {syncMessage && <p role="status">{syncMessage}</p>}
        </div>
      )}
      {step === 1 && (
        <div className="card">
          <h2>Quem é você?</h2>
          <label className="field">
            Como você se chama?
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Opcional" />
          </label>
          <label className="field">
            De qual cidade você parte?
            <input value={homeCity} onChange={(e) => setHomeCity(e.target.value)} placeholder="Ex.: Santo André" />
          </label>
          <HomeCityWarning name={homeCity} />
          <p className="muted">É a primeira parada da viagem. Depois a rota segue por {byLanguage({ en: 'São Paulo, Rio de Janeiro', es: 'Jericoacoara, Olinda', fr: 'Florianópolis, Curitiba', it: 'Santa Teresa, Venda Nova do Imigrante' })} e outras cidades até {COURSE.destination}.</p>
          <button className="button primary" disabled={!!routeDestination(homeCity)} onClick={() => setStep(2)}>Continuar</button>
        </div>
      )}
      {step === 2 && (
        <div className="card">
          <h2>Qual é o seu nível de {COURSE.name} hoje?</h2>
          <p className="muted">Assim a viagem começa no ponto certo para você. Dá para mudar o modo iniciante depois nos Ajustes.</p>
          <div className="level-list">
            {LEVELS.map((l) => (
              <button key={l.value} className="choice level-choice" aria-pressed={level === l.value} onClick={() => setLevel(l.value)}>
                <strong>{l.icon} {l.label}</strong>
                <span className="muted">{l.text}</span>
              </button>
            ))}
          </div>
          <p className="level-plan">{LEVELS.find((l) => l.value === level)?.plan}</p>
          {!ONE_ACCENT && (<>
          <h2>Qual sotaque você quer ouvir primeiro?</h2>
          <p className="muted">É o sotaque do áudio e o primeiro IPA (Alfabeto Fonético Internacional) mostrado. O outro continua disponível em cada card, e dá para trocar depois nos Ajustes.</p>
          <div className="level-list">
            {ACCENTS.map((a) => (
              <button key={a.value} className="choice level-choice" aria-pressed={accent === a.value} onClick={() => setAccent(a.value)}>
                <strong><Flag country={a.flag} /> {a.label}</strong>
                <span className="muted">{a.about}</span>
              </button>
            ))}
          </div>
          </>)}
          <div className="row">
            <button className="button" onClick={() => setStep(1)}>Voltar</button>
            <button className="button primary" disabled={!accent} onClick={() => setStep(3)}>Continuar</button>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="card">
          <h2>{dev ? 'Quem vai na viagem?' : 'Quem vai dirigir?'}</h2>
          {dev ? (
            <>
              <MoreText>Escolha quem dirige (é a sua foto no app), o copiloto e até dois pets. O motorista é obrigatório; o resto é opcional.</MoreText>
              <TeamPicker team={{ ...team, name, character, pet, petName }} noDriver={!team.traveler} onChange={(patch) => {
                const { name: _name, character: c, pet: p, petName: pn, ...rest } = patch
                setTeam((t) => ({ ...t, ...rest }))
                if (c) setCharacter(c)
                if (p) setPet(p)
                if ('petName' in patch) setPetName(pn ?? '')
              }} />
              {copilot && (
                <label className="field">
                  Nome do copiloto
                  <input value={team.copilotName ?? ''} onChange={(e) => setTeam((t) => ({ ...t, copilotName: e.target.value }))} placeholder={`${copilot.name} (opcional)`} />
                </label>
              )}
              {pet1 && (
                <label className="field">
                  Nome do Pet 1
                  <input value={petName} onChange={(e) => setPetName(e.target.value)} placeholder={`${pet1.name} (opcional)`} />
                </label>
              )}
              {pet2 && (
                <label className="field">
                  Nome do Pet 2
                  <input value={team.pet2Name ?? ''} onChange={(e) => setTeam((t) => ({ ...t, pet2Name: e.target.value }))} placeholder={`${pet2.name} (opcional)`} />
                </label>
              )}
              <p className="muted">👥 Quer conhecer a história de cada personagem? Depois, em ⚙️ Ajustes → Viajante e motorhome → 👥 Conhecer. Lá também dá para trocar a equipe.</p>
            </>
          ) : (<>
            <div className="choice-grid">
              {CHARACTERS.map((c) => (
                <button key={c.value} className="choice big-choice" aria-pressed={character === c.value} onClick={() => setCharacter(c.value)}>
                  <span className="big-emoji">{c.icon}</span>{c.label}
                </button>
              ))}
            </div>
            <h2>Vai levar um pet?</h2>
            <div className="choice-grid three">
              {PETS.map((p) => (
                <button key={p.value} className="choice big-choice" aria-pressed={pet === p.value} onClick={() => setPet(p.value)}>
                  <span className="big-emoji">{p.icon}</span>{p.label}
                </button>
              ))}
            </div>
          </>)}
          {!dev && pet !== 'none' && (
            <label className="field">
              Nome do {pet === 'dog' ? 'cachorro' : 'gato'}
              <input value={petName} onChange={(e) => setPetName(e.target.value)} placeholder={PET_NAMES[pet]} />
            </label>
          )}
          {dev && !team.traveler && <p className="muted">🔒 Escolha quem dirige para continuar.</p>}
          {dev && <p className="muted">📷 Quer usar uma foto sua ou do seu pet? Depois, toque na sua foto no Início.</p>}
          <div className="row">
            <button className="button" onClick={() => setStep(2)}>Voltar</button>
            <button className="button primary" disabled={dev && !team.traveler} onClick={() => setStep(4)}>Continuar</button>
          </div>
        </div>
      )}
      {step === 4 && (
        <div className="card">
          <h2>Dê um nome ao seu motorhome</h2>
          <p className="muted">Ele é a sua casa na estrada e aparece no mapa.</p>
          <label className="field">
            Nome do motorhome
            <input autoFocus value={motorhomeName} onChange={(e) => setMotorhomeName(e.target.value)} placeholder="Ex.: Pé na Estrada" />
          </label>
          <h2>Quantos cards por dia?</h2>
          <input type="range" min={10} max={100} step={5} value={cardsPerDay} onChange={(e) => setCardsPerDay(Number(e.target.value))} className="slider" aria-label="Cards por dia" />
          <p className="muted"><strong>{cardsPerDay}</strong> por dia: {dailySplit(cardsPerDay).reviews} revisões + {dailySplit(cardsPerDay).fresh} palavras novas. O padrão é 15; dá para mudar depois nos Ajustes.</p>
          <h2>Quanto tempo por dia você pretende estudar?</h2>
          <GoalSlider minutes={goalMinutes} onChange={setGoalMinutes} />
          {longGoal && (
            <div className="tip">
              <p><strong>🅿️ Paradas para descanso (pomodoro)</strong></p>
              <p>{POMODORO_PITCH}</p>
              <PomodoroFields config={pomodoro} onChange={setPomodoro} />
            </div>
          )}
          <div className="row">
            <button className="button" onClick={() => setStep(3)}>Voltar</button>
            <button className="button primary" onClick={() => void finish()}>Pegar a estrada! <MotorhomeIcon /></button>
          </div>
        </div>
      )}
    </section>
  )
}
