import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Login from '../pages/Login'
import { mockAuthMethods } from './setup'

function setup() {
  const user = userEvent.setup()
  const utils = render(<Login />)
  return { user, ...utils }
}

describe('Login Page — Rendering & UI', () => {
  it('renders login form by default with correct title', () => {
    setup()
    expect(screen.getByRole('heading', { name: 'Welcome Back' })).toBeInTheDocument()
  })

  it('shows both Login and Sign Up tabs', () => {
    setup()
    expect(screen.getByRole('button', { name: /^Login$/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^Sign Up$/ })).toBeInTheDocument()
  })

  it('renders email and password input fields', () => {
    setup()
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument()
  })

  it('shows Forgot Password link on login mode', () => {
    setup()
    expect(screen.getByText('Forgot password?')).toBeInTheDocument()
  })

  it('does NOT show confirm password field on login mode', () => {
    setup()
    expect(screen.queryByText('Confirm Password')).not.toBeInTheDocument()
  })

  it('shows confirm password field after switching to Sign Up', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    expect(screen.getByText('Confirm Password')).toBeInTheDocument()
  })

  it('toggles password visibility when eye icon is clicked', async () => {
    const { user } = setup()
    const passwordInput = screen.getByPlaceholderText('••••••••')
    expect(passwordInput).toHaveAttribute('type', 'password')
    const toggleBtn = screen.getAllByRole('button')[2]
    await user.click(toggleBtn)
    expect(passwordInput).toHaveAttribute('type', 'text')
  })

  it('renders AI Agency logo and branding', () => {
    setup()
    expect(screen.getByText('AI Agency')).toBeInTheDocument()
    expect(screen.getByText('Admin Dashboard')).toBeInTheDocument()
  })
})

describe('Login Page — Tab Switching Edge Cases', () => {
  it('switches to Sign Up heading and back to Login heading', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    expect(screen.getByRole('heading', { name: 'Create Account' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /^Login$/ }))
    expect(screen.getByRole('heading', { name: 'Welcome Back' })).toBeInTheDocument()
  })

  it('clears input fields when switching tabs', async () => {
    const { user } = setup()
    const passwordField = screen.getByPlaceholderText('••••••••')
    await user.type(passwordField, 'secret123')
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    const passwordFields = screen.getAllByPlaceholderText('••••••••')
    expect(passwordFields[0]).toHaveValue('')
  })
})

