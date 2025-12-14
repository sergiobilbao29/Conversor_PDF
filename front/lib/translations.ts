export type Language = "es" | "en"

export const translations = {
  es: {
    // Welcome Screen
    welcome: {
      title: "PDFConvert",
      skip: "Saltar",
      heroTitle: "Convierte archivos a PDF",
      heroDescription: "Transforma imágenes y documentos a PDF de forma rápida, fácil y gratuita",
      feature1: "Imágenes a PDF",
      feature2: "Múltiples formatos",
      feature3: "Fácil de usar",
      feature4: "100% Gratis",
      ctaButton: "Comenzar ahora",
    },
    // Header
    header: {
      appName: "PDFConvert",
      donate: "Donar",
      about: "Acerca de",
      language: "Idioma",
    },
    // Converter
    converter: {
      toPdf: "A PDF",
      fromPdf: "Desde PDF",
      outputFormat: "Formato de salida:",
      selectFormat: "Selecciona un formato",
      dragFiles: "Arrastra archivos aquí",
      dropFiles: "Suelta los archivos aquí",
      clickToSelect: "o haz clic para seleccionar",
      supportsToPdf: "Soporta: JPG, PNG, GIF, WebP, BMP, Word, Excel, PowerPoint",
      supportsFromPdf: "Soporta: PDF",
      maxSize: "Tamaño máximo:",
      perFile: "por archivo",
      selectedFiles: "Archivos seleccionados",
      clearAll: "Limpiar todo",
      converting: "Convirtiendo...",
      convertToPdf: "Convertir a PDF",
      convertTo: "Convertir a",
      conversionComplete: "Conversión completada!",
      convertingImages: "Convirtiendo imágenes...",
      convertingFile: "Convirtiendo",
      excelNote: "Nota sobre conversión a Excel",
      excelDescription:
        "La conversión a Excel solo funciona con PDFs que contienen tablas. Si tu PDF tiene solo texto, usa Word (.docx) o Texto (.txt) en su lugar.",
    },
    // Tips
    tips: {
      title: "Consejos rápidos",
      toPdf1: "Puedes seleccionar múltiples archivos a la vez",
      toPdf2: "Las imágenes se convierten localmente en tu dispositivo",
      toPdf3: "Los documentos Word/Excel/PPT se convierten en la nube de forma segura",
      toPdf4: "El PDF se descargará automáticamente cuando esté listo",
      fromPdf1: "Selecciona archivos PDF para convertir",
      fromPdf2: "Elige el formato de salida deseado (Word, Excel, imagen, etc.)",
      fromPdf3: "Para Excel: el PDF debe contener tablas, sino usa Word o Texto",
      fromPdf4: "Los archivos se descargarán automáticamente",
    },
    // About
    about: {
      title: "Acerca de",
      version: "PDFConvert v1.0",
      features: "Características",
      feature1: "Convierte imágenes a PDF",
      feature2: "Múltiples archivos a la vez",
      feature3: "Procesamiento local seguro",
      feature4: "100% gratuito",
      privacy: "Privacidad",
      privacyText: "Tus archivos se procesan de forma segura. No se guarda ningún archivo en nuestros servidores durante el procesamiento.",
      adSpace: "Espacio para AdMob",
    },
    // Donate
    donate: {
      title: "Apoya este proyecto",
      description:
        "Si te gusta esta aplicación y te resulta útil, considera hacer una donación para apoyar su desarrollo.",
      supportText: "Tu apoyo ayuda a mantener esta aplicación gratuita y sin anuncios intrusivos.",
      amount: "Monto de donación (USD)",
      customAmount: "Monto personalizado",
      minAmount: "El monto mínimo es $1 USD",
      donateButton: "Donar",
      securePayment:
        "Tu pago se procesará de forma segura a través de Stripe o Link. Serás redirigido a una página de pago segura.",
      thankYou: "¡Gracias por tu apoyo!",
      cancel: "Cancelar",
    },
    // Errors
    errors: {
      title: "Error de conversión",
      accept: "Aceptar",
      fileTooLarge: "Los siguientes archivos exceden el tamaño máximo de",
      invalidFormat: "Los siguientes archivos tienen un formato no soportado:",
      conversionError: "Error al convertir archivos:",
      continuingWithOthers: "Continuando con los demás archivos...",
    },
    // Download
    download: {
      title: "Descargar archivo",
      message: "¿Deseas descargar el archivo?",
      confirm: "Descargar",
      cancel: "Cancelar",
      successTitle: "¡Archivo guardado!",
      successMessage: "El archivo se guardó correctamente",
      open: "Abrir",
      locationTitle: "Ubicación del archivo",
    },
  },
  en: {
    // Welcome Screen
    welcome: {
      title: "PDFConvert",
      skip: "Skip",
      heroTitle: "Convert files to PDF",
      heroDescription: "Transform images and documents to PDF quickly, easily and for free",
      feature1: "Images to PDF",
      feature2: "Multiple formats",
      feature3: "Easy to use",
      feature4: "100% Free",
      ctaButton: "Get started now",
    },
    // Header
    header: {
      appName: "PDFConvert",
      donate: "Donate",
      about: "About",
      language: "Language",
    },
    // Converter
    converter: {
      toPdf: "To PDF",
      fromPdf: "From PDF",
      outputFormat: "Output format:",
      selectFormat: "Select a format",
      dragFiles: "Drag files here",
      dropFiles: "Drop files here",
      clickToSelect: "or click to select",
      supportsToPdf: "Supports: JPG, PNG, GIF, WebP, BMP, Word, Excel, PowerPoint",
      supportsFromPdf: "Supports: PDF",
      maxSize: "Maximum size:",
      perFile: "per file",
      selectedFiles: "Selected files",
      clearAll: "Clear all",
      converting: "Converting...",
      convertToPdf: "Convert to PDF",
      convertTo: "Convert to",
      conversionComplete: "Conversion complete!",
      convertingImages: "Converting images...",
      convertingFile: "Converting",
      excelNote: "Note about Excel conversion",
      excelDescription:
        "Excel conversion only works with PDFs containing tables. If your PDF has only text, use Word (.docx) or Text (.txt) instead.",
    },
    // Tips
    tips: {
      title: "Quick tips",
      toPdf1: "You can select multiple files at once",
      toPdf2: "Images are converted locally on your device",
      toPdf3: "Word/Excel/PPT documents are securely converted in the cloud",
      toPdf4: "The PDF will download automatically when ready",
      fromPdf1: "Select PDF files to convert",
      fromPdf2: "Choose the desired output format (Word, Excel, image, etc.)",
      fromPdf3: "For Excel: the PDF must contain tables, otherwise use Word or Text",
      fromPdf4: "Files will download automatically",
    },
    // About
    about: {
      title: "About",
      version: "PDFConvert v1.0",
      features: "Features",
      feature1: "Convert images to PDF",
      feature2: "Multiple files at once",
      feature3: "Secure local processing",
      feature4: "100% free",
      privacy: "Privacy",
      privacyText: "Your files are processed securely. No files are stored on our servers during processing.",
      adSpace: "AdMob space",
    },
    // Donate
    donate: {
      title: "Support this project",
      description: "If you like this app and find it useful, consider making a donation to support its development.",
      supportText: "Your support helps keep this app free and without intrusive ads.",
      amount: "Donation amount (USD)",
      customAmount: "Custom amount",
      minAmount: "Minimum amount is $1 USD",
      donateButton: "Donate",
      securePayment:
        "Your payment will be processed securely through Stripe or Link. You will be redirected to a secure payment page.",
      thankYou: "Thank you for your support!",
      cancel: "Cancel",
    },
    // Errors
    errors: {
      title: "Conversion error",
      accept: "Accept",
      fileTooLarge: "The following files exceed the maximum size of",
      invalidFormat: "The following files have an unsupported format:",
      conversionError: "Error converting files:",
      continuingWithOthers: "Continuing with other files...",
    },
    // Download
    download: {
      title: "Download file",
      message: "Do you want to download the file?",
      confirm: "Download",
      cancel: "Cancel",
      successTitle: "File saved!",
      successMessage: "The file was saved successfully",
      open: "Open",
      locationTitle: "File location",
    },
  },
}

export function getTranslation(lang: Language) {
  return translations[lang]
}
