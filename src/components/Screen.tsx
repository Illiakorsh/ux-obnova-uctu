import type { FormEvent, ReactNode } from 'react'
import { Icon } from './Icon'

/** Hlavička (SDS Header) so šípkou späť a nadpisom obrazovky. */
export function Header({ title, onBack }: { title: string; onBack?: () => void }) {
  return (
    <header className="header">
      {onBack && (
        <button type="button" className="icon-button" onClick={onBack} aria-label="Späť">
          <Icon name="back" />
        </button>
      )}
      <h1 id="screen-title" tabIndex={-1}>
        {title}
      </h1>
    </header>
  )
}

type ScreenProps = {
  children: ReactNode
  actions: ReactNode
  /** Ak je zadané, obrazovka je formulár a Enter potvrdí hlavnú akciu. */
  onSubmit?: () => void
}

/** Rozloženie obrazovky: obsah hore, akcie prichytené dole. */
export function Screen({ children, actions, onSubmit }: ScreenProps) {
  const body = (
    <>
      <div className="screen__content">{children}</div>
      <div className="screen__actions">{actions}</div>
    </>
  )

  if (!onSubmit) return <div className="screen">{body}</div>

  const submit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form className="screen" onSubmit={submit} noValidate>
      {body}
    </form>
  )
}
