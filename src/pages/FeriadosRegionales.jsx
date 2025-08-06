import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiCalendar, FiArrowLeft, FiMapPin, FiClock } from 'react-icons/fi'

function FeriadosRegionales() {
  const [selectedCountry, setSelectedCountry] = useState('todos')

  // Datos de feriados regionales 2024 organizados por mes
  const feriadosPorMes = {
    enero: [
      { dia: '1', mes: 'ENERO', conmemoracion: 'Año Nuevo', paises: ['argentina', 'brasil', 'paraguay', 'uruguay'] },
      { dia: '6', mes: 'ENERO', conmemoracion: 'Día de los Niños', paises: ['uruguay'] }
    ],
    febrero: [
      { dia: '12', mes: 'FEBRERO', conmemoracion: 'Carnaval', paises: ['argentina', 'brasil', 'paraguay', 'uruguay'] },
      { dia: '13', mes: 'FEBRERO', conmemoracion: 'Carnaval', paises: ['argentina', 'brasil', 'paraguay', 'uruguay'] }
    ],
    marzo: [
      { dia: '1', mes: 'MARZO', conmemoracion: 'Día de los Héroes', paises: ['paraguay'] },
      { dia: '24', mes: 'MARZO', conmemoracion: 'Día Nacional de la Memoria por la Verdad y la Justicia', paises: ['argentina'] },
      { dia: '29', mes: 'MARZO', conmemoracion: 'Viernes Santo', paises: ['argentina', 'brasil', 'paraguay', 'uruguay'] }
    ],
    abril: [
      { dia: '2', mes: 'ABRIL', conmemoracion: 'Día del Veterano y de los Caídos en la Guerra de Malvinas', paises: ['argentina'] },
      { dia: '19', mes: 'ABRIL', conmemoracion: 'Desembarco de los 33 Orientales', paises: ['uruguay'] },
      { dia: '21', mes: 'ABRIL', conmemoracion: 'Tiradentes', paises: ['brasil'] }
    ],
    mayo: [
      { dia: '1', mes: 'MAYO', conmemoracion: 'Día del Trabajador', paises: ['argentina', 'brasil', 'paraguay', 'uruguay'] },
      { dia: '14', mes: 'MAYO', conmemoracion: 'Independencia Nacional', paises: ['paraguay'] },
      { dia: '15', mes: 'MAYO', conmemoracion: 'Independencia Nacional', paises: ['paraguay'] },
      { dia: '18', mes: 'MAYO', conmemoracion: 'Batalla de Las Piedras', paises: ['uruguay'] },
      { dia: '25', mes: 'MAYO', conmemoracion: 'Día de la Revolución de Mayo', paises: ['argentina'] }
    ],
    junio: [
      { dia: '12', mes: 'JUNIO', conmemoracion: 'Día de la Paz del Chaco', paises: ['paraguay'] },
      { dia: '19', mes: 'JUNIO', conmemoracion: 'Natalicio de Artigas', paises: ['uruguay'] },
      { dia: '20', mes: 'JUNIO', conmemoracion: 'Día de la Bandera', paises: ['argentina'] }
    ],
    julio: [
      { dia: '9', mes: 'JULIO', conmemoracion: 'Día de la Independencia', paises: ['argentina'] },
      { dia: '18', mes: 'JULIO', conmemoracion: 'Jura de la Constitución', paises: ['uruguay'] }
    ],
    agosto: [
      { dia: '15', mes: 'AGOSTO', conmemoracion: 'Fundación de Asunción', paises: ['paraguay'] },
      { dia: '17', mes: 'AGOSTO', conmemoracion: 'Paso a la Inmortalidad del General José de San Martín', paises: ['argentina'] },
      { dia: '25', mes: 'AGOSTO', conmemoracion: 'Declaratoria de la Independencia', paises: ['uruguay'] }
    ],
    septiembre: [
      { dia: '7', mes: 'SEPTIEMBRE', conmemoracion: 'Independência do Brasil', paises: ['brasil'] },
      { dia: '29', mes: 'SEPTIEMBRE', conmemoracion: 'Batalla de Boquerón', paises: ['paraguay'] }
    ],
    octubre: [
      { dia: '12', mes: 'OCTUBRE', conmemoracion: 'Día del Respeto a la Diversidad Cultural', paises: ['argentina'] },
      { dia: '12', mes: 'OCTUBRE', conmemoracion: 'Nossa Senhora Aparecida', paises: ['brasil'] },
      { dia: '12', mes: 'OCTUBRE', conmemoracion: 'Día de la Raza', paises: ['uruguay'] }
    ],
    noviembre: [
      { dia: '2', mes: 'NOVIEMBRE', conmemoracion: 'Finados', paises: ['brasil'] },
      { dia: '2', mes: 'NOVIEMBRE', conmemoracion: 'Día de los Difuntos', paises: ['uruguay'] },
      { dia: '15', mes: 'NOVIEMBRE', conmemoracion: 'Proclamação da República', paises: ['brasil'] },
      { dia: '20', mes: 'NOVIEMBRE', conmemoracion: 'Día de la Soberanía Nacional', paises: ['argentina'] }
    ],
    diciembre: [
      { dia: '8', mes: 'DICIEMBRE', conmemoracion: 'Inmaculada Concepción de María', paises: ['argentina'] },
      { dia: '8', mes: 'DICIEMBRE', conmemoracion: 'Virgen de Caacupé', paises: ['paraguay'] },
      { dia: '25', mes: 'DICIEMBRE', conmemoracion: 'Navidad', paises: ['argentina', 'brasil', 'paraguay', 'uruguay'] }
    ]
  }

  const getFilteredFeriados = () => {
    if (selectedCountry === 'todos') {
      return feriadosPorMes
    }
    
    const filtered = {}
    Object.entries(feriadosPorMes).forEach(([mes, feriados]) => {
      const feriadosFiltrados = feriados.filter(feriado => 
        feriado.paises.includes(selectedCountry)
      )
      if (feriadosFiltrados.length > 0) {
        filtered[mes] = feriadosFiltrados
      }
    })
    return filtered
  }

  const getCountryName = (country) => {
    const names = {
      argentina: 'Argentina',
      brasil: 'Brasil',
      paraguay: 'Paraguay',
      uruguay: 'Uruguay'
    }
    return names[country] || country
  }

  const getCountryFlag = (country) => {
    const flags = {
      argentina: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_Argentina.svg',
      brasil: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Flag_of_Brazil.svg',
      paraguay: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Flag_of_Paraguay.svg',
      uruguay: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Uruguay.svg'
    }
    return flags[country]
  }

  const getMonthName = (month) => {
    const months = {
      enero: 'ENERO',
      febrero: 'FEBRERO',
      marzo: 'MARZO',
      abril: 'ABRIL',
      mayo: 'MAYO',
      junio: 'JUNIO',
      julio: 'JULIO',
      agosto: 'AGOSTO',
      septiembre: 'SEPTIEMBRE',
      octubre: 'OCTUBRE',
      noviembre: 'NOVIEMBRE',
      diciembre: 'DICIEMBRE'
    }
    return months[month] || month
  }

  const filteredFeriados = getFilteredFeriados()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container-custom">
          <div className="flex items-center justify-between py-4">
            <Link 
              to="/" 
              className="inline-flex items-center text-gray-600 hover:text-[#34bc74] transition-colors"
            >
              <FiArrowLeft className="mr-2" />
              Volver al Inicio
            </Link>
            <h1 className="text-2xl font-medium text-gray-900">Feriados Regionales 2024</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="container-custom py-8">
        {/* Filtros */}
        <div className="mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Filtrar por País</h2>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedCountry('todos')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCountry === 'todos'
                    ? 'bg-[#34bc74] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Todos los Países
              </button>
              {['argentina', 'brasil', 'paraguay', 'uruguay'].map(country => (
                <button
                  key={country}
                  onClick={() => setSelectedCountry(country)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center ${
                    selectedCountry === country
                      ? 'bg-[#34bc74] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <img 
                    src={getCountryFlag(country)} 
                    alt={`Bandera de ${getCountryName(country)}`}
                    className="w-4 h-3 mr-2 rounded"
                  />
                  {getCountryName(country)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tabla de Feriados */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {/* Header de la tabla */}
          <div className="bg-gray-100 border-b border-gray-200">
            <div className="grid grid-cols-4 gap-4 p-4 font-semibold text-gray-700">
              <div className="text-center">#</div>
              <div className="text-center">MES</div>
              <div className="text-center">CONMEMORACIÓN</div>
              <div className="text-center">PAÍS</div>
            </div>
          </div>

          {/* Contenido de la tabla */}
          <div className="divide-y divide-gray-200">
            {Object.entries(filteredFeriados).map(([mes, feriados]) => (
              <div key={mes}>
                {/* Header del mes */}
                <div className="bg-[#34bc74] p-4">
                  <h2 className="text-xl font-bold text-white text-center">{getMonthName(mes)}</h2>
                </div>
                
                {/* Filas de feriados */}
                {feriados.map((feriado, index) => (
                  <div 
                    key={index} 
                    className={`grid grid-cols-4 gap-4 p-4 items-center ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    {/* Columna # */}
                    <div className="text-center font-semibold text-gray-900">
                      {feriado.dia}
                    </div>
                    
                    {/* Columna MES */}
                    <div className="text-center text-gray-700">
                      {feriado.mes}
                    </div>
                    
                    {/* Columna CONMEMORACIÓN */}
                    <div className="text-gray-900">
                      {feriado.conmemoracion}
                    </div>
                    
                    {/* Columna PAÍS */}
                    <div className="flex justify-center space-x-1">
                      {feriado.paises.map(pais => (
                        <img 
                          key={pais}
                          src={getCountryFlag(pais)} 
                          alt={`Bandera de ${getCountryName(pais)}`}
                          className="w-8 h-6 rounded shadow-sm"
                          title={getCountryName(pais)}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Información Adicional */}
        <div className="mt-12 bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-2xl font-medium text-gray-900 mb-6 text-center">
            Información Importante
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-medium text-[#34bc74] mb-3">Planificación de Viajes</h3>
              <p className="text-gray-600 leading-relaxed">
                Conoce los feriados regionales para planificar mejor tus viajes y aprovechar los fines de semana largos. 
                Estos días son ideales para visitar Posadas y la región.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-[#34bc74] mb-3">Turismo Regional</h3>
              <p className="text-gray-600 leading-relaxed">
                Los feriados regionales generan un importante movimiento turístico en la región, 
                ofreciendo oportunidades únicas para conocer la cultura y tradiciones de cada país.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeriadosRegionales 