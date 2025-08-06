// Servicio para obtener eventos deportivos desde RSS JSON
export const fetchEventosDeportivos = async () => {
  const urls = [
    // RSS JSON de eventos deportivos de Posadas
    'https://rss.app/feeds/v1.1/G7gXZIOU3cZ77nb6.json',
    
    // Fallback: Proxy de Vite (desarrollo)
    '/api/eventos-deportivos',
    
    // Fallback: Proxy público confiable
    'https://cors-anywhere.herokuapp.com/https://turismoposadas.tur.ar/agenda/turismo/categoria/deportivo/lista/?ical=1',
    
    // Fallback: Otro proxy público
    'https://api.allorigins.win/raw?url=' + encodeURIComponent('https://turismoposadas.tur.ar/agenda/turismo/categoria/deportivo/lista/?ical=1'),
    
    // Fallback: Proxy directo (puede fallar por CORS)
    'https://turismoposadas.tur.ar/agenda/turismo/categoria/deportivo/lista/?ical=1'
  ]

  for (const url of urls) {
    try {
      console.log(`Intentando con: ${url}`)
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json, text/plain',
        },
      })
      
      if (response.ok) {
        const data = await response.text()
        
        // Intentar parsear como JSON (RSS)
        try {
          const jsonData = JSON.parse(data)
          console.log('Éxito con RSS JSON:', url)
          return jsonData
        } catch (jsonError) {
          // Si no es JSON, es iCal (fallback)
          console.log('Éxito con iCal:', url)
          return data
        }
      }
    } catch (error) {
      console.log(`Error con ${url}:`, error.message)
      continue
    }
  }
  
  throw new Error('No se pudo obtener los eventos deportivos desde ninguna fuente')
}

// Función para transformar datos RSS JSON a formato de eventos
export const transformRSSData = (rssData) => {
  if (!rssData || !rssData.items) {
    return []
  }

  return rssData.items.map(item => ({
    id: item.id,
    summary: item.title,
    description: item.content_text || '',
    url: item.url,
    image: item.image || (item.attachments && item.attachments[0] ? item.attachments[0].url : null),
    organizer: item.authors && item.authors[0] ? item.authors[0].name : 'Turismo Posadas',
    location: 'Posadas, Misiones', // Ubicación por defecto
    startDate: new Date(), // Fecha por defecto ya que el RSS no incluye fechas específicas
    endDate: new Date(),
    category: 'Deportivo',
    source: 'RSS Turismo Posadas'
  }))
} 