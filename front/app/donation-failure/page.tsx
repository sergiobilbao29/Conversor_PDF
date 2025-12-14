"use client"

import { useRouter } from "next/navigation"
import { XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DonationFailurePage() {
  const router = useRouter()

  return (
    <div className="min-h-screen-safe flex items-center justify-center p-4 safe-area">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <XCircle className="w-20 h-20 text-red-500" />
        </div>
        <h1 className="text-3xl font-bold">Pago cancelado</h1>
        <p className="text-muted-foreground">
          Tu donación no pudo ser procesada. Si deseas intentarlo nuevamente, puedes volver a la aplicación.
        </p>
        <Button onClick={() => router.push("/")} size="lg">
          Volver a la aplicación
        </Button>
      </div>
    </div>
  )
}
