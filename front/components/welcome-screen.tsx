"use client"

import { Button } from "@/components/ui/button"
import { FileText, ImageIcon, FileSpreadsheet, Presentation, ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import Image from "next/image"

interface WelcomeScreenProps {
  onGetStarted: () => void
  onSkip: () => void
}

export function WelcomeScreen({ onGetStarted, onSkip }: WelcomeScreenProps) {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen-safe gradient-hero pdf-watermark flex flex-col overflow-hidden">
      {/* Header */}
      <header className="p-4 safe-area-top safe-area-x flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <Image src="/logo.png" alt="PDFConvert" width={32} height={32} className="rounded-lg" />
          <span className="font-semibold text-lg">{t.welcome.title}</span>
        </div>
        <Button variant="ghost" onClick={onSkip}>
          {t.welcome.skip}
        </Button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-20 safe-area-x safe-area-bottom relative z-10">
        <div className="max-w-md w-full space-y-8 text-center">
          {/* Hero Icon */}
          <div className="relative mx-auto w-32 h-32">
            <div className="absolute inset-0 bg-accent/20 rounded-3xl rotate-6 animate-pulse"></div>
            <div
              className="absolute inset-0 bg-primary/20 rounded-3xl -rotate-6 animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
            <div className="relative animated-gradient rounded-3xl w-full h-full flex items-center justify-center shadow-2xl">
              <Image src="/logo.png" alt="PDFConvert" width={64} height={64} className="rounded-xl" />
            </div>
          </div>

          {/* Title */}
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-balance leading-tight">{t.welcome.heroTitle}</h1>
            <p className="text-lg text-muted-foreground text-balance">{t.welcome.heroDescription}</p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="glass-effect rounded-xl p-4 space-y-2 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <div className="w-10 h-10 gradient-primary-soft rounded-lg flex items-center justify-center">
                <ImageIcon className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm font-medium text-left">{t.welcome.feature1}</p>
            </div>
            <div className="glass-effect rounded-xl p-4 space-y-2 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <div className="w-10 h-10 gradient-primary-soft rounded-lg flex items-center justify-center">
                <FileSpreadsheet className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm font-medium text-left">{t.welcome.feature2}</p>
            </div>
            <div className="glass-effect rounded-xl p-4 space-y-2 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <div className="w-10 h-10 gradient-primary-soft rounded-lg flex items-center justify-center">
                <Presentation className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm font-medium text-left">{t.welcome.feature3}</p>
            </div>
            <div className="glass-effect rounded-xl p-4 space-y-2 shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <div className="w-10 h-10 gradient-primary-soft rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm font-medium text-left">{t.welcome.feature4}</p>
            </div>
          </div>

          {/* CTA Button */}
          <Button
            size="lg"
            className="w-full text-base h-14 rounded-xl animated-gradient shadow-lg hover:shadow-xl transition-all hover:scale-105"
            onClick={onGetStarted}
          >
            {t.welcome.ctaButton}
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </main>
    </div>
  )
}
