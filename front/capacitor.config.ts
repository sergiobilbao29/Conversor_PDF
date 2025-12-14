import { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.conversor.pdf",
  appName: "Conversor PDF",
  webDir: "out",
  server: {
    androidScheme: "https",
    iosScheme: "https",
  },
  plugins: {
    StatusBar: {
      style: "default",
      overlaysWebView: true,
      backgroundColor: "#C75B7A",
    },
  },
};

export default config;
