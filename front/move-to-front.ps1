# Script para mover archivos del frontend a la carpeta front/

Write-Host "Moviendo archivos del frontend a la carpeta front/..." -ForegroundColor Green

# Archivos y carpetas a mover
$itemsToMove = @(
    "app",
    "components",
    "hooks",
    "lib",
    "public",
    "styles",
    "next.config.mjs",
    "next-env.d.ts",
    "package.json",
    "package-lock.json",
    "postcss.config.mjs",
    "tsconfig.json",
    "components.json",
    "capacitor.config.ts",
    "CAPACITOR_SETUP.md",
    "PAYMENT_SETUP.md"
)

foreach ($item in $itemsToMove) {
    if (Test-Path $item) {
        Write-Host "Moviendo $item..." -ForegroundColor Yellow
        Move-Item -Path $item -Destination "front\" -Force
        Write-Host "✓ $item movido" -ForegroundColor Green
    } else {
        Write-Host "⚠ $item no encontrado, saltando..." -ForegroundColor Yellow
    }
}

Write-Host "`nArchivos movidos exitosamente!" -ForegroundColor Green
Write-Host "`nProximos pasos:" -ForegroundColor Cyan
Write-Host "1. cd front; npm install" -ForegroundColor White
Write-Host "2. cd ../back; npm install" -ForegroundColor White
Write-Host "3. Crear front/.env.local con NEXT_PUBLIC_API_URL=http://localhost:3001" -ForegroundColor White
Write-Host "4. Actualizar front/capacitor.config.ts para apuntar a out" -ForegroundColor White

