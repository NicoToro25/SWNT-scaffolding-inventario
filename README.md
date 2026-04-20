# Proyecto Integrador: Fase de Implementación - Estructura de Carpetas

## Nicolás Toro Criollo

---

Scaffolding de aplicación de gestión de inventario sostenible utilizando React(vite) y Supabase. Se aplica el Desarrollo Basado en Especificaciones (BDD) para crear el scaffolding y garantizar que la implementación cumpla con los requisitos definidos en la fase de diseño. 

## Estructura

```
apps/
  api/     # Node.js + Express (POST /v1/analyze, GET /v1/catalog, GET /health)
  web/     # Next.js 14 (App Router) + Tailwind
packages/
  ui/      # Componentes React reutilizables
  config/  # Tipos compartidos, catálogo de factores, tsconfig base
```

## Requisitos

- Node.js 18.18 o superior
- npm (workspaces)

## Instalación

En la raíz del repositorio:

```bash
npm install
```

## Preparación del Entorno

Se creó el proyecto usando React utilizando Vite y TypeScript y se limpiaron los arhcivos innecesarios para dejar una estructura básica.



