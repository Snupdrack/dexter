# DAX - Servicios Digitales

Plataforma web de trámites digitales construida con Next.js 16, TypeScript, Tailwind CSS y Prisma ORM.

## Requisitos

- **Node.js** 18+ o **Bun** 1.0+
- **npm**, **yarn** o **bun** como gestor de paquetes

## Instalación

```bash
# Clonar el repositorio
git clone <url-del-repo>
cd dax-servicios-digitales

# Instalar dependencias
npm install
# o con bun:
bun install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus datos si es necesario
```

## Configuración

### Variables de entorno (.env)

```env
DATABASE_URL="file:./db/custom.db"
```

### Base de datos

```bash
# Generar el cliente de Prisma
npx prisma generate
# o con bun:
bunx prisma generate

# Crear/actualizar la base de datos
npx prisma db push
# o con bun:
bunx prisma db push
```

## Ejecutar en Desarrollo

```bash
npm run dev
# o con bun:
bun run dev
```

La aplicación estará disponible en `http://localhost:3000`

Al cargar la página por primera vez, la base de datos se inicializa automáticamente con:
- **27 servicios** de trámites digitales (Actas, RFC, SAT, Buró de Crédito, IMSS, Infonavit)
- **Usuario administrador** por defecto

## Credenciales de Administrador

| Campo | Valor |
|-------|-------|
| Email | admin@dax.com |
| Contraseña | admin123 |

**Importante:** Cambia la contraseña del administrador después del primer inicio de sesión.

## Despliegue en Producción

### Opción 1: Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel --prod
```

### Opción 2: Servidor VPS/Propio

```bash
# Construir la aplicación
npm run build

# Iniciar en producción
npm run start
```

La aplicación se ejecutará en el puerto 3000 por defecto. Puedes configurar el puerto con la variable de entorno `PORT`.

### Opción 3: Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t dax-app .
docker run -p 3000:3000 -v $(pwd)/db:/app/db dax-app
```

## Estructura del Proyecto

```
├── prisma/
│   └── schema.prisma          # Esquema de la base de datos
├── public/
│   ├── logo.png               # Logo de DAX
│   └── uploads/               # Comprobantes subidos
├── src/
│   ├── app/
│   │   ├── page.tsx           # Aplicación principal (SPA)
│   │   ├── layout.tsx         # Layout raíz
│   │   ├── globals.css        # Estilos globales
│   │   └── api/               # Rutas de la API
│   │       ├── auth/          # Autenticación (login, registro, sesión)
│   │       ├── services/      # CRUD de servicios
│   │       ├── transactions/  # Depósitos y transacciones
│   │       ├── orders/        # Pedidos de servicios
│   │       ├── admin/         # Estadísticas y gestión de usuarios
│   │       ├── upload/        # Subida de archivos
│   │       └── seed/          # Inicialización de datos
│   ├── components/ui/         # Componentes shadcn/ui
│   ├── hooks/                 # Hooks personalizados
│   └── lib/                   # Utilidades y configuración
├── .env                       # Variables de entorno
└── package.json               # Dependencias y scripts
```

## Funcionalidades

### Usuarios
- Registro e inicio de sesión
- Catálogo de 27 servicios digitales con búsqueda y filtros
- Sistema de saldo con recarga mínima de $350 MXN
- Solicitud de trámites con deducción automática de saldo
- Historial de depósitos y pedidos
- Perfil de usuario

### Administrador
- Panel de control con estadísticas
- Gestión de usuarios (activar/desactivar, ajustar saldo)
- CRUD completo de servicios
- Aprobación/rechazo de depósitos con notas
- Gestión de pedidos (cambiar estado, agregar resultados)

### Datos Bancarios para Depósitos
- Nombre: Diego Cruz Mazariegos
- Banco: Mercado Pago
- CLABE: 722969028834827397
- Tarjeta: 5428780754818680

## Tecnologías

| Tecnología | Uso |
|-----------|-----|
| Next.js 16 | Framework web con App Router |
| TypeScript | Tipado estático |
| Tailwind CSS 4 | Estilos |
| shadcn/ui | Componentes UI |
| Prisma ORM | Base de datos (SQLite) |
| Lucide React | Iconos |

## Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Construye para producción |
| `npm run start` | Inicia en producción |
| `npm run lint` | Verifica calidad del código |
| `npm run db:push` | Actualiza el esquema de la base de datos |
| `npm run db:generate` | Genera el cliente de Prisma |

## Notas Importantes

1. La base de datos SQLite se almacena en `db/custom.db`. Asegúrate de hacer respaldos regulares.
2. Los comprobantes de depósito se guardan en `public/uploads/`. Configura respaldos para este directorio.
3. Las contraseñas se almacenan en texto plano en esta versión. Para producción, implementa hashing con bcrypt.
4. Cambia las credenciales del administrador antes de desplegar en producción.
5. La recarga mínima es de **$350.00 MXN**.
