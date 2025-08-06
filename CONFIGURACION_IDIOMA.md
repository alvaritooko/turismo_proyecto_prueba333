# Configuración del Chatbot en Español

## Problema
El chatbot de Dialogflow está apareciendo en inglés en lugar de español.

## Soluciones Implementadas

### 1. **Configuración en el Código**

#### A. Atributos de Idioma
```jsx
<df-messenger
  intent="WELCOME"
  chat-title="TurismoPosadas"
  agent-id="ce5923ba-44c8-4056-827a-1ceecb6bcee6"
  language-code="es"        // Español
  locale="es-ES"           // Locale español
  expand="true"
></df-messenger>
```

#### B. Configuración en dialogflowConfig.js
```javascript
export const DIALOGFLOW_CONFIG = {
  AGENT_ID: 'ce5923ba-44c8-4056-827a-1ceecb6bcee6',
  CHAT_TITLE: 'TurismoPosadas',
  LANGUAGE_CODE: 'es',      // Español
  LOCALE: 'es-ES',         // Locale español
  INTENT: 'WELCOME',
  // ...
}
```

### 2. **Configuración en Dialogflow Console**

#### A. Configurar el Agente en Español
1. Ve a [Dialogflow Console](https://console.dialogflow.com/)
2. Selecciona tu agente
3. Ve a **Settings** (Configuración)
4. En **General**:
   - **Language**: Selecciona "Spanish (es)"
   - **Default time zone**: Selecciona tu zona horaria

#### B. Configurar Intents en Español
1. Ve a **Intents** en el menú lateral
2. Para cada intent:
   - **Training phrases**: Escribe ejemplos en español
   - **Responses**: Escribe respuestas en español
   - **Default responses**: Configura respuestas por defecto en español

#### C. Configurar el Intent WELCOME
1. Busca el intent "Default Welcome Intent"
2. En **Responses**:
   ```
   ¡Hola! Soy el asistente virtual de Turismo Posadas. 
   ¿En qué puedo ayudarte hoy?
   ```

### 3. **Configuración del Messenger**

#### A. En Dialogflow Console
1. Ve a **Integrations** → **Messenger**
2. En **Configuration**:
   - **Title**: "TurismoPosadas"
   - **Welcome message**: "¡Hola! ¿En qué puedo ayudarte?"
   - **Theme color**: #3b82f6 (azul)
   - **Font family**: Inter

#### B. Configuración Avanzada
```javascript
// Atributos adicionales para español
messenger.setAttribute('language-code', 'es')
messenger.setAttribute('locale', 'es-ES')
messenger.setAttribute('time-zone', 'America/Argentina/Buenos_Aires')
```

### 4. **Verificación del Idioma**

#### A. Comandos de Verificación
```javascript
// En la consola del navegador
const messenger = document.querySelector('df-messenger')
console.log('Language:', messenger.getAttribute('language-code'))
console.log('Locale:', messenger.getAttribute('locale'))
```

#### B. Verificar Respuestas
1. Abre el chatbot
2. Escribe un mensaje en español
3. Verifica que la respuesta sea en español

### 5. **Configuración de Entrenamiento**

#### A. Entrenar con Ejemplos en Español
En Dialogflow Console, para cada intent:

**Training Phrases (Ejemplos de entrenamiento):**
```
- Hola
- Buenos días
- ¿Qué hay para hacer en Posadas?
- ¿Cuáles son los eventos de hoy?
- ¿Dónde puedo comer?
- ¿Hay hoteles disponibles?
- ¿Cuál es el clima en Posadas?
- ¿Cómo llego a Posadas?
```

**Responses (Respuestas):**
```
- ¡Hola! Bienvenido a Posadas. ¿En qué puedo ayudarte?
- Buenos días. Soy tu asistente virtual de turismo.
- En Posadas hay muchas actividades: paseos por el río, visitas culturales, gastronomía local.
- Te recomiendo visitar la Costanera, el Centro Cultural, y probar la gastronomía local.
```

### 6. **Solución de Problemas**

#### A. Si sigue apareciendo en inglés
1. **Verifica la configuración del agente**:
   - Ve a Settings → General
   - Asegúrate de que Language sea "Spanish (es)"

2. **Verifica los intents**:
   - Asegúrate de que todos los intents tengan ejemplos en español
   - Verifica que las respuestas estén en español

3. **Verifica el código**:
   ```javascript
   // Asegúrate de que estos atributos estén correctos
   language-code="es"
   locale="es-ES"
   ```

#### B. Si el botón de envío no funciona
1. **Verifica que el agente esté publicado**:
   - Ve a Deploy → Messenger
   - Asegúrate de que esté publicado

2. **Verifica el Agent ID**:
   - Copia el Agent ID correcto desde Dialogflow Console
   - Actualiza el código con el ID correcto

### 7. **Configuración Recomendada**

#### A. Para Turismo Posadas
```javascript
const config = {
  AGENT_ID: 'ce5923ba-44c8-4056-827a-1ceecb6bcee6',
  LANGUAGE_CODE: 'es',
  LOCALE: 'es-ES',
  TIMEZONE: 'America/Argentina/Buenos_Aires',
  WELCOME_MESSAGE: '¡Hola! Soy tu asistente virtual de Turismo Posadas. ¿En qué puedo ayudarte?'
}
```

#### B. Intents Recomendados
- **Default Welcome Intent**: Saludo inicial
- **Información Turística**: Sobre lugares y actividades
- **Eventos**: Información sobre eventos
- **Gastronomía**: Restaurantes y comida local
- **Alojamiento**: Hoteles y hospedaje
- **Transporte**: Cómo llegar y moverse
- **Clima**: Información meteorológica

### 8. **Pruebas**

#### A. Pruebas Básicas
1. Abre el chatbot
2. Escribe "Hola"
3. Verifica que responda en español
4. Prueba preguntas sobre turismo

#### B. Pruebas Avanzadas
1. Pregunta sobre eventos: "¿Qué eventos hay hoy?"
2. Pregunta sobre lugares: "¿Qué puedo visitar en Posadas?"
3. Pregunta sobre comida: "¿Dónde puedo comer?"

### 9. **Mantenimiento**

#### A. Actualizaciones Regulares
- Revisa y actualiza los intents mensualmente
- Agrega nuevos ejemplos de entrenamiento
- Actualiza las respuestas según sea necesario

#### B. Monitoreo
- Revisa los logs de Dialogflow Console
- Analiza las conversaciones para mejorar
- Actualiza la configuración según feedback

## Notas Importantes

- **El idioma se configura tanto en el código como en Dialogflow Console**
- **Los intents deben estar entrenados en español**
- **Las respuestas deben estar escritas en español**
- **El Agent ID debe ser correcto y el agente debe estar publicado** 