# Cocoa Sensory Lab Frontend

Aplicacion web en React + Vite para autenticacion y gestion de usuarios del sistema Cocoa Sensory Lab (Cacao del Huila).

Este README esta pensado para que cualquier persona pueda:

1. Entender que hace el proyecto.
2. Ejecutarlo en local sin adivinar configuraciones.
3. Integrarlo con backend sin friccion.
4. Ubicar rapidamente donde modificar cada funcionalidad.

## 1) Resumen funcional

Funciones principales:

1. Login con JWT.
2. Visualizacion de panel principal.
3. Modulo de usuarios para:
   - Listar
   - Crear
   - Editar
   - Buscar
   - Cambiar contrasena de otro usuario
   - Eliminar (con confirmacion fuerte)
4. Cambio de contrasena del usuario autenticado.

## 2) Stack tecnologico

- React 19
- Vite 7
- Bootstrap 5
- Bootstrap Icons
- ESLint 9
- JavaScript moderno (ES modules)

Scripts disponibles:

- npm run dev
- npm run build
- npm run preview
- npm run lint

## 3) Requisitos previos

1. Node.js LTS (recomendado 18+ o 20+).
2. npm instalado.
3. Backend accesible desde el navegador.
4. Variables VITE_ correctamente definidas.

## 4) Instalacion y arranque

### 4.1 Instalar dependencias

```bash
npm install
```

### 4.2 Configurar variables de entorno

Crear un archivo .env en la raiz:

```env
VITE_API_BASE_URL=/api
VITE_API_TOKEN=
VITE_AUTH_LOGIN_PATH=/users/login
VITE_USERS_CREATE_PATH=/users/register
VITE_USERS_UPDATE_PATH=/users
VITE_USERS_DELETE_PATH=/users
VITE_CHANGE_PASSWORD_PATH=/users/password
VITE_ADMIN_CHANGE_USER_PASSWORD_PATH=/users/password/admin
```

### 4.3 Ejecutar entorno de desarrollo

```bash
npm run dev
```

### 4.4 Generar build de produccion

```bash
npm run build
```

### 4.5 Previsualizar build

```bash
npm run preview
```

## 5) Estructura del proyecto

```text
frontend-cocoaSensoryLab/
|- public/
|- src/
|  |- api/
|  |  |- client.js
|  |- assets/
|  |- components/
|  |  |- ChangePasswordSection.jsx
|  |  |- DashboardSummary.jsx
|  |  |- LoginCredentialsForm.jsx
|  |  |- SidebarNav.jsx
|  |  |- TasksSection.jsx
|  |  |- UserMenu.jsx
|  |  |- UsersSection.jsx
|  |- hooks/
|  |  |- useDashboardData.js
|  |- App.css
|  |- App.jsx
|  |- index.css
|  |- main.jsx
|- eslint.config.js
|- index.html
|- package.json
|- vite.config.js
|- README.md
```

## 6) Arquitectura general

Capas principales:

1. UI (componentes): formularios, menu, cards, secciones.
2. Orquestacion (App): autenticacion, permisos, seccion activa, handlers.
3. Datos (api/client): llamadas HTTP, headers, parseo y errores.

```mermaid
flowchart TD
  A[main.jsx] --> B[App.jsx]
  B --> C[Componentes UI]
  B --> D[useDashboardData]
  B --> E[api/client.js]
  D --> E
  E --> F[Backend REST]
```

## 7) Flujo de autenticacion

Regla de token:

1. Primero usa VITE_API_TOKEN si existe.
2. Si no existe, busca token en localStorage.

Claves de localStorage leidas por compatibilidad:

- token
- jwt
- access_token
- authToken

Validaciones del token guardado:

1. Formato tipo JWT.
2. Payload parseable.
3. No expirado (claim exp).
4. Debe permitir extraer usuario.

Si falla validacion, se limpia sesion y se vuelve a login.

## 8) Navegacion interna

La app no usa React Router.

La navegacion usa estado interno en App:

- activeSection

Y se persiste en localStorage con:

- dashboard_active_section

## 9) Modelo de permisos

Permiso de modulo Usuarios:

- Solo roles root o admin.

Comportamiento:

1. Si no tiene rol permitido, el grupo Usuarios no aparece en el menu.
2. Si intenta abrir una seccion usuarios-*, App redirige a inicio.

Nota:

- Esto es control de frontend para UX.
- La seguridad real debe validarse tambien en backend.

## 10) Variables de entorno

### 10.1 Requeridas

| Variable | Uso | Ejemplo |
|---|---|---|
| VITE_API_BASE_URL | Base para fetch | /api o http://localhost:3000 |
| VITE_AUTH_LOGIN_PATH | Login | /users/login |
| VITE_USERS_CREATE_PATH | Crear usuario | /users/register |
| VITE_USERS_UPDATE_PATH | Actualizar usuario | /users |
| VITE_USERS_DELETE_PATH | Eliminar usuario | /users |
| VITE_CHANGE_PASSWORD_PATH | Cambiar contrasena propia | /users/password |
| VITE_ADMIN_CHANGE_USER_PASSWORD_PATH | Cambiar contrasena de otro usuario | /users/password/admin |

### 10.2 Opcional

| Variable | Uso |
|---|---|
| VITE_API_TOKEN | Token fijo para pruebas o integracion |

Reglas:

1. Las rutas deben iniciar con /.
2. API base se normaliza sin slash final.
3. Si VITE_API_TOKEN existe, tiene prioridad sobre token de login.

## 11) Capa API: compatibilidad con backends heterogeneos

El cliente HTTP intenta adaptarse a diferentes contratos.

### 11.1 Login

Payloads intentados:

