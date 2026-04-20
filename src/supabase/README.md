# Supabase Integration Layer

## Que va aqui
- Configuracion del cliente Supabase.
- Helpers tecnicos de auth o definicion de tablas.
- Adaptadores de infraestructura especificos de Supabase.

## Que NO va aqui
- Componentes o hooks de UI.
- Reglas de negocio del dominio.
- Uso directo desde components.

## Regla de arquitectura
Solo services puede importar desde esta carpeta. Components y hooks no deben depender directamente del cliente.

## Ejemplo breve
```ts
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
)
```
