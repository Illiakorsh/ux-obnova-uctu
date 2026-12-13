import { Icon } from './Icon'

export function Success({ title }: { title: string }) {
  return (
    <div className="success">
      <Icon name="check" />
      <h2>{title}</h2>
    </div>
  )
}
