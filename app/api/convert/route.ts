import { type NextRequest, NextResponse } from "next/server"

const CLOUDCONVERT_API_KEY =
  process.env.CLOUDCONVERT_API_KEY ||
  "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiMGZiNGY1ZDZiYzNkMDhiMzc2NDIwYjZmZTRkZGFhOTU4OWQ3YWIxOTMyNWNhYzNmYzFiMzA2MzBmODM1YjE2NDQzMjA0MWRiZTk4ODkxYmIiLCJpYXQiOjE3NjEwNjkwNDkuODc4NzE1LCJuYmYiOjE3NjEwNjkwNDkuODc4NzE2LCJleHAiOjQ5MTY3NDI2NDkuODcwMTQ0LCJzdWIiOiI3MzI1MTYwNiIsInNjb3BlcyI6WyJ1c2VyLnJlYWQiLCJ0YXNrLnJlYWQiLCJ0YXNrLndyaXRlIl19.od1Us2BCjVJXOYDg_73XI2uYrQKwpOY4oJ825xI2igvn3ANCjBh3T9lnFNRXLa-BmlKceKORfonhntSP0cELG2mMeFhfhC_0M888eec5tDpOkGIZteLZNe15Z5xwSTlDIcmBg3wzwzwlB1HyRRk5BgkXImtrInqfuwl4yDQj9fG_ujlZUahPQEP17CCUmJihzEnYRQdDtWtCZoQwMOb1SnOd1vkD3k-0Lj1044prSKH8KBSkcPhdn7IevFq9hHuibqCX2ZLTxHJLqLjnLTxHWcWnN9WOt-2phc-R_DSmMIOcP6LMhIlRPooAEd79aBtbHvTTZzHMn0KERFqLsNSizmnoa1XksKyFsE1pZMUrHkTfcWavelaJSc9jFN5izSXftm5UargfnSFugVeTqP9U4Yislg7yb1GEekPEKKkqFyTvklizcoxVo6OuOasTTkfczMkf_NFM2XGs6_nEJ_BYFlzrxnLCbNdwLR65oS7rmUvyjrGwxbNnlwpR6yCcK_oXnO_nbCRMpTMvYpsxMtwCW1eyZC6yevo3sXvNKWJtV8BnWh6r8h0dwnLtjGn_23jghPB6_WbssOHA7x1seP5BH29-hqt-gF7JYzhmhNK-wZ3YJHhKvBnhNnsXkH4HzZA_dLDteVKvZQqBOoSFnMFH5ILd1UYH5XM37n1YjihH3sA"

const API_BASE_URL = "https://api.cloudconvert.com/v2"

const MAX_FILE_SIZE = 100 * 1024 * 1024 // 100MB

const SUPPORTED_INPUT_FORMATS = [
  "pdf",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "ppt",
  "pptx",
  "txt",
  "jpg",
  "jpeg",
  "png",
  "gif",
  "webp",
  "bmp",
]

