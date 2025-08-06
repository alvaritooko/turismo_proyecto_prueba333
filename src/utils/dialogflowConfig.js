// Configuración del Chatbot de Dialogflow
export const DIALOGFLOW_CONFIG = {
  // Agent ID de Dialogflow
  AGENT_ID: 'ce5923ba-44c8-4056-827a-1ceecb6bcee6',
  
  // Configuración del chat
  CHAT_TITLE: 'TurismoPosadas',
  LANGUAGE_CODE: 'es',
  INTENT: 'WELCOME',
  LOCALE: 'es-ES',
  
  // Configuración de estilos
  STYLES: {
    BOT_MESSAGE_COLOR: '#3b82f6',
    USER_MESSAGE_COLOR: '#10b981',
    TITLEBAR_COLOR: '#1e40af',
    BACKGROUND_COLOR: '#f8fafc',
    FONT_COLOR: '#1f2937',
    SEND_ICON_COLOR: '#3b82f6'
  },
  
  // Posición y tamaño
  POSITION: {
    BOTTOM: '80px',
    RIGHT: '20px',
    WIDTH: '350px',
    HEIGHT: '500px'
  }
}

// Función para verificar si el Agent ID es válido
export const validateAgentId = (agentId) => {
  // Patrón básico para Agent ID de Dialogflow
  const agentIdPattern = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/
  return agentIdPattern.test(agentId)
}

// Función para obtener la URL del script de Dialogflow
export const getDialogflowScriptUrl = () => {
  return 'https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1'
}

// Función para verificar si Dialogflow está disponible
export const checkDialogflowAvailability = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script')
    script.src = getDialogflowScriptUrl()
    script.async = true
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.head.appendChild(script)
  })
}

// Función para crear el elemento df-messenger
export const createDialogflowMessenger = (config = DIALOGFLOW_CONFIG) => {
  const messenger = document.createElement('df-messenger')
  
  // Configurar atributos
  messenger.setAttribute('intent', config.INTENT)
  messenger.setAttribute('chat-title', config.CHAT_TITLE)
  messenger.setAttribute('agent-id', config.AGENT_ID)
  messenger.setAttribute('language-code', config.LANGUAGE_CODE)
  messenger.setAttribute('expand', 'true')
  
  return messenger
}

// Función para aplicar estilos personalizados
export const applyCustomStyles = () => {
  const style = document.createElement('style')
  style.textContent = `
    df-messenger {
      --df-messenger-bot-message: ${DIALOGFLOW_CONFIG.STYLES.BOT_MESSAGE_COLOR};
      --df-messenger-button-titlebar-color: ${DIALOGFLOW_CONFIG.STYLES.TITLEBAR_COLOR};
      --df-messenger-chat-background-color: ${DIALOGFLOW_CONFIG.STYLES.BACKGROUND_COLOR};
      --df-messenger-font-color: ${DIALOGFLOW_CONFIG.STYLES.FONT_COLOR};
      --df-messenger-send-icon: ${DIALOGFLOW_CONFIG.STYLES.SEND_ICON_COLOR};
      --df-messenger-user-message: ${DIALOGFLOW_CONFIG.STYLES.USER_MESSAGE_COLOR};
      --df-messenger-button-titlebar-font-color: #ffffff;
      --df-messenger-button-titlebar-background-color: ${DIALOGFLOW_CONFIG.STYLES.TITLEBAR_COLOR};
      --df-messenger-button-titlebar-border-radius: 12px 12px 0 0;
      --df-messenger-chat-border-radius: 12px;
      --df-messenger-chat-border: 1px solid #e5e7eb;
      --df-messenger-chat-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      position: fixed !important;
      bottom: ${DIALOGFLOW_CONFIG.POSITION.BOTTOM} !important;
      right: ${DIALOGFLOW_CONFIG.POSITION.RIGHT} !important;
      z-index: 1000 !important;
      width: ${DIALOGFLOW_CONFIG.POSITION.WIDTH} !important;
      height: ${DIALOGFLOW_CONFIG.POSITION.HEIGHT} !important;
      border-radius: 12px !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3) !important;
      overflow: hidden !important;
      opacity: 1 !important;
      visibility: visible !important;
    }
    
    df-messenger df-messenger-chat {
      border-radius: 12px !important;
      overflow: hidden !important;
    }
    
    df-messenger df-messenger-chat df-messenger-messages {
      background-color: ${DIALOGFLOW_CONFIG.STYLES.BACKGROUND_COLOR} !important;
    }
    
    df-messenger df-messenger-chat df-messenger-input {
      background-color: #ffffff !important;
      border-top: 1px solid #e5e7eb !important;
    }
    
    df-messenger df-messenger-chat df-messenger-input input {
      color: ${DIALOGFLOW_CONFIG.STYLES.FONT_COLOR} !important;
      font-family: 'Inter', sans-serif !important;
      border: 1px solid #e5e7eb !important;
      border-radius: 20px !important;
      padding: 8px 16px !important;
    }
    
    df-messenger df-messenger-chat df-messenger-input button {
      background-color: ${DIALOGFLOW_CONFIG.STYLES.SEND_ICON_COLOR} !important;
      color: #ffffff !important;
      border-radius: 50% !important;
      border: none !important;
      width: 40px !important;
      height: 40px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      cursor: pointer !important;
    }
    
    df-messenger df-messenger-chat df-messenger-input button:hover {
      background-color: #2563eb !important;
    }
    
    df-messenger df-messenger-chat df-messenger-input button:disabled {
      background-color: #9ca3af !important;
      cursor: not-allowed !important;
    }
    
    df-messenger df-messenger-chat df-messenger-messages df-messenger-message {
      margin: 8px 0 !important;
    }
    
    df-messenger df-messenger-chat df-messenger-messages df-messenger-message df-messenger-message-bubble {
      border-radius: 12px !important;
      padding: 12px 16px !important;
      max-width: 80% !important;
    }
    
    df-messenger df-messenger-chat df-messenger-messages df-messenger-message[is="user"] df-messenger-message-bubble {
      background-color: ${DIALOGFLOW_CONFIG.STYLES.USER_MESSAGE_COLOR} !important;
      color: #ffffff !important;
      margin-left: auto !important;
    }
    
    df-messenger df-messenger-chat df-messenger-messages df-messenger-message[is="bot"] df-messenger-message-bubble {
      background-color: ${DIALOGFLOW_CONFIG.STYLES.BOT_MESSAGE_COLOR} !important;
      color: #ffffff !important;
      margin-right: auto !important;
    }
  `
  
  document.head.appendChild(style)
  return style
} 