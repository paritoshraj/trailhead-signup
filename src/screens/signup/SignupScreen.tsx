import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Icon } from '../../components/Icon'
import { ProviderIcon, type Provider } from '../../components/ProviderIcon'
import { steps } from './content'
import { DetailsStep } from './DetailsStep'
import { InfoDialog, type Modal } from './InfoDialog'
import { InterestsStep } from './InterestsStep'
import { PasswordStep } from './PasswordStep'
import { StepProgress } from './StepProgress'
import { StoryPanel } from './StoryPanel'
import { linkStyle, primaryStyle } from './styles'

export function SignupScreen() {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [selected, setSelected] = useState<string[]>([])
  const [complete, setComplete] = useState(false)
  const [modal, setModal] = useState<Modal | null>(null)
  const [provider, setProvider] = useState<Provider | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const focusHeading = useRef(false)

  useEffect(() => {
    if (focusHeading.current) heading.current?.focus()
  }, [step, complete])

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    focusHeading.current = true
    if (step < steps.length - 1) setStep(step + 1)
    else {
      setPassword('')
      setComplete(true)
    }
  }

  function reset() {
    focusHeading.current = true
    setName('')
    setEmail('')
    setPassword('')
    setVisible(false)
    setProvider(null)
    setSelected([])
    setStep(0)
    setComplete(false)
  }

  function startProvider(method: Provider) {
    setProvider(method)
    setName('')
    setEmail('')
    setPassword('')
    focusHeading.current = true
    setStep(2)
  }

  return (
    <main className="mx-auto grid min-h-svh max-w-[1920px] gap-4 bg-[#f8f9f4] p-3 text-[#253128] sm:p-6 lg:grid-cols-[1fr_1fr] lg:gap-0">
      <StoryPanel/>
      <section aria-label="Account setup" className="relative flex min-w-0 flex-col px-4 sm:px-8 lg:px-10 xl:px-13">
        <header className="flex min-h-[60px] flex-wrap items-center justify-end gap-x-3 pt-1 text-sm text-[#505d52]">
          <span>Already a member?</span>
          <button type="button" onClick={() => setModal('Sign in')} className="min-h-11 cursor-pointer rounded-full border border-[#d6ded2] px-4 font-bold text-[#2d4b35] hover:bg-[#e9eee4]">Sign in</button>
        </header>

        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center py-8 lg:py-9">
          {complete ? (
            <div>
              <span className="mb-5 grid size-13 place-items-center rounded-2xl bg-[#e6eed8] text-[#31523a]"><Icon name="check" size={26}/></span>
              <h1 ref={heading} tabIndex={-1} className="text-[clamp(2rem,3.1vw,2.6rem)] leading-[1.12] font-extrabold tracking-[-.055em]">Ready to explore{name.trim() ? `, ${name.trim().split(/\s+/)[0]}` : ''}.</h1>
              <p className="mt-3 text-base leading-relaxed text-[#505d52]">You’ve finished the sign-up preview. No account was created, and your details weren’t saved.</p>
              {selected.length > 0 && <p className="mt-4 text-sm text-[#505d52]">Your interests: {selected.join(', ')}.</p>}
              <button type="button" className={`${primaryStyle} mt-7`} onClick={reset}>Back to the start <Icon name="arrow" size={18}/></button>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#e9efdf] px-3 py-1.5 text-xs font-extrabold tracking-[.12em] text-[#364e37] uppercase"><span className="size-1.5 rounded-full bg-[#53764c]"/> Step {step + 1} of {steps.length}</div>
                <h1 ref={heading} tabIndex={-1} className="text-[clamp(2rem,3.2vw,2.65rem)] leading-[1.12] font-extrabold tracking-[-.055em]">{steps[step].title}</h1>
                <p className="mt-2.5 text-base text-[#505d52]">{steps[step].description}</p>
              </div>
              <StepProgress step={step}/>
              <form key={step} onSubmit={advance} className="space-y-[17px]">
                {step === 0 && <DetailsStep name={name} email={email} onNameChange={setName} onEmailChange={setEmail}/>}
                {step === 1 && <PasswordStep password={password} visible={visible} onPasswordChange={setPassword} onVisibleChange={setVisible}/>}
                {step === 2 && <InterestsStep selected={selected} provider={provider} onChange={setSelected}/>}
                <button type="submit" className={`${primaryStyle} mt-1`}>{step === 2 ? 'Finish setup' : 'Continue'} <Icon name="arrow" size={18}/></button>
              </form>
              {step === 0 ? (
                <>
                  <div className="my-5 flex items-center gap-3 text-sm text-[#505d52]"><span className="h-px flex-1 bg-[#dce1d7]"/>or continue with<span className="h-px flex-1 bg-[#dce1d7]"/></div>
                  <div className="grid grid-cols-2 gap-3">
                    {(['Google', 'Apple'] as const).map((method) => <button key={method} type="button" onClick={() => setModal(method)} className="flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-[10px] border border-[#dce1d7] bg-[#fdfdfa] px-2 text-sm font-bold hover:border-[#a0ad9b] hover:bg-[#eef2e9]"><ProviderIcon name={method}/>{method}</button>)}
                  </div>
                </>
              ) : (
                <button type="button" className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 self-start rounded-md pr-3 text-sm font-bold text-[#2d4b35] hover:underline" onClick={() => {
                  focusHeading.current = true
                  if (provider) {
                    setProvider(null)
                    setStep(0)
                  } else setStep(step - 1)
                }}><Icon name="back" size={18}/> Back</button>
              )}
            </>
          )}
        </div>

        <footer className="flex min-h-[54px] flex-wrap items-center justify-center gap-x-1 text-center text-sm leading-normal text-[#505d52]">
          <span>By continuing, you agree to our</span>
          <button type="button" className={linkStyle} onClick={() => setModal('Terms')}>Terms</button>
          <span>and</span>
          <button type="button" className={linkStyle} onClick={() => setModal('Privacy')}>Privacy Policy</button><span className="-ml-1">.</span>
        </footer>
      </section>

      <InfoDialog modal={modal} onClose={() => setModal(null)} onPreviewProvider={startProvider}/>
    </main>
  )
}
