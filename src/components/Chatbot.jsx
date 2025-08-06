import { useEffect, useState } from 'react'
import { BsChatDots, BsX, BsRobot } from 'react-icons/bs'

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    // Cargar el script de Dialogflow solo una vez
    const existingScript = document.querySelector('script[src*="dialogflow-console"]')
    if (!existingScript) {
      const script = document.createElement('script')
      script.src = 'https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1'
      script.async = true
      script.onload = () => {
        setIsLoaded(true)
        // Esperar un poco más para que Dialogflow se inicialice completamente
        setTimeout(() => {
          setIsInitialized(true)
        }, 1000)
      }
      document.head.appendChild(script)
    } else {
      setIsLoaded(true)
      setIsInitialized(true)
    }
  }, [])

  useEffect(() => {
    if (isLoaded && isInitialized && isOpen) {
      // Crear el elemento df-messenger cuando el chat esté abierto
      const existingMessenger = document.querySelector('df-messenger')
      if (!existingMessenger) {
        const messenger = document.createElement('df-messenger')
        messenger.setAttribute('intent', 'WELCOME')
        messenger.setAttribute('chat-title', 'TurismoPosadas')
        messenger.setAttribute('agent-id', 'ce5923ba-44c8-4056-827a-1ceecb6bcee6')
        messenger.setAttribute('language-code', 'es')
        messenger.setAttribute('expand', 'true')
        messenger.setAttribute('chat-icon', 'https://www.gstatic.com/images/branding/product/1x/dialogflow_32dp.png')
        
        // Estilos personalizados más robustos
        const style = document.createElement('style')
        style.textContent = `
          df-messenger {
            --df-messenger-bot-message: #3b82f6;
            --df-messenger-button-titlebar-color: #1e40af;
            --df-messenger-chat-background-color: #f8fafc;
            --df-messenger-font-color: #1f2937;
            --df-messenger-send-icon: #3b82f6;
            --df-messenger-user-message: #10b981;
            --df-messenger-button-titlebar-font-color: #ffffff;
            --df-messenger-button-titlebar-background-color: #1e40af;
            --df-messenger-button-titlebar-border-radius: 12px 12px 0 0;
            --df-messenger-chat-border-radius: 12px;
            --df-messenger-chat-border: 1px solid #e5e7eb;
            --df-messenger-chat-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            position: fixed !important;
            bottom: 80px !important;
            right: 20px !important;
            z-index: 1000 !important;
            width: 350px !important;
            height: 500px !important;
            border-radius: 12px !important;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3) !important;
            overflow: hidden !important;
            display: block !important;
            opacity: 1 !important;
            visibility: visible !important;
          }
          
          df-messenger df-messenger-chat {
            border-radius: 12px !important;
            overflow: hidden !important;
          }
          
          df-messenger df-messenger-chat df-messenger-messages {
            background-color: #f8fafc !important;
          }
          
          df-messenger df-messenger-chat df-messenger-input {
            background-color: #ffffff !important;
            border-top: 1px solid #e5e7eb !important;
          }
          
          df-messenger df-messenger-chat df-messenger-input input {
            color: #1f2937 !important;
            font-family: 'Inter', sans-serif !important;
          }
          
          df-messenger df-messenger-chat df-messenger-input button {
            background-color: #3b82f6 !important;
            color: #ffffff !important;
            border-radius: 50% !important;
          }
          
          df-messenger df-messenger-chat df-messenger-input button:hover {
            background-color: #2563eb !important;
          }
        `
        document.head.appendChild(style)

        document.body.appendChild(messenger)

        // Agregar event listeners para manejar la interacción
        setTimeout(() => {
          const messengerElement = document.querySelector('df-messenger')
          if (messengerElement) {
            // Escuchar eventos del messenger
            messengerElement.addEventListener('df-messenger-loaded', () => {
              console.log('Dialogflow Messenger loaded successfully')
            })
            
            messengerElement.addEventListener('df-messenger-error', (event) => {
              console.error('Dialogflow Messenger error:', event.detail)
            })
          }
        }, 500)
      }

      return () => {
        // No remover el messenger inmediatamente, solo ocultarlo
        const messenger = document.querySelector('df-messenger')
        if (messenger) {
          messenger.style.display = 'none'
        }
      }
    }
  }, [isLoaded, isInitialized, isOpen])

  // Función para manejar el toggle del chat
  const toggleChat = () => {
    if (isOpen) {
      setIsOpen(false)
      // Ocultar el messenger
      const messenger = document.querySelector('df-messenger')
      if (messenger) {
        messenger.style.display = 'none'
      }
    } else {
      setIsOpen(true)
      // Mostrar el messenger
      const messenger = document.querySelector('df-messenger')
      if (messenger) {
        messenger.style.display = 'block'
      }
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
          }`}
          title={isOpen ? "Cerrar chat" : "Chat con IA - Turismo Posadas"}
        >
          {isOpen ? (
            <BsX className="h-6 w-6" />
          ) : (
            <BsChatDots className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Indicador de carga */}
      {isOpen && !isInitialized && (
        <div className="fixed bottom-24 right-6 z-40 bg-white rounded-lg shadow-lg p-4 w-80">
          <div className="flex items-center space-x-3">
            <BsRobot className="h-6 w-6 text-blue-600 animate-pulse" />
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900">Inicializando asistente virtual...</div>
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

export default Chatbot 