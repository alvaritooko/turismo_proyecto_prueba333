// Configuración automática para desarrollo y producción
const isDevelopment = import.meta.env.DEV

// URLs del backend según el entorno
const BACKEND_URLS = {
  development: 'http://localhost:3001', // Backend local
  production: 'https://tu-backend.vercel.app', // Tu backend en Vercel
  // Alternativas de producción:
  // 'https://tu-backend.onrender.com', // Render
  // 'https://tu-backend.railway.app', // Railway
  // 'https://tu-backend.herokuapp.com', // Heroku
}

export const getBackendUrl = () => {
  if (isDevelopment) {
    return BACKEND_URLS.development
  }
  
  // En producción, usar la URL configurada
  return BACKEND_URLS.production
}

export const getEventosUrl = () => {
  if (isDevelopment) {
    // En desarrollo, usar el proxy de Vite
    return '/api/eventos'
  }
  
  // En producción, usar el backend real
  return `${getBackendUrl()}/api/eventos`
} 