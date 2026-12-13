import { Button } from '../components/Button'
import { Screen } from '../components/Screen'
import { Success } from '../components/Success'

export function CodeVerifiedScreen({ onContinue, onRestart }: { onContinue: () => void; onRestart: () => void }) {
  return (
    <Screen
      actions={
        <>
          <Button onClick={onContinue}>Pokračovať v obnove</Button>
          <Button variant="subtle" onClick={onRestart}>
            Späť na začiatok
          </Button>
        </>
      }
    >
      <Success title="Kód overený" />
      <p className="muted">Kód bol overený, môžete pokračovať v obnove účtu</p>
    </Screen>
  )
}