1. { email, password }
2. { username, password }
3. { userName, password }
4. { correo, contrasena }

Token aceptado desde:

- string plano
- token
- accessToken
- jwt
- access_token
- objetos anidados (data, result, user, payload)

### 11.2 Crear usuario

Prueba variantes de body para compatibilidad con DTOs distintos.

### 11.3 Actualizar usuario

- Metodo PUT
- Requiere userId
- Incluye query params cedula/email cuando existan
- Valida cedula, telefono y role en formato numerico antes de enviar

### 11.4 Eliminar usuario

Intenta rutas alternativas:

1. /users/:id
2. /users?cedula=...&email=...
3. /users?cedula=...
4. /users?email=...
5. /users?userId=...

## 12) Claves de localStorage usadas

| Clave | Uso |
|---|---|
| token | Token principal guardado en login |
| jwt | Token alternativo leido |
| access_token | Token alternativo leido |
| authToken | Token alternativo leido |
| dashboard_active_section | Seccion activa persistida |
| login_last_email | Ultimo email ingresado en login |

## 13) Explicacion por archivo

### 13.1 src/main.jsx

- Punto de entrada.
- Importa estilos globales y bootstrap.
- Renderiza App en root.

### 13.2 src/App.jsx

Responsabilidades:

1. Sesion y validacion JWT.
2. Datos del usuario actual.
3. Reglas de permisos por rol.
4. Navegacion por secciones.
5. Integracion con operaciones CRUD.
6. Render de login o dashboard.

### 13.3 src/api/client.js

Responsabilidades:

1. Construccion de requests.
2. Inyeccion de Authorization.
3. Parseo de respuestas.
4. Manejo de errores con mensajes claros.

### 13.4 src/hooks/useDashboardData.js

Estado actual real:

- Carga usuarios.
- Expone users, isLoadingUsers, usersError, reloadUsers.
- No carga tareas en la version actual.

### 13.5 src/components/LoginCredentialsForm.jsx

- Formulario de login.
- Guarda ultimo correo.
- Delega submit al padre.

### 13.6 src/components/SidebarNav.jsx

- Menu lateral expandible.
- Abre submenu del grupo activo.
- Navega al primer hijo al abrir grupo desde otra seccion.

### 13.7 src/components/UserMenu.jsx

- Avatar e informacion del usuario.
- Dropdown con acciones de sesion.
- Cierre al hacer click fuera.

### 13.8 src/components/DashboardSummary.jsx

- Tarjeta con conteo de usuarios.
- Diseñado para ampliar metricas.

### 13.9 src/components/UsersSection.jsx

Modos:

1. list
2. create
3. edit
4. search
5. change-password
6. delete

Incluye:

- Normalizacion de estructura de usuario.
- Validaciones por formulario.
- Mensajes de estado por operacion.
- Confirmacion ELIMINAR antes de borrar.

### 13.10 src/components/ChangePasswordSection.jsx

- Cambio de contrasena propia.
- Validacion de campos.
- Confirmacion de nueva contrasena.
- Minimo de longitud.

### 13.11 src/components/TasksSection.jsx

- Componente disponible.
- No esta conectado al flujo principal de App actualmente.

### 13.12 src/index.css y src/App.css

- Estilos base globales.
- Estilos de layout y componentes.

## 14) Flujo CRUD de usuarios

```mermaid
flowchart TD
  A[Seleccion de modo en UsuariosSection] --> B{Modo}
  B --> C[Crear]
  B --> D[Editar]
  B --> E[Eliminar]

  C --> C1[Validar formulario]
  C1 --> C2[onCreateUser]
  C2 --> C3[api.createUser]
  C3 --> C4[reloadUsers]

  D --> D1[Buscar usuario]
  D1 --> D2[Validar cambios]
  D2 --> D3[onUpdateUser]
  D3 --> D4[api.updateUser]
  D4 --> D5[reloadUsers]

  E --> E1[Buscar usuario]
  E1 --> E2[Confirmar ELIMINAR]
  E2 --> E3[onDeleteUser]
  E3 --> E4[api.deleteUser]
  E4 --> E5[reloadUsers]
```

## 15) Manejo de errores

Casos comunes contemplados:

1. 401: token ausente/invalido.
2. 403: sin permisos.
3. 404: endpoint mal configurado.
4. 409: conflicto (usuario duplicado).
5. Error de red: backend caido o inaccesible.

## 16) Checklist de diagnostico

1. Ejecutar npm install.
2. Verificar VITE_API_BASE_URL.
3. Confirmar backend arriba.
4. Validar rutas VITE_*.
5. Confirmar login y token.
6. Revisar rol del usuario.
7. Probar endpoints manualmente si hace falta.

## 17) Seguridad y buenas practicas

1. No versionar secretos en .env.
2. Usar HTTPS en ambientes reales.
3. Mantener autorizacion en backend, no solo en frontend.
4. Definir politicas de expiracion de token.

## 18) Limitaciones actuales

1. Sin enrutamiento por URL.
2. Sin tests automatizados incluidos.
3. Modulo de tareas no integrado en App.
4. Sin refresh automatico de token.

## 19) FAQ rapido

### Por que vuelve a login si habia token guardado?

Porque se valida formato, expiracion y datos minimos del token.

### Puedo usar un backend con nombres de campos diferentes?

Si, el cliente API incluye varias estrategias de compatibilidad.

### Como entrar sin login interactivo?

Definir VITE_API_TOKEN en .env.

## 20) Resumen operativo

Para validar el flujo principal en minutos:

1. Configura .env.
2. npm install.
3. npm run dev.
4. Inicia sesion.
5. Ejecuta operaciones del modulo de usuarios.
6. Revisa respuestas y permisos de backend.
