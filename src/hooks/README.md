# Hooks Layer

## Que va aqui
- Logica reutilizable de UI y casos de uso de frontend.
- Coordinacion de estado, carga, error y eventos.
- Composicion de servicios para preparar datos para components.

## Que NO va aqui
- JSX (excepto en casos avanzados muy justificados).
- Cliente Supabase directo.
- Codigo de presentacion.

## Regla de arquitectura
Hooks consumen services y exponen estado/acciones al componente. Son la frontera entre UI y logica de aplicacion.

## Ejemplo breve
```ts
import { useEffect, useState } from 'react'
import { listInventory } from '../services'

export function useInventoryList() {
  const [items, setItems] = useState([])

  useEffect(() => {
    listInventory().then(setItems)
  }, [])

  return { items }
}
```
