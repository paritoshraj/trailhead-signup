import { fieldStyle } from './styles'

interface Props {
  name: string
  email: string
  onNameChange: (name: string) => void
  onEmailChange: (email: string) => void
}

export function DetailsStep({ name, email, onNameChange, onEmailChange }: Props) {
  return (
  <>
    <label className="block text-sm font-bold">Full name
      <input name="name" autoComplete="name" required pattern={'.*\\S.*'} maxLength={100} placeholder="e.g. Alex Morgan" value={name} onChange={(event) => onNameChange(event.target.value)} className={`${fieldStyle} mt-[7px] block`}/>
    </label>
    <label className="block text-sm font-bold">Email address
      <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" value={email} onChange={(event) => onEmailChange(event.target.value)} className={`${fieldStyle} mt-[7px] block`}/>
    </label>
  </>
  )
}
