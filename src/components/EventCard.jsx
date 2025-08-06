import { BsCalendarEvent, BsGeoAlt, BsBoxArrowUpRight } from 'react-icons/bs'

function EventCard({ event }) {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('es-AR', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    })
  }

  const getDateRange = (startDate, endDate) => {
    const start = new Date(startDate)
    const end = new Date(endDate)
    
    if (start.toDateString() === end.toDateString()) {
      return formatDate(startDate)
    }
    
    return `${formatDate(startDate)} - ${formatDate(endDate)}`
  }

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      {event.image && (
        <div className="h-40 bg-gray-200 overflow-hidden">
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
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {event.summary}
        </h3>
        
        <div className="space-y-2 mb-3">
          <div className="flex items-center space-x-2">
            <BsCalendarEvent className="h-4 w-4 text-blue-600 flex-shrink-0" />
            <span className="text-sm text-gray-600">
              {getDateRange(event.startDate, event.endDate)}
            </span>
          </div>
          
          {event.location && (
            <div className="flex items-start space-x-2">
              <BsGeoAlt className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-600 line-clamp-2">
                {event.location}
              </span>
            </div>
          )}
        </div>
        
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
  )
}

export default EventCard 