# 🏗️ Diagrama de Arquitectura del Proyecto

## 📊 **Vista General del Sistema**

```
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (React + Vite)                    │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │   Home.jsx  │  │ QueHacer.jsx│  │ Eventos.jsx │          │
│  │   (527 líneas)│  │  (59 líneas) │  │ (260 líneas) │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
│           │               │               │                  │
│           └───────────────┼───────────────┘                  │
│                           │                                  │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │              COMPONENTES REUTILIZABLES                 │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │  │
│  │  │FeaturedEvents│  │  EventCard  │  │   Navbar    │   │  │
│  │  │  (126 líneas)│  │ (78 líneas) │  │(162 líneas) │   │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘   │  │
│  └─────────────────────────────────────────────────────────┘  │
│                           │                                  │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │                SERVICIOS Y UTILIDADES                  │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │  │
│  │  │eventosService│  │   config.js │  │eventosEjemplo│   │  │
│  │  │ (39 líneas) │  │ (31 líneas) │  │ (67 líneas) │   │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘   │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                    PROXY/DEVELOPMENT                           │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              VITE CONFIG.JS                            │   │
│  │  proxy: {                                              │   │
│  │    '/api/eventos': {                                   │   │
│  │      target: 'https://turismoposadas.tur.ar',         │   │
│  │      changeOrigin: true,                              │   │
│  │      rewrite: (path) => ...                           │   │
│  │    }                                                   │   │
│  │  }                                                     │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (PRODUCCIÓN)                        │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              SERVER.JS (128 líneas)                   │   │
│  │  ┌─────────────────────────────────────────────────┐   │   │
│  │  │ Cache: 30 minutos                              │   │   │
│  │  │ Parseo iCal automático                         │   │   │
│  │  │ Endpoint: /api/eventos                         │   │   │
│  │  │ Health check: /api/health                      │   │   │
│  │  └─────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              PACKAGE.JSON                             │   │
│  │  "dependencies": {                                    │   │
│  │    "express": "^4.18.2",                             │   │
│  │    "cors": "^2.8.5",                                 │   │
│  │    "node-fetch": "^2.6.7"                            │   │
│  │  }                                                    │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FUENTE EXTERNA                              │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐   │
│  │        TURISMO POSADAS - CALENDARIO OFICIAL           │   │
│  │  URL: https://turismoposadas.tur.ar/agenda/...       │   │
│  │  Formato: iCal                                        │   │
│  │  Contenido: Eventos, ferias, exposiciones            │   │
│  │  Actualización: Automática                            │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 **Flujo de Datos Detallado**

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Usuario   │───▶│  Eventos.jsx│───▶│eventosService│───▶│   Proxy     │
│  visita     │    │             │    │             │    │  (Vite/     │
│ /eventos    │    │             │    │             │    │  Backend)   │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                                                              │
                                                              ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Turismo   │◀───│  Datos iCal │◀───│  Parseo     │◀───│  Turismo    │
│  Posadas    │    │             │    │  Automático  │    │  Posadas    │
│  Calendario │    │             │    │             │    │  API        │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                                                              │
                                                              ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Grid de   │◀───│  EventCard  │◀───│  Featured   │◀───│  Eventos    │
│  Eventos    │    │  Component  │    │  Events     │    │  Parseados  │
│  Renderizado│    │             │    │  Component  │    │             │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
```

## 🏛️ **Arquitectura de Componentes**

```
App.jsx
├── BrowserRouter
    ├── Header
    │   └── Navbar
    │       └── DropdownMenu
    ├── AppRoutes
    │   ├── Home
    │   │   └── FeaturedEvents
    │   │       └── EventCard
    │   ├── QueHacer
    │   │   ├── AgendaExterna
    │   │   ├── Eventos ⭐ NUEVO
    │   │   │   └── EventCard
    │   │   ├── PaseosTuristicosGuiados
    │   │   ├── Playas
    │   │   └── CityTourLanding
    │   ├── OrganizaTuViaje
    │   ├── InformacionDestino
    │   ├── Experiencias
    │   ├── Galeria
    │   ├── MICE
    │   ├── Noticias
    │   └── Contacto
    └── Footer
```

## 🔧 **Sistema de Configuración**

```
config.js
├── isDevelopment = import.meta.env.DEV
├── BACKEND_URLS
│   ├── development: 'http://localhost:3001'
│   └── production: 'https://tu-backend.vercel.app'
├── getBackendUrl()
└── getEventosUrl()
    ├── Development: '/api/eventos' (Vite proxy)
    └── Production: `${getBackendUrl()}/api/eventos`
```

## 🚀 **Configuración de Despliegue**

```
Despliegue
├── Frontend (Hosting Estático)
│   ├── Netlify (netlify.toml)
│   ├── Vercel (vercel.json)
│   └── GitHub Pages
└── Backend (Servidor)
    ├── Vercel (vercel.json)
    ├── Render
    ├── Railway
    └── Heroku
```

## 📊 **Estadísticas de Código**

```
Archivos Principales:
├── src/
│   ├── pages/ (10 archivos)
│   │   ├── Home.jsx (527 líneas)
│   │   ├── Eventos.jsx (260 líneas) ⭐ NUEVO
│   │   └── ... (8 más)
│   ├── components/ (25 archivos)
│   │   ├── FeaturedEvents.jsx (126 líneas) ⭐ NUEVO
│   │   ├── EventCard.jsx (78 líneas) ⭐ NUEVO
│   │   └── ... (22 más)
│   └── utils/ (3 archivos)
│       ├── eventosService.js (39 líneas) ⭐ NUEVO
│       ├── config.js (31 líneas) ⭐ NUEVO
│       └── eventosEjemplo.js (67 líneas)
└── backend/
    ├── server.js (128 líneas) ⭐ NUEVO
    └── package.json
```

## 🎯 **Puntos Clave de la Arquitectura**

1. **Separación de Responsabilidades**
   - Frontend: UI y lógica de presentación
   - Backend: Proxy y cache
   - Servicios: Lógica de negocio

2. **Sistema de Fallbacks**
   - Múltiples opciones de proxy
   - Detección automática de entorno
   - Manejo robusto de errores

3. **Optimización**
   - Cache en backend (30 minutos)
   - Lazy loading de componentes
   - Compresión de imágenes

4. **Escalabilidad**
   - Componentes reutilizables
   - Configuración centralizada
   - Arquitectura modular 