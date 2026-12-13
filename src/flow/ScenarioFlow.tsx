import { useState } from 'react'
import { codes, type MethodId } from '../data/mockData'
import { ActivityScreen } from '../screens/ActivityScreen'
import { CodeErrorScreen } from '../screens/CodeErrorScreen'
import { CodeScreen } from '../screens/CodeScreen'
import { CodeVerifiedScreen } from '../screens/CodeVerifiedScreen'
import { DevicesScreen } from '../screens/DevicesScreen'
import { DoneScreen } from '../screens/DoneScreen'
import { IntroScreen } from '../screens/IntroScreen'
import { PasswordScreen } from '../screens/PasswordScreen'
import { TwoFactorScreen } from '../screens/TwoFactorScreen'
import { VerifyScreen } from '../screens/VerifyScreen'
import { screenGroup, type Scenario, type ScreenId } from './screens'

type Props = { scenario: Scenario; screen: ScreenId; go: (screen: ScreenId) => void }

/** Prechody medzi obrazovkami podľa Figma Design (v2). */
export function ScenarioFlow({ scenario, screen, go }: Props) {
  const [method, setMethod] = useState<MethodId>('email')
  const restart = () => go('intro')
  const key = screenGroup(screen)

  switch (screen) {
    case 'intro':
      return <IntroScreen key={key} onStart={() => go('verify')} />

    case 'verify':
      return <VerifyScreen key={key} method={method} onMethodChange={setMethod} onContinue={() => go('code')} />

    case 'code':
    case 'codeResent':
      return scenario === 'pp01' ? (
        <CodeScreen
          key={key}
          method={method}
          notice={screen === 'codeResent' ? 'sent' : undefined}
          onVerify={() => go('password')}
          onResend={() => go(screen === 'code' ? 'codeResent' : 'code')}
        />
      ) : (
        // PP02: zadaný je starý kód, overenie preto vždy skončí chybou.
        <CodeScreen
          key={key}
          method={method}
          initialCode={codes.expired}
          onVerify={() => go('codeError')}
          onResend={() => go('codeNew')}
        />
      )

    case 'codeError':
      return (
        <CodeErrorScreen
          key={key}
          method={method}
          onRetry={() => go('codeNew')}
          onOtherMethod={() => go('verify')}
        />
      )

    case 'codeNew':
    case 'codeNewResent':
      return (
        <CodeScreen
          key={key}
          method={method}
          initialCode={codes.fresh}
          expectedCode={codes.fresh}
          notice={screen === 'codeNew' ? 'sent' : 'sentAgain'}
          onVerify={() => go('codeVerified')}
          onResend={() => screen === 'codeNew' && go('codeNewResent')}
        />
      )

    case 'codeVerified':
      return <CodeVerifiedScreen key={key} onContinue={() => go('password')} onRestart={restart} />

    case 'password':
      return <PasswordScreen key={key} onDone={() => go('devices')} />

    case 'devices':
      return <DevicesScreen key={key} onSignOut={() => go('activity')} />

    case 'activity':
    case 'activityReported':
      return (
        <ActivityScreen
          key={key}
          reported={screen === 'activityReported'}
          onReport={() => go(screen === 'activity' ? 'activityReported' : 'activity')}
          onContinue={() => go('done')}
        />
      )

    case 'done':
      return <DoneScreen key={key} onTwoFactor={() => go('twoFactor')} onFinish={restart} />

    case 'twoFactor':
      return <TwoFactorScreen key={key} onFinish={restart} />
  }
}
