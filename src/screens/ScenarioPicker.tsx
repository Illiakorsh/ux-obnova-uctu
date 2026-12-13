import type { MouseEvent } from 'react'
import { Screen } from '../components/Screen'
import type { Scenario } from '../flow/screens'
import { scenarioPath } from '../flow/useRouter'

const scenarios: { id: Scenario; title: string; description: string }[] = [
  { id: 'pp01', title: 'PP01 – Obnova účtu', description: 'Hlavný scenár: od overenia po zabezpečenie účtu.' },
  { id: 'pp02', title: 'PP02 – Neplatný kód', description: 'Problémový scenár: vypršaný kód a zotavenie z chyby.' },
]

export function ScenarioPicker({ onOpen }: { onOpen: (scenario: Scenario) => void }) {
  const open = (scenario: Scenario) => (event: MouseEvent) => {
    // Otvorenie v novej karte nechávame na prehliadač.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    onOpen(scenario)
  }

  return (
    <Screen actions={null}>
      <p className="muted">Vyberte testovací scenár. Všetky údaje sú vymyslené a nikam sa neodosielajú.</p>
      <ul className="stack">
        {scenarios.map((s) => (
          <li key={s.id}>
            <a className="card card--link" href={scenarioPath(s.id)} onClick={open(s.id)}>
              <span className="strong">{s.title}</span>
              <span className="muted">{s.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </Screen>
  )
}
