import { useEffect } from 'react'
import { useAnnounce } from './Announcer'
import { Icon } from './Icon'

export function Notification({ tone, id, children }: { tone: 'success' | 'danger'; id?: string; children: string }) {
  const announce = useAnnounce()

  useEffect(() => announce(children, tone === 'danger'), [announce, children, tone])

  return (
    <div className={`notification notification--${tone}`} id={id}>
      <Icon name={tone === 'success' ? 'check' : 'info'} size="small" />
      <p>{children}</p>
    </div>
  )
}
