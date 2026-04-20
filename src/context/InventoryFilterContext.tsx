import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react'

interface InventoryFilterContextValue {
  query: string
  setQuery: (nextQuery: string) => void
}

const InventoryFilterContext = createContext<InventoryFilterContextValue | undefined>(undefined)

export function InventoryFilterProvider({ children }: PropsWithChildren) {
  const [query, setQuery] = useState('')

  const value = useMemo(
    () => ({ query, setQuery }),
    [query],
  )

  return <InventoryFilterContext.Provider value={value}>{children}</InventoryFilterContext.Provider>
}

export function useInventoryFilterContext() {
  const context = useContext(InventoryFilterContext)
  if (!context) {
    throw new Error('useInventoryFilterContext must be used inside InventoryFilterProvider')
  }
  return context
}
