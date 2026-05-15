import React from 'react'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AuthProvider, useAuth } from '../context/AuthContext'
import authApi from '../api/authApi'

vi.mock('../api/authApi')

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
})

// Mock authApi.logout to call localStorage.removeItem
authApi.logout.mockImplementation(() => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
})

function TestComponent() {
  const { user, isAuthenticated, login, logout } = useAuth()

  return (
    <div>
      {isAuthenticated ? (
        <>
          <p>Welcome {user?.email}</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <p>Not authenticated</p>
      )}
    </div>
  )
}

describe('AuthContext', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('should start with no authentication', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    expect(screen.getByText('Not authenticated')).toBeInTheDocument()
  })

  it('should login successfully', async () => {
    const mockToken = 'test-token'
    authApi.login.mockResolvedValueOnce({
      data: {
        data: {
          token: mockToken,
        },
      },
    })

    const LoginComponent = () => {
      const { login } = useAuth()

      return (
        <button
          onClick={() => login('test@example.com', 'password123')}
        >
          Login
        </button>
      )
    }

    render(
      <AuthProvider>
        <div>
          <LoginComponent />
          <TestComponent />
        </div>
      </AuthProvider>
    )

    const loginButton = screen.getByText('Login')
    await userEvent.click(loginButton)

    await waitFor(() => {
      expect(screen.getByText(/Welcome test@example.com/)).toBeInTheDocument()
    })

    expect(localStorage.setItem).toHaveBeenCalled()
  })

  it('should logout successfully', async () => {
    localStorage.getItem.mockReturnValueOnce('test-token')
    localStorage.getItem.mockReturnValueOnce('{"email":"test@example.com"}')

    const LogoutComponent = () => {
      const { logout } = useAuth()
      return <button onClick={logout}>Logout</button>
    }

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    await waitFor(() => {
      expect(screen.getByText(/Welcome test@example.com/)).toBeInTheDocument()
    })

    const logoutButton = screen.getByText('Logout')
    await userEvent.click(logoutButton)

    await waitFor(() => {
      expect(screen.getByText('Not authenticated')).toBeInTheDocument()
    })

    expect(localStorage.removeItem).toHaveBeenCalled()
  })

  it('should handle login error', async () => {
    const errorMessage = 'Invalid credentials'
    authApi.login.mockRejectedValueOnce({
      response: {
        data: {
          message: errorMessage,
        },
      },
    })

    const LoginComponent = () => {
      const { login, error } = useAuth()

      return (
        <div>
          <button
            onClick={() => login('test@example.com', 'wrongpassword')}
          >
            Login
          </button>
          {error && <p>{error}</p>}
        </div>
      )
    }

    render(
      <AuthProvider>
        <LoginComponent />
      </AuthProvider>
    )

    const loginButton = screen.getByText('Login')
    await userEvent.click(loginButton)

    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument()
    })
  })
})
