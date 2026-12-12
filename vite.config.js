import { defineConfig } from "vite";
import { reactRouter } from "@react-router/dev/vite";

export default defineConfig({
  plugins: [reactRouter()],
  optimizeDeps: {
    include: ["three", "@react-three/fiber", "@react-three/drei", "@react-spring/three"],
  },
  ssr: {
    noExternal: ["react-country-flag", "react-router-hash-link"],
  },
});