// Inicializar Capacitor cuando la app se carga
export function initCapacitor() {
  // Solo ejecutar en el cliente
  if (typeof window === 'undefined') return;

  try {
    // Importación dinámica para evitar errores en build
    const { Capacitor } = require('@capacitor/core');
    const { App } = require('@capacitor/app');
    const { StatusBar, Style } = require('@capacitor/status-bar');

    if (Capacitor.isNativePlatform()) {
      // Configurar StatusBar para que sea overlay y respete safe areas
      StatusBar.setOverlaysWebView({ overlay: true }).catch(() => {
        // Ignorar errores si StatusBar no está disponible
      });
      
      StatusBar.setStyle({ style: Style.Default }).catch(() => {
        // Ignorar errores si StatusBar no está disponible
      });

      // Agregar meta tag para viewport-fit=cover si no existe
      if (typeof document !== 'undefined') {
        let viewport = document.querySelector('meta[name="viewport"]');
        if (viewport) {
          const content = viewport.getAttribute('content') || '';
          if (!content.includes('viewport-fit=cover')) {
            viewport.setAttribute('content', content + ', viewport-fit=cover');
          }
        } else {
          // Crear meta tag si no existe
          const meta = document.createElement('meta');
          meta.name = 'viewport';
          meta.content = 'width=device-width, initial-scale=1, viewport-fit=cover';
          document.getElementsByTagName('head')[0].appendChild(meta);
        }
      }
      
      // Manejar el botón de retroceso en Android
      App.addListener('backButton', ({ canGoBack }) => {
        if (!canGoBack) {
          App.exitApp();
        } else {
          window.history.back();
        }
      }).catch(() => {
        // Ignorar errores si el listener no está disponible
      });

      // Manejar cuando la app vuelve al primer plano
      App.addListener('appStateChange', ({ isActive }) => {
        if (isActive) {
          console.log('App has come to the foreground!');
        }
      }).catch(() => {
        // Ignorar errores si el listener no está disponible
      });
    }
  } catch (error) {
    // Silenciar errores si Capacitor no está disponible
    console.debug('Capacitor no está disponible:', error);
  }
}

// Aplicar safe area insets usando el plugin
export async function applySafeAreaInsets() {
  if (typeof window === 'undefined') return { top: 0, bottom: 0, left: 0, right: 0 };

  try {
    const { SafeArea } = require('capacitor-plugin-safe-area');
    const { Capacitor } = require('@capacitor/core');

    if (!Capacitor.isNativePlatform()) {
      return { top: 0, bottom: 0, left: 0, right: 0 };
    }

    const safeAreaData = await SafeArea.getSafeAreaInsets();
    const { insets } = safeAreaData;

    console.log('📱 Safe Area Insets:', insets);

    // Aplicar como variables CSS
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.style.setProperty('--safe-area-inset-top', `${insets.top || 0}px`);
      root.style.setProperty('--safe-area-inset-bottom', `${insets.bottom || 0}px`);
      root.style.setProperty('--safe-area-inset-left', `${insets.left || 0}px`);
      root.style.setProperty('--safe-area-inset-right', `${insets.right || 0}px`);
    }

    return {
      top: insets.top || 0,
      bottom: insets.bottom || 0,
      left: insets.left || 0,
      right: insets.right || 0,
    };
  } catch (error) {
    console.debug('SafeArea plugin no disponible:', error);
    return { top: 0, bottom: 0, left: 0, right: 0 };
  }
}

