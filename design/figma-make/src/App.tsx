import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const stories = [
  { image: 'peaks', location: 'The Dolomites, Italy', title: 'The world is', emphasis: 'still wild.', description: 'A little further from the everyday, a little closer to what matters.', position: 'center 44%' },
  { image: 'lake', location: 'Lago di Braies, Italy', title: 'Find your', emphasis: 'quiet place.', description: 'Trade the noise for still water, fresh air, and a slower kind of morning.', position: 'center 45%' },
  { image: 'trail', location: 'South Tyrol, Italy', title: 'Take the road', emphasis: 'less traveled.', description: 'Some of the best days start without a plan.', position: 'center 43%' },
]

const steps = [
  { label: 'Your details', title: 'Create your account', description: 'Your next adventure starts here.' },
  { label: 'Security', title: 'Set your password', description: 'Choose a password to keep your account secure.' },
  { label: 'Preferences', title: 'Make it yours', description: 'What kinds of places would you like to explore?' },
]

const interests = ['Mountain hikes', 'Lakes & rivers', 'Scenic road trips', 'Quiet getaways']

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    mountain: <><path d="M2 18 9 5l4.5 8 2.5-4L22 18H2Z"/><path d="m6.5 10 2.5 2 2.5-2.5"/></>,
    pin: <><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
    arrow: <path d="M4.5 12h14m-5-5 5 5-5 5"/>,
    back: <path d="M19.5 12h-14m5-5-5 5 5 5"/>,
    play: <path d="m9 5 11 7-11 7Z" fill="currentColor" stroke="none"/>,
    pause: <path d="M9 5v14m6-14v14"/>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></>,
    hidden: <><path d="M3 3l18 18M10 6a11 11 0 0 1 2 0c6.5 0 10 6 10 6a14 14 0 0 1-3 3.4M6.1 7.7A15 15 0 0 0 2 12s3.5 6 10 6a11 11 0 0 0 4.2-.8"/></>,
    check: <path d="m5 12 5 5L19 7"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function ProviderIcon({ name }: { name: 'Google' | 'Apple' }) {
  return name === 'Google' ? (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48">
      <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.1v5h6.6c3.9-3.5 6.1-8.6 6.1-14.8Z"/>
      <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.7l-6.6-5a12.4 12.4 0 0 1-18.5-6.5H5.6v5.1A20 20 0 0 0 24 44Z"/>
      <path fill="#FBBC05" d="M12.4 27.8a12 12 0 0 1 0-7.6v-5.1H5.6a20 20 0 0 0 0 17.8Z"/>
      <path fill="#EA4335" d="M24 11.9c3 0 5.7 1 7.8 3l5.8-5.8C34.1 5.9 29.5 4 24 4A20 20 0 0 0 5.6 15.1l6.8 5.1A12 12 0 0 1 24 11.9Z"/>
    </svg>
  ) : (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.1 12.2c0-2 1.6-3 1.7-3.1-1-1.5-2.7-1.7-3.2-1.8-1.4-.1-2.7.9-3.4.9-.8 0-1.9-.9-3-.8a4.6 4.6 0 0 0-3.9 2.4c-1.7 3 .4 7.5 2 9.3.7.9 1.4 1.6 2.4 1.5 1 0 1.4-.6 2.7-.6 1.2 0 1.6.6 2.7.6 1.1-.1 1.7-.8 2.4-1.7a9.6 9.6 0 0 0 1.5-3 4.1 4.1 0 0 1-1.9-3.7ZM15 5.9a4 4 0 0 0 .9-2.9c-.9 0-2 .6-2.7 1.4-.6.6-1.1 1.7-1 2.7 1 0 2.1-.5 2.8-1.2Z"/></svg>
  )
}

function Brand() {
  return <div className="inline-flex items-center gap-2.5 text-[25px] leading-none font-extrabold tracking-[-0.055em]"><span className="grid size-9 place-items-center rounded-xl bg-[#e3edbc] text-[#253a27]"><Icon name="mountain" size={23}/></span>trailhead<span className="-ml-2 text-[#cbe394]">.</span></div>
}

