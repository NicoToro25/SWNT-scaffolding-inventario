# Proyecto Integrador: Fase de Implementación - Estructura de Carpetas

## Nicolás Toro Criollo

---

Scaffolding de aplicación de gestión de inventario sostenible utilizando React(vite) y Supabase. Se aplica el Desarrollo Basado en Especificaciones (BDD) para crear el scaffolding y garantizar que la implementación cumpla con los requisitos definidos en la fase de diseño. 

## Entregables

a. Captura de pantalla/Texto del Prompt Maestro

Actúa como un Arquitecto de Software IA experto en diseño de frontend escalable.

Necesito que diseñes la estructura de carpetas para un proyecto con las siguientes características:

Stack:
- React con Vite
- TypeScript

Contexto del proyecto:
Aplicación de gestión de inventario sostenible.
Equipo junior (propenso a mezclar lógica y UI).

Requisitos estrictos:
1. Aplicar separación de preocupaciones (SoC):
   - UI desacoplada de lógica
   - Lógica desacoplada de acceso a datos

2. Definir claramente las siguientes capas:
   - components (solo UI)
   - hooks (lógica reutilizable)
   - services (acceso a datos)
   - supabase (configuración e integración)
   - types (tipado global)
   - context (estado global)

3. NO permitir:
   - Llamadas directas a Supabase desde componentes
   - Lógica de negocio dentro de JSX

4. Incluir:
   - Estructura escalable por features (opcionalmente)
   - Archivos index.ts para exportaciones centralizadas

5. Preparar la arquitectura para:
   - Crecimiento del proyecto
   - Testing futuro
   - Integración limpia con Supabase

Salida requerida:
1. Árbol de carpetas completo (formato tipo `tree`)
2. Explicación breve de cada carpeta
3. Buenas prácticas clave para el equipo junior

b. Árbol de directorios



c. Archivo ARUITECTURE.md

Se encuentra en el repositorio en la raíz.

## Preparación del Entorno

Se creó el proyecto usando React utilizando Vite y TypeScript y se limpiaron los arhcivos innecesarios para dejar una estructura básica.


Se creó el proyecto usando utilizando un prompt optimizado para que la IA de los comandos correctos + buenas prácticas.

### Prompt

Actúa como un Arquitecto de Software Senior especializado en frontend moderno.

Necesito inicializar un proyecto base para una aplicación web usando:
- React
- Vite
- TypeScript

Requisitos:
1. Proporciona los comandos exactos de terminal para:
   - Crear el proyecto con Vite + React + TypeScript
   - Instalar dependencias necesarias
   - Ejecutar el proyecto

2. Indica explícitamente qué archivos y carpetas por defecto debo eliminar para dejar un proyecto limpio (ej: assets, estilos demo, logos, etc).

3. Define cuál debería ser la estructura mínima inicial después de la limpieza.

4. Explica brevemente por qué eliminar esos archivos mejora la mantenibilidad del proyecto.

Formato de salida:
- Bloques de código para comandos
- Lista clara de archivos a eliminar
- Estructura final en formato árbol

### Respuesta

Optimizing tool selection...Como Senior Software Architect, te proporcionaré una guía completa y profesional para inicializar tu proyecto.

1. Comandos Exactos de Terminal

```powershell
# Crear el proyecto con Vite + React + TypeScript
npm create vite@latest . -- --template react-ts

# Instalar dependencias
npm install

# Ejecutar el proyecto en desarrollo
npm run dev
```

**Nota**: El punto (`.`) crea el proyecto en el directorio actual. Si prefieres crear una carpeta específica:
```powershell
npm create vite@latest mi-proyecto -- --template react-ts
cd mi-proyecto
npm install
npm run dev
```

---

2. Archivos y Carpetas a Eliminar (Limpieza)

Después de crear el proyecto, elimina estos archivos/carpetas generados automáticamente:

**Carpetas completas:**
- `src/assets/` → Contiene logos y SVGs demo
- `public/` → Favicon y archivos estáticos demo

**Archivos en `src/`:**
- `src/App.css` → Estilos demo
- `src/index.css` → Estilos globales demo (reconstruirás el tuyo)
- `src/App.tsx` → Componente demo (lo reemplazarás)

**Opcional según preferencia:**
- `src/vite-env.d.ts` → Solo si no usas tipos de Vite (generalmente mantenerlo)

---

3. Estructura Mínima Inicial Recomendada