describe('Login Page — Login Flow', () => {
  it('calls signInWithPassword on valid form submission', async () => {
    mockAuthMethods.signInWithPassword.mockResolvedValue({
      data: { user: { id: '1', email: 'test@test.com' } },
      error: null,
    })
    const { user } = setup()
    await user.type(screen.getByPlaceholderText('you@example.com'), 'test@test.com')
    await user.type(screen.getByPlaceholderText('••••••••'), 'password123')
    await user.click(screen.getByRole('button', { name: /Sign In/ }))
    await waitFor(() => {
      expect(mockAuthMethods.signInWithPassword).toHaveBeenCalledWith({
        email: 'test@test.com',
        password: 'password123',
      })
    })
  })

  it('redirects to / on successful login', async () => {
    mockAuthMethods.signInWithPassword.mockResolvedValue({
      data: { user: { id: '1', email: 'test@test.com' } },
      error: null,
    })
    const { user } = setup()
    await user.type(screen.getByPlaceholderText('you@example.com'), 'test@test.com')
    await user.type(screen.getByPlaceholderText('••••••••'), 'password123')
    await user.click(screen.getByRole('button', { name: /Sign In/ }))
    await waitFor(() => {
      expect(window.location.href).toBe('/')
    })
  })

  it('shows error message on invalid credentials', async () => {
    mockAuthMethods.signInWithPassword.mockResolvedValue({
      data: { user: null },
      error: { message: 'Invalid login credentials' },
    })
    const { user } = setup()
    await user.type(screen.getByPlaceholderText('you@example.com'), 'wrong@test.com')
    await user.type(screen.getByPlaceholderText('••••••••'), 'wrongpass')
    await user.click(screen.getByRole('button', { name: /Sign In/ }))
    await waitFor(() => {
      expect(screen.getByText('Invalid login credentials')).toBeInTheDocument()
    })
  })

  it('does NOT redirect on failed login', async () => {
    mockAuthMethods.signInWithPassword.mockResolvedValue({
      data: { user: null },
      error: { message: 'Invalid login credentials' },
    })
    const { user } = setup()
    await user.type(screen.getByPlaceholderText('you@example.com'), 'test@test.com')
    await user.type(screen.getByPlaceholderText('••••••••'), 'wrong')
    await user.click(screen.getByRole('button', { name: /Sign In/ }))
    await waitFor(() => {
      expect(window.location.href).not.toBe('/')
    })
  })

  it('shows loading spinner while submitting login', async () => {
    mockAuthMethods.signInWithPassword.mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve({ data: { user: null }, error: { message: 'err' } }), 200))
    )
    const { user } = setup()
    await user.type(screen.getByPlaceholderText('you@example.com'), 'test@test.com')
    await user.type(screen.getByPlaceholderText('••••••••'), 'password123')
    await user.click(screen.getByRole('button', { name: /Sign In/ }))
    expect(document.querySelector('.animate-spin')).toBeInTheDocument()
  })

  it('disables submit button while loading', async () => {
    mockAuthMethods.signInWithPassword.mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve({ data: { user: null }, error: { message: 'err' } }), 200))
    )
    const { user } = setup()
    await user.type(screen.getByPlaceholderText('you@example.com'), 'test@test.com')
    await user.type(screen.getByPlaceholderText('••••••••'), 'password123')
    const btn = screen.getByRole('button', { name: /Sign In/ })
    await user.click(btn)
    expect(btn).toBeDisabled()
  })
})

describe('Login Page — Login Validation Edge Cases', () => {
  it('shows error when both fields are empty on login', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /Sign In/ }))
    await waitFor(() => {
      expect(screen.getByText('Please fill in all fields')).toBeInTheDocument()
    })
  })

  it('shows error when only email is filled on login', async () => {
    const { user } = setup()
    await user.type(screen.getByPlaceholderText('you@example.com'), 'test@test.com')
    await user.click(screen.getByRole('button', { name: /Sign In/ }))
    await waitFor(() => {
      expect(screen.getByText('Please fill in all fields')).toBeInTheDocument()
    })
  })

  it('shows error when only password is filled on login', async () => {
    const { user } = setup()
    await user.type(screen.getByPlaceholderText('••••••••'), 'password123')
    await user.click(screen.getByRole('button', { name: /Sign In/ }))
    await waitFor(() => {
      expect(screen.getByText('Please fill in all fields')).toBeInTheDocument()
    })
  })

  it('does not call signInWithPassword when fields are empty', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /Sign In/ }))
    await waitFor(() => {
      expect(mockAuthMethods.signInWithPassword).not.toHaveBeenCalled()
    })
  })
})

