import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/turismo_posadas-prueba/',
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/api/eventos': {
        target: 'https://turismoposadas.tur.ar',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/eventos/, '/agenda/turismo/categoria/ferias-y-exposiciones/lista/?ical=1')
      },
      '/api/eventos-deportivos': {
        target: 'https://turismoposadas.tur.ar',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/eventos-deportivos/, '/agenda/turismo/categoria/deportivo/lista/?ical=1')
      }
    }
  }
}) 