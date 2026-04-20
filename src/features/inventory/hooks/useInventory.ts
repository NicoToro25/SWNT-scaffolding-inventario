import { useEffect, useState } from 'react'
import { listInventory } from '../../../services'
import type { InventoryItem } from '../../../types'

export function useInventory() {
  const [items, setItems] = useState<InventoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    listInventory()
      .then((nextItems) => {
        if (isMounted) {
          setItems(nextItems)
        }
      })
      .catch((nextError: unknown) => {
        if (isMounted) {
          const message = nextError instanceof Error ? nextError.message : 'Error desconocido'
          setError(message)
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  return { items, loading, error }
}
