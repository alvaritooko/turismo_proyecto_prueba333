import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BsCalendarEvent, BsGeoAlt, BsBoxArrowUpRight, BsTrophy } from 'react-icons/bs'
import { fetchEventosDeportivos } from '../utils/eventosDeportivosService'

function FeaturedSportsEvents({ limit = 3 }) {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  // Función para parsear datos iCal (simplificada para featured)
  const parseICalData = (icalData) => {
    const events = []
    const lines = icalData.split('\n')
    let currentEvent = null

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim()

      if (line === 'BEGIN:VEVENT') {
        currentEvent = {}
      } else if (line === 'END:VEVENT') {
        if (currentEvent && currentEvent.summary) {
          events.push(currentEvent)
        }
        currentEvent = null
      } else if (currentEvent && line.startsWith('SUMMARY:')) {
        currentEvent.summary = line.substring(8)
      } else if (currentEvent && line.startsWith('DTSTART;VALUE=DATE:')) {
        const dateStr = line.substring(19)
        currentEvent.startDate = new Date(dateStr.substring(0, 4), dateStr.substring(4, 6) - 1, dateStr.substring(6, 8))
      } else if (currentEvent && line.startsWith('DTEND;VALUE=DATE:')) {
        const dateStr = line.substring(17)
        currentEvent.endDate = new Date(dateStr.substring(0, 4), dateStr.substring(4, 6) - 1, dateStr.substring(6, 8))
      } else if (currentEvent && line.startsWith('LOCATION:')) {
        currentEvent.location = line.substring(9).replace(/\\,/g, ', ').replace(/\\;/g, '; ')
      } else if (currentEvent && line.startsWith('URL:')) {
        currentEvent.url = line.substring(4)
      } else if (currentEvent && line.startsWith('ATTACH;FMTTYPE=image/')) {
        const imageMatch = line.match(/https:\/\/[^\s]+/)
        if (imageMatch) {
          currentEvent.image = imageMatch[0]
        }
      }
    }

    return events
  }

  // Función para formatear fechas
  const formatDate = (date) => {
    return new Intl.DateTimeFormat('es-AR', {
      month: 'short',
      day: 'numeric'
    }).format(date)
  }

  // Función para obtener rango de fechas
  const getDateRange = (startDate, endDate) => {
    if (!startDate) return 'Fecha por confirmar'
    
    const start = formatDate(startDate)
    
    if (!endDate || startDate.getTime() === endDate.getTime()) {
      return start
    }
    
    const end = formatDate(endDate)
    return `${start} - ${end}`
  }

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true)
        const icalData = await fetchEventosDeportivos()
        const parsedEvents = parseICalData(icalData)
        
        // Filtrar eventos futuros y limitar
        const now = new Date()
        const futureEvents = parsedEvents
          .filter(event => new Date(event.startDate) >= now)
          .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
        
        setEvents(futureEvents.slice(0, limit))
      } catch (err) {
        console.error('Error fetching featured sports events:', err)
        setEvents([]) // No eventos si no se pueden cargar
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [limit])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded mb-4"></div>
            <div className="h-3 bg-gray-200 rounded mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    )
  }

  if (events.length === 0) {
    return (
      <div className="text-center py-8">
        <BsTrophy className="h-12 w-12 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-600">No hay eventos deportivos próximos</p>
      </div>
    )
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
            {/* Imagen del evento */}
            {event.image && (
              <div className="h-32 bg-gray-200 overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.summary}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentElement.style.display = 'none'
                  }}
                />
              </div>
            )}

            {/* Contenido del evento */}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                {event.summary}
              </h3>

              {/* Fechas */}
              <div className="flex items-center space-x-2 mb-2">
                <BsCalendarEvent className="h-4 w-4 text-blue-600 flex-shrink-0" />
                <span className="text-sm text-gray-600">
                  {getDateRange(event.startDate, event.endDate)}
                </span>
              </div>

              {/* Ubicación */}
              {event.location && (
                <div className="flex items-start space-x-2 mb-3">
                  <BsGeoAlt className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600 line-clamp-1">
                    {event.location}
                  </span>
                </div>
              )}

              {/* Enlace */}
              {event.url && (
                <a
                  href={event.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors duration-200"
                >
                  <span>Ver más</span>
                  <BsBoxArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Enlace a página completa */}
      <div className="text-center mt-8">
        <Link
          to="/que-hacer/eventos-deportivos"
          className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          <BsTrophy className="h-5 w-5" />
          <span>Ver todos los eventos deportivos</span>
        </Link>
      </div>
    </div>
  )
}

export default FeaturedSportsEvents 