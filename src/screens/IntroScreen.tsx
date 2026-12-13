import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { Screen } from '../components/Screen'
import { recoverySteps } from '../data/mockData'

export function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <Screen actions={<Button onClick={onStart}>Začať obnovu</Button>}>
      <Icon name="shield" size="large" />
      <h2>Môj účet bol napadnutý</h2>
      <p className="muted">Pomôžeme vám získať účet späť a zabezpečiť ho. Obnova má 5 krokov.</p>
      <ol className="card steps">
        {recoverySteps.map((step) => (
          <li key={step}>
            <span className="strong">{step}</span>
          </li>
        ))}
      </ol>
    </Screen>
  )
}
