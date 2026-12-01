import { createContext, useContext, useState, type ReactNode } from 'react'
import { api, ApiError } from '../lib/api'

/*
 * Who is signed in to the admin.
 *
 * The login token is kept in localStorage so you stay signed in after a refresh.
 * Any component can call useAuth() to read the user or call the API as them.
 */
const TOKEN_KEY = 'ican-admin-token'

export interface AdminUser {
  id: number
  name: string
  email: string
}

interface AuthValue {
  token: string | null
  user: AdminUser | null
  setUser: (user: AdminUser) => void
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  /** Calls the API with the admin's token. Signs out automatically if the token expired. */
  request: <T>(path: string, options?: { method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'; body?: unknown }) => Promise<T>
}

const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY))
  const [user, setUser] = useState<AdminUser | null>(null)

  function forget() {
    localStorage.removeItem(TOKEN_KEY)
    setToken(null)
    setUser(null)
  }

  async function login(email: string, password: string) {
    const data = await api<{ token: string; user: AdminUser }>('/auth/login', { method: 'POST', body: { email, password } })
    localStorage.setItem(TOKEN_KEY, data.token)
    setToken(data.token)
    setUser(data.user)
  }

  function logout() {
    // Tell the server to cancel the token, but sign out here right away either way.
    if (token) api('/auth/logout', { method: 'POST', token }).catch(() => {})
    forget()
  }

  async function request<T>(path: string, options: { method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'; body?: unknown } = {}) {
    try {
      return await api<T>(path, { ...options, token })
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) forget()
      throw err
    }
  }

  return <AuthContext.Provider value={{ token, user, setUser, login, logout, request }}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components -- a hook belongs next to its provider
export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside <AuthProvider>')
  return value
}
