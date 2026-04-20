import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react'

interface AuthState {
  userId: string | null
  isAuthenticated: boolean
}

interface AuthContextValue extends AuthState {
  signIn: (userId: string) => void
  signOut: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: PropsWithChildren) {
  const [userId, setUserId] = useState<string | null>(null)

  const value = useMemo<AuthContextValue>(
    () => ({
      userId,
      isAuthenticated: userId !== null,
      signIn: (nextUserId: string) => setUserId(nextUserId),
      signOut: () => setUserId(null),
    }),
    [userId],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthContext must be used inside AuthProvider')
  }
  return context
}