```
mi-proyecto/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   └── .gitkeep
│   ├── pages/              # Páginas/vistas principales
│   │   └── .gitkeep
│   ├── hooks/              # Custom hooks personalizados
│   │   └── .gitkeep
│   ├── types/              # Tipos y interfaces TypeScript
│   │   └── index.ts
│   ├── utils/              # Funciones auxiliares
│   │   └── .gitkeep
│   ├── styles/             # Estilos globales (opcional: si usas CSS/SCSS)
│   │   └── globals.css
│   ├── App.tsx             # Componente raíz
│   ├── main.tsx            # Punto de entrada
│   └── vite-env.d.ts       # Tipos de Vite
├── public/                 # Archivos estáticos (favicon, etc.)
│   └── .gitkeep
├── index.html              # HTML principal (NO eliminar)
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .gitignore
└── README.md
```

---

4. Por Qué Eliminar Esos Archivos Mejora la Mantenibilidad

| Aspecto | Beneficio |
|--------|----------|
| **Sin estilos demo** | Evitas herencia CSS accidental y confusión sobre qué estilos son globales vs. locales |
| **Sin componentes demo** | Claridad inmediata: sabes que `App.tsx` es TU código base, no ejemplo |
| **Sin assets demo** | Carpeta `assets/` limpia para tus propios recursos; evitas archivos huérfanos |
| **Estructura modular** | `components/`, `pages/`, `hooks/`, `utils/` facilitan escalabilidad y equipo colaborativo |
| **TypeScript types centralizados** | Carpeta `types/` única fuente de verdad para interfaces del proyecto |

---

5. Comandos de Limpieza Automatizados (Opcional)

Si ejecutas esto en PowerShell después de `npm install`:

```powershell
# Eliminar archivos demo
Remove-Item -Path "src/assets" -Recurse -Force
Remove-Item -Path "public" -Recurse -Force
Remove-Item -Path "src/App.css" -Force
Remove-Item -Path "src/index.css" -Force
Remove-Item -Path "src/App.tsx" -Force

# Crear estructura mínima
New-Item -ItemType Directory -Path "src/components", "src/pages", "src/hooks", "src/utils", "src/styles", "public" -Force | Out-Null
```

---

6. Siguientes Pasos Recomendados

1. **Instalar librerías base**:
   ```powershell
   npm install react-router-dom axios zustand
   ```

2. **Configurar ESLint + Prettier** (buena práctica):
   ```powershell
   npm install -D eslint prettier eslint-config-prettier
   ```

3. **Crear `App.tsx` inicial limpio**:
   ```tsx
   function App() {
     return (
       <div>
         <h1>Bienvenido a tu Aplicación</h1>
       </div>
     );
   }

   export default App;
   ```

¿Necesitas ayuda implementando esto en tu workspace o configurando librerías adicionales?

### Prompt

Implementalo

### Respuesta

Perfecto. El proyecto ya está completamente configurado. Voy a detener el servidor y proporcionarte un resumen:  

Sent&nbsp;Ctrl\+C&nbsp;to&nbsp;terminal

✅ **¡PROYECTO IMPLEMENTADO EXITOSAMENTE!**

---

## Estructura Final del Proyecto

```
Scaffolding-Inventario/
├── src/
│   ├── components/         # Componentes reutilizables
│   ├── pages/              # Vistas/páginas principales
│   ├── hooks/              # Custom hooks personalizados
│   ├── utils/              # Funciones auxiliares (vacío)
│   ├── styles/
│   │   └── globals.css     # Estilos globales
│   ├── types/
│   │   └── index.ts        # Tipos e interfaces TypeScript
│   ├── App.tsx             # Componente raíz (LIMPIO)
│   ├── main.tsx            # Punto de entrada
│   └── vite-env.d.ts       # Tipos de Vite
├── public/                 # Assets estáticos
├── index.html              # HTML principal
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .gitignore
└── node_modules/           # Dependencias instaladas
```

---

## Acciones Realizadas ✓

✅ **Instalación de dependencias:**
- `npm install` → React, React-DOM, Vite, TypeScript, etc.
- `npm install react react-dom` → Complemento de React (instalado después)

✅ **Limpieza de archivos demo:**
- Eliminados: `src/assets`, archivos CSS y componentes demo

✅ **Estructura de carpetas creada:**
- components - para componentes reutilizables
- pages - para vistas principales
- hooks - para custom hooks
- utils - para funciones auxiliares
- styles - estilos del proyecto
- types - definiciones de TypeScript

✅ **Archivos base creados:**
- `App.tsx` - componente raíz limpio
- `main.tsx` - punto de entrada configurado
- `styles/globals.css` - estilos globales
- `types/index.ts` - archivo para tipos

---

## Comandos Disponibles

```powershell
# Ejecutar en desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview
```

---

## Próximos Pasos Recomendados

