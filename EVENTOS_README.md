# Funcionalidad de Eventos - Turismo Posadas

## Descripción

Se ha implementado una nueva funcionalidad que integra eventos dinámicos desde el calendario oficial de Turismo Posadas. Los eventos se obtienen automáticamente desde la URL: https://turismoposadas.tur.ar/agenda/turismo/categoria/ferias-y-exposiciones/lista/?ical=1

## Componentes Creados

### 1. Eventos.jsx
- **Ubicación**: `src/pages/Eventos.jsx`
- **Funcionalidad**: Página completa que muestra todos los eventos disponibles
- **Características**:
  - Parseo automático del formato iCal
  - Diseño responsive con grid de tarjetas
  - Información detallada de cada evento (fecha, ubicación, organizador)
  - Enlaces directos a las páginas oficiales de los eventos
  - Estados de carga y manejo de errores

### 2. EventCard.jsx
- **Ubicación**: `src/components/EventCard.jsx`
- **Funcionalidad**: Componente reutilizable para mostrar eventos individuales
- **Características**:
  - Diseño de tarjeta con imagen, título, fechas y ubicación
  - Enlaces externos a información detallada
  - Formateo automático de fechas en español

### 3. FeaturedEvents.jsx
- **Ubicación**: `src/components/FeaturedEvents.jsx`
- **Funcionalidad**: Componente para mostrar eventos destacados
- **Características**:
  - Muestra solo eventos futuros
  - Limit configurable de eventos a mostrar
  - Enlace directo a la página completa de eventos
  - Estados de carga con skeleton

## Rutas Agregadas

### Nueva ruta en QueHacer
- **URL**: `/que-hacer/eventos`
- **Componente**: `Eventos.jsx`
- **Acceso**: A través del menú de navegación en "Qué Hacer" → "Eventos"

## Integración en la Navegación

### Menú Actualizado
- Se agregó "Eventos" al submenú de "Qué Hacer"
- Posición: Después de "Agenda Ciudad"

## Integración en la Página Principal

### Home.jsx
- Se reemplazó la sección estática de eventos con `FeaturedEvents`
- Muestra automáticamente los próximos 3 eventos
- Enlace directo a la página completa de eventos

## Funcionalidades Técnicas

### Parseo iCal
- Función `parseICalData()` que convierte el formato iCal a objetos JavaScript
- Manejo de campos: SUMMARY, LOCATION, URL, DTSTART, DTEND, UID, ATTACH, ORGANIZER
- Filtrado automático de eventos futuros
- Ordenamiento por fecha

### Manejo de Errores
- Estados de carga con spinners
- Manejo de errores de CORS
- Fallback para imágenes no disponibles
- Mensajes informativos para el usuario

### Responsive Design
- Grid responsive: 1 columna en móvil, 2 en tablet, 3 en desktop
- Tarjetas con hover effects
- Texto truncado con `line-clamp-2`

## Estilos CSS Agregados

### index.css
```css
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
```

## Dependencias Utilizadas

- `react-icons/bs`: Iconos de Bootstrap (BsCalendarEvent, BsGeoAlt, BsClock, BsBoxArrowUpRight)
- `react-router-dom`: Navegación entre páginas
- `useState` y `useEffect`: Manejo de estado y efectos secundarios

## Consideraciones de CORS

- Se implementó manejo de errores para problemas de CORS
- Headers apropiados para la petición fetch
- Mensajes informativos para el usuario en caso de error

## Eventos Disponibles

Los eventos se obtienen automáticamente del calendario oficial e incluyen:
- Ferias y exposiciones
- Eventos culturales
- Festivales
- Eventos deportivos
- Conferencias y congresos

## Próximas Mejoras Sugeridas

1. **Filtros**: Agregar filtros por categoría, fecha, ubicación
2. **Búsqueda**: Implementar búsqueda de eventos
3. **Calendario**: Vista de calendario interactivo
4. **Notificaciones**: Sistema de recordatorios para eventos
5. **Favoritos**: Permitir marcar eventos como favoritos
6. **Compartir**: Botones para compartir eventos en redes sociales

## Uso

1. **Acceso directo**: Navegar a `/que-hacer/eventos`
2. **Desde el menú**: "Qué Hacer" → "Eventos"
3. **Desde la página principal**: Sección "Eventos de Posadas" → "Ver todos"

Los eventos se actualizan automáticamente desde el calendario oficial de Turismo Posadas. 