import { useState, useEffect } from 'react'
import { BsCalendarEvent, BsGeoAlt, BsClock, BsBoxArrowUpRight } from 'react-icons/bs'
import { fetchEventos } from '../utils/eventosService'

function Eventos() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Función para parsear el calendario iCal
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

  // Función para formatear fechas
  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('es-AR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Función para obtener el rango de fechas
  const getDateRange = (startDate, endDate) => {
    const start = new Date(startDate)
    const end = new Date(endDate)
    
    if (start.toDateString() === end.toDateString()) {
      return formatDate(startDate)
    }
    
    return `${formatDate(startDate)} - ${formatDate(endDate)}`
  }

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true)
        
        const icalData = await fetchEventos()
        const parsedEvents = parseICalData(icalData)
        setEvents(parsedEvents)
      } catch (err) {
        console.error('Error fetching events:', err)
        setError('No se pudieron cargar los eventos. Intenta recargar la página.')
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando eventos...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Error al cargar eventos</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Eventos en Posadas
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubre los mejores eventos, ferias y exposiciones que tiene para ofrecerte la ciudad de Posadas
            </p>
          </div>
        </div>
      </div>

      {/* Events Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {events.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📅</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No hay eventos disponibles</h3>
            <p className="text-gray-500">Vuelve más tarde para ver los próximos eventos</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div key={event.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {event.image && (
                  <div className="h-48 bg-gray-200 overflow-hidden">
                    <img 
                      src={event.image} 
                      alt={event.summary}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none'
                      }}
                    />
                  </div>
                )}
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                    {event.summary}
                  </h3>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-start space-x-3">
                      <BsCalendarEvent className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {getDateRange(event.startDate, event.endDate)}
                        </p>
                      </div>
                    </div>
                    
                    {event.location && (
                      <div className="flex items-start space-x-3">
                        <BsGeoAlt className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {event.location}
                        </p>
                        </div>
                      </div>
                    )}
                    
                    {event.organizer && (
                      <div className="flex items-start space-x-3">
                        <BsClock className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-600">
                            Organizado por: {event.organizer.name}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {event.url && (
                    <a
                      href={event.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors duration-200"
                    >
                      <span>Ver más información</span>
                      <BsBoxArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="bg-gray-50 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-600 mb-2">
              Eventos proporcionados por 
              <a 
                href="https://turismoposadas.tur.ar" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 font-medium ml-1"
              >
                Turismo Posadas
              </a>
            </p>
            <p className="text-sm text-gray-500">
              Los eventos se actualizan automáticamente desde el calendario oficial
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Eventos 