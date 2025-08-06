# Chatbot de IA - Turismo Posadas

## Descripción

Se ha integrado un chatbot inteligente de Dialogflow en la aplicación de Turismo Posadas. El chatbot proporciona asistencia virtual a los usuarios con información sobre turismo, eventos, y servicios en Posadas.

## Características

- **Botón flotante**: Chatbot accesible desde cualquier página
- **Diseño responsive**: Se adapta a diferentes tamaños de pantalla
- **Tema personalizado**: Colores que coinciden con la identidad visual de Turismo Posadas
- **Animaciones suaves**: Transiciones y efectos visuales modernos
- **Carga dinámica**: El script de Dialogflow se carga solo cuando es necesario

## Componentes Implementados

### 1. Chatbot.jsx (Componente Principal)
- Carga dinámica del script de Dialogflow
- Gestión de estado del chat (abierto/cerrado)
- Estilos personalizados
- Limpieza automática de recursos

### 2. SimpleChatbot.jsx (Componente Alternativo)
- Implementación más directa
- Usa el elemento `df-messenger` directamente
- Estilos CSS personalizados

## Configuración

### Agent ID de Dialogflow
```
ce5923ba-44c8-4056-827a-1ceecb6bcee6
```

### Configuración del Chatbot
- **Intent**: WELCOME
- **Chat Title**: TurismoPosadas
- **Language Code**: es (Español)
- **Agent ID**: ce5923ba-44c8-4056-827a-1ceecb6bcee6

## Colores Personalizados

```css
--df-messenger-bot-message: #3b82f6;        /* Azul para mensajes del bot */
--df-messenger-button-titlebar-color: #1e40af; /* Azul oscuro para la barra */
--df-messenger-chat-background-color: #f8fafc; /* Gris claro para el fondo */
--df-messenger-font-color: #1f2937;         /* Gris oscuro para el texto */
--df-messenger-send-icon: #3b82f6;          /* Azul para el ícono de envío */
--df-messenger-user-message: #10b981;       /* Verde para mensajes del usuario */
```

## Uso

### En App.jsx
```jsx
import Chatbot from './components/Chatbot'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/*" element={<AppRoutes />} />
        </Routes>
      </main>
      <Footer />
      <Chatbot /> {/* Chatbot integrado */}
    </div>
  )
}
```

### En index.html
```html
<!-- Script de Dialogflow -->
<script src="https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1"></script>
```

## Funcionalidades

1. **Botón Flotante**: Aparece en la esquina inferior derecha
2. **Apertura/Cierre**: Click en el botón para abrir/cerrar el chat
3. **Cierre por Overlay**: Click fuera del chat para cerrarlo
4. **Indicador de Carga**: Muestra cuando el chatbot está cargando
5. **Responsive**: Se adapta a móviles y tablets

## Personalización

### Cambiar Colores
Modifica las variables CSS en el componente:

```jsx
const style = document.createElement('style')
style.textContent = `
  df-messenger {
    --df-messenger-bot-message: #tu-color;
    --df-messenger-button-titlebar-color: #tu-color;
    // ... más colores
  }
`
```

### Cambiar Posición
Modifica los estilos CSS:

```css
df-messenger {
  position: fixed !important;
  bottom: 80px !important;  /* Distancia desde abajo */
  right: 20px !important;   /* Distancia desde la derecha */
  width: 350px !important;  /* Ancho del chat */
  height: 500px !important; /* Alto del chat */
}
```

### Cambiar Agent ID
Actualiza el `agent-id` en el componente:

```jsx
messenger.setAttribute('agent-id', 'tu-nuevo-agent-id')
```

## Troubleshooting

### El chatbot no aparece
1. Verifica que el script de Dialogflow esté cargado
2. Revisa la consola del navegador para errores
3. Asegúrate de que el Agent ID sea correcto

### El chatbot no responde
1. Verifica la configuración en Dialogflow Console
2. Asegúrate de que el agente esté publicado
3. Revisa los logs de Dialogflow

### Problemas de estilo
1. Verifica que las variables CSS estén definidas correctamente
2. Asegúrate de que no haya conflictos con otros estilos
3. Usa `!important` para sobrescribir estilos por defecto

## Mantenimiento

### Actualizar Agent ID
Si necesitas cambiar el Agent ID:

1. Ve a Dialogflow Console
2. Copia el nuevo Agent ID
3. Actualiza el componente Chatbot.jsx
4. Actualiza el componente SimpleChatbot.jsx

### Agregar Nuevas Funcionalidades
Para agregar nuevas funcionalidades al chatbot:

1. Configura los intents en Dialogflow Console
2. Entrena el agente con nuevos ejemplos
3. Prueba las respuestas en el simulador de Dialogflow
4. Publica los cambios

## Recursos

- [Documentación de Dialogflow](https://cloud.google.com/dialogflow/docs)
- [Dialogflow Messenger](https://cloud.google.com/dialogflow/docs/integrations/dialogflow-messenger)
- [Personalización de Estilos](https://cloud.google.com/dialogflow/docs/integrations/dialogflow-messenger#customize_the_messenger)

## Notas Importantes

- El chatbot requiere conexión a internet para funcionar
- Los datos de conversación se procesan en los servidores de Google
- El Agent ID debe ser público para que funcione en producción
- Considera las políticas de privacidad y GDPR para el uso del chatbot 