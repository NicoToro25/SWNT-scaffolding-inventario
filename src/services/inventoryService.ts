import { supabase, tables } from '../supabase'
import type { InventoryItem } from '../types'

export async function listInventory(): Promise<InventoryItem[]> {
  const { data, error } = await supabase.from(tables.inventory).select('*')
  if (error) {
    throw error
  }
  return (data ?? []) as InventoryItem[]
}
