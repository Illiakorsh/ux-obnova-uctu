import { useId, useRef, useState } from 'react'
import { Button } from '../components/Button'
import { Notification } from '../components/Notification'
import { Screen } from '../components/Screen'
import { Tag } from '../components/Tag'
import { TextField } from '../components/TextField'
import { MIN_PASSWORD_LENGTH } from '../data/mockData'

export function PasswordScreen({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [error, setError] = useState<{ field: 'password' | 'confirmation'; message: string }>()
  const passwordInput = useRef<HTMLInputElement>(null)
  const confirmationInput = useRef<HTMLInputElement>(null)
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const strong = password.length >= MIN_PASSWORD_LENGTH

  const submit = () => {
    if (!strong) {
      setError({ field: 'password', message: `Heslo musí mať aspoň ${MIN_PASSWORD_LENGTH} znakov.` })
      passwordInput.current?.focus()
    } else if (password !== confirmation) {
      setError({ field: 'confirmation', message: 'Heslá sa nezhodujú.' })
      confirmationInput.current?.focus()
    } else {
      onDone()
    }
  }

  const describedBy = (field: 'password' | 'confirmation') =>
    error?.field === field ? `${errorId} ${hintId}` : hintId

  return (
    <Screen onSubmit={submit} actions={<Button type="submit">Zmeniť heslo</Button>}>
      <TextField
        ref={passwordInput}
        label="Nové heslo"
        type="password"
        autoComplete="new-password"
        value={password}
        onChange={(event) => {
          setPassword(event.target.value)
          setError(undefined)
        }}
        invalid={error?.field === 'password'}
        describedBy={describedBy('password')}
      />
      <div aria-live="polite">
        {password && (
          <Tag tone={strong ? 'positive' : 'warning'}>{strong ? 'Silné heslo' : 'Slabé heslo'}</Tag>
        )}
      </div>
      <TextField
        ref={confirmationInput}
        label="Potvrďte heslo"
        type="password"
        autoComplete="new-password"
        value={confirmation}
        onChange={(event) => {
          setConfirmation(event.target.value)
          setError(undefined)
        }}
        invalid={error?.field === 'confirmation'}
        describedBy={describedBy('confirmation')}
      />
      <p className="muted" id={hintId}>
        Aspoň {MIN_PASSWORD_LENGTH} znakov, nepoužívajte staré heslo.
      </p>
      {error && (
        <Notification tone="danger" id={errorId}>
          {error.message}
        </Notification>
      )}
    </Screen>
  )
}
