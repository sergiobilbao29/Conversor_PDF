"use client"

import { useEffect } from 'react'
import { initCapacitor, applySafeAreaInsets } from '@/lib/capacitor-init'

export function CapacitorInit() {
  useEffect(() => {
    initCapacitor()

    let topInset = 0
    let bottomInset = 0
    let leftInset = 0
    let rightInset = 0
    let debounceTimer: NodeJS.Timeout | null = null

    const applySeparatorPadding = () => {
      // Aplicar padding a elementos con clase separator
      document.querySelectorAll('.separator').forEach((el) => {
        const element = el as HTMLElement
        const currentPadding = element.style.paddingTop
        const expectedPadding = `${topInset + 3}px`

        if (!currentPadding || currentPadding !== expectedPadding) {
          element.style.paddingTop = expectedPadding
        }
      })

      // Aplicar padding a elementos con clase separator-bottom
      document.querySelectorAll('.separator-bottom').forEach((el) => {
        const element = el as HTMLElement
        const currentPadding = element.style.paddingBottom
        const expectedPadding = `${bottomInset + 3}px`

        if (!currentPadding || currentPadding !== expectedPadding) {
          element.style.paddingBottom = expectedPadding
        }
      })

      // Aplicar padding a elementos con clase safe-area-top
      document.querySelectorAll('.safe-area-top').forEach((el) => {
        const element = el as HTMLElement
        element.style.paddingTop = `${topInset}px`
      })

      // Aplicar padding a elementos con clase safe-area-bottom
      document.querySelectorAll('.safe-area-bottom').forEach((el) => {
        const element = el as HTMLElement
        element.style.paddingBottom = `${bottomInset}px`
      })

      // Aplicar padding a elementos con clase safe-area-x
      document.querySelectorAll('.safe-area-x').forEach((el) => {
        const element = el as HTMLElement
        element.style.paddingLeft = `${leftInset}px`
        element.style.paddingRight = `${rightInset}px`
      })

      // Aplicar padding a elementos con clase safe-area
      document.querySelectorAll('.safe-area').forEach((el) => {
        const element = el as HTMLElement
        element.style.paddingTop = `${topInset}px`
        element.style.paddingBottom = `${bottomInset}px`
        element.style.paddingLeft = `${leftInset}px`
        element.style.paddingRight = `${rightInset}px`
      })
    }

    const debouncedApplySeparator = () => {
      if (debounceTimer) {
        clearTimeout(debounceTimer)
      }
      debounceTimer = setTimeout(() => {
        applySeparatorPadding()
      }, 50)
    }

    // Obtener safe area insets
    ;(async function () {
      const insets = await applySafeAreaInsets()
      
      topInset = insets.top
      bottomInset = insets.bottom
      leftInset = insets.left
      rightInset = insets.right

      console.log('✅ Top Inset:', topInset)
      console.log('✅ Bottom Inset:', bottomInset)
      console.log('✅ Left Inset:', leftInset)
      console.log('✅ Right Inset:', rightInset)

      applySeparatorPadding()

      // Re-aplicar después de un delay para asegurar que se aplica
      setTimeout(() => {
        applySeparatorPadding()
      }, 500)
    })()

    // Observar cambios en el DOM para re-aplicar safe areas
    const observer = new MutationObserver(() => {
      if (topInset > 0 || bottomInset > 0 || leftInset > 0 || rightInset > 0) {
        debouncedApplySeparator()
      }
    })

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    })

    return () => {
      observer.disconnect()
      if (debounceTimer) {
        clearTimeout(debounceTimer)
      }
    }
  }, [])

  return null
}

