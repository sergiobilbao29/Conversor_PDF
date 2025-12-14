import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'ngrok-skip-browser-warning'],
}));
app.use(express.json());

// Middleware para logging de requests
app.use((req, res, next) => {
  console.log(`[Backend] ${req.method} ${req.path}`);
  console.log(`[Backend] Headers:`, req.headers);
  next();
});

// Configurar multer para manejar archivos
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB
  },
});

// Constantes
const CLOUDCONVERT_API_KEY =
  process.env.CLOUDCONVERT_API_KEY ||
  "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiMGZiNGY1ZDZiYzNkMDhiMzc2NDIwYjZmZTRkZGFhOTU4OWQ3YWIxOTMyNWNhYzNmYzFiMzA2MzBmODM1YjE2NDQzMjA0MWRiZTk4ODkxYmIiLCJpYXQiOjE3NjEwNjkwNDkuODc4NzE1LCJuYmYiOjE3NjEwNjkwNDkuODc4NzE2LCJleHAiOjQ5MTY3NDI2NDkuODcwMTQ0LCJzdWIiOiI3MzI1MTYwNiIsInNjb3BlcyI6WyJ1c2VyLnJlYWQiLCJ0YXNrLnJlYWQiLCJ0YXNrLndyaXRlIl19.od1Us2BCjVJXOYDg_73XI2uYrQKwpOY4oJ825xI2igvn3ANCjBh3T9lnFNRXLa-BmlKceKORfonhntSP0cELG2mMeFhfhC_0M888eec5tDpOkGIZteLZNe15Z5xwSTlDIcmBg3wzwzwlB1HyRRk5BgkXImtrInqfuwl4yDQj9fG_ujlZUahPQEP17CCUmJihzEnYRQdDtWtCZoQwMOb1SnOd1vkD3k-0Lj1044prSKH8KBSkcPhdn7IevFq9hHuibqCX2ZLTxHJLqLjnLTxHWcWnN9WOt-2phc-R_DSmMIOcP6LMhIlRPooAEd79aBtbHvTTZzHMn0KERFqLsNSizmnoa1XksKyFsE1pZMUrHkTfcWavelaJSc9jFN5izSXftm5UargfnSFugVeTqP9U4Yislg7yb1GEekPEKKkqFyTvklizcoxVo6OuOasTTkfczMkf_NFM2XGs6_nEJ_BYFlzrxnLCbNdwLR65oS7rmUvyjrGwxbNnlwpR6yCcK_oXnO_nbCRMpTMvYpsxMtwCW1eyZC6yevo3sXvNKWJtV8BnWh6r8h0dwnLtjGn_23jghPB6_WbssOHA7x1seP5BH29-hqt-gF7JYzhmhNK-wZ3YJHhKvBnhNnsXkH4HzZA_dLDteVKvZQqBOoSFnMFH5ILd1UYH5XM37n1YjihH3sA";

const API_BASE_URL = "https://api.cloudconvert.com/v2";
const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB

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
];

const SUPPORTED_OUTPUT_FORMATS = ["pdf", "docx", "doc", "xlsx", "pptx", "jpg", "png", "txt", "html"];

// Manejar preflight requests
app.options('*', (req, res) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, ngrok-skip-browser-warning');
  res.sendStatus(200);
});

// Ruta de salud
app.get('/health', (req, res) => {
  console.log('[Backend] Health check requested');
  res.json({ status: 'ok', message: 'Backend funcionando correctamente' });
});

// Ruta raíz para verificar que el servidor está funcionando
app.get('/', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Conversor PDF Backend',
    endpoints: {
      health: '/health',
      convert: '/api/convert',
      donate: '/api/donate'
    }
  });
});

