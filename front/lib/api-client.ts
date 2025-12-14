// URL base para las APIs
// Usa el servidor Express backend
const getApiBaseUrl = () => {
  // En desarrollo, usa ngrok
  // En producción, usa la variable de entorno o la URL configurada
  if (typeof window !== "undefined") {
    // Cliente: usar variable de entorno o default
    const apiUrl = "https://5e9b6b38ec3d.ngrok-free.app";
    return apiUrl;
  }
  // Server-side: usar variable de entorno o default
  return "https://5e9b6b38ec3d.ngrok-free.app";
};

export const apiClient = {
  async convertFile(file: File, outputFormat: string) {
    const baseUrl = getApiBaseUrl();
    const formData = new FormData();
    formData.append("file", file);
    formData.append("outputFormat", outputFormat);

    const response = await fetch(`${baseUrl}/api/convert`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      let errorMessage = "Error al convertir el archivo";
      try {
        const error = await response.json();
        errorMessage = error.details || error.error || errorMessage;
      } catch {
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }

    const blob = await response.blob();
    const fileName =
      response.headers.get("X-File-Name") || `converted.${outputFormat}`;

    return { blob, fileName };
  },

  async createDonation(amount: number) {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/api/donate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Error processing donation");
    }

    return await response.json();
  },
};
