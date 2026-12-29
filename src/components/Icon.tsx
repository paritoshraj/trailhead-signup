import type { ReactNode } from 'react'

export type IconName =
  | 'mountain'
  | 'pin'
  | 'arrow'
  | 'back'
  | 'play'
  | 'pause'
  | 'eye'
  | 'hidden'
  | 'check'
  | 'close'

const paths: Record<IconName, ReactNode> = {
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

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}
