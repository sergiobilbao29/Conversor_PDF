# Configuración de Pagos para PDFConvert

Esta guía te ayudará a configurar el sistema de donaciones para que los pagos vayan directamente a tu cuenta bancaria de Santander.

## Opción 1: MercadoPago (Recomendado para Argentina)

### Ventajas
- Integración directa con bancos argentinos
- Acepta tarjetas de crédito y débito argentinas
- Transferencias automáticas a tu cuenta bancaria
- Comisiones competitivas (aprox. 4-6%)

### Pasos de configuración

1. **Crear cuenta en MercadoPago**
   - Ve a https://www.mercadopago.com.ar
   - Regístrate con tu email
   - Completa la verificación de identidad

2. **Vincular tu cuenta bancaria**
   - Ve a: Dinero > Configuración
   - Agrega tu cuenta de Santander:
     - CBU: 0720159888000038322554
     - Alias: SERGIOBILBAO
   - Verifica la cuenta (MercadoPago hará un depósito de prueba)

3. **Obtener credenciales**
   - Ve a: Tus integraciones > Credenciales
   - Copia tu **Access Token de producción**
   - Pégalo en el archivo `.env` como `MERCADOPAGO_ACCESS_TOKEN`

4. **Configurar variables de entorno**
   \`\`\`env
   PAYMENT_PROCESSOR=mercadopago
   MERCADOPAGO_ACCESS_TOKEN=tu_access_token_aqui
   NEXT_PUBLIC_APP_URL=https://tu-dominio.com
   \`\`\`

5. **Configurar retiros automáticos**
   - En MercadoPago, configura retiros automáticos a tu cuenta de Santander
   - El dinero llegará a tu cuenta en 1-2 días hábiles

## Opción 2: Stripe (Alternativa internacional)

### Ventajas
- Acepta tarjetas internacionales
- Muy confiable y seguro
- Buena documentación

### Desventajas
- Comisiones más altas para Argentina (aprox. 5-7%)
- Puede tener restricciones para cuentas argentinas

### Pasos de configuración

1. **Crear cuenta en Stripe**
   - Ve a https://stripe.com
   - Regístrate con tu email
   - Completa la verificación de identidad

2. **Vincular cuenta bancaria**
   - Ve a: Settings > Bank accounts and scheduling
   - Agrega tu cuenta de Santander
   - Verifica la cuenta

3. **Obtener credenciales**
   - Ve a: Developers > API keys
   - Copia tu **Secret key**
   - Pégalo en el archivo `.env` como `STRIPE_SECRET_KEY`

4. **Configurar variables de entorno**
   \`\`\`env
   PAYMENT_PROCESSOR=stripe
   STRIPE_SECRET_KEY=tu_stripe_secret_key_aqui
   NEXT_PUBLIC_APP_URL=https://tu-dominio.com
   \`\`\`

## Cómo funciona

1. El usuario hace clic en "Donar"
2. Selecciona un monto (o ingresa uno personalizado)
3. Es redirigido a la página de pago segura de MercadoPago/Stripe
4. Ingresa los datos de su tarjeta
5. El pago se procesa
6. El dinero va directamente a tu cuenta vinculada
7. El usuario es redirigido de vuelta a la app

## Seguridad

- Los datos de tarjeta NUNCA pasan por tu servidor
- Todo se procesa en los servidores seguros de MercadoPago/Stripe
- Cumple con estándares PCI DSS
- Tus datos bancarios NO son visibles para los usuarios

## Comisiones típicas

- **MercadoPago**: 4-6% + IVA por transacción
- **Stripe**: 5-7% + IVA por transacción

## Soporte

- MercadoPago: https://www.mercadopago.com.ar/ayuda
- Stripe: https://support.stripe.com