describe('Login Page — Sign Up Flow', () => {
  it('changes title to Create Account heading on Sign Up tab', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    expect(screen.getByRole('heading', { name: 'Create Account' })).toBeInTheDocument()
  })

  it('calls signUp on valid form submission', async () => {
    mockAuthMethods.signUp.mockResolvedValue({
      data: { user: { id: '1' }, session: null },
      error: null,
    })
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    await user.type(screen.getByPlaceholderText('you@example.com'), 'new@test.com')
    const passwordFields = screen.getAllByPlaceholderText('••••••••')
    await user.type(passwordFields[0], 'password123')
    await user.type(passwordFields[1], 'password123')
    await user.click(screen.getByRole('button', { name: /Create Account/ }))
    await waitFor(() => {
      expect(mockAuthMethods.signUp).toHaveBeenCalledWith({
        email: 'new@test.com',
        password: 'password123',
      })
    })
  })

  it('shows success and switches to login mode after sign up', async () => {
    mockAuthMethods.signUp.mockResolvedValue({
      data: { user: { id: '1' }, session: null },
      error: null,
    })
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    await user.type(screen.getByPlaceholderText('you@example.com'), 'new@test.com')
    const passwordFields = screen.getAllByPlaceholderText('••••••••')
    await user.type(passwordFields[0], 'password123')
    await user.type(passwordFields[1], 'password123')
    await user.click(screen.getByRole('button', { name: /Create Account/ }))
    await waitFor(() => {
      expect(screen.getByText('Account created! Check your email for confirmation.')).toBeInTheDocument()
    })
    expect(screen.getByRole('heading', { name: 'Welcome Back' })).toBeInTheDocument()
  })
})

describe('Login Page — Sign Up Validation Edge Cases', () => {
  it('shows error when passwords do not match', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    await user.type(screen.getByPlaceholderText('you@example.com'), 'test@test.com')
    const passwordFields = screen.getAllByPlaceholderText('••••••••')
    await user.type(passwordFields[0], 'password123')
    await user.type(passwordFields[1], 'different')
    await user.click(screen.getByRole('button', { name: /Create Account/ }))
    await waitFor(() => {
      expect(screen.getByText('Passwords do not match')).toBeInTheDocument()
    })
  })

  it('shows error when password is too short', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    await user.type(screen.getByPlaceholderText('you@example.com'), 'test@test.com')
    const passwordFields = screen.getAllByPlaceholderText('••••••••')
    await user.type(passwordFields[0], '12345')
    await user.type(passwordFields[1], '12345')
    await user.click(screen.getByRole('button', { name: /Create Account/ }))
    await waitFor(() => {
      expect(screen.getByText('Password must be at least 6 characters')).toBeInTheDocument()
    })
  })

  it('shows error when email already exists', async () => {
    mockAuthMethods.signUp.mockResolvedValue({
      data: { user: { identities: [] } },
      error: null,
    })
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    await user.type(screen.getByPlaceholderText('you@example.com'), 'existing@test.com')
    const passwordFields = screen.getAllByPlaceholderText('••••••••')
    await user.type(passwordFields[0], 'password123')
    await user.type(passwordFields[1], 'password123')
    await user.click(screen.getByRole('button', { name: /Create Account/ }))
    await waitFor(() => {
      expect(screen.getByText('An account with this email already exists')).toBeInTheDocument()
    })
  })

  it('shows error from Supabase on signup failure', async () => {
    mockAuthMethods.signUp.mockResolvedValue({
      data: { user: null },
      error: { message: 'Rate limit exceeded. Try again later.' },
    })
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    await user.type(screen.getByPlaceholderText('you@example.com'), 'test@test.com')
    const passwordFields = screen.getAllByPlaceholderText('••••••••')
    await user.type(passwordFields[0], 'password123')
    await user.type(passwordFields[1], 'password123')
    await user.click(screen.getByRole('button', { name: /Create Account/ }))
    await waitFor(() => {
      expect(screen.getByText('Rate limit exceeded. Try again later.')).toBeInTheDocument()
    })
  })

  it('shows error when Sign Up fields are empty', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    await user.click(screen.getByRole('button', { name: /Create Account/ }))
    await waitFor(() => {
      expect(screen.getByText('Please fill in all fields')).toBeInTheDocument()
    })
  })
})

