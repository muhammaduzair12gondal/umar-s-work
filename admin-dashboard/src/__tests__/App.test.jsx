import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import { mockAuthMethods } from './setup'

function renderApp(initialRoute = '/') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <App />
    </MemoryRouter>
  )
}

describe('App Routing — Authentication Guard', () => {
  beforeEach(() => {
    mockAuthMethods.getSession.mockResolvedValue({ data: { session: null }, error: null })
    mockAuthMethods.onAuthStateChange.mockReturnValue({
      data: { subscription: { unsubscribe: vi.fn() } },
    })
  })

  it('shows loading spinner while checking auth on protected route', async () => {
    mockAuthMethods.getSession.mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve({ data: { session: null }, error: null }), 1000))
    )
    const { container } = renderApp('/')
    const spinner = container.querySelector('.animate-spin')
    expect(spinner).toBeInTheDocument()
  })

  it('redirects to /login when not authenticated on protected route', async () => {
    renderApp('/')
    await waitFor(() => {
      expect(screen.getByText('AI Agency')).toBeInTheDocument()
    }, { timeout: 5000 })
  })

  it('shows login page at /login route', async () => {
    renderApp('/login')
    await waitFor(() => {
      expect(screen.getByText('AI Agency')).toBeInTheDocument()
    }, { timeout: 5000 })
  })

  it('does NOT redirect when on /login even if not authenticated', async () => {
    renderApp('/login')
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Welcome Back' })).toBeInTheDocument()
    }, { timeout: 5000 })
  })

  it('shows dashboard content when authenticated on / route', async () => {
    mockAuthMethods.getSession.mockResolvedValue({
      data: {
        session: {
          user: { id: '1', email: 'admin@test.com' },
          access_token: 'tok',
        },
      },
      error: null,
    })
    renderApp('/')
    await waitFor(() => {
      expect(screen.getAllByText('Dashboard').length).toBeGreaterThanOrEqual(2)
    }, { timeout: 10000 })
  }, 15000)

  it('shows user email in topbar when authenticated', async () => {
    mockAuthMethods.getSession.mockResolvedValue({
      data: {
        session: {
          user: { id: '1', email: 'admin@test.com' },
          access_token: 'tok',
        },
      },
      error: null,
    })
    renderApp('/')
    await waitFor(() => {
      expect(screen.getByText('admin@test.com')).toBeInTheDocument()
    }, { timeout: 5000 })
  })
})
