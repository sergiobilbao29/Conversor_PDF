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
    <div className="min-h-screen gradient-hero pdf-watermark flex flex-col overflow-hidden">
      <header className="sticky top-0 z-50 glass-effect border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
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
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>{t.about.title}</SheetTitle>
                  <SheetDescription>{t.about.version}</SheetDescription>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-medium">{t.about.features}</h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• {t.about.feature1}</li>
                      <li>• {t.about.feature2}</li>
                      <li>• {t.about.feature3}</li>
                      <li>• {t.about.feature4}</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-medium">{t.about.privacy}</h3>
                    <p className="text-sm text-muted-foreground">{t.about.privacyText}</p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6 relative z-10">
        <FileConverter />
      </main>

      {/* Ad Space Placeholder */}
      <div className="border-t glass-effect">
        <div className="container mx-auto px-4 py-3">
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
