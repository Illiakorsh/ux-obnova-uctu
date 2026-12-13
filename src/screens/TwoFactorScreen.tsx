import { Button } from '../components/Button'
import { Screen } from '../components/Screen'
import { Success } from '../components/Success'

export function TwoFactorScreen({ onFinish }: { onFinish: () => void }) {
  return (
    <Screen actions={<Button onClick={onFinish}>Hotovo</Button>}>
      <Success title="Dvojfaktorové overenie je zapnuté" />
      <p className="muted">Pri ďalšom prihlásení vás požiadame o kód z telefónu.</p>
    </Screen>
  )
}
