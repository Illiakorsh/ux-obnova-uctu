import { Button } from '../components/Button'
import { Notification } from '../components/Notification'
import { Screen } from '../components/Screen'
import { Tag } from '../components/Tag'
import { activities } from '../data/mockData'

type Props = { reported: boolean; onReport: () => void; onContinue: () => void }

export function ActivityScreen({ reported, onReport, onContinue }: Props) {
  return (
    <Screen
      actions={
        <>
          <Button variant="neutral" onClick={onReport}>
            Nahlásiť podozrivú aktivitu
          </Button>
          <Button onClick={onContinue}>Pokračovať</Button>
        </>
      }
    >
      <Notification tone="success">Ostatné zariadenia boli odhlásené.</Notification>
      {reported && <Notification tone="success">Podozrivú aktivitu sme nahlásili. Ďakujeme.</Notification>}
      <ul className="stack" aria-label="Posledná aktivita">
        {activities.map((activity) => (
          <li className="card" key={activity.title}>
            <p className="muted">
              <strong>{activity.title}</strong>
              {activity.detail && ` – ${activity.detail}`}
            </p>
            {activity.suspicious && <Tag tone="danger">Podozrivé</Tag>}
          </li>
        ))}
      </ul>
    </Screen>
  )
}