1. **Instalar librerías adicionales** (si necesitas):
   ```powershell
   npm install react-router-dom axios zustand
   npm install -D eslint prettier eslint-config-prettier
   ```

2. **Comenzar a desarrollar:**
   - Crear componentes en components
   - Crear páginas en pages
   - Definir tipos en index.ts
   - Implementar custom hooks en hooks

3. **Importación de estilos globales:**
   - En main.tsx, agregaadd:
   ```tsx
   import './styles/globals.css'
   ```

El proyecto está **100% listo** para comenzar el desarrollo. ¡Buena suerte! 🚀

## Arquitectura Base - EcoTech Solutions

Para la creación del scaffolding, se especificó la arquitectura a implementar que se encuentra en el documento `ARCHITECTURE.md`. Esta arquitectura se basa en los principios de separación de responsabilidades, modularidad, escalabilidad y mantenibilidad. Se definieron capas claras para la UI, lógica de negocio, servicios y tipos, con una integración estructurada con Supabase. Este enfoque garantiza un código limpio, fácil de mantener y escalable a medida que el proyecto crece.

Para poder crearla se utilizó el siguiente prompt:

### Prompt

Actúa como un Arquitecto de Software experto en Clean Architecture, SDD (Specification-Driven Development) y aplicaciones frontend escalables.

Contexto:
Estoy desarrollando una aplicación de gestión de inventario sostenible para una startup llamada "EcoTech Solutions".
Stack:
- React (Vite)
- TypeScript
- Supabase como backend (BaaS)

Problema:
El equipo junior tiende a mezclar lógica de negocio con UI, generando deuda técnica.

Tarea:
Redacta un archivo llamado ARCHITECTURE.md (300-500 palabras) que defina:

1. Principios arquitectónicos:
   - Separación de responsabilidades
   - Modularidad
   - Escalabilidad
   - Mantenibilidad

2. Capas del sistema:
   - UI (components)
   - Lógica (hooks)
   - Servicios (incluyendo integración con Supabase)
   - Tipos (TypeScript)

3. Cómo se integrará Supabase:
   - Ubicación de cliente Supabase
   - Patrón de acceso a datos (services layer)
   - Evitar acceso directo desde componentes

4. Beneficios del enfoque SDD:
   - Cómo esta especificación reduce errores
   - Cómo guía al equipo junior

Formato:
- Markdown
- Lenguaje técnico pero claro

### Resputesta:

Como respuesta dió la información que se encuentra en el documento `ARCHITECTURE.md`.

Voy a crear el documento solicitado con una guía arquitectónica clara para el equipo junior y luego confirmaré que quedó guardado en el proyecto.


Ahora voy a generar el archivo ARCHITECTURE.md con el contenido entre 300 y 500 palabras, alineado a Clean Architecture y SDD para React + Supabase.

Voy a validar rápidamente el conteo de palabras para asegurar que cumple el rango solicitado antes de entregártelo.

Ran terminal command: (Get-Content "ARCHITECTURE.md" -Raw).Split([char[]]" `n`r`t", [System.StringSplitOptions]::RemoveEmptyEntries).Count

Listo. Ya redacté y guardé el documento solicitado en ARCHITECTURE.md.

Validación:
1. Formato Markdown: cumplido.
2. Contenido técnico y claro: cumplido.
3. Cobertura de los 4 puntos solicitados: cumplido.
4. Rango de 300-500 palabras: cumplido (425 palabras).

Si quieres, en el siguiente paso puedo generar una versión 2 con estructura de carpetas objetivo (feature-based) y ejemplos de nombres de archivos por capa para que el equipo junior la aplique de forma inmediata.

## Creación del prompt maestro

### Prompt

Actúa como un Arquitecto de Software IA experto en diseño de frontend escalable.

Necesito que diseñes la estructura de carpetas para un proyecto con las siguientes características:

Stack:
- React con Vite
- TypeScript

Contexto del proyecto:
Aplicación de gestión de inventario sostenible.
Equipo junior (propenso a mezclar lógica y UI).

Requisitos estrictos:
1. Aplicar separación de preocupaciones (SoC):
   - UI desacoplada de lógica
   - Lógica desacoplada de acceso a datos

2. Definir claramente las siguientes capas:
   - components (solo UI)
   - hooks (lógica reutilizable)
   - services (acceso a datos)
   - supabase (configuración e integración)
   - types (tipado global)
   - context (estado global)

3. NO permitir:
   - Llamadas directas a Supabase desde componentes
   - Lógica de negocio dentro de JSX

4. Incluir:
   - Estructura escalable por features (opcionalmente)
   - Archivos index.ts para exportaciones centralizadas

