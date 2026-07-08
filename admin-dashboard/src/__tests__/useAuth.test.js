import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import useAuth from '../hooks/useAuth'
import { mockAuthMethods } from './setup'

describe('useAuth Hook', () => {
  beforeEach(() => {
    mockAuthMethods.getSession.mockResolvedValue({ data: { session: null }, error: null })
    mockAuthMethods.onAuthStateChange.mockReturnValue({
      data: { subscription: { unsubscribe: vi.fn() } },
    })
  })

  it('returns loading as true initially', () => {
    const { result } = renderHook(() => useAuth())
    expect(result.current.loading).toBe(true)
  })

  it('returns loading as false after session resolves', async () => {
    const { result } = renderHook(() => useAuth())
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
  })

  it('returns null user and session when not authenticated', async () => {
    mockAuthMethods.getSession.mockResolvedValue({ data: { session: null }, error: null })
    const { result } = renderHook(() => useAuth())
    await waitFor(() => {
      expect(result.current.user).toBeNull()
      expect(result.current.session).toBeNull()
    })
  })

  it('returns user and session when authenticated', async () => {
    const mockSession = {
      user: { id: '123', email: 'test@test.com' },
      access_token: 'token123',
    }
    mockAuthMethods.getSession.mockResolvedValue({ data: { session: mockSession }, error: null })
    const { result } = renderHook(() => useAuth())
    await waitFor(() => {
      expect(result.current.user).toEqual({ id: '123', email: 'test@test.com' })
      expect(result.current.session).toEqual(mockSession)
    })
  })

  it('updates session when SIGNED_IN event fires', async () => {
    const { result } = renderHook(() => useAuth())
    await waitFor(() => { expect(result.current.loading).toBe(false) })

    const newSession = {
      user: { id: '456', email: 'new@test.com' },
      access_token: 'newtoken',
    }
    const authCallback = mockAuthMethods.onAuthStateChange.mock.calls[0][0]
    authCallback('SIGNED_IN', newSession)

    await waitFor(() => {
      expect(result.current.user).toEqual({ id: '456', email: 'new@test.com' })
      expect(result.current.session).toEqual(newSession)
    })
  })

  it('clears user on SIGNED_OUT event', async () => {
    mockAuthMethods.getSession.mockResolvedValue({
      data: {
        session: { user: { id: '123', email: 'test@test.com' }, access_token: 'tok' },
      },
      error: null,
    })
    const { result } = renderHook(() => useAuth())
    await waitFor(() => { expect(result.current.user).toEqual({ id: '123', email: 'test@test.com' }) })

    const authCallback = mockAuthMethods.onAuthStateChange.mock.calls[0][0]
    authCallback('SIGNED_OUT', null)

    await waitFor(() => {
      expect(result.current.user).toBeNull()
      expect(result.current.session).toBeNull()
    })
  })

  it('calls getSession on mount', () => {
    renderHook(() => useAuth())
    expect(mockAuthMethods.getSession).toHaveBeenCalledTimes(1)
  })

  it('subscribes to onAuthStateChange on mount', () => {
    renderHook(() => useAuth())
    expect(mockAuthMethods.onAuthStateChange).toHaveBeenCalledTimes(1)
  })

  it('stops loading on TOKEN_REFRESHED event', async () => {
    const { result } = renderHook(() => useAuth())
    await waitFor(() => { expect(result.current.loading).toBe(false) })

    const authCallback = mockAuthMethods.onAuthStateChange.mock.calls[0][0]
    authCallback('TOKEN_REFRESHED', { user: { id: '1' } })

    expect(result.current.loading).toBe(false)
  })

  it('signOut calls supabase signOut and redirects to login', async () => {
    mockAuthMethods.signOut.mockResolvedValue({ error: null })
    const { result } = renderHook(() => useAuth())

    await result.current.signOut()

    expect(mockAuthMethods.signOut).toHaveBeenCalledTimes(1)
    await waitFor(() => {
      expect(window.location.href).toBe('/login')
    })
  })
})
