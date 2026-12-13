import { useState } from 'react'
import { Button } from '../components/Button'
import { Notification } from '../components/Notification'
import { RadioGroup } from '../components/RadioGroup'
import { Screen } from '../components/Screen'
import { verificationMethods, type MethodId } from '../data/mockData'

type Props = {
  method: MethodId
  onMethodChange: (method: MethodId) => void
  onContinue: () => void
}

export function VerifyScreen({ method, onMethodChange, onContinue }: Props) {
  const [supportNotice, setSupportNotice] = useState(false)

  const change = (next: MethodId) => {
    setSupportNotice(false)
    onMethodChange(next)
  }

  return (
    <Screen
      onSubmit={() => (method === 'support' ? setSupportNotice(true) : onContinue())}
      actions={<Button type="submit">Pokračovať</Button>}
    >
      <RadioGroup
        legend="Vyberte spôsob overenia"
        name="method"
        options={verificationMethods}
        value={method}
        onChange={change}
      />
      {supportNotice && (
        <Notification tone="danger">
          Kontaktovanie podpory nie je súčasťou prototypu. Vyberte iný spôsob overenia.
        </Notification>
      )}
    </Screen>
  )
}
