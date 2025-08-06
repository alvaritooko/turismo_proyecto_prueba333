const express = require('express')
const cors = require('cors')
const fetch = require('node-fetch')

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Cache para eventos (actualizar cada 30 minutos)
let eventosCache = null
let lastFetch = null
let eventosDeportivosCache = null
let lastFetchDeportivos = null
const CACHE_DURATION = 30 * 60 * 1000 // 30 minutos

// Función para parsear iCal
const parseICalData = (icalData) => {
  const events = []
  const lines = icalData.split('\n')
  let currentEvent = {}
  let inEvent = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    
    if (line === 'BEGIN:VEVENT') {
      inEvent = true
      currentEvent = {}
    } else if (line === 'END:VEVENT') {
      inEvent = false
      if (currentEvent.summary) {
        events.push(currentEvent)
      }
    } else if (inEvent) {
      const [key, ...valueParts] = line.split(':')
      const value = valueParts.join(':')
      
      switch (key) {
        case 'SUMMARY':
          currentEvent.summary = value
          break
        case 'DESCRIPTION':
          currentEvent.description = value
          break
        case 'LOCATION':
          currentEvent.location = value.replace(/\\,/g, ', ').replace(/\\\\/g, '\\')
          break
        case 'URL':
          currentEvent.url = value
          break
        case 'DTSTART;VALUE=DATE':
          currentEvent.startDate = value
          break
        case 'DTEND;VALUE=DATE':
          currentEvent.endDate = value
          break
        case 'UID':
          currentEvent.id = value
          break
        case 'ATTACH;FMTTYPE=image/bmp':
          currentEvent.image = value
          break
        case 'ORGANIZER;CN':
          const organizerMatch = value.match(/CN="([^"]+)":MAILTO:([^"]+)/)
          if (organizerMatch) {
            currentEvent.organizer = {
              name: organizerMatch[1],
              email: organizerMatch[2]
            }
          }
          break
      }
    }
  }
  
  return events.sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
}

// Endpoint para obtener eventos
app.get('/api/eventos', async (req, res) => {
  try {
    // Verificar cache
    if (eventosCache && lastFetch && (Date.now() - lastFetch) < CACHE_DURATION) {
      console.log('Sirviendo desde cache')
      return res.json(eventosCache)
    }

    console.log('Obteniendo eventos desde Turismo Posadas...')
    const response = await fetch('https://turismoposadas.tur.ar/agenda/turismo/categoria/ferias-y-exposiciones/lista/?ical=1')
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const icalData = await response.text()
    const eventos = parseICalData(icalData)
    
    // Actualizar cache
    eventosCache = eventos
    lastFetch = Date.now()
    
    console.log(`Eventos obtenidos: ${eventos.length}`)
    res.json(eventos)
    
  } catch (error) {
    console.error('Error fetching events:', error)
    res.status(500).json({ 
      error: 'Error al obtener eventos',
      message: error.message 
    })
  }
})

// Endpoint para obtener eventos deportivos
app.get('/api/eventos-deportivos', async (req, res) => {
  try {
    // Verificar cache
    if (eventosDeportivosCache && lastFetchDeportivos && (Date.now() - lastFetchDeportivos) < CACHE_DURATION) {
      console.log('Sirviendo eventos deportivos desde cache')
      return res.json(eventosDeportivosCache)
    }

    console.log('Obteniendo eventos deportivos desde Turismo Posadas...')
    const response = await fetch('https://turismoposadas.tur.ar/agenda/turismo/categoria/deportivo/lista/?ical=1')
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const icalData = await response.text()
    const eventos = parseICalData(icalData)
    
    // Actualizar cache
    eventosDeportivosCache = eventos
    lastFetchDeportivos = Date.now()
    
    console.log(`Eventos deportivos obtenidos: ${eventos.length}`)
    res.json(eventos)
    
  } catch (error) {
    console.error('Error fetching sports events:', error)
    res.status(500).json({ 
      error: 'Error al obtener eventos deportivos',
      message: error.message 
    })
  }
})

// Endpoint de salud
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    cacheStatus: eventosCache ? 'Cached' : 'No cache',
    deportivosCacheStatus: eventosDeportivosCache ? 'Cached' : 'No cache'
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`)
  console.log(`📅 Endpoint eventos: http://localhost:${PORT}/api/eventos`)
  console.log(`⚽ Endpoint eventos deportivos: http://localhost:${PORT}/api/eventos-deportivos`)
  console.log(`💚 Health check: http://localhost:${PORT}/api/health`)
}) 