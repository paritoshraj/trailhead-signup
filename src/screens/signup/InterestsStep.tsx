import { Icon } from '../../components/Icon'
import type { Provider } from '../../components/ProviderIcon'
import { interests } from './content'

interface Props {
  selected: string[]
  provider: Provider | null
  onChange: (selected: string[]) => void
}

export function InterestsStep({ selected, provider, onChange }: Props) {
  return (
  <fieldset>
    <legend className="mb-3 text-sm font-bold">Choose any that interest you <span className="font-normal text-[#505d52]">(optional)</span></legend>
    {provider && <p className="mb-3 text-sm text-[#505d52]">In this preview, {provider} replaces the email and password steps.</p>}
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {interests.map((interest) => {
        const active = selected.includes(interest)
        return <button key={interest} type="button" aria-pressed={active} onClick={() => onChange(active ? selected.filter((item) => item !== interest) : [...selected, interest])} className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-[10px] border px-3 py-2 text-left text-sm font-bold ${active ? 'border-[#5e7e5e] bg-[#e6eedf]' : 'border-[#dce1d7] bg-[#fdfdfa] hover:border-[#a0ad9b]'}`}>{interest}{active && <Icon name="check" size={15}/>}</button>
      })}
    </div>
  </fieldset>
  )
}
