# ProyectoCRUD1

CRUD de usuarios full-stack con **Node.js + Express + MySQL** en el backend y **HTML + CSS + JS** vanilla en el frontend, aplicando el patrón **MVC**.

## Estructura

```
ProyectoCRUD1/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── userController.js
│   ├── models/
│   │   └── userModel.js
│   ├── routes/
│   │   └── userRoutes.js
│   ├── database/
│   │   └── schema.sql
│   ├── server.js
│   └── package.json
└── frontend/
    ├── index.html
    ├── style.css
    └── app.js
```

## Requisitos

- Node.js 18+
- XAMPP (Apache + MySQL) o cualquier servidor MySQL local

## Instalación

1. Importar el script `backend/database/schema.sql` desde phpMyAdmin (pestaña SQL).
2. Instalar dependencias del backend:
   ```bash
   cd backend
   npm install
   ```
3. Levantar el servidor:
   ```bash
   npm run dev
   ```
   API disponible en `http://localhost:3000/api/usuarios`.
4. Abrir `frontend/index.html` en el navegador (o servirlo con Live Server).

## Endpoints

| Método | Ruta                  | Descripción              |
|--------|-----------------------|--------------------------|
| GET    | /api/usuarios         | Listar usuarios          |
| GET    | /api/usuarios/:id     | Obtener un usuario       |
| POST   | /api/usuarios         | Crear usuario            |
| PUT    | /api/usuarios/:id     | Actualizar usuario       |
| DELETE | /api/usuarios/:id     | Eliminar usuario         |

## Autores

- Santiago — backend (setup, base de datos, MVC)
- Ana Muñoz — frontend (HTML, CSS, JS)
