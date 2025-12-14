# Instrucciones para mover archivos

Para completar la reorganización, necesitas mover los siguientes archivos a la carpeta `front/`:

## Archivos a mover a `front/`:

- `app/` (toda la carpeta)
- `components/` (toda la carpeta)
- `hooks/` (toda la carpeta)
- `lib/` (toda la carpeta)
- `public/` (toda la carpeta)
- `styles/` (toda la carpeta)
- `next.config.mjs`
- `next-env.d.ts`
- `package.json` (el del frontend)
- `package-lock.json`
- `postcss.config.mjs`
- `tsconfig.json`
- `components.json`
- `capacitor.config.ts`
- `CAPACITOR_SETUP.md`
- `PAYMENT_SETUP.md`
- `.gitignore` (actualizar para incluir ambas carpetas)

## Archivos que NO mover:

- `back/` (ya está creada)
- `front/` (carpeta destino)
- `android/` (carpeta de Capacitor)
- `out/` (build output)
- `node_modules/` (se reinstalarán)

## Después de mover:

1. Actualizar `front/package.json` para cambiar el nombre
2. Actualizar `capacitor.config.ts` para apuntar a `front/out`
3. Crear `.env.local` en `front/` con `NEXT_PUBLIC_API_URL=http://localhost:3001`
4. Instalar dependencias en ambas carpetas

