// Servicio para obtener eventos con múltiples opciones de proxy
export const fetchEventos = async () => {
  const urls = [
    // Opción 1: Proxy de Vite (desarrollo)
    '/api/eventos',
    
    // Opción 2: Proxy público confiable
    'https://cors-anywhere.herokuapp.com/https://turismoposadas.tur.ar/agenda/turismo/categoria/ferias-y-exposiciones/lista/?ical=1',
    
    // Opción 3: Otro proxy público
    'https://api.allorigins.win/raw?url=' + encodeURIComponent('https://turismoposadas.tur.ar/agenda/turismo/categoria/ferias-y-exposiciones/lista/?ical=1'),
    
    // Opción 4: Proxy directo (puede fallar por CORS)
    'https://turismoposadas.tur.ar/agenda/turismo/categoria/ferias-y-exposiciones/lista/?ical=1'
  ]

  for (const url of urls) {
    try {
      console.log(`Intentando con: ${url}`)
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'text/plain',
        },
      })
      
      if (response.ok) {
        const data = await response.text()
        console.log('Éxito con:', url)
        return data
      }
    } catch (error) {
      console.log(`Error con ${url}:`, error.message)
      continue
    }
  }
  
  throw new Error('No se pudo obtener los eventos desde ninguna fuente')
} 