function StoryPanel() {
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hovered, setHovered] = useState(false)
  const [failed, setFailed] = useState<string[]>([])
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPaused(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    if (paused || hovered) return
    const timer = window.setTimeout(() => setSlide((slide + 1) % stories.length), 8500)
    return () => window.clearTimeout(timer)
  }, [slide, paused, hovered])

  return (
    <section aria-label="Explore the Trailhead stories" aria-roledescription="carousel" className="relative isolate flex min-h-[440px] flex-col justify-between overflow-hidden rounded-[24px] bg-[#2a4238] p-6 text-white sm:min-h-[500px] sm:p-9 lg:min-h-[calc(100svh-48px)] lg:p-10 xl:p-12" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {stories.map((story, index) => !failed.includes(story.image) && <img key={story.image} src={`${import.meta.env.BASE_URL}images/${story.image}.webp`} alt="" onError={() => setFailed((items) => [...items, story.image])} className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-1000 ${index === slide ? 'opacity-100' : 'opacity-0'}`} style={{ objectPosition: story.position }}/>)}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(14,24,20,.56)_0%,transparent_32%,rgba(12,22,16,.06)_44%,rgba(10,20,15,.78)_78%,rgba(10,20,15,.94)_100%)]"/>
      <div className="self-start"><Brand/></div>
      <div className="mt-22">
        <div className="relative grid" aria-live={paused ? 'polite' : 'off'}>
          {stories.map((story, index) => (
            <div key={story.image} aria-hidden={index !== slide} className={`col-start-1 row-start-1 self-end transition-opacity duration-700 ${index === slide ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
              <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#15261dd4] px-3 py-1.5 text-xs font-semibold leading-4 tracking-wide"><Icon name="pin" size={14}/>{story.location}</div>
              <h2 className="font-display text-[clamp(2.9rem,5.3vw,5.3rem)] leading-[.96] tracking-[-.06em]">{story.title}<br/><em className="font-normal text-[#ddeaaf]">{story.emphasis}</em></h2>
              <p className="mt-5 max-w-[350px] text-[15px] leading-relaxed text-[#e1e7df] sm:text-base">{story.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-white/25 pt-3 sm:mt-7">
          <div className="flex items-center gap-0.5" aria-label="Choose a story">
            {stories.map((story, index) => (
              <button key={story.image} type="button" aria-label={`Story ${index + 1}: ${story.location}`} aria-current={index === slide ? 'true' : undefined} onClick={() => setSlide(index)} className="grid h-11 min-w-11 cursor-pointer place-items-center rounded-full"><span className={`h-[3px] rounded-full transition-all ${index === slide ? 'w-8 bg-[#ddeaaf]' : 'w-5 bg-white/55 hover:bg-white'}`}/></button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm tabular-nums text-[#e1e7df]">0{slide + 1} / 0{stories.length}</span>
            <button type="button" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setPaused(!paused)} className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/35 hover:bg-white/15"><Icon name={paused ? 'play' : 'pause'} size={16}/></button>
          </div>
        </div>
      </div>
    </section>
  )
}

const fieldStyle = 'h-[50px] w-full rounded-[10px] border border-[#dce1d7] bg-[#fdfdfa] px-3.5 text-[15px] text-[#243128] placeholder:text-[#626b60] hover:border-[#a0ad9b] focus:border-[#3e5a3f] focus:outline-[#3e5a3f]'
const primaryStyle = 'flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[10px] bg-[#284733] px-4 py-2 text-[15px] font-bold text-white transition-colors hover:bg-[#1c3525]'
const linkStyle = 'inline-flex min-h-11 cursor-pointer items-center font-bold text-[#2d4b35] underline decoration-[#879d87] underline-offset-4 hover:decoration-current'

type Modal = 'Google' | 'Apple' | 'Sign in' | 'Terms' | 'Privacy'

export default function App() {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [selected, setSelected] = useState<string[]>([])
  const [complete, setComplete] = useState(false)
  const [modal, setModal] = useState<Modal | null>(null)
  const [provider, setProvider] = useState<'Google' | 'Apple' | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const focusHeading = useRef(false)

  useEffect(() => {
    if (focusHeading.current) heading.current?.focus()
  }, [step, complete])

  useEffect(() => {
    if (modal && !dialog.current?.open) dialog.current?.showModal()
  }, [modal])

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

  function startProvider(method: 'Google' | 'Apple') {
    dialog.current?.close()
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
              <ol className="mb-7 grid grid-cols-3 gap-3" aria-label="Sign-up progress">
                {steps.map((item, index) => (
                  <li key={item.label} aria-current={step === index ? 'step' : undefined} className={`border-t-[3px] pt-2 text-sm ${step === index ? 'border-[#34573d] font-extrabold text-[#294834]' : index < step ? 'border-[#8da785] font-semibold text-[#48594b]' : 'border-[#dbe3d7] font-semibold text-[#505d52]'}`}>
                    {item.label}<span className="sr-only">{index < step ? ' (completed)' : ''}</span>
                  </li>
                ))}
              </ol>
              <form key={step} onSubmit={advance} className="space-y-[17px]">
                {step === 0 && (
                  <>
                    <label className="block text-sm font-bold">Full name
                      <input name="name" autoComplete="name" required pattern={'.*\\S.*'} maxLength={100} placeholder="e.g. Alex Morgan" value={name} onChange={(event) => setName(event.target.value)} className={`${fieldStyle} mt-[7px] block`}/>
                    </label>
                    <label className="block text-sm font-bold">Email address
                      <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} className={`${fieldStyle} mt-[7px] block`}/>
                    </label>
                  </>
                )}
                {step === 1 && (
                  <div>
                    <label htmlFor="password" className="text-sm font-bold">Password</label>
                    <div className="relative mt-[7px]">
                      <input id="password" name="password" type={visible ? 'text' : 'password'} autoComplete="new-password" required minLength={8} aria-describedby="password-help" placeholder="Enter a password" value={password} onChange={(event) => setPassword(event.target.value)} className={`${fieldStyle} pr-14`}/>
                      <button type="button" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)} className="absolute right-1 top-[3px] grid size-11 cursor-pointer place-items-center rounded-lg text-[#405747] hover:bg-[#edf1e9]"><Icon name={visible ? 'hidden' : 'eye'} size={18}/></button>
                    </div>
                    <p id="password-help" className="mt-2 text-sm text-[#505d52]">Use at least 8 characters.</p>
                  </div>
                )}
                {step === 2 && (
                  <fieldset>
                    <legend className="mb-3 text-sm font-bold">Choose any that interest you <span className="font-normal text-[#505d52]">(optional)</span></legend>
                    {provider && <p className="mb-3 text-sm text-[#505d52]">In this preview, {provider} replaces the email and password steps.</p>}
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {interests.map((interest) => {
                        const active = selected.includes(interest)
                        return <button key={interest} type="button" aria-pressed={active} onClick={() => setSelected(active ? selected.filter((item) => item !== interest) : [...selected, interest])} className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-[10px] border px-3 py-2 text-left text-sm font-bold ${active ? 'border-[#5e7e5e] bg-[#e6eedf]' : 'border-[#dce1d7] bg-[#fdfdfa] hover:border-[#a0ad9b]'}`}>{interest}{active && <Icon name="check" size={15}/>}</button>
                      })}
                    </div>
                  </fieldset>
                )}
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

      <dialog ref={dialog} aria-labelledby="dialog-title" onClose={() => setModal(null)} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }} className="fixed inset-0 m-auto max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-[420px] rounded-[20px] border border-[#dce1d7] bg-[#f8f9f4] p-6 text-[#253128] shadow-xl backdrop:bg-[#15241b]/60 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <h2 id="dialog-title" className="text-2xl font-extrabold tracking-tight">{modal === 'Google' || modal === 'Apple' ? `Continue with ${modal}` : modal === 'Privacy' ? 'Privacy Policy' : modal}</h2>
          <button type="button" aria-label="Close dialog" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-[#e6eedf]"><Icon name="close"/></button>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-[#505d52]">
          {modal === 'Google' || modal === 'Apple' ? `You can preview the ${modal} sign-up path without connecting an account. No information is sent to ${modal}.` : modal === 'Sign in' ? 'This preview shows sign-up only. Existing accounts can’t sign in here.' : modal === 'Privacy' ? 'Form details stay in this tab’s memory. They aren’t sent to a server and are cleared when you refresh or start over.' : 'Trailhead is a sign-up preview. Completing these steps does not create an account or enroll you in a service.'}
        </p>
        {(modal === 'Google' || modal === 'Apple') && <button type="button" onClick={() => startProvider(modal)} className={`${primaryStyle} mt-6`}>Preview with {modal} <Icon name="arrow" size={18}/></button>}
      </dialog>
    </main>
  )
}
