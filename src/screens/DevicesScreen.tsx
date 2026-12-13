import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { Notification } from '../components/Notification'
import { Screen } from '../components/Screen'
import { Tag } from '../components/Tag'
import { devices } from '../data/mockData'

export function DevicesScreen({ onSignOut }: { onSignOut: () => void }) {
  return (
    <Screen actions={<Button onClick={onSignOut}>Odhlásiť všetky ostatné zariadenia</Button>}>
      <Notification tone="success">Heslo bolo zmenené.</Notification>
      <ul className="stack" aria-label="Prihlásené zariadenia">
        {devices.map((device) => (
          <li className="card device" key={device.name}>
            <Icon name={device.type} />
            <div>
              <p className="muted">
                <strong>{device.name}</strong> – {device.detail}
              </p>
              {device.unknown && <Tag tone="warning">Neznáme</Tag>}
            </div>
          </li>
        ))}
      </ul>
    </Screen>
  )
}
