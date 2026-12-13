import { useCallback, useEffect, useState } from 'react'
import type { Scenario, ScreenId } from './screens'

type Location = { scenario: Scenario | null; screen: ScreenId }

const base = import.meta.env.BASE_URL

export function scenarioPath(scenario: Scenario | null) {
  return scenario ? `${base}${scenario}` : base
}

function readLocation(): Location {
  const segment = window.location.pathname.slice(base.length).replace(/\/$/, '')
  const scenario = segment === 'pp01' || segment === 'pp02' ? segment : null
  const screen = (window.history.state?.screen as ScreenId | undefined) ?? 'intro'
  return { scenario, screen }
}

/** Jednoduchý router nad History API, takže funguje aj tlačidlo Späť v prehliadači. */
export function useRouter() {
  const [location, setLocation] = useState<Location>(readLocation)

  useEffect(() => {
    const sync = () => setLocation(readLocation())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const go = useCallback((screen: ScreenId) => {
    window.history.pushState({ screen }, '')
    setLocation(readLocation())
  }, [])

  const open = useCallback((scenario: Scenario | null) => {
    window.history.pushState({ screen: 'intro' }, '', scenarioPath(scenario))
    setLocation(readLocation())
  }, [])

  const back = useCallback(() => window.history.back(), [])

  return { ...location, go, open, back }
}
