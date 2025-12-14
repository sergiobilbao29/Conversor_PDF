"use client"

import { useRouter } from "next/navigation"
import { Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DonationPendingPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen-safe flex items-center justify-center p-4 safe-area">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <Clock className="w-20 h-20 text-yellow-500" />
        </div>
        <h1 className="text-3xl font-bold">Pago pendiente</h1>
        <p className="text-muted-foreground">
          Tu donación está siendo procesada. Te notificaremos cuando se complete. Gracias por tu paciencia!
        </p>
        <Button onClick={() => router.push("/")} size="lg">
          Volver a la aplicación
        </Button>
      </div>
    </div>
  )
}
