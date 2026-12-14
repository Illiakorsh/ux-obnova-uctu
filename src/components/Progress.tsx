import { recoverySteps } from '../data/mockData'
import { Icon } from './Icon'

/** Bočný prehľad krokov obnovy. Zobrazuje sa len na širokej obrazovke. */
export function Progress({ current }: { current: number }) {
  return (
    <aside className="progress" aria-label="Priebeh obnovy">
      <ol className="progress__list">
        {recoverySteps.map((step, index) => {
          const done = index < current
          return (
            <li
              key={step}
              className={`progress__step${done ? ' progress__step--done' : ''}`}
              aria-current={index === current ? 'step' : undefined}
            >
              <span className="progress__marker" aria-hidden="true">
                {done ? <Icon name="check" size="small" /> : index + 1}
              </span>
              <span>
                {step}
                {done && <span className="sr-only"> (dokončené)</span>}
              </span>
            </li>
          )
        })}
      </ol>
    </aside>
  )
}
