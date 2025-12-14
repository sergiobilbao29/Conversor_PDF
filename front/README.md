# Conversor PDF

Aplicación para convertir archivos a PDF y otros formatos, con soporte para web y móvil (Android/iOS) usando Capacitor.

## Estructura del Proyecto

```
Conversor_PDF/
├── front/          # Frontend Next.js
├── back/           # Backend Express
└── android/        # Proyecto Android (Capacitor)
```

## Inicio Rápido

### Backend (Express)

```bash
cd back
npm install
cp .env.example .env
# Editar .env con tus API keys
npm run dev
```

El backend estará en `http://localhost:3001`

### Frontend (Next.js)

```bash
cd front
npm install
cp .env.local.example .env.local
# Editar .env.local con NEXT_PUBLIC_API_URL=http://localhost:3001
npm run dev
```

El frontend estará en `http://localhost:3000`

### Android (Capacitor)

```bash
cd front
npm run cap:build
npm run cap:open:android
```

## Configuración

### Variables de Entorno

**Backend (`back/.env`):**
- `PORT`: Puerto del servidor (default: 3001)
- `CLOUDCONVERT_API_KEY`: API key de CloudConvert
- `STRIPE_SECRET_KEY`: Secret key de Stripe (opcional)
- `NEXT_PUBLIC_APP_URL`: URL del frontend

**Frontend (`front/.env.local`):**
- `NEXT_PUBLIC_API_URL`: URL del backend (default: http://localhost:3001)

## Scripts

### Backend
- `npm start`: Iniciar servidor en producción
- `npm run dev`: Iniciar servidor en desarrollo con watch

### Frontend
- `npm run dev`: Desarrollo
- `npm run build`: Construir para producción
- `npm run cap:sync`: Sincronizar con Capacitor
- `npm run cap:build`: Construir y sincronizar
- `npm run cap:open:android`: Abrir en Android Studio

## Desarrollo

1. Inicia el backend: `cd back && npm run dev`
2. Inicia el frontend: `cd front && npm run dev`
3. Para probar en Android: `cd front && npm run cap:build && npm run cap:open:android`

## Notas

- El backend debe estar corriendo para que las conversiones funcionen
- En producción, configura `NEXT_PUBLIC_API_URL` con la URL de tu servidor backend
- Las rutas de API de Next.js no funcionan con exportación estática, por eso usamos Express

