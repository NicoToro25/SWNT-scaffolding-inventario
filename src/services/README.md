# Services Layer

## Que va aqui
- Acceso a datos y operaciones tecnicas (CRUD, queries, mapeos).
- Funciones orientadas al dominio: inventory, suppliers, movements.
- Manejo de errores de infraestructura.

## Que NO va aqui
- JSX o componentes React.
- Estado visual de pantalla.
- Reglas de estilo o rendering.

## Regla de arquitectura
Services son la unica puerta de entrada a la infraestructura de datos para el resto de la app.

## Ejemplo breve
```ts
import { supabase, tables } from '../supabase'

export async function listInventory() {
  const { data, error } = await supabase.from(tables.inventory).select('*')
  if (error) throw error
  return data ?? []
}
```
