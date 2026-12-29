import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { SignupScreen } from './SignupScreen'

const heading = (name: string) => screen.getByRole('heading', { level: 1, name })

describe('SignupScreen', () => {
  const user = userEvent.setup()
  beforeEach(() => {
    render(<SignupScreen />)
  })

  async function fillDetails() {
    await user.type(screen.getByLabelText('Full name'), 'Alex Morgan')
    await user.type(screen.getByLabelText('Email address'), 'alex@example.com')
    await user.click(screen.getByRole('button', { name: 'Continue' }))
  }

  it('goes through all three steps and starts over', async () => {
    await fillDetails()
    expect(heading('Set your password')).toHaveFocus()
    await user.type(screen.getByLabelText('Password'), 'correct horse')
    await user.click(screen.getByRole('button', { name: 'Continue' }))
    expect(heading('Make it yours')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Quiet getaways' }))
    await user.click(screen.getByRole('button', { name: 'Finish setup' }))
    expect(heading('Ready to explore, Alex.')).toBeInTheDocument()
    expect(screen.getByText('Your interests: Quiet getaways.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Back to the start' }))
    expect(heading('Create your account')).toBeInTheDocument()
    expect(screen.getByLabelText('Full name')).toHaveValue('')
  })

  it('does not continue without the required details', async () => {
    await user.click(screen.getByRole('button', { name: 'Continue' }))
    expect(heading('Create your account')).toBeInTheDocument()
  })

  it('shows and hides the password, and goes back', async () => {
    await fillDetails()
    const password = screen.getByLabelText('Password')
    expect(password).toHaveAttribute('type', 'password')
    await user.click(screen.getByRole('button', { name: 'Show password' }))
    expect(password).toHaveAttribute('type', 'text')
    await user.click(screen.getByRole('button', { name: 'Back' }))
    expect(screen.getByLabelText('Full name')).toHaveValue('Alex Morgan')
  })

  it('skips to preferences when previewing a provider', async () => {
    await user.click(screen.getByRole('button', { name: 'Google' }))
    await user.click(screen.getByRole('button', { name: 'Preview with Google' }))
    expect(heading('Make it yours')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Back' }))
    expect(heading('Create your account')).toBeInTheDocument()
  })
})
