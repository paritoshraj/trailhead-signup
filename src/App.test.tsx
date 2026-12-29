import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import App from './App'
import { screens } from './screens/registry'

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('App', () => {
  it('shows the sign-up screen at the root', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: 'Create your account' })).toBeInTheDocument()
  })

  it('shows the not found page for an unknown path', () => {
    renderAt('/missing')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })

  it('has no duplicate paths', () => {
    expect(new Set(screens.map((s) => s.path)).size).toBe(screens.length)
  })
})
