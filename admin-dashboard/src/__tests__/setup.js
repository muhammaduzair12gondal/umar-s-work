import '@testing-library/jest-dom'

const mockAuthMethods = {
  signInWithPassword: vi.fn(),
  signUp: vi.fn(),
  signOut: vi.fn(),
  resetPasswordForEmail: vi.fn(),
  updateUser: vi.fn(),
  getSession: vi.fn(),
  onAuthStateChange: vi.fn(),
}

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: mockAuthMethods,
  }),
}))

beforeEach(() => {
  mockAuthMethods.signInWithPassword.mockReset()
  mockAuthMethods.signUp.mockReset()
  mockAuthMethods.signOut.mockReset()
  mockAuthMethods.resetPasswordForEmail.mockReset()
  mockAuthMethods.updateUser.mockReset()
  mockAuthMethods.getSession.mockReset()
  mockAuthMethods.onAuthStateChange.mockReset()

  mockAuthMethods.getSession.mockResolvedValue({ data: { session: null }, error: null })
  mockAuthMethods.onAuthStateChange.mockReturnValue({
    data: { subscription: { unsubscribe: vi.fn() } },
  })

  delete window.location
  window.location = { href: '', hash: '', origin: 'http://localhost:5174' }
})

export { mockAuthMethods }
