import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.mindset.worklogs",
  appName: "work_logs",
  webDir: "dist",
  server: {
    androidScheme: "https",
  },
};

export default config;