describe('Login Page — Forgot Password Flow', () => {
  it('switches to forgot password view', async () => {
    const { user } = setup()
    await user.click(screen.getByText('Forgot password?'))
    expect(screen.getByText('Reset Password')).toBeInTheDocument()
    expect(screen.getByText("Enter your email and we'll send you a reset link.")).toBeInTheDocument()
  })

  it('calls resetPasswordForEmail with correct redirectTo', async () => {
    mockAuthMethods.resetPasswordForEmail.mockResolvedValue({ error: null })
    const { user } = setup()
    await user.click(screen.getByText('Forgot password?'))
    await user.type(screen.getByPlaceholderText('you@example.com'), 'reset@test.com')
    await user.click(screen.getByRole('button', { name: /Send Reset Link/ }))
    await waitFor(() => {
      expect(mockAuthMethods.resetPasswordForEmail).toHaveBeenCalledWith('reset@test.com', {
        redirectTo: 'http://localhost:5174/login',
      })
    })
  })

  it('shows success message after sending reset link', async () => {
    mockAuthMethods.resetPasswordForEmail.mockResolvedValue({ error: null })
    const { user } = setup()
    await user.click(screen.getByText('Forgot password?'))
    await user.type(screen.getByPlaceholderText('you@example.com'), 'reset@test.com')
    await user.click(screen.getByRole('button', { name: /Send Reset Link/ }))
    await waitFor(() => {
      expect(screen.getByText('Password reset link sent! Check your email.')).toBeInTheDocument()
    })
  })

  it('shows error when forgot password email is empty', async () => {
    const { user } = setup()
    await user.click(screen.getByText('Forgot password?'))
    await user.click(screen.getByRole('button', { name: /Send Reset Link/ }))
    await waitFor(() => {
      expect(screen.getByText('Please enter your email')).toBeInTheDocument()
    })
  })

  it('shows Supabase error on forgot password failure', async () => {
    mockAuthMethods.resetPasswordForEmail.mockResolvedValue({
      error: { message: 'Email rate limit exceeded' },
    })
    const { user } = setup()
    await user.click(screen.getByText('Forgot password?'))
    await user.type(screen.getByPlaceholderText('you@example.com'), 'reset@test.com')
    await user.click(screen.getByRole('button', { name: /Send Reset Link/ }))
    await waitFor(() => {
      expect(screen.getByText('Email rate limit exceeded')).toBeInTheDocument()
    })
  })

  it('returns to login via Back to Login button', async () => {
    const { user } = setup()
    await user.click(screen.getByText('Forgot password?'))
    await user.click(screen.getByText('Back to Login'))
    expect(screen.getByRole('heading', { name: 'Welcome Back' })).toBeInTheDocument()
  })
})

describe('Login Page — Password Recovery / Update Password Flow', () => {
  it('shows update password form when PASSWORD_RECOVERY event fires', async () => {
    setup()
    const recoveryCallback = mockAuthMethods.onAuthStateChange.mock.calls[0][0]
    await act(async () => { recoveryCallback('PASSWORD_RECOVERY') })
    await waitFor(() => {
      expect(screen.getByText('Set New Password')).toBeInTheDocument()
    })
  })

  it('shows key icon and helper text in recovery mode', async () => {
    setup()
    const recoveryCallback = mockAuthMethods.onAuthStateChange.mock.calls[0][0]
    await act(async () => { recoveryCallback('PASSWORD_RECOVERY') })
    await waitFor(() => {
      expect(screen.getByText('Choose a new password for your account.')).toBeInTheDocument()
    })
  })

  it('shows New Password and Confirm New Password labels in recovery mode', async () => {
    setup()
    const recoveryCallback = mockAuthMethods.onAuthStateChange.mock.calls[0][0]
    await act(async () => { recoveryCallback('PASSWORD_RECOVERY') })
    await waitFor(() => {
      expect(screen.getByText('New Password')).toBeInTheDocument()
      expect(screen.getByText('Confirm New Password')).toBeInTheDocument()
    })
  })

  it('hides tabs in recovery mode', async () => {
    setup()
    const recoveryCallback = mockAuthMethods.onAuthStateChange.mock.calls[0][0]
    await act(async () => { recoveryCallback('PASSWORD_RECOVERY') })
    await waitFor(() => {
      expect(screen.queryByRole('button', { name: /^Login$/ })).not.toBeInTheDocument()
      expect(screen.queryByRole('button', { name: /^Sign Up$/ })).not.toBeInTheDocument()
    })
  })
})

