# Guía de Deploy en Vercel

## Requisitos Previos

1. **Base de datos Supabase configurada**
   - Ejecutar los scripts SQL en orden:
     - `scripts/001_create_menu_tables.sql`
     - `scripts/004_simple_seed.sql` (datos iniciales)

2. **Variables de entorno necesarias**
   \`\`\`
   NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
   SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key
   NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000 (solo para desarrollo local)
   \`\`\`

## Deploy en Vercel

### Opción 1: Desde v0 (Recomendado)
1. Haz clic en el botón **"Publish"** arriba a la derecha
2. Conecta tu cuenta de Vercel
3. Las variables de entorno de Supabase se configuran automáticamente
4. Deploy completo en ~2 minutos

### Opción 2: Desde GitHub
1. Push tu código a GitHub
2. Importa el proyecto en Vercel (vercel.com/new)
3. Agrega las variables de entorno manualmente
4. Deploy automático

### Opción 3: Vercel CLI
\`\`\`bash
npm i -g vercel
vercel login
vercel
\`\`\`

## Después del Deploy

1. **Configurar dominio personalizado** (opcional)
   - En Vercel Dashboard → Settings → Domains

2. **Actualizar redirect URL en Supabase**
   - Ir a Authentication → URL Configuration
   - Agregar tu dominio de producción a "Redirect URLs"

3. **Crear usuario admin**
   - Ir a `/auth/sign-up` en tu dominio
   - Registrar el primer usuario (será el admin)

4. **Agregar productos**
   - Login en `/auth/login`
   - Ir a `/admin` para gestionar el menú

## Características del Proyecto

### Frontend
- Next.js 15 con App Router
- React 18 (compatible con todas las dependencias)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components
- PWA instalable (offline support)

### Backend
- Supabase PostgreSQL
- Row Level Security (RLS)
- API Routes optimizadas
- Paginación server-side

### Optimizaciones
- Pull-to-refresh nativo
- Infinite scroll
- Caché inteligente con SWR
- Virtualización de listas
- Debouncing en búsqueda
- Feedback háptico en móvil
- Share API nativa

### Funcionalidades
- **Menú público**: Accesible por QR, sin autenticación
- **Dashboard admin**: CRUD completo de categorías y productos
- **Drag & drop**: Reordenar productos dentro de categorías
- **Búsqueda**: Filtrado en tiempo real
- **PWA**: Instalable en móviles, funciona offline
- **Responsive**: Optimizado para móvil y desktop

## Troubleshooting

### El menú no carga
- Verificar que los scripts SQL se ejecutaron correctamente
- Verificar variables de entorno en Vercel
- Revisar logs en Vercel Dashboard

### Error de autenticación
- Verificar que el redirect URL esté configurado en Supabase
- Verificar que NEXT_PUBLIC_SUPABASE_URL sea correcto

### PWA no se instala
- Verificar que el sitio use HTTPS (Vercel lo hace automáticamente)
- Verificar que `/manifest.json` y `/sw.js` sean accesibles

## Soporte

Para problemas con el deploy en Vercel: vercel.com/help
