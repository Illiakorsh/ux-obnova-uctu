import { useId, useRef, useState } from 'react'
import { Button } from '../components/Button'
import { Notification } from '../components/Notification'
import { Screen } from '../components/Screen'
import { TextField } from '../components/TextField'
import { verificationMethods, type MethodId } from '../data/mockData'

type Props = {
  method: MethodId
  initialCode?: string
  /** Potvrdenie o odoslaní nového kódu. */
  notice?: 'sent' | 'sentAgain'
  /** Ak je zadaný, prejde len tento kód. */
  expectedCode?: string
  onVerify: () => void
  onResend: () => void
}

const digits = (value: string) => value.replace(/\s/g, '')

export function CodeScreen({ method, initialCode = '', notice, expectedCode, onVerify, onResend }: Props) {
  const [code, setCode] = useState(initialCode)
  const [error, setError] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const errorId = useId()

  const target = verificationMethods.find((m) => m.id === method)?.detail
  const isBackup = method === 'backup'

  const verify = () => {
    let message = ''
    if (!/^\d{6}$/.test(digits(code))) message = 'Zadajte 6-miestny číselný kód.'
    else if (expectedCode && digits(code) !== digits(expectedCode)) message = 'Kód je neplatný alebo vypršal'

    setError(message)
    if (message) input.current?.focus()
    else onVerify()
  }

  return (
    <Screen onSubmit={verify} actions={<Button type="submit">Overiť</Button>}>
      {notice && !isBackup && (
        <Notification tone="success">
          {`Nový kód sme poslali ${notice === 'sentAgain' ? 'znova ' : ''}na ${target}.`}
        </Notification>
      )}
      <p className="muted">
        {isBackup
          ? 'Zadajte 6-miestny záložný kód, ktorý ste si uložili.'
          : `Poslali sme 6-miestny kód na ${target}. Kód platí 10 minút.`}
      </p>
      <TextField
        ref={input}
        label="Overovací kód"
        name="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={7}
        value={code}
        onChange={(event) => {
          setCode(event.target.value)
          setError('')
        }}
        invalid={Boolean(error)}
        describedBy={error ? errorId : undefined}
      />
      {error && (
        <Notification tone="danger" id={errorId}>
          {error}
        </Notification>
      )}
      {!isBackup && (
        <Button variant="subtle" onClick={onResend}>
          Poslať kód znova
        </Button>
      )}
    </Screen>
  )
}
