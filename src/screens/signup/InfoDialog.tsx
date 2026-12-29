import { useEffect, useRef } from 'react'
import { Icon } from '../../components/Icon'
import type { Provider } from '../../components/ProviderIcon'
import { primaryStyle } from './styles'

export type Modal = Provider | 'Sign in' | 'Terms' | 'Privacy'

interface Props {
  modal: Modal | null
  onClose: () => void
  onPreviewProvider: (provider: Provider) => void
}

export function InfoDialog({ modal, onClose, onPreviewProvider }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (modal && !dialog.current?.open) dialog.current?.showModal()
  }, [modal])

  function preview(provider: Provider) {
    dialog.current?.close()
    onPreviewProvider(provider)
  }

  return (
    <dialog ref={dialog} aria-labelledby="dialog-title" onClose={onClose} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }} className="fixed inset-0 m-auto max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-[420px] rounded-[20px] border border-[#dce1d7] bg-[#f8f9f4] p-6 text-[#253128] shadow-xl backdrop:bg-[#15241b]/60 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <h2 id="dialog-title" className="text-2xl font-extrabold tracking-tight">{modal === 'Google' || modal === 'Apple' ? `Continue with ${modal}` : modal === 'Privacy' ? 'Privacy Policy' : modal}</h2>
        <button type="button" aria-label="Close dialog" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-[#e6eedf]"><Icon name="close"/></button>
      </div>
      <p className="mt-3 text-[15px] leading-relaxed text-[#505d52]">
        {modal === 'Google' || modal === 'Apple' ? `You can preview the ${modal} sign-up path without connecting an account. No information is sent to ${modal}.` : modal === 'Sign in' ? 'This preview shows sign-up only. Existing accounts can’t sign in here.' : modal === 'Privacy' ? 'Form details stay in this tab’s memory. They aren’t sent to a server and are cleared when you refresh or start over.' : 'Trailhead is a sign-up preview. Completing these steps does not create an account or enroll you in a service.'}
      </p>
      {(modal === 'Google' || modal === 'Apple') && <button type="button" onClick={() => preview(modal)} className={`${primaryStyle} mt-6`}>Preview with {modal} <Icon name="arrow" size={18}/></button>}
    </dialog>
  )
}
