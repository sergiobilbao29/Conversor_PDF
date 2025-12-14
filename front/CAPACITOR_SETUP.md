# Configuración de Capacitor

Este proyecto está configurado para funcionar con Capacitor, permitiendo que la aplicación funcione como una app móvil nativa en Android e iOS.

## Estado Actual

✅ Capacitor está instalado y configurado
✅ Next.js está configurado para exportación estática (requerido para Capacitor)
✅ Scripts de Capacitor agregados al package.json

## ⚠️ Importante: Rutas de API

Con `output: 'export'` en Next.js, las rutas de API (`/api/convert` y `/api/donate`) **NO funcionarán** porque Next.js genera solo archivos estáticos.

### Soluciones:

#### Opción 1: Servidor Backend Separado (Recomendado)

Crea un servidor backend separado (Node.js, Express, etc.) que maneje las APIs y configúralo:

1. Crea un archivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://tu-servidor-backend.com
```

2. El servidor backend debe tener endpoints:
   - `POST /api/convert` - Para convertir archivos
   - `POST /api/donate` - Para procesar donaciones

#### Opción 2: Usar Vercel Serverless Functions

Si despliegas en Vercel, las rutas de API funcionarán como Serverless Functions incluso con export estático.

#### Opción 3: Remover Export Estático (Solo para desarrollo)

Si solo necesitas probar en web, puedes remover `output: 'export'` de `next.config.mjs`, pero esto no funcionará bien con Capacitor.

## Comandos Disponibles

```bash
# Construir la app y sincronizar con Capacitor
npm run cap:build

# Sincronizar cambios con Capacitor (después de hacer cambios)
npm run cap:sync

# Agregar plataforma Android
npm run cap:add:android

# Agregar plataforma iOS (solo en macOS)
npm run cap:add:ios

# Abrir proyecto Android en Android Studio
npm run cap:open:android

# Abrir proyecto iOS en Xcode (solo en macOS)
npm run cap:open:ios
```

## Agregar Plataformas

### Android

1. Instala Android Studio: https://developer.android.com/studio
2. Instala el SDK de Android
3. Ejecuta: `npm run cap:add:android`
4. Abre el proyecto: `npm run cap:open:android`

### iOS (solo en macOS)

1. Instala Xcode desde la App Store
2. Instala CocoaPods: `sudo gem install cocoapods`
3. Ejecuta: `npm run cap:add:ios`
4. Abre el proyecto: `npm run cap:open:ios`

## Flujo de Trabajo

1. Desarrolla tu app normalmente con `npm run dev`
2. Cuando estés listo para probar en móvil:
   ```bash
   npm run build
   npm run cap:sync
   npm run cap:open:android  # o cap:open:ios
   ```
3. Prueba la app en el emulador o dispositivo físico

## Configuración de Capacitor

El archivo `capacitor.config.ts` contiene la configuración de Capacitor:

- `appId`: Identificador único de la app (cámbialo antes de publicar)
- `appName`: Nombre de la app
- `webDir`: Directorio donde están los archivos estáticos (`out`)

## Notas

- Las rutas de API de Next.js no funcionan con exportación estática
- Necesitarás un servidor backend separado para que las APIs funcionen en la app móvil
- La app funcionará offline para la UI, pero las conversiones y donaciones requieren conexión a internet y un servidor backend