describe('Login Page — Update Password Validation Edge Cases', () => {
  async function enterRecoveryMode() {
    setup()
    const recoveryCallback = mockAuthMethods.onAuthStateChange.mock.calls[0][0]
    await act(async () => { recoveryCallback('PASSWORD_RECOVERY') })
    await waitFor(() => expect(screen.getByText('Set New Password')).toBeInTheDocument())
    const user = userEvent.setup()
    return { user }
  }

  it('shows error on empty password in recovery mode', async () => {
    const { user } = await enterRecoveryMode()
    await user.click(screen.getByRole('button', { name: /Update Password/ }))
    await waitFor(() => {
      expect(screen.getByText('Please enter a new password')).toBeInTheDocument()
    })
  })

  it('shows error on password mismatch in recovery mode', async () => {
    const { user } = await enterRecoveryMode()
    const fields = screen.getAllByPlaceholderText('••••••••')
    await user.type(fields[0], 'password123')
    await user.type(fields[1], 'different')
    await user.click(screen.getByRole('button', { name: /Update Password/ }))
    await waitFor(() => {
      expect(screen.getByText('Passwords do not match')).toBeInTheDocument()
    })
  })

  it('shows error on short password in recovery mode', async () => {
    const { user } = await enterRecoveryMode()
    const fields = screen.getAllByPlaceholderText('••••••••')
    await user.type(fields[0], '12345')
    await user.type(fields[1], '12345')
    await user.click(screen.getByRole('button', { name: /Update Password/ }))
    await waitFor(() => {
      expect(screen.getByText('Password must be at least 6 characters')).toBeInTheDocument()
    })
  })
})

describe('Login Page — Footer Links', () => {
  it('shows Sign up link in login footer', () => {
    setup()
    expect(screen.getByText('Sign up')).toBeInTheDocument()
  })

  it('shows Sign in link in signup footer', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    expect(screen.getByText('Sign in')).toBeInTheDocument()
  })

  it('switches to signup when clicking Sign up link', async () => {
    const { user } = setup()
    await user.click(screen.getByText('Sign up'))
    expect(screen.getByRole('heading', { name: 'Create Account' })).toBeInTheDocument()
  })

  it('switches to login when clicking Sign in link', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    await user.click(screen.getByText('Sign in'))
    expect(screen.getByRole('heading', { name: 'Welcome Back' })).toBeInTheDocument()
  })
})

describe('Login Page — PASSWORD_RECOVERY Event Handling', () => {
  it('subscribes to onAuthStateChange on mount', () => {
    setup()
    expect(mockAuthMethods.onAuthStateChange).toHaveBeenCalledTimes(1)
  })

  it('unsubscribes from onAuthStateChange on unmount', () => {
    const unsubscribe = vi.fn()
    mockAuthMethods.onAuthStateChange.mockReturnValue({
      data: { subscription: { unsubscribe } },
    })
    const { unmount } = render(<Login />)
    unmount()
    expect(unsubscribe).toHaveBeenCalledTimes(1)
  })

  it('does NOT switch to recovery mode for SIGNED_IN event', async () => {
    setup()
    const recoveryCallback = mockAuthMethods.onAuthStateChange.mock.calls[0][0]
    await act(async () => { recoveryCallback('SIGNED_IN') })
    expect(screen.queryByText('Set New Password')).not.toBeInTheDocument()
  })

  it('does NOT switch to recovery mode for TOKEN_REFRESHED event', async () => {
    setup()
    const recoveryCallback = mockAuthMethods.onAuthStateChange.mock.calls[0][0]
    await act(async () => { recoveryCallback('TOKEN_REFRESHED') })
    expect(screen.queryByText('Set New Password')).not.toBeInTheDocument()
  })

  it('does NOT switch to recovery mode for SIGNED_OUT event', async () => {
    setup()
    const recoveryCallback = mockAuthMethods.onAuthStateChange.mock.calls[0][0]
    await act(async () => { recoveryCallback('SIGNED_OUT') })
    expect(screen.queryByText('Set New Password')).not.toBeInTheDocument()
  })
})

