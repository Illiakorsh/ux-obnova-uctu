import { useId } from 'react'
import { Button } from '../components/Button'
import { Notification } from '../components/Notification'
import { Screen } from '../components/Screen'
import { TextField } from '../components/TextField'
import { codes, verificationMethods, type MethodId } from '../data/mockData'

type Props = { method: MethodId; onRetry: () => void; onOtherMethod: () => void }

export function CodeErrorScreen({ method, onRetry, onOtherMethod }: Props) {
  const errorId = useId()
  const target = verificationMethods.find((m) => m.id === method)?.detail

  return (
    <Screen
      actions={
        <>
          <Button onClick={onRetry}>Skúsiť znova</Button>
          <Button variant="subtle" onClick={onOtherMethod}>
            Zvoliť iný spôsob overenia
          </Button>
        </>
      }
    >
      <p className="muted">
        {target
          ? `Poslali sme 6-miestny kód na ${target}. Kód platí 10 minút.`
          : 'Zadajte 6-miestny záložný kód, ktorý ste si uložili.'}
      </p>
      <TextField label="Overovací kód" value={codes.expired} readOnly invalid describedBy={errorId} />
      <Notification tone="danger" id={errorId}>
        Kód je neplatný alebo vypršal
      </Notification>
    </Screen>
  )
}
