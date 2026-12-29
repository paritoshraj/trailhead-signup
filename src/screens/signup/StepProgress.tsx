import { steps } from './content'

export function StepProgress({ step }: { step: number }) {
  return (
    <ol className="mb-7 grid grid-cols-3 gap-3" aria-label="Sign-up progress">
      {steps.map((item, index) => (
        <li key={item.label} aria-current={step === index ? 'step' : undefined} className={`border-t-[3px] pt-2 text-sm ${step === index ? 'border-[#34573d] font-extrabold text-[#294834]' : index < step ? 'border-[#8da785] font-semibold text-[#48594b]' : 'border-[#dbe3d7] font-semibold text-[#505d52]'}`}>
          {item.label}<span className="sr-only">{index < step ? ' (completed)' : ''}</span>
        </li>
      ))}
    </ol>
  )
}
