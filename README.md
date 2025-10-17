# Menú Digital QR - Bar Argentino

Sistema completo de menú digital accesible por QR con panel de administración.

## Características

- 📱 **PWA Instalable**: Funciona offline, se instala como app nativa
- 🔐 **Dashboard Admin**: Gestión completa de categorías y productos
- 🎯 **Drag & Drop**: Reordena productos fácilmente
- 🔍 **Búsqueda en tiempo real**: Encuentra productos al instante
- ⚡ **Optimizado**: Paginación, caché, virtualización
- 📲 **Mobile-first**: Pull-to-refresh, gestos nativos, haptic feedback
- 🇦🇷 **Productos argentinos**: Precios en pesos, menú típico de bar

## Stack Tecnológico

- **Frontend**: Next.js 15, React 18, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth)
- **UI**: shadcn/ui, @dnd-kit
- **Optimización**: SWR, Intersection Observer

## Instalación Local

\`\`\`bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus credenciales de Supabase

# Ejecutar scripts SQL en Supabase
# 1. scripts/001_create_menu_tables.sql
# 2. scripts/004_simple_seed.sql

# Iniciar servidor de desarrollo
npm run dev
\`\`\`

Abrir [http://localhost:3000](http://localhost:3000)

## Deploy

Ver [DEPLOY.md](./DEPLOY.md) para instrucciones detalladas.

**Deploy rápido en Vercel**: Haz clic en "Publish" en v0.

## Uso

### Menú Público
- Acceder desde cualquier dispositivo escaneando el QR
- Buscar productos
- Filtrar por categorías
- Instalar como PWA

### Panel Admin
1. Registrarse en `/auth/sign-up`
2. Login en `/auth/login`
3. Acceder al dashboard en `/admin`
4. Gestionar categorías y productos
5. Reordenar con drag & drop

## Estructura del Proyecto

\`\`\`
├── app/
│   ├── page.tsx              # Menú público
│   ├── admin/                # Dashboard admin
│   ├── auth/                 # Login/Signup
│   └── api/                  # API Routes
├── components/
│   ├── admin/                # Componentes admin
│   ├── ui/                   # shadcn/ui components
│   └── ...                   # Componentes del menú
├── lib/
│   ├── supabase/             # Clientes Supabase
│   └── types.ts              # TypeScript types
├── scripts/                  # Scripts SQL
└── public/
    ├── manifest.json         # PWA manifest
    └── sw.js                 # Service Worker
\`\`\`

## Licencia

MIT
