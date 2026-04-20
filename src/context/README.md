# Context Layer

## Que va aqui
- Estado global de aplicacion (sesion, filtros globales, preferencias).
- Providers y hooks de contexto para compartir estado.
- Logica de coordinacion global, no de dominio complejo.

## Que NO va aqui
- Consultas directas a Supabase.
- Logica de negocio pesada de inventario.
- Componentes de presentacion.

## Regla de arquitectura
Context distribuye estado global; la logica de negocio principal sigue en hooks y services.

## Ejemplo breve
```tsx
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext<{ userId: string | null }>({ userId: null })

export function useAuthContext() {
  return useContext(AuthContext)
}
```
