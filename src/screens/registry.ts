import type { ComponentType } from 'react'

export interface Screen {
  /** Node id of the Figma frame this screen implements, e.g. "12:34". */
  figmaNodeId: string
  name: string
  path: string
  component: ComponentType
}

/** One entry per Figma screen. Routes are generated from this list. */
export const screens: Screen[] = []
