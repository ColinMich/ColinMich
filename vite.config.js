import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    holdUntilCrawlEnd: false,
    noDiscovery: true,
    include: [
      "react",
      "react-dom/client",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@react-three/fiber",
      "@react-three/drei/core/OrbitControls.js",
      "@react-three/drei/core/Gltf.js",
      "@react-three/drei/core/Points.js",
      "@react-three/drei/core/PointMaterial.js",
      "@react-three/drei/core/Progress.js",
      "@react-three/drei/web/Html.js",
      "framer-motion",
      "maath/random/dist/maath-random.esm.js",
      "react-parallax-tilt",
      "react-router-dom",
    ],
  },
})