const SUPPORTED_OUTPUT_FORMATS = ["pdf", "docx", "doc", "xlsx", "pptx", "jpg", "png", "txt", "html"]

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const outputFormat = formData.get("outputFormat") as string

    if (!file) {
      return NextResponse.json({ error: "No se proporcionó ningún archivo" }, { status: 400 })
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          error: "Archivo demasiado grande",
          details: `El archivo excede el tamaño máximo permitido de ${MAX_FILE_SIZE / 1024 / 1024}MB. Tu archivo tiene ${(file.size / 1024 / 1024).toFixed(2)}MB.`,
          code: "FILE_TOO_LARGE",
        },
        { status: 400 },
      )
    }

    const fileExtension = file.name.split(".").pop()?.toLowerCase()
    if (!fileExtension || !SUPPORTED_INPUT_FORMATS.includes(fileExtension)) {
      return NextResponse.json(
        {
          error: "Formato de archivo no soportado",
          details: `El formato .${fileExtension} no es compatible. Formatos soportados: ${SUPPORTED_INPUT_FORMATS.join(", ")}`,
          code: "UNSUPPORTED_FORMAT",
        },
        { status: 400 },
      )
    }

    if (!outputFormat || !SUPPORTED_OUTPUT_FORMATS.includes(outputFormat)) {
      return NextResponse.json(
        {
          error: "Formato de salida no válido",
          details: `El formato de salida "${outputFormat}" no es válido. Formatos soportados: ${SUPPORTED_OUTPUT_FORMATS.join(", ")}`,
          code: "INVALID_OUTPUT_FORMAT",
        },
        { status: 400 },
      )
    }

    if (!CLOUDCONVERT_API_KEY || CLOUDCONVERT_API_KEY === "") {
      return NextResponse.json(
        {
          error: "Servicio no configurado",
          details: "La API de conversión no está configurada correctamente. Por favor contacta al administrador.",
          code: "API_KEY_MISSING",
        },
        { status: 500 },
      )
    }

    console.log("[v0] Starting conversion:", file.name, "to", outputFormat)

    // Paso 1: Crear el job de conversión
    const jobResponse = await fetch(`${API_BASE_URL}/jobs`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${CLOUDCONVERT_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        tasks: {
          "upload-file": {
            operation: "import/upload",
          },
          "convert-file": {
            operation: "convert",
            input: "upload-file",
            output_format: outputFormat,
          },
          "export-file": {
            operation: "export/url",
            input: "convert-file",
          },
        },
      }),
    })

    if (!jobResponse.ok) {
      const errorData = await jobResponse.json()
      if (jobResponse.status === 401 || jobResponse.status === 403) {
        return NextResponse.json(
          {
            error: "Error de autenticación",
            details: "La API key de CloudConvert no es válida o no tiene los permisos necesarios.",
            code: "AUTH_ERROR",
          },
          { status: 500 },
        )
      }
      throw new Error(`Error creating job: ${JSON.stringify(errorData)}`)
    }

    const jobData = await jobResponse.json()
    const job = jobData.data
    console.log("[v0] Job created:", job.id)

    // Paso 2: Obtener el task de upload y su URL
    const uploadTask = job.tasks.find((task: any) => task.name === "upload-file")
    if (!uploadTask || !uploadTask.result?.form) {
      throw new Error("No se pudo obtener la URL de upload")
    }

    const uploadUrl = uploadTask.result.form.url
    const uploadParameters = uploadTask.result.form.parameters

    console.log("[v0] Upload URL obtained, uploading file...")

    // Paso 3: Subir el archivo usando FormData
    const uploadFormData = new FormData()

    // Agregar todos los parámetros requeridos por CloudConvert
    Object.entries(uploadParameters).forEach(([key, value]) => {
      uploadFormData.append(key, value as string)
    })

    // Agregar el archivo
    uploadFormData.append("file", file)

    // Subir el archivo
    const uploadResponse = await fetch(uploadUrl, {
      method: "POST",
      body: uploadFormData,
    })

    if (!uploadResponse.ok) {
      throw new Error(`Error uploading file: ${uploadResponse.statusText}`)
    }

    console.log("[v0] File uploaded successfully, waiting for conversion...")

    // Paso 4: Esperar a que el job se complete (polling)
    let completedJob = null
    let attempts = 0
    const maxAttempts = 60 // 60 intentos = 1 minuto máximo

    while (attempts < maxAttempts) {
      await new Promise((resolve) => setTimeout(resolve, 1000)) // Esperar 1 segundo

      const statusResponse = await fetch(`${API_BASE_URL}/jobs/${job.id}`, {
        headers: {
          Authorization: `Bearer ${CLOUDCONVERT_API_KEY}`,
        },
      })

      if (!statusResponse.ok) {
        throw new Error("Error checking job status")
      }

      const statusData = await statusResponse.json()
      completedJob = statusData.data

      if (completedJob.status === "finished") {
        console.log("[v0] Job completed successfully")
        break
      } else if (completedJob.status === "error") {
        const errorTask = completedJob.tasks.find((task: any) => task.status === "error")
        let errorMessage = "Error al convertir el archivo"
        let errorCode = "UNKNOWN_ERROR"

        if (errorTask) {
          errorMessage = errorTask.message || errorMessage
          errorCode = errorTask.code || errorCode
        }

        if (errorCode === "UNKNOWN_ERROR" && errorMessage.includes("No tables were found")) {
          return NextResponse.json(
            {
              error: "No se puede convertir a Excel",
              details:
                "El PDF no contiene tablas. Para convertir a Excel, el PDF debe tener datos en formato de tabla.\n\nSugerencias:\n• Convierte a Word (.docx) para preservar el formato del texto\n• Convierte a Texto (.txt) para extraer solo el contenido\n• Convierte a HTML para mantener la estructura",
              code: "NO_TABLES_FOUND",
            },
            { status: 400 },
          )
        }

        if (errorCode === "INPUT_TASK_FAILED") {
          return NextResponse.json(
            {
              error: "Error en el archivo de entrada",
              details:
                "El archivo no pudo ser procesado. Esto puede ocurrir si:\n• El archivo está corrupto o dañado\n• El formato no es compatible con la conversión solicitada\n• El archivo está protegido con contraseña\n\nIntenta con otro archivo o formato de salida diferente.",
              code: "INPUT_TASK_FAILED",
            },
            { status: 400 },
          )
        }

        if (errorCode === "CONVERSION_FAILED") {
          return NextResponse.json(
            {
              error: "Error en la conversión",
              details: `No se pudo completar la conversión: ${errorMessage}\n\nIntenta con un formato de salida diferente o verifica que el archivo sea válido.`,
              code: "CONVERSION_FAILED",
            },
            { status: 400 },
          )
        }

        // Generic error response
        return NextResponse.json(
          {
            error: "Error al convertir el archivo",
            details: `${errorMessage}\n\nCódigo de error: ${errorCode}`,
            code: errorCode,
          },
          { status: 400 },
        )
      }

      attempts++
    }

    if (!completedJob || completedJob.status !== "finished") {
      return NextResponse.json(
        {
          error: "Tiempo de espera agotado",
          details:
            "La conversión está tomando más tiempo del esperado. Esto puede ocurrir con archivos grandes o complejos.\n\nSugerencias:\n• Intenta con un archivo más pequeño\n• Simplifica el documento antes de convertir\n• Intenta nuevamente en unos momentos",
          code: "TIMEOUT",
        },
        { status: 408 },
      )
    }

    // Paso 5: Obtener el archivo convertido
    const exportTask = completedJob.tasks.find((task: any) => task.name === "export-file")

    if (!exportTask || !exportTask.result?.files || exportTask.result.files.length === 0) {
      throw new Error("No se pudo obtener el archivo convertido")
    }

    const fileUrl = exportTask.result.files[0].url
    const fileName = exportTask.result.files[0].filename

    console.log("[v0] Downloading converted file:", fileName)

    const fileResponse = await fetch(fileUrl)

    if (!fileResponse.ok) {
      throw new Error("Error al descargar el archivo convertido")
    }

    const fileBlob = await fileResponse.blob()

    console.log("[v0] Conversion successful:", fileName)

    return new NextResponse(fileBlob, {
      headers: {
        "Content-Type": fileResponse.headers.get("Content-Type") || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "X-File-Name": fileName,
      },
    })
  } catch (error) {
    console.error("[v0] Error en la conversión:", error)
    return NextResponse.json(
      {
        error: "Error al convertir el archivo",
        details:
          error instanceof Error
            ? error.message
            : "Ocurrió un error inesperado durante la conversión. Por favor intenta nuevamente.",
        code: "INTERNAL_ERROR",
      },
      { status: 500 },
    )
  }
}
