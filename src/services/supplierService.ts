import { supabase, tables } from '../supabase'
import type { Supplier } from '../types'

export async function listSuppliers(): Promise<Supplier[]> {
  const { data, error } = await supabase.from(tables.suppliers).select('*')
  if (error) {
    throw error
  }
  return (data ?? []) as Supplier[]
}
