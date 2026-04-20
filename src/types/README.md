# Types Layer

## Que va aqui
- Tipos globales del dominio (InventoryItem, Supplier, StockMovement).
- DTOs y contratos de entrada/salida.
- Tipos compartidos entre features y capas.

## Que NO va aqui
- Logica ejecutable.
- Llamadas de red o acceso a datos.
- JSX o estado de UI.

## Regla de arquitectura
Los tipos son contratos estables para reducir errores de integracion entre capas.

## Ejemplo breve
```ts
export interface InventoryItem {
  id: string
  name: string
  quantity: number
  updatedAt: string
}
```
