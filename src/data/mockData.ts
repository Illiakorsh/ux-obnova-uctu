/** Lokálne simulované dáta. Prototyp nemá backend. */

export type MethodId = 'email' | 'phone' | 'backup' | 'support'

export const verificationMethods: { id: MethodId; label: string; detail?: string }[] = [
  { id: 'email', label: 'Kód na e-mail', detail: 'j***@gmail.com' },
  { id: 'phone', label: 'Kód na telefón', detail: '+421 *** *** 123' },
  { id: 'backup', label: 'Záložný kód' },
  { id: 'support', label: 'Požiadať podporu' },
]

export const recoverySteps = [
  'Overenie totožnosti',
  'Nové heslo',
  'Odhlásenie zariadení',
  'Kontrola nastavení',
  'Zabezpečenie účtu',
]

export const codes = {
  /** Vypršaný kód predvyplnený v scenári PP02. */
  expired: '482 913',
  /** Nový platný kód v scenári PP02. */
  fresh: '615 204',
}

export const devices = [
  { name: 'iPhone 13', detail: 'Košice – teraz (toto zariadenie)', type: 'phone', unknown: false },
  { name: 'Windows PC', detail: 'Kyjev – pred 2 h', type: 'monitor', unknown: true },
  { name: 'Android', detail: 'Varšava – včera', type: 'phone', unknown: true },
] as const

export const activities = [
  { title: 'Neznáme prihlásenie', detail: 'Kyjev', suspicious: true },
  { title: 'Zmenený záložný e-mail', suspicious: true },
  { title: 'Zmena profilovej fotky', suspicious: false },
]

export const completedSteps = ['Heslo zmenené', 'Zariadenia odhlásené', 'Aktivita skontrolovaná']

export const MIN_PASSWORD_LENGTH = 12