5. Preparar la arquitectura para:
   - Crecimiento del proyecto
   - Testing futuro
   - Integración limpia con Supabase

Salida requerida:
1. Árbol de carpetas completo (formato tipo `tree`)
2. Explicación breve de cada carpeta
3. Buenas prácticas clave para el equipo junior

### Respuesta

**Estructura Propuesta (Escalable y SoC-First)**

src
├─ app
│  ├─ router
│  │  ├─ AppRouter.tsx
│  │  └─ index.ts
│  ├─ providers
│  │  ├─ QueryProvider.tsx
│  │  ├─ AuthProvider.tsx
│  │  └─ index.ts
│  └─ index.ts
├─ components
│  ├─ ui
│  │  ├─ Button.tsx
│  │  ├─ Card.tsx
│  │  └─ index.ts
│  ├─ layout
│  │  ├─ AppShell.tsx
│  │  └─ index.ts
│  └─ index.ts
├─ hooks
│  ├─ useDebounce.ts
│  ├─ usePagination.ts
│  └─ index.ts
├─ context
│  ├─ AuthContext.tsx
│  ├─ InventoryFilterContext.tsx
│  └─ index.ts
├─ supabase
│  ├─ client.ts
│  ├─ auth.ts
│  ├─ tables.ts
│  └─ index.ts
├─ services
│  ├─ inventoryService.ts
│  ├─ supplierService.ts
│  ├─ movementService.ts
│  └─ index.ts
├─ types
│  ├─ inventory.types.ts
│  ├─ supplier.types.ts
│  ├─ movement.types.ts
│  └─ index.ts
├─ features
│  ├─ inventory
│  │  ├─ components
│  │  │  ├─ InventoryTable.tsx
│  │  │  └─ index.ts
│  │  ├─ hooks
│  │  │  ├─ useInventory.ts
│  │  │  └─ index.ts
│  │  ├─ services
│  │  │  ├─ inventoryFeatureService.ts
│  │  │  └─ index.ts
│  │  ├─ types
│  │  │  ├─ inventoryFeature.types.ts
│  │  │  └─ index.ts
│  │  └─ index.ts
│  └─ suppliers
│     ├─ components
│     ├─ hooks
│     ├─ services
│     ├─ types
│     └─ index.ts
├─ test
│  ├─ mocks
│  ├─ fixtures
│  └─ utils
├─ main.tsx
└─ index.ts

**Explicación Breve por Carpeta**

- app: composición global (router, providers, bootstrapping).
- components: solo UI reutilizable, sin reglas de negocio.
- hooks: lógica reutilizable y orquestación de estado local/feature.
- context: estado global transversal (auth, filtros globales, sesión).
- supabase: única capa de configuración e integración del SDK.
- services: acceso a datos y casos de uso técnicos; encapsula Supabase.
- types: contratos globales de dominio y DTOs tipados.
- features: organización por dominio funcional para crecer sin caos.
- test: base para testing futuro (mocks, datos de prueba, helpers).

**Reglas de Arquitectura (Obligatorias)**

- Components solo consumen hooks/context, nunca clientes de datos.
- Hooks pueden usar services, pero no importan directamente supabase/client.
- Services son la única capa que puede llamar a supabase.
- JSX no contiene lógica de negocio; solo presentación y eventos.
- Toda carpeta expone API pública mediante index.ts.
- Dependencias permitidas: components -> hooks/context -> services -> supabase.

**Buenas Prácticas Clave para Equipo Junior**

- Mantener componentes pequeños y “tontos” (presentacionales).
- Mover validaciones y reglas a hooks o services, no al render.
- Crear un servicio por agregado de dominio (inventario, proveedores, movimientos).
- Tipar entradas/salidas de cada servicio para evitar errores tempranos.
- Evitar imports profundos; usar exportaciones centralizadas con index.ts.
- Escribir tests de hooks y services primero; UI después.
- Revisar PR con checklist SoC: si un componente toca Supabase, se rechaza.

## Implementación de archivos base

### Prompt

Actúa como un Arquitecto de Software.

Dada una estructura de carpetas de un proyecto React + TypeScript, genera el contenido base de archivos `index.ts` o `README.md` para cada carpeta principal:

Carpetas:
- components
- hooks
- services
- supabase
- types
- context

Requisitos:
1. Cada archivo debe explicar claramente:
   - Qué tipo de código va ahí
   - Qué NO debe ir ahí
   - Ejemplo breve si aplica

2. Lenguaje claro para desarrolladores junior

3. Mantener consistencia con principios:
   - Separación de responsabilidades
   - Clean Architecture

Formato:
- Código listo para copiar
- Separado por archivos
