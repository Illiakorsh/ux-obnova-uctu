import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { Screen } from '../components/Screen'
import { Success } from '../components/Success'
import { completedSteps } from '../data/mockData'

export function DoneScreen({ onTwoFactor, onFinish }: { onTwoFactor: () => void; onFinish: () => void }) {
  return (
    <Screen
      actions={
        <>
          <Button variant="neutral" onClick={onTwoFactor}>
            Zapnúť dvojfaktorové overenie
          </Button>
          <Button onClick={onFinish}>Hotovo</Button>
        </>
      }
    >
      <Success title="Váš účet je opäť v bezpečí" />
      <ul className="card checklist">
        {completedSteps.map((step) => (
          <li key={step}>
            <Icon name="check" />
            <span className="strong">{step}</span>
          </li>
        ))}
      </ul>
    </Screen>
  )
}
