"use client"
import { Button } from "@/components/ui/button"
import { FileConverter } from "@/components/file-converter"
import { DonateButton } from "@/components/donate-button"
import { Menu, Info, Globe } from "lucide-react"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useLanguage } from "@/lib/language-context"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Image from "next/image"

export function ConverterScreen() {
  const { t, language, setLanguage } = useLanguage()

  return (
    <div className="min-h-screen-safe gradient-hero pdf-watermark flex flex-col overflow-hidden">
      <header className="sticky top-0 z-50 glass-effect border-b safe-area-top">
        <div className="container mx-auto px-4 safe-area-x h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="PDFConvert" width={32} height={32} className="rounded-lg" />
            <span className="font-semibold text-lg">{t.header.appName}</span>
          </div>

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Globe className="w-4 h-4" />
                  <span className="hidden sm:inline">{language === "es" ? "Español" : "English"}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage("es")} className="cursor-pointer">
                  🇪🇸 Español
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("en")} className="cursor-pointer">
                  🇺🇸 English
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DonateButton />

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent className="overflow-y-auto">
                <div className="flex flex-col h-full">
                  <SheetHeader className="pt-12 pb-6 border-b">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
                        <Image src="/logo.png" alt="PDFConvert" width={28} height={28} className="rounded-lg" />
                      </div>
                      <div className="flex-1">
                        <SheetTitle className="text-2xl">{t.about.title}</SheetTitle>
                        <SheetDescription className="text-xs mt-1">{t.about.version}</SheetDescription>
                      </div>
                    </div>
                  </SheetHeader>
                  
                  <div className="flex-1 px-4 py-6 space-y-8 overflow-y-auto">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-6 bg-primary rounded-full"></div>
                        <h3 className="font-semibold text-lg">{t.about.features}</h3>
                      </div>
                      <ul className="space-y-3 pl-3">
                        <li className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-primary text-xs font-bold">✓</span>
                          </div>
                          <span className="text-sm text-muted-foreground leading-relaxed">{t.about.feature1}</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-primary text-xs font-bold">✓</span>
                          </div>
                          <span className="text-sm text-muted-foreground leading-relaxed">{t.about.feature2}</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-primary text-xs font-bold">✓</span>
                          </div>
                          <span className="text-sm text-muted-foreground leading-relaxed">{t.about.feature3}</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-primary text-xs font-bold">✓</span>
                          </div>
                          <span className="text-sm text-muted-foreground leading-relaxed">{t.about.feature4}</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="space-y-3 pt-4 border-t">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-6 bg-primary rounded-full"></div>
                        <h3 className="font-semibold text-lg">{t.about.privacy}</h3>
                      </div>
                      <div className="pl-3">
                        <p className="text-sm text-muted-foreground leading-relaxed">{t.about.privacyText}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 safe-area-x py-6 relative z-10">
        <FileConverter />
      </main>

      {/* Ad Space Placeholder */}
      <div className="border-t glass-effect safe-area-bottom">
        <div className="container mx-auto px-4 safe-area-x py-3">
          <div className="bg-muted/50 border border-dashed rounded-lg h-16 flex items-center justify-center">
            <p className="text-xs text-muted-foreground flex items-center gap-2">
              <Info className="w-4 h-4" />
              {t.about.adSpace}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
