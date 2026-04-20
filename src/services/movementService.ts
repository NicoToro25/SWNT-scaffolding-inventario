import { supabase, tables } from '../supabase'
import type { StockMovement } from '../types'

export async function listStockMovements(): Promise<StockMovement[]> {
  const { data, error } = await supabase.from(tables.movements).select('*')
  if (error) {
    throw error
  }
  return (data ?? []) as StockMovement[]
}
