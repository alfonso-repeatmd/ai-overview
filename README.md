# InventarioPro — Control de Inventario

Aplicación web para llevar el control de inventario de una pequeña empresa, construida con **Clean Architecture**.

## Arquitectura

```
┌─────────────────────────────────────────────────────────┐
│                     Presentation                         │
│           React + TypeScript (frontend)                  │
│  Dashboard · Productos · Categorías · Movimientos        │
├─────────────────────────────────────────────────────────┤
│                     Application                          │
│  React Query Hooks / ASP.NET Core Controllers            │
│       Use Cases: CRUD + Stock Movements                  │
├─────────────────────────────────────────────────────────┤
│                     Domain                               │
│       Entities: Product · Category · StockMovement       │
├─────────────────────────────────────────────────────────┤
│                    Infrastructure                        │
│      EF Core + SQLite (backend)  |  Axios (frontend)     │
└─────────────────────────────────────────────────────────┘
```

## Tecnologías

| Capa | Tecnología |
|------|-----------|
| Frontend | React 19 + TypeScript + Vite + TailwindCSS |
| Data Fetching | React Query (TanStack Query) |
| Routing | React Router v6 |
| Backend | ASP.NET Core 9 Web API (.NET 9) |
| ORM | Entity Framework Core 9 + SQLite |
| Documentación API | OpenAPI / Swagger |

## Estructura del Proyecto

```
├── backend/
│   └── src/
│       ├── Inventory.Domain/          # Entidades de negocio
│       │   ├── Entities/              # Product, Category, StockMovement
│       │   └── Enums/                 # MovementType
│       ├── Inventory.Application/     # Casos de uso
│       │   ├── DTOs/                  # Data Transfer Objects
│       │   ├── Interfaces/            # Contratos de repositorios
│       │   └── UseCases/              # Lógica de negocio
│       ├── Inventory.Infrastructure/  # Implementaciones
│       │   ├── Persistence/           # InventoryDbContext (EF Core)
│       │   └── Repositories/          # Implementaciones de repositorios
│       └── Inventory.API/             # API REST
│           └── Controllers/           # Endpoints HTTP
└── frontend/
    └── src/
        ├── domain/entities/           # Tipos e interfaces de entidades
        ├── application/services/      # React Query hooks (casos de uso)
        ├── infrastructure/api/        # Clientes HTTP (Axios)
        └── presentation/
            ├── components/            # Componentes reutilizables
            ├── layouts/               # AppLayout con navegación
            └── pages/                 # Dashboard, Productos, Categorías, Movimientos
```

## Funcionalidades

- **Dashboard**: Resumen con estadísticas, productos con stock bajo y movimientos recientes
- **Productos**: CRUD completo con SKU, precio, stock y stock mínimo
- **Categorías**: CRUD completo para organizar productos
- **Movimientos de Stock**: Registro de entradas y salidas con motivo

## Cómo ejecutar

### Backend

```bash
cd backend
dotnet restore
dotnet run --project src/Inventory.API
# API disponible en http://localhost:5214
# OpenAPI docs en http://localhost:5214/openapi/v1.json
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# App disponible en http://localhost:5173
```

> El frontend está configurado para hacer proxy de `/api` a `http://localhost:5000`.
> Si el backend corre en otro puerto, actualiza `vite.config.ts`.

## API Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/dashboard` | Estadísticas generales |
| GET | `/api/categories` | Listar categorías |
| POST | `/api/categories` | Crear categoría |
| PUT | `/api/categories/{id}` | Actualizar categoría |
| DELETE | `/api/categories/{id}` | Eliminar categoría |
| GET | `/api/products` | Listar productos |
| POST | `/api/products` | Crear producto |
| PUT | `/api/products/{id}` | Actualizar producto |
| DELETE | `/api/products/{id}` | Eliminar producto |
| GET | `/api/stockmovements` | Listar movimientos |
| GET | `/api/stockmovements/product/{id}` | Movimientos por producto |
| POST | `/api/stockmovements` | Registrar movimiento |
