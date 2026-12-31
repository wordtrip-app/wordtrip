import { useEffect, useState } from 'react'
import { db, DEFAULT_SETTINGS, type Accent, getSettings, POMODORO_GOAL_MINUTES, type EnglishLevel, type Settings, type CharacterChoice, type PetChoice, type Profile } from '../db/db.ts'
import MoreText from '../components/MoreText.tsx'
import HowItWorks from '../components/HowItWorks.tsx'
import About from './About.tsx'
import OpenTripFile from '../components/OpenTripFile.tsx'
import TripCard from '../components/TripCard.tsx'
import { copyTime, useCopies } from '../components/copyTime.ts'
import { inIphoneBrowser } from '../components/deviceChecks.ts'
import { openCopy } from '../db/loadBackup.ts'
import { syncAvailable } from '../sync/drive.ts'
import { findDriveTrip, syncNow } from '../sync/sync.ts'
import { forgetToken } from '../sync/drive.ts'
import type { TripSummary } from '../db/tripSummary.ts'
import { GoalSlider, POMODORO_PITCH, PomodoroFields } from '../components/Pomodoro.tsx'
import { CHARACTERS, PETS, PET_NAMES, defaultPetName, copilotOf, defaultTravelerName, mainPetOf, secondPetOf, travelerOf, type TeamDraft } from '../game/traveler.ts'
import { byLanguage, COURSE, isEnglish, LANGUAGE, ONE_ACCENT, rememberTrip, TRIP, type Trip } from '../language.ts'
import { TRIPS } from '../game/trips.ts'
import Flag from '../components/Flag.tsx'
import { useNewLook } from '../release.ts'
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
  const [team, setTeam] = useState<Omit<TeamDraft, 'name' | 'character' | 'pet' | 'petName'>>({})
  const newLook = useNewLook()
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
  // The two trips of the English course (developer mode): the app reopens on the one chosen.
  const [trip, setTrip] = useState<Trip>(TRIP)
  const pickTrip = (to: Trip) => { setTrip(to); setAccent(to === 'uk' ? 'UK' : null) }
  const copies = useCopies()
  const [newTrip, setNewTrip] = useState(false)
  const [moreCopies, setMoreCopies] = useState(false)
  // "Já tenho uma viagem": where to look for it, instead of the welcome text.
  const [looking, setLooking] = useState(false)
  const [fileFound, setFileFound] = useState(false)
  const [syncMessage, setSyncMessage] = useState<string | null>(null)

  // Already traveling on another device: look in Google Drive, and show the trip before opening it.
  const [inDrive, setInDrive] = useState<TripSummary | 'none' | null>(null)
  const [busy, setBusy] = useState(false)
  async function withDrive(doing: string, work: () => Promise<unknown>) {
    setSyncMessage(doing)
    setBusy(true)
    try {
      await work()
      setSyncMessage(null)
    } catch (e) {
      setSyncMessage(e instanceof Error ? e.message : 'Não deu para buscar a viagem.')
    } finally {
      setBusy(false)
    }
  }
  const lookInDrive = (otherAccount = false) => withDrive('Buscando a sua viagem no Drive…', async () => setInDrive((await findDriveTrip(otherAccount)) ?? 'none'))
  // Once the trip is here, the app leaves this screen by itself.
  const bringFromDrive = () => withDrive('Trazendo a sua viagem…', () => syncNow({ interactive: true, keep: 'drive' }))
  const notThisOne = () => { forgetToken(); setInDrive(null) }
  const [goalMinutes, setGoalMinutes] = useState(DEFAULT_SETTINGS.dailyGoalMinutes)
  // Offered (and on by default) only for goals above half an hour.
  const [pomodoro, setPomodoro] = useState<Settings['pomodoro']>({ ...DEFAULT_SETTINGS.pomodoro, enabled: true })
  const longGoal = goalMinutes > POMODORO_GOAL_MINUTES

  async function finish() {
    const profile: Profile = {
      id: 'me', name: defaultTravelerName(name, travelerOf(newLook ? { ...team, character } : { character })), homeCity: homeCity.trim() || undefined, level, character, pet,
      petName: newLook && pet !== 'none' ? petName.trim() || mainPetOf({ pet, petBreed: team.petBreed })?.name : defaultPetName(petName, pet),
      ...(newLook ? { ...team, copilotName: team.copilotName?.trim() || undefined, pet2Name: team.pet2Name?.trim() || undefined } : {}),
      motorhomeName: motorhomeName.trim() || 'Motorhome', language: LANGUAGE, createdAt: new Date(),
    }
    const settings = await getSettings()
    // Right after the setup, the app opens on the study tips.
    window.location.hash = '#/dicas'
    await db.transaction('rw', db.profile, db.settings, async () => {
      await db.settings.put({ ...settings, ...(trip !== 'us' ? { trip } : {}), accent: accent ?? settings.accent, cardsPerDay, dailyGoalMinutes: goalMinutes, pomodoro: { ...pomodoro, enabled: longGoal && pomodoro.enabled !== false }, beginnerMode: STARTS_AS_BEGINNER.includes(level) })
      await db.profile.put(profile)
    })
    if (trip !== TRIP && rememberTrip(trip)) window.location.reload()
  }

  if (!copies) return null
  // The trip is gone but its copies are still on the device (after "Zerar tudo", for one): offer them first.
  if (copies.length > 0 && !newTrip) {
    return (
      <section className="screen onboarding">
        <p className="eyebrow">WordTrip</p>
        <div className="card trip-start">
          <h1>Achei cópias neste aparelho</h1>
          <p>Quer continuar de onde parou?</p>
          {copies.slice(0, moreCopies ? copies.length : 1).map((c) => (
            <TripCard key={c.id} trip={c.summary} title={copyTime(c.at)}>
              <button className="button primary" onClick={() => void openCopy(c).catch((e) => setSyncMessage(e instanceof Error ? e.message : 'Não deu para abrir esta cópia.'))}>Continuar esta</button>
            </TripCard>
          ))}
          {copies.length > 1 && !moreCopies && <button className="button" onClick={() => setMoreCopies(true)}>Ver mais {copies.length - 1} {copies.length === 2 ? 'cópia' : 'cópias'}</button>}
          <button className="button" onClick={() => setNewTrip(true)}>Começar ou abrir outra viagem</button>
          <p className="muted">As cópias continuam guardadas.</p>
          {syncMessage && <p role="status">{syncMessage}</p>}
        </div>
      </section>
    )
  }
  if (showAbout) return <About onStart={() => { setShowAbout(false); window.scrollTo(0, 0) }} />

  return (
    <section className="screen onboarding">
      <p className="eyebrow">WordTrip · Configuração da viagem</p>
      {step === 0 && !looking && (
        <div className="card trip-start">
          <h1>Bem-vindo a bordo! <MotorhomeIcon /></h1>
          <button className="button primary" onClick={() => setStep(1)}>Começar uma viagem nova</button>
          <button className="button" onClick={() => { setSyncMessage(null); setLooking(true) }}>Já tenho uma viagem</button>
          <p>O WordTrip ensina vocabulário de {COURSE.name} com cards e uma viagem de motorhome. Funciona assim:</p>
          <HowItWorks />
          <p className="muted">Dá para rever tudo isso depois em Ajustes → Abrir o manual.</p>
        </div>
      )}
      {step === 0 && looking && (
        <div className="card trip-start">
          <h1>{fileFound || (inDrive && inDrive !== 'none') ? 'Achei a sua viagem' : inDrive === 'none' ? 'Não achei viagem nesta conta' : 'Onde está a sua viagem?'}</h1>
          {inDrive && inDrive !== 'none' ? (
            <>
              <TripCard trip={inDrive}>
                <button className="button primary" disabled={busy} onClick={() => void bringFromDrive()}>Continuar esta viagem</button>
              </TripCard>
              <button className="button" disabled={busy} onClick={notThisOne}>Não é esta</button>
            </>
          ) : (
            <OpenTripFile onFound={setFileFound}>
              {inDrive === 'none' && <p>Você pode ter usado outra conta do Google.</p>}
              {syncAvailable() && <button className="button primary" disabled={busy} onClick={() => void lookInDrive(inDrive === 'none')}>{inDrive === 'none' ? 'Tentar outra conta' : '☁️ Procurar no meu Google Drive'}</button>}
            </OpenTripFile>
          )}
          {inDrive && inDrive !== 'none' && syncMessage && <p role="status">{syncMessage}</p>}
          {!fileFound && (!inDrive || inDrive === 'none') && (
            <>
              {syncMessage && <p role="status">{syncMessage}</p>}
              <p className="muted">{inIphoneBrowser()
                ? 'Estudava pelo ícone da tela inicial? No iPhone a viagem do ícone não aparece aqui no navegador: abra o WordTrip pelo ícone.'
                : 'Estudava em outro navegador? Abra o WordTrip por lá: cada navegador guarda a sua viagem.'}</p>
              {inDrive === 'none' && <button className="button" onClick={() => { setInDrive(null); setLooking(false); setStep(1) }}>Começar uma viagem nova</button>}
              <button className="button" onClick={() => { setInDrive(null); setLooking(false) }}>‹ Voltar</button>
            </>
          )}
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
          <p className="muted">É a primeira parada da viagem. Depois a rota segue por {byLanguage({ en: trip === 'uk' ? 'Boa Vista, Georgetown' : 'São Paulo, Rio de Janeiro', es: 'Jericoacoara, Olinda', fr: 'Florianópolis, Curitiba', it: 'Santa Teresa, Venda Nova do Imigrante' })} e outras cidades até {isEnglish ? TRIPS[trip].to : COURSE.destination}.</p>
          {newLook && isEnglish && (
            <div className="field">
              Para onde você vai?
              <div className="level-list">
                {(['us', 'uk'] as const).map((r) => (
                  <button key={r} className="choice level-choice" aria-pressed={trip === r} onClick={() => pickTrip(r)}>
                    <strong>{TRIPS[r].icon} {TRIPS[r].name}, até {TRIPS[r].to}</strong>
                    <span className="muted">{TRIPS[r].about}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {newLook && isEnglish && <p className="muted">Dá para trocar depois em Ajustes: as palavras e o progresso são os mesmos.</p>}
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
          <h2>{newLook ? 'Quem vai na viagem?' : 'Quem vai dirigir?'}</h2>
          {newLook ? (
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
          {!newLook && pet !== 'none' && (
            <label className="field">
              Nome do {pet === 'dog' ? 'cachorro' : 'gato'}
              <input value={petName} onChange={(e) => setPetName(e.target.value)} placeholder={PET_NAMES[pet]} />
            </label>
          )}
          {newLook && !team.traveler && <p className="muted">🔒 Escolha quem dirige para continuar.</p>}
          {newLook && <p className="muted">📷 Quer usar uma foto sua ou do seu pet? Depois, toque na sua foto no Início.</p>}
          <div className="row">
            <button className="button" onClick={() => setStep(2)}>Voltar</button>
            <button className="button primary" disabled={newLook && !team.traveler} onClick={() => setStep(4)}>Continuar</button>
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
