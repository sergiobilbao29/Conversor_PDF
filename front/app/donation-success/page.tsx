"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export default function DonationSuccessPage() {
  const router = useRouter()
  const { t } = useLanguage()

  useEffect(() => {
    // Opcional: redirigir automáticamente después de 5 segundos
    const timer = setTimeout(() => {
      router.push("/")
    }, 5000)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <div className="min-h-screen-safe flex items-center justify-center p-4 safe-area">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <CheckCircle className="w-20 h-20 text-green-500" />
        </div>
        <h1 className="text-3xl font-bold">{t.donate.thankYou}</h1>
        <p className="text-muted-foreground">
          Tu donación ha sido procesada exitosamente. Gracias por apoyar PDFConvert!
        </p>
        <Button onClick={() => router.push("/")} size="lg">
          Volver a la aplicación
        </Button>
      </div>
    </div>
  )
}
