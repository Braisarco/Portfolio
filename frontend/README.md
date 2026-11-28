# Estudio Nails — Frontend (Angular 20)

Zona pública (landing, catálogo, reservas) + panel de administración bajo `/admin`.

## Puesta en marcha

```bash
npm install
npm start
```

La app arranca en `http://localhost:4200` y espera el backend en `http://localhost:8080/api`
(configurable en `src/environments/environment.ts`).

## Mapa de rutas

```
/                    Landing pública (cualquiera)
/productos           Catálogo público (cualquiera) — "Reservar" lleva a /reservas
/reservas            Booking Page (pide login si no hay sesión)
/login               Iniciar sesión / crear cuenta

/admin               Panel de administración (solo ADMIN, protegido con adminGuard)
/admin/productos     Gestión productos (CRUD)
/admin/ofertas       Gestión ofertas (CRUD)
/admin/reservas      Gestión reservas — todas, no solo las propias (CRUD)
/admin/clientes      Gestión clientes (CRUD)
/admin/usuarios      Gestión de cuentas de usuario (CRUD)
```

`/` y `/admin` usan layouts distintos: `PublicShell` (topbar) y `Shell` (sidebar).

## Estructura

```
src/app/
├── core/
│   ├── models/       # Interfaces TS que reflejan las entidades del backend
│   ├── services/     # Un servicio HTTP por entidad (CRUD contra /api/...)
│   ├── guards/       # authGuard (sesión) y adminGuard (sesión + rol ADMIN)
│   └── interceptors/ # Añade el JWT a cada petición
├── layout/
│   ├── shell/         # Layout del panel admin (sidebar)
│   ├── sidebar/
│   └── public-shell/  # Layout del sitio público (topbar)
├── shared/ui/
│   └── slide-panel/  # Panel flotante reutilizable para los formularios del admin
└── features/
    ├── landing/      # Página de inicio pública
    ├── catalog/       # Catálogo público de productos
    ├── booking/        # Reservar cita + "mis reservas" (pide login)
    ├── auth/login/
    ├── dashboard/      # Admin Page: accesos a las 4 secciones de gestión
    ├── productos/      # Admin: CRUD productos
    ├── ofertas/        # Admin: CRUD ofertas
    ├── reservas/        # Admin: CRUD reservas (todas)
    ├── clientes/        # Admin: CRUD clientes
    └── usuarios/        # Admin: CRUD cuentas de usuario
```

## Patrón usado en cada sección de admin (`features/productos`, `ofertas`, `clientes`, `usuarios`)

Cada sección sigue el mismo patrón: un componente de listado que:
1. Carga los datos desde su servicio (`ngOnInit`).
2. Muestra una tabla con acciones de editar/eliminar.
3. Abre un `<app-slide-panel>` (el "menú flotante") con un formulario reactivo
   para crear o editar el registro, con el tipo de input adecuado a cada
   campo (texto, número, fecha, hora, select para relaciones).

Para añadir una sección nueva, copia una carpeta de `features/` como plantilla.

## Pendiente de completar

- Manejo de errores HTTP (interceptor + mensajes al usuario).
- Paginación en las tablas si el volumen de datos crece.
- Subclases de Producto (Servicio/ProductoFisico) si las incorporas en el backend:
  añade los campos específicos al formulario de `productos-list` condicionados
  a un selector de tipo.

## ⚠️ Piezas que faltan en el backend para que la Booking Page funcione del todo

1. **`GET /api/reservas/mias`**: debe devolver solo las reservas del usuario
   autenticado. Ahora mismo el frontend ya lo llama (`ReservaService.misReservas()`),
   pero el endpoint no existe todavía.
2. **Vínculo Usuario ↔ Cliente**: `Reserva` está ligada a la entidad `Cliente`
   (nombre, teléfono, correo, numVisitas), pero el login usa la entidad `Usuario`
   (email, password, rol). No hay relación entre ambas todavía. Opciones:
   - Añadir un campo `usuario` a `Cliente` (relación uno a uno) y resolver el
     `Cliente` a partir del `Usuario` autenticado al crear una reserva.
   - O fusionar ambos conceptos si no necesitas distinguir "cliente" de "cuenta".
   El frontend en `/reservas` ya envía la reserva SIN `idCliente` (solo
   `producto` y `fecha`), asumiendo que el backend lo resuelve a partir del JWT.
3. **`UsuarioController` en `/api/usuarios`**: la pantalla `/admin/usuarios` ya
   está lista, pero necesita ese controlador (ver comentarios en
   `core/services/usuario.service.ts` para el contrato exacto esperado).

## Autenticación y roles

- `core/services/auth.service.ts` guarda la sesión (token + datos del usuario) en
  `localStorage` y expone signals: `usuario()`, `estaAutenticado()`, `isAdmin()`.
- `core/interceptors/auth.interceptor.ts` añade `Authorization: Bearer <token>`
  a toda petición saliente si hay sesión.
- `core/guards/admin.guard.ts` protege todo `/admin` (exige sesión + rol `ADMIN`).
  Un cliente autenticado que intente entrar va a la landing pública, no al login
  (ya está identificado, solo no tiene permiso ahí).
- `/login` vive fuera de ambos layouts y permite tanto iniciar sesión como
  registrarse; el registro público siempre crea un usuario `CLIENTE`.
- Tras el login, `Login` redirige a `/admin` si el usuario es `ADMIN`, o a la
  página de la que venía (o `/`) si es `CLIENTE`.


