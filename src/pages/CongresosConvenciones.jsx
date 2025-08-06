import { useState, useEffect } from 'react'
import { BsCalendarEvent, BsGeoAlt, BsClock, BsBoxArrowUpRight, BsBuilding, BsPeople } from 'react-icons/bs'
import { fetchCongresosConvenciones, transformRSSData } from '../utils/congresosConvencionesService'

function CongresosConvenciones() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Función para parsear datos iCal (fallback)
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
      } else if (currentEvent && line.startsWith('DESCRIPTION:')) {
        currentEvent.description = line.substring(12)
      } else if (currentEvent && line.startsWith('ORGANIZER;')) {
        const organizerMatch = line.match(/CN="([^"]+)"/)
        if (organizerMatch) {
          currentEvent.organizer = decodeURIComponent(organizerMatch[1])
        }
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
      year: 'numeric',
      month: 'long',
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
        const data = await fetchCongresosConvenciones()
        
        let parsedEvents = []
        
        // Verificar si es RSS JSON o iCal
        if (data.items && Array.isArray(data.items)) {
          // Es RSS JSON
          parsedEvents = transformRSSData(data)
        } else {
          // Es iCal (fallback)
          parsedEvents = parseICalData(data)
          
          // Filtrar solo eventos futuros para iCal
          const now = new Date()
          parsedEvents = parsedEvents
            .filter(event => new Date(event.startDate) >= now)
            .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
        }
        
        setEvents(parsedEvents)
      } catch (err) {
        console.error('Error fetching congress events:', err)
        setError('No se pudieron cargar los congresos y convenciones. Intenta recargar la página.')
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light text-gray-900 mb-4">Congresos y Convenciones</h1>
            <p className="text-lg text-gray-600">Cargando congresos y convenciones...</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-3 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container-custom">
          <div className="text-center">
            <h1 className="text-4xl font-light text-gray-900 mb-4">Congresos y Convenciones</h1>
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
              <p className="text-red-600">{error}</p>
              <button 
                onClick={() => window.location.reload()} 
                className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
              >
                Recargar página
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <BsBuilding className="h-12 w-12 text-blue-500 mr-4" />
            <h1 className="text-4xl font-light text-gray-900">Congresos y Convenciones</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre los congresos, convenciones y eventos profesionales más importantes de Posadas. 
            Desde jornadas educativas hasta congresos internacionales.
          </p>
        </div>

        {/* Estadísticas */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600">{events.length}</div>
              <div className="text-gray-600">Eventos MICE</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">
                {events.filter(e => e.image).length}
              </div>
              <div className="text-gray-600">Con Imágenes</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">
                {new Set(events.map(e => e.organizer).filter(Boolean)).size}
              </div>
              <div className="text-gray-600">Organizadores</div>
            </div>
          </div>
        </div>

        {/* Grid de Eventos */}
        {events.length === 0 ? (
          <div className="text-center py-12">
            <BsBuilding className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No hay congresos disponibles</h3>
            <p className="text-gray-600">Los eventos se actualizan automáticamente desde la agenda oficial de Turismo Posadas.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                {/* Imagen del evento */}
                {event.image && (
                  <div className="h-48 bg-gray-200 overflow-hidden">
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
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                    {event.summary}
                  </h3>

                  {/* Fechas */}
                  <div className="flex items-center space-x-2 mb-3">
                    <BsCalendarEvent className="h-4 w-4 text-blue-600 flex-shrink-0" />
                    <span className="text-sm text-gray-600">
                      {getDateRange(event.startDate, event.endDate)}
                    </span>
                  </div>

                  {/* Ubicación */}
                  {event.location && (
                    <div className="flex items-start space-x-2 mb-3">
                      <BsGeoAlt className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-600 line-clamp-2">
                        {event.location}
                      </span>
                    </div>
                  )}

                  {/* Organizador */}
                  {event.organizer && (
                    <div className="flex items-center space-x-2 mb-4">
                      <BsPeople className="h-4 w-4 text-purple-600 flex-shrink-0" />
                      <span className="text-sm text-gray-600">
                        {event.organizer}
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
                      <span>Ver más detalles</span>
                      <BsBoxArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer informativo */}
        <div className="mt-12 bg-blue-50 rounded-lg p-6 text-center">
          <h3 className="text-lg font-medium text-blue-900 mb-2">
            Congresos y Convenciones de Posadas
          </h3>
          <p className="text-blue-700">
            Los eventos se actualizan automáticamente desde la agenda oficial de Turismo Posadas a través de RSS.
          </p>
          <p className="text-blue-600 text-sm mt-2">
            Fuente: <a href="https://turismoposadas.tur.ar/agenda/turismo/categoria/congresos-y-convenciones/" target="_blank" rel="noopener noreferrer" className="underline">Agenda Turismo Posadas</a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default CongresosConvenciones 