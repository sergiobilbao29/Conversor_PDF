"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload, FileText, X, Download, Loader2, ArrowLeftRight, AlertCircle } from "lucide-react"
import { useDropzone } from "react-dropzone"
import { jsPDF } from "jspdf"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { ErrorDialog } from "@/components/error-dialog"
import { useLanguage } from "@/lib/language-context"

interface FileWithPreview extends File {
  preview?: string
}

const MAX_FILE_SIZE = 100 * 1024 * 1024 // 100MB

export function FileConverter() {
  const { t } = useLanguage()
  const [files, setFiles] = useState<FileWithPreview[]>([])
  const [converting, setConverting] = useState(false)
  const [conversionMode, setConversionMode] = useState<"to-pdf" | "from-pdf">("to-pdf")
  const [outputFormat, setOutputFormat] = useState<string>("docx")
  const [progress, setProgress] = useState(0)
  const [currentFile, setCurrentFile] = useState<string>("")
  const [error, setError] = useState<string>("")
  const [showErrorDialog, setShowErrorDialog] = useState(false)

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      try {
        setError("")

        const oversizedFiles = acceptedFiles.filter((file) => file.size > MAX_FILE_SIZE)
        if (oversizedFiles.length > 0) {
          const errorMsg = `${t.errors.fileTooLarge} ${MAX_FILE_SIZE / 1024 / 1024}MB:\n\n${oversizedFiles.map((f) => `• ${f.name} (${(f.size / 1024 / 1024).toFixed(2)}MB)`).join("\n")}`
          setError(errorMsg)
          setShowErrorDialog(true)
          return
        }

        const invalidFiles = acceptedFiles.filter((file) => {
          const extension = file.name.split(".").pop()?.toLowerCase()
          if (conversionMode === "to-pdf") {
            return ![
              "png",
              "jpg",
              "jpeg",
              "gif",
              "webp",
              "bmp",
              "doc",
              "docx",
              "xls",
              "xlsx",
              "ppt",
              "pptx",
              "txt",
            ].includes(extension || "")
          } else {
            return extension !== "pdf"
          }
        })

        if (invalidFiles.length > 0) {
          const errorMsg = `${t.errors.invalidFormat}\n\n${invalidFiles.map((f) => `• ${f.name}`).join("\n")}`
          setError(errorMsg)
          setShowErrorDialog(true)
          return
        }

        const newFiles = acceptedFiles.map((file) => {
          const fileWithPreview = file as FileWithPreview
          if (file.type.startsWith("image/")) {
            fileWithPreview.preview = URL.createObjectURL(file)
          }
          return fileWithPreview
        })
        setFiles((prev) => [...prev, ...newFiles])
      } catch (err) {
        console.error("[v0] Error in onDrop:", err)
        setError(t.errors.conversionError)
        setShowErrorDialog(true)
      }
    },
    [conversionMode, t],
  )

  const convertToPDF = async () => {
    if (files.length === 0) return

    setConverting(true)
    setProgress(0)
    setError("")

    try {
      const imageFiles = files.filter((f) => f.type.startsWith("image/"))
      const documentFiles = files.filter((f) => !f.type.startsWith("image/"))

      if (imageFiles.length > 0) {
        setCurrentFile(t.converter.convertingImages)
        const pdf = new jsPDF()
        let isFirstPage = true

        for (let i = 0; i < imageFiles.length; i++) {
          const file = imageFiles[i]
          try {
            const img = new Image()
            img.crossOrigin = "anonymous"
            img.src = file.preview!

            await new Promise((resolve, reject) => {
              img.onload = () => {
                try {
                  if (!isFirstPage) {
                    pdf.addPage()
                  }
                  isFirstPage = false

                  const imgWidth = img.width
                  const imgHeight = img.height
                  const pdfWidth = pdf.internal.pageSize.getWidth()
                  const pdfHeight = pdf.internal.pageSize.getHeight()

                  const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)
                  const width = imgWidth * ratio
                  const height = imgHeight * ratio
                  const x = (pdfWidth - width) / 2
                  const y = (pdfHeight - height) / 2

                  pdf.addImage(img, "JPEG", x, y, width, height)
                  setProgress(((i + 1) / files.length) * 50)
                  resolve(null)
                } catch (err) {
                  reject(err)
                }
              }
              img.onerror = () => reject(new Error(`Failed to load image: ${file.name}`))
            })
          } catch (imgError) {
            console.error(`[v0] Error processing image ${file.name}:`, imgError)
            throw new Error(`Error processing image ${file.name}`)
          }
        }

        pdf.save("imagenes-convertidas.pdf")
      }

      if (documentFiles.length > 0) {
        for (let i = 0; i < documentFiles.length; i++) {
          const file = documentFiles[i]
          setCurrentFile(`${t.converter.convertingFile} ${file.name}...`)

          try {
            const result = await convertWithCloudConvert(file, "pdf")

            const url = URL.createObjectURL(result.blob)
            const link = document.createElement("a")
            link.href = url
            link.download = result.fileName
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            URL.revokeObjectURL(url)

            setProgress(50 + ((i + 1) / documentFiles.length) * 50)
          } catch (fileError) {
            const errorMessage = fileError instanceof Error ? fileError.message : "Error desconocido"
            console.error(`[v0] Error converting ${file.name}:`, errorMessage)

            if (documentFiles.length === 1) {
              throw fileError
            } else {
              setError(`${t.errors.conversionError}\n\n${errorMessage}\n\n${t.errors.continuingWithOthers}`)
              setShowErrorDialog(true)
              setProgress(50 + ((i + 1) / documentFiles.length) * 50)
            }
          }
        }
      }

      files.forEach((file) => {
        if (file.preview) {
          URL.revokeObjectURL(file.preview)
        }
      })
      setFiles([])
      setProgress(100)
      setCurrentFile(t.converter.conversionComplete)

      setTimeout(() => {
        setProgress(0)
        setCurrentFile("")
      }, 2000)
    } catch (error) {
      console.error("[v0] Error converting to PDF:", error)
      const errorMessage = error instanceof Error ? error.message : "Error desconocido"
      setError(`${t.errors.conversionError}\n\n${errorMessage}`)
      setShowErrorDialog(true)
      setProgress(0)
      setCurrentFile("")
    } finally {
      setConverting(false)
    }
  }

  const convertFromPDF = async () => {
    if (files.length === 0) return

    setConverting(true)
    setProgress(0)
    setError("")

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        setCurrentFile(`${t.converter.convertingFile} ${file.name}...`)

        try {
          const result = await convertWithCloudConvert(file, outputFormat)

          const url = URL.createObjectURL(result.blob)
          const link = document.createElement("a")
          link.href = url
          link.download = result.fileName
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
          URL.revokeObjectURL(url)

          setProgress(((i + 1) / files.length) * 100)
        } catch (fileError) {
          const errorMessage = fileError instanceof Error ? fileError.message : "Error desconocido"
          console.error(`[v0] Error converting ${file.name}:`, errorMessage)

          if (files.length === 1) {
            throw fileError
          } else {
            setError(`${t.errors.conversionError}\n\n${errorMessage}\n\n${t.errors.continuingWithOthers}`)
            setShowErrorDialog(true)
            setProgress(((i + 1) / files.length) * 100)
          }
        }
      }

      setFiles([])
      setProgress(100)
      setCurrentFile(t.converter.conversionComplete)

      setTimeout(() => {
        setProgress(0)
        setCurrentFile("")
      }, 2000)
    } catch (error) {
      console.error("[v0] Error converting from PDF:", error)
      const errorMessage = error instanceof Error ? error.message : "Error desconocido"
      setError(errorMessage)
      setShowErrorDialog(true)
      setProgress(0)
      setCurrentFile("")
    } finally {
      setConverting(false)
    }
  }

  const convertWithCloudConvert = async (file: File, format: string) => {
    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("outputFormat", format)

      const response = await fetch("/api/convert", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        let errorMessage = "Error al convertir el archivo"
        try {
          const error = await response.json()
          errorMessage = error.details || error.error || errorMessage
        } catch {
          errorMessage = `HTTP ${response.status}: ${response.statusText}`
        }
        throw new Error(errorMessage)
      }

      const blob = await response.blob()
      const fileName = response.headers.get("X-File-Name") || `converted.${format}`

      return { blob, fileName }
    } catch (err) {
      console.error("[v0] Error in convertWithCloudConvert:", err)
      if (err instanceof Error) {
        throw err
      }
      throw new Error("Network error or server unavailable")
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept:
      conversionMode === "to-pdf"
        ? {
            "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp"],
            "application/msword": [".doc"],
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
            "application/vnd.ms-excel": [".xls"],
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
            "application/vnd.ms-powerpoint": [".ppt"],
            "application/vnd.openxmlformats-officedocument.presentationml.presentation": [".pptx"],
            "text/plain": [".txt"],
          }
        : {
            "application/pdf": [".pdf"],
          },
    multiple: true,
    onDropRejected: (fileRejections) => {
      console.error("[v0] Files rejected:", fileRejections)
      const errorMsg = fileRejections
        .map((rejection) => `${rejection.file.name}: ${rejection.errors.map((e) => e.message).join(", ")}`)
        .join("\n")
      setError(`${t.errors.invalidFormat}\n\n${errorMsg}`)
      setShowErrorDialog(true)
    },
    onError: (err) => {
      console.error("[v0] Dropzone error:", err)
      setError(t.errors.conversionError)
      setShowErrorDialog(true)
    },
  })

  const removeFile = (index: number) => {
    try {
      setFiles((prev) => {
        const newFiles = [...prev]
        if (newFiles[index].preview) {
          URL.revokeObjectURL(newFiles[index].preview!)
        }
        newFiles.splice(index, 1)
        return newFiles
      })
      if (files.length === 1) {
        setError("")
      }
    } catch (err) {
      console.error("[v0] Error removing file:", err)
    }
  }

  const handleConvert = () => {
    try {
      if (conversionMode === "to-pdf") {
        convertToPDF()
      } else {
        convertFromPDF()
      }
    } catch (err) {
      console.error("[v0] Error starting conversion:", err)
      setError(t.errors.conversionError)
      setShowErrorDialog(true)
    }
  }

  const getSupportedFormats = () => {
    if (conversionMode === "to-pdf") {
      return t.converter.supportsToPdf
    }
    return t.converter.supportsFromPdf
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <ErrorDialog open={showErrorDialog} onOpenChange={setShowErrorDialog} message={error} />

      <Card className="p-6 gradient-card">
        <Tabs
          value={conversionMode}
          onValueChange={(v) => {
            setConversionMode(v as "to-pdf" | "from-pdf")
            setFiles([])
            setError("")
          }}
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="to-pdf" className="gap-2">
              <Upload className="w-4 h-4" />
              {t.converter.toPdf}
            </TabsTrigger>
            <TabsTrigger value="from-pdf" className="gap-2">
              <Download className="w-4 h-4" />
              {t.converter.fromPdf}
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {conversionMode === "from-pdf" && (
          <div className="mt-4">
            <label className="text-sm font-medium mb-2 block">{t.converter.outputFormat}</label>
            <Select value={outputFormat} onValueChange={setOutputFormat}>
              <SelectTrigger>
                <SelectValue placeholder={t.converter.selectFormat} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="docx">Word (.docx)</SelectItem>
                <SelectItem value="doc">Word 97-2003 (.doc)</SelectItem>
                <SelectItem value="xlsx">Excel (.xlsx)</SelectItem>
                <SelectItem value="pptx">PowerPoint (.pptx)</SelectItem>
                <SelectItem value="jpg">Imagen JPG</SelectItem>
                <SelectItem value="png">Imagen PNG</SelectItem>
                <SelectItem value="txt">Texto (.txt)</SelectItem>
                <SelectItem value="html">HTML</SelectItem>
              </SelectContent>
            </Select>
            {outputFormat === "xlsx" && (
              <Alert className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>{t.converter.excelNote}</AlertTitle>
                <AlertDescription>{t.converter.excelDescription}</AlertDescription>
              </Alert>
            )}
          </div>
        )}
      </Card>

      <Card className="p-8 gradient-card">
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
            isDragActive
              ? "border-primary bg-primary/10 scale-[1.02]"
              : "border-border hover:border-primary/50 hover:bg-muted/50"
          }`}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center shadow-lg">
              {conversionMode === "to-pdf" ? (
                <Upload className="w-8 h-8 text-primary-foreground" />
              ) : (
                <ArrowLeftRight className="w-8 h-8 text-primary-foreground" />
              )}
            </div>
            <div className="space-y-2">
              <p className="text-lg font-medium">{isDragActive ? t.converter.dropFiles : t.converter.dragFiles}</p>
              <p className="text-sm text-muted-foreground">{t.converter.clickToSelect}</p>
            </div>
            <p className="text-xs text-muted-foreground">{getSupportedFormats()}</p>
            <p className="text-xs text-muted-foreground">
              {t.converter.maxSize} {MAX_FILE_SIZE / 1024 / 1024}MB {t.converter.perFile}
            </p>
          </div>
        </div>
      </Card>

      {converting && (
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Loader2 className="w-5 h-5 animate-spin text-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium">{currentFile}</p>
                <Progress value={progress} className="mt-2" />
              </div>
            </div>
          </div>
        </Card>
      )}

      {files.length > 0 && !converting && (
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">
                {t.converter.selectedFiles} ({files.length})
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  files.forEach((file) => {
                    if (file.preview) {
                      URL.revokeObjectURL(file.preview)
                    }
                  })
                  setFiles([])
                  setError("")
                }}
              >
                {t.converter.clearAll}
              </Button>
            </div>

            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {files.map((file, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  {file.preview ? (
                    <img
                      src={file.preview || "/placeholder.svg"}
                      alt={file.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-muted rounded flex items-center justify-center">
                      <FileText className="w-6 h-6 text-muted-foreground" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(1)} KB</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeFile(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>

            <Button className="w-full h-12" size="lg" onClick={handleConvert} disabled={converting}>
              {converting ? (
                <>
                  <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                  {t.converter.converting}
                </>
              ) : (
                <>
                  <ArrowLeftRight className="mr-2 w-5 h-5" />
                  {conversionMode === "to-pdf"
                    ? t.converter.convertToPdf
                    : `${t.converter.convertTo} ${outputFormat.toUpperCase()}`}
                </>
              )}
            </Button>
          </div>
        </Card>
      )}

      <Card className="p-6 bg-muted/30">
        <h3 className="font-semibold mb-3">{t.tips.title}</h3>
        <ul className="text-sm text-muted-foreground space-y-2">
          {conversionMode === "to-pdf" ? (
            <>
              <li>• {t.tips.toPdf1}</li>
              <li>• {t.tips.toPdf2}</li>
              <li>• {t.tips.toPdf3}</li>
              <li>• {t.tips.toPdf4}</li>
            </>
          ) : (
            <>
              <li>• {t.tips.fromPdf1}</li>
              <li>• {t.tips.fromPdf2}</li>
              <li>• {t.tips.fromPdf3}</li>
              <li>• {t.tips.fromPdf4}</li>
            </>
          )}
        </ul>
      </Card>
    </div>
  )
}
