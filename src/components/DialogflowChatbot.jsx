import { useState, useEffect } from 'react'
import { BsChatDots, BsX, BsRobot } from 'react-icons/bs'
import { DIALOGFLOW_CONFIG, validateAgentId, applyCustomStyles } from '../utils/dialogflowConfig'

function DialogflowChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Verificar que el Agent ID sea válido
    if (!validateAgentId(DIALOGFLOW_CONFIG.AGENT_ID)) {
      setError('Agent ID de Dialogflow no válido')
      return
    }

    // Cargar el script de Dialogflow
    const existingScript = document.querySelector('script[src*="dialogflow-console"]')
    if (!existingScript) {
      const script = document.createElement('script')
      script.src = 'https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1'
      script.async = true
      script.onload = () => {
        setIsLoaded(true)
        console.log('Dialogflow script loaded successfully')
      }
      script.onerror = () => {
        setError('Error al cargar Dialogflow')
        console.error('Failed to load Dialogflow script')
      }
      document.head.appendChild(script)
    } else {
      setIsLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (isLoaded) {
      // Aplicar estilos personalizados
      applyCustomStyles()
      
      // Crear el elemento df-messenger si no existe
      const existingMessenger = document.querySelector('df-messenger')
      if (!existingMessenger) {
        const messenger = document.createElement('df-messenger')
        messenger.setAttribute('intent', DIALOGFLOW_CONFIG.INTENT)
        messenger.setAttribute('chat-title', DIALOGFLOW_CONFIG.CHAT_TITLE)
        messenger.setAttribute('agent-id', DIALOGFLOW_CONFIG.AGENT_ID)
        messenger.setAttribute('language-code', DIALOGFLOW_CONFIG.LANGUAGE_CODE)
        messenger.setAttribute('locale', DIALOGFLOW_CONFIG.LOCALE)
        messenger.setAttribute('expand', 'true')
        messenger.setAttribute('chat-icon', 'https://www.gstatic.com/images/branding/product/1x/dialogflow_32dp.png')
        
        document.body.appendChild(messenger)
        
        // Agregar event listeners
        setTimeout(() => {
          const messengerElement = document.querySelector('df-messenger')
          if (messengerElement) {
            messengerElement.addEventListener('df-messenger-loaded', () => {
              console.log('Dialogflow Messenger loaded successfully')
            })
            
            messengerElement.addEventListener('df-messenger-error', (event) => {
              console.error('Dialogflow Messenger error:', event.detail)
              setError('Error en el chatbot de Dialogflow')
            })
          }
        }, 1000)
      }
    }
  }, [isLoaded])

  // Función para manejar el toggle del chat
  const toggleChat = () => {
    if (error) {
      alert('Error en el chatbot: ' + error)
      return
    }
    
    setIsOpen(!isOpen)
    
    // Mostrar/ocultar el messenger
    const messenger = document.querySelector('df-messenger')
    if (messenger) {
      messenger.style.display = isOpen ? 'none' : 'block'
    }
  }

  return (
    <>
      {/* Botón flotante del chatbot */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={toggleChat}
          className={`rounded-full p-4 shadow-lg transition-all duration-300 transform hover:scale-110 ${
            isOpen 
              ? 'bg-red-600 hover:bg-red-700 text-white' 
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          } ${error ? 'opacity-50 cursor-not-allowed' : ''}`}
          title={error ? `Error: ${error}` : (isOpen ? "Cerrar chat" : "Chat con IA - Turismo Posadas")}
          disabled={!!error}
        >
          {isOpen ? (
            <BsX className="h-6 w-6" />
          ) : (
            <BsChatDots className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Indicador de error */}
      {error && (
        <div className="fixed bottom-24 right-6 z-40 bg-red-50 border border-red-200 rounded-lg p-4 w-80">
          <div className="flex items-center space-x-3">
            <BsRobot className="h-6 w-6 text-red-600" />
            <div className="flex-1">
              <div className="text-sm font-medium text-red-900">Error en el chatbot</div>
              <div className="text-xs text-red-700">{error}</div>
            </div>
          </div>
        </div>
      )}

      {/* Indicador de carga */}
      {isOpen && !isLoaded && !error && (
        <div className="fixed bottom-24 right-6 z-40 bg-white rounded-lg shadow-lg p-4 w-80">
          <div className="flex items-center space-x-3">
            <BsRobot className="h-6 w-6 text-blue-600 animate-pulse" />
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900">Cargando asistente virtual...</div>
              <div className="text-xs text-gray-500">Turismo Posadas IA</div>
            </div>
          </div>
        </div>
      )}

      {/* Overlay para cerrar el chat al hacer clic fuera */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}

export default DialogflowChatbot 