import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

const gatewayTarget = process.env.VITE_GATEWAY_URL ?? "http://localhost:8083";

export default defineConfig({
  plugins: [vue()],
  server: {
    host: true,
    port: 8081,
    proxy: {
      "/api": gatewayTarget,
      "/actuator": gatewayTarget,
    },
    allowedHosts: ["host.docker.internal"],
    headers: {
      "x-frame-options": "SAMEORIGIN",
    },
  },
});
