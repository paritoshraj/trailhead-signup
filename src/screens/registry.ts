import type { ComponentType } from 'react'
import { SignupScreen } from './signup/SignupScreen'

export interface Screen {
  /** Where the screen is defined in the Figma Make file. */
  figmaSource: string
  path: string
  component: ComponentType
}

/** One entry per Figma screen. Routes are generated from this list. */
export const screens: Screen[] = [
  { figmaSource: 'src/App.tsx', path: '/', component: SignupScreen },
]
