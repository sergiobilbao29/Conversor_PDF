"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Download } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

interface DownloadDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  fileName: string
  onConfirm: () => void
}

export function DownloadDialog({ open, onOpenChange, fileName, onConfirm }: DownloadDialogProps) {
  const { t } = useLanguage()

  const handleConfirm = () => {
    onConfirm()
    onOpenChange(false)
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Download className="w-6 h-6 text-primary" />
            </div>
            <AlertDialogTitle className="text-xl">
              {t.download?.title || "Descargar archivo"}
            </AlertDialogTitle>
          </div>
          <AlertDialogDescription className="text-base text-left pt-2">
            {t.download?.message || "¿Deseas descargar el archivo?"}
            <br />
            <span className="font-semibold text-foreground mt-2 block">{fileName}</span>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-row gap-2 sm:gap-0">
          <AlertDialogCancel className="flex-1">
            {t.download?.cancel || "Cancelar"}
          </AlertDialogCancel>
          <AlertDialogAction onClick={handleConfirm} className="flex-1">
            {t.download?.confirm || "Descargar"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}