// Ruta de conversión
app.post('/api/convert', upload.single('file'), async (req, res) => {
  console.log('[Backend] /api/convert called');
  console.log('[Backend] File:', req.file ? req.file.originalname : 'No file');
  console.log('[Backend] Output format:', req.body.outputFormat);
  
  try {
    const file = req.file;
    const outputFormat = req.body.outputFormat;

    if (!file) {
      return res.status(400).json({ error: "No se proporcionó ningún archivo" });
    }

    if (file.size > MAX_FILE_SIZE) {
      return res.status(400).json({
        error: "Archivo demasiado grande",
        details: `El archivo excede el tamaño máximo permitido de ${MAX_FILE_SIZE / 1024 / 1024}MB. Tu archivo tiene ${(file.size / 1024 / 1024).toFixed(2)}MB.`,
        code: "FILE_TOO_LARGE",
      });
    }

    const fileExtension = file.originalname.split(".").pop()?.toLowerCase();
    if (!fileExtension || !SUPPORTED_INPUT_FORMATS.includes(fileExtension)) {
      return res.status(400).json({
        error: "Formato de archivo no soportado",
        details: `El formato .${fileExtension} no es compatible. Formatos soportados: ${SUPPORTED_INPUT_FORMATS.join(", ")}`,
        code: "UNSUPPORTED_FORMAT",
      });
    }

    if (!outputFormat || !SUPPORTED_OUTPUT_FORMATS.includes(outputFormat)) {
      return res.status(400).json({
        error: "Formato de salida no válido",
        details: `El formato de salida "${outputFormat}" no es válido. Formatos soportados: ${SUPPORTED_OUTPUT_FORMATS.join(", ")}`,
        code: "INVALID_OUTPUT_FORMAT",
      });
    }

    if (!CLOUDCONVERT_API_KEY || CLOUDCONVERT_API_KEY === "") {
      return res.status(500).json({
        error: "Servicio no configurado",
        details: "La API de conversión no está configurada correctamente. Por favor contacta al administrador.",
        code: "API_KEY_MISSING",
      });
    }

    console.log("[Backend] Starting conversion:", file.originalname, "to", outputFormat);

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
    });

    if (!jobResponse.ok) {
      const errorData = await jobResponse.json();
      if (jobResponse.status === 401 || jobResponse.status === 403) {
        return res.status(500).json({
          error: "Error de autenticación",
          details: "La API key de CloudConvert no es válida o no tiene los permisos necesarios.",
          code: "AUTH_ERROR",
        });
      }
      throw new Error(`Error creating job: ${JSON.stringify(errorData)}`);
    }

    const jobData = await jobResponse.json();
    const job = jobData.data;
    console.log("[Backend] Job created:", job.id);

    // Paso 2: Obtener el task de upload y su URL
    const uploadTask = job.tasks.find((task) => task.name === "upload-file");
    if (!uploadTask || !uploadTask.result?.form) {
      throw new Error("No se pudo obtener la URL de upload");
    }

    const uploadUrl = uploadTask.result.form.url;
    const uploadParameters = uploadTask.result.form.parameters;

    console.log("[Backend] Upload URL obtained, uploading file...");

    // Paso 3: Subir el archivo usando FormData
    const uploadFormData = new FormData();

    // Agregar todos los parámetros requeridos por CloudConvert
    Object.entries(uploadParameters).forEach(([key, value]) => {
      uploadFormData.append(key, value);
    });

    // Agregar el archivo
    const fileBlob = new Blob([file.buffer], { type: file.mimetype });
    uploadFormData.append("file", fileBlob, file.originalname);

    // Subir el archivo
    const uploadResponse = await fetch(uploadUrl, {
      method: "POST",
      body: uploadFormData,
    });

    if (!uploadResponse.ok) {
      throw new Error(`Error uploading file: ${uploadResponse.statusText}`);
    }

    console.log("[Backend] File uploaded successfully, waiting for conversion...");

    // Paso 4: Esperar a que el job se complete (polling)
    let completedJob = null;
    let attempts = 0;
    const maxAttempts = 60; // 60 intentos = 1 minuto máximo

    while (attempts < maxAttempts) {
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Esperar 1 segundo

      const statusResponse = await fetch(`${API_BASE_URL}/jobs/${job.id}`, {
        headers: {
          Authorization: `Bearer ${CLOUDCONVERT_API_KEY}`,
        },
      });

      if (!statusResponse.ok) {
        throw new Error("Error checking job status");
      }

      const statusData = await statusResponse.json();
      completedJob = statusData.data;

      if (completedJob.status === "finished") {
        console.log("[Backend] Job completed successfully");
        break;
      } else if (completedJob.status === "error") {
        const errorTask = completedJob.tasks.find((task) => task.status === "error");
        let errorMessage = "Error al convertir el archivo";
        let errorCode = "UNKNOWN_ERROR";

        if (errorTask) {
          errorMessage = errorTask.message || errorMessage;
          errorCode = errorTask.code || errorCode;
        }

        if (errorCode === "UNKNOWN_ERROR" && errorMessage.includes("No tables were found")) {
          return res.status(400).json({
            error: "No se puede convertir a Excel",
            details:
              "El PDF no contiene tablas. Para convertir a Excel, el PDF debe tener datos en formato de tabla.\n\nSugerencias:\n• Convierte a Word (.docx) para preservar el formato del texto\n• Convierte a Texto (.txt) para extraer solo el contenido\n• Convierte a HTML para mantener la estructura",
            code: "NO_TABLES_FOUND",
          });
        }

        if (errorCode === "INPUT_TASK_FAILED") {
          return res.status(400).json({
            error: "Error en el archivo de entrada",
            details:
              "El archivo no pudo ser procesado. Esto puede ocurrir si:\n• El archivo está corrupto o dañado\n• El formato no es compatible con la conversión solicitada\n• El archivo está protegido con contraseña\n\nIntenta con otro archivo o formato de salida diferente.",
            code: "INPUT_TASK_FAILED",
          });
        }

        if (errorCode === "CONVERSION_FAILED") {
          return res.status(400).json({
            error: "Error en la conversión",
            details: `No se pudo completar la conversión: ${errorMessage}\n\nIntenta con un formato de salida diferente o verifica que el archivo sea válido.`,
            code: "CONVERSION_FAILED",
          });
        }

        // Generic error response
        return res.status(400).json({
          error: "Error al convertir el archivo",
          details: `${errorMessage}\n\nCódigo de error: ${errorCode}`,
          code: errorCode,
        });
      }

      attempts++;
    }

    if (!completedJob || completedJob.status !== "finished") {
      return res.status(408).json({
        error: "Tiempo de espera agotado",
        details:
          "La conversión está tomando más tiempo del esperado. Esto puede ocurrir con archivos grandes o complejos.\n\nSugerencias:\n• Intenta con un archivo más pequeño\n• Simplifica el documento antes de convertir\n• Intenta nuevamente en unos momentos",
        code: "TIMEOUT",
      });
    }

    // Paso 5: Obtener el archivo convertido
    const exportTask = completedJob.tasks.find((task) => task.name === "export-file");

    if (!exportTask || !exportTask.result?.files || exportTask.result.files.length === 0) {
      throw new Error("No se pudo obtener el archivo convertido");
    }

    const fileUrl = exportTask.result.files[0].url;
    const fileName = exportTask.result.files[0].filename;

    console.log("[Backend] Downloading converted file:", fileName);

    const fileResponse = await fetch(fileUrl);

    if (!fileResponse.ok) {
      throw new Error("Error al descargar el archivo convertido");
    }

    const convertedFileBuffer = await fileResponse.arrayBuffer();
    const contentType = fileResponse.headers.get("Content-Type") || "application/octet-stream";

    console.log("[Backend] Conversion successful:", fileName);

    res.setHeader("Content-Type", contentType);
    res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);
    res.setHeader("X-File-Name", fileName);
    res.send(Buffer.from(convertedFileBuffer));
  } catch (error) {
    console.error("[Backend] Error en la conversión:", error);
    res.status(500).json({
      error: "Error al convertir el archivo",
      details:
        error instanceof Error
          ? error.message
          : "Ocurrió un error inesperado durante la conversión. Por favor intenta nuevamente.",
      code: "INTERNAL_ERROR",
    });
  }
});

