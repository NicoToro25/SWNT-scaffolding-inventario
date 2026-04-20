import type { PropsWithChildren } from 'react'
import { AuthProvider, InventoryFilterProvider } from '../../context'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <AuthProvider>
      <InventoryFilterProvider>{children}</InventoryFilterProvider>
    </AuthProvider>
  )
}
