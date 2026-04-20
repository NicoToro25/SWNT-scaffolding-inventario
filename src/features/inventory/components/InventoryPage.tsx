import { AppShell, Card } from '../../../components'
import { useInventory } from '../hooks'

export function InventoryPage() {
  const { items, loading, error } = useInventory()

  return (
    <AppShell>
      <Card>
        <h1>Inventario Sostenible</h1>
        {loading && <p>Cargando inventario...</p>}
        {error && <p>Error: {error}</p>}
        {!loading && !error && <p>Items cargados: {items.length}</p>}
      </Card>
    </AppShell>
  )
}