// Ruta de donación
app.post('/api/donate', async (req, res) => {
  console.log('[Backend] /api/donate called');
  console.log('[Backend] Request body:', req.body);
  
  try {
    const { amount } = req.body;

    console.log("[Backend] Received donation request for amount:", amount);

    if (!amount || amount < 1) {
      return res.status(400).json({ error: "The minimum amount is $1 USD" });
    }

    const getBaseUrl = () => {
      const origin = req.get('origin') || req.get('referer');
      if (origin) {
        try {
          const url = new URL(origin);
          return `${url.protocol}//${url.host}`;
        } catch (e) {
          // Ignorar error
        }
      }

      if (process.env.NEXT_PUBLIC_APP_URL) {
        const url = process.env.NEXT_PUBLIC_APP_URL;
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
          return `https://${url}`;
        }
        return url;
      }

      return "http://localhost:3000";
    };

    const baseUrl = getBaseUrl();
    console.log("[Backend] Base URL:", baseUrl);

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

    if (!stripeSecretKey) {
      console.error("[Backend] Stripe secret key not configured");
      return res.status(500).json({
        error: "Stripe is not configured. Please contact the administrator.",
      });
    }

    const stripeAmount = Math.round(amount * 100);
    console.log("[Backend] Stripe amount (in cents):", stripeAmount);

    const params = new URLSearchParams();
    params.append("payment_method_types[]", "card");
    params.append("payment_method_types[]", "link");
    params.append("line_items[0][price_data][currency]", "usd");
    params.append("line_items[0][price_data][product_data][name]", "Donation to PDFConvert");
    params.append("line_items[0][price_data][unit_amount]", stripeAmount.toString());
    params.append("line_items[0][quantity]", "1");
    params.append("mode", "payment");
    params.append("success_url", `${baseUrl}/donation-success`);
    params.append("cancel_url", `${baseUrl}/donation-failure`);

    console.log("[Backend] Creating Stripe checkout session...");

    const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${stripeSecretKey}`,
      },
      body: params.toString(),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("[Backend] Stripe error:", JSON.stringify(error));
      return res.status(500).json({ error: "Error processing payment with Stripe" });
    }

    const data = await response.json();
    console.log("[Backend] Stripe checkout session created:", data.id);
    console.log("[Backend] Checkout URL:", data.url);

    res.json({
      success: true,
      checkoutUrl: data.url,
      sessionId: data.id,
    });
  } catch (error) {
    console.error("[Backend] Error processing donation:", error);
    res.status(500).json({
      error: `Error processing donation: ${error instanceof Error ? error.message : "Unknown error"}`,
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor Express corriendo en http://localhost:${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/health`);
});

