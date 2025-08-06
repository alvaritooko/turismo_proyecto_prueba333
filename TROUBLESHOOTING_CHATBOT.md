# Solución de Problemas - Chatbot Dialogflow

## Problemas Comunes y Soluciones

### 1. **El botón de envío no funciona**

**Síntomas:**
- El botón de envío está deshabilitado
- No se puede hacer clic en el botón
- El mensaje no se envía

**Soluciones:**

#### A. Verificar Agent ID
```javascript
// En src/utils/dialogflowConfig.js
export const DIALOGFLOW_CONFIG = {
  AGENT_ID: 'ce5923ba-44c8-4056-827a-1ceecb6bcee6', // Verificar que sea correcto
  // ...
}
```

#### B. Verificar que el agente esté publicado
1. Ve a [Dialogflow Console](https://console.dialogflow.com/)
2. Selecciona tu agente
3. Ve a "Deploy" en el menú lateral
4. Asegúrate de que esté publicado en "Messenger"

#### C. Verificar configuración del agente
```javascript
// Asegúrate de que estos atributos estén correctos
messenger.setAttribute('agent-id', 'tu-agent-id')
messenger.setAttribute('language-code', 'es')
messenger.setAttribute('intent', 'WELCOME')
```

### 2. **El chatbot no aparece**

**Síntomas:**
- No se ve el botón flotante
- El chat no se abre

**Soluciones:**

#### A. Verificar que el componente esté importado
```jsx
// En src/App.jsx
import DialogflowChatbot from './components/DialogflowChatbot'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ... otros componentes */}
      <DialogflowChatbot />
    </div>
  )
}
```

#### B. Verificar que el script esté cargado
```html
<!-- En index.html -->
<script src="https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1"></script>
```

#### C. Verificar la consola del navegador
- Abre las herramientas de desarrollador (F12)
- Ve a la pestaña "Console"
- Busca errores relacionados con Dialogflow

### 3. **Problemas de estilo**

**Síntomas:**
- El chat se ve mal
- Los colores no coinciden
- El diseño no es responsive

**Soluciones:**

#### A. Verificar estilos CSS
```css
/* Los estilos deben estar en el componente */
df-messenger {
  --df-messenger-bot-message: #3b82f6;
  --df-messenger-user-message: #10b981;
  /* ... más estilos */
}
```

#### B. Forzar estilos con !important
```css
df-messenger {
  position: fixed !important;
  bottom: 80px !important;
  right: 20px !important;
  /* ... */
}
```

### 4. **Problemas de conexión**

**Síntomas:**
- El chatbot no responde
- Errores de red
- Timeout

**Soluciones:**

#### A. Verificar conexión a internet
- Asegúrate de tener conexión a internet
- El chatbot requiere conexión para funcionar

#### B. Verificar CORS
- El dominio debe estar permitido en Dialogflow
- Ve a Dialogflow Console > Integrations > Messenger
- Agrega tu dominio a la lista blanca

### 5. **Problemas de idioma**

**Síntomas:**
- El chatbot responde en inglés
- No entiende español

**Soluciones:**

#### A. Verificar configuración de idioma
```javascript
messenger.setAttribute('language-code', 'es') // Español
```

#### B. Verificar intents en Dialogflow
1. Ve a Dialogflow Console
2. Verifica que los intents estén en español
3. Entrena el agente con ejemplos en español

### 6. **Problemas de rendimiento**

**Síntomas:**
- El chatbot tarda en cargar
- Respuestas lentas

**Soluciones:**

#### A. Optimizar carga del script
```javascript
// Cargar el script solo cuando sea necesario
const script = document.createElement('script')
script.src = 'https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1'
script.async = true
```

#### B. Verificar tamaño del agente
- Un agente muy grande puede ser lento
- Considera optimizar los intents

## Configuración Recomendada

### 1. **Agent ID Correcto**
```javascript
// Verifica que el Agent ID sea válido
const agentIdPattern = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/
```

### 2. **Configuración Mínima**
```javascript
const messenger = document.createElement('df-messenger')
messenger.setAttribute('agent-id', 'tu-agent-id')
messenger.setAttribute('language-code', 'es')
messenger.setAttribute('intent', 'WELCOME')
```

### 3. **Estilos Básicos**
```css
df-messenger {
  position: fixed !important;
  bottom: 80px !important;
  right: 20px !important;
  z-index: 1000 !important;
  width: 350px !important;
  height: 500px !important;
}
```

## Verificación Paso a Paso

### 1. **Verificar Agent ID**
```bash
# En la consola del navegador
console.log('Agent ID:', document.querySelector('df-messenger').getAttribute('agent-id'))
```

### 2. **Verificar Script Cargado**
```bash
# En la consola del navegador
console.log('Dialogflow script loaded:', !!document.querySelector('script[src*="dialogflow-console"]'))
```

### 3. **Verificar Elemento Messenger**
```bash
# En la consola del navegador
console.log('Messenger element:', document.querySelector('df-messenger'))
```

### 4. **Verificar Eventos**
```javascript
// Agregar listeners para debug
messenger.addEventListener('df-messenger-loaded', () => {
  console.log('Messenger loaded successfully')
})

messenger.addEventListener('df-messenger-error', (event) => {
  console.error('Messenger error:', event.detail)
})
```

## Comandos de Debug

### 1. **Verificar Estado del Chatbot**
```javascript
// En la consola del navegador
const messenger = document.querySelector('df-messenger')
console.log('Messenger attributes:', {
  agentId: messenger.getAttribute('agent-id'),
  language: messenger.getAttribute('language-code'),
  intent: messenger.getAttribute('intent'),
  visible: messenger.style.display !== 'none'
})
```

### 2. **Forzar Recarga**
```javascript
// En la consola del navegador
const messenger = document.querySelector('df-messenger')
messenger.remove()
// Recargar la página para recrear el messenger
```

### 3. **Verificar Estilos**
```javascript
// En la consola del navegador
const messenger = document.querySelector('df-messenger')
console.log('Messenger styles:', messenger.style)
```

## Contacto y Soporte

Si los problemas persisten:

1. **Verifica la consola del navegador** para errores específicos
2. **Revisa la documentación oficial** de Dialogflow
3. **Verifica la configuración** en Dialogflow Console
4. **Prueba en un navegador diferente** para descartar problemas del navegador

## Recursos Útiles

- [Documentación de Dialogflow](https://cloud.google.com/dialogflow/docs)
- [Dialogflow Messenger](https://cloud.google.com/dialogflow/docs/integrations/dialogflow-messenger)
- [Solución de problemas de Dialogflow](https://cloud.google.com/dialogflow/docs/troubleshooting) 