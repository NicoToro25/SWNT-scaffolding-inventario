# Arquitectura Base - EcoTech Solutions

Este documento define una especificacion arquitectonica para la aplicacion de gestion de inventario sostenible de EcoTech Solutions. El objetivo es asegurar una base escalable y mantenible, evitando que la logica de negocio se mezcle con la interfaz de usuario.

## 1. Principios arquitectonicos

**Separacion de responsabilidades.** Cada capa tiene una unica razon de cambio. Los componentes de UI renderizan estado y eventos; los hooks coordinan casos de uso; los servicios encapsulan acceso a datos; los tipos modelan el dominio.

**Modularidad.** Cada feature del inventario (productos, movimientos, proveedores, reportes) se organiza en modulos independientes con su propia UI, hooks y servicios. Esto permite evolucionar una feature sin afectar el resto.

**Escalabilidad.** La arquitectura favorece crecimiento horizontal por modulos y vertical por complejidad. Nuevos flujos se agregan creando hooks y servicios nuevos, sin reescribir componentes existentes.

**Mantenibilidad.** Las dependencias siguen una direccion clara: UI -> hooks -> services -> Supabase. Esta estructura reduce acoplamiento, simplifica pruebas y facilita onboarding de desarrolladores junior.

## 2. Capas del sistema

- **UI (components):** componentes puros, centrados en presentacion, accesibilidad y experiencia de usuario. No contienen reglas de negocio ni llamadas directas al backend.
- **Logica (hooks):** hooks de aplicacion (por ejemplo, `useInventory`, `useStockAlerts`) que orquestan estado, validaciones de negocio y flujos de interaccion.
- **Servicios:** funciones de infraestructura que implementan operaciones CRUD y consultas especificas. Deben ser la unica puerta de entrada a Supabase.
- **Tipos (TypeScript):** contratos de dominio y DTOs compartidos (`InventoryItem`, `StockMovement`, `Supplier`). Los tipos minimizan errores por datos incompletos o inconsistentes.

## 3. Integracion con Supabase

El cliente de Supabase se ubicara en una unica fuente de verdad, por ejemplo `src/services/supabaseClient.ts`. Ningun componente debe importar ese cliente de forma directa.

El patron de acceso a datos sera **services layer**: `inventoryService.ts`, `suppliersService.ts`, etc. Cada servicio expone metodos orientados al dominio (`getInventory`, `registerMovement`, `updateStock`) y mapea respuestas de Supabase a tipos internos.

Los hooks consumen servicios; los componentes consumen hooks. Esta cadena evita fugas de infraestructura hacia la UI y permite reemplazar Supabase en el futuro con bajo impacto.

## 4. Beneficios del enfoque SDD

Al definir esta especificacion antes de implementar, se reduce ambiguedad tecnica y se previenen decisiones ad hoc. SDD disminuye errores porque establece contratos claros entre capas y criterios de aceptacion para cada feature.

Para el equipo junior, esta guia funciona como marco operativo: indica donde escribir cada tipo de logica, que dependencias estan permitidas y como estructurar nuevas funcionalidades. El resultado es un codigo mas consistente, revisiones de PR mas objetivas y una evolucion sostenible del producto.