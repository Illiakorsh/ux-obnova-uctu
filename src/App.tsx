import { useState, type ReactNode } from 'react'

type Screen = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

const titles: Record<Screen, string> = {
  1: 'Obnova účtu',
  2: 'Overenie totožnosti',
  3: 'Zadajte kód',
  4: 'Nové heslo',
  5: 'Aktívne zariadenia',
  6: 'Kontrola nastavení',
  7: 'Účet bol obnovený',
  8: 'Zadajte kód – chyba',
}

const previousScreen: Record<Screen, Screen> = {
  1: 1,
  2: 1,
  3: 2,
  4: 3,
  5: 4,
  6: 5,
  7: 6,
  8: 3,
}

function Icon({ name, size = 'medium' }: { name: 'back' | 'check' | 'shield' | 'device'; size?: 'small' | 'medium' | 'large' }) {
  const paths = {
    back: <path d="M15 18l-6-6 6-6" />,
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
    shield: <path d="M12 3l7 3v5c0 4.6-2.9 8.5-7 10-4.1-1.5-7-5.4-7-10V6l7-3zm-3 9l2 2 4-4" />,
    device: <path d="M7 3h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2zm3 15h4" />,
  }

  return (
    <svg className={`icon icon--${size}`} viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function Heading({ children, level = 1 }: { children: ReactNode; level?: 1 | 2 }) {
  const Component = level === 1 ? 'h1' : 'h2'
  return <Component className={`heading heading--${level}`}>{children}</Component>
}

function Text({ children, tone = 'default', className = '' }: { children: ReactNode; tone?: 'default' | 'muted' | 'link'; className?: string }) {
  return <p className={`text text--${tone} ${className}`}>{children}</p>
}

function Button({
  children,
  variant = 'primary',
  onClick,
  iconOnly = false,
  disabled = false,
}: {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'link' | 'ghost'
  onClick?: () => void
  iconOnly?: boolean
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      className={`button button--${variant}${iconOnly ? ' button--icon' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

function Input({
  label,
  type = 'text',
  value,
  error = false,
}: {
  label: string
  type?: 'text' | 'password'
  value?: string
  error?: boolean
}) {
  const [inputValue, setInputValue] = useState(value ?? '')

  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <input
        className={`input${error ? ' input--error' : ''}`}
        type={type}
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
        aria-invalid={error}
      />
    </label>
  )
}

function Radio({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="radio">
      <input type="radio" checked={checked} onChange={onChange} />
      <span className="radio__mark" />
      <span className="radio__label">{label}</span>
    </label>
  )
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`card ${className}`}>{children}</div>
}

function List({ children, numbered = false }: { children: ReactNode; numbered?: boolean }) {
  const Component = numbered ? 'ol' : 'ul'
  return <Component className={`list${numbered ? ' list--numbered' : ''}`}>{children}</Component>
}

function Notification({ children, type }: { children: ReactNode; type: 'success' | 'error' }) {
  return (
    <div className={`notification notification--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <span className="notification__icon"><Icon name={type === 'success' ? 'check' : 'shield'} size="small" /></span>
      <Text>{children}</Text>
    </div>
  )
}

function Tag({ children, tone = 'warning' }: { children: ReactNode; tone?: 'warning' | 'success' }) {
  return <span className={`tag tag--${tone}`}>{children}</span>
}

function Header({ title, onBack, atStart }: { title: string; onBack: () => void; atStart: boolean }) {
  return (
    <header className="header">
      <Button variant="ghost" iconOnly onClick={onBack} disabled={atStart}>
        <Icon name="back" />
        <span className="sr-only">Späť</span>
      </Button>
      <Heading level={2}>{title}</Heading>
      <div className="header__spacer" />
    </header>
  )
}

function DeviceRow({ children, unknown = false }: { children: ReactNode; unknown?: boolean }) {
  return (
    <Card className="row-card">
      <span className="row-card__icon"><Icon name="device" /></span>
      <Text className="row-card__text">{children}</Text>
      {unknown && <Tag>Neznáme</Tag>}
    </Card>
  )
}

function ActivityRow({ children, suspicious = false }: { children: ReactNode; suspicious?: boolean }) {
  return (
    <Card className="activity-card">
      <Text>{children}</Text>
      {suspicious && <Tag>Podozrivé</Tag>}
    </Card>
  )
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(1)
  const [verification, setVerification] = useState('email')

  const go = (next: Screen) => {
    setScreen(next)
    document.querySelector('.phone__content')?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="prototype">
      <section className="phone" aria-label="Obnova kompromitovaného používateľského účtu">
        <Header title={titles[screen]} onBack={() => go(previousScreen[screen])} atStart={screen === 1} />
        <div className="phone__content">
          {screen === 1 && (
            <div className="screen">
              <div className="intro">
                <span className="intro__icon"><Icon name="shield" size="large" /></span>
                <Heading>Môj účet bol napadnutý</Heading>
                <Text tone="muted">Pomôžeme vám získať účet späť a zabezpečiť ho. Obnova má 5 krokov.</Text>
              </div>
              <Card>
                <List numbered>
                  <li>Overenie totožnosti</li>
                  <li>Nové heslo</li>
                  <li>Odhlásenie zariadení</li>
                  <li>Kontrola nastavení</li>
                  <li>Zabezpečenie účtu</li>
                </List>
              </Card>
              <div className="actions"><Button onClick={() => go(2)}>Začať obnovu</Button></div>
            </div>
          )}

          {screen === 2 && (
            <div className="screen">
              <Text>Vyberte spôsob overenia</Text>
              <Card className="radio-card">
                <Radio label="Kód na e-mail (j***@gmail.com)" checked={verification === 'email'} onChange={() => setVerification('email')} />
                <Radio label="Kód na telefón (+421 *** *** 123)" checked={verification === 'phone'} onChange={() => setVerification('phone')} />
                <Radio label="Záložný kód" checked={verification === 'backup'} onChange={() => setVerification('backup')} />
                <Radio label="Požiadať podporu" checked={verification === 'support'} onChange={() => setVerification('support')} />
              </Card>
              <div className="actions"><Button onClick={() => go(3)}>Pokračovať</Button></div>
            </div>
          )}

          {screen === 3 && (
            <div className="screen">
              <Text tone="muted">Poslali sme 6-miestny kód na j***@gmail.com. Kód platí 10 minút.</Text>
              <div className="form-stack">
                <Input label="Overovací kód" />
                <Button variant="link">Poslať kód znova</Button>
              </div>
              <div className="actions">
                <Button onClick={() => go(4)}>Overiť</Button>
                <Button variant="link" onClick={() => go(8)}>Zadať nesprávny kód (test PP02)</Button>
              </div>
            </div>
          )}

          {screen === 4 && (
            <div className="screen">
              <div className="form-stack">
                <div>
                  <Input label="Nové heslo" type="password" />
                  <div className="strength"><span className="strength__bar" /><Text tone="muted">Silné heslo</Text></div>
                </div>
                <Input label="Potvrďte heslo" type="password" />
                <Text tone="muted">Aspoň 12 znakov, nepoužívajte staré heslo.</Text>
              </div>
              <div className="actions"><Button onClick={() => go(5)}>Zmeniť heslo</Button></div>
            </div>
          )}

          {screen === 5 && (
            <div className="screen">
              <Notification type="success">Heslo bolo zmenené.</Notification>
              <List>
                <li><DeviceRow>iPhone 13 – Košice – teraz (toto zariadenie)</DeviceRow></li>
                <li><DeviceRow unknown>Windows PC – Kyjev – pred 2 h</DeviceRow></li>
                <li><DeviceRow unknown>Android – Varšava – včera</DeviceRow></li>
              </List>
              <div className="actions"><Button onClick={() => go(6)}>Odhlásiť všetky ostatné zariadenia</Button></div>
            </div>
          )}

          {screen === 6 && (
            <div className="screen">
              <Notification type="success">Ostatné zariadenia boli odhlásené.</Notification>
              <List>
                <li><ActivityRow suspicious>Neznáme prihlásenie – Kyjev</ActivityRow></li>
                <li><ActivityRow suspicious>Zmenený záložný e-mail</ActivityRow></li>
                <li><ActivityRow>Zmena profilovej fotky</ActivityRow></li>
              </List>
              <div className="actions">
                <Button variant="secondary">Nahlásiť podozrivú aktivitu</Button>
                <Button onClick={() => go(7)}>Pokračovať</Button>
              </div>
            </div>
          )}

          {screen === 7 && (
            <div className="screen screen--centered">
              <span className="success-icon"><Icon name="check" size="large" /></span>
              <Heading>Váš účet je opäť v bezpečí</Heading>
              <Card className="summary-card">
                <List>
                  <li><Icon name="check" size="small" /><Text>Heslo zmenené</Text></li>
                  <li><Icon name="check" size="small" /><Text>Zariadenia odhlásené</Text></li>
                  <li><Icon name="check" size="small" /><Text>Aktivita skontrolovaná</Text></li>
                </List>
              </Card>
              <div className="actions">
                <Button>Zapnúť dvojfaktorové overenie</Button>
                <Button variant="secondary" onClick={() => go(1)}>Hotovo</Button>
              </div>
            </div>
          )}

          {screen === 8 && (
            <div className="screen">
              <Text tone="muted">Poslali sme 6-miestny kód na j***@gmail.com. Kód platí 10 minút.</Text>
              <div className="form-stack">
                <Input label="Overovací kód" value="482913" error />
                <Notification type="error">Kód je neplatný alebo vypršal. Zostávajú 2 pokusy.</Notification>
              </div>
              <div className="actions">
                <Button onClick={() => go(3)}>Skúsiť znova</Button>
                <Button variant="link" onClick={() => go(2)}>Zvoliť iný spôsob overenia</Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
