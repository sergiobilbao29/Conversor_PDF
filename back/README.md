# Backend - Conversor PDF

Servidor Express para manejar las conversiones de archivos y donaciones.

## Instalación

```bash
cd back
npm install
```

## Configuración

1. Copia `.env.example` a `.env`:
```bash
cp .env.example .env
```

2. Edita `.env` y agrega tus API keys:
- `CLOUDCONVERT_API_KEY`: Tu API key de CloudConvert
- `STRIPE_SECRET_KEY`: Tu secret key de Stripe (opcional)
- `PORT`: Puerto del servidor (default: 3001)
- `NEXT_PUBLIC_APP_URL`: URL del frontend (default: http://localhost:3000)

## Ejecutar

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm start
```

El servidor estará disponible en `http://localhost:3001`

## Endpoints

- `GET /health` - Health check
- `POST /api/convert` - Convertir archivos
- `POST /api/donate` - Procesar donaciones

