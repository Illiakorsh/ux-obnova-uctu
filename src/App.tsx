import { useEffect, useRef } from 'react'
import { AnnouncerProvider } from './components/Announcer'
import { Progress } from './components/Progress'
import { Header } from './components/Screen'
import { ScenarioFlow } from './flow/ScenarioFlow'
import { screenGroup, screenStep, screenTitles } from './flow/screens'
import { useRouter } from './flow/useRouter'
import { ScenarioPicker } from './screens/ScenarioPicker'

export default function App() {
  const { scenario, screen, go, open, back } = useRouter()
  const title = scenario ? screenTitles[screen] : 'Výber scenára'
  const view = scenario ? `${scenario}/${screenGroup(screen)}` : 'picker'
  const previousView = useRef(view)

  // Po zmene obrazovky presunieme fokus na nadpis, aby ho oznámila čítačka.
  useEffect(() => {
    document.title = `${title} – Obnova účtu`
    if (previousView.current === view) return
    previousView.current = view
    window.scrollTo(0, 0)
    document.getElementById('screen-title')?.focus({ preventScroll: true })
  }, [title, view])

  return (
    <AnnouncerProvider>
      <div className={scenario ? 'app app--flow' : 'app'}>
        {scenario && (
          <nav className="toolbar" aria-label="Prototyp">
            <button type="button" className="link-button" onClick={() => open(null)}>
              Výber scenára
            </button>
            <span className="muted">{scenario.toUpperCase()}</span>
          </nav>
        )}
        {scenario && <Progress current={screenStep[screen]} />}
        <main className="frame">
          <Header title={title} onBack={scenario && screen !== 'intro' ? back : undefined} />
          {scenario ? (
            <ScenarioFlow key={scenario} scenario={scenario} screen={screen} go={go} />
          ) : (
            <ScenarioPicker onOpen={open} />
          )}
        </main>
      </div>
    </AnnouncerProvider>
  )
}
