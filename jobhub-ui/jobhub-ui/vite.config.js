import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev server proxy: lets the React app call your Spring Boot API without CORS pain.
// Anything starting with /api is forwarded to http://localhost:8080
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://localhost:8080', changeOrigin: true },
    },
  },
})
