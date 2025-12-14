// Función para probar la conexión con el backend
export async function testBackendConnection(): Promise<boolean> {
  try {
    const apiUrl = "https://5e9b6b38ec3d.ngrok-free.app";
    console.log("[Test] ===== TESTING BACKEND CONNECTION =====");
    console.log("[Test] API URL:", apiUrl);
    console.log("[Test] Full URL:", `${apiUrl}/health`);

    const startTime = Date.now();

    const response = await fetch(`${apiUrl}/health`, {
      method: "GET",
      headers: {
        "ngrok-skip-browser-warning": "true",
      },
    });

    const duration = Date.now() - startTime;
    console.log("[Test] Response received in", duration, "ms");
    console.log(
      "[Test] Response status:",
      response.status,
      response.statusText
    );
    console.log("[Test] Response ok:", response.ok);

    if (!response.ok) {
      const text = await response.text();
      console.error("[Test] Response not OK. Text:", text);
      return false;
    }

    const data = await response.json();
    console.log("[Test] Health check response:", JSON.stringify(data));
    console.log("[Test] ===== CONNECTION TEST SUCCESS =====");
    return true;
  } catch (error) {
    console.error("[Test] ===== CONNECTION TEST FAILED =====");
    console.error("[Test] Error type:", error?.constructor?.name);
    console.error(
      "[Test] Error message:",
      error instanceof Error ? error.message : String(error)
    );
    console.error(
      "[Test] Error stack:",
      error instanceof Error ? error.stack : "No stack"
    );
    console.error("[Test] Full error:", error);
    return false;
  }
}
