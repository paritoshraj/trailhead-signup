import { Icon } from '../../components/Icon'
import { fieldStyle } from './styles'

interface Props {
  password: string
  visible: boolean
  onPasswordChange: (password: string) => void
  onVisibleChange: (visible: boolean) => void
}

export function PasswordStep({ password, visible, onPasswordChange, onVisibleChange }: Props) {
  return (
  <div>
    <label htmlFor="password" className="text-sm font-bold">Password</label>
    <div className="relative mt-[7px]">
      <input id="password" name="password" type={visible ? 'text' : 'password'} autoComplete="new-password" required minLength={8} aria-describedby="password-help" placeholder="Enter a password" value={password} onChange={(event) => onPasswordChange(event.target.value)} className={`${fieldStyle} pr-14`}/>
      <button type="button" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => onVisibleChange(!visible)} className="absolute right-1 top-[3px] grid size-11 cursor-pointer place-items-center rounded-lg text-[#405747] hover:bg-[#edf1e9]"><Icon name={visible ? 'hidden' : 'eye'} size={18}/></button>
    </div>
    <p id="password-help" className="mt-2 text-sm text-[#505d52]">Use at least 8 characters.</p>
  </div>
  )
}
