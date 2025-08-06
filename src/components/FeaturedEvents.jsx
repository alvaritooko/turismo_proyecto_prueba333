import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import EventCard from './EventCard'
import { fetchEventos } from '../utils/eventosService'

function FeaturedEvents({ limit = 3 }) {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  // Función para parsear el calendario iCal (simplificada)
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
        }
      }
    }
    
    // Filtrar eventos futuros y ordenar por fecha
    const now = new Date()
    const futureEvents = events
      .filter(event => new Date(event.startDate) >= now)
      .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
    
    return futureEvents.slice(0, limit)
  }

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true)
        const icalData = await fetchEventos()
        const parsedEvents = parseICalData(icalData)
        setEvents(parsedEvents)
      } catch (err) {
        console.error('Error fetching featured events:', err)
        // No mostrar eventos si no se pueden cargar
        setEvents([])
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [limit])

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            {[...Array(limit)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (events.length === 0) {
    return null
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Próximos Eventos</h2>
        <Link 
          to="/que-hacer/eventos" 
          className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors duration-200"
        >
          Ver todos →
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  )
}

export default FeaturedEvents 