describe('Login Page — Submit Button States', () => {
  it('shows "Sign In" text on login submit button', () => {
    setup()
    expect(screen.getByRole('button', { name: /Sign In/ })).toBeInTheDocument()
  })

  it('shows "Create Account" text on signup submit button', async () => {
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    expect(screen.getByRole('button', { name: /Create Account/ })).toBeInTheDocument()
  })

  it('shows "Send Reset Link" text on forgot password submit button', async () => {
    const { user } = setup()
    await user.click(screen.getByText('Forgot password?'))
    expect(screen.getByRole('button', { name: /Send Reset Link/ })).toBeInTheDocument()
  })

  it('shows "Update Password" text on recovery submit button', async () => {
    setup()
    const recoveryCallback = mockAuthMethods.onAuthStateChange.mock.calls[0][0]
    await act(async () => { recoveryCallback('PASSWORD_RECOVERY') })
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Update Password/ })).toBeInTheDocument()
    })
  })
})

describe('Login Page — Error Display Edge Cases', () => {
  it('shows error message styled with red classes', async () => {
    mockAuthMethods.signInWithPassword.mockResolvedValue({
      data: { user: null },
      error: { message: 'Invalid login credentials' },
    })
    const { user } = setup()
    await user.type(screen.getByPlaceholderText('you@example.com'), 'test@test.com')
    await user.type(screen.getByPlaceholderText('••••••••'), 'wrong')
    await user.click(screen.getByRole('button', { name: /Sign In/ }))
    await waitFor(() => {
      const errorEl = screen.getByText('Invalid login credentials')
      expect(errorEl.className).toContain('red')
    })
  })

  it('shows success message styled with green classes', async () => {
    mockAuthMethods.signUp.mockResolvedValue({
      data: { user: { id: '1' }, session: null },
      error: null,
    })
    const { user } = setup()
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    await user.type(screen.getByPlaceholderText('you@example.com'), 'new@test.com')
    const passwordFields = screen.getAllByPlaceholderText('••••••••')
    await user.type(passwordFields[0], 'password123')
    await user.type(passwordFields[1], 'password123')
    await user.click(screen.getByRole('button', { name: /Create Account/ }))
    await waitFor(() => {
      const successEl = screen.getByText('Account created! Check your email for confirmation.')
      expect(successEl.className).toContain('green')
    })
  })
})

describe('Login Page — Forgot Password back navigation', () => {
  it('navigates from forgot password to login via Back to Login', async () => {
    const { user } = setup()
    await user.click(screen.getByText('Forgot password?'))
    expect(screen.getByText('Back to Login')).toBeInTheDocument()
    await user.click(screen.getByText('Back to Login'))
    expect(screen.getByRole('heading', { name: 'Welcome Back' })).toBeInTheDocument()
  })
})

describe('Login Page — Form field cleanup on mode switch', () => {
  it('preserves email field when switching from login to signup then back', async () => {
    const { user } = setup()
    const emailInput = screen.getByPlaceholderText('you@example.com')
    await user.type(emailInput, 'keep@test.com')
    await user.click(screen.getByRole('button', { name: /^Sign Up$/ }))
    await user.click(screen.getByRole('button', { name: /^Login$/ }))
    expect(screen.getByPlaceholderText('you@example.com')).toHaveValue('keep@test.com')
  })
})
