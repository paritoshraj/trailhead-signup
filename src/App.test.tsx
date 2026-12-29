import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import App from './App'
import { screens } from './screens/registry'

describe('App', () => {
  it('renders the screen registered for a path', () => {
    const routes = [
      { figmaNodeId: '1:1', name: 'Sample', path: '/sample', component: () => <h1>Sample</h1> },
    ]
    render(
      <MemoryRouter initialEntries={['/sample']}>
        <App routes={routes} />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'Sample' })).toBeInTheDocument()
  })

  it('shows the not found page for an unknown path', () => {
    render(
      <MemoryRouter initialEntries={['/missing']}>
        <App />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })
})

describe('screen registry', () => {
  it('has no duplicate Figma frames or paths', () => {
    expect(new Set(screens.map((s) => s.figmaNodeId)).size).toBe(screens.length)
    expect(new Set(screens.map((s) => s.path)).size).toBe(screens.length)
  })
})
