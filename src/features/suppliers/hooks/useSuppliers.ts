import { useEffect, useState } from 'react'
import { listSuppliers } from '../../../services'
import type { Supplier } from '../../../types'

export function useSuppliers() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([])

  useEffect(() => {
    listSuppliers().then(setSuppliers).catch(() => setSuppliers([]))
  }, [])

  return { suppliers }
}
