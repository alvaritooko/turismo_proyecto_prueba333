import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiCalendar, FiMapPin, FiMail, FiUser, FiCoffee, FiTrendingUp, FiThumbsUp, FiNavigation, FiX, FiCheck, FiExternalLink } from 'react-icons/fi'
import EventBanner from '../components/EventBanner'
import FeaturedEvents from '../components/FeaturedEvents'
import React from 'react'

function Home() {
  const [currentWord, setCurrentWord] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [selectedImperdible, setSelectedImperdible] = useState(null)

  const rotatingWords = ["GASTRONOMÍA", "ALOJAMIENTO", "ACTIVIDADES", "CITY TOUR"]

  // Efecto para rotar las palabras cada 3 segundos con desvanecimiento
  React.useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentWord((prev) => (prev + 1) % rotatingWords.length)
        setIsTransitioning(false)
      }, 300) // Medio segundo para el fade out
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const eventosPosadas = [
    {
      id: 1,
      titulo: "Festival de Cerveza Artesanal",
      fecha: "Febrero 2024",
      descripcion: "5ta edición del festival con más de 20 variedades de cerveza artesanal, gastronomía local y shows en vivo en el Parque La Cascada.",
      imagen: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      titulo: "Noche de Música en Vivo",
      fecha: "Marzo 2024",
      descripcion: "Bandas locales y DJs reconocidos en la costanera de Posadas, con gastronomía gourmet y ambiente festivo junto al río.",
      imagen: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      titulo: "Feria Gastronómica Costanera",
      fecha: "Abril 2024",
      descripcion: "Sabores del litoral en un evento que combina platos típicos con propuestas gourmet, música y actividades culturales.",
      imagen: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ]

  // Datos detallados de los imperdibles
  const imperdiblesData = [
    {
      id: 1,
      titulo: "CATAMARÁN",
      subtitulo: "MBURUCUYÁ CONNECTION",
      imagen: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tituloModal: "PASEO FLUVIAL: CATAMARÁN MBURUCUYÁ CONNECTION",
      descripcion: "Recorrido turístico por el río Paraná que permite disfrutar de las mejores vistas de la ciudad desde el agua. El catamarán Mburucuyá Connection ofrece una experiencia única para conocer Posadas desde una perspectiva diferente.",
      tipo: "Paseo Fluvial",
      ubicacion: "Puerto de Posadas",
      recomendaciones: [
        "Reservar con anticipación",
        "Llevar protector solar",
        "Cámara fotográfica"
      ],
      horarios: "Salidas diarias a las 10:00, 15:00 y 18:00",
      precio: "Desde $2.500 por persona",
      contacto: "https://www.facebook.com/mburucuyaconnection"
    },
    {
      id: 2,
      titulo: "COSTANERA",
      subtitulo: "11km de costanera",
      imagen: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tituloModal: "PASEO PEATONAL: COSTANERA DE POSADAS",
      descripcion: "La costanera de Posadas es uno de los paseos más hermosos del país, con 11 kilómetros de extensión a orillas del río Paraná. Ofrece espacios verdes, pistas de skate, ciclovías, playas urbanas y una vista espectacular del río y la ciudad de Encarnación.",
      tipo: "Paseo Peatonal",
      ubicacion: "Costanera Sur",
      recomendaciones: [
        "Usar ropa cómoda",
        "Hidratación",
        "Protector solar"
      ],
      horarios: "Abierto las 24 horas",
      precio: "Gratuito",
      contacto: "https://www.facebook.com/posadasturismo"
    },
    {
      id: 3,
      titulo: "CINE IMAX",
      subtitulo: "Experiencia IMAX",
      imagen: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tituloModal: "ENTRETENIMIENTO: CINE IMAX POSADAS",
      descripcion: "El primer cine IMAX de la región ofrece una experiencia cinematográfica única con pantalla gigante y sonido envolvente. Ideal para disfrutar de las mejores películas en formato IMAX y documentales sobre naturaleza y aventura.",
      tipo: "Entretenimiento",
      ubicacion: "Shopping Posadas",
      recomendaciones: [
        "Reservar entradas online",
        "Llegar 15 minutos antes",
        "No llevar alimentos"
      ],
      horarios: "De martes a domingo de 14:00 a 23:00",
      precio: "Desde $1.800 por entrada",
      contacto: "https://www.cinepolis.com.ar"
    },
    {
      id: 4,
      titulo: "MONUMENTO ANDRESITO",
      subtitulo: "Bajada Vieja",
      imagen: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tituloModal: "PASEO PEATONAL: BAJADA VIEJA + MONUMENTO A ANDRESITO",
      descripcion: "Circuito peatonal por uno de los barrios más emblemáticos de Posadas, la Bajada Vieja es la zona fundacional y el recorrido lleva al turista por la historia de los primeros pobladores, los mensúes y kapangas. El monumento a Andresito Guacurarí rinde homenaje al líder guaraní.",
      tipo: "Paseo Peatonal",
      ubicacion: "Bajada Vieja",
      recomendaciones: [
        "Usar ropa cómoda",
        "Hidratación"
      ],
      horarios: "Abierto las 24 horas",
      precio: "Gratuito",
      contacto: "https://www.facebook.com/posadasturismo"
    }
  ]

  const openModal = (imperdible) => {
    setSelectedImperdible(imperdible)
  }

  const closeModal = () => {
    setSelectedImperdible(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 1. Sección de Bienvenida */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://viajerosocultos.com/wp-content/uploads/2022/09/2560px-Andresguacurari-e1664471932725-2048x1070.jpg" 
            alt="Monumento Andresito - Costanera de Posadas" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow">Turismo Posadas</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow">
            Tierra de cataratas, selva exuberante y cultura vibrante. 
            Viví experiencias únicas en el corazón de la Argentina.
          </p>
          {/* Eliminar el botón de 'Explorá ahora' */}
        </div>
      </section>

      {/* 1.5. Información de Posadas */}
      <section className="py-8 bg-white">
        <div className="container-custom">
          {/* Contenido principal */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Columna izquierda */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                POSADAS, UNA CIUDAD JOVEN Y MODERNA
              </h2>
              <div className="space-y-2 text-gray-700 text-sm leading-relaxed">
                <p>
                  Posadas es un destino turístico vibrante que combina la modernidad con la calidez del litoral argentino. Su costanera, uno de los paseos más hermosos del país, es el corazón de la ciudad y el punto de partida para descubrir experiencias únicas.
                </p>
                <p>
                  La gastronomía local, las actividades en el río, los city tours y las playas urbanas te esperan para vivir momentos inolvidables. Por las noches, la ciudad se transforma con shows en vivo, bandas musicales, bares temáticos y cervecerías artesanales que crean una atmósfera única.
                </p>
                <p>
                  Como capital provincial emergente y centro de servicios de la región, Posadas ofrece una amplia gama de opciones para todos los visitantes que buscan descubrir la magia del litoral argentino.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-bold text-gray-900">IMPERDIBLES</h3>
                <div className="flex flex-nowrap gap-x-3 overflow-x-auto">
                  {[
                    "CINE IMAX",
                    "PLAYAS",
                    "COSTANERA", 
                    "CITY TOUR",
                    "GASTRONOMÍA"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center text-xs whitespace-nowrap">
                      <span className="text-[#34bc74] text-base mr-1">✓</span>
                      <span className="font-medium text-gray-800">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Columna derecha */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#34bc74] mb-2">11km</div>
                  <div className="text-sm text-gray-600">Costanera</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#34bc74] mb-2">24°C</div>
                  <div className="text-sm text-gray-600">Temperatura promedio</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#34bc74] mb-2">365</div>
                  <div className="text-sm text-gray-600">Días de sol</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#34bc74] mb-2">100+</div>
                  <div className="text-sm text-gray-600">Restaurantes</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.5. Imperdibles de Posadas */}
      <section className="py-10 bg-gradient-to-br from-[#34bc74] to-[#2a9d5f]">
        <div className="container-custom">
          <div className="text-left mb-8">
            <h2 className="text-2xl text-white mb-2">
              <span className="font-light">IMPERDIBLES:</span> <span className="font-bold">Disfrutá de la ciudad</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {imperdiblesData.map((imperdible) => (
              <div 
                key={imperdible.id}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => openModal(imperdible)}
              >
                {/* Imagen cuadrada */}
                <div className="aspect-square w-full flex items-center justify-center overflow-hidden">
                  <img 
                    src={imperdible.imagen} 
                    alt={imperdible.titulo}
                    className="w-full h-full object-cover object-center rounded transition-transform duration-300 hover:scale-110"
                  />
                </div>
                
                {/* Contenido */}
                <div className="p-2 text-center">
                  <h3 className="text-base font-bold text-gray-800 mb-1">{imperdible.titulo}</h3>
                  <p className="text-xs text-gray-600 mb-2">
                    {imperdible.subtitulo}
                  </p>
                  <button className="bg-[#34bc74] text-white px-3 py-1 rounded-lg text-xs font-semibold hover:bg-[#2a9d5f] transition-colors">
                    Conocer más
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal de Información Detallada */}
      {selectedImperdible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header del modal */}
            <div className="bg-[#34bc74] text-white p-4 rounded-t-lg flex justify-between items-center">
              <h2 className="text-xl font-bold">{selectedImperdible.tituloModal}</h2>
              <button 
                onClick={closeModal}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <FiX size={24} />
              </button>
            </div>

            {/* Contenido del modal */}
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Imagen */}
                <div className="space-y-4">
                  <img 
                    src={selectedImperdible.imagen} 
                    alt={selectedImperdible.titulo}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-[#34bc74] rounded-full"></div>
                    <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  </div>
                </div>

                {/* Información */}
                <div className="space-y-4">
                  {/* Tipo y ubicación */}
                  <div className="flex space-x-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <FiUser className="mr-2" />
                      {selectedImperdible.tipo}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <FiMapPin className="mr-2" />
                      {selectedImperdible.ubicacion}
                    </div>
                  </div>

                  {/* Descripción */}
                  <div>
                    <p className="text-gray-700 leading-relaxed">
                      {selectedImperdible.descripcion}
                    </p>
                  </div>

                  {/* Recomendaciones */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">RECOMENDACIONES</h3>
                    <ul className="space-y-1">
                      {selectedImperdible.recomendaciones.map((rec, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-700">
                          <FiCheck className="text-[#34bc74] mr-2 flex-shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Información adicional */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Horarios</h4>
                      <p className="text-sm text-gray-600">{selectedImperdible.horarios}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Precio</h4>
                      <p className="text-sm text-gray-600">{selectedImperdible.precio}</p>
                    </div>
                  </div>

                  {/* Enlace de contacto */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">AUDIOGUÍAS</h4>
                    <a 
                      href={selectedImperdible.contacto}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-[#34bc74] hover:text-[#2a9d5f] transition-colors"
                    >
                      Disponible - <FiExternalLink className="ml-1" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2.3. Módulo Promocional - Evento Cervecero */}
      <EventBanner />

      {/* 3. Eventos de Posadas */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-gray-900 mb-3">Eventos de Posadas</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Eventos especiales que se renuevan cada mes en la ciudad
            </p>
          </div>

          <FeaturedEvents limit={3} />
        </div>
      </section>

      {/* 3.5. Planificación de Estadía - Próximo Feriado */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <h2 className="text-4xl font-light text-gray-900">
                Planificá tu estadía en Posadas para tu próximo feriado!
              </h2>
              <span className={`bg-[#34bc74] text-white px-4 py-2 rounded-lg font-semibold text-sm transition-opacity duration-300 min-w-[140px] text-center inline-block ${
                isTransitioning ? 'opacity-0' : 'opacity-100'
              }`}>
                {rotatingWords[currentWord]}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Argentina */}
            <div className="text-center">
              <div className="w-24 h-16 mx-auto mb-4 rounded shadow-lg overflow-hidden">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_Argentina.svg" 
                  alt="Bandera de Argentina"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-[#34bc74] font-semibold mb-2">12 de Febrero</div>
              <div className="text-gray-600">CARNAVAL</div>
            </div>

            {/* Brasil */}
            <div className="text-center">
              <div className="w-24 h-16 mx-auto mb-4 rounded shadow-lg overflow-hidden">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/0/05/Flag_of_Brazil.svg" 
                  alt="Bandera de Brasil"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-[#34bc74] font-semibold mb-2">12 de Febrero</div>
              <div className="text-gray-600">CARNAVAL</div>
            </div>

            {/* Paraguay */}
            <div className="text-center">
              <div className="w-24 h-16 mx-auto mb-4 rounded shadow-lg overflow-hidden">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/2/27/Flag_of_Paraguay.svg" 
                  alt="Bandera de Paraguay"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-[#34bc74] font-semibold mb-2">12 de Febrero</div>
              <div className="text-gray-600">CARNAVAL</div>
            </div>

            {/* Uruguay */}
            <div className="text-center">
              <div className="w-24 h-16 mx-auto mb-4 rounded shadow-lg overflow-hidden">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Uruguay.svg" 
                  alt="Bandera de Uruguay"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-[#34bc74] font-semibold mb-2">12 de Febrero</div>
              <div className="text-gray-600">CARNAVAL</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.6. Feriados Regionales */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-lg border border-gray-200 shadow-lg overflow-visible">
              {/* Línea verde superior con ícono */}
              <div className="relative">
                <div className="h-1 bg-[#34bc74]"></div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-12 h-12 bg-white rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                    <FiCalendar className="text-gray-500 text-xl" />
                  </div>
                </div>
              </div>
              
              {/* Contenido centrado */}
              <div className="px-8 py-12 text-center">
                {/* Título */}
                <h3 className="text-2xl font-medium text-[#34bc74] mb-4">
                  FERIADOS REGIONALES 2024
                </h3>
                
                {/* Subtítulo con países */}
                <p className="text-gray-600 text-base mb-8">
                  (Argentina - Brasil - Paraguay - Uruguay)
                </p>
                
                {/* Botón de acción */}
                <Link 
                  to="/feriados-regionales"
                  className="inline-flex items-center bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  <FiCalendar className="mr-2 text-gray-500" />
                  VER FERIADOS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.7. SIT Posadas */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <div className="text-left">
              {/* Título y botón */}
              <div className="flex items-center space-x-4 mb-8">
                <h2 className="text-3xl font-light text-gray-900">
                  SIT Posadas -
                </h2>
                <a 
                  href="https://www.sitposadas.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#34bc74] text-white px-4 py-2 rounded-lg font-light text-sm hover:bg-[#2a9d5f] transition-colors"
                >
                  www.sitposadas.com
                </a>
              </div>
              
              {/* Texto descriptivo */}
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p>
                  Desde la Municipalidad de Posadas, se impulsa un Plan de Desarrollo Turístico Inteligente, proponiendo un nuevo modelo innovador de gestión turística a partir de una visión superadora, participativa e integral, que conlleva una serie de acciones concretas en el territorio, que trae beneficios para mejorar la experiencia tanto del turista como del posadeño.
                </p>
                <p>
                  El éxito de un destino inteligente depende de la gestión de la información integrando sistemas, aportando transversalidad en el análisis de los datos y colocando al turista en el centro de la acción para que no sólo sea el beneficiario, sino que también contribuya a mejorar los servicios turísticos de la ciudad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.8. Módulos de Datos Turísticos */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Datos Temporadas */}
            <div className="bg-white rounded-lg shadow-lg p-6 relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-12 h-12 bg-[#34bc74] rounded-full flex items-center justify-center shadow-lg">
                  <FiCalendar className="text-white text-xl" />
                </div>
              </div>
              <div className="h-1 bg-[#34bc74] mb-8"></div>
              <div className="text-center">
                <h3 className="text-lg font-light text-[#34bc74] mb-3">Datos Temporadas</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Movimiento turístico que se genera durante los fines de semanas largos y temporadas.
                </p>
              </div>
            </div>

            {/* MICE */}
            <div className="bg-white rounded-lg shadow-lg p-6 relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                  <FiTrendingUp className="text-white text-xl" />
                </div>
              </div>
              <div className="h-1 bg-red-500 mb-8"></div>
              <div className="text-center">
                <h3 className="text-lg font-light text-red-500 mb-3">MICE</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Datos sobre Turismo MICE (Turismo de reuniones, incentivos, congresos y exposiciones)
                </p>
              </div>
            </div>

            {/* Data Digital */}
            <div className="bg-white rounded-lg shadow-lg p-6 relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-12 h-12 bg-[#2aaab1] rounded-full flex items-center justify-center shadow-lg">
                  <FiThumbsUp className="text-white text-xl" />
                </div>
              </div>
              <div className="h-1 bg-[#2aaab1] mb-8"></div>
              <div className="text-center">
                <h3 className="text-lg font-light text-[#2aaab1] mb-3">DATA DIGITAL</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Analitica web y de redes sociales de usuarios y secciones visitadas.
                </p>
              </div>
            </div>

            {/* Conectividad */}
            <div className="bg-white rounded-lg shadow-lg p-6 relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center shadow-lg">
                  <FiNavigation className="text-white text-xl" />
                </div>
              </div>
              <div className="h-1 bg-gray-700 mb-8"></div>
              <div className="text-center">
                <h3 className="text-lg font-light text-gray-700 mb-3">CONECTIVIDAD</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Datos de la cantidad de vuelos y pasajeros trasportados.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Módulo Botón de Denuncia */}
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="relative">
            {/* Ícono de advertencia */}
            <div className="flex justify-center mb-4">
              <div className="relative">
                <div className="w-12 h-12 bg-white border-2 border-red-500 rounded-full flex items-center justify-center shadow-lg">
                  <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                    <span className="text-red-500 text-xl font-bold">!</span>
                  </div>
                </div>
                <div className="absolute top-1/2 left-0 w-8 h-px bg-gray-300 transform -translate-x-full"></div>
                <div className="absolute top-1/2 right-0 w-8 h-px bg-gray-300 transform translate-x-full"></div>
              </div>
            </div>

            {/* Banner principal */}
            <div className="bg-[#e36059] rounded-lg p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">¡Botón de denuncia!</h3>
                  <p className="text-white text-sm leading-relaxed max-w-md">
                    Hacé tu reclamo de agencias informales y personas NO autorizadas a operar con viajes de turismo.
                  </p>
                </div>
                <div className="ml-6">
                  <button className="bg-white text-gray-800 px-6 py-3 rounded-lg font-light shadow-md hover:bg-gray-50 transition-colors">
                    Denunciar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Módulo Agencias Habilitadas */}
      <section className="pt-2 pb-4 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-left mb-8">
            <h2 className="text-2xl font-light text-gray-800 mb-4">Agencias Habilitadas</h2>
            <p className="text-base text-gray-600 leading-relaxed">
              En el siguiente botón se encuentra disponible el{' '}
              <span className="bg-[#34bc74] text-white px-2 py-1 rounded font-medium">
                listado de AGENCIAS DE VIAJES HABILITADAS
              </span>{' '}
              para operar en el ámbito de la provincia de Misiones, de acuerdo a la normativa vigente
            </p>
          </div>

          <div className="flex justify-start">
            <button className="bg-[#E5F6E5] text-[#34bc74] px-8 py-4 rounded-lg font-semibold shadow-md hover:bg-[#D1F2D1] transition-colors flex items-center space-x-3">
              <FiThumbsUp className="text-[#34bc74] text-xl" />
              <span>Ver Agencias Habilitadas</span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Newsletter */}
      <section className="py-20 bg-gradient-to-br from-[#34bc74] to-[#2a9d5f] relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-2xl mx-auto text-center text-white">
            <h2 className="text-4xl font-bold mb-4">TURISMO  POSADAS</h2>
            <p className="text-xl mb-8 text-[#e8f5e8]">
              Dirección General
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home 