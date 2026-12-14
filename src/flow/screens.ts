/** Obrazovky prototypu. Komentár = označenie frameu vo Figma Design (v2). */
export type ScreenId =
  | 'intro' // PP01-1, PP02-1
  | 'verify' // PP01-2, PP02-2
  | 'code' // PP01-3, PP02-3
  | 'codeResent' // PP01-3b
  | 'codeError' // PP02-4
  | 'codeNew' // PP02-5
  | 'codeNewResent' // PP02-5 po opätovnom odoslaní
  | 'codeVerified' // PP02-6
  | 'password' // PP01-4
  | 'devices' // PP01-5
  | 'activity' // PP01-6
  | 'activityReported' // PP01-6b
  | 'done' // PP01-7
  | 'twoFactor' // PP01-8

export type Scenario = 'pp01' | 'pp02'

export const screenTitles: Record<ScreenId, string> = {
  intro: 'Obnova účtu',
  verify: 'Overenie totožnosti',
  code: 'Zadajte kód',
  codeResent: 'Zadajte kód',
  codeError: 'Zadajte kód – chyba',
  codeNew: 'Zadajte nový kód',
  codeNewResent: 'Zadajte nový kód',
  codeVerified: 'Kód overený',
  password: 'Nové heslo',
  devices: 'Aktívne zariadenia',
  activity: 'Kontrola nastavení',
  activityReported: 'Kontrola nastavení',
  done: 'Účet bol obnovený',
  twoFactor: 'Zabezpečenie účtu',
}

/** Varianty jednej obrazovky sa neprekresľujú odznova, takže fokus ostane na tlačidle. */
export function screenGroup(screen: ScreenId): string {
  if (screen === 'codeResent') return 'code'
  if (screen === 'codeNewResent') return 'codeNew'
  if (screen === 'activityReported') return 'activity'
  return screen
}

/** Poradie kroku v recoverySteps (od 0). -1 = ešte sa nezačalo, 5 = všetko hotové. */
export const screenStep: Record<ScreenId, number> = {
  intro: -1,
  verify: 0,
  code: 0,
  codeResent: 0,
  codeError: 0,
  codeNew: 0,
  codeNewResent: 0,
  codeVerified: 1,
  password: 1,
  devices: 2,
  activity: 3,
  activityReported: 3,
  done: 4,
  twoFactor: 5,
}
