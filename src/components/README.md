# Components Layer

## Que va aqui
- Componentes de UI y presentacion.
- Layouts y piezas visuales reutilizables.
- Props tipadas para renderizar datos.

## Que NO va aqui
- Llamadas a Supabase.
- Reglas de negocio (ej: calculos de stock, validaciones de dominio).
- Orquestacion de flujos de datos complejos.

## Regla de arquitectura
Los componentes solo muestran informacion y disparan eventos. La logica vive en hooks y el acceso a datos vive en services.

## Ejemplo breve
```tsx
interface ProductCardProps {
  name: string
  quantity: number
  onSelect: () => void
}

export function ProductCard({ name, quantity, onSelect }: ProductCardProps) {
  return (
    <article>
      <h3>{name}</h3>
      <p>Stock: {quantity}</p>
      <button onClick={onSelect}>Ver detalle</button>
    </article>
  )
}
```
